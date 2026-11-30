'use strict';

(() => {
  const root = document.getElementById('atlas-universe');
  if (root.closest('[hidden]')) return;
  const { courses, cards, maps } = atlasUniverseData;
  const params = new URLSearchParams(location.search);
  if (params.has('backProcess')) {
    const back = document.createElement('a');
    back.textContent = 'Quay lại bước đang học';
    const query = new URLSearchParams({
      process: params.get('backProcess'),
      lane: params.get('backLane') || '0',
      step: params.get('backStep') || '0'
    });
    back.href = './knowledge.html?' + query + '#so-do-qua-trinh';
    root.before(back);
  }
  const ns = 'http://www.w3.org/2000/svg';
  const transitions = {
    'integrated:fatty': [['lipid','bloodfa','Xem acid béo từ mô mỡ đi tới gan']],
    'lipid:acetyl': [['integrated','acetyl','Theo acetyl-CoA sang Krebs']],
    'lipid:liver': [['heme','bile','Xem nhánh bài tiết mật tại gan']],
    'integrated:pyr': [['glucid','lp','Xem pyruvat ở gan đi vào tân tạo glucose']],
    'glucid:lp': [['integrated','pyr','Xem pyruvat ở gan đi vào nhánh PDH']],
    'integrated:phosphat': [['nucleic','ribose','Theo ribose-5-P sang tổng hợp nucleotid']],
    'nucleic:ribose': [['integrated','phosphat','Xem ribose-5-P được tạo từ HMP']],
    'protid:fum': [['integrated','tca','Xem fumarat nối với các chất trung gian của Krebs']],
    'heme:start': [['integrated','tca','Xem chu trình cung cấp succinyl-CoA']]
  };
  const stepReview = {
    'integrated:gly:1': { questions:['HS-0589'] },
    'integrated:nadph:0': { questions:['HS-0570'], step:0 },
    'glucid:work:2': { questions:['HS-0591'], step:1 },
    'glucid:back:0': { questions:['HS-0580'], step:2 },
    'glucid:back:2': { questions:['HS-0580'], step:2 },
    'glucid:gng:0': { questions:['HS-0613'], step:1 },
    'glucid:gng:1': { questions:['HS-0613'] },
    'glucid:store:0': { questions:['HS-0573'] },
    'lipid:digest:2': { questions:['HS-0683'] },
    'lipid:store:0': { questions:['HS-0636'], step:1 },
    'lipid:ket:0': { questions:['HS-0673'] },
    'protid:urea:0': { questions:['HS-0713'], step:2 },
    'protid:fum:0': { lane:1, step:0 },
    'nucleic:pur:1': { questions:['HS-0779'], lane:1, step:2 },
    'heme:old:1': { questions:['HS-0859'], lane:2, step:1 },
    'heme:bile:0': { process:'heme-joint', lane:2, step:4 },
    'heme:bile:1': { questions:['HS-0861'], lane:2, step:1 }
  };
  const clinicalByStep = {
    'integrated:nadph:0': ['G6PD','ppp','Thiếu G6PD'],
    'glucid:gng:1': ['GSD-I','gng-joint','Von Gierke và hệ glucose-6-phosphatase'],
    'lipid:ket:0': ['ketone','acetyl-joint','Tăng thể ceton và nhiễm toan ceton'],
    'lipid:vldl:0': ['steatosis','lip-org','Xuất triglycerid qua VLDL và gan nhiễm mỡ'],
    'protid:urea:0': ['ammonia','urea-joint','Tăng amoniac trong rối loạn chu trình urê'],
    'nucleic:pur:1': ['gout','purine-joint','Urat và gout'],
    'heme:old:1': ['hemolysis','jaundice-study','Vàng da trước gan'],
    'heme:bile:0': ['gilbert','jaundice-study','Giảm liên hợp bilirubin trong Gilbert'],
    'heme:bile:1': ['obstruction','jaundice-study','Vàng da sau gan do tắc mật']
  };
  const selectedLessons = new Set((params.get('lessons') || '').split(',').map(Number).filter(n => n >= 1 && n <= 14));
  const trail = [];
  const pathKey = () => current.id + ':' + activeRoute[0] + ':' + activeStep;
  const enabledByMap = new Map();
  const routeButtons = new Map();
  const lessonButtons = [];
  const bundleButtons = [];
  const entries = [];
  const pointEntries = [];
  let current = maps.find(map => map.id === params.get('network')) || maps[0];
  let enabled;
  let activeRoute;
  let activeStep = 0;
  let activeNode = '';
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let svg;

  function add(parent, tag, text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    parent.append(element);
    return element;
  }
  function vector(parent, tag, attrs, label) {
    const element = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    if (label) element.textContent = label;
    parent.append(element);
    return element;
  }
  function option(select, value, label) {
    add(select, 'option', label).value = value;
  }
  function studyLink(parent, label, process, lesson) {
    const link = add(parent, 'a', label);
    const query = new URLSearchParams();
    if (process) query.set('process', process);
    if (lesson) query.set('lesson', lesson);
    link.href = 'knowledge.html?' + query + (process ? '#so-do-qua-trinh' : '#hoc-theo-bai');
    return link;
  }
  function button(parent, text, action) {
    const control = add(parent, 'button', text);
    control.type = 'button';
    control.onclick = action;
    return control;
  }
  function routeTags(route) { return route[3]; }
  function routeSteps(route) { return route[5]; }

  const controls = add(root, 'div');
  controls.className = 'universe-controls';
  const back = button(controls, 'Về đúng chặng trước', () => {
    const entry = trail.pop();
    if (!entry) return;
    selectedLessons.clear();
    entry.lessons.forEach(lesson => selectedLessons.add(lesson));
    selectMap(entry.map);
    enabled.clear();
    entry.routes.forEach(id => enabled.add(id));
    activeRoute = current.routes.find(route => route[0] === entry.route);
    activeStep = entry.step;
    activeNode = entry.node;
    refresh();
  });
  const picker = add(add(controls, 'label', 'Mạng chuyển hóa '), 'select');
  for (const map of maps) option(picker, map.id, map.title);
  const pause = button(controls, 'Tạm dừng dòng', () => { playing = !playing; refresh(); });
  const display = add(add(controls, 'label', 'Tuyến đã tắt '), 'select');
  option(display, 'dim', 'Làm mờ');
  option(display, 'hide', 'Ẩn');
  display.onchange = refresh;
  const lessonField = add(root, 'details');
  add(lessonField, 'summary', 'Chọn bài để ghép các tuyến liên quan');
  const chips = add(lessonField, 'div');
  chips.className = 'universe-controls';
  const lessonNotes = add(lessonField, 'div');
  for (const [i, title] of courses.entries()) {
    const lesson = i+1;
    const toggle = button(chips, 'B' + lesson, () => {
      if (selectedLessons.has(lesson)) selectedLessons.delete(lesson);
      else selectedLessons.add(lesson);
      const matches = map => map.routes.some(route => routeTags(route).some(n => selectedLessons.has(n)));
      if (selectedLessons.size && !matches(current)) {
        const first = maps.find(matches);
        if (first) { selectMap(first.id); return; }
      }
      applyLessonFilter();
    });
    toggle.title = title;
    toggle.setAttribute('aria-label', 'Bài ' + lesson + ' · ' + title);
    lessonButtons.push(toggle);
  }
  button(chips, 'Bỏ lọc bài', () => { selectedLessons.clear(); applyLessonFilter(); });
  const routeField = add(root, 'fieldset');
  add(routeField, 'legend', 'Bật hoặc tắt tuyến trên sơ đồ');
  const common = add(routeField, 'div');
  common.className = 'universe-controls';
  const all = button(common, 'Bật tất cả', () => {
    selectedLessons.clear();
    applyLessonFilter();
  });
  const none = button(common, 'Tắt tất cả', () => { enabled.clear(); refresh(); });
  const bundlePanel = add(routeField, 'div');
  bundlePanel.className = 'universe-controls';
  const buttons = add(routeField, 'div');
  buttons.className = 'universe-controls';
  const status = add(routeField, 'p');
  status.setAttribute('aria-live', 'polite');

  const description = add(root, 'p');
  const board = add(root, 'div');
  board.className = 'universe-board';
  const explanation = add(root, 'section');
  explanation.className = 'universe-explain';
  const cursor = add(explanation, 'div');
  cursor.setAttribute('aria-live', 'polite');
  const steps = add(explanation, 'div');
  steps.className = 'universe-controls';
  const related = add(explanation, 'div');
  const sources = add(root, 'p');
  sources.className = 'universe-source';

  function toggle(ids) {
    const turnOff = ids.every(id => enabled.has(id));
    for (const id of ids) turnOff ? enabled.delete(id) : enabled.add(id);
    if (!turnOff && !enabled.has(activeRoute?.[0])) {
      activeRoute = current.routes.find(route => ids.includes(route[0]));
      activeStep = 0;
    }
    refresh();
  }
  function applyLessonFilter() {
    enabled.clear();
    for (const route of current.routes) {
      if (!selectedLessons.size || routeTags(route).some(lesson => selectedLessons.has(lesson))) enabled.add(route[0]);
    }
    activeNode = '';
    refresh();
  }
  picker.onchange = () => selectMap(picker.value);

  function selectMap(id) {
    current = maps.find(map => map.id === id) || maps[0];
    picker.value = current.id;
    enabled = enabledByMap.get(current.id) || new Set(current.routes.map(route => route[0]));
    enabledByMap.set(current.id, enabled);
    activeRoute = current.routes.find(route => enabled.has(route[0]));
    activeStep = 0;
    activeNode = '';
    description.textContent = current.note;
    drawMap();
    if (selectedLessons.size) applyLessonFilter(); else refresh();
  }

  function drawMap() {
    buttons.replaceChildren();
    bundlePanel.replaceChildren();
    board.replaceChildren();
    sources.replaceChildren();
    routeButtons.clear();
    bundleButtons.length = entries.length = pointEntries.length = 0;
    for (const [label, url] of current.sources) {
      if (sources.children.length) sources.append(' · ');
      add(sources, 'a', label).href = url;
    }
    for (const [label, list] of current.groups) {
      bundleButtons.push([list, button(bundlePanel, label, () => toggle(list))]);
    }
    for (const route of current.routes) {
      const [id,name,color] = route;
      const toggleButton = button(buttons, '', () => toggle([id]));
      const swatch = add(toggleButton, 'span');
      swatch.className = 'universe-swatch';
      swatch.style.background = color;
      swatch.setAttribute('aria-hidden', 'true');
      toggleButton.append(name);
      routeButtons.set(id,toggleButton);
    }
    svg=vector(board,'svg',{viewBox:'0 0 760 548',role:'group','aria-label':current.title});
    for (const [x,y,w,h,label,fill] of current.regions) {
      vector(svg,'rect',{x,y,width:w,height:h,rx:16,fill,stroke:'#cbd5e1'});
      vector(svg,'text',{x:x+10,y:y+19,fill:'#334155','font-size':13},label);
    }
    const edges=new Map();
    for (const route of current.routes) {
      routeSteps(route).forEach((record,index)=>{
        const [from,to]=record;
        const key=from+'|'+to;
        if (!edges.has(key)) edges.set(key,[]);
        edges.get(key).push({route,index,from,to});
      });
    }
    for (const segments of edges.values()) {
      const reverse=segments.some(({from,to})=>edges.has(to+'|'+from));
      segments.forEach(({route,index,from,to},i)=>{
        const a=current.nodes[from], b=current.nodes[to];
        const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
        const off=(i-(segments.length-1)/2)*6+(reverse?5:0);
        const ox=-dy/length*off, oy=dx/length*off;
        const path='M'+(a[0]+ox)+' '+(a[1]+oy)+' L'+(b[0]+ox)+' '+(b[1]+oy);
        const group=vector(svg,'g',{'data-route':route[0]});
        const line=vector(group,'path',{d:path,stroke:route[2],'stroke-width':3,fill:'none'});
        const dot=vector(group,'circle',{r:4,fill:route[2],stroke:'white'});
        vector(dot,'animateMotion',{path,dur:'3s',begin:'-'+(i*.2)+'s',repeatCount:'indefinite'});
        entries.push({route,index,group,line,dot});
      });
    }
    for (const [key,[x,y,label]] of Object.entries(current.nodes)) {
      const routes=current.routes.filter(route=>routeSteps(route).some(([from,to])=>key===from||key===to));
      const group=vector(svg,'g',{role:'button',tabindex:0,'aria-label':label});
      const parts=label.length>19 ? splitLabel(label) : [label];
      vector(group,'rect',{x:x-60,y:y-17,width:120,height:34,rx:8,fill:'white',stroke:'#64748b'});
      parts.forEach((part,i)=>vector(group,'text',{x,y:y+4+(i-(parts.length-1)/2)*12,'text-anchor':'middle','font-size':11.5,fill:'#173247'},part));
      const select=()=>{activeNode=key; drawExplanation();};
      group.onclick=select;
      group.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select();}};
      pointEntries.push({group,routes});
    }
  }

  function splitLabel(label) {
    const part = label.split(' ');
    if (part.length < 2) return [label];
    let i = 1;
    while (i < part.length-1 && part.slice(0,i).join(' ').length < label.length/2-2) i++;
    return [part.slice(0,i).join(' '),part.slice(i).join(' ')];
  }
  function refresh() {
    if (!enabled.has(activeRoute?.[0])) {
      activeRoute=current.routes.find(route=>enabled.has(route[0]));
      activeStep=0;
    }
    const hidden=display.value==='hide';
    for (const {route,group,line,dot} of entries) {
      const on=enabled.has(route[0]);
      group.style.display=!on&&hidden?'none':'';
      line.style.opacity=on?'1':'.16';
      dot.style.visibility=on?'visible':'hidden';
    }
    for (const {group,routes} of pointEntries) {
      const on=routes.some(route=>enabled.has(route[0]));
      group.style.display=!on&&hidden?'none':'';
      group.style.opacity=on?'1':'.45';
    }
    for (const [id,toggle] of routeButtons) toggle.setAttribute('aria-pressed',String(enabled.has(id)));
    for (const [ids,toggle] of bundleButtons) {
      const on=ids.filter(id=>enabled.has(id)).length;
      toggle.setAttribute('aria-pressed',on===ids.length?'true':on?'mixed':'false');
    }
    lessonButtons.forEach((toggle,i)=>toggle.setAttribute('aria-pressed',String(selectedLessons.has(i+1))));
    all.disabled=enabled.size===current.routes.length&&!selectedLessons.size;
    none.disabled=!enabled.size;
    status.textContent=enabled.size+'/'+current.routes.length+' tuyến đang bật' +
      (selectedLessons.size?' · Bài '+[...selectedLessons].sort((a,b)=>a-b).join(', '):'');
    pause.textContent=playing?'Tạm dừng dòng':'Chạy dòng';
    if (playing) svg.unpauseAnimations?.(); else svg.pauseAnimations?.();
    drawLessonNotes();
    drawExplanation();
  }
  function drawLessonNotes() {
    lessonNotes.replaceChildren();
    for (const n of [...selectedLessons].sort((a,b)=>a-b)) {
      const heading=add(lessonNotes,'p','Bài '+n+' · '+courses[n-1]+' ');
      studyLink(heading,'Về trang bài',null,n);
      if (cards[n]) {
        const [title,note,process]=cards[n];
        const card=add(lessonNotes,'p',title+' · '+note+' ');
        studyLink(card,'Mở phần học',process,n);
      }
    }
  }
  function drawExplanation() {
    cursor.replaceChildren();
    steps.replaceChildren();
    related.replaceChildren();
    if (activeNode) {
      add(related,'h3','Các tuyến qua '+current.nodes[activeNode][2]);
      for (const route of current.routes.filter(item=>routeSteps(item).some(([from,to])=>from===activeNode||to===activeNode))) {
        const jump=button(related,route[1],()=>{
          enabled.add(route[0]);
          activeRoute=route;
          activeStep=routeSteps(route).findIndex(([from,to])=>from===activeNode||to===activeNode);
          refresh();
        });
        jump.setAttribute('aria-pressed',String(enabled.has(route[0])));
      }
    }
    back.hidden = trail.length === 0;
    for (const {route, index, line} of entries) {
      line.setAttribute('stroke-width',route === activeRoute && index === activeStep ? 6 : 3);
    }
    const url = new URL(location.href);
    url.searchParams.set('network',current.id);
    url.searchParams.set('routes',[...enabled].join(','));
    if (selectedLessons.size) url.searchParams.set('lessons',[...selectedLessons].join(','));
    else url.searchParams.delete('lessons');
    if (activeRoute) {
      url.searchParams.set('route',activeRoute[0]);
      url.searchParams.set('step',activeStep);
    } else {
      url.searchParams.delete('route');
      url.searchParams.delete('step');
    }
    history.replaceState(null,'',url);
    if (!activeRoute) {
      add(cursor,'p','Bật ít nhất một tuyến để xem giải thích.');
      return;
    }
    const path=routeSteps(activeRoute);
    const [from,to,label,note]=path[activeStep];
    add(cursor,'h3',current.nodes[from][2]+' → '+current.nodes[to][2]);
    add(cursor,'p',activeRoute[1]+' · Chặng '+(activeStep+1)+'/'+path.length);
    const recall = add(cursor,'details');
    add(recall,'summary','Tự nhớ cơ chế rồi mở lời giải');
    const stages = add(recall,'div');
    add(stages,'p',label);
    add(stages,'p',note);
    const clinical = clinicalByStep[pathKey()];
    if (clinical) {
      const [id, process, title] = clinical;
      add(related,'h3','Liên hệ bệnh lý tại chặng');
      add(related,'a',title).href = 'knowledge.html?' + new URLSearchParams({
        process, clinical:id
      }) + '#so-do-qua-trinh';
    }
    for (const [mapId, nodeId, title] of transitions[current.id + ':' + (activeNode || to)] || []) {
      button(related,title,()=>{
        trail.push({map:current.id,route:activeRoute[0],step:activeStep,node:activeNode,
          routes:[...enabled],lessons:[...selectedLessons]});
        selectedLessons.clear();
        selectMap(mapId);
        activeNode=nodeId;
        const route=current.routes.find(item=>routeSteps(item).some(([a,b])=>a===nodeId||b===nodeId));
        if (route) {
          enabled.add(route[0]);
          activeRoute=route;
          activeStep=routeSteps(route).findIndex(([a,b])=>a===nodeId||b===nodeId);
        }
        refresh();
      });
    }
    const previous=button(steps,'Chặng trước',()=>{activeStep--;drawExplanation();});
    const next=button(steps,'Chặng tiếp theo',()=>{activeStep++;drawExplanation();});
    previous.disabled=activeStep===0;
    next.disabled=activeStep===path.length-1;
    const review = stepReview[pathKey()];
    const detailLink = studyLink(steps,'Mở sơ đồ chi tiết',review?.process || activeRoute[4]);
    if (review?.step !== undefined) {
      const url = new URL(detailLink.href, location.href);
      url.searchParams.set('lane',review.lane || 0);
      url.searchParams.set('step',review.step);
      detailLink.href = url.href;
    }
    if (review?.questions?.length) {
      const list = add(related,'div');
      add(list,'p','Câu hỏi ôn chặng này');
      for (const id of review.questions) {
        add(list,'a',id).href = 'knowledge.html?' + new URLSearchParams({q:id}) + '#study-filters';
      }
    }
    if (enabled.size>1) {
      const routePicker=add(add(steps,'label','Đọc tuyến '),'select');
      for (const route of current.routes.filter(item=>enabled.has(item[0]))) option(routePicker,route[0],route[1]);
      routePicker.value=activeRoute[0];
      routePicker.onchange=()=>{
        activeRoute=current.routes.find(item=>item[0]===routePicker.value);
        activeStep=0;
        drawExplanation();
      };
    }
  }

  selectMap(current.id);
  if (params.has('routes')) {
    const chosen = new Set(params.get('routes').split(','));
    enabled.clear();
    current.routes.filter(route => chosen.has(route[0])).forEach(route => enabled.add(route[0]));
  }
  const initialRoute = current.routes.find(route => route[0]===params.get('route') && enabled.has(route[0]));
  if (initialRoute) {
    activeRoute=initialRoute;
    const initialStep=Number(params.get('step'));
    activeStep=Number.isInteger(initialStep) && routeSteps(activeRoute)[initialStep] ? initialStep : 0;
  }
  refresh();
})();
