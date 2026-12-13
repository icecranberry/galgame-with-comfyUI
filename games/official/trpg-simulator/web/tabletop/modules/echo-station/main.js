import { depart, inspectPlatform, platformPanel } from './finale.js';
import { investigationDice, skillName } from '../../check-rules.js';
const id = 'echo-station';
const sceneId = 'echoPlatform0001';
// A train of light crosses the disused tracks once every thirteen seconds.
// This hook draws underneath fog and labels. It never changes the world.
Hooks.on('linsheDrawAtmosphere', (ctx, scene, seconds) => {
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
  { key: 'ticket', label: '售票窗', skill: '侦查', clue: '车票背后有父亲的笔迹。信封里装着一张合照，照片上的小女孩是七年前的许宁。' },
  { key: 'radio', label: '广播室', skill: '聆听', clue: '收音机里传来许宁小时候的声音。她在问，爸爸为什么每晚都要等一班不会来的车。' },
  { key: 'brief', label: '邮筒' },
];

function siteSkill(site) {
  const actor = canvas.tokens.controlled[0]?.actor ?? game.user.character ?? canvas.tokens.placeables[0]?.actor;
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
      if (this.scene.getFlag(id, 'discovered')?.includes(this.site)) return;
      ui.notifications.info(token.name + ' · ' + this.hint, { scene: sceneId });
    },
  };
}
Hooks.once('init', () => {
  CONFIG.RegionBehavior.dataModels['echo-station.atmosphere'] = StationAtmosphere;
  CONFIG.RegionBehavior.typeLabels['echo-station.atmosphere'] = '回声站 · 房间提示';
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

function nearby() {
  const token = canvas.tokens.controlled[0];
  if (!token?.actor) return;
  for (const site of locations) {
    const note = canvas.scene.notes.get(site.key);
    if (!note || Math.hypot(note.x - token.center.x, note.y - token.center.y) > canvas.grid.size * 2) continue;
    if (token.checkCollision(note, { type: 'sight' })) continue;
    return { site, token };
  }
}

let working = false;
async function investigate() {
  if (working) return;
  const scene = canvas.scene;
  if (scene.id !== sceneId) {
    working = true;
    try {
      if (!await inspectPlatform(scene, canvas.tokens.controlled[0])) ui.notifications.info('请先进入回声站的候车厅');
    } catch (error) { ui.notifications.warn(error.message, { scene: scene.id }); }
    finally { working = false; }
    return;
  }
  const current = nearby();
  if (!current) return ui.notifications.info('选择一枚棋子，移动到菱形标注两格内。墙壁会挡住视线。');
  const { site, token } = current;
  const found = scene.getFlag(id, 'discovered') || [];
  if (found.includes(site.key)) return ui.notifications.info('此处已调查，可在消息中回看');
  working = true;
  try {
    if (site.skill) {
      const { roll, target, total, displaySkill, content, success: passed } = await token.actor.rollSkill(site.skill,
        { dice: investigationDice(token.actor, site.skill), token, create: false });
      await roll.toMessage({ speaker: ChatMessage.getSpeaker({ token }), flavor: site.label + ' · ' + displaySkill, flags: { [id]: { site: site.key } },
        content: content + (passed ? '。' : '，花了一分钟才找到。') + site.clue });
      if (!passed) await game.time.advance(60);
      ui.notifications.info(site.clue, { scene: sceneId });
      if (scene === canvas.scene && token.visible) {
        void canvas.interface.createScrollingText(token.center, displaySkill + ' ' + total + ' / ' + target +
          (passed ? '　成功' : '　耗时 +1 分钟'), {
          anchor: CONST.TEXT_ANCHOR_POINTS.BOTTOM, distance: 76, duration: 2300,
          textStyle: { fill: passed ? '#92ffda' : '#ffd084', fontSize: 20 },
        });
      }
    } else {
      if (!['ticket', 'radio'].every(key => found.includes(key))) return ui.notifications.info('还要调查售票窗和广播室，才能决定这封信的去向。');
      const post = await foundry.applications.api.DialogV2.confirm({ window: { title: '零点十三分' },
        content: '<p>信封上的收件人是七年前的许宁。寄出这封信，还是把它留在今天？</p>',
        yes: { label: '寄给过去' }, no: { label: '留在今天' } });
      if (post === null) return;
      await depart(scene, post);
      return;
    }
    await scene.setFlag(id, 'discovered', [...found, site.key]);
  } catch (error) { ui.notifications.warn(error.message, { scene: scene.id }); }
  finally { working = false; }
}

Hooks.on('getSceneControlButtons', controls => {
  if (!game.user.isGM) return;
  controls.tokens.tools.investigate = { name: 'investigate', title: '调查', button: true, onClick: investigate };
});
Hooks.on('renderActorDirectory', (_app, panel) => {
  const scene = canvas.scene;
  if (scene?.id !== sceneId) return platformPanel(scene, panel);
  const found = scene.getFlag(id, 'discovered') || [];
  const log = document.createElement('section');
  log.className = 'station-log';
  const title = document.createElement('h3');
  title.textContent = found.includes('brief') ? '委托完成' : '今夜的委托';
  const tip = document.createElement('p');
  tip.textContent = found.includes('brief') ? '列车已离站。打开消息，回看这封信的去向。' :
    '点开两侧的门，拖动棋子到菱形标注两格内，由守秘人点击「调查」。';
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
  if (canvas.scene?.id === sceneId && !canvas.scene.getFlag(id, 'discovered')?.length) {
    ui.notifications.info('双击中央的「值班簿」开始。拖动角色靠近标注，点击上方「调查」。', { scene: sceneId });
  }
});
