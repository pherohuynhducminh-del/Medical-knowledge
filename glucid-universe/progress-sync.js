const config = {
  apiKey: 'AIzaSyCLf2_ZHrVzjvs44z4YKz-M12F-GkjsgUc',
  authDomain: 'biochemistry-universe.firebaseapp.com',
  projectId: 'biochemistry-universe',
  appId: '1:541944629018:web:143ac0fb4969534c204ea3'
};

const panel = document.createElement('section');
const actions = add(panel, 'div', '');
actions.className = 'nav';
const login = add(actions, 'button', 'Đăng nhập Google');
const signOutButton = add(actions, 'button', 'Đăng xuất');
const merge = add(actions, 'button', 'Nhập tiến độ trên thiết bị này');
const status = add(panel, 'p', 'Đang tải đăng nhập Google…');
status.setAttribute('role', 'status');
login.disabled = true;
signOutButton.hidden = true;
merge.hidden = true;
document.getElementById('hoc-theo-bai').before(panel);

const sdkUrl = 'https://www.gstatic.com/firebasejs/12.10.0/';
const getSdk = name => import(sdkUrl + 'firebase-' + name + '.js');

async function connect() {
  const [{ initializeApp }, authSdk, dbSdk] = await Promise.all([
    getSdk('app'), getSdk('auth'), getSdk('firestore')
  ]);
  const auth = authSdk.getAuth(initializeApp(config));
  const db = dbSdk.getFirestore(auth.app);
  const google = new authSdk.GoogleAuthProvider();
  let session;
  let unsubscribe = () => {};
  let busy = false;

  function render(message) {
    login.hidden = Boolean(session);
    login.disabled = busy;
    signOutButton.hidden = !session;
    signOutButton.disabled = busy || Boolean(session?.pending.size);
    const available = session && Object.keys(bankStudy.guestAnswers())
      .some(id => !Object.hasOwn(session.answers, id));
    merge.hidden = !available;
    merge.disabled = busy || !session?.ready;
    status.textContent = message;
  }

  function showAnswers(current) {
    if (session !== current) return;
    bankStudy.setAccountAnswers({
      ...current.answers, ...Object.fromEntries([...current.pending].map(([id, write]) => [id, write.state]))
    });
  }

  function save(current, id, state) {
    if (session !== current) return;
    const write = { state };
    current.pending.set(id, write);
    render('Đang gửi tiến độ lên tài khoản…');
    dbSdk.setDoc(dbSdk.doc(current.collection, id), {
      state, updatedAt: dbSdk.serverTimestamp()
    }).then(() => {
      if (current.pending.get(id) === write) {
        current.pending.delete(id);
        current.answers[id] = state;
      }
      showAnswers(current);
      if (session === current) render(current.pending.size ? 'Đang đồng bộ…' : 'Đã đồng bộ tiến độ.');
    }).catch(() => {
      if (current.pending.get(id) === write) current.pending.delete(id);
      showAnswers(current);
      if (session === current) render('Chưa lưu được kết quả lên tài khoản. Kiểm tra kết nối hoặc cấu hình Firebase rồi làm lại câu.');
    });
  }

  authSdk.onAuthStateChanged(auth, user => {
    unsubscribe();
    if (!user) {
      if (session) bankStudy.useAccount(null);
      session = null;
      render('Tiến độ đang lưu trên thiết bị này.');
      return;
    }
    const current = {
      collection: dbSdk.collection(db, 'users', user.uid, 'universeAnswers'),
      answers: {},
      pending: new Map(),
      ready: false
    };
    session = current;
    bankStudy.useAccount((id, state) => save(current, id, state));
    render('Đang tải tiến độ tài khoản…');
    unsubscribe = dbSdk.onSnapshot(current.collection, { includeMetadataChanges: true }, snapshot => {
      if (session !== current) return;
      current.answers = Object.fromEntries(snapshot.docs.map(item => [item.id, item.data().state]));
      current.ready ||= !snapshot.metadata.fromCache;
      showAnswers(current);
      render(current.pending.size || snapshot.metadata.hasPendingWrites
        ? 'Đang đồng bộ…'
        : snapshot.metadata.fromCache ? 'Đang chờ kết nối để kiểm tra tiến độ.' : 'Đã đồng bộ tiến độ.');
    }, () => {
      if (session !== current) return;
      current.ready = false;
      render('Chưa đọc được tiến độ tài khoản. Kiểm tra Firestore và quyền truy cập của dự án.');
    });
  }, () => {
    render('Chưa kiểm tra được tài khoản Google. Hãy tải lại trang để thử lại.');
  });

  login.onclick = async () => {
    busy = true;
    render('Đang mở cửa sổ đăng nhập Google…');
    try {
      await authSdk.signInWithPopup(auth, google);
    } catch (error) {
      const messages = {
        'auth/unauthorized-domain': 'Firebase chưa cho phép miền GitHub Pages của website.',
        'auth/operation-not-allowed': 'Phương thức đăng nhập Google chưa được bật trong Firebase.',
        'auth/popup-blocked': 'Safari đã chặn cửa sổ đăng nhập. Cho phép cửa sổ bật lên rồi thử lại.',
        'auth/popup-closed-by-user': 'Cửa sổ đăng nhập đã đóng.'
      };
      status.textContent = messages[error.code] || 'Chưa đăng nhập được. Hãy thử lại.';
    } finally {
      busy = false;
      render(status.textContent);
    }
  };

  signOutButton.onclick = async () => {
    if (busy || session?.pending.size) return;
    try {
      await authSdk.signOut(auth);
    } catch {
      status.textContent = 'Chưa đăng xuất được. Hãy thử lại.';
    }
  };

  merge.onclick = async () => {
    const current = session;
    if (!current?.ready || busy) return;
    const missing = Object.entries(bankStudy.guestAnswers())
      .filter(([id]) => !Object.hasOwn(current.answers, id));
    if (!missing.length) return;
    busy = true;
    render('Đang nhập tiến độ từ thiết bị…');
    try {
      for (let i = 0; i < missing.length && session === current; i += 100) {
        const items = missing.slice(i, i + 100);
        await dbSdk.runTransaction(db, async tx => {
          const refs = items.map(([id]) => dbSdk.doc(current.collection, id));
          const existing = await Promise.all(refs.map(ref => tx.get(ref)));
          for (let j = 0; j < refs.length; j++) {
            if (!existing[j].exists()) {
              tx.set(refs[j], { state: items[j][1], updatedAt: dbSdk.serverTimestamp() });
            }
          }
        });
      }
      if (session === current) status.textContent = 'Đã nhập tiến độ. Các câu đã có trong tài khoản giữ kết quả hiện tại.';
    } catch {
      if (session === current) status.textContent = 'Chưa nhập hết tiến độ. Dữ liệu trên thiết bị vẫn còn, bạn có thể thử lại.';
    } finally {
      busy = false;
      render(status.textContent);
    }
  };
}

connect().catch(() => {
  login.hidden = true;
  status.textContent = 'Chưa tải được đăng nhập Google. Bạn vẫn có thể học với tiến độ trên thiết bị.';
});
