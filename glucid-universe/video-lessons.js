'use strict';

function buildVideoLessons(rows, lessonByQuestion, groups) {
  const result = new Map();
  const episodeSize = 12;
  const words = text => String(text || '').trim().split(/\s+/).length;
  const readTime = (text, min) => Math.max(min, Math.ceil(words(text) / 3.4));
  for (let lesson = 1; lesson <= 14; lesson++) {
    for (const source of ['HS', 'LG']) {
      const topics = new Map();
      for (const row of rows) {
        if (lessonByQuestion.get(row.id) !== lesson || !row.id.startsWith(source)) continue;
        const group = source === 'LG' ? row.studyGroups?.[0] || row.group : row.group;
        if (!topics.has(group)) topics.set(group, []);
        const keys = [...new Set([row.inlineKey, row.tableKey, row.printedKey].filter(Boolean))];
        const conflicting = source === 'LG' && keys.length > 1;
        const correct = row.options.flatMap((option, i) => option.sourceCorrect
          ? [String.fromCharCode(65 + i) + '. ' + option.text] : []);
        const answer = conflicting
          ? 'Khóa nguồn khác nhau · dưới câu: ' + (row.inlineKey || '—') +
            ' · bảng trích: ' + (row.tableKey || '—') + ' · bảng in: ' + (row.printedKey || '—')
          : correct.join(' / ');
        const explanation = conflicting
          ? 'Đối chiếu đúng biến thể trong PDF trước khi chấm câu này.'
          : row.explanation || 'Nguồn hiện có ghi đáp án, chưa kèm giải thích.';
        topics.get(group).push({
          id: row.id, stem: row.stem, answer, explanation, conflicting,
          topic: groups.get(group)?.name || 'Lượng giá cuối bài',
          questionSeconds: readTime(row.stem, 5),
          answerSeconds: readTime(answer + ' ' + explanation, 7)
        });
      }
      const ordered = [...topics.values()].flat();
      for (let start = 0; start < ordered.length; start += episodeSize) {
        const number = start / episodeSize + 1;
        const episode = {
          lesson, source, number, id: 'B' + String(lesson).padStart(2, '0') + '-' + source + '-' + String(number).padStart(2, '0'),
          clips: ordered.slice(start, start + episodeSize), duration: 0
        };
        for (const clip of episode.clips) {
          clip.start = episode.duration;
          episode.duration += clip.questionSeconds + clip.answerSeconds;
          result.set(clip.id, episode);
        }
      }
    }
  }
  return result;
}

function openVideoLesson(button, episode, questionId, onClose) {
  const startIndex = episode.clips.findIndex(clip => clip.id === questionId);
  const player = document.createElement('section');
  player.className = 'video-lesson';
  player.setAttribute('aria-label', 'Video bài học');
  const add = (tag, text) => {
    const item = document.createElement(tag);
    item.textContent = text;
    player.append(item);
    return item;
  };
  add('small', 'Bài ' + episode.lesson + ' · ' + (episode.source === 'HS' ? 'Ngân hàng' : 'Lượng giá') + ' · Tập ' + episode.number);
  const title = add('h4', '');
  const phase = add('p', '');
  phase.className = 'video-lesson-phase';
  const content = add('p', '');
  const explanation = add('p', '');
  const meter = add('progress', '');
  meter.max = episode.duration;
  meter.setAttribute('aria-label', 'Tiến độ phát trong tập');
  const clock = add('small', '');
  const controls = add('div', '');
  controls.className = 'nav';
  const previous = add('button', 'Câu trước');
  const toggle = add('button', 'Tạm dừng');
  const reveal = add('button', 'Xem giải thích');
  const next = add('button', 'Câu tiếp');
  const close = add('button', 'Đóng');
  controls.append(previous, toggle, reveal, next, close);
  let index = startIndex;
  let elapsed = 0;
  let playing = true;
  let lastTick = performance.now();

  const format = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  function draw() {
    const clip = episode.clips[index];
    const solution = elapsed >= clip.questionSeconds;
    title.textContent = clip.id + ' · ' + clip.topic;
    phase.textContent = solution ? (clip.conflicting ? 'Khóa cần đối chiếu' : 'Đáp án và giải thích') : 'Tự trả lời';
    content.textContent = solution ? clip.answer : clip.stem;
    explanation.textContent = solution ? clip.explanation : '';
    explanation.hidden = !solution;
    toggle.textContent = playing ? 'Tạm dừng' : 'Phát';
    previous.disabled = index === 0;
    next.disabled = index === episode.clips.length - 1;
    reveal.hidden = solution;
    meter.value = clip.start + elapsed;
    clock.textContent = format(meter.value) + ' / ' + format(episode.duration);
  }
  function jump(target) {
    index = target;
    elapsed = 0;
    lastTick = performance.now();
    draw();
  }
  previous.onclick = () => jump(index - 1);
  next.onclick = () => jump(index + 1);
  toggle.onclick = () => {
    playing = !playing;
    const clip = episode.clips[index];
    if (playing && elapsed >= clip.questionSeconds + clip.answerSeconds) elapsed = 0;
    lastTick = performance.now();
    draw();
  };
  reveal.onclick = () => {
    elapsed = episode.clips[index].questionSeconds;
    lastTick = performance.now();
    draw();
  };
  const interval = setInterval(() => {
    if (!player.isConnected) {
      dispose();
      return;
    }
    const now = performance.now();
    const step = (now - lastTick) / 1000;
    lastTick = now;
    if (!playing || document.hidden) return;
    elapsed += step;
    const clip = episode.clips[index];
    const length = clip.questionSeconds + clip.answerSeconds;
    if (elapsed >= length) {
      if (index < episode.clips.length - 1) {
        jump(index + 1);
        return;
      }
      elapsed = length;
      playing = false;
    }
    draw();
  }, 250);
  function dispose() {
    clearInterval(interval);
    player.remove();
    onClose();
  }
  close.onclick = () => {
    dispose();
    button.focus({ preventScroll: true });
  };
  button.after(player);
  draw();
  return dispose;
}
