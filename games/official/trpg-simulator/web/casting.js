// Runs in the official game, outside the extension frame. The host only
// submits a choice of who plays the part, never a caller-supplied persona.
export function castingRoster(view, characters, assets) {
  const { player } = assets;
  function person(kind, character, expressions = {}) {
    const { name, avatar_path, avatar, standing_url, personaSummary } = character;
    const standing = expressions.normal || standing_url || Object.values(expressions)[0];
    return { kind, name, avatar: avatar || avatar_path || standing, standing, summary: personaSummary };
  }
  return [
    person('player', player, player.expressions),
    ...view.orderCharacters(characters, assets).map(character => person('character', character,
      Object.hasOwn(assets.characters, character.name) ? assets.characters[character.name] : {})),
  ];
}

export const performerChoice = person => !person ? null :
  person.kind === 'player' ? { kind: 'player' } : { kind: 'character', name: person.name };

export function choosePerformer(root, { roster, role, current, taken, resetLabel, esc, avatar, cancel, apply }) {
  const same = (a, b) => a && (a.name === b.name || a.kind === 'player' && b.kind === 'player');
  const owner = person => taken.find(p => same(p, person));
  const available = person => !same(current, person) && !owner(person);
  const label = person => person.kind === 'player' ? `自己 · ${person.name}` : person.name;
  let picked = roster.find(person => person.kind === 'character' && available(person)) || roster.find(available);
  root.innerHTML = `<div class="casting-grid">
    <div class="casting-list">
      <input type="search" placeholder="搜索酒馆角色" aria-label="搜索酒馆角色" autocomplete="off">
      <div class="casting-people" role="group" aria-label="扮演者">
        ${roster.map((p, index) => {
          const busy = owner(p);
          const here = same(current, p);
          return `<button type="button" data-candidate="${index}" ${busy || here ? 'disabled' : ''}>
            ${avatar(p)}<span><strong>${esc(label(p))}</strong><small>${esc(here ? '正在扮演' : busy ? '已饰演 ' + busy.role :
              p.kind === 'player' ? '手动操作' : p.summary || '酒馆角色')}</small></span></button>`;
        }).join('')}
      </div>
      <p class="casting-empty" hidden>没有找到同名角色</p>
      ${roster.some(p => p.kind === 'character') ? '' : '<p>酒馆里还没有可选角色，招募后再来。</p>'}
    </div>
    <div class="casting-preview" aria-live="polite"></div>
  </div>
  <div class="casting-actions">
    <button type="button" data-cast-back>返回</button>
    ${current && resetLabel ? `<button type="button" data-cast-reset>${esc(resetLabel)}</button>` : ''}
    <button type="button" data-cast-apply class="primary">${role ? '确定扮演' : '邀请入团'}</button>
  </div>`;
  const choices = [...root.querySelectorAll('[data-candidate]')];
  const preview = root.querySelector('.casting-preview');
  const confirm = root.querySelector('[data-cast-apply]');
  function select(person) {
    picked = person;
    choices.forEach((node, index) => node.setAttribute('aria-pressed', String(roster[index] === picked)));
    confirm.disabled = !picked;
    preview.innerHTML = !picked ? '<p>暂时没有其他可选的扮演者。</p>' : `<div class="casting-figure ${picked.standing ? '' : 'avatar-only'}">
      ${avatar({ standing: picked.standing || picked.avatar })}</div>
      <div class="casting-caption"><strong>${esc(label(picked))}</strong>${role ? `<span>饰 · ${esc(role)}</span>` : ''}
        <small>${picked.kind === 'player' ? '由你亲自行动' : '保留原有性格和说话习惯'}</small></div>`;
  }
  const search = root.querySelector('input');
  search.oninput = e => {
    e.stopPropagation();
    const term = search.value.trim().toLocaleLowerCase();
    choices.forEach((node, index) => { node.hidden = !label(roster[index]).toLocaleLowerCase().includes(term); });
    root.querySelector('.casting-empty').hidden = choices.some(node => !node.hidden);
    if (!picked || choices[roster.indexOf(picked)].hidden) {
      const next = choices.findIndex(node => !node.disabled && !node.hidden);
      select(roster[next]);
    }
  };
  root.onclick = e => {
    const button = e.target.closest('button');
    if (!button || button.disabled) return;
    e.stopPropagation();
    if (button.hasAttribute('data-cast-back')) return cancel();
    if (button.hasAttribute('data-cast-reset')) return apply(null, e);
    if (button === confirm && picked) return apply(picked, e);
    if (button.hasAttribute('data-candidate')) select(roster[Number(button.dataset.candidate)]);
  };
  select(picked);
}

// A conversation stays in the parent dialog. Opening it, selecting a
// teammate or filling a suggested question never initiates inference.
export function companionConversation(root, { guests, actorId, avatar, esc, send, cancel, notice }) {
  let index = Math.max(0, guests.findIndex(p => p.actorId === actorId));
  const drafts = new Map();
  let pending, disposed = false;
  function render() {
    const guest = guests[index];
    const { name, role, standing, exchanges } = guest;
    root.innerHTML = `<div class="table-talk">
      <div class="casting-preview"><div class="casting-figure ${standing ? '' : 'avatar-only'}">
        ${avatar({ standing: standing || guest.avatar })}</div><div class="casting-caption"><strong>${esc(name)}</strong>
        ${name !== role ? `<span>饰 · ${esc(role)}</span>` : ''}</div></div>
      <div class="talk-body">
        ${guests.length > 1 ? `<div class="setup-tabs">${guests.map((p, i) => `<button type="button" data-talk-to="${i}" aria-pressed="${i === index}">${esc(p.name)}</button>`).join('')}</div>` : ''}
        <div class="talk-history" aria-live="polite">
          ${exchanges.map(line => `<p>你 · ${esc(line.question)}</p><small>${esc(name)}${esc(line.gesture)}</small><blockquote>${esc(line.speech)}</blockquote>`).join('') ||
            `<p>和${esc(name)}聊聊眼前的事。商量不会消耗回合。</p>`}
        </div>
        <div class="talk-topics"><button type="button">你觉得下一步怎么走？</button><button type="button">有什么让你不安吗？</button></div>
        <textarea rows="2" maxlength="300" aria-label="和队友商量" placeholder="说说你的打算，或问一条线索…">${esc(drafts.get(index))}</textarea>
        <div class="casting-actions"><small role="status">仅本局可见</small><button type="button" class="primary" data-ask>请队友回应 · AI</button></div>
      </div></div>`;
    const log = root.querySelector('.talk-history');
    log.scrollTop = log.scrollHeight;
    const field = root.querySelector('textarea');
    const ask = root.querySelector('[data-ask]');
    const status = root.querySelector('[role=status]');
    const sync = () => { ask.disabled = !field.value.trim() || !!pending; };
    sync();
    field.oninput = sync;
    for (const tab of root.querySelectorAll('[data-talk-to]')) tab.onclick = () => {
      drafts.set(index, field.value);
      index = Number(tab.dataset.talkTo);
      render();
    };
    for (const topic of root.querySelectorAll('.talk-topics button')) topic.onclick = () => {
      field.value = topic.textContent;
      field.focus();
      sync();
    };
    ask.onclick = async event => {
      if (!event.isTrusted || pending || !field.value.trim() || disposed) return;
      for (const el of root.querySelectorAll('button,textarea')) el.disabled = true;
      status.textContent = '正在等' + name + '回应…';
      try {
        pending = send(guest.actorId, field.value.trim());
        const line = await pending;
        if (disposed) return;
        drafts.delete(index);
        guest.exchanges = [...exchanges, line].slice(-6);
      } catch (error) {
        if (disposed) return;
        drafts.set(index, field.value);
        notice(error.message, true);
      } finally { pending = null; }
      render();
    };
  }
  render();
  return () => {
    disposed = true;
    if (pending) cancel();
  };
}
