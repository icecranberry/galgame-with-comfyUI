import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { zip } from 'fflate';
import { bad, inside, regularFile, removeManaged, MEDIA_DIR, GAME_CONTENT_LIMIT, GAME_FILE_LIMIT, GAME_ENTRY_LIMIT } from './gamePaths.js';
import { listPackages, readNeDB, readTabletopLevel } from './tabletopPackages.js';

export const mediaExtensions = new Set(['png', 'webp', 'jpg', 'jpeg', 'gif', 'avif', 'mp3', 'ogg', 'wav', 'flac', 'webm', 'mp4']);
// Content archives intentionally exclude account data, settings, chat and connections.
const collections = ['actors', 'items', 'scenes', 'journal', 'tables', 'macros', 'playlists', 'cards', 'folders', 'combats'];
const mediaRoot = path.join(MEDIA_DIR, 'trpg-simulator');
const mediaPrefix = id => '/game-media/trpg-simulator/' + id + '/assets/';
const mediaFile = name => mediaExtensions.has(path.extname(name).slice(1).toLowerCase());
const decode = bytes => new TextDecoder().decode(bytes);
const progressFile = 'data/linshe-progress.json';
const keeperKeys = new Set(['linshe.quests', 'linshe.beacons', 'linshe.npcHistory', 'linshe.keeperNotebook']);
const record = value => value && typeof value === 'object' && !Array.isArray(value);

// Apply the same allowlist in both directions. Do not restore module settings,
// player preferences, identity documents or the session's transport metadata.
function keeperProgress(world) {
  const local = world.userSettings?.local ?? {};
  const exploration = world.exploration ?? {};
  if (!record(local) || !record(exploration)) throw bad('守秘人进度格式错误');
  const preferences = {};
  for (const [key, value] of Object.entries(local)) {
    if (!keeperKeys.has(key) && !/^linshe\.sealedCase\.[\w-]+$/.test(key)) continue;
    if (!record(value)) throw bad('守秘人记录格式错误');
    preferences[key] = value;
  }
  for (const [key, route] of Object.entries(preferences['linshe.quests'] ?? {})) {
    if (key.startsWith('scene:') && (!Array.isArray(route?.stages) || !Array.isArray(route.history))) {
      throw bad('场景任务记录格式错误');
    }
  }
  const settings = {};
  if (Number.isFinite(world.settings?.['core.time'])) settings['core.time'] = world.settings['core.time'];
  if (typeof world.settings?.['core.paused'] === 'boolean') settings['core.paused'] = world.settings['core.paused'];
  const fog = {};
  for (const [key, memory] of Object.entries(exploration)) {
    if (!key.endsWith(':local')) continue;
    if (!Array.isArray(memory?.cells) || !(memory.step > 0 && memory.columns > 0)) throw bad('探索记录格式错误');
    fog[key] = memory;
  }
  return { settings, userSettings: { local: preferences }, exploration: fog };
}

function readProgress(files, manifest, data) {
  if (manifest.linsheContent !== 1 || manifest.linsheProgress === undefined) return { settings: {} };
  if (manifest.linsheProgress !== 1) throw bad('不支持此版本的守秘人备份');
  let progress;
  try {
    progress = JSON.parse(decode(files[progressFile]));
    data.messages = JSON.parse(decode(files['data/messages.json']));
  } catch { throw bad('守秘人备份缺失或损坏'); }
  if (!record(progress?.userSettings?.local)) throw bad('守秘人备份缺少本地记录');
  normalize(data.messages, 'messages');
  return keeperProgress(progress);
}

// NPC policies and turn receipts have private copies embedded in documents,
// even in worlds created before private user preferences were introduced.
function omitNpcMemory(documents, key) {
  const embedded = key === 'scenes' ? 'tokens' : 'combatants';
  for (const document of documents) {
    for (const child of document[embedded] ?? []) {
      const flags = child.flags?.linshe;
      if (!flags) continue;
      delete flags.npc;
      delete flags.npcStep;
    }
  }
}

async function readCollection(files, name) {
  for (const suffix of ['', '.db']) {
    const prefix = 'data/' + name + suffix + '/';
    if (!files[prefix + 'CURRENT']) continue;
    const keys = Object.keys(files).filter(key => key.startsWith(prefix)).map(key => key.slice(prefix.length));
    return readTabletopLevel(keys, key => files[prefix + key], name);
  }
  const json = files['data/' + name + '.json'];
  const db = files['data/' + name + '.db'];
  if (json) return JSON.parse(decode(json));
  return db ? readNeDB(decode(db)) : [];
}

function mapPaths(value, replace, depth = 0) {
  if (depth > 80) throw bad('世界数据嵌套过深');
  if (typeof value === 'string') return replace(value);
  if (Array.isArray(value)) return value.map(item => mapPaths(item, replace, depth + 1));
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapPaths(v, replace, depth + 1)]));
}

function normalize(documents, name) {
  if (!Array.isArray(documents)) throw bad(name + ' 集合格式错误');
  const ids = new Set();
  for (const entry of documents) {
    if (typeof entry?._id !== 'string' || !/^[\w-]{1,80}$/.test(entry._id) || ids.has(entry._id)) throw bad(name + ' 文档编号无效或重复');
    ids.add(entry._id);
    if (name === 'scenes') {
      if (typeof entry.grid === 'number') entry.grid = { size: entry.grid, type: entry.gridType ?? 1, distance: entry.gridDistance, units: entry.gridUnits };
      entry.grid ??= { size: 80, type: 1, distance: 1.5 };
      if (!entry.background && entry.img) entry.background = { src: entry.img };
      if (![entry.width, entry.height].every(value => Number.isFinite(value) && value > 0 && value <= 100000)) throw bad('场景宽高无效');
      for (const token of entry.tokens || []) if (!token.texture && token.img) token.texture = { src: token.img };
    }
    if (['items', 'actors'].includes(name) && !entry.system && entry.data) entry.system = entry.data;
    if (name === 'journal' && !entry.pages?.length && (entry.content || entry.img)) {
      entry.pages = [];
      if (entry.content) entry.pages.push({ _id: randomUUID(), type: 'text', name: entry.name, text: { content: entry.content, format: 1 } });
      if (entry.img) entry.pages.push({ _id: randomUUID(), type: 'image', name: entry.name, src: entry.img });
    }
  }
}

export async function importWorld(game, repo, files) {
  let manifest;
  try { manifest = JSON.parse(decode(files['world.json'])); }
  catch { throw bad('世界清单格式错误'); }
  const original = manifest?.id || manifest?.name;
  if (!/^[\w.-]{1,100}$/.test(original || '')) throw bad('世界编号无效');
  const system = manifest.system;
  if (system !== 'linshe' && !listPackages(game).some(pkg => pkg.kind === 'system' && pkg.id === system && !pkg.error)) {
    throw bad('请先安装此世界的规则系统 ' + String(system || '（未指定）'));
  }
  const title = String(manifest.title || original).slice(0, 80);
  const sessionId = randomUUID();
  const data = { users: [{ _id: 'local', name: '守秘人', role: 4, hotbar: {} }], messages: [] };
  let total = 0;
  for (const name of collections) {
    try {
      data[name] = await readCollection(files, name);
      normalize(data[name], name);
    } catch (error) {
      if (error.status) throw error;
      throw bad('无法读取世界文档集合 ' + name);
    }
    total += data[name].length;
  }
  if (!total) throw bad('世界包中未找到可导入的内容，请检查 data 目录');
  const progress = readProgress(files, manifest, data);
  const root = inside(mediaRoot, sessionId + '/assets');
  const prefix = 'worlds/' + original + '/';
  const paths = new Map();
  try {
    for (const [file, bytes] of Object.entries(files)) {
      if (!mediaFile(file) || /^(data|packs)\//i.test(file)) continue;
      const ext = path.extname(file).toLowerCase();
      const filename = randomUUID() + '-' + path.parse(file).name.replace(/[^\p{L}\p{N}_-]+/gu, '-').slice(0, 60) + ext;
      await fs.promises.mkdir(root, { recursive: true });
      await fs.promises.writeFile(inside(root, filename), bytes, { flag: 'wx' });
      paths.set(file, mediaPrefix(sessionId) + encodeURIComponent(filename));
    }
    const content = mapPaths({ ...progress, collections: data }, value => {
      let key = value.replace(/^\.?\//, '');
      if (key.startsWith(prefix)) key = key.slice(prefix.length);
      try { key = decodeURIComponent(key); } catch { return value; }
      return paths.get(key) || value;
    });
    const modules = manifest.linsheContent === 1 && Array.isArray(manifest.modules)
      ? manifest.modules.filter(id => ['echo-station', 'turn-bell', 'night-watch'].includes(id)) : [];
    repo.write(game.id, sessionId, title, {
      version: 'tabletop-v1', system, tabletop: { modules, ...content },
    }, 0);
  } catch (error) {
    if (fs.existsSync(root)) removeManaged(mediaRoot, sessionId);
    throw error;
  }
  return { id: sessionId, kind: 'world', title, documents: total, assets: paths.size };
}

export async function exportWorld(row, { progress = false } = {}) {
  const world = row.state.tabletop;
  if (!world || !collections.some(key => world.collections[key]?.length)) throw bad('此世界还没有可导出的内容');
  const id = row.sessionId;
  const files = Object.create(null);
  let total = 0;
  function add(name, value) {
    const bytes = Buffer.isBuffer(value) ? value : Buffer.from(JSON.stringify(value));
    if (bytes.length > GAME_FILE_LIMIT || (total += bytes.length) > GAME_CONTENT_LIMIT) throw bad('文件过大，无法生成可重新导入的内容包');
    files[name] = bytes;
  }
  add('world.json', { id, title: row.title, system: row.state.system, linsheContent: 1,
    linsheProgress: progress ? 1 : undefined, modules: world.modules });
  const root = inside(mediaRoot, id + '/assets');
  const paths = new Map();
  if (fs.existsSync(root)) {
    for (const entry of await fs.promises.readdir(root, { withFileTypes: true })) {
      if (!entry.isFile() || !mediaFile(entry.name)) continue;
      const name = 'assets/' + entry.name;
      add(name, await fs.promises.readFile(regularFile(root, entry.name)));
      paths.set(mediaPrefix(id) + encodeURIComponent(entry.name), 'worlds/' + id + '/' + name);
    }
  }
  const replace = value => paths.get(value) || value;
  for (const key of collections) {
    if (!world.collections[key]?.length) continue;
    const documents = mapPaths(world.collections[key], replace);
    if (!progress && (key === 'scenes' || key === 'combats')) omitNpcMemory(documents, key);
    add('data/' + key + '.json', documents);
  }
  if (progress) {
    add(progressFile, mapPaths(keeperProgress(world), replace));
    add('data/messages.json', mapPaths(world.collections.messages ?? [], replace));
  }
  if (Object.keys(files).length > GAME_ENTRY_LIMIT) throw bad('导出文件数过多');
  const bytes = await new Promise((resolve, reject) => zip(files, { level: 4 }, (error, data) => error ? reject(error) : resolve(data)));
  if (bytes.length > 50 * 1024 * 1024) throw bad('压缩结果超过 50 MiB');
  return Buffer.from(bytes);
}
