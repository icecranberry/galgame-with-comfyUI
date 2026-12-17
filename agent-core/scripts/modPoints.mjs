/** Read only the five-column API tables in the distributed handbook.
 * The same file drives CLI search in the source checkout and portable kit.
 * Neither searching nor verifying the reference activates any extensions. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clientSlots, clientFilters } from '../src/shared/modHooks.js';
import { EVENTS, FILTERS } from '../src/mods/codeBus.js';
import { modSchema } from '../src/mods/schema.js';

const document = 'docs/mod-development.md';
const registry = {
  '内容贡献': Object.keys(modSchema.properties.contributes.properties),
  '前端挂载': clientSlots,
  '前端过滤': clientFilters,
  '后端过滤': FILTERS,
  '后端事件': EVENTS,
};

export function guidePoints(terms = []) {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const root = path.resolve(dir, path.basename(dir) === 'lib' ? '../../..' : '../..');
  const lines = fs.readFileSync(path.join(root, document), 'utf8').split(/\r?\n/);
  const rows = [];
  let section = '', table = false;
  for (const [index, line] of lines.entries()) {
    if (line.startsWith('### ')) section = line.slice(4).trim();
    if (line.startsWith('| 注入点 |')) { table = true; continue; }
    if (!line.startsWith('|')) table = false;
    if (!table || line.startsWith('| ---')) continue;
    const fields = line.slice(1, -1).split('|').map(value => value.trim().replaceAll('`', ''));
    if (!section || fields.length !== 5 || fields.some(value => !value) || !line.endsWith('|')) {
      throw Error(`请核对 ${document} 第 ${index + 1} 行的注入点表格`);
    }
    const [name, when, action, limits, source] = fields;
    rows.push({ name, section, when, action, limits, source: source.split('、'), line: index + 1 });
  }
  // A misspelling in a reference is particularly costly to an extension
  // author. Check additions, removals and duplicate rows on every kit build.
  for (const [title, expected] of Object.entries(registry)) {
    const names = rows.filter(row => row.section === title).map(row => row.name);
    const missing = expected.filter(name => !names.includes(name));
    const extra = names.filter((name, i) => !expected.includes(name) || names.indexOf(name) !== i);
    if (missing.length || extra.length) {
      throw Error(`${document} 的${title}与注册表不一致。缺少 ${missing.join('、') || '无'}，多出或重复 ${extra.join('、') || '无'}`);
    }
  }
  const words = terms.flatMap(term => term.trim().toLowerCase().split(/\s+/)).filter(Boolean);
  const points = rows.filter(row => {
    const haystack = [row.name, row.section, row.when, row.action, row.limits, ...row.source].join(' ').toLowerCase();
    return words.every(word => haystack.includes(word));
  });
  // "chat.prompt" is a server filter, "chat.prompts" is a content field.
  // For ambiguous searches keep related results but put exact names first.
  const exact = words.join(' ');
  points.sort((a, b) => Number(b.name.toLowerCase() === exact) - Number(a.name.toLowerCase() === exact));
  return { document, total: rows.length, matched: points.length, points };
}
