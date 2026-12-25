import { action, element } from './applications.js';
import { Hooks } from './core.js';
import { activeStage, route } from './quests.js';
import { entryType } from './sheet-zh.js';
import { leaveWindow, revealChange } from './transitions.js';

export function portrait(src, name) {
  const frame = element('span', name?.slice(0,1), 'folio-portrait');
  if (src) {
    const image = element('img');
    image.alt = '';
    image.onerror = () => image.remove();
    image.src = src;
    frame.append(image);
  }
  return frame;
}

// Never enumerate planned stages, unchosen branches or another seat's notes.
export function records() {
  const q = route();
  if (!q || canvas.visibility.active) return [];
  const history = [...q.history];
  if (q.arrival) history.splice(q.arrival.index, 0, q.arrival);
  return history;
}

export function journalPages() {
  return game.journal.filter(entry => entry.visible).map(entry => ({
    entry, page: entry.pages.filter(page => page.visible).sort((a,b) => (a.sort || 0) - (b.sort || 0))[0]
  }));
}

let book;

async function leave(after) {
  if (!book || book.dialog.classList.contains('leaving')) return;
  const {dialog} = book;
  await leaveWindow(dialog);
  dialog.close();
  dialog.remove();
  book = null;
  after?.();
}

function openSheet(doc) {
  leave(() => {
    if (doc.visible) doc.sheet.render(true);
  });
}

function ticket(title, info, stamp, onClick) {
  const line = onClick ? action('', onClick) : element('div');
  line.className = 'case-ticket';
  const body = element('span');
  body.append(element('strong', title));
  if (info) body.append(element('small', info));
  line.append(body, element('b',stamp));
  return line;
}

function owners() {
  return game.actors.filter(actor => actor.testUserPermission(game.user,'OBSERVER'));
}

function inventory(page, actor) {
  const items = actor ? actor.items : game.items;
  const rows = items.filter(item => item.visible);
  const head = element('header');
  head.append(element('h2', actor?.name || '世界物品'), element('span', '物品', 'case-stamp'));
  page.append(head);
  const list = element('div', undefined, 'case-list');
  for (const item of rows) {
    const type = item.type === 'gear' ? '随身物品' : entryType('Item', item.type);
    const quantity = item.system?.quantity;
    const line = ticket(item.name, type, Number.isFinite(quantity) ? '× '+quantity : '›', () => openSheet(item));
    if (item.img) line.prepend(portrait(item.img, item.name));
    list.append(line);
  }
  if (!rows.length) list.append(element('p', actor ? '未携带物品。' : '这里还没有世界物品。'));
  page.append(list, action(actor ? '查看角色卡' : '查看世界物品', () => {
    if (actor) openSheet(actor);
    else leave(() => ui.sidebar.changeTab('items'));
  }, 'case-action'));
}

function clues(page) {
  const head = element('header');
  head.append(element('h2', '调查线索'), element('span', '手记', 'case-stamp'));
  const list = element('div', undefined, 'case-list');
  const current = !canvas.visibility.active && activeStage();
  Hooks.callAll('renderTableClues', list, ticket);
  if (current) list.append(ticket(current.name, canvas.scene.regions.get(current.region)?.name, '待查',
    () => leave(() => ui.sidebar.changeTab('story'))));
  for (const record of records().reverse()) {
    const note = [record.clue, record.actor && record.check && record.actor+' · '+record.check,
      record.choice?.label].filter(Boolean).join('\n');
    list.append(ticket(record.name || record.label, note, '已录'));
  }
  for (const {entry,page} of journalPages()) {
    list.append(ticket(entry.name, page?.name === entry.name ? '' : page?.name, '查阅', () => openSheet(entry)));
  }
  if (!list.childElementCount) list.append(element('p','暂无线索。'));
  page.append(head, list, action('打开日志', () => leave(() => ui.sidebar.changeTab('journal')), 'case-action'));
}

function photograph(scene, actor) {
  const photo = element('figure', undefined, 'case-photo');
  const map = canvas.showingModel ? canvas.modelMap : scene?.background?.src;
  const src = actor ? actor.img : !canvas.visibility.active && map;
  const image = element('img');
  image.alt = '';
  image.onerror = () => image.remove();
  if (src) {
    image.src = src;
    photo.append(image);
  }
  if (actor) photo.classList.add('case-headshot');
  photo.append(element('figcaption', actor ? actor.name : scene?.name));
  if (!actor && !src && scene && !canvas.visibility.active) Hooks.callAll('renderTablePhoto', photo, scene);
  return photo;
}

function fill() {
  const {mode, left, right, tabs} = book;
  const scene = canvas.scene;
  const people = owners();
  const actor = people.find(a => a.id === book.actorId);
  for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.dataset.mode === mode));
  const head = element('header');
  head.append(element('strong',mode === 'items' ? '随身物品' : '现场记录'),element('i',scene?.name));
  const previousChoices = left.querySelector('.case-owners');
  const choices = element('div',undefined,'case-owners');
  const keepFocus = previousChoices?.contains(document.activeElement);
  if (mode === 'items') {
    for (const person of [...people,null]) {
      const button = action('', () => {
        if (book.actorId === person?.id) return;
        book.actorId = person?.id;
        fill();
      });
      button.setAttribute('aria-pressed',String(person?.id === actor?.id));
      const label = person?.name || '世界';
      button.title = label;
      button.append(portrait(person?.img,person ? label : '◇'), element('span',label));
      choices.append(button);
    }
  } else {
    for (const person of people) {
      const button = action('', () => openSheet(person));
      button.append(portrait(person.img,person.name),element('span',person.name));
      button.title = person.name;
      choices.append(button);
    }
  }
  left.replaceChildren(head, photograph(scene,mode === 'items' && actor), choices);
  choices.scrollLeft = previousChoices?.scrollLeft || 0;
  choices.scrollTop = previousChoices?.scrollTop || 0;
  const selected = choices.querySelector('[aria-pressed=true]');
  if (keepFocus) selected?.focus({preventScroll:true});
  const offset = right.querySelector('.case-list')?.scrollTop;
  right.replaceChildren();
  if (mode === 'items') inventory(right,actor);
  else clues(right);
  const key = [scene?.id, mode, book.actorId].join(':');
  if (book.key !== key) {
    if (book.key) {
      revealChange(right, 'perspective(1050px) var(--page-turn)');
      revealChange(left.querySelector('figure'), 'translate(-12px,-14px) rotate(-8deg) scale(1.06)');
    }
    if (game.linshe.mapPlay) right.querySelector('.case-stamp').classList.add('imprint');
    selected?.scrollIntoView({block:'nearest',inline:'nearest'});
  } else right.querySelector('.case-list').scrollTop = offset || 0;
  book.key = key;
}

export function refreshNotebook() {
  if (book && !book.dialog.classList.contains('leaving')) fill();
}

export function showNotebook(mode) {
  if (book) return;
  const dialog = element('dialog',undefined,'case-book');
  dialog.setAttribute('aria-label','调查手帖');
  const header = element('header');
  const tabs = element('nav');
  for (const [type,name] of [['items','物品'],['clues','线索']]) {
    const tab = action(name, () => {
      if (book.mode === type) return;
      book.mode = type;
      fill();
    });
    tab.dataset.mode = type;
    tabs.append(tab);
  }
  const close = action('×',() => leave(),'case-close');
  close.setAttribute('aria-label','关闭手帖');
  header.append(element('strong','调查手帖'),tabs,close);
  const binder = element('div',undefined,'case-binder');
  const left = element('section'), right = element('section');
  const rings = element('div',undefined,'case-rings');
  for (let i=0;i<7;i++) rings.append(element('i'));
  binder.append(left,rings,right);
  dialog.append(header,binder);
  dialog.oncancel = event => { event.preventDefault(); leave(); };
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) leave();
  };
  const people = owners();
  const selected = canvas.tokens.controlled[0]?.document.actorId || canvas.tokens.get(game.linshe.manualToken)?.document.actorId || game.user.character?.id;
  const actorId = people.find(a=>a.id === selected)?.id ?? people[0]?.id;
  book = {dialog,mode,tabs,left,right,actorId};
  document.body.append(dialog);
  dialog.showModal();
  fill();
}
