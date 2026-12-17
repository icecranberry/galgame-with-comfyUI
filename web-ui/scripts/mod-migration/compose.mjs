import { parseArgs } from 'node:util';
import fs from 'node:fs';
import { inventory } from './inventory.mjs';
import { loadOrder } from '../../../agent-core/src/mods/resolver.js';
import { captureSource, describeSource, hash, newTarget, readSource } from './sourcePackage.mjs';
import { readKnown, realDir } from './inputs.mjs';
import { assembleArchive, mergeText, sourceTree } from './sourceTree.mjs';

function applyChange(current, row) {
  if (current === row.after) return { action: 'present', text: current };
  if (current === row.before) return { action: row.before === null ? 'add' : row.after === null ? 'delete' : 'edit', text: row.after };
  if (row.before === null) return { reason: '新增路径已被占用' };
  if (row.after === null) return { reason: '待删文件在目标中已有其他修改' };
  if (current === null) return { reason: '目标版本缺少待改文件' };
  const result = mergeText(current, row.before, row.after);
  return result.conflicts ? { reason: '修改区段重叠', hunks: result.conflicts, lines: result.lines, text: result.text }
    : { action: 'merge', text: result.text };
}

// Explicit, private, inert review copy. Record all three inputs and the actual
// merge for each step, including earlier packs on the same path. Never write
// conflict markers to application sources or use these files to run a build.
function reviewArchive(target, zipSync) {
  const files = Object.create(null), items = [];
  let size = 0, count = 0;
  function include(key, value) {
    if (value == null) return null;
    const bytes = Buffer.from(value);
    size += bytes.length;
    if (size > 160 * 1024 * 1024 || ++count > 24000) throw Error('复核文件太大，请分批试算');
    files[key] = bytes;
    return key;
  }
  function add(id, row, current, next) {
    const prefix = String(items.length + 1).padStart(5, '0') + '/';
    items.push({
      id, file: row.path, action: next.action ?? 'conflict',
      base: include(prefix + 'base.txt', row.before),
      current: include(prefix + 'current.txt', current),
      incoming: include(prefix + 'incoming.txt', row.after),
      result: include(prefix + 'result.txt', next.text),
      reason: next.reason, lines: next.lines,
    });
  }
  function save(report) {
    const warning = '仅限本机复核。文本包含完整源码，禁止直接运行、发布或覆盖。冲突行号指向 result.txt，null 代表缺失文件或无合并结果。';
    include('index.json', JSON.stringify({ warning, report, items }, null, 2) + '\n');
    const bytes = zipSync(files, { level: 1, mtime: new Date(2020, 0, 1) });
    fs.writeFileSync(target, bytes, { flag: 'wx', mode: 0o600 });
  }
  return { add, save };
}

function compose(args, zipSync) {
  const { values: v, positionals } = parseArgs({ args, allowPositionals: true, options: {
    host: { type: 'string' }, ref: { type: 'string' }, 'host-dir': { type: 'string' },
    out: { type: 'string' }, expect: { type: 'string' }, review: { type: 'string' },
  } });
  if (!!v.host === !!v['host-dir'] || (v['host-dir'] && (v.out || v.ref))) {
    throw Error('请用 --host 指定 Git 宿主。--host-dir 只用于无 Git 目录的差异试算');
  }
  if (!positionals.length || positionals.length > 32) throw Error('请按加载顺序传入 1–32 个源码包');
  const root = realDir(v.host || v['host-dir']);
  const tree = v.host ? sourceTree(root, v.ref ?? 'HEAD') : null;
  const output = v.out ? newTarget(v.out, [root], '.zip') : null;
  if (v.review && v.out) throw Error('请先单独复核，再用 --out 生成源码');
  const review = v.review ? reviewArchive(newTarget(v.review, [root], '.zip'), zipSync) : null;
  const packs = new Map();
  let size = 0;
  for (const file of positionals) {
    const pack = readSource(file);
    const { id } = pack.manifest;
    if (packs.has(id)) throw Error('重复的源码包 ' + id);
    size += Buffer.byteLength(JSON.stringify(pack));
    if (size > 96 * 1024 * 1024) throw Error('本次组合超过 96 MiB，请拆分');
    packs.set(id, pack);
  }
  const { order, blocked } = loadOrder([...packs.values()].map(({ manifest }) => ({ manifest, enabled: true })));
  const conflicts = [...blocked].map(([id, reason]) => ({ id, reason }));
  const stack = [], changes = new Map(), owners = new Map(), paths = new Map(), failed = new Set();
  const results = [];
  for (const id of order) {
    const pack = packs.get(id);
    stack.push({ id, version: pack.manifest.version, sha256: pack.sha256, base: pack.base });
    for (const row of pack.files) {
      const file = row.path, key = file.toLowerCase();
      const previous = owners.get(file) ?? [];
      const from = paths.get(key);
      if (from && from !== file) { conflicts.push({ id, file, reason: '路径大小写不一致', from }); continue; }
      paths.set(key, file);
      if (failed.has(file)) { conflicts.push({ id, file, reason: '前序冲突尚未解决' }); continue; }
      const current = changes.has(file) ? changes.get(file) : (tree ? tree.read(file) : readKnown(root, file));
      const next = applyChange(current, row);
      review?.add(id, row, current, next);
      if (next.reason) {
        conflicts.push({ id, file, previous, reason: next.reason, hunks: next.hunks, lines: next.lines });
        failed.add(file);
        continue;
      }
      changes.set(file, next.text);
      owners.set(file, [...previous, id]);
      results.push({ id, file, action: next.action, previous,
        before: current === null ? null : hash(current), after: next.text === null ? null : hash(next.text) });
    }
  }
  const plan = { format: 'linshe-source-lock/1', host: tree?.commit ?? 'directory', stack, results, conflicts };
  const report = { ...plan, sha256: hash(JSON.stringify(plan)), status: conflicts.length ? 'conflict' : 'ready' };
  if (v.expect && v.expect !== report.sha256) throw Error('试算后宿主或源码包已变动，请重新检查差异');
  review?.save(report);
  if (conflicts.length || !output) return report;
  const count = assembleArchive(tree, changes, report, output, zipSync);
  return { ...report, status: 'assembled', count };
}

export function sourceCommand([action, ...args], zipSync) {
  if (action === 'inventory') return inventory(args);
  if (action === 'capture') return captureSource(args);
  if (action === 'inspect' && args.length === 1) return describeSource(readSource(args[0]));
  if (action === 'compose') return compose(args, zipSync);
  throw Error('源码包支持 source inventory、source capture、source inspect 和 source compose');
}
