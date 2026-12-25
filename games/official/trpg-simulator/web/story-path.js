// Only the server's current offers and records already seen by this party.
window.TrpgStoryPath = ({ esc, button, dialog, modal }) => {
  const signed = n => n > 0 ? '+' + n : String(n);
  function bond(p) {
    return p.partner ? esc(p.partner) + ' · ' + (p.present ? esc(p.tone) + ' ' + signed(p.trust) : '已退场') : '';
  }
  function strip(s) {
    const p = s.path;
    if (!p) return '';
    const label = { choose:p.inquiry ? '再查一步' : p.mark ? '旧事重现' : p.talks?.length ? '队友有异' : '关键抉择',
      travel:p.index ? '下一站' : '返回开场', final:p.options?.some(o => o.risk) ? '计划生变' : p.trace ? '旧事重现' : '最后的抉择', closed:p.replay ? '原班重开' : '本局足迹' }[p.phase];
    const title = p.phase === 'closed' ? s.outcome?.label || '本次调查' : p.connection?.label || p.inquiry || p.title;
    const team = p.team.members.length;
    const entry = button('path-open', `<b>${p.connection ? '接上这一步' : label}</b><span>${esc(title)}</span>${p.partner ? `<small>${bond(p)}</small>` : ''}<i aria-hidden="true">→</i>`,
      'path-entry','id="path-open" data-network');
    return team ? `<div class="path-bar">${entry}${button('path-team','队友 · ' + team,'path-people','data-network aria-label="队内关系"')}</div>` : entry;
  }
  function roster(p, preferred) {
    const chosen = p.roster.includes(preferred) ? preferred : p.roster[0];
    return `<div class="path-roster"><small>这次和谁一起行动？</small><div class="pill-group">
      ${p.roster.map(name => button('path-partner',esc(name),'pill'+(name === chosen ? ' selected' : ''),
        `data-name="${esc(name)}" aria-pressed="${name === chosen}"`)).join('')}</div></div>`;
  }
  function confirm(s, offer, request) {
    const p = s.path;
    const pick = offer.type === 'choice' && !p.index && p.roster.length;
    modal('确认你的行动', `<section class="path-sheet" data-phase="${p.phase}" data-revision="${s.revision}">
      <div class="path-content">
        <small>${esc(s.scene.name)} · 第 ${s.round+1} 轮</small>
        <blockquote>${esc(request.message)}</blockquote>
        <h3>${esc(offer.label)}</h3>
        <p>${esc(offer.detail)}</p>
        ${pick ? roster(p,offer.names[0]) : ''}
      </div>
      <div class="dialog-footer path-check">
        ${button('close','改写','quiet-action')}
        ${button('path-ordinary','交给主持人','quiet-action','data-network')}
        ${button('path-confirm','确认行动','primary','data-network')}
      </div>
    </section>`);
    dialog.querySelector('.path-sheet').reading = { message:request.message, fromHint:request.fromHint,
      caseLinkId:request.caseLinkId, key:offer.key, intent:offer.type };
    dialog.dataset.returnFocus = 'message';
  }

  // Names stay in native buttons. The ink lines have a textual equivalent
  // below the diagram, so long names, keyboard and narrow screens still work.
  function team(s, focus, canWrite) {
    const p = s.path, { members, pairs, spoken } = p.team;
    const current = members.find(m => m.name === (focus || p.partner)) || members[0];
    if (!current) return;
    const log = new Map(s.publicLog.map(l => [l.id,l]));
    const related = pairs.filter(l => l.a === current.name || l.b === current.name);
    const positions = [
      [[50,19]], [[22,23],[78,23]], [[22,19],[78,19],[50,83]],
      [[20,16],[80,16],[80,84],[20,84]], [[50,12],[83,38],[74,86],[26,86],[17,38]],
    ][members.length-1];
    const origin = [50, members.length <= 2 ? 78 : 50];
    const position = name => positions[members.findIndex(m => m.name === name)];
    const edge = ([x,y],[u,v],value,active) =>
      `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" class="${value < 0 ? 'apart' : value > 0 ? 'near' : ''}${active ? ' focus' : ''}"/>`;
    const style = ([x,y]) => `style="left:${x}%;top:${y}%"`;
    const diagram = `<div class="path-network" data-size="${members.length}">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${members.map((m,i) => edge(origin,positions[i],m.value,m === current)).join('')}
        ${pairs.map(l => edge(position(l.a),position(l.b),l.value,related.includes(l))).join('')}
      </svg>
      <b ${style(origin)}>${s.mode === 'keeper' ? '队伍' : '你'}</b>
      ${members.map((m,i) => button('path-team',`<strong>${esc(m.name)}</strong><small>${esc(m.tone)} ${signed(m.value)}</small>`,
        'path-person',`${style(positions[i])} data-name="${esc(m.name)}" aria-pressed="${m === current}"`)).join('')}
    </div>`;
    const others = members.filter(m => m !== current);
    const other = others[0];
    const suggestion = other ? `我请${current.name}和${other.name}一起核对线索。` : `我掩护${current.name}，让对方先撤到安全的地方。`;
    const practice = s.mode === 'investigator' && p.phase !== 'closed' && (other || p.index < 2);
    const detail = log.get(current.last);
    const plan = current.plan;
    const talk = p.talks?.find(t => t.name === current.name);
    modal('队内关系', `<section class="path-sheet">
      <div class="path-content">${diagram}
        <div class="team-record">
          <h3>${esc(current.name)}${p.partner === current.name ? '<small>同行搭档</small>' : ''}</h3>
          <small>${esc(current.tone)} ${signed(current.value)}${current.value < 0 ? ' · 暂不主动协助你' : current.skill ? ' · 擅长' + esc(current.skill) : ''}</small>
          ${detail ? `<p>第 ${detail.round+1} 轮，${esc(current.name)}${esc(detail.dialogue)}</p>` : ''}
          ${plan ? `<blockquote><b>${esc(plan.status)}${plan.goal ? ' · 想' + esc(plan.goal) : ''}</b>${esc(log.get(plan.last)?.dialogue)}</blockquote>` : ''}
          ${related.map(l => `<blockquote><b>${esc(l.a)} · ${esc(l.b)}　${esc(l.tone)}</b>${esc(log.get(l.last)?.dialogue)}</blockquote>`).join('')}
          ${practice ? `<p class="path-seen">${spoken ? '这次分工已记下。' :
            p.index === 2 ? '最后可以再安排一次两人合作。让信任你的队友去说服搭档。' :
            '在行动里写出队友名字，可以掩护、隐瞒或安排两人合作。每次抉择前可单独处理一次队内关系。'}</p>` : ''}
          ${practice && !spoken && canWrite && others.length > 1 ? `<div class="pill-group">
            ${others.map(m => button('path-draft',`与${esc(m.name)}合作`,'pill',
              `data-line="我请${esc(current.name)}和${esc(m.name)}一起核对线索。"`)).join('')}
          </div>` : ''}
        </div>
      </div>
      <div class="dialog-footer">${button('close','返回','quiet-action')}
        ${talk ? button('path-open','私下谈谈 →','primary',`data-name="${esc(current.name)}"`) :
          practice && canWrite && !spoken && others.length < 2 ? button('path-draft',other ? '试写合作行动' : '试写掩护行动','primary',`data-line="${esc(suggestion)}"`) : ''}
      </div>
    </section>`);
    if (focus) dialog.querySelector('.path-person[aria-pressed=true]')?.focus({preventScroll:true});
  }
  function show(s, focus) {
    const p = s.path, closed = p.phase === 'closed', travel = p.phase === 'travel';
    const rows = new Map(s.publicLog.map(row => [row.id,row]));
    const events = s.caseFile.events.map(e => ({ ...e, row:rows.get(e.id), origin:rows.get(e.from) }));
    const echo = events.findLast(e => e.row.kind === 'echo');
    const trust = events.findLast(e => e.actor === p.partner && e.row.kind === 'bond');
    const partner = !p.partner && p.phase === 'choose' && !p.index && p.roster.length ? roster(p) :
      p.partner ? `<div class="path-bond"><b>${bond(p)}</b>${trust ? `<p>${esc(trust.row.dialogue)}</p>` : ''}</div>` : '';
    const priority = o => o.risk ? 3 : o.key === 4 ? 2 : o.companion ? 1 : 0;
    const choices = p.options?.slice().sort((a,b) => priority(b) - priority(a)).map(option => button('path-select',
      `${option.lead ? `<small>${option.companion ? esc(option.companion) + '请缨' : option.key === 4 ? '旧事重现' : '凭借'} · ${esc(option.lead)}</small>` : ''}
        <strong>${esc(option.label)}</strong>${p.previous === option.label ? '<small>上次选择</small>' : ''}
        ${option.risk ? `<span class="path-risk">${esc(option.risk)}</span>` : ''}
        ${option.detail ? `<span>${esc(option.detail)}</span>` : ''}`, 'path-choice',
      `aria-pressed="false" data-key="${option.key}"`)).join('') || '';
    const talks = (p.talks || []).map(t => {
      const plan = p.team.members.find(m => m.name === t.name).plan;
      return button('path-select', `<strong>${esc(t.label)}</strong>
        <span>${esc(rows.get(plan.sign)?.dialogue)}</span>`, 'path-choice',
        `aria-pressed="false" data-key="talk" data-name="${esc(t.name)}"`);
    }).join('');
    const stamp = closed ? '本局足迹' : travel ? '动身之前' : p.phase === 'final' ? '最后的抉择' : '关键抉择';
    const title = closed ? s.outcome?.label || s.title : p.title;
    const cause = rows.get(s.outcome?.cause);
    const history = closed && events.length ? `<ol class="path-trail">${events.filter(e => ['decision','echo','bond','team','trace','initiative'].includes(e.row.kind))
      .map(e => `<li><small>${e.actor ? esc(e.actor) + ' · ' + esc(e.before) + ' → ' + esc(e.stance) + ' ' + signed(e.delta) :
        e.row.kind === 'decision' ? '第 ' + (e.row.round+1) + ' 轮' : esc(e.row.speaker) + (e.status ? ' · ' + esc(e.status) : '')}</small>${esc(e.row.dialogue)}</li>`).join('')}</ol>` : '';
    const investigate = p.inquiry ? button('path-select', `<small>旧事重现</small><strong>${esc(p.inquiry)}</strong>
      <span>先追查这个异常，再决定本幕的行动。</span>`,'path-choice','aria-pressed="false" data-key="inquiry"') : '';
    const repair = p.repair ? button('path-select', `<strong>坦白隐情，自己承担风险</strong>
      <span>${esc(p.repair)} 理智 −1，${esc(p.partner)} 信任 +1。之后再做最后的决定。</span>`,
      'path-choice','aria-pressed="false" data-key="repair"') : '';
    const exchange = p.exchange ? button('path-select', `<strong>${esc(p.exchange)}</strong>
      <span>${esc(p.partner)} 信任 +1。放弃「${esc(p.options[0].label)}」，换取搭档的配合。</span>`,
      'path-choice','aria-pressed="false" data-key="exchange"') : '';
    const footer = closed ? (p.replay ? button('path-replay','原班重开 →','primary','data-network') :
      button('finish-dialog','确认结团 →','primary','data-network')) :
      button('path-confirm',travel ? '前往这里 →' : '按这个决定行动','primary',travel ? 'data-network' : 'data-network disabled');
    modal(stamp, `<section class="path-sheet" data-phase="${p.phase}" data-revision="${s.revision}">
      <div class="path-content">
        <small>${esc(s.scene.name)} · 第 ${s.round+1} 轮</small>
        <h3>${esc(title)}</h3>
        ${closed ? `<p class="path-ending">${esc(s.ended ? s.publicLog.at(-1)?.dialogue : s.outcome.epilogue)}</p>
          ${cause ? `<blockquote><b>改变结局的行动 · ${esc(cause.speaker)}</b>${esc(cause.dialogue)}</blockquote>` : ''}` : `
        ${travel && !p.index ? '<p>第一处抉择留在开场地点。返回那里会带队转场，已经发生的事情会保留。</p>' : ''}
        ${travel && p.last ? `<p>你选择了「${esc(p.last)}」。${p.pending ? '到了约定的地方，才能知道这一步的后果。' : ''}</p>` : ''}
        ${!travel && echo ? `<blockquote><b>${esc(echo.origin?.dialogue)} →</b>${esc(echo.row.dialogue)}</blockquote>` : ''}
        ${p.mark ? `<blockquote><b>上次，你选择了「${esc(p.oldStart)}」</b>${esc(p.mark)}这次换个做法，看看哪里会不同。</blockquote>` : ''}
        ${p.trace ? `<blockquote><b>旧事重现</b>${esc(p.trace)}</blockquote>` : ''}
        ${p.prompt ? `<p>${esc(p.prompt)}</p>` : ''}
        ${p.connection ? `<blockquote><b>守秘人建议接着「${esc(p.connection.quote)}」行动</b>已选中对应的做法，你仍可改选。</blockquote>` : ''}
        ${talks ? `<div class="path-choices path-talks"><small>${esc(p.talks[0].detail)}</small>${talks}</div>` : partner}
        ${p.blocked ? `<p class="path-warning">${p.present ? esc(p.partner) + '还没有答应配合你。' + (repair || exchange ? '恢复信任后可以一起行动。' : '') : '原来的搭档已经退场，合力行动无法执行。'}</p>` : ''}
        ${p.mediator ? `<p>${esc(p.mediator)}愿意替你担保，${esc(p.partner)}答应配合。</p>` : ''}
        ${p.blocked && p.present && !p.team.spoken && p.team.members.some(m => m.name !== p.partner && m.value > 0)
          ? `<p class="path-seen">也可以打开「队友」，试着请信任你的同伴与${esc(p.partner)}合作。</p>` : ''}
        ${choices ? `<div class="path-choices">${investigate}${choices}${repair}${exchange}</div>` : ''}
      `}
        ${p.seen.length ? `<p class="path-seen">已经历的结局 · ${p.seen.length} / ${p.known}　${p.seen.map(esc).join('、')}</p>` : ''}
        ${p.fates?.length ? `<p class="path-seen">同行结局 · ${p.fates.map(esc).join('、')}</p>` : ''}
        ${closed && p.imprint ? '<p>原班重开时，试试改变第一次抉择。留意下一个现场多出来的东西。</p>' : ''}
        ${p.replay ? '<p class="path-seen">另建存档，沿用开局阵容、角色卡和身份，关闭自动配图。原存档会保留。</p>' : ''}
        ${history}
      </div>
      <div class="dialog-footer">${button('close',closed ? '返回' : '再想想','quiet-action')}${footer}</div>
    </section>`);
    const target = focus && [...dialog.querySelectorAll('[data-key="talk"]')].find(el => el.dataset.name === focus);
    if (target) {
      select(target);
      target.focus();
      target.scrollIntoView({block:'center'});
    } else if (p.connection) select(dialog.querySelector(`.path-choice[data-key="${p.connection.key}"]`));
  }
  function select(el) {
    const actor = el.dataset.action === 'path-partner';
    for (const option of dialog.querySelectorAll(actor ? '[data-action=path-partner]' : '.path-choice')) {
      option.setAttribute('aria-pressed', String(option === el));
      if (actor) option.classList.toggle('selected',option === el);
    }
    if (!actor) {
      const submit = dialog.querySelector('[data-action=path-confirm]');
      submit.dataset.blocked = 'false';
      submit.disabled = false;
      submit.textContent = el.dataset.key === 'talk' ? '先私下谈谈' : el.dataset.key === 'repair' ? '承担风险 · 理智 −1' :
        el.dataset.key === 'exchange' ? '交出证物，放弃退路' : el.dataset.key === 'inquiry' ? '先追查异常' : '按这个决定行动';
    }
  }
  function request() {
    const form = dialog.querySelector('.path-sheet');
    const option = form.querySelector('.path-choice[aria-pressed=true]');
    const selected = option?.dataset.key;
    return { revision:Number(form.dataset.revision), phase:form.dataset.phase,
      talk:selected === 'talk' ? option.dataset.name : undefined,
      key: /^\d+$/.test(selected) ? Number(selected) : undefined, repair:selected === 'repair', exchange:selected === 'exchange',
      inquiry:selected === 'inquiry', ...form.reading,
      partner:form.querySelector('[data-action=path-partner][aria-pressed=true]')?.dataset.name };
  }
  return { strip, show, select, request, confirm, team };
};
