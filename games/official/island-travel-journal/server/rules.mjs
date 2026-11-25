import { randomInt } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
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
  { id: 'weighted', name: '偏心木骰', price: 40, effect: '指定下次木骰的点数（1～6 步）。', text: '旅行嘛，偶尔也要由我们来决定下一站停在哪里。' },
  { id: 'double', name: '双程联票', price: 55, effect: '同时投出两颗木骰，步数相加。', text: '赶着去追日落的时候，连脚步都会长出翅膀。' },
  { id: 'cocoa', name: '保温杯热可可', price: 30, effect: '体力恢复 35 点，兴致提升 15 点。', text: '走不动的时候，滚烫的甜味就是最好的理由。' },
  { id: 'film', name: '空白拍立得相纸', price: 45, effect: '在非地标站拍一张旅行照。', text: '没有写进攻略的无名路口，有时反而最值得被定格。' },
];
const TONES = ['温暖', '逗趣', '贴心', '冒险'];
const PHOTO_SITES = ['weathered wooden pier, striped beach umbrella', 'outdoor hot spring, steam, bamboo fountain',
  'vermilion torii, stone lanterns, shrine steps', 'retro shopping arcade, wind chimes',
  'white coastal lighthouse, iron railing', 'lantern festival, takoyaki stand'];
const PHOTO_STREETS = { shop: 'roadside kiosk, postcards', weather: 'coastal wildflower path', supply: 'seaside picnic bench', encounter: 'quiet coastal lane' };
const clamp = n => Math.max(0, Math.min(100, n));
const slotIndex = s => Math.max(0, Math.min(11, s.turn - (s.phase === 'ready' ? 0 : 1)));
const dayOf = s => Math.floor(slotIndex(s) / 4) + 1;
const slotOf = s => SLOTS[slotIndex(s) % 4];
const fail = (message, status = 409) => { throw Object.assign(new Error(message), { status }); };
const LANDING_LINE = '哇，这里比明信片上还要好看！快把相机拿出来，趁光线刚好拍一张吧。';
const TIRED_LINE = '唔……脚底板开始抗议了啦，前面要是有长椅或者热饮店，我们稍微歇五分钟好不好？';
const RAIN_LINE = '糟了，下雨了！快往这边屋檐下躲一躲——欸，你半边肩膀都湿透了，纸巾给你。';
const COIN_LINE = '运气不错嘛！走，算进咱们的宵夜基金里，晚上去夜市多买一份章鱼烧。';
const LANDMARK_CHOICES = [
  ['扶着木栏一起等一朵浪', '把鞋尖排成一张合照'],
  ['给你留最暖的那一边', '一起数数飘走的蒸汽'],
  ['把愿望悄悄系在树下', '来猜彼此抽到了什么签'],
  ['一起选只响声最轻的风铃', '找找橱窗里最古怪的小物'],
  ['在海岬替你挡一挡风', '一起朝海那边喊一声'],
  ['把刚出锅的那颗留给你', '闭眼猜猜下一摊的香气'],
];
const DIALOGUE_RULES = `你现在是《邻舍.EXE》游戏模块【纸盒环岛手账】的「同行角色扮演者兼轻度旅途旁白」。
你正在和玩家一起进行一场三天两夜的环岛微旅行。一切步数、天气、旅费、体力、兴致与地标落点均已由外部游戏引擎精确计算完毕，你绝对不要自行编造数值或修改落点，只需要把这趟旅程演得鲜活、温柔、有呼吸感。
遵循所提供的世界观、角色关系基调与表达边界，不打破第四面墙，不提及“AI、模型、提示词、骰子代码”。
台词要像并肩走路时的随口吐槽、小惊喜或撒娇，不念景点百科。自然借用 <recent_life_context> 里的近况，每趟旅程点到为止。
仅返回一个合法 JSON 对象，顶层使用 {}，必须严格按下例的全部字段与类型输出，无 Markdown 围栏、解释或额外字段。
{"narration":"海风把两人的衣角吹到了一处，木栏上的盐粒在晨光里一闪一闪，她把相机带绕到了腕上。","dialogue":"你也听见了吗？刚才那一声特别像有人在海底摇铃铛。我们在这儿多站一会儿吧，我想把你听见它时候的样子记下来。","emotion":"开心","choices":[{"id":"A","label":"靠着木栏一起听海浪","toneHint":"温暖"},{"id":"B","label":"猜猜下一声从哪里来","toneHint":"逗趣"}],"imagePromptTags":"1girl, solo, black hair, wooden pier, morning light, smiling, holding camera","stampCaption":"把海风夹进书页"}
narration 是 30～55 字的环境与神态轻描，终局时改为 100 字以内的手账封底寄语。dialogue 是 40～90 字的第一人称角色台词，贴合口癖和当下的体力与兴致。emotion 为 <allowed_emotions> 中的一个键。到站时 choices 含 A、B 两项，每项 label 是 8～16 字的玩家回应，toneHint 只选温暖、逗趣、贴心、冒险之一。选项反馈与终局时 choices 必须是空数组。
need_image 为 true 时，imagePromptTags 用英文 Danbooru 风格短标签，包含 1girl, solo、角色固有外观、当前地标或站点环境、时段光线与表情动作，单人构图；为 false 时填空字符串。stampCaption 在地标或拍照或终局时为 15 字以内的手写批注，其余填空字符串。`;

function fallbackArrival(state, tile, flavor) {
  const special = { rain: RAIN_LINE, coins: COIN_LINE, slope: '再拐过去一点，好多小花！我们把绕远的这几步，偷偷算成今天最值的一段吧。', cat: '它一屁股坐在路中间了！先别走，让我跟这位毛茸茸的站长商量一下。', snack: '你看，袋子里还有一份点心。我们坐下来分着吃，顺便听听风往哪边跑。' };
  const lines = { shop: '亭子里的小风铃响了。要不要一起翻翻架子？刚才路过的时候，我就瞄到最下面有盒相纸。', encounter: '啊，刚好想到一件想跟你讲的小事。咱们慢慢走，这段小路可不能一眨眼就走完了。', supply: '风筝线从路标上掠过去了。我们就在这里坐一会儿，等它把下一站的消息捎过来。' };
  const labels = tile.type === 'landmark' ? LANDMARK_CHOICES[(state.position - 2) / 4] : ['把这一刻一起记进手账', '猜猜下一站会遇见什么'];
  return { narration: tile.text, emotion: state.stamina < 25 ? '委屈' : '开心',
    dialogue: special[flavor] || (tile.type === 'landmark' ? LANDING_LINE : state.stamina < 25 ? TIRED_LINE : lines[tile.type] || RAIN_LINE),
    choices: labels.map((label, i) => ({ id: i ? 'B' : 'A', label, toneHint: i ? '冒险' : '贴心' })), stampCaption: tile.name };
}

function addPhoto(state, kind) {
  const tile = tiles[state.position], final = kind === 'final';
  const photo = { id: `${kind}-${state.turn}`, tile: final ? 2 : state.position, turn: state.turn, day: dayOf(state), slot: slotOf(state),
    kind, createdAt: Date.now(), name: final ? '日落返程码头' : tile.name, emotion: state.current?.emotion || '开心',
    caption: final ? '下一张车票见' : tile.name, status: 'developing', fallback: '', url: '', prompt: null };
  state.photos.push(photo);
  return photo;
}

function land(state, input) {
  const { item, target, charge = 0 } = input;
  if (state.phase !== 'ready' || state.turn >= 12) fail('这一站还没有读完');
  if (item && !['weighted', 'double'].includes(item)) fail('车票上的道具无效', 400);
  if ('dice' in input || !Number.isFinite(charge) || charge < 0 || charge > 1) fail('木骰只能提交摇动的力度', 400);
  if (item === 'weighted' && (!Number.isInteger(target) || target < 1 || target > 6)) fail('请选择 1～6 的骰面', 400);
  if (item) { if (!state.bag[item]) fail('行囊里没有这件道具'); state.bag[item]--; }
  const { values: dice, frames } = simulateDice({ item, target, charge });
  const from = state.position, distance = dice.reduce((sum, value) => sum + value, 0);
  state.position = (from + distance) % tiles.length; state.turn++; state.phase = 'choice';
  state.stamina = clamp(state.stamina - 3 - distance); state.mood = clamp(state.mood + 1);
  let steps = distance, delta = 0, note = '', flavor = '';
  if (tiles[state.position].type === 'supply') {
    const gift = randomInt(3);
    if (gift === 0) { delta = randomInt(15, 32); note = `捡到 ${delta} 枚旅费金币`; flavor = 'coins'; }
    if (gift === 1) { steps++; state.position = (state.position + 1) % 24; note = '顺着海风，免费多走了一站'; }
    if (gift === 2) { state.stamina = clamp(state.stamina + 16); note = '收到免费零食，体力恢复 16 点'; flavor = 'snack'; }
  }
  const tile = tiles[state.position];
  if (tile.type === 'weather') {
    const event = randomInt(3);
    state.weather = ['海边阵雨', '云开风暖', '晴间多云'][event];
    flavor = ['rain', 'slope', 'cat'][event]; note += (note ? ' · ' : '') + ['在屋檐下躲雨', '绕进一片野花坡', '遇见守路的橘猫'][event];
  }
  if (tile.type === 'landmark' && !state.stamps.includes(state.position)) state.stamps.push(state.position);
  state.current = { ...fallbackArrival(state, tile, flavor), from, dice, steps, frames, note, writing: true };
  if (state.stamina < 25) state.current.note += (state.current.note ? ' · ' : '') + TIRED_LINE;
  state.log.push({ name: tile.name, position: state.position, turn: state.turn, dialogue: state.current.dialogue });
  if (tile.type === 'landmark') addPhoto(state, 'stamp');
  return delta;
}

function finale(state) {
  const names = state.stamps.map(i => tiles[i].name);
  return { narration: `把${names.length ? names.join('、') + '的邮戳' : '沿途的小事'}压进最后一页。车要开了，海风还留在纸缝里。`,
    dialogue: '车票给我保管吧。以后翻到这一页，还能想起你听风的时候偏过头来的样子。下次出门，我们也坐靠窗的位置。', emotion: '开心', choices: [] };
}
function applyChoice(s, id) {
  if (s.phase !== 'choice') fail('已经回应过这一站了');
  const choice = s.current.choices.find(c => c.id === id);
  if (!choice) fail('请选择本页中的一个回应', 400);
  const changes = { 温暖: [2, 4], 逗趣: [0, 7], 贴心: [7, 3], 冒险: [-2, 8] }[choice.toneHint];
  const stamina = s.stamina, mood = s.mood;
  s.stamina = clamp(stamina + changes[0]); s.mood = clamp(mood + changes[1]);
  s.current.chosen = choice;
  s.current.statDelta = `体力 ${s.stamina - stamina}，兴致 ${s.mood - mood}`;
  s.current.feedback = { narration: '同行的人把相机带绕上手腕，将这一笔细细写了下来。', dialogue: `“${choice.label}”，我记住啦。你看，这一页有了只有我们两个才懂的注脚。`, emotion: '开心', choices: [] };
  s.current.writing = false; s.current.resolving = true; s.phase = 'feedback';
  Object.assign(s.log.at(-1), { choice: choice.label, feedback: s.current.feedback.dialogue });
}

function taskFor(s, kind, photo) {
  const tile = tiles[s.position];
  const previous = s.log.at(-2);
  const realtime = [
    `当前时间：第 ${dayOf(s)} 天 · ${slotOf(s)}。天气：${s.weather}。`,
    `刚刚掷出的木骰点数：${s.current?.dice?.join('、') || '尚未投掷'}。当前抵达格子：${tile.name}（${tile.text}）。`,
    `旅费 ${s.gold} 金币，体力 ${s.stamina}/100，兴致 ${s.mood}/100，已集 ${s.stamps.length} 枚印章。`,
    s.current?.note, previous && `上一站在${previous.name}。${previous.feedback || previous.dialogue}`,
    `本次是否需要生成拍立得打卡照（need_image）：${Boolean(photo)}。`,
  ].filter(Boolean).join('\n');
  let task = '[TASK: LANDMARK_OR_ENCOUNTER]\n演绎刚刚抵达该地点的瞬间，给出两个自然回应选项。';
  if (kind === 'choice') task = `[TASK: CHOICE_RESOLUTION]\n接续刚才的台词「${s.current.dialogue}」。玩家选择了「${s.current.chosen.label}」，实际变化为${s.current.statDelta}。写角色的反应与小插曲，choices 为空数组。`;
  if (kind === 'film') task += '\n玩家刚用了一张空白拍立得相纸，请捕捉这个普通路口与同行邻舍的瞬间。';
  if (kind === 'final') task = `[TASK: FINAL_TRAVELOGUE]\n三天两夜结束了。回顾${s.stamps.map(i => tiles[i].name).join('、') || s.log.slice(-3).map(l => l.name).join('、')}，用 dialogue 写告别台词，narration 写 100 字以内的封底寄语，imagePromptTags 描述日落返程电车或码头的单人纪念照。choices 为空数组。`;
  if (s.profile.world) task += '\n请遵循 <world_setting> 中的世界观设定。';
  return `${realtime}\n\n${task}\n请严格按示例返回单个 JSON 对象。`;
}

export function journalPrompt(s, kind, photo, sessionId) {
  const p = s.profile, persona = `<character_profile>\n${p.persona}\n</character_profile>`;
  const base = [p.prefix, p.integration, DIALOGUE_RULES].filter(Boolean);
  const messages = [...base, persona].map(content => ({ role: 'system', content }));
  const cacheBoundary = { index: messages.length - 1, offset: persona.length };
  messages.push({ role: 'system', content: [`<allowed_emotions>\n${p.emotions.join('、')}\n</allowed_emotions>`, p.outfit,
    p.recent && `<recent_life_context>\n${p.recent}\n</recent_life_context>`].filter(Boolean).join('\n\n') });
  const task = taskFor(s, kind, photo);
  messages.push({ role: 'user', content: task });
  const publicLog = kind === 'arrival' ? s.log.slice(0, -1) : s.log;
  const history = [...(p.recent ? [{ role: 'system', content: p.recent }] : []), ...publicLog.flatMap(entry => [
    { role: 'assistant', name: s.companion, content: entry.dialogue }, { role: 'user', content: entry.choice },
    { role: 'assistant', name: s.companion, content: kind === 'choice' && entry.turn === s.turn ? '' : entry.feedback },
  ]).filter(m => m.content), messages.at(-1)];
  return { messages, lorebook: { scope: `game:island-travel-journal:${sessionId}`, step: s.turn, turnKey: `${s.turn}-${kind}`,
    characterName: s.companion, personaTexts: [p.persona], staticTexts: base, cacheBoundary, history } };
}
function parsePage(text, kind, emotions, photo) {
  const value = JSON.parse(text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, ''));
  const string = (v, max) => typeof v === 'string' && v.trim() && [...v].length <= max;
  if (!value || Array.isArray(value) || !string(value.narration, kind === 'final' ? 100 : 90) || !string(value.dialogue, 140) ||
    !emotions.includes(value.emotion) || !Array.isArray(value.choices) || typeof value.stampCaption !== 'string' || [...value.stampCaption].length > 15 ||
    typeof value.imagePromptTags !== 'string') throw Error('手账页字段不全');
  const arrival = kind === 'arrival' || kind === 'film';
  if (value.choices.length !== (arrival ? 2 : 0) || value.choices.some((c, i) =>
    c?.id !== ['A', 'B'][i] || !string(c.label, 16) || !TONES.includes(c.toneHint))) throw Error('手账页选项无效');
  const tags = value.imagePromptTags.trim();
  if (photo && (!tags || tags.length > 4000 || !/\bsolo\b/i.test(tags) || !/\b1girl\b/i.test(tags) || /[\u3400-\u9fff]/u.test(tags))) throw Error('相纸描述无效');
  return { narration: value.narration.trim(), dialogue: value.dialogue.trim(), emotion: value.emotion,
    choices: value.choices.map(({ id, label, toneHint }) => ({ id, label, toneHint })), stampCaption: value.stampCaption, imagePromptTags: photo ? tags : '' };
}

function view(saved, showThrow = false) {
  const { profile, receipts, log, ...s } = saved.state;
  if (s.current) {
    const { frames, ...current } = s.current;
    s.current = showThrow ? { ...current, frames } : current;
  }
  return { ...s, sessionId: saved.sessionId, revision: saved.revision, day: dayOf(s), slot: slotOf(s),
    photos: s.photos.map(({ prompt, ...photo }) => ({ ...photo, url: photo.url ||
      (photo.status === 'postcard' || Date.now() - photo.createdAt > 6000 ? photo.fallback : '') })) };
}

export default function register(ctx) {
  const { router, journal } = ctx, jobs = new Map(), closing = new AbortController();
  const load = id => ctx.db.load(id) || fail('找不到这张车票', 404);
  const update = (sessionId, change) => {
    if (closing.signal.aborted) return;
    const saved = ctx.db.load(sessionId);
    if (!saved || saved.state.phase === 'bound' || change(saved.state) === false) return;
    ctx.db.write(sessionId, saved.title, saved.state, saved.revision);
    ctx.events.emit('journal-update', { sessionId });
  };
  function background(key, work) {
    if (jobs.has(key) || closing.signal.aborted) return;
    const running = Promise.resolve().then(work).catch(error => {
      if (!closing.signal.aborted) console.warn('[纸盒环岛手账]', key, error.message);
    }).finally(() => jobs.delete(key));
    jobs.set(key, running);
  }
  function develop(sessionId, photo) {
    if (photo.status !== 'developing') return;
    const appearance = load(sessionId).state.profile.cameraAppearance;
    if (photo.prompt === null && !appearance) return;
    background(sessionId + '/photo/' + photo.id, async () => {
      let url = '';
      // While the player sees the throw, give the dialogue tags first use of the
      // queue. A known appearance can start photography independently of a slow LLM.
      if (photo.prompt === null) await delay(650, undefined, { signal: closing.signal });
      const state = ctx.db.load(sessionId)?.state;
      const current = state?.photos.find(p => p.id === photo.id);
      if (!current || state.phase === 'bound' || current.status !== 'developing') return;
      const tile = tiles[current.tile], light = ['soft morning sunlight','warm afternoon sunlight','sunset glow','blue hour, lantern light'][SLOTS.indexOf(current.slot)];
      const scene = current.kind === 'final' ? 'return ferry, sunset, waving, smiling' :
        [tile.type === 'landmark' ? PHOTO_SITES[(current.tile-2)/4] : PHOTO_STREETS[tile.type], light, 'looking at viewer, smiling'].join(', ');
      const prompt = current.prompt || (appearance && ['1girl, solo', appearance, scene].join(', '));
      if (prompt) {
        try {
          ({ url } = await ctx.imageService.generateJournalPhoto({ sessionId, photoId: photo.id, prompt, width: 1024, height: 768 }));
        } catch { /* A local postcard is available even with the image provider offline. */ }
      }
      update(sessionId, s => {
        const entry = s.photos.find(p => p.id === photo.id);
        if (!entry || entry.status !== 'developing') return false;
        entry.status = url ? 'ready' : 'postcard'; entry.url = url || entry.fallback;
      });
    });
  }
  function narrate(saved, kind, photo) {
    const { state: s, sessionId } = saved, turn = s.turn;
    background(`${sessionId}/${turn}/${kind}`, async () => {
      let page;
      try {
        const material = journalPrompt(s, kind, photo, sessionId);
        // 建议 low（全局默认）：短篇角色反应和摄影标签，数值由规则引擎结算。
        const output = await ctx.llm.chat(material.messages, { responseFormat: 'json', lorebook: material.lorebook },
          { signal: AbortSignal.any([closing.signal, AbortSignal.timeout(18000)]) });
        page = parsePage(output, kind, s.profile.emotions, photo);
      } catch { /* The authored scene and its two choices were saved before inference. */ }
      update(sessionId, state => {
        const current = state.current;
        if (kind === 'arrival' && state.turn === turn && state.phase === 'choice') {
          if (page) { Object.assign(current, { narration: page.narration, dialogue: page.dialogue, emotion: page.emotion, choices: page.choices }); state.log.at(-1).dialogue = page.dialogue; }
          current.writing = false;
        }
        if (kind === 'choice' && state.turn === turn && state.phase === 'feedback') {
          if (page) { current.feedback = { narration: page.narration, dialogue: page.dialogue, emotion: page.emotion }; state.log.at(-1).feedback = page.dialogue; }
          current.resolving = false;
        }
        if (kind === 'final') {
          if (page) state.ending = { narration: page.narration, dialogue: page.dialogue, emotion: page.emotion };
          state.ending.writing = false;
        }
        if (photo) {
          const entry = state.photos.find(p => p.id === photo.id);
          if (entry && entry.prompt === null) {
            entry.prompt = page?.imagePromptTags || '';
            entry.caption = page?.stampCaption || entry.caption; entry.emotion = page?.emotion || entry.emotion;
          }
        }
      });
      if (photo) {
        const p = ctx.db.load(sessionId)?.state.photos.find(e => e.id === photo.id);
        if (p) develop(sessionId, p);
      }
    });
  }
  function recover(saved) {
    const s = saved.state;
    if (s.phase === 'bound') return;
    const here = s.photos.find(p => p.turn === s.turn && p.kind === 'stamp');
    if (s.phase === 'choice' && s.current.writing) narrate(saved, 'arrival', here);
    if (s.phase === 'feedback' && s.current.resolving) narrate(saved, 'choice');
    if (s.phase === 'finished' && s.ending.writing) narrate(saved, 'final', s.photos.find(p => p.kind === 'final'));
    for (const photo of s.photos) {
      if (photo.status !== 'developing') continue;
      develop(saved.sessionId, photo);
      if (photo.prompt !== null) continue;
      if (photo.kind === 'film' && photo.turn === s.turn) narrate(saved, 'film', photo);
      else if (photo.turn !== s.turn || (photo.kind === 'stamp' && s.phase !== 'choice')) {
        // A restart after leaving this stop cannot recreate its original scene context.
        if (!jobs.has(saved.sessionId + '/photo/' + photo.id) && !jobs.has(`${saved.sessionId}/${photo.turn}/${photo.kind === 'film' ? 'film' : 'arrival'}`)) {
          update(saved.sessionId, state => { const p = state.photos.find(v => v.id === photo.id); p.prompt = ''; p.status = 'postcard'; p.url = p.fallback; });
        }
      }
    }
  }
  const openTrips = () => new Map(ctx.db.list().filter(e => !e.ended).reverse().map(e => [load(e.sessionId).state.companion, e.sessionId]));
  router.get('/lobby', (_req, res) => {
    const active = openTrips();
    res.json({ tiles, items, characters: journal.characters().map(c => ({ ...c, activeTrip: active.get(c.name) })), latest: ctx.db.list()[0]?.sessionId || null });
  });
  router.post('/start', (req, res) => {
    const { characterName, operationId } = req.body;
    if (!/^[\w-]{8,70}$/.test(operationId || '')) fail('车票编号无效', 400);
    const replay = ctx.db.load(operationId);
    if (replay) { res.json(view(replay)); return; }
    const existing = openTrips().get(characterName);
    if (existing) { res.json(view(load(existing))); return; }
    const state = { version: 1, companion: characterName, ...journal.snapshot(characterName), ...journal.provisions(),
      turn: 0, phase: 'ready', position: 0, weather: '晴朗海风', stamina: 100, mood: 70,
      bag: { weighted: 1, double: 0, cocoa: 0, film: 1 }, stamps: [], photos: [], log: [], receipts: {}, current: null, ending: null };
    res.json(view(journal.commit(operationId, state, 0, operationId)));
  });
  router.get('/state', (req, res) => {
    const saved = load(req.query.sessionId);
    recover(saved);
    const result = view(load(saved.sessionId));
    if (result.phase !== 'bound') Object.assign(result, journal.provisions());
    res.json(result);
  });

  function action(path, perform) {
    router.post(path, (req, res) => {
      const input = req.body, saved = load(input.sessionId), s = saved.state;
      if (typeof input.operationId !== 'string' || !/^[a-zA-Z0-9-]{8,70}$/.test(input.operationId)) fail('操作编号无效', 400);
      if (Object.hasOwn(s.receipts, input.operationId)) { res.json(view(saved, path === '/roll')); return; }
      if (input.turn !== s.turn || ['finished', 'bound'].includes(s.phase)) fail('车票进度已更新，请重新读档');
      const delta = perform(s, input) || 0;
      s.receipts[input.operationId] = path;
      const result = journal.commit(saved.sessionId, s, saved.revision, input.operationId, delta);
      recover(result); res.json(view(result, path === '/roll'));
    });
  }
  action('/roll', land);
  action('/choice', (s, input) => { applyChoice(s, input.id); });
  action('/next', s => {
    if (s.phase !== 'feedback') fail('请先回应同行的邻舍');
    s.current.writing = false; s.current.resolving = false;
    if (s.turn === 12) { s.phase = 'finished'; s.ended = true; s.ending = { ...finale(s), writing: true }; addPhoto(s, 'final'); }
    else { s.phase = 'ready'; if (s.turn % 4 === 0) { s.stamina = clamp(s.stamina + 18); s.weather = '晴朗海风'; } }
  });
  action('/buy', (s, input) => {
    const item = items.find(i => i.id === input.id);
    if (!item || !s.turn || tiles[s.position].type !== 'shop') fail('请在路边杂货亭选购旅行用品');
    s.bag[item.id]++;
    return -item.price;
  });
  action('/use', (s, input) => {
    if (!['cocoa', 'film'].includes(input.id) || !s.bag[input.id]) fail('没有可使用的旅行用品');
    if (input.id === 'film') {
      if (tiles[s.position].type === 'landmark' || s.photos.some(p => p.id === `film-${s.turn}`)) fail('这一站没有空白的取景位');
      addPhoto(s, 'film');
    } else { s.stamina = clamp(s.stamina + 35); s.mood = clamp(s.mood + 15); }
    s.bag[input.id]--;
  });
  router.post('/postcard', async (req, res) => {
    const { sessionId, id, image } = req.body, saved = load(sessionId);
    const photo = saved.state.photos.find(p => p.id === id);
    if (!photo) fail('找不到这张相纸', 404);
    if (!photo.fallback && photo.status !== 'ready' && saved.state.phase !== 'bound') {
      const url = await journal.postcard(sessionId, id, image);
      update(sessionId, s => {
        const p = s.photos.find(entry => entry.id === id);
        if (!p || p.fallback) return false;
        p.fallback = url; if (p.status === 'postcard') p.url = url;
      });
    }
    res.json(view(load(sessionId)));
  });
  router.post('/bind', (req, res) => {
    const saved = load(req.body.sessionId);
    if (saved.state.phase === 'bound') { res.json(view(saved)); return; }
    if (saved.state.phase !== 'finished') fail('走完十二站后才能装订');
    res.json(view(journal.publish(saved.sessionId, saved.state, saved.revision)));
  });
  return { onUnload() { closing.abort(); } };
}
