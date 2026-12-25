// Local investigation board and playback history. The same read barrier as
// the story applies here. Nothing on the board is sent to a character.
window.TrpgCaseFile = ({ esc, button, modal, closeModal, dialog, post, work, state, notice, update, refresh, writeDraft }) => {
  const verdicts = { idea: '猜想', checked: '已核对', 'ruled-out': '已排除' };
  const kinds = { scene:'转场', stat:'状态', clue:'线索', item:'道具', dice:'掷骰', encounter:'遭遇', objective:'裁决',
    ending:'落幕', result:'结果', echo:'回响', bond:'信任', team:'队内关系', trace:'旧事重现', initiative:'队友行动' };
  const attr = value => `data-key="${esc(value)}"`;
  const action = (name, label, key = '', style = 'case-text') => button('case-' + name, esc(label), style, attr(key));
  let focus, editing, trial;
  function enter() {
    focus = editing = trial = undefined;
  }
  function open(title, page, wide = true) {
    modal(title, `<section class="case-page">${page}</section>`, wide);
    dialog.querySelector('.drawer-body').scrollTop = 0;
    dialog.querySelector('.case-page button')?.focus({ preventScroll:true });
  }
  function getNode(id) {
    const node = state().caseFile.nodes.find(n => n.id === id);
    return node || (id?.startsWith('memo:') ? { id, name:id.slice(5), kind:'手记' } : null);
  }
  function board(id) {
    const s = state(), { nodes, links, attempts } = s.caseFile;
    const here = getNode(id || focus) || getNode('scene:' + s.scene.id) || nodes[0];
    if (!here) return;
    focus = here.id;
    const facts = nodes.filter(n => n.at === focus || n.id === here.at);
    const active = links.filter(link => link.a === focus || link.b === focus);
    const others = links.filter(link => !active.includes(link));
    const jump = n => button('case-board', `<small>${esc(n.kind)}</small>${esc(n.name)}`, 'case-jump', attr(n.id));
    function thread(link) {
      const other = getNode(link.a === focus ? link.b : link.a);
      const tests = attempts.filter(entry => entry.linkId === link.id);
      return `<li class="case-thread personal ${link.status}">
        <div>${jump(other)}<b>我的${link.status === 'idea' ? '猜想' : '判断 · ' + verdicts[link.status]}</b></div>
        <p>${esc(link.note)}</p><div class="case-tools">
        ${action('edit','编辑',link.id)}
        ${tests.length ? action('trial','查证记录 · ' + tests.length, link.id) : ''}
        ${s.mode === 'investigator' && !s.ended && !s.outcome && !s.proposedEnding ? action('follow','拿去查证 →', link.id) : ''}
        </div></li>`;
    }
    const matches = facts.map(n => `<li class="case-thread"><div>${jump(n)}<b>${n.id === here.at ? '所在地点' : n.kind === '证物' ? '在此发现' : '现场可见'}</b></div></li>`);
    open('调查关系板', `<div class="case-toolbar">
      ${action('pick','全部对象 · ' + nodes.length,'','pill')}
      ${action('board','回到当前地点','scene:' + s.scene.id)}
      ${action('review','行动回顾 →')}</div>
      <div class="pin-board">
        <article class="case-pin"><small>${esc(here.kind)}</small><h3>${esc(here.name)}</h3>
          ${here.detail ? `<p>${esc(here.detail)}</p>` : ''}
          ${action('pick','＋ 关联对象',focus,'primary')}
        </article>
        <ul class="case-threads">${active.map(thread).join('')}${matches.join('') ||
          (active.length ? '' : '<li class="case-thread empty">你觉得这和谁、哪件事有关？</li>')}</ul>
      </div>
      ${others.length ? `<h3 class="case-subtitle">其他推理</h3>${others.map(link =>
        button('case-board', `<span>${esc(getNode(link.a).name)} ↔ ${esc(getNode(link.b).name)}</span><small>${verdicts[link.status]}</small>`,
          'other-edge', attr(link.a))).join('')}` : ''}
      <p class="case-muted">${links.length ? '红线记录你的推理。只有你主动写进行动并发送，主持人才会看到。' : '点对象可以顺着连线查看。用「关联对象」记下你的猜想。'}</p>`);
  }

  function choose(source) {
    const { nodes } = state().caseFile;
    const base = source && getNode(source);
    const options = nodes.filter(n => n.id !== source);
    open(base ? '关联对象' : '全部对象', `<div class="case-toolbar">${action('board','← 关系板')}
      ${base ? `<strong>${esc(base.name)} 与…</strong>` : ''}</div>
      <input id="case-filter" maxlength="48" autocomplete="off" aria-label="查找对象" placeholder="${base ? '搜索，或写下新的名字、疑点' : '搜索人物、证物或地点'}">
      <div class="case-catalog">${options.map(n => action(base ? 'connect' : 'board', n.kind + ' · ' + n.name, n.id, 'case-choice')).join('')}</div>
      <div id="case-add"></div>`, false);
    const input = dialog.querySelector('#case-filter');
    const controls = [...dialog.querySelectorAll('.case-choice')];
    input.oninput = () => {
      const value = input.value.trim(), query = value.toLowerCase();
      controls.forEach((el, i) => { el.hidden = !options[i].name.toLowerCase().includes(query); });
      dialog.querySelector('#case-add').innerHTML = value && base && !nodes.some(n => n.name === value)
        ? action('connect','＋ 补记「' + value + '」','memo:' + value,'case-choice custom')
        : controls.every(el => el.hidden) ? '<p class="case-muted">没有匹配的对象</p>' : '';
    };
    input.oninput();
  }

  function edit(edge) {
    editing = { ...edge, version: state().caseFile.version };
    const { a, b, note, status, id } = edge;
    open(id ? '编辑推理' : '记下推理', `<div class="case-toolbar">${action('board','← 关系板')}</div>
      <h3 class="case-pair">${esc(getNode(a).name)} <i>↔</i> ${esc(getNode(b).name)}</h3>
      <label for="case-note">我认为它们的关系是</label>
      <textarea rows="3" id="case-note" maxlength="240" placeholder="写下依据，或者还想查证的地方。">${esc(note)}</textarea>
      <div class="case-tools" role="group" aria-label="我的判断">${Object.entries(verdicts).map(([key,label]) =>
        button('case-status',label,'pill' + (status === key ? ' selected' : ''), attr(key) + ` aria-pressed="${status === key}"`)).join('')}</div>
      <div class="dialog-footer">${id ? button('case-remove','移除关联','case-text','data-network') : ''}
      ${button('case-save','保存推理','primary','data-network')}</div>`, false);
    dialog.querySelector('#case-note').focus();
  }
  function save(remove) {
    const note = dialog.querySelector('#case-note');
    if (!remove && !note.value.trim()) { notice('请先写下你的推理。', true); note.focus(); return; }
    const body = { ...editing, note:note.value, remove };
    work(async () => {
      try {
        const result = await post('/case-link', body);
        update(result);
        if (dialog.open && !dialog.classList.contains('closing') && note.isConnected) board();
      } catch (error) {
        await refresh().catch(() => {});
        throw error;
      }
    }, 'case-save');
  }

  function follow(link) {
    const subject = `我想查证「${getNode(link.a).name}」和「${getNode(link.b).name}」的关联。`;
    const line = subject + '我的想法是，' + link.note;
    if (!writeDraft(line)) return;
    trial = { id:link.id, subject };
    closeModal();
  }
  function reference(message) { return trial && message.includes(trial.subject) ? trial.id : undefined; }
  function submitted() { trial = undefined; }

  // A shared round is chronology, not proof of causation. Only the rule
  // engine's explicit receipts get consequence or prerequisite arrows.
  function review(onlyLink, page = 0, important = false) {
    const s = state(), file = s.caseFile;
    const entries = new Map(s.publicLog.map(row => [row.id,row]));
    const events = new Map((file.events || []).map(entry => [entry.id,entry]));
    const rulings = new Map(file.rulings.map(r => [r.logId, r]));
    const attempts = new Map(file.attempts.map(a => [a.logId, a.linkId]));
    const attached = new Set(file.rulings.flatMap(r => r.effects));
    const groups = [];
    let group;
    for (const row of s.publicLog) {
      if (row.kind === 'illustration' || !row.round && row.kind === 'scene') continue;
      if (row.kind === 'ending' && s.path?.trail?.length && row.dialogue === s.outcome?.epilogue) continue;
      const own = row.speakerRole === 'player';
      if (!group || group.round !== row.round || own) {
        group = { round:row.round, own:own ? row : null, lines:[], events:[], place:row.sceneId };
        groups.push(group);
      }
      if (own) continue;
      if (row.kind === 'dialogue') group.lines.push(row);
      else if (kinds[row.kind] && !attached.has(row.id)) group.events.push(row);
    }
    const choice = id => rulings.get(id)?.label;
    const chain = ids => ids.map(choice).filter(Boolean).map(esc).join('、');
    const place = id => getNode('scene:' + id)?.name;
    function change(row) {
      const rule = rulings.get(row.id);
      const clue = row.kind === 'clue' && s.clues.find(c => !c.isSecret && row.dialogue === c.title + '：' + c.content);
      const title = rule?.automatic ? '计时到期' : kinds[row.kind];
      const body = row.kind === 'scene' && place(row.sceneId) ? '进入「' + place(row.sceneId) + '」' : row.dialogue;
      const required = rule && chain(rule.requires);
      const event = events.get(row.id);
      const prior = ['echo','trace','initiative'].includes(row.kind) && entries.get(event?.from);
      return `<li><b>${title}</b><div>
        ${event?.status ? `<strong>${esc(row.speaker)} · ${esc(event.status)}</strong>` : ''}
        ${prior ? `<small>源自第 ${prior.round + 1} 轮 · ${esc(prior.dialogue)}</small>` : ''}
        ${event?.delta ? `<small>${esc(event.actor)} · ${esc(event.before)} → ${esc(event.stance)}（${event.delta > 0 ? '+' : ''}${event.delta}）</small>` : ''}
        ${event?.a ? `<small>${esc(event.a)} 与 ${esc(event.b)} · ${esc(event.before)} → ${esc(event.stance)}</small>` : ''}
        ${required ? `<small>前置行动 · ${required}</small>` : ''}
        ${rule ? `<strong>${esc(rule.label)}</strong>` : ''}${esc(body)}
        ${rule ? rule.effects.map(id => `<p class="rule-effect">↳ ${esc(entries.get(id)?.dialogue)}</p>`).join('') : ''}
        ${clue ? action('board','查看关联 →','clue:' + clue.id) : ''}
        ${event?.lead ? action('board','查看' + event.lead + ' →','echo:' + row.id) : ''}
      </div></li>`;
    }
    function quote(row) {
      return `<p class="case-quote"><b>${esc(row.speaker)}</b>${esc([row.dialogue,row.action].filter(Boolean).join(' '))}</p>`;
    }
    function moment(g) {
      const link = file.links.find(edge => edge.id === attempts.get(g.own?.id));
      const first = g.lines.findIndex(line => line.speakerRole === 'investigator');
      const shown = g.lines.filter((_, i) => i === 0 || i === first);
      const rest = g.lines.filter(line => !shown.includes(line));
      const direct = row => g.own && file.responses?.[row.id] === g.own.id;
      const ruled = g.events.filter(direct);
      const other = g.events.filter(row => !direct(row));
      return `<article class="case-moment">
        <div class="case-stamp">第 ${g.round + 1} 轮 · ${esc(place(g.place))}${link ? action('board','查看推理 →',link.a) : ''}</div>
        ${g.own ? `<h3>${esc(g.own.dialogue)}</h3>` : ''}
        ${events.get(g.own?.id)?.interpreted ? `<small>按「${esc(events.get(g.own.id).interpreted)}」行动</small>` : ''}
        ${events.get(g.own?.id)?.via ? `<small>接着你写的「${esc(entries.get(events.get(g.own.id).via)?.dialogue)}」行动</small>` : ''}
        ${ruled.length ? `<div class="case-results"><small>${g.own.kind === 'decision' ? '选择之后' : '这次行动的裁定'}</small><ul>${ruled.map(change).join('')}</ul></div>` : ''}
        ${other.length ? `<small>本轮记录</small><ul>${other.map(change).join('')}</ul>` : ''}
        ${shown.length ? `<div class="case-replies"><small>当时的回应</small>${shown.map(quote).join('')}
          ${rest.length ? `<details><summary>完整对话 · ${g.lines.length} 条</summary>${g.lines.map(quote).join('')}</details>` : ''}</div>` : ''}
        ${!shown.length && !g.events.length ? '<p class="case-muted">这次行动之后还没有读到新进展。</p>' : ''}
      </article>`;
    }
    const records = groups.reverse().filter(g => (!onlyLink || attempts.get(g.own?.id) === onlyLink) &&
      (!important || g.events.length) && (g.own || g.lines.length || g.events.length));
    const ending = s.path?.trail?.map(esc).join(' → ') || chain(file.endingSteps);
    const cause = entries.get(s.outcome?.cause);
    const offset = page * 8;
    const pager = (label, n) => action('page',label,JSON.stringify([onlyLink,n,important]));
    open(onlyLink ? '查证记录' : '行动回顾', `<div class="case-toolbar">
        ${action('board','← 关系板')}
        ${onlyLink ? action('review','全部回合') : pager(important ? '全部回合' : '只看有变化的回合',0)}
      </div>
      ${!onlyLink && page === 0 && s.outcome ? `<div class="case-ending">
        <small>${s.ended ? '本局结局' : '已达成结局条件'}</small>
        <h3>${esc(s.outcome.label)}</h3>${ending ? `<p>${ending} → ${esc(s.outcome.label)}</p>` : ''}
        ${cause ? `<p>${esc(cause.speaker)} · ${esc(cause.dialogue)}</p>` : ''}
        </div>` : ''}
      ${records.slice(offset,offset + 8).map(moment).join('') || '<p class="case-muted">这里还没有记录。回到现场，试着写下你的第一步行动。</p>'}
      <div class="case-tools">${page ? pager('← 更新的回合',page - 1) : ''}
      ${records.length > offset + 8 ? pager('更早的回合 →',page + 1) : ''}</div>`);
  }

  function handle(el) {
    const { action:name, key } = el.dataset;
    const file = state().caseFile;
    switch (name) {
      case 'case-board': return board(key);
      case 'case-pick': return choose(key);
      case 'case-connect': {
        const existing = file.links.find(link => [link.a,link.b].includes(focus) && [link.a,link.b].includes(key));
        return edit(existing || { a:focus, b:key, status:'idea', note:'' });
      }
      case 'case-edit': return edit(file.links.find(edge => edge.id === key));
      case 'case-status':
        editing.status = key;
        for (const control of dialog.querySelectorAll('[data-action=case-status]')) {
          control.classList.toggle('selected', control === el);
          control.setAttribute('aria-pressed', String(control === el));
        }
        return;
      case 'case-save': return save(false);
      case 'case-remove':
        if (el.dataset.confirm) return save(true);
        el.dataset.confirm = 'yes';
        el.textContent = '确定移除？';
        return;
      case 'case-follow': return follow(file.links.find(edge => edge.id === key));
      case 'case-trial': return review(key);
      case 'case-page': return review(...JSON.parse(key));
      case 'case-review': return review();
    }
  }
  return { enter, handle, reference, submitted };
};
