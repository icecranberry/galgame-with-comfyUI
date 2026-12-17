import { excludedModule, git, isSourcePath, sourceTree } from './sourceTree.mjs';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

export const paths = {
  theme: 'web-ui/src/styles/tokens.css',
  clothing: 'agent-core/resources/clothing-library.json',
  backgrounds: 'agent-core/resources/photo-studio-backgrounds.json',
};
const maximum = 4 * 1024 * 1024;
const decode = buffer => new TextDecoder('utf-8', { fatal: true }).decode(buffer).replace(/\r\n?/g, '\n');
export const realDir = p => {
  const dir = fs.realpathSync(p);
  if (!fs.statSync(dir).isDirectory()) throw Error('请选择现有目录');
  return dir;
};
export const inside = (dir, child) => {
  const rel = path.relative(dir, child);
  return !rel || (!path.isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + path.sep));
};

export function readKnown(root, file) {
  let current = root;
  for (const part of file.split('/')) {
    current = path.join(current, part);
    const info = fs.lstatSync(current, { throwIfNoEntry: false });
    if (!info) return null;
    if (info.isSymbolicLink() || !inside(root, fs.realpathSync(current))) throw Error('拒绝读取链接路径 ' + file);
  }
  const info = fs.statSync(current);
  if (!info.isFile() || info.size > maximum) throw Error('源文件不是普通文件或超过 4 MiB ' + file);
  return decode(fs.readFileSync(current));
}

function gitReader(source, ref, modifiedRef) {
  const original = sourceTree(source, ref);
  const modified = modifiedRef ? sourceTree(source, modifiedRef) : null;
  let names, divergentCount = 0;
  if (modified) {
    names = [...new Set([...original.files.keys(), ...modified.files.keys()])]
      .filter(file => original.files.get(file)?.hash !== modified.files.get(file)?.hash);
  } else {
    const list = (...args) => git(source, args).toString('utf8').split('\0').filter(Boolean);
    const changed = (...args) => list('diff', '--name-only', '-z', '--no-renames', '--no-ext-diff', '--no-textconv', ...args, '--');
    const staged = new Set(changed('--cached', 'HEAD'));
    divergentCount = changed().filter(file => staged.has(file)).length;
    if (original.unmerged()) throw Error('候选输入存在未解决的 Git 冲突，请先在副本中核对');
    names = [...changed(original.commit), ...list('ls-files', '-z', '--others', '--exclude-standard')];
  }
  const others = [...new Set(names)].filter(file => !Object.values(paths).includes(file) && !excludedModule(file));
  const sourceNames = others.filter(isSourcePath);
  return { read: original.read, hash: original.commit, modified, otherFiles: sourceNames.slice(0, 100),
    unlisted: others.length - Math.min(100, sourceNames.length), divergentCount };
}

// Directory installations often have no Git metadata. Scan only plain source
// files under known roots, never app data, arbitrary assets or compiled bundles.
function sourceInventory(base, source) {
  const known = new Set(Object.values(paths));
  let remainingFiles = 30000, remainingBytes = 192 * 1024 * 1024, skipped = 0;
  const sourcePath = /^[\p{L}\p{N}._/ -]+\.(vue|m?js|ts|css|scss|html)$/iu;
  function collect(root) {
    const index = new Map();
    function visit(relative, depth) {
      if (depth > 16 || remainingFiles < 0) { skipped++; return; }
      const dir = path.join(root, relative);
      const stat = fs.lstatSync(dir, { throwIfNoEntry: false });
      if (!stat) return;
      if (!stat.isDirectory() || !inside(root, fs.realpathSync(dir))) { skipped++; return; }
      const handle = fs.opendirSync(dir);
      try {
        for (let row; (row = handle.readSync());) {
          if (--remainingFiles < 0) { skipped++; break; }
          const file = relative + '/' + row.name;
          if (known.has(file) || excludedModule(file) || row.name.startsWith('.') || /^(?:node_modules|dist|public|coverage|assets)$/i.test(row.name)) continue;
          if (row.isSymbolicLink()) { skipped++; continue; }
          if (row.isDirectory()) { visit(file, depth + 1); continue; }
          if (!sourcePath.test(file) || !isSourcePath(file) || !row.isFile()) continue;
          try {
            const size = fs.statSync(path.join(root, file)).size;
            if (size > maximum || size > remainingBytes) { skipped++; continue; }
            remainingBytes -= size;
            const content = readKnown(root, file);
            if (content == null) throw Error();
            index.set(file, createHash('sha256').update(content).digest('hex'));
          } catch { skipped++; }
        }
      } finally { handle.closeSync(); }
    }
    for (const folder of ['agent-core', 'web-ui']) {
      const parent = fs.lstatSync(path.join(root, folder), { throwIfNoEntry: false });
      if (parent?.isDirectory()) visit(folder + '/src', 0);
      else if (parent) skipped++;
    }
    return index;
  }
  const left = collect(base), right = collect(source);
  const all = [...new Set([...left.keys(), ...right.keys()])];
  const changes = all.filter(file => left.get(file) !== right.get(file)).sort();
  const visible = changes.slice(0, 100);
  return {
    mode: 'directory', comparedSourcePaths: all.length, skippedSourceCount: skipped,
    otherSourceFiles: visible, otherUnlistedCount: changes.length - visible.length,
    sourceChanges: visible.map(file => ({ file, kind: !left.has(file) ? 'added' : !right.has(file) ? 'removed' : 'changed' })),
    note: '额外比对两个 src 目录中的常见源码。资产、独立配置、存档或发行产物等其他路径需自行清点。',
  };
}

export function inputs(args) {
  const { values } = parseArgs({ args, strict: true, allowPositionals: false,
    options: { split: { type: 'boolean', default: false }, 'scan-source': { type: 'boolean', default: false },
      ...Object.fromEntries(['source', 'base-ref', 'modified-ref', 'base-dir', 'out', 'id', 'name', 'version'].map(k => [k, { type: 'string' }])) } });
  if (!values.source || !values.out || !values.id || !values.name || !!values['base-ref'] === !!values['base-dir']) {
    throw Error('需要 --source、--out、--id、--name，且 --base-ref 和 --base-dir 只能选一个。详见 mod.mjs help');
  }
  const source = realDir(values.source);
  const base = values['base-dir'] ? realDir(values['base-dir']) : null;
  if (values['modified-ref'] && base) throw Error('--modified-ref 只能配合 --base-ref');
  if (values['scan-source'] && !base) throw Error('--scan-source 仅用于 --base-dir。Git 模式已自动清点其他差异');
  if (values.split && (values.id.length > 55 || [...values.name].length > 48)) {
    throw Error('自动拆包时基础 ID 最长 55 字符，名称最长 48 字符，需为后缀留出空间');
  }
  if (base && (inside(source, base) || inside(base, source))) throw Error('原版目录和改版目录需独立存放');
  const target = path.resolve(values.out);
  const out = path.join(realDir(path.dirname(target)), path.basename(target));
  const toolRoot = fileURLToPath(new URL('../../../', import.meta.url));
  if ([source, base, fs.realpathSync(toolRoot)].some(root => root && inside(root, out))) {
    throw Error('输出必须放在原版、改版及工具项目之外的新目录，父目录需已存在');
  }
  if (fs.lstatSync(out, { throwIfNoEntry: false })) throw Error('输出目录已存在，拒绝覆盖');
  const meta = { id: values.id, name: values.name, version: values.version ?? '1.0.0', apiVersion: 1, type: 'content' };
  const original = base ? { read: file => readKnown(base, file) } : gitReader(source, values['base-ref'], values['modified-ref']);
  const files = Object.fromEntries(Object.entries(paths).map(([key, file]) => [key, {
    original: original.read(file), local: original.modified ? original.modified.read(file) : readKnown(source, file),
  }]));
  if (!Object.values(files).some(pair => pair.original != null && pair.local != null)) {
    throw Error('未找到可比对的源码，不能把编译产物或缺失的基线当作原版');
  }
  return { out, meta, files, split: values.split, baseline: original.hash ? {
    mode: 'git', commit: original.hash, modifiedCommit: original.modified?.commit, otherSourceFiles: original.otherFiles, otherUnlistedCount: original.unlisted,
    divergentIndexCount: original.divergentCount,
  } : values['scan-source'] ? sourceInventory(base, source) :
    { mode: 'directory', note: '只比较指定源码文件。其他路径需由本地 Agent 另行清点。' } };
}
