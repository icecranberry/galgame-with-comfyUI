import { ZipReader, Uint8ArrayReader } from '@zip.js/zip.js';
import { zipSync } from 'fflate';
import { digest, MAX_MODS, modError, validateMod } from './schema.js';
import { readModPackage } from './packages.js';
import { loadOrder } from './resolver.js';
import { fileLimit, readCodeZip, MAX_EXTENSIONS as maxCode } from './codeSpec.js';

export const COLLECTION_LIMIT = 12 * 1024 * 1024;
const indexLimit = 6 * 1024 * 1024;
const stamp = { mtime: new Date(2020, 0, 1) };
const utf8 = new TextDecoder('utf-8', { fatal: true });
const bad = reason => { throw modError(reason); };
const json = bytes => JSON.parse(utf8.decode(bytes));
const size = data => Buffer.byteLength(JSON.stringify(data));

export function extensionBytes(pack) {
  return Buffer.from(zipSync({ ...pack.files }, stamp));
}

export function contentBytes(manifest) {
  validateMod(manifest);
  return Buffer.from(zipSync({ 'mod.json': Buffer.from(JSON.stringify(manifest)) }, stamp));
}

export function settingsFor(pack, data) {
  const keys = pack.manifest.backupKeys ?? [];
  if (!data || typeof data !== 'object' || Array.isArray(data)
    || Object.keys(data).some(key => !keys.includes(key)) || size(data) > 128 * 1024) {
    bad('偏好只能包含扩展声明的备份键且不超过 128 KiB');
  }
  for (const key of pack.manifest.backupMaps ?? []) {
    if (!Object.hasOwn(data, key)) continue;
    const map = data[key];
    if (!map || typeof map !== 'object' || Array.isArray(map)
      || Object.keys(map).some(id => !id || ['__proto__', 'constructor', 'prototype'].includes(id))) {
      bad(pack.manifest.id + ' 的 ' + key + ' 需要以记录标识为键的对象');
    }
  }
  return data;
}

// Offline migration only. Bind every entry to the reviewed program bytes.
// Never copy unrelated code, old settings, enable flags or local approvals.
export function personalCollection(group, document) {
  if (group.personal || document?.format !== 'linshe-preferences/1' ||
      !Array.isArray(document.entries) || !document.entries.length ||
      Object.keys(document).some(key => !['format', 'entries'].includes(key))) {
    bad('需要普通分享包和 linshe-preferences/1 迁移清单');
  }
  const keep = new Map();
  for (const entry of document.entries) {
    const row = group.code.find(item => item.pack.manifest.id === entry?.id);
    if (!row || keep.has(entry.id) || row.pack.sha256 !== entry.sha256 ||
        Object.keys(entry).some(key => !['id', 'sha256', 'settings'].includes(key))) {
      bad('扩展不在组合中、重复或版本摘要不符，请重新核对迁移清单');
    }
    const settings = entry.settings === undefined ? undefined : settingsFor(row.pack, entry.settings);
    if (settings && !Object.keys(settings).length) bad('迁移清单中有空的偏好项');
    keep.set(entry.id, settings);
  }
  const code = group.code.filter(({ pack }) => keep.has(pack.manifest.id))
    .map(({ pack }) => ({ pack, enabled: false, settings: keep.get(pack.manifest.id) }));
  // An explicitly pinned prerequisite may have no preferences of its own.
  // Don't let unrelated programs hitch a ride on a private migration.
  const required = new Set(code.filter(row => row.settings).map(row => row.pack.manifest.id));
  for (const selected of required) {
    const row = code.find(item => item.pack.manifest.id === selected);
    if (!row) bad('迁移清单缺少前置的 ID 和摘要：' + selected);
    for (const id of Object.keys(row.pack.manifest.dependencies ?? {})) required.add(id);
  }
  if (required.size !== code.length) bad('只允许有偏好的扩展及其必需的前置');
  const plan = loadOrder(code.map(({ pack }) => ({ manifest: pack.manifest, enabled: true })));
  if (plan.blocked.size) bad('迁移清单的依赖版本不匹配：' + plan.blocked.values().next().value);
  return { content: [], personal: true, code };
}

function check(entries, cap) {
  if (!Array.isArray(entries) || entries.length > cap) bad('组合包内的条目数不正确');
  const ids = new Set();
  for (const item of entries) {
    if (!item || typeof item.id !== 'string' || ids.has(item.id) || typeof item.enabled !== 'boolean') {
      bad('组合中有重复标识或开关无效');
    }
    ids.add(item.id);
  }
}

// The manifest embeds data-only content. Executables remain separate, readable
// extension ZIPs. It never carries trust, absolute paths, sessions or raw SQLite.
export function collectionBytes({ content, code, personal = false }) {
  const files = Object.create(null);
  const index = {
    format: 'linshe-collection/1', personal,
    content: content.map(({ manifest, enabled, pins, worldId, worldName, muted }) => ({
      id: validateMod(manifest).id, manifest, sha256: digest(manifest), enabled, pins,
      ...personal ? { worldId, worldName, muted } : {},
    })),
    code: code.map(({ pack, enabled, settings }, i) => {
      files['extensions/' + i + '.zip'] = extensionBytes(pack);
      return { id: pack.manifest.id, sha256: pack.sha256, enabled,
        ...(personal && settings ? { settings: settingsFor(pack, settings) } : {}) };
    }),
  };
  check(index.content, MAX_MODS);
  check(index.code, maxCode);
  if (!code.length && !content.length) bad('请至少选择一个 Mod');
  if (expandedSize({ content, code }) > 32 * 1024 * 1024) bad('解压后的内容过多，请分批导出');
  files['collection.json'] = Buffer.from(JSON.stringify(index));
  if (files['collection.json'].length > indexLimit) bad('清单或偏好过大，请分批导出');
  if (Object.values(files).reduce((n, file) => n + file.length, 0) > COLLECTION_LIMIT) bad('组合过大，请分批导出');
  const zip = zipSync(files, stamp);
  if (zip.length > COLLECTION_LIMIT) bad('ZIP 超过 12 MiB，请分批导出');
  return Buffer.from(zip);
}

export async function extract(entry, limit) {
  if (entry.directory || entry.encrypted || entry.uncompressedSize > limit
    || ((entry.externalFileAttributes >>> 16) & 0xf000) === 0xa000) bad('组合包包含过大的文件、链接或加密内容');
  let length = 0;
  const chunks = [];
  await entry.getData(new WritableStream({ write(chunk) {
    length += chunk.byteLength;
    if (length > limit) bad('解压后文件过大');
    chunks.push(Buffer.from(chunk));
  } }), { checkSignature: true, useWebWorkers: false });
  if (length !== entry.uncompressedSize) bad('ZIP 文件长度不符');
  return Buffer.concat(chunks);
}

async function readArchive(input) {
  const reader = new ZipReader(new Uint8ArrayReader(input), { useWebWorkers: false });
  try {
    const files = new Map();
    let total = 0;
    for await (const entry of reader.getEntriesGenerator()) {
      if (files.size >= maxCode + 1 || files.has(entry.filename)) bad('ZIP 中有重复文件或文件过多');
      total += entry.uncompressedSize;
      if (total > COLLECTION_LIMIT) bad('解压总量超过 12 MiB');
      files.set(entry.filename, entry);
    }
    if (!files.has('collection.json')) {
      if (files.has('extension.json')) return { content: [], code: [{ pack: await readCodeZip(input), enabled: true }] };
      return single(input);
    }
    const index = json(await extract(files.get('collection.json'), indexLimit));
    if (index?.format !== 'linshe-collection/1' || typeof index.personal !== 'boolean') bad('无法识别的组合版本');
    check(index.content, MAX_MODS);
    check(index.code, maxCode);
    if (files.size !== index.code.length + 1) bad('组合包文件数量不符');
    const personal = index.personal;
    const content = index.content.map(item => {
      const { manifest, enabled, pins, worldId, worldName, muted } = item;
      if (validateMod(manifest).id !== item.id || digest(manifest) !== item.sha256) bad('内容包摘要不符');
      if (personal && worldId != null && (typeof worldName !== 'string' || worldName.length > 512)) bad('世界观记录不完整');
      return { manifest, enabled, pins, ...personal ? { worldId, worldName, muted } : {} };
    });
    const code = [];
    for (const [i, item] of index.code.entries()) {
      const entry = files.get('extensions/' + i + '.zip');
      if (!entry) bad('组合包缺少代码文件');
      const pack = await readCodeZip(await extract(entry, fileLimit));
      if (item.id !== pack.manifest.id || item.sha256 !== pack.sha256) bad('扩展标识或摘要不符');
      code.push({ pack, enabled: item.enabled,
        ...personal && item.settings ? { settings: settingsFor(pack, item.settings) } : {} });
    }
    return { content, code, personal, collection: true };
  } finally { await reader.close(); }
}

async function single(input) {
  return { content: [{ manifest: await readModPackage(input), enabled: true }], code: [] };
}

function expandedSize(group) {
  return size(group.content) + group.code.reduce((total, { pack }) =>
    total + Object.values(pack.files).reduce((sum, bytes) => sum + bytes.length, 0), 0);
}

export async function parseImports(inputs) {
  if (!Array.isArray(inputs) || !inputs.length || inputs.length > MAX_MODS + maxCode) bad('请选择文件');
  const group = { content: [], code: [], personal: false };
  let length = 0, expanded = 0;
  for (const input of inputs) {
    length += input.length;
    if (!input.length || length > COLLECTION_LIMIT) bad('每次最多导入 12 MiB');
    let part;
    try { part = await (input[0] === 0x50 && input[1] === 0x4b ? readArchive(input) : single(input)); }
    catch (err) {
      if (err.status === 400) throw err;
      bad('无法读取组合。请检查 ZIP、UTF-8 编码和文件格式');
    }
    if (part.personal && inputs.length !== 1) bad('个人备份请单独导入');
    if (part.personal) group.personal = true;
    if (part.collection && inputs.length === 1) group.collection = true;
    group.content.push(...part.content);
    group.code.push(...part.code);
    expanded += expandedSize(part);
    if (expanded > 32 * 1024 * 1024) bad('解压后的内容过多，请分批导入');
  }
  check(group.content.map(row => ({ id: row.manifest.id, enabled: row.enabled })), MAX_MODS);
  check(group.code.map(row => ({ id: row.pack.manifest.id, enabled: row.enabled })), maxCode);
  if (!group.content.length && !group.code.length) bad('组合包为空');
  return group;
}

export function inputsFromBase64(files) {
  if (!Array.isArray(files) || files.length > MAX_MODS + maxCode) bad('请选择 Mod 文件');
  return files.map(value => {
    if (typeof value !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) bad('文件编码不正确');
    return Buffer.from(value, 'base64');
  });
}
