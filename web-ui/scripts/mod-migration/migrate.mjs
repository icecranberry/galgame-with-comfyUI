import fs from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual as equal } from 'node:util';
import { inputs, paths } from './inputs.mjs';
import { readCatalog, readTheme } from './extract.mjs';
import { baseBackgrounds, baseClothing, digest, validateMod } from '../../../agent-core/src/mods/schema.js';
import { resolveMods } from '../../../agent-core/src/mods/resolver.js';

function opaqueColor(input) {
  if (!input) return null;
  const hex = input.toLowerCase().replace(/^#([a-f\d])([a-f\d])([a-f\d])$/, '#$1$1$2$2$3$3');
  if (/^#[a-f\d]{6}$/.test(hex)) return hex;
  const rgb = hex.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/)
    ?? hex.match(/^rgb\(\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*\)$/);
  if (!rgb || rgb.slice(1).some(value => Number(value) > 255)) return null;
  return '#' + rgb.slice(1).map(n => Number(n).toString(16).padStart(2, '0')).join('');
}

function compareTheme(before, after, ctx) {
  const a = readTheme(before), b = readTheme(after);
  const host = readTheme(fs.readFileSync(new URL('../../../web-ui/src/styles/tokens.css', import.meta.url), 'utf8'));
  if (!equal(a.rest, b.rest)) ctx.note('存在未开放的变量、选择器或其他样式改动');
  for (const mode of ['warm', 'dark']) {
    const left = a.values[mode], right = b.values[mode];
    for (const field of new Set([...left.keys(), ...right.keys()])) {
      const previous = left.get(field), next = right.get(field);
      if (equal(previous, next)) continue;
      const scope = mode + ' ' + field;
      if (!next || previous?.important || next.important) { ctx.note(scope + ' 删除或涉及 !important'); continue; }
      if (field.endsWith('-rgb')) {
        const key = field.slice(0, -4);
        if (equal(left.get(key), right.get(key))) ctx.note(scope + ' 只能由配套的主色自动推导');
        continue;
      }
      const value = opaqueColor(next.value);
      if (!value) { ctx.note(scope + ' 需手动换算为六位 HEX 色值'); continue; }
      if (field === '--accent' || field === '--accent-2') {
        const rgb = right.get(field + '-rgb');
        const expected = [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16)).join(',');
        if (rgb && expected !== rgb.value.replace(/\s+/g, '')) {
          ctx.note(scope + ' 和配套 RGB 不一致，宿主会按主色推导 RGB，请核对半透明效果');
        }
      }
      const actual = host.values[mode].get(field);
      if (opaqueColor(actual?.value) === value) { ctx.info('目标宿主已包含该颜色', scope); continue; }
      if (!equal(actual, previous) && !(opaqueColor(previous?.value) && opaqueColor(actual?.value) === opaqueColor(previous.value))) {
        ctx.note(scope + ' 在目标宿主也有变化，请做三方核对');
      }
      ctx.replace('theme.' + mode, field, value);
    }
  }
}

function compareCatalog(a, b, ctx, { type, fields, base, target, create }) {
  if (!equal(a.rest, b.rest)) ctx.note('目录之外的代码或元数据也有变化');
  const retained = map => [...map.keys()].filter(key => a.entries.has(key) && b.entries.has(key));
  if (!equal(retained(a.entries), retained(b.entries))) ctx.note('既有条目顺序变化不会迁移');
  for (const key of a.entries.keys()) if (!b.entries.has(key)) ctx.note('删除或改名的旧条目无法自动移除', key);
  for (const [key, row] of b.entries) {
    const old = a.entries.get(key);
    const host = base.get(key);
    if (equal(old, row)) continue;
    if (!old) {
      if (host) { ctx.note('新条目与目标宿主已有条目重名', key); continue; }
      const entry = create(row, key);
      if (entry) ctx.append(type, entry);
      continue;
    }
    if (!host) { ctx.note('目标宿主已没有该条目', key); continue; }
    if (row.item.kind !== old.item.kind || row.item.kind !== host.item.kind) {
      ctx.note('类型有变化，不能保证等价', key);
      continue;
    }
    const keys = new Set([...Object.keys(old.item), ...Object.keys(row.item)]);
    for (const field of keys) {
      if (equal(old.item[field], row.item[field])) continue;
      if (!fields.includes(field)) { ctx.note('含未开放的目录字段改动', key); continue; }
      if (equal(host.item[field], row.item[field])) { ctx.info('目标宿主已包含该变更', target(key) + '/' + field); continue; }
      if (!equal(host.item[field], old.item[field])) ctx.note('目标宿主也改过此字段，请做三方核对', target(key) + '/' + field);
      ctx.replace(target(key), field, row.item[field]);
    }
  }
}

function compareClothes(before, after, ctx) {
  const a = readCatalog(before, 'tag'), b = readCatalog(after, 'tag');
  const prior = new Map(a.rest.categories.map(row => [row.value, row]));
  const existing = new Map(baseClothing.categories.map(row => [row.value, row]));
  const wanted = b.rest.categories.map(row => row.value);
  if (new Set(wanted).size !== wanted.length || prior.size !== a.rest.categories.length) throw Error('重复分类');
  const known = new Set(existing.keys());
  for (const row of b.rest.categories) {
    const key = row.value, old = prior.get(key);
    if (!old && !existing.has(key)) {
      if (ctx.append('clothing.categories', row)) known.add(key);
    } else if ((old && !equal(old, row)) || (!old && existing.get(key).label !== row.label)) {
      ctx.note('既有服装分类的改名或元数据改动需另审', key);
    }
  }
  for (const name of prior.keys()) if (!wanted.includes(name)) ctx.note('不会删除原有服装分类', name);
  // Some local editions only list a category on the clothes themselves. Keep
  // the original membership and flag the inferred display label for review.
  const orphaned = new Set();
  for (const [key, { item }] of b.entries) {
    if (equal(item.categories, a.entries.get(key)?.item.categories) || !Array.isArray(item.categories)) continue;
    for (const name of item.categories) if (!known.has(name) && !wanted.includes(name)) orphaned.add(name);
  }
  for (const name of orphaned) {
    if (ctx.append('clothing.categories', { value: name, label: name })) {
      known.add(name);
      ctx.note('条目引用了目录中没有的分类，暂用原值作为显示名，请确认', name);
    }
  }
  if (!equal([...prior.keys()], wanted) && !equal([...known], wanted)) {
    if (wanted.some(key => !known.has(key))) ctx.note('有缺失分类，未调整分类顺序');
    else {
      if (!equal([...prior.keys()], [...existing.keys()])) ctx.note('宿主分类顺序与基线不同，请复核');
      ctx.replace('catalog.clothing', 'order', wanted);
    }
  }
  delete a.rest.categories;
  delete b.rest.categories;
  compareCatalog(a, b, ctx, {
    type: 'clothing.entries', fields: ['label', 'description', 'categories', 'subcategories', 'aliases'], target: key => 'clothing.' + key,
    base: new Map(baseClothing.entries.map(item => [item.tag, { item }])),
    create({ item }, key) {
      const { tag, label, description, categories, subcategories, aliases, kind, ...extra } = item;
      if (kind !== 'outfit') { ctx.note('仅支持新增 outfit 服装', key); return; }
      if (Object.keys(extra).length) { ctx.note('新增服装有额外字段', key); return; }
      return { tag, label, description, categories, ...(subcategories ? { subcategories } : {}), ...(aliases ? { aliases } : {}) };
    },
  });
}

function compareBackgrounds(before, after, ctx) {
  compareCatalog(readCatalog(before, 'id'), readCatalog(after, 'id'), ctx, {
    type: 'studio.backgrounds', fields: ['label', 'description', 'prompt'], target: key => 'background.' + key,
    base: new Map(baseBackgrounds.entries.map(item => [item.id, { item }])),
    create({ item }, key) {
      const { category, label, description, prompt } = item;
      if (Object.keys(item).some(field => !['id', 'category', 'label', 'description', 'prompt'].includes(field))) {
        ctx.note('新增照相馆背景有额外字段', key);
        return;
      }
      const id = /^[a-z][a-z0-9_-]{0,29}$/.test(key) ? key : 'scene_' + digest(key).slice(0, 12);
      ctx.note('新背景改用包内 ID ' + id + '，请检查场景引用和照相馆选中项', key);
      return { id, category, label, description, prompt };
    },
  });
}

// Write only a validated candidate and a separate, local report. Never mutate an
// input tree, install anything, or silently skip the parts that need a human.
export function migrate(args) {
  const { meta, out, files, baseline, split } = inputs(args);
  validateMod({ ...meta, patches: [{ target: 'theme.warm', field: '--accent', op: 'replace', value: '#000000' }] });
  const review = [], info = [], groups = new Map();
  const names = { theme: '配色', clothing: '服装', studio: '照相馆' };
  let file, group;
  function note(reason, key) { review.push({ file, key, reason }); }
  function record(reason, key) { info.push({ file, key, reason }); }
  const ctx = {
    note, info: record,
    append(type, entry) {
      const key = entry.tag ?? entry.id ?? entry.value;
      try { validateMod({ ...meta, contributes: { [type]: [entry] } }); }
      catch { note(type + ' 未通过目标宿主校验，需检查长度、标签或分类', key); return; }
      (group.contributes[type] ??= []).push(entry);
      group.converted.push({ file, type, key });
      return true;
    },
    replace(target, field, value) {
      const edit = { op: 'replace', target, field, value };
      try { validateMod({ ...meta, patches: [edit] }); }
      catch { note('无法覆盖 ' + field + '，请检查取值与长度', target); return; }
      group.patches.push(edit);
      group.converted.push({ file, target, field });
    },
  };
  for (const key of Object.keys(paths)) {
    file = paths[key];
    const { original, local } = files[key];
    if (original === local) continue;
    if (original == null || local == null) { note('基线或改版缺少此文件，请检查是否跨版本'); continue; }
    const domain = split ? { theme: 'theme', clothing: 'clothing', backgrounds: 'studio' }[key] : '';
    if (!groups.has(domain)) groups.set(domain, { contributes: {}, patches: [], converted: [] });
    group = groups.get(domain);
    const fn = { theme: compareTheme, clothing: compareClothes, backgrounds: compareBackgrounds }[key];
    try { fn(original, local, ctx); }
    catch { note('静态解析失败，检查文件语法、重复标识与动态表达式。不要执行改版代码'); }
  }
  const accepted = [], converted = [], packages = [];
  for (const [domain, { patches, contributes, converted: changes }] of groups) {
    if (!changes.length) continue;
    const manifest = { ...meta, ...(split ? { id: meta.id + '.' + domain, name: meta.name + ' · ' + names[domain] } : {}),
      ...(patches.length ? { patches } : {}), ...(Object.keys(contributes).length ? { contributes } : {}) };
    try {
      resolveMods([...accepted, { manifest, enabled: true }]);
    } catch (err) {
      review.push({ packageId: manifest.id, reason: '合并校验失败，请分包或人工处理。' + err.message });
      continue;
    }
    accepted.push({ manifest, enabled: true });
    packages.push({ id: manifest.id, file: split ? domain + '/mod.json' : 'mod.json',
      sha256: digest(manifest), changes: changes.length });
    converted.push(...changes.map(change => ({ ...change, packageId: manifest.id })));
  }
  if (baseline.otherSourceFiles?.length || baseline.otherUnlistedCount) review.push({ reason: '存在自动提取范围以外的本地修改，详见 baseline' });
  if (baseline.skippedSourceCount) review.push({ reason: '部分源码路径未能检查，请人工核对跳过的目录或大文件' });
  if (baseline.divergentIndexCount) review.push({ reason: '部分文件在暂存后又有改动。仅按工作区最终内容提取，需单独核对暂存区' });
  const status = !accepted.length ? 'no-package' : review.length ? 'partial' : 'candidate';
  // Compact JSON keeps the file within the same byte limit checked by the host.
  const report = { status, id: meta.id, split, packages, sha256: split ? null : packages[0]?.sha256 ?? null, baseline, sources: Object.fromEntries(
    Object.entries(files).map(([key, pair]) => [paths[key], { baseline: pair.original !== null, local: pair.local !== null, changed: pair.original !== pair.local }])),
    converted, review, info,
    next: '仅供本地复核。检查遗漏和私人内容，在未修改的目标宿主上验证启用、停用和重启，再决定是否打包。' };
  fs.mkdirSync(out, { mode: 0o700 });
  const write = (name, value) => fs.writeFileSync(path.join(out, name), value, { flag: 'wx', mode: 0o600 });
  for (const [index, { manifest }] of accepted.entries()) {
    const name = packages[index].file;
    if (split) fs.mkdirSync(path.join(out, path.dirname(name)), { mode: 0o700 });
    write(name, JSON.stringify(manifest));
  }
  write('REPORT.json', JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ status, converted: converted.length, review: review.length, sha256: report.sha256, packages }));
  return status === 'candidate' ? 0 : 2;
}
