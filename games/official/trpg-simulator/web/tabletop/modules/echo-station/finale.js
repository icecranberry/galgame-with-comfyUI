import { paintCoast } from './coast.js';

const id = 'echo-station';
// Read names when a clue is revealed, including after a mid-game recast.
export const reporterName = () => game.actors.get('stationReporter1')?.name || '寄信人';
const operatorName = () => game.actors.get('stationOperator1')?.name || '同行者';
const endings = {
  past: {
    title: '寄给过去', caption: '零点十三分 · 七年前的月台',
    get text() { return `邮筒里传来孩子的笑声。${reporterName()}摊开手，掌心多了一张写着「收到啦」的车票。`; },
    get bench() { return `长椅底下刻着两道身高线。矮的那道旁边，刚刚添了一行歪歪扭扭的字：「${reporterName()}」。`; },
    clock: '分针停在十三分。秒针走了整整一圈，孩子牵着父亲的手，从钟面的倒影里跑过去了。',
  },
  today: {
    title: '留在今天', caption: '清晨五点 · 第一班车以前',
    get text() { return `${reporterName()}把照片收进口袋。最后一班车终于从站前驶过，广播里传来父亲轻快的下班口哨。`; },
    get bench() { return `长椅上有两枚湿漉漉的圆印，像是谁刚拿走两瓶汽水。${reporterName()}把照片翻过来，在背面写下今天的日期。`; },
    get clock() { return `站钟仍指着零点十三分。${operatorName()}把它和自己的手表拍进同一张相片，留住了这四小时四十七分。`; },
  },
};
export const endingFor = scene => {
  const key = scene?.getFlag(id, 'ending');
  return Object.hasOwn(endings, key) ? endings[key] : null;
};
// Attach the two outcomes to the existing, skippable chapter curtain.
// Nothing can play until the destination and the ending have been saved.
Hooks.on('linsheSceneTransitionStart', (scene, mode, curtain) => {
  const ending = endingFor(scene);
  if (mode !== 1 || !ending || canvas.sceneEffects.muted || !canvas.sceneEffects.strength) return;
  const past = ending === endings.past;
  curtain.classList.add(past ? 'station-past' : 'station-today');
  const keepsake = document.createElement('div');
  keepsake.className = 'station-keepsake';
  keepsake.setAttribute('aria-hidden','true');
  if (past) {
    const stamp = document.createElement('b');
    stamp.textContent = '00:13';
    keepsake.append(stamp);
  } else {
    const photo = document.createElement('canvas');
    photo.width = 320; photo.height = 180;
    const ctx = photo.getContext('2d');
    ctx.scale(.2,.2);
    paintCoast(ctx,false,null);
    keepsake.append(photo);
  }
  curtain.prepend(keepsake);
});
Hooks.on('linsheDrawBackdrop', (ctx, scene, seconds) => {
  const ending = endingFor(scene);
  if (!ending) return;
  ctx.scale(scene.width / 1600, scene.height / 900);
  paintCoast(ctx, ending === endings.past, seconds);
});

// The platform is painted at runtime, so there is no background file for the notebook.
Hooks.on('renderTablePhoto', (photo, scene) => {
  const ending = endingFor(scene);
  if (!ending) return;
  const print = document.createElement('canvas');
  print.width = 480;
  print.height = 270;
  const ctx = print.getContext('2d');
  ctx.scale(print.width / 1600, print.height / 900);
  paintCoast(ctx, ending === endings.past, null);
  photo.prepend(print);
  photo.querySelector('figcaption').textContent = ending.title;
});

function platform(hall, key) {
  const ending = endings[key];
  const { fxMode, fxStrength, fxDuration, fxRadius } = hall.flags.linshe || {};
  const tokens = ['stationReporter1', 'stationOperator1'].flatMap((actorId, i) => {
    const actor = game.actors.get(actorId);
    if (!actor) return [];
    return [{ _id: foundry.utils.randomID(), name: actor.name, actorId, actorLink: true,
      x: 640 + i * 240, y: 720, width: 1, height: 1 }];
  });
  return new CONFIG.Scene.documentClass({
    name: '第十三站台 · ' + ending.title, width: 1600, height: 900, active: true,
    grid: { type: 0, size: 80, distance: 1.5, units: '米' }, tokens,
    flags: { [id]: { ending: key, hall: hall.id }, linshe: { animateBackdrop: true, transition: 1, caption: ending.caption,
      fxMode, fxStrength, fxDuration, fxRadius } },
    environment: { darknessLevel: key === 'past' ? .14 : .03 },
    walls: [{ _id: 'platformEdge', c: [0,638,1600,638], sight: 0, light: 0 }],
    lights: [224,1532].map((x,i) => ({ _id: 'lantern'+i, x, y: 318, name: '站台灯',
      config: { dim: 4, bright: .8, alpha: .32, color: '#ffbb68', animation: { type: 'torch', speed: 1 } } })),
    notes: [{ _id: 'bench', x: 390, y: 708, text: '长椅' }, { _id: 'clock', x: 1318, y: 708, text: '站钟下' }],
  });
}

// The choice, its public message and the destination belong to one revision.
// Do not mark the letter delivered if an extension vetoes any document.
export async function depart(hall, post) {
  const key = post ? 'past' : 'today';
  const user = game.userId, options = { adventure: id };
  const destination = platform(hall, key);
  const message = new CONFIG.ChatMessage.documentClass({ speaker: { alias: '回声站' }, flavor: '终幕',
    content: endings[key].text, flags: { [id]: { site: 'brief' } } });
  const operations = [];
  await game.commit(async () => {
    const found = hall.getFlag(id, 'discovered') || [];
    if (!game.user.isGM || canvas.scene !== hall || !hall.active || found.includes('brief') ||
        !['ticket','radio'].every(site => found.includes(site))) throw new Error('请在激活的候车厅核对调查进度');
    if (game.combat?.started) throw new Error('请先结束遭遇，再决定信的去向');
    const changes = { active: false, ['flags.' + id + '.discovered']: [...found, 'brief'],
      ['flags.' + id + '.platform']: destination.id };
    for (const [doc, data] of [[hall, changes], [destination, destination.toObject()], [message, message.toObject()]]) {
      const operation = doc === hall ? 'Update' : 'Create';
      if (await doc['_pre'+operation](data, options, user) === false ||
          !Hooks.call('pre'+operation+doc.documentName, doc, data, options, user)) throw new Error('扩展取消了终幕');
      operations.push({ doc, operation, data });
    }
    hall.updateSource(changes);
    if (hall.active || !destination.active || hall.getFlag(id,'platform') !== destination.id ||
        !hall.getFlag(id,'discovered').includes('brief') || !endingFor(destination)) throw new Error('终幕场景配置已变更');
    game.scenes.set(destination.id, destination);
    game.messages.set(message.id, message);
  });
  await destination.view();
  for (const { doc, operation, data } of operations) {
    const args = doc === hall ? [data, options, user] : [options, user];
    doc['_on'+operation](...args);
    Hooks.callAll(operation.toLowerCase()+doc.documentName, doc, ...args);
  }
}

export function platformRecord(scene, site) {
  return game.messages.find(message => message.visible && message.getFlag(id, 'platform') === scene.id &&
    message.getFlag(id, 'site') === site);
}

export async function inspectPlatform(scene, token, guided = false) {
  const ending = endingFor(scene);
  if (!ending) return false;
  const point = token?.actor && token.visible && scene.notes.find(note => ['bench','clock'].includes(note.id) &&
    Math.hypot(token.center.x - note.x, token.center.y - note.y) <= 2*canvas.grid.size &&
    !token.checkCollision(note, { type: 'sight' }));
  if (!point) ui.notifications.info('选中一位调查员，靠近长椅或站钟下的标注，再点调查。', { scene: scene.id });
  else {
    const detail = ending[point.id];
    if (!platformRecord(scene, point.id)) {
      const saved = await ChatMessage.create({ speaker: ChatMessage.getSpeaker({ token }),
        flavor: '余音 · ' + point.text, content: detail, flags: { [id]: { platform: scene.id, site: point.id } } });
      if (!saved) throw new Error('未能写入调查手记');
    }
    if (guided || canvas.scene !== scene) return true;
    ui.notifications.info(detail, { scene: scene.id });
    void canvas.interface.createScrollingText(token.center, point.text, { distance: 74 });
  }
  return true;
}

export function platformPanel(scene, panel) {
  const ending = endingFor(scene);
  if (!ending) return;
  const log = document.createElement('section');
  log.className = 'station-log';
  const append = (tag, text) => {
    const item = document.createElement(tag);
    item.textContent = text;
    log.append(item);
    return item;
  };
  append('h3', '终幕 · ' + ending.title);
  append('p', ending.text);
  const found = ['bench','clock'].map(site => platformRecord(scene, site)).filter(Boolean);
  for (const item of found) append('p', item.content).className = 'station-detail';
  if (game.user.isGM) {
    if (found.length < 2) append('p', '沿站台走到长椅或站钟下，点击「调查」听最后的回声。').className = 'station-detail';
    const hall = game.scenes.get(scene.getFlag(id, 'hall'));
    if (hall) append('button', '返回候车厅').onclick = () => hall.activate();
  }
  append('button', '重看章节').onclick = () => canvas.playTransition(scene, { mode: 1 });
  panel.append(log);
}
