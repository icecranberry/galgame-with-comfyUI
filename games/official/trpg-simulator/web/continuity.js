// The game lives in an opaque-origin iframe. Progress, reading preferences
// and private notes stay in the selected game save, never in global storage.
window.TrpgContinuity = ({ esc, button, post }) => {
  let observer;
  function clearPreviews() { observer?.disconnect(); observer = null; }

  // Don't open each saved world just to list it. Read at most six compact
  // projections per request and ignore stale replies after a lobby switch.
  function previews(root) {
    clearPreviews();
    const queue = [];
    let running = false;
    const watcher = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        watcher.unobserve(target);
        queue.push(target);
      }
      void pump();
    }, { rootMargin:'160px' });
    observer = watcher;
    for (const el of root.querySelectorAll('.save-resume, .map-resume')) {
      if (queue.length < 6 && !el.closest('details:not([open])')) queue.push(el);
      else watcher.observe(el);
    }
    void pump();
    async function pump() {
      if (running) return;
      running = true;
      while (queue.length && observer === watcher) {
        const batch = queue.splice(0, 6);
        try {
          const rows = await post('/recaps', { ids: batch.map(el => el.dataset.id) });
          if (observer !== watcher) return;
          for (const el of batch) {
            const record = rows.find(item => item.id === el.dataset.id);
            if (!record || !el.isConnected) continue;
            const copy = el.querySelector('.save-copy') || el;
            const round = copy.querySelector('small > span');
            if (round && Number.isInteger(record.round)) round.textContent = '第 ' + (record.round + 1) + ' 轮';
            const role = record.mode === 'keeper' ? '主持' : record.lead;
            const location = [record.place, role].filter(Boolean).join(' · ');
            const next = record.direction ? record.next + ' · ' + record.direction : record.next;
            const lines = [location, record.event, next].filter(Boolean);
            const note = document.createElement('em');
            note.className = 'save-preview';
            if (record.party?.length) {
              const party = document.createElement('b');
              party.textContent = '参团角色　' + record.party.join('、');
              note.append(party);
            }
            for (const line of lines) {
              const part = document.createElement('i');
              part.textContent = line;
              note.append(part);
            }
            copy.append(note);
            el.title = Array.from(note.children, part => part.textContent).join('\n');
          }
        } catch (error) {
          // A missing/older extension must not prevent loading or managing saves.
          console.warn('无法显示存档摘要', error.message);
        }
      }
      running = false;
    }
  }

  function offer({ scenario, keeper, mate, cards }) {
    const lead = cards[0];
    return `<section class="next-story">
      <div class="resume-kicker">调查员 · 七版百分骰 · ${esc(scenario.briefing.duration)}</div>
      <h3>${esc(scenario.meta.title)}</h3>
      <p>${esc(scenario.opening)}</p>
      <blockquote>我看着电子挂钟，默数十秒核对走时。</blockquote>
      <p class="resume-muted">写下你想查什么、为什么。你可以改写例句，也可以有自己的打算。按「发送」才会交给主持人。</p>
      ${keeper ? `<dl class="resume-facts"><dt>你扮演</dt><dd>${esc(lead.name)} · ${esc(lead.occupation)}</dd>
        <dt>主持人</dt><dd>${esc(keeper)}</dd>${mate ? `<dt>同行</dt><dd>${esc(mate)}</dd>` : ''}</dl>
        <label class="checkbox-label"><input type="checkbox" id="bridge-art">生成场景配图</label>
        <p class="resume-muted">开团会新建存档，保留《回声站》。正式剧本由 AI 主持。</p>` :
        '<p class="resume-empty">正式剧本需要一位角色主持。请先在酒馆添加一位与玩家不同名的角色，再回到剧本大厅。新手局已经保留。</p>'}
      <div class="dialog-footer">${button('bridge-lobby', '自己选剧本和阵容', 'quiet-action', 'data-network')}
        ${keeper ? button('bridge-start', '用预设卡开团 →', 'primary', 'data-network') : ''}</div>
    </section>`;
  }

  // A turn counts as independent only after a submitted action. Looking at
  // suggestions, retrying a request or advancing dialogue changes nothing.
  const examples = new Set();
  let hintSession, hintRound, expanded;
  function rememberExample(line) { examples.add(line.trim()); }
  function fromHint(message) {
    const lines = message.split('\n').map(s => s.trim()).filter(Boolean);
    return lines.length > 0 && (examples.has(message.trim()) || lines.every(line => examples.has(line)));
  }
  function actions(state, suggestions) {
    if (hintSession !== state.sessionId || hintRound !== state.round) {
      hintSession = state.sessionId;
      hintRound = state.round;
      expanded = undefined;
      examples.clear();
    }
    const player = state.mode === 'investigator';
    const level = state.caseFile?.practice ?? 0;
    const open = !player || (expanded ?? level === 0);
    const sites = player ? state.scene.mapSites.filter(site => site.proposedRound == null) : [];
    const initial = player && state.round === 0;
    const last = player && state.publicLog.findLast(row => row.speakerRole === 'player' && row.kind === 'dialogue' &&
      row.sceneId === state.scene.id && row.dialogue?.trim() && row.dialogue.length <= 3000);
    const chip = (name, value) => button('suggest-action', esc(name), 'pill',
      `data-network data-line="${esc(value)}" title="${esc(value)}"`);
    const context = initial && !sites.length && !state.suggestions.length
      ? ['我先环顾四周，找找和这里格格不入的东西。','我停下脚步，听听声音是从哪个方向传来的。'] : suggestions;
    const picks = sites.slice(0, initial ? 3 : state.suggestions.length ? 1 : 2).map(site => chip(site.name, site.action));
    for (const line of context) {
      if (picks.length >= 2) break;
      if (!sites.some(site => site.action === line)) picks.push(chip(line, line));
    }
    const toggle = player ? button('toggle-hints', open ? '收起提示' : '给点提示', 'hint-toggle',
      `id="hint-toggle" data-network aria-expanded="${open}"`) : '';
    const prompt = initial && open ? '想查什么，为什么？点一下填入草稿，改成你的做法。' :
      level === 1 && expanded == null && player ? '下一步，你想验证哪个猜想？' : '';
    return `${prompt ? `<div class="first-line">${prompt}</div>` : ''}
      <div class="action-suggestions" aria-label="行动方向" role="group">
        ${toggle}${open ? picks.join('') : ''}${last ? chip('沿用上次', last.dialogue) : ''}
      </div>`;
  }

  function recap(state) {
    const { place, next, recent, party, clues, doubts, direction, lastAction } = state.bookmark;
    const questions = (doubts || []).filter(q => !state.notebook.includes(q));
    const remaining = Number.isInteger(state.clockRemaining) && state.clockRemaining > 0 ? ' · 剩 ' + state.clockRemaining + ' 回合' : '';
    return `<section class="session-recap">
      <div class="resume-kicker">第 ${state.round + 1} 轮 · ${esc(place)}${remaining}</div>
      <h3>${esc(next)}</h3>
      <ol>${recent.map(item => `<li><b>${esc(item.speaker)}</b>${esc(item.line)}</li>`).join('')}</ol>
      <dl class="resume-facts">
        ${lastAction ? `<dt>${state.mode === 'keeper' ? '上次主持' : '你的行动'}</dt><dd>${esc(lastAction)}</dd>` : ''}
        ${party.length ? `<dt>出场人物</dt><dd>${party.map(esc).join('、')}</dd>` : ''}
        ${clues.length ? `<dt>公开线索</dt><dd>${clues.map(esc).join('、')}</dd>` : ''}
        ${direction ? `<dt>调查方向</dt><dd>${esc(direction)}</dd>` : ''}
      </dl>
      <label for="resume-note">下次要查</label>
      ${questions.length ? `<div class="note-picks">${questions.map(q =>
        button('remember-question', '+ ' + esc(q), 'pill', `data-network data-line="${esc(q)}" title="加入手记"`)).join('')}</div>` : ''}
      <textarea id="resume-note" rows="2" maxlength="240" placeholder="记下还没解开的疑点，只有这份存档能看到。">${esc(state.notebook)}</textarea>
      <div class="pace-row">
        <label class="checkbox-label"><input type="checkbox" id="fast-dice" ${state.fastDice ? 'checked' : ''}>直显骰点</label>
        <label class="checkbox-label"><input type="checkbox" id="continuous" ${state.continuous ? 'checked' : ''}>本轮连播</label>
      </div>
      <p class="resume-muted">连播只读完当前回合。遇到需要你做的决定就停下。</p>
      <div class="dialog-footer">${button('save-reading', '保存并返回', 'primary', 'data-network')}</div>
    </section>`;
  }
  function toggleHints(show) { expanded = show; }
  return { previews, clearPreviews, offer, actions, recap, rememberExample, fromHint, toggleHints };
};
