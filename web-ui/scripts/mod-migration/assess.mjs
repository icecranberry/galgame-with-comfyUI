import { readKnown } from './inputs.mjs';
import { hash } from './sourcePackage.mjs';
import { mergeText } from './sourceTree.mjs';

// A three-way text check for *one* local variant. This never authorizes code
// and does not infer whether a clean file is compatible with its callers.
function reader(files, { tree, root, rows }) {
  if (!tree) return file => {
    const value = readKnown(root, file);
    if (value == null || hash(value) !== rows.get(file)) throw Error('盘点后目录内容已改变');
    return value;
  };
  const cache = new Map(), decoder = new TextDecoder('utf-8', { fatal: true });
  const list = files.filter(file => Number.isFinite(tree.files.get(file)?.length));
  // Keep bulk Git reads bounded. If local objects are missing, fall back to
  // independent reads so a single unavailable blob cannot hide other results.
  if (list.reduce((sum, file) => sum + tree.files.get(file).length, 0) <= 48 * 1024 * 1024) {
    try {
      tree.blobs(list, (file, bytes) => {
        try { cache.set(file, decoder.decode(bytes).replace(/\r\n?/g, '\n')); }
        catch { /* retried below, and reported as unreadable if still invalid */ }
      });
    } catch { /* use the single-blob path for incomplete batches */ }
  }
  return file => cache.has(file) ? cache.get(file) : tree.read(file);
}

export function assess(rows, base, modified, target) {
  const results = { clean: 0, overlap: 0, structural: 0, unknown: 0, hunks: 0 };
  const pending = [];
  for (const row of rows) {
    if (row.target !== 'review') continue;
    if (row.kind === 'edit' && target.rows.has(row.file)) pending.push(row);
    else {
      row.merge = 'structural';
      results.structural++;
    }
  }
  const names = pending.map(row => row.file);
  const before = reader(names, base), after = reader(names, modified), current = reader(names, target);
  for (const row of pending) {
    try {
      const inputs = [current(row.file), before(row.file), after(row.file)];
      if (inputs.some(value => value == null || value.includes('\0'))) throw Error('需要普通文本');
      const result = mergeText(...inputs);
      if (result.conflicts) {
        row.merge = 'overlap';
        row.hunks = result.conflicts;
        results.hunks += result.conflicts;
      } else row.merge = 'clean';
    } catch {
      row.merge = 'unknown';
      row.note = '请检查 Git 对象、文件编码和盘点期间的变动，再单独试算';
    }
    results[row.merge]++;
  }
  return results;
}
