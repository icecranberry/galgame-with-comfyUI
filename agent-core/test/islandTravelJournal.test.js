import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { registerHooks, syncBuiltinESMExports } from 'node:module';
import crypto, { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import sharp from 'sharp';

const gameId = 'island-travel-journal';
const gameDir = fileURLToPath(new URL('../../games/official/island-travel-journal/', import.meta.url));
const temp = await mkdtemp(path.join(tmpdir(), 'island-handbook-'));
process.env.DB_PATH = ':memory:';
process.env.IMAGES_DIR = path.join(temp, 'images');

// Replace only the two network-facing calls made by gameServices. Prompt preparation,
// SQLite, the official bundle, image conversion and the gallery cache are real.
const providerUrl = 'data:text/javascript,' + encodeURIComponent(`
  export const provider = {};
  export const chatSync = (messages, options) => {
    options.signal.throwIfAborted();
    return provider.chat(messages, options);
  };
  export const generateImageRaw = (...args) => provider.image(...args);
`);
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.endsWith('/games/gameServices.js') &&
        ['../llm/llm-client.js', '../services/imageSkill.js'].includes(specifier)) {
      return { url: providerUrl, shortCircuit: true };
    }
    return next(specifier, context);
  },
});
const { provider } = await import(providerUrl);
const { createGameManager } = await import('../src/games/gameManager.js');
const { getDb, closeDb } = await import('../src/db/index.js');
const { galleryCache } = await import('../src/services/galleryCache.js');
const { saveGameOutput } = await import('../src/games/gameMedia.js');
const { attachPngWorkflow, readImageWorkflowTexts } = await import('../src/services/imageWorkflowMetadata.js');
const { default: register, parsePage, legWeight, journalPrompt, tiles } = await import('../../games/official/island-travel-journal/server/index.mjs');
let db, manager;

before(async () => {
  db = getDb();
  manager = createGameManager(db, { mediaDir: path.join(temp, 'media') });
  // This is the same single-file / built-in-only package check used on installation.
  const manifest = manager.readManifest(gameDir);
  manager.repo.register(manifest, 'official', gameDir);
  const insert = db.prepare('INSERT INTO characters (name,display_name,base_prompt,short_prompt) VALUES (?,?,?,?)');
  insert.run('Haru', '晴', '你是晴，喜欢收集玻璃。\n## 你的外观\n1girl, short hair', '喜欢收集玻璃的女孩');
  insert.run('Ren', '莲', '你是莲，喜欢画水彩。\n## 你的外观\n1boy, silver hair', '喜欢水彩的男孩');
  const { createWorldSetting, activateWorldSetting } = await import('../src/db/worldRepository.js');
  activateWorldSetting(createWorldSetting({ name: '环岛', content: '电车沿着海岸行驶。' }).id);
});
after(async () => {
  hooks.deregister();
  closeDb();
  await rm(temp, { recursive: true, force: true });
});

function page(tags, final = false) {
  return {
    narration: '海风吹动纸页，远处的车厢响起了铃声。',
    dialogue: '我把这一页留给你了。下次出门还带着它吧。',
    emotion: '正常',
    choices: final ? [] : [
      { id: 'A', label: '在窗边一起听海', toneHint: '贴心' },
      { id: 'B', label: '留一笔蓝色水彩', toneHint: '温暖' },
    ],
    imagePromptTags: tags,
    stampCaption: '把岸边的风声和这一刻的阳光悄悄收进手账里',
  };
}

function game(t) {
  db.prepare('DELETE FROM game_sessions WHERE game_id=?').run(gameId);
  const forbidden = [];
  const prepare = db.prepare;
  t.mock.method(db, 'prepare', function (sql, ...args) {
    if (/\b(economy_\w+|backpack_items|moment_posts|daily_schedules|memory_fragments)\b/i.test(sql)) {
      forbidden.push(sql);
      throw Error('旅行访问了宿主业务表');
    }
    return prepare.call(this, sql, ...args);
  });
  const ctx = manager.context(gameId), routes = new Map(), events = [];
  const router = Object.fromEntries(['get', 'post'].map(method =>
    [method, (route, handler) => routes.set(method + route, handler)]));
  const plugin = register({ ...ctx, router, events: { emit: (name, data) => events.push({ name, ...data }) } });
  t.after(async () => {
    await plugin.onUnload();
    ctx.dispose();
    assert.deepEqual(forbidden, []);
  });
  async function call(method, route, body = {}) {
    let result;
    const handler = routes.get(method + route);
    assert.ok(handler, method + ' ' + route);
    await handler({ query: body, body }, { json: value => { result = value; } });
    return result;
  }
  provider.chat = async messages => {
    const final = messages.at(-1).content.includes('封底短文');
    return JSON.stringify(page('1boy, solo, seaside, smiling', final));
  };
  provider.image = async () => { throw Error('显影服务离线'); };
  return {
    ctx, events, get: (route, query) => call('get', route, query),
    post: (route, body = {}) => call('post', route, { operationId: randomUUID(), ...body }),
  };
}

async function eventually(read, ready) {
  for (let attempt = 0; attempt < 400; attempt++) {
    const value = await read();
    if (ready(value)) return value;
    await sleep(25);
  }
  assert.fail('旅途后台作业未完成');
}

// Determine the upward normal directly from the last frame's quaternion, independently
// of the server's top-face calculation. This also checks both dice on long legs.
function visiblePips(frames) {
  assert.ok(frames.length > 1);
  const last = frames.at(-1);
  const values = [];
  for (let i = 0; i < last.length; i += 7) {
    const [x, y, z, w] = last.slice(i + 3, i + 7).map(n => n / 10000);
    const nx = 2 * (x*y + z*w), ny = 1 - 2 * (x*x + z*z), nz = 2 * (y*z - x*w);
    const heights = [nx, -nx, ny, -ny, nz, -nz];
    values.push([3, 4, 1, 6, 2, 5][heights.indexOf(Math.max(...heights))]);
  }
  return values;
}

test('庭院潮汐、杂货库存和三槽行囊独立结算，不占行程名额', async t => {
  const { get, post, ctx } = game(t);
  let now = Date.now();
  t.mock.method(Date, 'now', () => now);
  const lobby = await get('/lobby');
  assert.equal(lobby.desk.shells, 120);
  assert.equal(lobby.desk.harvestable, 0);
  assert.deepEqual(lobby.items.map(i => [i.id, i.price]).sort(), [
    ['cocoa', 25], ['film', 40], ['tickets', 45], ['wind', 35], ['wood_die', 30],
  ]);
  const film = lobby.items.find(item => item.id === 'film');
  assert.deepEqual([film.icon, film.name], ['film', '海风特选相纸']);
  now += 119999;
  assert.equal((await get('/lobby')).desk.harvestable, 0);
  now++;
  assert.equal((await get('/lobby')).desk.harvestable, 1);
  now += 60 * 120000;
  assert.equal((await get('/lobby')).desk.harvestable, 24);
  const collected = await post('/harvest');
  assert.equal(collected.shells, 144);
  assert.equal(collected.harvestable, 0);
  const buy = { id: 'cocoa', operationId: 'purchase-once' };
  await post('/buy', buy);
  assert.equal((await post('/buy', buy)).pantry.cocoa, 1);
  await post('/buy', { id: 'tickets' });
  const stocked = await post('/buy', { id: 'film' });
  assert.equal(stocked.shells, 34);
  assert.deepEqual(ctx.db.list(), []);
  const packed = ['cocoa', 'tickets', 'film'];
  await assert.rejects(post('/depart', { characterName: '晴', packed: [...packed, 'wind'] }));
  await assert.rejects(post('/depart', { characterName: '晴', packed: ['wood_die'] }));
  const trip = await post('/depart', { characterName: '晴', packed });
  assert.equal(trip.totalStops, 7);
  assert.equal(trip.turn, 1);
  assert.equal(trip.phase, 'traveling');
  const second = await post('/depart', { characterName: '莲', packed: [] });
  assert.notEqual(second.sessionId, trip.sessionId);
  const yard = await get('/lobby');
  assert.equal(yard.trips.filter(s => s.phase === 'traveling').length, 2);
  assert.ok(ctx.db.list().every(s => s.sessionId !== 'island-desk'));
  assert.ok(packed.every(id => !yard.desk.pantry[id]));
  for (const tool of ['get_town_state', 'list_character_memories', 'read_relationships']) {
    await assert.rejects(ctx.bridgeTools.call(tool, {}), { status: 403 });
  }
});

test('路线顺时针、可批注、手动木骰与挂机补站共用同一次归来结算', async t => {
  const { get, post, events } = game(t);
  let now = Date.now();
  t.mock.method(Date, 'now', () => now);
  await post('/buy', { id: 'tickets' });
  const trip = await post('/depart', { characterName: '莲', packed: ['tickets'] });
  assert.ok(trip.totalStops >= 6 && trip.totalStops <= 7);
  for (const [index, stop] of trip.route.entries()) {
    const prev = trip.route[index - 1];
    assert.ok(stop.legSteps >= 2 && stop.legSteps <= 12);
    assert.equal(stop.position, ((prev?.position || 0) + stop.legSteps) % 24);
    if (prev) assert.equal(stop.scheduledAt - prev.scheduledAt, 90000);
  }
  const sessionId = trip.sessionId;
  const noted = await post('/note', { sessionId, turn: 1, id: 'A' });
  assert.equal(noted.turn, 1);
  assert.equal(noted.current.chosen.id, 'A');
  const move = { sessionId, turn: 1, charge: 0.65, operationId: 'one-physical-move' };
  const next = await post('/advance', move);
  assert.deepEqual(visiblePips(next.current.frames), next.current.dice);
  assert.equal(next.current.dice.reduce((sum, die) => sum + die, 0), trip.route[1].legSteps);
  assert.equal((await post('/advance', move)).turn, 2);
  assert.equal(next.entries[0].choice, noted.current.chosen.label);
  now = next.nextAt + 90000;
  const later = await get('/state', { sessionId });
  assert.equal(later.turn, 4);
  assert.ok(events.some(e => e.name === 'journal-update' && e.sessionId === sessionId));
  const returned = await post('/advance', { sessionId, turn: later.turn, toEnd: true });
  assert.equal(returned.phase, 'returned');
  assert.equal(returned.turn, trip.totalStops);
  assert.equal(returned.photos.find(p => p.kind === 'final').slot, '黄昏');
  assert.equal(returned.filmBonus, 0);
  assert.equal(returned.photos.length, trip.totalStops + 1);
  assert.ok(returned.photos.every(p => !p.specialFilm));
  const first = (await get('/lobby')).desk;
  assert.equal(first.returns, 1);
  assert.equal(first.photoCount, returned.photos.length);
  assert.equal(first.shells, 75 + returned.reward);
  assert.deepEqual([...first.stampsSeen].sort(), [...new Set(returned.stamps)].sort());
  await get('/state', { sessionId });
  assert.equal((await get('/lobby')).desk.shells, first.shells);
});

test('重新翻开过期车票自动归来，旧存档也能保留历史寄语与图鉴', async t => {
  const { ctx, get, post } = game(t);
  let now = Date.now();
  t.mock.method(Date, 'now', () => now);
  for (let i = 0; i < 2; i++) await post('/buy', { id: 'cocoa' });
  const trip = await post('/depart', { characterName: '晴', packed: ['cocoa', 'cocoa'] });
  assert.ok(trip.totalStops >= 6);
  now = trip.route.at(-1).scheduledAt + 4 * 3600000;
  const returned = await get('/state', { sessionId: trip.sessionId });
  assert.equal(returned.phase, 'returned');
  assert.equal(returned.entries.length, trip.totalStops);
  assert.equal((await get('/lobby')).desk.returns, 1);
  assert.deepEqual(returned.entries.map(e => e.name), trip.route.map(stop => tiles[stop.position].name));
  const snapshot = ctx.journal.snapshot('莲');
  snapshot.profile.recent = '上一版近况，不应进入新手账';
  ctx.db.write('old-edition', '旧手账', {
    version: 1, phase: 'bound', ended: true, companion: '莲', ...snapshot, turn: 1, position: 2,
    stamps: [2], photos: [{ id: 'film-1', tile: 1, turn: 1, slot: '清晨', kind: 'film', status: 'ready',
      name: '路边杂货亭', caption: '第一张旧底片', url: '/images/game/legacy-photo.png' }],
    log: [{ turn: 1, position: 2, name: '潮声栈道', dialogue: '留一枚海螺。' }],
    weather: '海风', gold: 999, ending: { narration: '落日时分。', dialogue: '回家了。' }, bookUrl: '/images/game/legacy.png',
  }, 0);
  const legacy = await get('/state', { sessionId: 'old-edition' });
  assert.equal(legacy.bookUrl, '/images/game/legacy.png');
  assert.equal(legacy.entries[0].dialogue, '留一枚海螺。');
  assert.deepEqual(legacy.photos.map(p => [p.kind, p.url, p.caption, p.framed]), [
    ['film', '/images/game/legacy-photo.png', '第一张旧底片', undefined],
  ]);
  const stored = ctx.db.load('old-edition').state;
  assert.equal(stored.profile.recent, undefined);
  assert.equal(stored.gold, undefined);
  const after = (await get('/lobby')).desk;
  assert.equal(after.returns, 2);
  assert.ok(after.stampsSeen.includes(2));
  assert.equal(after.shells, 70 + returned.reward);
});

test('轻装及重复携带特选相纸都逐站留影，返程照参与每张两枚的单次结算', async t => {
  const { ctx, get, post } = game(t);
  // One step at a time visits shop, landmark, supply, weather and encounter.
  // The inclusive base reward is now independently known to be 36.
  const random = t.mock.method(crypto, 'randomInt', (min, max) => max === undefined ? 0 : max - 1);
  syncBuiltinESMExports();
  t.after(() => { random.mock.restore(); syncBuiltinESMExports(); });
  const inputs = [], chat = provider.chat;
  provider.chat = (messages, options) => { inputs.push(messages.at(-1).content); return chat(messages, options); };
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  provider.image = async () => { await pending; throw Error('结束冲印'); };
  t.after(release);
  for (const special of [false, true]) {
    const packed = special ? ['film', 'film'] : [];
    for (const id of packed) await post('/buy', { id });
    const balance = (await get('/lobby')).desk.shells;
    const trip = await post('/depart', { characterName: '莲', packed });
    const advance = { sessionId: trip.sessionId, turn: 1, toEnd: true, operationId: randomUUID() };
    const returned = await post('/advance', advance);
    assert.deepEqual(returned.photos.map(p => p.kind), ['spot', 'stamp', 'spot', 'spot', 'spot', 'final']);
    assert.deepEqual(returned.photos.slice(0, -1).map(p => [p.turn, p.tile, p.slot]),
      returned.route.map((s, i) => [i + 1, s.position, s.slot]));
    assert.equal(returned.photos.at(-1).slot, '黄昏');
    assert.ok(returned.photos.every(p => p.specialFilm === special));
    assert.equal(returned.filmBonus, special ? 12 : 0);
    assert.equal(returned.reward, 36 + returned.foundShells + 3 * returned.newStamps.length + returned.filmBonus);
    await post('/advance', advance);
    assert.equal((await get('/lobby')).desk.shells, balance + returned.reward);
    const complete = await eventually(() => ctx.db.load(trip.sessionId).state, s => s.photos.every(p => p.prompt));
    assert.ok(complete.photos.every(p => p.prompt.includes('solo') && [...p.caption].length === 15));
  }
  assert.equal(inputs.length, 12);
  assert.ok(inputs.every(content => content.includes('<need_image>true</need_image>')));
});

test('JSON 模式遇到兼容错误只重发一次，单人标签与较长邮戳题字可用', async t => {
  const { ctx } = game(t), requests = [];
  provider.chat = async (messages, options) => {
    requests.push({ messages, format: options.response_format });
    if (requests.length === 1) throw Object.assign(Error('response_format not supported'), { status: 422 });
    return '手账页';
  };
  const messages = [{ role: 'user', content: '写一页' }];
  assert.equal(await ctx.llm.chat(messages, { responseFormat: 'json' }), '手账页');
  assert.deepEqual(requests.map(r => r.format), [{ type: 'json_object' }, undefined]);
  assert.deepEqual(requests[0].messages, requests[1].messages);
  for (const tags of ['1boy, solo, ferry', '1girl, solo, pier', 'solo, traveler']) {
    const parsed = parsePage(JSON.stringify(page(tags)), 'arrival', ['正常'], true);
    assert.equal(parsed.imagePromptTags, tags);
    assert.equal(parsed.stampCaption, [...page(tags).stampCaption].slice(0, 15).join(''));
  }
  for (const tags of ['1girl, couple', '1boy, solo, 海岛', '2girls, solo, pier', 'not solo, pier']) {
    assert.throws(() => parsePage(JSON.stringify(page(tags)), 'arrival', ['正常'], true));
  }
  assert.throws(() => parsePage(JSON.stringify({ ...page('solo, ferry'), stampCaption: '  ' }), 'arrival', ['正常'], true));
});

test('补给偏好落在可达的目的地，真实定时器到点自动通知', async t => {
  const { ctx, events, post } = game(t);
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1800000000000 });
  const weight = (pos, packed, seen = []) => legWeight(pos, packed, new Set(seen));
  for (const [item, preferred] of [['cocoa', [6,14]], ['wind', [10,18]], ['wood_die', [2,3]]]) {
    for (const position of preferred) assert.ok(weight(position, [item]) > weight(position, []));
  }
  assert.ok(weight(2, ['tickets']) > weight(2, ['tickets'], [2]));
  const trip = await post('/depart', { characterName: '晴', packed: [] });
  assert.ok(trip.route.every(stop => stop.legSteps >= 1 && stop.legSteps <= 6));
  const raw = ctx.db.load(trip.sessionId).state;
  assert.equal(raw.profile.cameraSubject, '1girl');
  const prompt = journalPrompt(raw, 'arrival', true, trip.sessionId);
  assert.match(prompt.messages[0].content, /<world_setting>/);
  assert.equal(prompt.messages.filter(m => m.role === 'user').length, 1);
  assert.match(prompt.messages.at(-1).content, /请遵循 <world_setting>/);
  const boundary = prompt.messages[prompt.lorebook.cacheBoundary.index].content;
  assert.ok(boundary.includes(raw.profile.persona));
  assert.equal(prompt.lorebook.cacheBoundary.offset, boundary.length);
  t.mock.timers.tick(89999);
  assert.equal(ctx.db.load(trip.sessionId).state.turn, 1);
  events.length = 0;
  t.mock.timers.tick(1);
  assert.equal(ctx.db.load(trip.sessionId).state.turn, 2);
  assert.ok(events.some(e => e.name === 'journal-update' && e.sessionId === trip.sessionId));
});

test('在手记写完前上传的景箱照片保留原取景，印上最终题字并只入册一次', async t => {
  const { ctx, post } = game(t);
  const chat = provider.chat;
  let release;
  const waitingForCaption = new Promise(resolve => { release = resolve; });
  provider.chat = async (...args) => { await waitingForCaption; return chat(...args); };
  const shot = await sharp({ create: { width: 768, height: 720, channels: 3, background: '#1469CE' } }).jpeg().toBuffer();
  const trip = await post('/depart', { characterName: '晴' });
  const { sessionId } = trip, id = trip.photos[0].id;
  const upload = { sessionId, id, image: 'data:image/jpeg;base64,' + shot.toString('base64'), portraitMounted: true };
  try {
    const results = await Promise.all([post('/postcard', upload), post('/postcard', upload)]);
    const staged = results[0].photos[0];
    assert.ok(staged.framed);
    assert.equal(results[1].photos[0].fallback, staged.fallback);
    const preview = await readFile(path.join(ctx.gameDataDir, sessionId, path.basename(staged.fallback)));
    const { width, height } = await sharp(preview).metadata();
    assert.deepEqual([width, height], [768, 960]);
    release();
    const photo = await eventually(() => ctx.db.load(sessionId).state.photos[0], p => p.status === 'postcard');
    assert.equal(photo.caption, [...page('').stampCaption].slice(0, 15).join(''));
    const dir = path.join(process.env.IMAGES_DIR, 'game');
    const paper = await readFile(path.join(dir, path.basename(photo.url)));
    const info = await sharp(paper).metadata();
    assert.deepEqual([info.format, info.width, info.height], ['png', 768, 960]);
    const center = await sharp(paper).extract({ left: 380, top: 360, width: 1, height: 1 }).raw().toBuffer();
    assert.ok(center[2] > center[0] + 100, '窗口内保留上传的蓝色画面');
    const footer = bytes => sharp(bytes).extract({ left: 56, top: 672, width: 656, height: 250 }).raw().toBuffer();
    assert.ok(!(await footer(preview)).equals(await footer(paper)), '最终题字替换暂存阶段的本地寄语');
    assert.equal(await ctx.journal.postcard(sessionId, id), photo.url);
    assert.deepEqual((await readdir(dir)).filter(f => f.includes(sessionId)), [path.basename(photo.url)]);
  } finally { release(); }
});

test('前台显影即时离线时，等手记写完再逐张上传的景箱照也能全部入册', async t => {
  const { ctx, get, post } = game(t);
  const prints = t.mock.method(ctx.journal, 'postcard');
  let failures = 0;
  provider.image = async () => { failures++; throw Error('显影即时离线'); };
  const shot = await sharp({ create: { width: 768, height: 720, channels: 3, background: '#d72939' } }).jpeg().toBuffer();
  const image = 'data:image/jpeg;base64,' + shot.toString('base64');
  const { sessionId } = await post('/depart', { characterName: '莲', captureScene: true });
  const returned = await post('/advance', { sessionId, turn: 1, toEnd: true, captureScene: true });
  await eventually(() => failures, count => count === returned.photos.length);
  const written = await get('/state', { sessionId, captureScene: '1' });
  assert.ok(written.entries.every(e => !e.writing) && !written.ending.writing);
  assert.equal(prints.mock.callCount(), 0, '在浏览器拿到最终表情前保留相纸');
  for (const { id } of written.photos) {
    const staged = await post('/postcard', { sessionId, id, image, portraitMounted: true });
    assert.ok(staged.photos.find(p => p.id === id).fallback);
  }
  const album = await eventually(() => ctx.db.load(sessionId).state.photos, photos => photos.every(p => p.status === 'postcard'));
  assert.equal(prints.mock.callCount(), album.length);
  for (const photo of album) {
    const file = path.join(process.env.IMAGES_DIR, 'game', path.basename(photo.url));
    const pixel = await sharp(file).extract({ left: 384, top: 364, width: 1, height: 1 }).raw().toBuffer();
    assert.ok(pixel[0] > pixel[1] + 100, '批量归来的每一张都来自浏览器取景');
  }
});

test('归来后继续显影，AI 与离线照片只收入完整拍立得，并保留 AI 工作流原文', async t => {
  const { ctx, get, post } = game(t);
  let release, firstPhoto = true;
  const hold = new Promise(resolve => { release = resolve; });
  const workflow = { prompt: { '1': { class_type: 'KSampler', inputs: { seed: 42 } } },
    workflow: { nodes: [{ id: 1, type: 'KSampler' }], links: [] }, generation: { scene: 'game' } };
  const png = attachPngWorkflow(await sharp({ create: { width: 32, height: 24, channels: 3, background: '#849fa4' } }).png().toBuffer(), workflow);
  let startedPrompt, requestedSize, savedUrl;
  provider.chat = async () => { throw Error('离线手记'); };
  provider.image = async (prompt, options) => {
    if (!firstPhoto) throw Error('冲印离线');
    firstPhoto = false;
    startedPrompt = prompt;
    requestedSize = [options.width, options.height];
    await hold;
    assert.ok(options.gameOutputActive(), '归来后仍可冲印');
    const encoded = png.toString('base64');
    const result = await saveGameOutput({ success: true, images: [encoded, encoded] }, options);
    savedUrl = result.url;
    return result;
  };
  try {
    await post('/buy', { id: 'film' });
    const trip = await post('/depart', { characterName: '莲', packed: ['film'] });
    const { sessionId } = trip;
    assert.equal(ctx.db.load(sessionId).state.profile.cameraSubject, '1boy');
    await eventually(() => startedPrompt, Boolean);
    assert.deepEqual(requestedSize, [768, 768]);
    assert.equal(startedPrompt.match(/\b1boy\b/g)?.length, 1);
    assert.match(startedPrompt, /\bsolo\b/);
    galleryCache.data = { images: [], total: 0 };
    const returned = await post('/advance', { sessionId, turn: 1, toEnd: true });
    assert.equal(returned.phase, 'returned');
    assert.equal(returned.photos.length, returned.totalStops + 1);
    // No browser screenshot and no /bind request. Only inspect the save while jobs finish.
    const offline = await eventually(() => ctx.db.load(sessionId).state,
      s => s.bookUrl && s.photos.filter(p => p.status === 'developing').length === 1);
    assert.equal(galleryCache.data, null);
    assert.ok(offline.photos.some(p => p.status === 'postcard'));
    const dir = path.join(process.env.IMAGES_DIR, 'game');
    const beforeAI = new Set(await readdir(dir));
    galleryCache.data = { images: [], total: 0 };
    release();
    const complete = await eventually(() => ctx.db.load(sessionId).state, s => s.photos.every(p => p.url));
    assert.equal(galleryCache.data, null);
    const ai = complete.photos.find(p => p.status === 'ready');
    assert.ok(ai);
    assert.equal(ai.url, savedUrl, '复用冲印服务落盘的同一文件地址');
    assert.deepEqual((await readdir(dir)).filter(name => !beforeAI.has(name)), [path.basename(savedUrl)]);
    const urls = [complete.bookUrl, ...complete.photos.map(p => p.url)];
    assert.equal(new Set(urls).size, urls.length);
    for (const url of urls) {
      assert.match(url, /^\/images\/game\/[\w-]+\.png$/);
      const bytes = await readFile(path.join(dir, path.basename(url)));
      const info = await sharp(bytes).metadata();
      assert.equal(info.format, 'png');
      assert.deepEqual([info.width, info.height], url === complete.bookUrl ? [1000,1280] : [768,960]);
      if (url === ai.url) assert.deepEqual(await readImageWorkflowTexts(bytes), await readImageWorkflowTexts(png));
    }
    const before = (await readdir(dir)).sort();
    await get('/state', { sessionId });
    for (const card of complete.photos.filter(p => p.status === 'postcard')) {
      assert.equal(await ctx.journal.postcard(sessionId, card.id), card.url);
    }
    assert.equal(ctx.journal.traveloguePage(sessionId, complete), complete.bookUrl);
    assert.deepEqual((await readdir(dir)).sort(), before);
    assert.equal((await get('/lobby')).desk.photoCount, complete.photos.length);
  } finally { release(); }
});
