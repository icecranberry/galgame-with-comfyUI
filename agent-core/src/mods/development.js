import { lstat, mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAX_MODS, MOD_LIMIT, digest, modError } from './schema.js';
import { codeFileLimits, codeParts, fileLimit, inspectCodeFiles, MAX_EXTENSIONS } from './codeSpec.js';
import { contentBytes, extensionBytes, parseImports } from './collection.js';
import { readModPackage } from './packages.js';
import { githubRepo } from './githubPackage.js';

// Discover release files only. Listing and exporting never import modules,
// grant permissions, or change the installed snapshot.
const root = fileURLToPath(new URL('../../../mods/local', import.meta.url));
const limit = MAX_MODS + MAX_EXTENSIONS;
const records = fileURLToPath(new URL('../../.mod-library', import.meta.url));
const publicationFile = row => join(records, 'published-' + digest([row.type, row.id, row.local.source]) + '.json');

// Author-side release history is never a download origin or an execution
// grant. Only a verified release matching the local bytes can establish it.
async function publication(row) {
  try {
    const data = JSON.parse(await read(publicationFile(row), 2048));
    const { repo, repoId, commit, version, sha256 } = data;
    if (githubRepo(repo) === repo && Number.isSafeInteger(repoId) && repoId > 0 &&
        /^[0-9a-f]{40}$/.test(commit) && /^[0-9a-f]{64}$/.test(sha256) && /^\d+\.\d+\.\d+$/.test(version)) {
      return { repo, repoId, commit, version, sha256 };
    }
  } catch { /* A local project need not have a publication record. */ }
}

export async function rememberPublication({ repo, repoId, commit }, packages) {
  const { entries } = await listLocalMods();
  const linked = [];
  for (const row of entries) {
    if (!packages.some(item => item.id === row.id && item.type === row.type && item.sha256 === row.sha256)) continue;
    await mkdir(records, { recursive: true, mode: 0o700 });
    if (!(await lstat(records)).isDirectory()) throw modError('本机发布记录目录不能是链接');
    const temp = join(records, '.' + randomUUID() + '.tmp');
    const record = { repo: githubRepo(repo), repoId, commit, version: row.version, sha256: row.sha256 };
    await writeFile(temp, JSON.stringify(record), { flag: 'wx', mode: 0o600 });
    try { await rename(temp, publicationFile(row)); }
    catch (error) { await unlink(temp).catch(() => {}); throw error; }
    linked.push(row.id);
  }
  return linked;
}

async function sources() {
  try {
    if (!(await lstat(root)).isDirectory()) throw modError('mods/local 必须是普通目录');
    return (await readdir(root, { withFileTypes: true })).filter(entry =>
      !entry.name.startsWith('.') && (entry.isDirectory() || (entry.isFile() && /\.(json|zip)$/i.test(entry.name))));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw modError('无法读取 mods/local，请检查目录和权限');
  }
}

async function read(file, max) {
  const info = await lstat(file);
  if (!info.isFile() || info.nlink !== 1 || info.size > max) throw modError('发布文件过大或不是独立的普通文件');
  return readFile(file);
}

async function inspect(entry) {
  const path = join(root, entry.name);
  if (entry.isFile()) {
    const group = await parseImports([await read(path, fileLimit)]);
    if (group.collection) throw modError('本地开发目录只接受单个 Mod，请用「导入 Mod」打开组合包');
    return group.code[0]?.pack ?? group.content[0];
  }
  if (!(await lstat(path)).isDirectory()) throw modError('请使用普通目录');
  const names = await readdir(path);
  if (names.includes('mod.json')) {
    if (names.includes('extension.json')) throw modError('内容包与代码扩展请分目录存放');
    return { manifest: await readModPackage(await read(join(path, 'mod.json'), MOD_LIMIT)) };
  }
  if (!names.includes('extension.json')) return null;
  const files = {};
  for (const [name, max] of Object.entries(codeFileLimits)) {
    if (names.includes(name)) files[name] = await read(join(path, name), max);
  }
  return inspectCodeFiles(files);
}

function describe(pack, source) {
  const { manifest: m } = pack;
  const sha256 = pack.sha256 ?? digest(m);
  return {
    id: m.id, name: m.name, version: m.version, author: m.author, description: m.description,
    dependencies: m.dependencies, sha256, local: { source, sha256 }, enabled: false,
    ...pack.files ? { type: 'code', ...codeParts(pack) } : {
      type: 'content', patches: m.patches?.length ?? 0,
      counts: Object.fromEntries(Object.entries(m.contributes ?? {}).map(([k, v]) => [k, v.length])),
    },
  };
}

export async function listLocalMods(visit) {
  const entries = [], issues = [], seen = new Set();
  let candidates;
  try { candidates = await sources(); }
  catch (err) { return { entries, issues: [err.message] }; }
  if (candidates.length > limit) issues.push('mods/local 最多读取 ' + limit + ' 项');
  for (const entry of candidates.slice(0, limit)) {
    try {
      const pack = await inspect(entry);
      if (!pack) continue;
      const row = describe(pack, entry.name);
      const key = row.type + ':' + row.id;
      if (seen.has(key)) throw modError('重复的 Mod ID ' + row.id + '，请只保留一份');
      seen.add(key);
      row.published = await publication(row);
      entries.push(row);
      visit?.(row, pack);
    } catch (err) {
      issues.push(entry.name + ' · ' + (err.status === 400 ? err.message : '请检查发布文件与清单格式'));
    }
  }
  return { entries, issues };
}

// Called only by a local management POST. No data from the browser, a ZIP
// import or a matching ID alone can select a development directory to reload.
export async function refreshLocalMods(manager, host) {
  const state = manager.view();
  if (state.safeMode || state.startupError || !host) return { development: await listLocalMods() };
  const codeState = host.view();
  const content = [], code = [];
  const development = await listLocalMods((row, pack) => {
    const { source } = row.local;
    const installed = row.type === 'code' ? codeState.entries : state.mods;
    const current = installed.find(item => item.id === row.id && item.localSource === source);
    if (!current || current.sha256 === row.sha256) return;
    if (row.type === 'code') code.push({ pack, source, enabled: current.enabled });
    else content.push({ manifest: pack.manifest, source, enabled: current.enabled });
  });
  if (!content.length && !code.length) return { development };
  try {
    const options = { revision: state.revision, codeRevision: codeState.revision, updateOnly: true, reloadLocal: true };
    const changes = manager.planContent(content, options);
    await host.planImport(code, options).commit(changes);
    return { development, changed: true };
  } catch (err) {
    development.issues.push('本地刷新失败 · ' + (err.status ? err.message : '请检查本机日志后重试'));
    return { development };
  }
}

export async function readLocalMod(local) {
  // Resolve only a direct child returned by the host. Never join a request path.
  const entry = (await sources()).find(item => item.name === local?.source);
  const pack = entry && await inspect(entry).catch(() => null);
  if (!pack || (pack.sha256 ?? digest(pack.manifest)) !== local.sha256) {
    throw modError('本地 Mod 已变化，请刷新「已安装」后重试', 409);
  }
  return pack;
}

export async function localZip(local) {
  const pack = await readLocalMod(local);
  return pack.files ? extensionBytes(pack) : contentBytes(pack.manifest);
}
