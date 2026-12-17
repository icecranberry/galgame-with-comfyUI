import semver from 'semver';
import { normalizeBook } from '../services/lorebook/engine.js';
import { baseBackgrounds, baseClothing, digest, MAX_MODS, modError, validateMod } from './schema.js';

// The persisted order is the user's preference. Resolve dependencies before applying
// it, keeping unavailable packages installed so that a restored prerequisite revives them.
export function loadOrder(items) {
  const enabled = new Map(items.filter(row => row.enabled).map(({ manifest }) => [manifest.id, manifest]));
  const blocked = new Map();
  for (const mod of enabled.values()) {
    for (const [id, range] of Object.entries(mod.dependencies ?? {})) {
      if (!enabled.has(id) || !semver.satisfies(enabled.get(id).version, range)) {
        blocked.set(mod.id, `需要启用 ${id} ${range}`);
        break;
      }
    }
  }
  for (let count = -1; count !== blocked.size;) {
    count = blocked.size;
    for (const mod of enabled.values()) {
      if (blocked.has(mod.id)) continue;
      const missing = Object.keys(mod.dependencies ?? {}).find(id => blocked.has(id));
      if (missing) blocked.set(mod.id, `前置 ${missing} 已暂停`);
    }
  }
  const pending = [...enabled.values()].filter(mod => !blocked.has(mod.id));
  const order = [];
  const waiting = new Set(pending.map(mod => mod.id));
  for (const mod of pending) {
    const conflict = mod.conflicts?.find(id => waiting.has(id));
    if (conflict) throw modError(`${mod.id} 和 ${conflict} 互斥，请先停用其中一个`);
  }
  const predecessors = mod => [...Object.keys(mod.dependencies ?? {}), ...mod.loadAfter ?? []].filter(id => waiting.has(id));
  while (pending.length) {
    const index = pending.findIndex(mod => predecessors(mod).length === 0);
    if (index < 0) {
      const chain = [];
      let id = pending[0].id;
      while (!chain.includes(id)) { chain.push(id); id = predecessors(enabled.get(id))[0]; }
      throw modError(`加载顺序循环：${[...chain.slice(chain.indexOf(id)), id].join(' → ')}`);
    }
    const [mod] = pending.splice(index, 1);
    order.push(mod.id);
    waiting.delete(mod.id);
  }
  return { order, blocked };
}

// Old preview loadouts can be opened and exported without executing retired
// contributions. Fresh installs always go through validateMod first.
function archivedManifest(manifest) {
  const entries = Object.entries(manifest?.contributes ?? {});
  const retiredPatch = p => /^(?:town|mod)\./.test(p?.target) || p?.field === '--town-paper-accent';
  if (!entries.some(([key]) => key.startsWith('town.')) && !manifest?.patches?.some(retiredPatch)) return null;
  const contributes = Object.fromEntries(entries.filter(([key]) => !key.startsWith('town.')));
  const patches = (manifest.patches ?? []).filter(p => !retiredPatch(p));
  return validateMod({ ...manifest, contributes, patches }, { allowArchivedEmpty: true });
}

export function resolveMods(items) {
  if (!Array.isArray(items) || items.length > MAX_MODS) throw modError(`最多安装 ${MAX_MODS} 个 Mod`);
  const rows = new Map();
  const pins = new Map();
  const archived = new Set();
  for (const row of items) {
    const legacy = archivedManifest(row.manifest);
    const { id } = legacy || validateMod(row.manifest);
    if (legacy) archived.add(id);
    if (rows.has(id)) throw modError(`重复的 Mod 标识 ${id}`);
    if (row.muted !== undefined && (!Array.isArray(row.muted) || row.muted.length > 48 ||
        new Set(row.muted).size !== row.muted.length ||
        row.muted.some(key => !row.manifest.contributes?.['lorebook.entries']?.some(entry => entry.id === key)))) {
      throw modError(`${id} 中关闭的世界书词条无效或重复`);
    }
    if (row.pins !== undefined && (!Array.isArray(row.pins) || row.pins.length > 256)) throw modError('字段选择无效');
    for (const index of row.pins ?? []) {
      if (!Number.isInteger(index) || !row.manifest.patches?.[index]) throw modError(`${id} 的字段选择无效`);
      if (legacy) continue;
      const edit = row.manifest.patches[index];
      const path = edit.target + '/' + edit.field;
      if (pins.has(path)) throw modError(`${path} 只能指定一个来源`);
      pins.set(path, id);
    }
    if (typeof row.enabled !== 'boolean'
        || (row.worldId != null && (!Number.isSafeInteger(row.worldId) || row.worldId < 1))) throw modError('启用状态或世界观选择无效');
    rows.set(id, row);
  }
  if (Buffer.byteLength(JSON.stringify(items)) > 4 * 1024 * 1024) throw modError('已安装内容总量不能超过 4 MiB');
  const { order, blocked } = loadOrder(items.filter(row => !archived.has(row.manifest.id)));
  for (const id of archived) blocked.set(id, '包含已停止支持的旧版玩法。原包已保留，可导出、替换或卸载。');
  const clothing = structuredClone(baseClothing);
  const byTag = new Map(clothing.entries.map(entry => [entry.tag, entry]));
  const categoryOrder = { order: clothing.categories.map(category => category.value) };
  const categorySources = new Map(clothing.categories.map(category => [category.value, null]));
  const backgrounds = structuredClone(baseBackgrounds);
  const backgroundById = new Map(backgrounds.entries.map(entry => [entry.id, entry]));
  const theme = { warm: {}, dark: {} };
  const targets = new Map([
    ...clothing.entries.map(entry => [`clothing.${entry.tag}`, entry]),
    ...backgrounds.entries.map(entry => [`background.${entry.id}`, entry]),
    ['theme.warm', theme.warm], ['theme.dark', theme.dark],
    ['catalog.clothing', categoryOrder],
  ]);
  const owners = new Map(), edits = new Map();
  const lore = [], prompts = [];
  for (const id of order) {
    const { manifest, worldId, muted } = rows.get(id);
    const content = manifest.contributes ?? {};
    const entries = content['lorebook.entries']?.filter(entry => !muted?.includes(entry.id));
    if (entries?.length) {
      const normalized = normalizeBook({ entries: entries.map(({ id: key, ...entry }) => ({
        ...entry, uid: `mod/${id}/${key}`, comment: entry.comment || manifest.name,
        order: entry.order ?? 50, preventRecursion: true, excludeRecursion: true,
      })) }).document.entries;
      lore.push({ id, worldId, entries: normalized, signature: digest([id, manifest.version, normalized]) });
    }
    for (const line of content['chat.prompts'] ?? []) prompts.push({ ...line, modId: id });
    for (const category of content['clothing.categories'] ?? []) {
      const existing = clothing.categories.find(item => item.value === category.value);
      if (existing) {
        if (existing.label !== category.label) throw modError(id + ' 的服装分类同名但显示名称不同 ' + category.value);
        categorySources.get(category.value)?.add(id);
      } else {
        if (clothing.categories.length >= 64) throw modError('服装分类合计最多 64 个');
        categorySources.set(category.value, new Set([id]));
        clothing.categories.push({ ...category, count: 0 });
      }
    }
    function checkCategories(names) {
      for (const name of names) {
        const providers = categorySources.get(name);
        if (providers === null) continue;
        if (!providers || ![...providers].some(owner => owner === id || Object.hasOwn(manifest.dependencies ?? {}, owner))) {
          throw modError(id + ' 使用的服装分类「' + name + '」需要在包内或必需前置中声明');
        }
      }
    }
    for (const entry of content['clothing.entries'] ?? []) {
      checkCategories(entry.categories);
      if (byTag.has(entry.tag)) throw modError(`${id} 的服装标签 ${entry.tag} 已存在。修改旧标签请用 patches`);
      const item = { subcategories: [], ...entry, kind: 'outfit', modId: id };
      clothing.entries.push(item);
      byTag.set(item.tag, item);
      targets.set(`clothing.${item.tag}`, item);
      owners.set(`clothing.${item.tag}`, id);
    }
    for (const entry of content['studio.backgrounds'] ?? []) {
      const item = { ...entry, id: `mod.${id}.${entry.id}`, modId: id };
      backgrounds.entries.push(item);
      backgroundById.set(item.id, item);
      targets.set('background.' + item.id, item);
      owners.set('background.' + item.id, id);
    }
    for (const { target, field, value } of manifest.patches ?? []) {
      if (field === 'categories' || target === 'catalog.clothing') checkCategories(value);
      const record = targets.get(target);
      if (!record) throw modError(`${id} 找不到修改目标 ${target}，请检查版本和前置`);
      const owner = owners.get(target);
      if (owner && owner !== id && !Object.hasOwn(manifest.dependencies ?? {}, owner)) {
        throw modError(`${id} 修改了 ${owner} 的内容，请声明该前置`);
      }
      const path = `${target}/${field}`;
      if (!edits.has(path)) edits.set(path, { target, field, original: record[field] ?? null, writes: [] });
      edits.get(path).writes.push({ id, value });
    }
  }
  if (prompts.length > 128 ||
      lore.reduce((n, pack) => n + Object.keys(pack.entries).length, 0) > 256) {
    throw modError('启用内容超出上限（128 条对话提示或 256 条世界书词条）');
  }
  const changes = [...edits.values()];
  if (backgrounds.entries.length - baseBackgrounds.entries.length > 256) {
    throw modError('最多同时启用 256 个新增照相馆背景');
  }
  // Apply each field independently. A pin survives disabling its package, while
  // an unavailable writer immediately falls back to the normal order.
  for (const edit of changes) {
    const owner = pins.get(edit.target + '/' + edit.field);
    const chosen = edit.writes.find(write => write.id === owner);
    const winner = chosen ?? edit.writes.at(-1);
    const record = targets.get(edit.target);
    edit.pinned = owner ?? null;
    edit.winner = winner.id;
    record[edit.field] = winner.value;
    if (edit.target.startsWith('background.')) (record.modFields ??= {})[edit.field] = winner.id;
  }
  if (edits.has('catalog.clothing/order')) {
    const priority = new Map(categoryOrder.order.map((value, index) => [value, index]));
    clothing.categories.sort((a, b) => (priority.get(a.value) ?? Infinity) - (priority.get(b.value) ?? Infinity));
  }
  if (byTag.size !== baseClothing.entries.length || changes.some(edit => edit.field === 'categories')) {
    const counts = new Map();
    for (const entry of clothing.entries) for (const name of entry.categories) counts.set(name, (counts.get(name) ?? 0) + 1);
    for (const category of clothing.categories) category.count = counts.get(category.value) ?? 0;
  }
  const conflicts = changes.filter(edit => new Set(edit.writes.map(write => JSON.stringify(write.value))).size > 1);
  const mods = items.map(({ manifest: m, enabled, worldId = null, muted = [], localSource }) => ({
    id: m.id, name: m.name, version: m.version, author: m.author, description: m.description,
    enabled, worldId, muted, active: order.includes(m.id), blocked: blocked.get(m.id) ?? null,
    dependencies: m.dependencies ?? {}, loadAfter: m.loadAfter ?? [], conflicts: m.conflicts ?? [],
    sha256: digest(m), localSource,
    counts: Object.fromEntries(Object.entries(m.contributes ?? {}).map(([k, v]) => [k, v.length])),
    patches: m.patches?.length ?? 0,
  }));
  return { summary: { mods, order, changes, conflicts }, theme, clothing, byTag, backgrounds, backgroundById,
    prompts, lore };
}
