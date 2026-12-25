import { Hooks } from './core.js';
import { action, element } from './applications.js';
import { richText } from './text.js';
import { route } from './quests.js';
import { showNotebook, refreshNotebook, journalPages, records, portrait } from './notebook.js';
import { revealChange } from './transitions.js';

const symbols = {
  fast: 'M3 5l9 7-9 7zM12 5l9 7-9 7z',
  fit: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M9 12h6m-3-3v6',
  model: 'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10',
  die: 'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10M7 13v.8m9.2-1.3v.7M18 15v.6',
  story: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  party: 'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0m4-4a4 4 0 0 1 0 8m1 3a5 5 0 0 1 4 5v2',
  clue: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
  bag: 'M9 6V4q0-2 3-2t3 2v2M4 12q0-6 8-6t8 6v8q0 2-2 2H6q-2 0-2-2zM8 22v-7h8v7M10 11h4',
  tools: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6 3V5',
  chat: 'M4 4h16q2 0 2 2v10q0 2-2 2H9l-6 4V6q0-2 1-2zM8 9h9m-9 4h6',
  more: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  heart: 'M12 21 3 12A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 9 7z'
};

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('folio-icon');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', symbols[name]);
  svg.append(path);
  return svg;
}

function iconButton(name, title, click) {
  const button = action('', click, 'folio-tool');
  button.setAttribute('aria-label', title);
  button.title = title;
  button.append(icon(name));
  return button;
}

// Keep the folded toolbars mounted. Extensions can still register controls
// and the canvas retains the selected tool when the drawer closes.
function drawer(button, panel) {
  button.setAttribute('aria-controls', panel.id);
  function toggle(open) {
    panel.inert = !open;
    button.setAttribute('aria-expanded', String(open));
  }
  toggle(false);
  button.onclick = () => toggle(panel.inert);
  document.addEventListener('pointerdown', event => {
    if (panel.id === 'tools' && event.target.closest('#hotbar')) return;
    if (!panel.inert && !button.contains(event.target) && !panel.contains(event.target)) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || panel.inert) return;
    event.stopPropagation();
    toggle(false);
    button.focus();
  });
  panel.addEventListener('click', event => {
    if (event.target.closest('button')) toggle(false);
  });
  panel.addEventListener('change', () => toggle(false));
}

export function story(panel) {
  const scene = canvas.scene;
  if (!scene) return;
  const log = element('div', undefined, 'folio-story');
  panel.append(log);
  Hooks.callAll('renderTableStory', log, scene);
  if (log.childElementCount) return;

  const history = records();
  const current = history.at(-1);
  const journal = journalPages().find(({entry}) => entry.id === canvas.modelMaps.get(scene.background?.src)?.journal);
  const opening = !current && !canvas.visibility.active && !route()?.requireArrival && journal?.page?.text?.content;
  const title = current?.name || current?.label || (opening && journal.page.name) || scene.name;
  const note = (opening && richText(opening,{secrets:game.linshe.creating}).textContent) || publicNote(current);
  log.append(element('div', current ? '行程 · ' + scene.name : '序章 · ' + scene.name, 'folio-chapter'),
    element('h2', title));
  if (note) {
    const paragraphs = note.split(/\n+/).filter(Boolean);
    for (const paragraph of paragraphs) log.append(element('p', paragraph));
  } else if (journal) {
    log.append(action(journal.entry.name, () => journal.entry.sheet.render(true), 'folio-link'));
  } else {
    const empty = game.linshe.creating ? '从队伍中创建角色，或从资料中导入冒险。' : '队伍中暂无角色。';
    log.append(element('p', game.actors.size ? '队伍已经抵达。' : empty));
    if (game.actors.size || game.linshe.creating) log.append(action(game.actors.size ? '查看队伍' : '创建角色', () => ui.sidebar.changeTab('actors'), 'folio-link'));
    if (game.linshe.castActor && !game.actors.size) log.append(action('邀请酒馆角色', () => game.linshe.castActor(), 'folio-link'));
  }
  if (current?.choice?.label) log.append(element('p', '队伍选择 · ' + current.choice.label, 'folio-decision'));
  if (current?.check) log.append(element('small', [current.actor, current.displaySkill, current.check].filter(Boolean).join(' · '), 'folio-result'));
  if (current?.speech) log.append(element('blockquote', current.speech));
  if (history.length > 1) {
    const earlier = element('details', undefined, 'folio-earlier');
    earlier.append(element('summary', '此前经过 · ' + (history.length - 1)));
    for (const entry of history.slice(0, -1).reverse()) {
      const step = element('article', undefined, 'folio-past');
      step.append(element('b', [entry.actor, entry.name || entry.label].filter(Boolean).join(' · ')));
      if (entry.check) step.append(element('small', [entry.displaySkill, entry.check].filter(Boolean).join(' · '), 'folio-result'));
      if (entry.clue) step.append(element('p', entry.clue));
      if (entry.choice?.label) step.append(element('p', '队伍选择 · ' + entry.choice.label, 'folio-decision'));
      if (entry.choice?.epilogue) step.append(element('p', entry.choice.epilogue));
      earlier.append(step);
    }
    log.append(earlier);
  }
  Hooks.callAll('renderTableTurn', log, scene, current);
}

function publicNote(latest = records().at(-1)) {
  const q = route();
  return latest?.choice?.epilogue || latest?.clue ||
    (!canvas.visibility.active && !q?.requireArrival && q?.intro) ||
    game.linshe.campaign?.scene?.publicDesc || canvas.scene?.getFlag('linshe','caption') || '';
}

function members() {
  return canvas.tokens.placeables.filter(token => token.visible && !token.document.hidden &&
    !token.document.getFlag('linshe','cast') && token.actor?.visible && (game.user.isGM || token.actor.isOwner));
}

function renderCompanions(strip) {
  const visible = members();
  const selected = visible.find(token => token.id === game.linshe.manualToken) ||
    visible.find(token => token.controlled) || visible[0];
  const leader = document.querySelector('#leader');
  const actor = selected?.actor;
  const name = selected?.name || actor?.name;
  const stats = ['hp','san'].map(key => {
    const value = actor?.system[key] ?? actor?.system.attributes?.[key] ?? actor?.system.attribs?.[key];
    const number = value?.value ?? value;
    return Number.isFinite(number) ? key.toUpperCase() + ' ' + number : '';
  }).filter(Boolean).join(' · ');
  const face = selected?.document.texture?.src || actor?.img;
  const performer = game.linshe.performer(actor?.id);
  const discuss = document.querySelector('#discuss');
  if (discuss) {
    const guests = visible.filter(token => game.linshe.performer(token.document.actorId)?.kind === 'character');
    discuss.hidden = !guests.length || canvas.visibility.active;
    discuss.onclick = () => game.linshe.discuss((guests.includes(selected) ? selected : guests[0]).document.actorId);
  }
  const invite = !game.actors.size && game.linshe.castActor;
  const signature = JSON.stringify([name,stats,face,!!performer,!!invite]);
  if (signature !== leader.dataset.stamp) {
    leader.dataset.stamp = signature;
    leader.classList.toggle('has-performer', !!performer);
    const text = element('span');
    text.append(element('strong', name || (invite ? '邀请酒馆角色' : '队伍')));
    if (stats) text.append(element('small', stats));
    leader.replaceChildren(actor ? portrait(face,name) : icon('party'), text);
    if (game.linshe.mapPlay && leader.dataset.actor && leader.dataset.actor !== actor?.id) {
      revealChange(leader.firstElementChild, 'rotate(-16deg) scale(.7)');
    }
    leader.dataset.actor = actor?.id ?? '';
  }
  const keys = new Set(visible.map(token => token.id));
  for (const button of [...strip.children]) if (!keys.has(button.dataset.id)) button.remove();
  for (const [index, token] of visible.entries()) {
    const actor = token.actor;
    const hp = actor.system.hp ?? actor.system.attributes?.hp ?? actor.system.attribs?.hp;
    const value = typeof hp === 'number' ? hp : hp?.value;
    const text = Number.isFinite(value) ? value + (Number.isFinite(hp?.max) ? ' / ' + hp.max : '') : '';
    const guest = game.linshe.performer(token.document.actorId);
    const img = guest?.standing || token.document.texture?.src || actor.img;
    let button = [...strip.children].find(node => node.dataset.id === token.id);
    if (!button) {
      button = action('', () => {
        const piece = members().find(member => member.id === button.dataset.id);
        if (!piece) return;
        if (piece.controlled) return piece.actor.sheet.render(true);
        if (!piece.control()) return;
        const {x,y,scale} = canvas.scenePosition;
        const view = canvas.app.view;
        if (Math.abs(piece.center.x-x)*scale > view.clientWidth*.4 || Math.abs(piece.center.y-y)*scale > view.clientHeight*.32) {
          void canvas.animatePan({ ...piece.center, duration:300 });
        }
      });
      button.dataset.id = token.id;
    }
    if (strip.children[index] !== button) strip.insertBefore(button, strip.children[index] || null);
    const name = token.name || actor.name;
    const occupation = actor.system.build?.occupation;
    const stamp = JSON.stringify([name, img, text, !!guest?.standing, guest?.kind, occupation]);
    if (button.dataset.stamp !== stamp) {
      button.dataset.stamp = stamp;
      const detail = element('span');
      detail.append(element('strong', name));
      if (occupation || guest?.kind) detail.append(element('small', occupation || (guest.kind === 'player' ? '自己扮演' : '酒馆角色')));
      if (text) {
        const life = element('small', text);
        life.prepend(icon('heart'));
        life.setAttribute('aria-label', '生命 ' + text);
        detail.append(life);
      }
      button.classList.toggle('has-performer', !!guest);
      const figure = portrait(img,name);
      if (guest?.standing) figure.classList.add('standing');
      button.replaceChildren(figure, detail);
    }
    button.title = (token.controlled ? '查看角色卡 · ' : '选择 · ') + name;
    button.setAttribute('aria-pressed', String(token.controlled || token === selected));
  }
  strip.hidden = !visible.length;
  if (strip.hidden) {
    strip.inert = true;
    leader.setAttribute('aria-expanded','false');
  }
}

export function mountFolio() {
  document.body.classList.toggle('map-play', game.linshe.mapPlay);
  const {nav, directories, toggle} = ui.sidebar;
  const mapActions = document.querySelector('#map-actions');
  const strip = document.querySelector('#companions');
  const storyTab = action('叙事', () => ui.sidebar.changeTab('story'));
  storyTab.dataset.tab = 'story';
  storyTab.prepend(icon('story'));
  nav.querySelector('[data-tab=actors]').prepend(icon('party'));
  nav.querySelector('[data-tab=chat]').prepend(icon('chat'));
  const more = iconButton('more','更多面板');
  nav.prepend(storyTab);
  nav.append(more);
  drawer(more, directories);
  const bag = iconButton('bag','物品手帖', () => showNotebook('items'));
  const clues = iconButton('clue','线索手帖', () => showNotebook('clues'));
  bag.append('物品');
  clues.append('线索');
  mapActions.prepend(bag, clues);
  if (game.linshe.discuss) {
    const discuss = iconButton('chat', '和队友商量');
    discuss.append('商量');
    discuss.id = 'discuss';
    discuss.hidden = true;
    mapActions.insertBefore(discuss, toggle);
  }
  toggle.classList.add('folio-tool');

  const tools = iconButton('tools','地图工具');
  const fit = iconButton('fit',game.linshe.mapPlay ? '复位视角' : '全图', () => canvas.fit({animate:true}));
  fit.id = 'map-fit';
  const model = iconButton('model','切换地图', () => {
    const {id} = canvas.scene;
    if (canvas.originalMaps.has(id)) canvas.originalMaps.delete(id);
    else canvas.originalMaps.add(id);
    canvas.paint();
    refreshMapButton();
  });
  function refreshMapButton() {
    model.hidden = !canvas.modelMap;
    const active = !model.hidden && !canvas.originalMaps.has(canvas.scene.id);
    model.setAttribute('aria-pressed',String(active));
    model.title = active ? '查看原画' : '查看沙盘';
    model.setAttribute('aria-label',model.title);
  }
  drawer(tools, document.querySelector('#tools'));
  const quick = iconButton('fast','快捷行动',async () => {
    const on = !game.settings.get('linshe','quickPlay');
    quick.disabled = true;
    try {
      await game.settings.set('linshe','quickPlay',on);
      ui.notifications.info(on ? '已直显骰点。按 Alt + Enter 执行当前行动，走近后停下。' : '已恢复常规操作和骰子演出。');
    } catch (error) { ui.notifications.warn(error.message); }
    finally { quick.disabled = false; }
  });
  function updateQuick() {
    const on = game.settings.get('linshe','quickPlay');
    quick.setAttribute('aria-pressed', String(on));
    quick.title = on ? '关闭快捷行动' : '快捷行动 · 直显骰点，Alt + Enter 执行当前行动';
  }
  // The guided table has its own investigation-only preference.
  if (game.linshe.finishGuide) quick.hidden = true;
  document.querySelector('#rail').append(fit,model,quick,tools);
  updateQuick();
  const leader = document.querySelector('#leader');
  drawer(leader, strip);
  const openRoster = leader.onclick;
  leader.onclick = () => {
    if (strip.hidden && !game.actors.size && game.linshe.castActor) return game.linshe.castActor();
    return strip.hidden ? ui.sidebar.changeTab('actors') : openRoster();
  };
  const roll = action('掷骰', () => {
    ui.sidebar.changeTab('chat');
    document.querySelector('#chat-message').focus();
  }, 'quick-roll');
  roll.prepend(icon('die'));
  const primary = action('', null, 'quick-roll scene-action');
  primary.hidden = true;
  document.querySelector('#acting').append(roll, primary);
  const brief = document.querySelector('#brief');
  brief.onclick = () => ui.sidebar.changeTab('story');
  const refreshAction = () => {
    const scene = canvas.scene;
    const command = {};
    if (scene) Hooks.callAll('getTableAction', command, scene);
    primary.hidden = !command.run;
    primary.disabled = Boolean(command.disabled);
    primary.onclick = command.run ?? null;
    primary.textContent = command.label ?? '';
    const note = command.hint || publicNote();
    brief.querySelector('strong').textContent = command.hint ? '当前目标' : note ? '守秘人' : '叙事';
    const line = brief.querySelector('span');
    const next = note || scene?.name || game.world.title;
    if (line.textContent !== next) {
      if (line.textContent && game.linshe.mapPlay) revealChange(line, 'translateX(-16px)');
      line.textContent = next;
    }
  };
  Hooks.on('controlToken', refreshAction);
  Hooks.on('pauseGame', refreshAction);
  Hooks.on('refreshTableAction', refreshAction);
  Hooks.on('updateSetting', setting => {
    if (setting.key === 'linshe.quickPlay') { updateQuick(); refreshAction(); }
  });
  Hooks.on('linsheWorldSync', updateQuick);
  document.addEventListener('keydown', event => {
    if (!event.altKey || event.key !== 'Enter' || event.repeat || event.isComposing || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey || game.paused || game.linshe.finishGuide ||
        !game.settings.get('linshe','quickPlay') || document.querySelector('dialog[open], .application') ||
        event.target.closest('input,textarea,select,[contenteditable=true]')) return;
    const current = document.querySelector('.exploration:not([hidden]) button[data-manual]') || primary;
    if (current.disabled || !current.getClientRects().length) return;
    event.preventDefault();
    current.click();
  });
  const refresh = () => {
    const scene = canvas.scene;
    updateQuick();
    const number = game.scenes.contents.indexOf(scene) + 1;
    document.querySelector('#scene-no').textContent = String(number).padStart(2,'0');
    const chapter = document.querySelector('#chapter');
    chapter.textContent = scene?.getFlag('linshe','caption') || game.world.title;
    chapter.hidden = !chapter.textContent || chapter.textContent === scene?.name;
    refreshAction();
    refreshMapButton();
    renderCompanions(strip);
    refreshNotebook();
  };
  if (!game.linshe.safeMode && !game.linshe.authoring) ui.sidebar.collapse();
  for (const hook of ['sightRefresh','linsheNpcToggle','controlToken']) {
    Hooks.on(hook, () => renderCompanions(strip));
  }
  return {refresh};
}
