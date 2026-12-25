import { depart, inspectPlatform, platformPanel, platformRecord, reporterName } from './finale.js';
import { investigationDice, skillName } from '../../check-rules.js';
import { approachPath, followApproach } from '../../navigation.js';
import { mountStationGuide } from './guide.js';
import { rememberPartner, stationReceipt } from './receipt.js';
import { showTicket } from './ticket-view.js';
import { randomID } from '../../core.js';
import { currentDicePresentation } from '../../dice-tray.js';
import { aimAt, discovery as showDiscovery } from './station-effects.js';
const id = 'echo-station';
const sceneId = 'echoPlatform0001';
Hooks.on('linsheDrawAtmosphere', (ctx, scene, seconds) => guide?.point(ctx, seconds));
const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;
const locations = [
  { key: 'ticket', label: '售票窗', door: 'officeDoor', side: '左', skill: '侦查',
    get clue() { return `车票背后有父亲的笔迹。信封里装着一张合照，照片上的孩子是七年前的${reporterName()}。`; } },
  { key: 'radio', label: '广播室', door: 'studioDoor', side: '右', skill: '聆听',
    get clue() { return `收音机里传来${reporterName()}小时候的声音：“爸爸，为什么每晚都要等一班不会来的车？”`; } },
  { key: 'brief', label: '邮筒' },
];
const platformSites = [{ key: 'bench', label: '长椅' }, { key: 'clock', label: '站钟' }];
let guide;
let chosenSite;
const objects = {
  ticket:{x:280,y:400,width:280,height:104}, radio:{x:1320,y:400,width:280,height:104},
  brief:{x:800,y:520,width:124,height:124}, bench:{x:390,y:780,width:200,height:85},
  clock:{x:1318,y:156,width:134,height:134},
};

// A look is free. Only the explicit investigation action may roll dice,
// advance time or write the outcome of a station encounter.
Hooks.on('getMapNoteActions',(scene,actions)=>{
  const hall=scene.id===sceneId;
  if (!hall && !scene.getFlag(id,'ending')) return;
  const found=scene.getFlag(id,'discovered') || [];
  for (const {key,label} of hall ? locations : platformSites) {
    if (hall && !scene.notes.get(key)?.entryId) continue;
    const record=!hall && platformRecord(scene,key);
    if (!hall && (game.linshe.authoring || !game.user.isGM && !record)) continue;
    actions.set(key,{
      area:hall && (scene.background?.src!=='modules/echo-station/hall.svg' ||
        canvas.weather.keeperSet || canvas.weather.pinned) ? null : objects[key],
      done:hall ? found.includes(key) : !!record,
      open() {
        if (record) return ui.notifications.info(record.content,{scene:scene.id});
        if (working || game.linshe.authoring || !game.user.isGM || !pendingSites(scene).some(s=>s.key===key)) return;
        if (guide?.active && hall) guide.choose(key);
        else chosenSite=key;
        Hooks.callAll('refreshTableAction');
        if (!hall) ui.notifications.info('已选中'+label+'，走近后点「调查」聆听余音。',{scene:scene.id});
      },
    });
  }
});

// Earlier saves contain their own copy of the station manual. Update its
// original instructions in the reader without writing to the saved journal.
Hooks.on('renderRecordSheet',(sheet,root)=>{
  if (game.linshe.authoring || sheet.document?.id!=='stationBriefing1') return;
  for (const p of root.querySelectorAll('.journal-pages p')) {
    if (p.childElementCount) continue;
    const text=p.textContent;
    const updated=text.replace('靠近菱形标注','靠近地点标记')
      .replace('点门上的「关」打开通道。点下方角色名切换调查员，双击棋子查看技能或物品。',
        '点「开门」打开通道。点头像选中调查员，点棋子下方的名字查看技能或物品。')
      .replace('双击菱形标注阅读资料。','点地点名、车票、收音机或邮筒阅读资料。');
    if (updated!==text) p.textContent=updated;
  }
});

function pendingSites(scene) {
  if (scene.id !== sceneId) return platformSites.filter(site => !platformRecord(scene, site.key));
  const found = scene.getFlag(id, 'discovered') || [];
  if (found.includes('brief')) return [];
  const rooms = locations.filter(site => site.skill && !found.includes(site.key));
  return rooms.length ? rooms : locations.filter(site => !site.skill);
}

function investigator(remaining) {
  const available = canvas.tokens.placeables.filter(t => t.visible && !t.document.hidden && t.actor?.visible);
  const selected = available.find(t => t.controlled);
  if (selected || !guide?.active) return selected || available[0];
  // Selection is local to the tab. Reopening a save at a check should not
  // send the other investigator across the station to repeat the approach.
  const sites = remaining ?? pendingSites(canvas.scene);
  return available.find(t => sites.some(site => inReach(t, site))) || available[0];
}

function siteSkill(site) {
  const actor = investigator()?.actor ?? game.user.character;
  return skillName(actor, site.skill);
}

// A system-independent region behavior. Entering the room gives a public
// sensory hint. Only an explicit investigation can reveal a clue.
class StationAtmosphere extends foundry.data.regionBehaviors.RegionBehaviorType {
  static defineSchema() {
    const { StringField } = foundry.data.fields;
    return { site: new StringField(), hint: new StringField() };
  }
  static events = {
    [CONST.REGION_EVENTS.TOKEN_MOVE_IN]({ data: { token } }) {
      if (this.scene !== canvas.scene || !token.actor?.isOwner || !this.region.tokens.has(token)) return;
      if (guide?.active || this.scene.getFlag(id, 'discovered')?.includes(this.site)) return;
      ui.notifications.info(token.name + ' · ' + this.hint, { scene: sceneId });
    },
  };
}
Hooks.once('init', () => {
  game.settings.register(id, 'instantCheck', {
    name: '回声站 · 调查直接显示结果', scope: 'client', type: Boolean, default: false, config: true,
  });
  CONFIG.RegionBehavior.dataModels['echo-station.atmosphere'] = StationAtmosphere;
  CONFIG.RegionBehavior.typeLabels['echo-station.atmosphere'] = '回声站 · 房间提示';
});

// Skip only the presentation of our saved investigations. Free rolls, other
// modules and the processing of the chat message itself remain untouched.
Hooks.on('linsheShowMessageDice', message => {
  if (message.getFlag(id, 'site') && message.getFlag('linshe', 'check') && game.settings.get(id, 'instantCheck')) return false;
});

class InvestigationLog extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: 'station-investigation', classes: ['station-notebook'], position: { width: 400 },
    window: { title: '回声站 · 调查手记', resizable: true },
    actions: {
      locate(_event, button) {
        const note = canvas.scene.notes.get(button.dataset.site);
        if (!note) return ui.notifications.warn('标注已移除');
        canvas.focusPoint(note, { scale: 1 });
        return this.close();
      },
    },
  };
  static TABS = { book: { initial: 'sites', tabs: [
    { id: 'sites', label: '现场线索' }, { id: 'records', label: '调查记录' },
  ] } };
  static PARTS = {
    tabs: { template: 'templates/generic/tab-navigation.hbs' },
    sites: { template: 'modules/echo-station/sites.hbs' },
    records: { template: 'modules/echo-station/records.hbs' },
  };
  async _preparePartContext(part, context, options) {
    const data = await super._preparePartContext(part, context, options);
    const found = canvas.scene.getFlag(id, 'discovered') || [];
    if (part === 'sites') {
      data.sites = locations.map(site => ({
        key: site.key, label: site.label, done: found.includes(site.key),
        hint: found.includes(site.key) ? site.clue || '信的去向已经决定。' :
          site.skill ? '靠近标注后检定「' + siteSkill(site) + '」。' : '调查完两侧房间后回到邮筒旁。',
      }));
    }
    if (part === 'records') {
      data.entries = game.messages.filter(message => message.visible && message.getFlag(id, 'site')).map(message =>
        ({ name: message.speaker?.alias, label: message.flavor, text: message.content }));
    }
    return data;
  }
}
const notebook = new InvestigationLog();
Hooks.on('updateScene', scene => {
  if (notebook.rendered && scene.id === sceneId) notebook.render({ parts: ['sites', 'records'] });
});
Hooks.on('canvasTearDown', () => { chosenSite=null; notebook.close(); });

function inReach(token, site) {
  const note = canvas.scene.notes.get(site.key);
  return note && Math.hypot(note.x - token.center.x, note.y - token.center.y) <= canvas.grid.size * 2 &&
    !token.checkCollision(note, { type: 'sight' });
}

let working = false;
let lastWarning;
async function perform(task) {
  if (working) return;
  const scene = canvas.scene;
  if (game.paused) return ui.notifications.warn('请先解除暂停');
  lastWarning?.remove();
  lastWarning = null;
  working = true;
  Hooks.callAll('refreshTableAction');
  try { await task(scene); }
  catch (error) { lastWarning = ui.notifications.warn(error.message, { scene: scene.id }); }
  finally {
    working = false;
    Hooks.callAll('refreshTableAction');
  }
}

async function approach(scene, token, site) {
  if (token.routing || token._moving) return ui.notifications.info('请等待移动结束。');
  const note = scene.notes.get(site.key);
  if (!note) throw new Error('标注已移除，请先恢复标注。');
  const plan = approachPath(token, note, []);
  if (!plan) throw new Error('无法走到' + site.label + '，请检查门和挡路的棋子。');
  token.routing = true;
  try {
    if (!token.control()) return;
    if (canvas.environment.cycle) void canvas.framePath([...plan.points, note]);
    await followApproach(token, plan.points, () => !document.hidden && token.controlled && scene.notes.get(site.key) === note);
  } finally { token.routing = false; }
}

// Keep the roll, elapsed minute and clue in one revision. A failed write
// must not leave a message or charge time for a clue the party never got.
async function searchRoom(scene, token, site) {
  const { roll, content, ...check } = await token.actor.rollSkill(site.skill,
    { dice: investigationDice(token.actor, site.skill), token, create: false, notify: false });
  const data = await roll.toMessage({ speaker: ChatMessage.getSpeaker({ token }), flavor: site.label + ' · ' + check.displaySkill,
    flags: { [id]: { site: site.key }, linshe: { check } },
    content: content + (check.success ? '。' : '，花了一分钟才找到。') + site.clue }, { create: false });
  data._id = randomID();
  const options = { adventure: id, keepId: true };
  const message = CONFIG.ChatMessage.documentClass._prepareBatch('Create', [data], options);
  let discovery;
  await game.commit(async () => {
    const found = scene.getFlag(id, 'discovered') || [];
    if (canvas.scene !== scene || game.paused || found.includes(site.key) || token.document.object !== token ||
        !inReach(token, site)) throw new Error('调查进度或位置已变化，请重新确认。');
    discovery = CONFIG.Scene.documentClass._prepareBatch('Update', [
      { _id: scene.id, ['flags.' + id + '.discovered']: [...found, site.key] }
    ], options);
    if (!await message.apply() || !await discovery.apply() || !scene.getFlag(id, 'discovered')?.includes(site.key)) {
      throw new Error('扩展取消了本次调查。');
    }
    rememberPartner(site, token, check, data._id);
    if (!check.success) game.values['core.time'] = game.time.worldTime + 60;
  });
  message.notify();
  discovery.notify();
  Hooks.callAll('linsheSkillCheck', token.actor, { ...check, roll, content }, roll);
  await currentDicePresentation();
  if (canvas.scene !== scene || document.hidden) return;
  showDiscovery(scene, site.key, check.success);
  if (guide?.active) {
    if (scene === canvas.scene) canvas.fit({ animate: true });
    return;
  }
  ui.notifications.info(site.clue, { scene: sceneId });
  if (scene === canvas.scene && token.visible) {
    void canvas.interface.createScrollingText(token.center, check.displaySkill + ' ' + check.total + ' / ' + check.target +
      (check.success ? '　成功' : '　耗时 +1 分钟'), {
      anchor: CONST.TEXT_ANCHOR_POINTS.BOTTOM, distance: 76, duration: 2300,
      textStyle: { fill: check.success ? '#92ffda' : '#ffd084', fontSize: 20 },
    });
  }
}

async function investigate(scene, token = investigator(), choice) {
  if (!token || token.routing || token._moving) return ui.notifications.info('请先选好调查员并等待移动结束。');
  if (scene.id !== sceneId) {
    await inspectPlatform(scene, token, guide?.active);
    if (guide?.active && scene === canvas.scene) canvas.fit({ animate: true });
    return;
  }
  const site = choice || locations.find(item => inReach(token, item));
  if (!site || (choice && !inReach(token, choice))) return ui.notifications.info('走到地点标记两格内。墙壁会挡住视线。');
  const found = scene.getFlag(id, 'discovered') || [];
  if (found.includes(site.key)) return ui.notifications.info('此处已调查，可在线索中回看。');
  if (site.skill) return searchRoom(scene, token, site);
  if (!['ticket', 'radio'].every(key => found.includes(key))) return ui.notifications.info('还要调查售票窗和广播室，才能决定这封信的去向。');
  const focus = canvas.sceneEffects.play('focus', {x:800,y:520}, {duration:1950});
  const view = canvas.scenePosition;
  if (focus && guide?.active) {
    void canvas.animatePan({x:800,y:520,scale:view.scale*1.08,duration:420});
  }
  const post = await foundry.applications.api.DialogV2.confirm({ window: { title: '零点十三分' },
    content: '<p>信封上的收件人，正是七年前的寄信人。寄出这封信，还是把它留在今天？</p>' +
      (guide?.active ? '<p class="station-decision">这是最后的决定。两种选择都有结局。想再看看线索，可以先关闭窗口。</p>' : ''),
    yes: { label: '寄给过去' }, no: { label: '留在今天', default: !guide?.active } });
  if (post !== null) await depart(scene, post);
  else if (focus && guide?.active && scene === canvas.scene) void canvas.animatePan({...view,duration:300});
}

Hooks.on('getSceneControlButtons', controls => {
  if (!game.user.isGM || game.linshe.authoring) return;
  controls.tokens.tools.investigate = { name: 'investigate', title: '调查', button: true, onClick: () => perform(investigate) };
});
Hooks.on('moveToken', (doc, movement, operation, user) => {
  if (!working && user === game.userId && doc.object?.controlled) {
    chosenSite=null;
    if (guide?.active) guide.clearChoice();
    else Hooks.callAll('refreshTableAction');
  }
});
Hooks.on('getTableAction', (command, scene) => {
  if (game.linshe.authoring || !game.user.isGM || (scene.id !== sceneId && !scene.getFlag(id, 'ending'))) return;
  const remaining = pendingSites(scene);
  aimAt(null,null);
  const token = investigator(remaining);
  if (!token) return;
  if (!remaining.length) {
    command.label = '回看结局';
    command.hint = '委托完成，查看这封信的去向。';
    command.run = () => ui.sidebar.changeTab('story');
    guide?.update(command, scene, token);
    return;
  }
  // Keep an explicit destination across investigator switches. Dragging a
  // token restores normal map priority, including any room already entered.
  const choice=guide?.active && scene.id===sceneId ? guide.choice : chosenSite;
  const site = remaining.find(item => item.key === choice) || remaining.find(item => inReach(token, item)) ||
    remaining.find(item => item.door && scene.walls.get(item.door)?.ds === 1) || remaining[0];
  const door = site.door && scene.walls.get(site.door);
  command.disabled = working || game.paused;
  const nearby = inReach(token, site);
  const closed = door?.door === 1 && door.ds !== 1;
  if (nearby) {
    command.hint = site.key === 'brief' ? '决定信的去向。' :
      site.label + (site.skill ? ' · ' + siteSkill(site) + ' · ' + investigationDice(token.actor, site.skill).toUpperCase() : ' · 聆听余音');
    command.label = '调查';
    command.run = () => perform(current => investigate(current, token, site));
  } else if (closed) {
    const quick = !guide?.active && door.ds === 0 && game.settings.get('linshe', 'quickPlay');
    command.label = quick ? '开门并走近' : '开' + site.side + '门';
    command.hint = site.label + (door.ds === 2 ? '已上锁，请由守秘人解锁。' : '的门关着。');
    const locked = door.ds === 2;
    command.disabled ||= locked && !guide?.active;
    command.run = () => perform(async current => {
      if (current !== scene) return;
      if (locked && door.ds === 2 && guide?.active) return door.update({ ds: 0 });
      if (locked || door.ds !== 0) return;
      const guided = guide?.active;
      await door.update({ ds: 1 });
      if (!(quick || guided && guide.active) || canvas.scene !== scene || door.ds !== 1 || game.paused ||
          document.hidden || token.document.object !== token || !token.visible || token.document.hidden ||
          !pendingSites(scene).includes(site) || investigator() !== token) return;
      await approach(scene, token, site);
    });
  } else {
    command.label = '走近目标';
    command.hint = '前往' + site.label + '。';
    command.run = () => perform(() => approach(scene, token, site));
  }
  aimAt(site,token);
  guide?.update(command, scene, token, site, nearby ? 'check' : closed ? 'open' : 'move');
});
Hooks.on('renderTableClues', (list, ticket) => {
  const scene = canvas.scene;
  if (!scene || (scene.id !== sceneId && !scene.getFlag(id, 'ending'))) return;
  const hall = scene.id === sceneId ? scene : game.scenes.get(scene.getFlag(id, 'hall'));
  const platform = scene.id === sceneId ? game.scenes.get(scene.getFlag(id, 'platform')) : scene;
  const found = hall?.visible ? hall.getFlag(id, 'discovered') || [] : [];
  for (const site of locations) {
    if (!found.includes(site.key)) continue;
    const detail = site.clue || endingMessage()?.content || '信的去向已经决定。';
    const receipt = site.skill && stationReceipt(site);
    const trace = receipt ? [receipt.test, receipt.grade, receipt.cost].join(' · ') + '\n' : '';
    const review = receipt && game.linshe.finishGuide && game.user.isGM;
    list.append(ticket(site.label, trace + detail, review ? '看原票' : '已录',
      review ? () => showTicket(site, stationReceipt(site)) : undefined));
  }
  if (platform?.visible) for (const site of platformSites) {
    const message = platformRecord(platform, site.key);
    if (message) list.append(ticket(site.label, message.content, '余音'));
  }
});
function endingMessage() {
  return game.messages.find(message => message.visible && message.getFlag(id, 'site') === 'brief');
}
Hooks.on('renderTableStory', panel => {
  const scene = canvas.scene;
  if (scene?.id !== sceneId) return platformPanel(scene, panel);
  const found = scene.getFlag(id, 'discovered') || [];
  const log = document.createElement('section');
  log.className = 'station-log';
  const title = document.createElement('h3');
  title.textContent = found.includes('brief') ? '委托完成' : '今夜的委托';
  const tip = document.createElement('p');
  tip.textContent = found.includes('brief') ? endingMessage()?.content || '列车已离站。' :
      '点车票或收音机查看资料，再按提示开门、走近并调查。查完两处后，回到中央邮筒。';
  const tasks = document.createElement('ul');
  for (const location of locations) {
    const item = document.createElement('li');
    const done = found.includes(location.key);
    if (done) item.className = 'done';
    item.textContent = (done ? '✓　' : '◇　') + location.label + '　' + (done ? '已调查' : siteSkill(location) || '决定信的去向');
    tasks.append(item);
  }
  const read = document.createElement('button');
  read.textContent = '阅读值班簿';
  read.onclick = () => game.journal.get('stationBriefing1')?.sheet.render(true);
  const open = document.createElement('button');
  open.textContent = '调查手记';
  open.onclick = () => notebook.render({ force: true });
  log.append(title, tip, tasks, read, open);
  const platform = game.scenes.get(scene.getFlag(id, 'platform'));
  if (game.user.isGM && platform) {
    const revisit = document.createElement('button');
    revisit.textContent = '回到站台';
    revisit.onclick = () => platform.activate();
    log.append(revisit);
  }
  panel.append(log);
});
Hooks.on('linsheSceneTransitionStart', (scene, mode, curtain) => {
  if (scene.id === sceneId && mode === 1 && game.linshe.mapPlay) curtain.classList.add('corner-title');
});
Hooks.once('ready', async () => {
  if (game.linshe.authoring) return;
  if (game.linshe.finishGuide && game.user.isGM && game.scenes.has(sceneId)) {
    guide = mountStationGuide(sceneId, locations);
    guide.enable();
    return;
  }
  if (canvas.scene?.id === sceneId && !canvas.scene.getFlag(id, 'discovered')?.length) {
    const hall = canvas.scene;
    if (game.linshe.mapPlay) await canvas.playTransition(hall);
    if (canvas.scene !== hall || document.hidden) return;
    ui.notifications.info('点地点名或桌上的物件查看资料。两侧房间都能先查。', { scene: sceneId });
  }
});
