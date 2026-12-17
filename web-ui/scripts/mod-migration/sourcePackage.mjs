import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { validateExtensionHeader } from '../../../agent-core/src/mods/codeSpec.js';
import { inside, readKnown, realDir } from './inputs.mjs';
import { isSourcePath, portablePath, sourceTree } from './sourceTree.mjs';

const limit = 32 * 1024 * 1024;
export const hash = value => createHash('sha256').update(value).digest('hex');
const options = (...keys) => Object.fromEntries(keys.map(key => [key, { type: 'string' }]));
const multiple = { type: 'string', multiple: true };
const own = fileURLToPath(new URL('../../../', import.meta.url));
export function newTarget(filename, roots, suffix) {
  if (!filename?.toLowerCase().endsWith(suffix)) throw Error('输出应为新的 ' + suffix + ' 文件');
  const target = path.resolve(filename);
  const output = path.join(realDir(path.dirname(target)), path.basename(target));
  if (!portablePath(path.basename(target)) || [...roots, own].some(root => root && inside(root, output))
      || fs.lstatSync(output, { throwIfNoEntry: false })) throw Error('输出必须是工作区外的新文件，拒绝覆盖或写回原件');
  return output;
}

function readJson(file, max) {
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.size > max) throw Error('需要大小合规的普通 JSON 文件');
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(file)));
}
function validateFiles(files) {
  if (!Array.isArray(files) || !files.length || files.length > 512) throw Error('请明确选择 1–512 个源码文件');
  const seen = new Set();
  for (const file of files) {
    if (!isSourcePath(file) || seen.has(file.toLowerCase())) throw Error('重复或不支持的源码路径 ' + file);
    seen.add(file.toLowerCase());
  }
}
function validateContent(file, value) {
  if (value === null) return;
  if (typeof value !== 'string' || Buffer.byteLength(value) > 4 * 1024 * 1024 || /[\0\r]/.test(value)) {
    throw Error('仅支持 UTF-8、LF 换行的文本源码 ' + file);
  }
  // Vue's :has-api-key="state.configured" reads a boolean. Ignore only
  // the attribute name for simple member references. Still scan the value.
  const scan = file.endsWith('.vue')
    ? value.replace(/(\s:|v-bind:)has-api-key(?=\s*=\s*"[$a-zA-Z_][\w$]*(?:\.[$a-zA-Z_][\w$]*)+")/g, '$1has-value')
    : value;
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:sk-|ghp_|github_pat_)[a-zA-Z0-9_-]{20,}|(?:api[_-]?key|password|access[_-]?token)\s*[:=]\s*['"][^\s'"]{12,}['"]/i.test(scan)) {
    throw Error('检测到疑似硬编码凭据。先在独立副本中脱敏，再处理 ' + file);
  }
}

export function readSource(file) {
  const data = readJson(file, limit);
  if (data?.format !== 'linshe-source/1' || typeof data.base !== 'string' || data.manifest?.type !== 'source' ||
      Object.keys(data).some(key => !['format', 'manifest', 'files', 'base'].includes(key))
      || !/^(?:directory|[0-9a-f]{40,64})$/.test(data.base)) throw Error('源码包格式不正确');
  validateExtensionHeader({ ...data.manifest, type: 'extension' });
  if (!Array.isArray(data.files)) throw Error('源码记录无效');
  validateFiles(data.files.map(row => row?.path));
  for (const row of data.files) {
    if (Object.keys(row).some(key => !['path', 'before', 'after'].includes(key)) || row.before === row.after) throw Error('无效的差异记录');
    validateContent(row.path, row.before);
    validateContent(row.path, row.after);
  }
  return { ...data, sha256: hash(JSON.stringify(data)) };
}

export function describeSource({ manifest, base, files, sha256 }) {
  return { manifest, base, sha256,
    warning: '源码包包含所选文件的完整新旧正文。请在本机逐项审查，不要直接发布或执行。',
    files: files.map(row => ({ path: row.path, kind: row.before === null ? 'add' : row.after === null ? 'delete' : 'edit',
      before: row.before === null ? null : hash(row.before), after: row.after === null ? null : hash(row.after) })) };
}

export function captureSource(args) {
  const { values: v } = parseArgs({ args, options: { ...options('source', 'base-ref', 'modified-ref', 'base-dir',
    'id', 'name', 'description', 'version', 'out', 'files'), file: multiple, 'confirm-delete': multiple,
    requires: multiple, after: multiple, conflicts: multiple } });
  if (!v.source || !v.id || !v.name || !!v['base-dir'] === !!v['base-ref'] || (v['modified-ref'] && !v['base-ref'])) {
    throw Error('请提供改版目录、ID、名称和一个原版基线。--modified-ref 仅配合 --base-ref 使用');
  }
  const source = realDir(v.source), clean = v['base-dir'] && realDir(v['base-dir']);
  if (clean && (inside(source, clean) || inside(clean, source))) throw Error('原版和改版目录应独立');
  const target = newTarget(v.out, [source, clean], '.json');
  const fromFile = v.files ? readJson(v.files, 256 * 1024) : [];
  if (!Array.isArray(fromFile)) throw Error('--files 应指定只包含相对路径的 JSON 数组');
  const paths = [...(v.file ?? []), ...fromFile];
  validateFiles(paths);
  const removals = new Set(v['confirm-delete'] ?? []);
  const dependencies = Object.fromEntries((v.requires ?? []).map(entry => {
    const index = entry.indexOf('@');
    if (index < 1) throw Error('--requires 需要 id@版本范围');
    return [entry.slice(0, index), entry.slice(index + 1)];
  }));
  const manifest = {
    id: v.id, name: v.name, version: v.version ?? '1.0.0', type: 'source', apiVersion: 1,
    description: v.description ?? '本地源码差异，使用前请逐文件复核。',
    dependencies, loadAfter: v.after ?? [], conflicts: v.conflicts ?? [],
  };
  validateExtensionHeader({ ...manifest, type: 'extension' });
  const tree = clean ? null : sourceTree(source, v['base-ref']);
  const modified = v['modified-ref'] && sourceTree(source, v['modified-ref']);
  if (tree && !modified && tree.unmerged()) throw Error('改版存在未解决的 Git 冲突，另在副本中处理');
  const files = [];
  let total = 0;
  for (const file of paths.sort()) {
    const before = tree ? tree.read(file) : readKnown(clean, file);
    const after = modified ? modified.read(file) : readKnown(source, file);
    if (before === after) throw Error('选择的文件没有差异或两端均不存在 ' + file);
    if (after === null && !removals.delete(file)) throw Error('改版缺少这个文件。确认是主动删除后，再加 --confirm-delete ' + file);
    validateContent(file, before);
    validateContent(file, after);
    total += Buffer.byteLength(before ?? '') + Buffer.byteLength(after ?? '');
    if (total > limit) throw Error('请按功能拆成较小的源码包');
    files.push({ path: file, before, after });
  }
  if (removals.size) throw Error('删除确认与实际选择不符，请检查 ' + [...removals].join('、'));
  const output = { format: 'linshe-source/1', manifest, base: tree?.commit ?? 'directory', files };
  const json = JSON.stringify(output, null, 2) + '\n';
  if (Buffer.byteLength(json) > limit) throw Error('单份源码包最多 32 MiB，请拆分');
  fs.writeFileSync(target, json, { flag: 'wx', mode: 0o600 });
  return describeSource(readSource(target));
}
