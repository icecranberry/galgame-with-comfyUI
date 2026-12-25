import { depart, inspectPlatform, platformPanel, platformRecord, reporterName } from './finale.js';
import { investigationDice, skillName } from '../../check-rules.js';
import { approachPath, followApproach } from '../../navigation.js';
import { mountStationGuide } from './guide.js';
import { rememberPartner, stationReceipt } from './receipt.js';
import { showTicket } from './ticket-view.js';
import { randomID } from '../../core.js';
const id = 'echo-station';
const sceneId = 'echoPlatform0001';
// A train of light crosses the disused tracks once every thirteen seconds.
// This hook draws underneath fog and labels. It never changes the world.
Hooks.on('linsheDrawAtmosphere', (ctx, scene, seconds) => {
  guide?.point(ctx, seconds);
  if (scene.id !== sceneId || !scene.getFlag('linshe', 'animateBackdrop')) return;
  const time = seconds ?? 0;
  const head = seconds === null ? -800 : (time % 13) * 420 - 750;
  ctx.beginPath();
  ctx.rect(0, 0, 1600, 237);
  ctx.clip();
  ctx.globalCompositeOperation = 'screen';
  const wash = ctx.createLinearGradient(0, 0, 0, 237);
  wash.addColorStop(0, '#2978b639');
  wash.addColorStop(.55, '#3abbe31c');
  wash.addColorStop(1, '#24879600');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 1600, 237);
  if (head < 3400 && head > -460) {
    const beam = ctx.createLinearGradient(head - 1390, 0, head + 350, 0);
    beam.addColorStop(0, '#3a89ff00');
    beam.addColorStop(.77, '#6eddffbf');
    beam.addColorStop(.8, '#fff9e8');
    beam.addColorStop(1, '#b6ecff00');
    ctx.fillStyle = beam;
    for (const y of [24, 82]) {
      ctx.fillRect(head - 1390, y, 1740, 3);
      ctx.fillRect(head - 1390, y + 7, 1740, 1);
    }
    for (let i = 0; i < 19; i++) {
      const x = head - i * 80 - Math.floor(i / 5) * 52;
      if (x < -260 || x > 1860) continue;
      const glow = ctx.createRadialGradient(x, 63, 0, x, 63, i ? 129 : 239);
      glow.addColorStop(0, i ? '#48d6ff54' : '#ecffeccc');
      glow.addColorStop(1, '#39bfff00');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 240, 0, 480, 240);
      ctx.fillStyle = i ? '#88eeff8f' : '#ffffde';
      ctx.fillRect(x - 60, 46, 49, 26);
      ctx.fillRect(x - 60, 78, 49, 1);
    }
  }
  ctx.strokeStyle = '#b7e8ff66';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < 190; i++) {
    const z = .5 + (i % 6) * .1;
    const x = (i * 743.9 - time * z * 140 % 1640 + 1640) % 1640;
    const y = (i * 277.34 + time * z * 495) % 171 - 20;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 6 * z, y + 21 * z);
  }
  ctx.stroke();
});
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
Hooks.on('canvasTearDown', () => notebook.close());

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
  if (!site || (choice && !inReach(token, choice))) return ui.notifications.info('移动到菱形标注两格内。墙壁会挡住视线。');
  const found = scene.getFlag(id, 'discovered') || [];
  if (found.includes(site.key)) return ui.notifications.info('此处已调查，可在线索中回看。');
  if (site.skill) return searchRoom(scene, token, site);
  if (!['ticket', 'radio'].every(key => found.includes(key))) return ui.notifications.info('还要调查售票窗和广播室，才能决定这封信的去向。');
  const post = await foundry.applications.api.DialogV2.confirm({ window: { title: '零点十三分' },
    content: '<p>信封上的收件人，正是七年前的寄信人。寄出这封信，还是把它留在今天？</p>' +
      (guide?.active ? '<p class="station-decision">这是最后的决定。两种选择都有结局。想再看看线索，可以先关闭窗口。</p>' : ''),
    yes: { label: '寄给过去' }, no: { label: '留在今天', default: !guide?.active } });
  if (post !== null) await depart(scene, post);
}

Hooks.on('getSceneControlButtons', controls => {
  if (!game.user.isGM) return;
  controls.tokens.tools.investigate = { name: 'investigate', title: '调查', button: true, onClick: () => perform(investigate) };
});
Hooks.on('moveToken', (doc, movement, operation, user) => {
  if (!working && guide?.active && user === game.userId && doc.object?.controlled) guide.clearChoice();
});
Hooks.on('getTableAction', (command, scene) => {
  if (!game.user.isGM || (scene.id !== sceneId && !scene.getFlag(id, 'ending'))) return;
  const remaining = pendingSites(scene);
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
  const site = remaining.find(item => item.key === guide?.choice) || remaining.find(item => inReach(token, item)) ||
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
      '打开侧门，点「走近目标」或拖动棋子靠近标注。调查完两侧房间后，回到中央邮筒。';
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
Hooks.once('ready', () => {
  if (game.linshe.finishGuide && game.user.isGM && game.scenes.has(sceneId)) {
    guide = mountStationGuide(sceneId, locations);
    guide.enable();
    return;
  }
  if (canvas.scene?.id === sceneId && !canvas.scene.getFlag(id, 'discovered')?.length) {
    ui.notifications.info('点「当前目标」可读值班簿。两侧房间都能先查。', { scene: sceneId });
  }
});
