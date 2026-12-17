import postcss from 'postcss';
import { themeColors } from '../../../agent-core/src/mods/schema.js';

const colors = new Set([...themeColors, '--accent-rgb', '--accent-2-rgb']);
const allModes = ['warm', 'dark'];
export function readTheme(source) {
  const values = { warm: new Map(), dark: new Map() };
  const rest = [];
  for (const rule of postcss.parse(source).nodes) {
    if (rule.type === 'comment') continue;
    if (rule.type !== 'rule') { rest.push(rule.toString()); continue; }
    const modes = new Set();
    const known = rule.selectors.every(selector => {
      if (selector.trim() === ':root') { allModes.forEach(mode => modes.add(mode)); return true; }
      const match = selector.trim().match(/^\[data-theme=(["']?)(warm|dark)\1\]$/);
      if (!match) return false;
      modes.add(match[2]);
      return true;
    });
    if (!known) { rest.push(rule.toString()); continue; }
    for (const declaration of rule.nodes) {
      if (declaration.type === 'comment') continue;
      if (declaration.type !== 'decl' || !colors.has(declaration.prop)) {
        rest.push([rule.selector, declaration.toString()]);
        continue;
      }
      for (const mode of modes) {
        const key = declaration.prop;
        const previous = values[mode].get(key);
        if (previous?.important && !declaration.important) continue;
        values[mode].set(key, { value: declaration.value.trim(), important: !!declaration.important });
      }
    }
  }
  return { values, rest };
}

export function readCatalog(source, field) {
  const { entries, categories, ...meta } = JSON.parse(source);
  if (!Array.isArray(entries) || !Array.isArray(categories)) throw Error();
  const items = new Map();
  for (const entry of entries) {
    const key = entry?.[field];
    if (typeof key !== 'string' || !key.trim() || items.has(key)) throw Error();
    items.set(key, { item: entry });
  }
  // Category counts are recomputed by the host. Names and labels must still match.
  const rest = { ...meta, categories: field === 'tag' ? categories.map(({ count, ...row }) => row) : categories };
  return { entries: items, rest };
}
