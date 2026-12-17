/** Public workshop distribution. Neither building a listing nor validating it
 * loads a program. Only canonical share packages can cross this boundary. */
import { createHash } from 'node:crypto';
import { ZipReader, Uint8ArrayReader } from '@zip.js/zip.js';
import { zipSync } from 'fflate';
import semver from 'semver';
import { validModId } from '../shared/modHooks.js';
import { digest, MAX_MODS, modError } from './schema.js';
import { codeFileLimits, inspectCodeFiles, MAX_EXTENSIONS } from './codeSpec.js';
import { COLLECTION_LIMIT, collectionBytes, contentBytes, extensionBytes, extract, parseImports } from './collection.js';

export const TOPIC = 'linshe-mod';
export const INDEX = 'linshe-mod.json';
export const ARCHIVE = 'mod.zip';
export const INDEX_LIMIT = 64 * 1024;
export const REPO_ZIP_LIMIT = COLLECTION_LIMIT + 128 * 1024;
const format = 'linshe-mod/1';
const isHash = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const clean = (value, max) => typeof value === 'string' && value.length <= max && !/[\0-\x08\x0b\x0c\x0e-\x1f]/.test(value);
const text = new TextDecoder('utf-8', { fatal: true });

export function githubRepo(input) {
  const name = typeof input === 'string' ? input.trim().replace(/\/$/, '').replace(/\.git$/i, '') : '';
  const match = /^(?:https:\/\/github\.com\/)?([a-z0-9][a-z0-9-]{0,38})\/([a-z0-9_.-]{1,100})$/i.exec(name);
  if (!match || /^\.+$/.test(match[2])) throw modError('请输入 owner/repo 或 GitHub 仓库主页链接');
  return match[1] + '/' + match[2];
}

export function readJSON(bytes) {
  try { return JSON.parse(text.decode(bytes)); }
  catch { throw modError('请使用有效的 UTF-8 JSON 清单'); }
}

// Single-package repositories may also contain project sources, workflows
// and documentation. Do not enumerate, build, execute or install those files.
export async function nativePackage(name, header, has, load) {
  if (name === 'mod.json') return contentBytes(readJSON(header));
  const files = { 'extension.json': header };
  const wanted = Object.keys(codeFileLimits).filter(file => file !== name && has(file));
  await Promise.all(wanted.map(async file => { files[file] = await load(file); }));
  try { return extensionBytes(inspectCodeFiles(files)); }
  catch (error) { throw error.status ? error : modError('请检查扩展清单和文件的 UTF-8 编码'); }
}

function entry(type, manifest, hash) {
  const { id, version } = manifest;
  return { type, id, version, sha256: hash };
}
function entries(group) {
  return [
    ...group.content.map(({ manifest }) => entry('content', manifest, digest(manifest))),
    ...group.code.map(({ pack }) => entry('code', pack.manifest, pack.sha256)),
  ];
}

export function validateListing(input) {
  if (input?.format !== format || !isHash(input.sha256) || !clean(input.name, 80) || !input.name.trim() ||
      !clean(input.description, 400) || typeof input.nsfw !== 'boolean' || !Array.isArray(input.packages) ||
      !input.packages.length || input.packages.length > MAX_MODS + MAX_EXTENSIONS) {
    throw modError('发布清单无效，请重新生成 ' + INDEX);
  }
  const seen = new Set();
  const packages = input.packages.map(row => {
    if (!['content', 'code'].includes(row?.type) || !validModId(row.id) ||
        !clean(row.version, 32) || !semver.valid(row.version) || !isHash(row.sha256)) {
      throw modError('发布清单中的包类型、标识、版本或摘要不正确');
    }
    const key = row.type + ':' + row.id;
    if (seen.has(key)) throw modError('发布清单中有重复的包');
    seen.add(key);
    return entry(row.type, row, row.sha256);
  });
  if (packages.filter(p => p.type === 'content').length > MAX_MODS ||
      packages.filter(p => p.type === 'code').length > MAX_EXTENSIONS) throw modError('发布包数量过多');
  const { name, description, nsfw, sha256 } = input;
  return { format, name, description, nsfw, sha256, packages };
}

function shareOnly(group) {
  if (group.personal) throw modError('私人备份不能发布到 GitHub。请重新导出分享包。');
  for (const { pins, manifest } of group.content) {
    if (pins !== undefined && (!Array.isArray(pins) || pins.length > 256 ||
        pins.some(i => !Number.isSafeInteger(i) || !manifest.patches?.[i]))) throw modError('发布包中有无效的字段选择');
  }
}

export async function prepareRelease(inputs, options = {}) {
  if ((options.name != null && !clean(options.name, 80)) ||
      (options.description != null && !clean(options.description, 400)) ||
      (options.nsfw !== undefined && typeof options.nsfw !== 'boolean')) {
    throw modError('请检查发布信息，名称限 80 字，简介限 400 字');
  }
  const group = await parseImports(inputs);
  shareOnly(group);
  const packages = entries(group);
  const first = group.content[0]?.manifest ?? group.code[0].pack.manifest;
  const multiple = packages.length > 1;
  const name = options.name?.trim() || (multiple ? first.name + ' 等 ' + packages.length + ' 个 Mod' : first.name);
  const description = options.description?.trim() || (multiple ? '' : first.description ?? '');
  // Rebuild rather than forwarding a caller's ZIP, comments, or extra metadata.
  const bytes = multiple || group.collection ? collectionBytes(group) :
    group.content.length ? contentBytes(first) : extensionBytes(group.code[0].pack);
  const listing = validateListing({ format, name, description, nsfw: options.nsfw === true, sha256: sha256(bytes), packages });
  const index = Buffer.from(JSON.stringify(listing, null, 2) + '\n');
  if (index.length > INDEX_LIMIT) throw modError('发布清单过大，请分批发布');
  return { listing, files: { [INDEX]: index, [ARCHIVE]: bytes } };
}

export function releaseZip(release) {
  return Buffer.from(zipSync(release.files, { mtime: new Date(2020, 0, 1), level: 0 }));
}

export async function verifyRelease(index, bytes) {
  const listing = validateListing(readJSON(index));
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) throw modError('mod.zip 应为 ZIP 格式的分享包');
  if (sha256(bytes) !== listing.sha256) throw modError('mod.zip 与发布清单的 SHA-256 不符，请检查同一提交中的两个文件');
  const group = await parseImports([bytes]);
  shareOnly(group);
  if (digest(entries(group)) !== digest(listing.packages)) throw modError('实际包的 ID、版本或摘要与工坊清单不符');
  return listing;
}

// The author CLI accepts the same two-file ZIP as the management page exports.
export async function unpackRelease(input) {
  if (input.length > REPO_ZIP_LIMIT) throw modError('GitHub 发布目录包过大');
  const reader = new ZipReader(new Uint8ArrayReader(input), { useWebWorkers: false });
  const files = Object.create(null);
  try {
    for await (const file of reader.getEntriesGenerator()) {
      const name = file.filename;
      if (![INDEX, ARCHIVE].includes(name) || files[name]) throw modError('GitHub 发布目录包只应含 ' + INDEX + ' 和 ' + ARCHIVE);
      files[name] = await extract(file, name === INDEX ? INDEX_LIMIT : COLLECTION_LIMIT);
    }
  } finally { await reader.close(); }
  if (!files[INDEX] || !files[ARCHIVE]) throw modError('请选择「导出与备份 → GitHub 文件」生成的 ZIP');
  return files;
}
