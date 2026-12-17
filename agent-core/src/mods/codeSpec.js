/** A code pack is a full-trust program, never a content ZIP or QuickJS tool.
 * Inspection and distribution do not import either entry module. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { ZipReader, Uint8ArrayReader } from '@zip.js/zip.js';
import { zipSync } from 'fflate';
import Ajv from 'ajv';
import semver from 'semver';
import { modError, modSchema } from './schema.js';
import { loadOrder } from './resolver.js';

const { id, name, author, description, version, apiVersion, dependencies, loadAfter, conflicts } = modSchema.properties;
const preferenceKeys = { type: 'array', minItems: 1, maxItems: 24, uniqueItems: true,
  items: { type: 'string', pattern: '^[a-z][a-zA-Z0-9_.:-]{0,79}$' } };
export const extensionSchema = {
  type: 'object', additionalProperties: false,
  required: ['id', 'name', 'version', 'apiVersion', 'type', 'description'],
  properties: { id, name, author, description, version, apiVersion, type: { const: 'extension' },
    dependencies, loadAfter, conflicts,
    backupKeys: preferenceKeys, backupMaps: preferenceKeys },
};
const ajv = new Ajv({ ownProperties: true });
const check = ajv.compile(extensionSchema);
const limits = new Map([['extension.json', 8192], ['server.mjs', 1024 * 1024],
  ['client.mjs', 1024 * 1024], ['style.css', 256 * 1024], ['LICENSE', 16 * 1024]]);
export const codeFileLimits = Object.freeze(Object.fromEntries(limits));
export const fileLimit = 2500000;
export const MAX_EXTENSIONS = 64;
export const codeWarning = '代码扩展拥有与应用相同的本机权限，可读写存档、凭据和文件。请先审查全部代码和来源。摘要只核对内容。';

// Derived from the verified files, independent of the author's description.
export function codeParts(pack) {
  return { server: !!pack.server, client: !!pack.client, css: !!pack.css };
}

export function inspectCodeFiles(files) {
  const text = {};
  const hash = createHash('sha256');
  for (const [key, limit] of limits) {
    const bytes = files[key];
    if (bytes == null) continue;
    if (!bytes.length || bytes.length > limit) throw modError(key + ' 为空或过大');
    hash.update(key + ':' + bytes.length + ':').update(bytes);
    text[key] = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }
  if (!text['extension.json'] || (!text['server.mjs'] && !text['client.mjs'])) {
    throw modError('需要 extension.json 及至少一个入口 server.mjs 或 client.mjs');
  }
  if (text['style.css'] && !text['client.mjs']) throw modError('样式必须配合 client.mjs 使用');
  const manifest = JSON.parse(text['extension.json']);
  validateExtensionHeader(manifest);
  return { manifest, sha256: hash.digest('hex'), files, server: text['server.mjs'], client: text['client.mjs'], css: text['style.css'] };
}

export function validateExtensionHeader(manifest) {
  if (!check(manifest)) throw modError('扩展清单 ' + ajv.errorsText(check.errors));
  if (manifest.backupMaps?.some(key => !manifest.backupKeys?.includes(key))) {
    throw modError('可分项合并的记录必须同时声明在 backupKeys 中');
  }
  if (manifest.backupKeys?.some(key => /^(?:prototype|constructor)$|secret|password|credential|token|api[-_]?key/i.test(key))) {
    throw modError('备份键不能包含凭据或保留键名');
  }
  if (!semver.valid(manifest.version)) throw modError('请使用 x.y.z 版本号');
  const deps = Object.entries(manifest.dependencies ?? {});
  if (deps.some(([key, range]) => !semver.validRange(range) || manifest.conflicts?.includes(key))
    || [...Object.keys(manifest.dependencies ?? {}), ...manifest.loadAfter ?? [], ...manifest.conflicts ?? []].includes(manifest.id)) {
    throw modError(manifest.id + ' 的依赖无效');
  }
  return manifest;
}

export async function readCodeZip(data) {
  if (!data.length || data.length > fileLimit) throw modError('代码扩展压缩包过大或为空');
  const files = Object.create(null);
  const reader = new ZipReader(new Uint8ArrayReader(data), { useWebWorkers: false });
  try {
    for await (const entry of reader.getEntriesGenerator()) {
      const key = entry.filename, max = limits.get(key);
      if (!max || Object.hasOwn(files, key) || entry.directory || entry.encrypted || entry.uncompressedSize > max
          || ((entry.externalFileAttributes >>> 16) & 0xf000) === 0xa000) throw modError('扩展中有不支持的文件或重复名称');
      const chunks = [];
      let length = 0;
      await entry.getData(new WritableStream({ write(bytes) {
        length += bytes.length;
        if (length > max) throw modError('扩展文件超出大小限制');
        chunks.push(bytes);
      } }), { checkSignature: true, useWebWorkers: false });
      if (length !== entry.uncompressedSize) throw modError('扩展文件长度不符');
      files[key] = Buffer.concat(chunks);
    }
  } finally { await reader.close(); }
  return inspectCodeFiles(files);
}

export async function inspectCode(source) {
  const stat = fs.lstatSync(source);
  if (stat.isFile() && stat.size <= fileLimit) return readCodeZip(fs.readFileSync(source));
  if (!stat.isDirectory()) throw modError('请选择代码扩展目录或 ZIP');
  const dir = fs.realpathSync(source);
  const files = Object.create(null);
  for (const key of fs.readdirSync(dir)) {
    const limit = limits.get(key);
    if (!limit) throw modError('发布目录只能包含清单、入口模块和样式，发现额外文件 ' + key);
    const file = path.join(dir, key);
    const info = fs.lstatSync(file);
    if (!info.isFile() || info.size > limit || fs.realpathSync(file) !== file) throw modError('无效的扩展文件 ' + key);
    files[key] = fs.readFileSync(file);
  }
  return inspectCodeFiles(files);
}

export async function packCode(dir, target) {
  if (!target.endsWith('.zip')) throw modError('请指定新的 ZIP 路径');
  const pack = await inspectCode(dir);
  const bytes = zipSync({ ...pack.files }, { mtime: new Date(2020, 0, 1) });
  if ((await readCodeZip(bytes)).sha256 !== pack.sha256) throw modError('发布文件校验未通过');
  fs.writeFileSync(target, bytes, { flag: 'wx' });
  return pack;
}

export async function approvedCode(ticket) {
  if (typeof ticket !== 'string' || !/^[0-9a-f]{64}@.+$/.test(ticket)) throw modError('需要 64 位代码摘要@本机路径');
  const pack = await inspectCode(ticket.slice(65));
  if (ticket.slice(0, 64) !== pack.sha256) throw modError(pack.manifest.id + ' 的代码已变动，请重新审查');
  return pack;
}

export async function saveCodeProfile(target, approvals) {
  if (!approvals.length || approvals.length > MAX_EXTENSIONS) throw modError(`请登记 1–${MAX_EXTENSIONS} 个代码扩展`);
  const entries = [], ids = new Set();
  for (const ticket of approvals) {
    const { manifest, sha256 } = await approvedCode(ticket);
    if (ids.has(manifest.id)) throw modError('重复的扩展 ' + manifest.id);
    ids.add(manifest.id);
    entries.push(sha256 + '@' + fs.realpathSync(ticket.slice(65)));
  }
  const bytes = JSON.stringify({ format: 'linshe-local-code/1', entries }, null, 2) + '\n';
  if (Buffer.byteLength(bytes) > 65536) throw modError('路径列表过长');
  fs.writeFileSync(target, bytes, { flag: 'wx', mode: 0o600 });
  return createHash('sha256').update(bytes).digest('hex') + '@' + path.resolve(target);
}

// This profile has no executable body, absolute paths or credentials. A local
// operator still has to put each reviewed ZIP beside it and pin the profile
// hash in the launch command. Never look up profiles automatically on disk.
const portableTicket = /^[a-f0-9]{64}@[a-z][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+\.zip$/;
const reservedName = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])\./i;
function isPortable(ticket) {
  return typeof ticket === 'string' && ticket.length <= 133 && portableTicket.test(ticket)
    && !reservedName.test(ticket.slice(65));
}

export function planCodeProfile(packs) {
  if (!Array.isArray(packs) || !packs.length || packs.length > MAX_EXTENSIONS) throw modError(`请选择 1–${MAX_EXTENSIONS} 个代码扩展`);
  const ids = new Set();
  const entries = packs.map(pack => {
    const { id } = validateExtensionHeader(pack?.manifest);
    const ticket = pack.sha256 + '@' + id + '.zip';
    if (ids.has(id)) throw modError('请只保留一个版本的 ' + id);
    if (!isPortable(ticket)) throw modError('请检查扩展标识和摘要 ' + id);
    ids.add(id);
    return ticket;
  });
  const { order, blocked } = loadOrder(packs.map(({ manifest }) => ({ enabled: true, manifest })));
  const profile = { format: 'linshe-portable-code/1', entries };
  const sha256 = createHash('sha256').update(JSON.stringify(profile, null, 2)).digest('hex');
  return { order, blocked: [...blocked].map(([id, reason]) => ({ id, reason })), profile, sha256 };
}

export function readProfile(ticket) {
  if (typeof ticket !== 'string' || !/^[0-9a-f]{64}@.+$/.test(ticket)) throw modError('需要本机清单摘要@路径');
  const file = ticket.slice(65);
  const meta = fs.lstatSync(file);
  if (!meta.isFile() || meta.size > 65536) throw modError('代码清单文件无效');
  const bytes = fs.readFileSync(file);
  if (createHash('sha256').update(bytes).digest('hex') !== ticket.slice(0, 64)) throw modError('本机代码清单已变动');
  const data = JSON.parse(bytes.toString('utf8'));
  if (data?.format === 'linshe-portable-code/1') {
    if (!Array.isArray(data.entries) || !data.entries.length || data.entries.length > MAX_EXTENSIONS || !data.entries.every(isPortable)) {
      throw modError('代码清单应只引用同目录的扩展 ZIP');
    }
    const dir = path.dirname(fs.realpathSync(file));
    return data.entries.map(entry => entry.slice(0, 65) + path.join(dir, entry.slice(65)));
  }
  if (data.format !== 'linshe-local-code/1' || !Array.isArray(data.entries) || data.entries.length > MAX_EXTENSIONS ||
      data.entries.some(line => typeof line !== 'string' || !path.isAbsolute(line.slice(65)))) throw modError('本机代码清单无效');
  return data.entries;
}
