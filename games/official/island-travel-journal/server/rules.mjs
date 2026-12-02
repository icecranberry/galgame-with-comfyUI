import { randomInt } from 'node:crypto';
import { simulateDice } from '../build/dicePhysics.js';

const SLOTS = ['清晨', '午后', '黄昏', '夜晚'];
const LANDMARKS = [
  ['潮声栈道', '踩在被海盐晒白的老木板上，浪花把未说完的话都咽进白沫里。', 3],
  ['汤烟秘境', '藏在山坳里的露天木汤，雾气一升起来，连害羞都变得理所当然。', 1],
  ['狐火古社', '三百级青石阶上的朱红鸟居，听说在这里求的签，连神明都会偏心。', 0],
  ['叮当商店街', '挂满风铃的复古拱廊，玻璃橱窗里躺着每一样让人走不动道的小玩意。', 4],
  ['守望白灯塔', '海岬尽头的旋转光柱，站在栏杆边大喊的话，风会把回音送得很远。', 2],
  ['星火夜市', '夜幕一落就亮起整条街的纸灯笼，章鱼烧的香气比任何攻略都管用。', 5],
];
const STOPS = {
  shop: ['路边杂货亭', '窗边摆着热可可和空白相纸，亭里的铃轻轻响了一下。'],
  encounter: ['风吹来的奇遇', '一阵带着海盐的风，翻开了手账的新一页。'],
  supply: ['微风补给点', '木箱旁的风向旗轻摆着，旅途在这里歇一口气。'],
  weather: ['天气变脸格', '天色变了，原定的路线也拐了一个小弯。'],
};
const layout = 'encounter shop L supply weather encounter L shop encounter weather L supply shop encounter L weather supply encounter L shop weather supply L encounter'.split(' ');
export const tiles = layout.map((type, index) => {
  const landmark = type === 'L';
  const [name, text, stampIndex] = landmark ? LANDMARKS[(index - 2) / 4] : STOPS[type];
  return { name, text, type: landmark ? 'landmark' : type, ...(landmark && { stampIndex }) };
});
export const items = [
  { id: 'cocoa', icon: 'cup', name: '热可可随行杯', price: 25, effect: '多停一站，偏爱汤烟秘境和叮当商店街。' },
  { id: 'wind', icon: 'wind', name: '海风顺风符', price: 35, effect: '更常遇到好天气、奇遇和海玻璃，偏爱古社和灯塔。' },
  { id: 'tickets', icon: 'tickets', name: '环岛漫游联票', price: 45, effect: '多停两站，双骰远行，优先探访未点亮的地标。' },
  { id: 'film', icon: 'film', name: '海风特选相纸', price: 40, effect: '拍立得附上海风柔光与贴纸印记，归来时每张照片额外带回 2 枚海玻璃。' },
  { id: 'wood_die', icon: 'die', name: '白蜡木随行骰', price: 30, effect: '双骰远行，更常停在地标和补给点。' },
];
const DESK = 'island-desk';
const TIDE = 120_000, CAPACITY = 24, INTERVAL = 90_000;
const CAPTURE_GRACE = 8000;
const TONES = ['温暖', '逗趣', '贴心', '冒险'];
const PHOTO_SITES = ['weathered wooden pier, striped beach umbrella', 'outdoor hot spring, steam, bamboo fountain',
  'vermilion torii, stone lanterns, shrine steps', 'retro shopping arcade, wind chimes',
  'white coastal lighthouse, iron railing', 'lantern festival, takoyaki stand'];
const PHOTO_STREETS = { shop: 'roadside kiosk, postcards', weather: 'coastal wildflower path', supply: 'seaside picnic bench', encounter: 'quiet coastal lane' };
const LANDMARK_CHOICES = [
  ['替我听听下一朵浪', '想看木栏上的小贝壳'],
  ['帮我捧一捧暖雾', '数数飘过去的蒸汽'],
  ['把愿望悄悄系在树下', '猜猜会抽到什么签'],
  ['挑只响声最轻的风铃', '找找最古怪的橱窗'],
  ['替我朝海那边喊一声', '记得扣好外套的扣子'],
  ['替我尝一口章鱼烧', '猜猜下一摊的香气'],
];
function fail(message, status = 409) { throw Object.assign(new Error(message), { status }); }
function emptyDesk() {
  return { shells: 120, pantry: Object.fromEntries(items.map(item => [item.id, 0])),
    stampsSeen: [], returns: 0, photoCount: 0, tideAt: Date.now(), receipts: {} };
}
function deskView({state: desk}) {
  const {receipts, tideAt, ...visible} = desk;
  const harvestable = Math.min(CAPACITY, Math.floor(Math.max(0, Date.now() - tideAt) / TIDE));
  return { ...visible, harvestable, nextShellAt: harvestable < CAPACITY ? tideAt + (harvestable + 1) * TIDE : null };
}

export function legWeight(position, packed, seen) {
  const tile = tiles[position];
  let weight = 2;
  if (packed.includes('cocoa') && [6, 14].includes(position)) weight += 18;
  if (packed.includes('wind') && [10, 18].includes(position)) weight += 18;
  if (packed.includes('wind') && tile.type === 'encounter') weight += 4;
  if (packed.includes('wood_die') && ['landmark', 'supply'].includes(tile.type)) weight += 8;
  if (packed.includes('tickets') && tile.type === 'landmark' && !seen.has(position)) weight += 36;
  return weight;
}
function planRoute(packed, stamps, now, from = 0, count) {
  const seen = new Set(stamps);
  const long = packed.includes('wood_die') || packed.includes('tickets');
  const extraStops = packed.reduce((sum, id) => sum + (id === 'tickets' ? 2 : Number(id === 'cocoa')), 0);
  const total = count ?? Math.min(7, randomInt(4, 6) + extraStops);
  const route = [];
  for (let index = 0; index < total; index++) {
    const legs = Array.from({length: long ? 11 : 6}, (_, i) => {
      const steps = i + (long ? 2 : 1), position = (from + steps) % tiles.length;
      return {steps, position, weight: legWeight(position, packed, seen)};
    });
    let pick = randomInt(legs.reduce((sum, leg) => sum + leg.weight, 0));
    const next = legs.find(leg => (pick -= leg.weight) < 0);
    from = next.position;
    if (tiles[from].type === 'landmark') seen.add(from);
    route.push({ position: from, legSteps: next.steps, scheduledAt: now + index * INTERVAL,
      slot: SLOTS[Math.floor(index * SLOTS.length / total)] });
  }
  return route;
}
function throwLeg(steps, long, charge = 0) {
  if (!Number.isFinite(charge) || charge < 0 || charge > 1) fail('木骰力度无效', 400);
  const first = long ? randomInt(Math.max(1, steps - 6), Math.min(6, steps - 1) + 1) : steps;
  return simulateDice({targets: long ? [first, steps - first] : [first], charge});
}
const doubleDice = packed => packed.includes('tickets') || packed.includes('wood_die');
function localPhotoTags(photo, profile) {
  const tile = tiles[photo.tile];
  const light = ['morning sunlight', 'afternoon sunlight', 'sunset glow', 'blue hour'][SLOTS.indexOf(photo.slot)];
  const scene = photo.kind === 'final' ? 'return ferry, sunset glow, waving' :
    [tile.type === 'landmark' ? PHOTO_SITES[(photo.tile - 2) / 4] : PHOTO_STREETS[tile.type], light, 'smiling'].filter(Boolean).join(', ');
  const tags = profile.cameraAppearance?.split(',').map(tag => tag.trim()).filter(Boolean) || [];
  if (profile.cameraSubject && !tags.some(tag => /^1(?:boy|girl)$/i.test(tag))) tags.unshift(profile.cameraSubject);
  return [...new Set(['solo', ...tags, scene])].join(', ');
}
function addPhoto(state, kind) {
  const final = kind === 'final', tile = tiles[state.position];
  const photo = {id: kind + '-' + state.turn, tile: final ? 2 : state.position, turn: state.turn,
    day: state.day, slot: final ? '黄昏' : state.slot, kind, createdAt: Date.now(),
    name: final ? '日落返程码头' : tile.name, emotion: state.current?.emotion || '开心',
    caption: final ? '下一张车票见' : '把眼前的风景寄给你', specialFilm: state.packed.includes('film'),
    status: 'developing', fallback: '', url: '', prompt: null};
  state.photos.push(photo);
  return photo;
}
function arrive(state, roll) {
  const from = state.position, stop = state.route[state.turn], tile = tiles[stop.position], first = state.turn === 0;
  state.position = stop.position; state.turn++; state.slot = stop.slot;
  const wind = state.packed.includes('wind');
  state.weather = wind ? ['海风轻柔', '晴朗微风', '薄云透光'][randomInt(3)] : ['晴朗微风', '海上薄雾', '云间有光', '海边阵雨'][randomInt(4)];
  const found = randomInt(100) < (wind ? 55 : 20) ? randomInt(1, 4) : 0;
  state.foundShells += found;
  const note = found ? '在岸边拾到了 ' + found + ' 枚海玻璃。' : '';
  if (tile.type === 'landmark' && !state.stamps.includes(stop.position)) state.stamps.push(stop.position);
  const labels = tile.type === 'landmark' ? LANDMARK_CHOICES[(stop.position - 2) / 4] : ['把这一刻记进手账', '猜猜下一站的风景'];
  const dialogue = first ? '我到' + tile.name + '啦！车票已经夹好，下一阵风吹来的时候，再给你寄一页。' :
    '刚到' + tile.name + '，把眼前这一幕夹进手账，等回去的时候翻给你看。';
  state.current = {from, steps: stop.legSteps, dice: roll?.values || [], note, dialogue,
    emotion: '开心', narration: tile.text, writing: true,
    choices: labels.map((label,i) => ({id: i ? 'B' : 'A', label, toneHint: i ? '冒险' : '贴心'}))};
  state.log.push({turn: state.turn, name: tile.name, position: state.position, weather: state.weather, slot: stop.slot,
    note, dialogue, narration: tile.text, writing: true});
  addPhoto(state, tile.type === 'landmark' ? 'stamp' : 'spot');
  state.nextAt = state.route[state.turn]?.scheduledAt ?? null;
}
function finish(state, desk) {
  state.newStamps = state.stamps.filter(index => !desk.stampsSeen.includes(index));
  desk.stampsSeen.push(...state.newStamps);
  addPhoto(state, 'final');
  state.filmBonus = state.packed.includes('film') ? state.photos.length * 2 : 0;
  state.reward = randomInt(18, 37) + state.foundShells + state.newStamps.length * 3 + state.filmBonus;
  desk.shells += state.reward; desk.returns++;
  state.phase = 'returned'; state.ended = true; state.nextAt = null;
  const keepsakes = state.stamps.map(index => tiles[index].name).join('、') || '沿途的风景';
  state.ending = {narration: '把' + keepsakes + '压进最后一页。船靠岸了，海风还留在纸缝里。',
    dialogue: '我回来啦。车票和海玻璃都给你留着，下次出门，我还想再给你拍一张。', emotion: '开心', writing: true};
  desk.photoCount += state.photos.length;
}

// 建议 low（全局默认）：站点和收益已确定，只创作简短寄语与摄影标签。
const DIALOGUE_RULES = `你是《纸盒环岛手账》里独自旅行的邻舍，要给留在庭院的玩家寄去手写的旅行消息。用角色平常的口吻记录片刻，不念景点百科。遵循所给世界观、角色关系与表达边界，沿用已经发生的行程，不自行改变路线、天气或收益。
仅返回一个合法的 JSON 对象，顶层使用 {}，严格按下例的全部字段与类型输出，禁止代码围栏、解释或额外字段。
{"narration":"木栏上的盐粒在晨光里一闪一闪，海风翻开了背包里露出一角的空白手账。","dialogue":"你听不见这里的浪，我就多听一会儿，替你把它记下来。等我回去，你猜猜哪一声最像海底的铃铛？","emotion":"开心","choices":[{"id":"A","label":"替我听听下一朵浪","toneHint":"温暖"},{"id":"B","label":"猜猜下一声从哪里来","toneHint":"逗趣"}],"imagePromptTags":"solo, black hair, wooden pier, morning light, smiling, holding camera","stampCaption":"把海风夹进书页"}
所有字段必填。narration 是 30～55 字的环境与神态轻描，终局时写 100 字以内的封底寄语。dialogue 是 40～90 字的第一人称角色台词。emotion 为 <allowed_emotions> 中的一个键。到站时 choices 含 A、B 两项；每项 label 是 8～16 字的玩家回信，toneHint 只选温暖、逗趣、贴心、冒险之一。终局时 choices 为空数组。
每一站和返程都要拍照。<need_image> 是本轮输入信息，不属于输出字段。imagePromptTags 为非空字符串，用逗号分隔的英文标签描述单人构图（按人设选 1girl, solo 或 1boy, solo，性别未说明可用 solo）、外观和当前服装、站点、时段光线与动作。stampCaption 为 1～15 字的手写短句，抓住此刻的一个细节，印在照片底部。`;

function taskFor(s, kind, photo) {
  const tile = tiles[s.position], final = kind === 'final';
  const details = [
    '当前是第 ' + s.turn + ' / ' + s.totalStops + ' 站，' + (photo?.slot || (final ? '黄昏' : s.slot)) + '，' + s.weather + '。',
    final ? '此处是日落返程码头。' : '此处是' + tile.name + '。' + tile.text, s.current?.note,
    s.log.at(-2) && '上一站停在' + s.log.at(-2).name + '。',
    s.log.at(-2)?.choice && '玩家上一张回信写着「' + s.log.at(-2).choice + '」。',
    final && '返程带回了 ' + s.reward + ' 枚海玻璃，途经' + s.log.map(entry => entry.name).join('、') + '。',
    '<need_image>true</need_image>',
  ].filter(Boolean).join('\n');
  const task = [
    final ? '请在日落码头挥手告别；dialogue 写给玩家的归来寄语，narration 写封底短文，照片为黄昏单人纪念照。' :
      (s.turn === 1 ? '请写抵达第一站的出发问候。' : '请从刚到此处的视角写一封简短消息。') + '给玩家两个可选回信。',
    s.profile.world && '请遵循 <world_setting> 中的世界观设定。',
    '请为本次留影写出单人摄影标签和手写题字，按示例返回单个 JSON 对象。',
  ];
  return '<dynamic_context>\n' + details + '\n</dynamic_context>\n\n' + task.filter(Boolean).join('\n');
}

export function journalPrompt(s, kind, photo, sessionId) {
  const p = s.profile, persona = '<character_profile>\n' + p.persona + '\n</character_profile>';
  const base = [p.prefix, p.integration, DIALOGUE_RULES].filter(Boolean);
  const messages = [...base, persona].map(content => ({ role: 'system', content }));
  const cacheBoundary = { index: messages.length - 1, offset: persona.length };
  messages.push({role:'system', content: ['<allowed_emotions>\n' + p.emotions.join('、') + '\n</allowed_emotions>', p.outfit,
    p.cameraAppearance && '摄影外观参考：' + p.cameraAppearance].filter(Boolean).join('\n\n')});
  messages.push({role:'user', content: taskFor(s, kind, photo)});
  const history = (kind === 'arrival' ? s.log.slice(0,-1) : s.log).flatMap(entry => [
    {role:'assistant', name:s.companion, content:entry.dialogue}, {role:'user', content:entry.choice},
  ]).filter(m => m.content);
  history.push(messages.at(-1));
  return { messages, lorebook: { scope: 'game:island-travel-journal:' + sessionId, step: s.turn, turnKey: s.turn + '-' + kind,
    characterName: s.companion, personaTexts: [p.persona], staticTexts: base, cacheBoundary, history } };
}

export function parsePage(text, kind, emotions, photo) {
  const v = JSON.parse(text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, ''));
  const clip = (str, limit) => [...str.trim()].slice(0, limit).join('');
  const content = str => typeof str === 'string' && Boolean(str.trim());
  if (!v || typeof v !== 'object' || Array.isArray(v) || !content(v.narration) || !content(v.dialogue) ||
    !emotions.includes(v.emotion) || !Array.isArray(v.choices) || typeof v.stampCaption !== 'string' || typeof v.imagePromptTags !== 'string') throw Error('手账页字段不全');
  if (v.choices.length !== (kind === 'final' ? 0 : 2) || v.choices.some((c,i) =>
    c?.id !== ['A','B'][i] || !content(c.label) || !TONES.includes(c.toneHint))) throw Error('手账页选项无效');
  const tags = v.imagePromptTags.trim();
  if (photo && (!tags.split(',').some(tag => /^solo$/i.test(tag.trim())) ||
    /\p{Script=Han}|\b(?:couple|group shot|(?:[2-9]|\d{2,})\+?\s*(?:girls?|boys?|people))\b/iu.test(tags) ||
    !content(v.stampCaption))) throw Error('相纸描述或题字无效');
  return {narration: clip(v.narration, kind === 'final' ? 100 : 90), dialogue: clip(v.dialogue, 140), emotion: v.emotion,
    choices: v.choices.map(({id,label,toneHint}) => ({id, label:clip(label,16), toneHint})),
    stampCaption:clip(v.stampCaption,15), imagePromptTags:photo ? tags : ''};
}

function view(saved, frames) {
  const {profile, receipts, log, lastThrow, ...s} = saved.state;
  return {...s, sessionId: saved.sessionId, revision: saved.revision,
    entries: log.map(({turn, name, position, slot, weather, narration, dialogue, choice, note, writing}) =>
      ({turn, name, position, slot, weather, narration: narration || tiles[position]?.text, dialogue, choice, note, writing})),
    current: s.current && {...s.current, ...(frames && {frames})},
    photos: s.photos.map(({prompt, postcardOnly, ...p}) => ({...p, url: p.url || (Date.now() - p.createdAt > 6000 ? p.fallback : '')}))};
}
function freshTrip(companion, snapshot, packed, route) {
  return {version:2, companion, ...snapshot, packed, route, totalStops: route.length, turn:0, position:0,
    phase:'traveling', day:1, slot:SLOTS[0], weather:'晴朗海风', foundShells:0, reward:0, newStamps:[], nextAt:null,
    photos:[], log:[], stamps:[], receipts:{}, current:null, ending:null, bookUrl:''};
}
function operation(body) {
  if (typeof body.operationId !== 'string' || !/^[a-zA-Z0-9_-]{8,70}$/.test(body.operationId) ||
    ['constructor', 'prototype', '__proto__', DESK].includes(body.operationId)) fail('操作编号无效', 400);
  return body.operationId;
}

export default function register(ctx) {
  const {router,journal} = ctx, jobs = new Map(), timers = new Map(), closing = new AbortController();
  const cameras = new Map();
  function forgetCamera(id) {
    const camera = cameras.get(id);
    if (!camera) return;
    clearTimeout(camera.lease);
    for (const wait of camera.shots.values()) wait.finish();
    cameras.delete(id);
  }
  function offerCamera(saved, enabled) {
    if (enabled) {
      const id = saved.sessionId, camera = cameras.get(id);
      // A foreground client may be silent for one complete scheduled leg.
      if (camera) camera.lease.refresh();
      else {
        const lease = setTimeout(() => forgetCamera(id), INTERVAL + CAPTURE_GRACE);
        lease.unref();
        cameras.set(id, { lease, shots: new Map() });
      }
    }
    return saved;
  }
  function waitForCamera(id, photoId) {
    const camera = cameras.get(id);
    if (!camera) return;
    return new Promise(resolve => {
      const finish = () => { clearTimeout(timer); camera.shots.delete(photoId); resolve(); };
      const timer = setTimeout(finish, CAPTURE_GRACE);
      timer.unref();
      camera.shots.set(photoId, { timer, finish });
    });
  }
  const announce = sessionId => ctx.events.emit('journal-update', {sessionId});
  const deskRecord = () => ctx.db.load(DESK) || ctx.db.write(DESK, '环岛庭院', emptyDesk(), 0);
  const write = saved => ctx.db.write(saved.sessionId, saved.title, saved.state, saved.revision);
  function writeBoth(saved, desk) {
    const result = journal.commitTripAndDesk(saved.sessionId, saved.state, saved.revision, desk.state, desk.revision);
    announce(DESK);
    return result;
  }
  function update(id, change) {
    if (closing.signal.aborted) return;
    const saved = ctx.db.load(id);
    if (!saved || change(saved.state) === false) return;
    const result = write(saved); announce(id);
    return result;
  }
  function background(key, work) {
    if (jobs.has(key) || closing.signal.aborted) return;
    const running = Promise.resolve().then(work).catch(error => {
      if (!closing.signal.aborted) console.warn('[纸盒环岛手账]', key, error.message);
    }).finally(() => jobs.delete(key));
    jobs.set(key, running);
  }
  function develop(id, photo) {
    if (photo.status !== 'developing' || photo.prompt === null) return;
    background(id + '/photo/' + photo.id, async () => {
      const state = ctx.db.load(id)?.state, current = state?.photos.find(p => p.id === photo.id);
      if (!current || current.status !== 'developing') return;
      // Older developing saves can hold an empty prompt with an English appearance snapshot.
      const prompt = current.prompt || (state.profile.cameraAppearance && localPhotoTags(current, state.profile));
      let url;
      if (prompt && !current.postcardOnly) {
        try { ({url} = await ctx.imageService.generateJournalPhoto({sessionId:id, photoId:photo.id, prompt, width:768, height:768})); }
        catch { /* The offline print is created below after checking the save again. */ }
      }
      if (!url) {
        if (closing.signal.aborted) return;
        const pending = ctx.db.load(id)?.state.photos.find(p => p.id === photo.id);
        if (!pending || pending.status !== 'developing') return;
        if (!pending.fallback) await waitForCamera(id, photo.id);
      }
      if (closing.signal.aborted || !ctx.db.load(id)) return;
      const status = url ? 'ready' : 'postcard';
      url ||= await journal.postcard(id, photo.id);
      update(id, s => {
        const p = s.photos.find(entry => entry.id === photo.id);
        if (!p || p.status !== 'developing') return false;
        p.status = status; p.url = url; p.framed = true; delete p.postcardOnly;
      });
    });
  }
  function archiveCover(saved) {
    const s = saved.state;
    if (s.phase !== 'returned' || s.ending?.writing || s.bookUrl) return;
    background(saved.sessionId + '/cover', () => {
      const current = ctx.db.load(saved.sessionId)?.state;
      if (!current || current.bookUrl || closing.signal.aborted) return;
      const url = journal.traveloguePage(saved.sessionId, current);
      update(saved.sessionId, state => {state.bookUrl = url;});
    });
  }
  function narrate(saved, kind, entry) {
    const id = saved.sessionId, state = saved.state, final = kind === 'final';
    const turn = entry?.turn ?? state.turn;
    const photo = state.photos.find(p => p.turn === turn && (final ? p.kind === 'final' : p.kind !== 'final'));
    background(id + '/' + turn + '/' + kind, async () => {
      let page;
      const source = final ? state : {...state, turn, position:entry.position, weather:entry.weather, slot:entry.slot,
        current:entry, log:state.log.filter(e => e.turn <= turn)};
      try {
        const {messages, lorebook} = journalPrompt(source, kind, photo, id);
        const output = await ctx.llm.chat(messages, {responseFormat:'json', lorebook},
          {signal:AbortSignal.any([closing.signal, AbortSignal.timeout(35000)])});
        page = parsePage(output, kind, source.profile.emotions, photo);
      } catch { /* Use the already written local page and produce its keepsake. */ }
      const updated = update(id, s => {
        if (final) {
          if (page) Object.assign(s.ending, {narration:page.narration, dialogue:page.dialogue, emotion:page.emotion});
          s.ending.writing = false;
        } else {
          const row = s.log.find(e => e.turn === turn);
          if (!row) return false;
          row.writing = false;
          if (page) {row.dialogue = page.dialogue; row.narration = page.narration;}
          if (s.turn === turn) {
            if (page) Object.assign(s.current, {narration:page.narration, dialogue:page.dialogue, emotion:page.emotion,
              choices:s.current.chosen ? s.current.choices : page.choices});
            s.current.writing = false;
          }
        }
        const p = photo && s.photos.find(e => e.id === photo.id);
        if (p) {
          p.prompt = page?.imagePromptTags || localPhotoTags(p, s.profile);
          if (!page && !s.profile.cameraAppearance) p.postcardOnly = true;
          p.caption = page?.stampCaption || p.caption; p.emotion = page?.emotion || p.emotion;
        }
      });
      if (updated && photo) develop(id, updated.state.photos.find(p => p.id === photo.id));
      if (updated && final) archiveCover(updated);
    });
  }
  function recover(saved) {
    const s = saved.state;
    for (const entry of s.log) if (entry.writing) narrate(saved, 'arrival', entry);
    if (s.phase === 'returned' && s.ending?.writing) narrate(saved, 'final');
    for (const p of s.photos) develop(saved.sessionId, p);
    archiveCover(saved);
  }

  function migrate(saved) {
    const old = saved.state, desk = deskRecord();
    // Keep the old scrapbook, portrait and photos. Only copy fields used by the
    // independent game. A previously bound book keeps its existing gallery URL.
    const {world,prefix,integration,persona,outfit,cameraAppearance,emotions} = old.profile;
    const snapshot = {avatar:old.avatar, standing:old.standing, expressions:old.expressions,
      profile:{world,prefix,integration,persona,outfit,cameraAppearance,emotions}};
    const settled = old.ended || old.phase === 'finished' || old.phase === 'bound';
    const now = Date.now(), log = old.log || [];
    const route = log.map((entry,index) => ({position:entry.position, legSteps:(entry.position - (log[index-1]?.position || 0) + 24) % 24 || 1,
      scheduledAt:now, slot:SLOTS[index % 4]}));
    if (!settled) route.push(...planRoute([], [...desk.state.stampsSeen, ...old.stamps],
      now + (route.length ? INTERVAL : 0), old.position, Math.max(1, 5 - route.length)));
    const s = freshTrip(old.companion, snapshot, [], route);
    s.log = log.map((entry,i) => ({...entry, slot:route[i].slot, weather:old.weather, writing:false}));
    Object.assign(s, {turn:log.length, position:old.position, weather:old.weather, stamps:old.stamps,
      current:old.current && {steps:old.current.steps, from:old.current.from, dice:old.current.dice || [], note:'',
        dialogue:old.current.dialogue, narration:old.current.narration, choices:old.current.choices || [],
        emotion:old.current.emotion, chosen:old.current.chosen, feedback:old.current.feedback, writing:false},
      slot:s.log.at(-1)?.slot || '清晨', photos:old.photos.map(p => {
        const needsPrint = p.status === 'postcard' && !p.url?.startsWith('/images/game/');
        return {...p, slot:p.kind === 'final' ? '黄昏' : p.slot, prompt:p.prompt || '',
          ...(needsPrint && {status:'developing', postcardOnly:true, fallback:p.fallback || p.url, url:''})};
      })});
    if (settled) {
      s.ended = true; s.phase = 'returned'; s.ending = {...old.ending, writing:false};
      s.bookUrl = old.bookUrl || ''; desk.state.returns++; desk.state.photoCount += s.photos.length;
      s.newStamps = s.stamps.filter(index => !desk.state.stampsSeen.includes(index));
      desk.state.stampsSeen.push(...s.newStamps);
    } else {
      if (!s.turn) arrive(s);
      s.nextAt = s.route[s.turn]?.scheduledAt;
    }
    return writeBoth({...saved, state:s}, desk);
  }
  function loadTrip(id) {
    if (!id || id === DESK) fail('找不到这张车票', 404);
    const saved = ctx.db.load(id);
    if (!saved?.state.companion) fail('找不到这张车票', 404);
    return saved.state.version === 2 ? saved : migrate(saved);
  }
  function schedule(saved) {
    const id = saved.sessionId, nextAt = saved.state.nextAt, existing = timers.get(id);
    if (existing && existing.nextAt === nextAt) return;
    clearTimeout(existing?.timer); timers.delete(id);
    if (closing.signal.aborted || saved.state.phase !== 'traveling' || nextAt == null) return;
    const timer = setTimeout(() => {
      timers.delete(id);
      if (closing.signal.aborted || !ctx.db.load(id)) return;
      try { catchUpTrip(loadTrip(id)); }
      catch (error) { console.warn('[纸盒环岛手账]', '读取到站车票', error.message); }
    }, Math.max(0, Math.min(2_147_483_647, nextAt - Date.now())));
    timer.unref?.(); timers.set(id, {timer, nextAt});
  }
  function persistStops(saved) {
    if (saved.state.turn !== saved.state.totalStops) return write(saved);
    const desk = deskRecord();
    finish(saved.state, desk.state);
    return writeBoth(saved, desk);
  }
  function catchUpTrip(saved) {
    const s = saved.state, now = Date.now();
    const turn = s.turn;
    while (s.phase === 'traveling' && s.nextAt != null && s.nextAt <= now) arrive(s);
    if (s.turn !== turn) {
      saved = persistStops(saved);
      announce(saved.sessionId);
    }
    recover(saved); schedule(saved);
    return saved;
  }
  function listTrips() {
    return ctx.db.list().filter(row => row.sessionId !== DESK).map(row => {
      const saved = catchUpTrip(loadTrip(row.sessionId)), s = saved.state;
      return {sessionId:saved.sessionId, companion:s.companion, turn:s.turn, totalStops:s.totalStops, phase:s.phase};
    });
  }
  router.get('/lobby', (_req,res) => {
    const trips = listTrips(), active = new Map(trips.filter(t => t.phase === 'traveling').map(t => [t.companion,t.sessionId]));
    res.json({tiles, items, desk:deskView(deskRecord()), trips, latest:trips[0]?.sessionId || null,
      characters:journal.characters().map(c => ({...c, activeTrip:active.get(c.name)}))});
  });
  function deskAction(path, change) {
    router.post(path, (req,res) => {
      const id = operation(req.body), saved = deskRecord(), s = saved.state;
      if (!Object.hasOwn(s.receipts,id)) {
        change(s, req.body, deskView(saved));
        s.receipts[id] = path; write(saved); announce(DESK);
      }
      res.json(deskView(saved));
    });
  }
  deskAction('/harvest', (s, _, {harvestable}) => {
    s.shells += harvestable;
    // After reaching capacity waves stop accumulating, including partial waves.
    if (harvestable === CAPACITY) s.tideAt = Date.now();
    else s.tideAt += harvestable * TIDE;
  });
  deskAction('/buy', (s, {id}) => {
    const item = items.find(i => i.id === id);
    if (!item) fail('没有这件补给', 400);
    if (s.shells < item.price) fail('海玻璃不够了');
    s.shells -= item.price; s.pantry[item.id]++;
  });

  router.post('/depart', (req,res) => {
    const {characterName, packed = [], captureScene} = req.body, id = operation(req.body);
    if (ctx.db.load(id)) {
      const saved = catchUpTrip(loadTrip(id));
      if (saved.state.companion !== characterName) fail('车票已用于其他旅伴');
      offerCamera(saved, captureScene === true);
      res.json(view(saved, saved.state.turn === 1 && saved.state.lastThrow?.frames)); return;
    }
    const existing = listTrips().find(t => t.phase === 'traveling' && t.companion === characterName);
    if (existing) {res.json(view(offerCamera(loadTrip(existing.sessionId), captureScene === true))); return;}
    const desk = deskRecord();
    if (!Array.isArray(packed) || packed.length > 3 ||
      packed.some(id => !items.some(i => i.id === id))) fail('行囊最多放入三件旅行物资', 400);
    for (const item of packed) {
      if (!desk.state.pantry[item]) fail('库存里没有这件补给');
      desk.state.pantry[item]--;
    }
    const snapshot = journal.snapshot(characterName);
    const route = planRoute(packed, desk.state.stampsSeen, Date.now());
    const state = freshTrip(characterName,snapshot,packed,route);
    const roll = throwLeg(route[0].legSteps, doubleDice(packed));
    arrive(state, roll);
    state.lastThrow = {turn:state.turn, frames:roll.frames};
    const saved = writeBoth({sessionId:id,state,revision:0},desk);
    offerCamera(saved, captureScene === true);
    recover(saved); schedule(saved); announce(id);
    res.json(view(saved, roll.frames));
  });
  router.get('/state', (req,res) => {
    const saved = catchUpTrip(offerCamera(loadTrip(req.query.sessionId), req.query.captureScene === '1'));
    res.json(view(saved));
  });
  router.post('/advance', (req,res) => {
    const input = req.body, id = operation(input);
    const saved = catchUpTrip(offerCamera(loadTrip(input.sessionId), input.captureScene === true)), s = saved.state;
    if (Object.hasOwn(s.receipts, id)) {
      res.json(view(saved, s.lastThrow?.operationId === id && s.lastThrow.turn === s.turn && s.lastThrow.frames)); return;
    }
    if (s.phase !== 'traveling' || input.turn !== s.turn) fail('行程已更新，请重读这页手账');
    if ('toEnd' in input && typeof input.toEnd !== 'boolean') fail('归来方式无效', 400);
    let frames;
    if (input.toEnd) {
      while (s.turn < s.totalStops) arrive(s);
    } else {
      // Preserve the itinerary, but start the next wait from this early arrival.
      const now = Date.now();
      for (let i=s.turn; i<s.route.length; i++) s.route[i].scheduledAt = now + (i - s.turn) * INTERVAL;
      const roll = throwLeg(s.route[s.turn].legSteps, doubleDice(s.packed), input.charge);
      arrive(s, roll); frames = roll.frames;
      s.lastThrow = {operationId:id, turn:s.turn, frames};
    }
    s.receipts[id] = '/advance';
    const result = persistStops(saved);
    recover(result); schedule(result); announce(saved.sessionId);
    res.json(view(result, frames));
  });
  router.post('/note', (req,res) => {
    const input = req.body, id = operation(input), saved = catchUpTrip(loadTrip(input.sessionId)), s = saved.state;
    if (Object.hasOwn(s.receipts,id)) {res.json(view(saved)); return;}
    if (s.phase !== 'traveling' || input.turn !== s.turn || s.current.chosen) fail('这一站已经翻页或收过回信');
    const choice = s.current.choices.find(c => c.id === input.id);
    if (!choice) fail('请选择这一页的回信', 400);
    s.current.chosen = choice;
    s.current.feedback = {dialogue:'收到啦！「' + choice.label + '」这句我要留在手账的页角。', narration:'把收到的回信夹进车票。', emotion:'开心'};
    s.log.at(-1).choice = choice.label; s.receipts[id] = '/note';
    const result = write(saved); announce(saved.sessionId); res.json(view(result));
  });
  router.post('/postcard', async (req,res) => {
    const {sessionId, id, image, portraitMounted} = req.body, saved = loadTrip(sessionId);
    const photo = saved.state.photos.find(p => p.id === id);
    if (!photo) fail('找不到这张相纸', 404);
    if (photo.status === 'developing' && !photo.fallback) {
      const fallback = await journal.stagePostcard(sessionId, id, image, portraitMounted === true);
      const staged = update(sessionId, s => {
        const p = s.photos.find(entry => entry.id === id);
        if (!p || p.status !== 'developing' || p.fallback) return false;
        p.fallback = fallback; p.framed = true;
      });
      if (staged) {
        const shots = cameras.get(sessionId)?.shots;
        shots?.get(id)?.finish();
        // Batch returns upload one shot at a time. Only a newly staged shot extends the remaining waits.
        if (shots) for (const wait of shots.values()) wait.timer.refresh();
      }
    }
    res.json(view(loadTrip(sessionId)));
  });
  return { onUnload() {
    closing.abort();
    for (const id of cameras.keys()) forgetCamera(id);
    for (const {timer} of timers.values()) clearTimeout(timer);
    timers.clear();
  } };
}
