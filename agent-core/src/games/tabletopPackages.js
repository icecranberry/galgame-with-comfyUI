import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { DATA_DIR, inside, regularFile, removeManaged, bad } from './gamePaths.js';
import { unpackGameZip } from './gameImporter.js';

const userRoot = path.join(DATA_DIR, 'tabletop');
export const tabletopLimits = Object.freeze({ zipLimit:128*1024*1024, contentLimit:192*1024*1024 });
const isPackageId = id => typeof id === 'string' && /^[a-z0-9][a-z0-9._-]{0,99}$/i.test(id) && !id.endsWith('.');
const builtinRoot = game => path.join(game.install_path, 'web', 'tabletop');

export function packageFile(game, relative) {
  const [kind, id, ...tail] = relative.split('/');
  if (!['modules', 'systems'].includes(kind) || !isPackageId(id) || !tail.length || tail.some(key => !key || key.startsWith('.'))) throw bad('扩展路径无效');
  const base = `${kind}/${id}`;
  const root = fs.existsSync(inside(builtinRoot(game), `${base}/${kind.slice(0, -1)}.json`)) ? builtinRoot(game) : userRoot;
  const folder = inside(root, base);
  if (!fs.existsSync(inside(folder, tail.join('/')))) throw bad('扩展资源不存在', 404);
  if (fs.lstatSync(folder).isSymbolicLink()) throw bad('扩展文件夹无效');
  return regularFile(folder, tail.join('/'));
}

export function packageText(game, relative) {
  if (typeof relative !== 'string' || !/\.(json|hbs|html|txt)$/i.test(relative)) throw bad('无效的扩展资源路径');
  const file = packageFile(game, relative);
  if (fs.statSync(file).size > 4 * 1024 * 1024) throw bad('扩展资源过大');
  return fs.readFileSync(file, 'utf8');
}

const packCollections = {
  ActiveEffect: 'effects',
  Actor: 'actors', Item: 'items', Scene: 'scenes', JournalEntry: 'journal', RollTable: 'tables',
  Playlist: 'playlists', Macro: 'macros', Cards: 'cards', Adventure: 'adventures', Folder: 'folders',
};

async function readLevelPack(game, base, collection) {
  const source = path.dirname(packageFile(game, base + '/CURRENT'));
  const names = await fs.promises.readdir(source);
  return readTabletopLevel(names, name => fs.promises.readFile(packageFile(game, base + '/' + name)), collection);
}

export async function readTabletopLevel(names, read, collection) {
  const { ClassicLevel } = await import('classic-level');
  const scratch = await fs.promises.mkdtemp(path.join(tmpdir(), 'linshe-pack-'));
  const database = new ClassicLevel(scratch, { createIfMissing: false, valueEncoding: 'utf8' });
  try {
    for (const name of names) {
      if (!/^(CURRENT|MANIFEST-\d+|\d+\.(log|ldb|sst))$/.test(name)) continue;
      await fs.promises.writeFile(path.join(scratch, name), await read(name), { flag: 'wx' });
    }
    await database.open();
    const records = new Map();
    let total = 0;
    for await (const [key, json] of database.iterator()) {
      if ((total += Buffer.byteLength(json)) > 64 * 1024 * 1024) throw bad('资料库解压后超过 64 MiB');
      records.set(key, JSON.parse(json));
    }
    const documents = [];
    for (const [key, record] of records) {
      const [, types, ids] = key.split('!');
      if (!types || !ids) continue;
      if (types === collection) documents.push(record);
      if (!types.startsWith(collection + '.')) continue;
      const fields = types.split('.'), parts = ids.split('.');
      const field = fields.pop(), id = parts.pop();
      if (!/^[a-zA-Z]\w*$/.test(field)) continue;
      const owner = records.get('!' + fields.join('.') + '!' + parts.join('.'));
      if (!owner || !Object.hasOwn(owner, field)) continue;
      if (Array.isArray(owner[field])) {
        const index = owner[field].indexOf(id);
        if (index >= 0) owner[field][index] = record;
      } else if (owner[field] === id) owner[field] = record;
    }
    return documents;
  } finally {
    try { await database.close(); }
    finally { await fs.promises.rm(scratch, { recursive: true, force: true }); }
  }
}

export async function readTabletopPack(game, packagePath, name) {
  const pkg = listPackages(game).find(entry => entry.path === packagePath);
  const pack = pkg?.packs?.find(entry => entry.name === name);
  const type = pack?.type || pack?.entity;
  if (!pack || !Object.hasOwn(packCollections, type) || typeof pack.path !== 'string') throw bad('资料库未注册或类型不受支持');
  const relative = packagePath + '/' + pack.path.replace(/^\.\//, '').replace(/\/$/, '');
  let level = !/\.(json|db)$/i.test(relative);
  if (/\.db$/i.test(relative)) {
    try { level = Boolean(packageFile(game, relative + '/CURRENT')); }
    catch (error) { if (error.status !== 404) throw error; }
  }
  if (level) return readLevelPack(game, relative, packCollections[type]);
  let file;
  try { file = packageFile(game, relative); }
  catch (error) {
    // Some converted NeDB packs retain their original .db manifest path.
    // Prefer a real .db file, then try the sibling LevelDB folder.
    if (error.status !== 404 || !/\.db$/i.test(relative)) throw error;
    return readLevelPack(game, relative.slice(0, -3), packCollections[type]);
  }
  const text = await fs.promises.readFile(file, 'utf8');
  if (/\.json$/i.test(relative)) {
    const data = JSON.parse(text);
    if (!Array.isArray(data)) throw bad('资料库需要 JSON 文档数组');
    return data;
  }
  return readNeDB(text);
}

export function readNeDB(text) {
  const documents = new Map();
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const record = JSON.parse(line);
    if (record.$$deleted) documents.delete(record._id);
    else if (record._id) documents.set(record._id, record);
  }
  return [...documents.values()];
}

export function listPackages(game) {
  const packages = new Map();
  for (const root of [builtinRoot(game), userRoot]) {
    for (const kind of ['system', 'module']) {
      const directory = path.join(root, `${kind}s`);
      if (!fs.existsSync(directory)) continue;
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const id = entry.name, base = `${kind}s/${id}`;
        if (!entry.isDirectory() || !isPackageId(id) || packages.has(base) || !fs.existsSync(path.join(directory, id, `${kind}.json`))) continue;
        try {
          const manifest = JSON.parse(packageText(game, `${base}/${kind}.json`));
          if ((manifest.id || manifest.name) !== id) throw bad('清单 ID 与文件夹名称不一致');
          packages.set(base, { ...manifest, kind, path: base, id });
        } catch (error) {
          packages.set(base, { kind, path: base, id, error: error.status ? error.message : '清单格式错误' });
        }
      }
    }
  }
  return [...packages.values()];
}

export async function installTabletopPackage(game, buffer, installWorld, expectedPackage) {
  const files = await unpackGameZip(buffer, undefined, ['module.json', 'system.json', 'world.json'], tabletopLimits);
  if (Object.hasOwn(files, 'world.json')) {
    if (!installWorld) throw bad('当前入口不支持世界导入');
    return installWorld(files);
  }
  const kind = Object.hasOwn(files, 'module.json') ? 'module' : 'system';
  const bytes = files[`${kind}.json`];
  if (bytes.length > 256 * 1024) throw bad('扩展清单过大');
  let manifest;
  try { manifest = JSON.parse(new TextDecoder().decode(bytes)); }
  catch { throw bad('扩展清单格式错误'); }
  const id = manifest?.id || manifest?.name;
  if (!isPackageId(id) || id === 'linshe') throw bad('扩展 ID 无效');
  if (expectedPackage && (kind !== expectedPackage.kind || id !== expectedPackage.id || manifest.version !== expectedPackage.version)) {
    throw bad('下载包的规则、版本或扩展 ID 与发布清单不匹配', 400);
  }
  const base = `${kind}s/${id}`;
  const destination = inside(userRoot, base);
  if (fs.existsSync(inside(builtinRoot(game), `${base}/${kind}.json`)) || fs.existsSync(destination)) throw bad('此扩展已安装', 409);
  for (const field of ['scripts', 'esmodules', 'styles']) {
    const entries = manifest[field] ?? [];
    if (!Array.isArray(entries) || entries.some(entry => {
      const name = field === 'styles' && typeof entry === 'object' ? entry?.src : entry;
      return typeof name !== 'string' || /[:\\?#%]/.test(name) || name.split('/').includes('..') ||
        !Object.hasOwn(files, name.replace(/^\.?\//, ''));
    })) {
      throw bad(`清单中的 ${field} 缺少对应文件`);
    }
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  const stagingId = randomUUID(), staging = inside(userRoot, stagingId);
  fs.mkdirSync(staging);
  try {
    for (const [name, file] of Object.entries(files)) {
      const target = inside(staging, name);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, file, { flag: 'wx' });
    }
    fs.renameSync(staging, destination);
  } finally { removeManaged(userRoot, stagingId); }
  return { id, kind, title: manifest.title || id, version: manifest.version };
}
