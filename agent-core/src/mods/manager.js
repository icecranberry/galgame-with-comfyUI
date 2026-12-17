import { resolveMods } from './resolver.js';
import { digest, MAX_MODS, modError, validateMod } from './schema.js';
import { publishMods } from './runtime.js';
import { createGithubOrigins } from './githubOrigins.js';

const stale = () => modError('Mod 清单已在其他窗口变化，请刷新后再试', 409);
const encode = items => JSON.stringify(items);

function updatePins(row, manifest) {
  if (!row.pins?.length) return;
  const old = row.pins.map(i => row.manifest.patches[i]);
  const pins = [];
  for (const [index, patch] of (manifest.patches ?? []).entries()) {
    if (old.some(p => p.target === patch.target && p.field === patch.field)) pins.push(index);
  }
  return pins.length ? pins : undefined;
}

function install(items, command, reloadLocal = false) {
  // Verify the combined result only after all incoming packages are present:
  // e.g. a library and its dependent patch can be upgraded together.
  const batch = command.action === 'installMany';
  const incoming = batch ? command.packages : [command];
  if (!Array.isArray(incoming) || !incoming.length || incoming.length > MAX_MODS) throw modError(`请一次选择 1–${MAX_MODS} 个包`);
  if (command.enabled != null && typeof command.enabled !== 'boolean') throw modError('启用状态无效');
  const next = new Map(items.map(row => [row.manifest.id, row]));
  const seen = new Set();
  let changed = false;
  for (const request of incoming) {
    const manifest = validateMod(request?.manifest);
    const { id } = manifest;
    if (seen.has(id)) throw modError(`一次只能导入一个 ${id} 版本`);
    seen.add(id);
    const existing = next.get(id);
    if (existing && digest(existing.manifest) === digest(manifest)) continue;
    if (existing && request.replace !== true) throw modError(`${id} 已安装，确认替换后才能更新`, 409);
    if (!existing && request.replace === true) throw stale();
    const keys = new Set((manifest.contributes?.['lorebook.entries'] ?? []).map(entry => entry.id));
    const muted = existing?.muted?.filter(key => keys.has(key));
    next.set(id, existing ? {
      ...existing, manifest, pins: updatePins(existing, manifest), muted: muted?.length ? muted : undefined,
      localSource: reloadLocal ? existing.localSource : undefined,
      worldId: keys.size ? existing.worldId : undefined,
    } : { manifest, enabled: command.enabled !== false });
    changed = true;
  }
  if (!changed) throw modError('已安装完全相同的内容');
  return [...next.values()];
}

function transform(items, command, db, summary) {
  const { action, id } = command;
  if (action === 'disableAll') return items.map(row => ({ ...row, enabled: false }));
  if (action === 'install' || action === 'installMany') return install(items, command);
  if (action === 'prefer') {
    const { target, field } = command;
    const change = summary.changes.find(edit => edit.target === target && edit.field === field);
    if (!change || (id !== null && !change.writes.some(write => write.id === id))) throw modError('此字段来源已不可用');
    return items.map(row => {
      const index = row.manifest.patches?.findIndex(p => p.target === target && p.field === field) ?? -1;
      if (index < 0) return row;
      const pins = (row.pins ?? []).filter(n => n !== index);
      if (row.manifest.id === id) pins.push(index);
      return { ...row, pins: pins.length ? pins.sort((a,b) => a-b) : undefined };
    });
  }
  const index = items.findIndex(row => row.manifest.id === id);
  if (index === -1) throw modError('找不到已安装的 Mod', 404);
  const row = items[index];
  const next = items.slice();
  switch (action) {
    case 'remove':
      next.splice(index, 1);
      break;
    case 'enable':
      if (typeof command.enabled !== 'boolean') throw modError('请指定是否启用');
      next[index] = { ...row, enabled: command.enabled };
      break;
    case 'scope':
      if (!row.manifest.contributes?.['lorebook.entries']) throw modError('该包没有世界书内容');
      if (command.worldId !== null && (!Number.isSafeInteger(command.worldId) ||
          !db.prepare('SELECT 1 FROM world_settings WHERE id=?').get(command.worldId))) throw modError('找不到所选世界观');
      next[index] = { ...row, worldId: command.worldId };
      if (command.muted !== undefined) {
        if (!Array.isArray(command.muted) || command.muted.length > 48 ||
            command.muted.some(key => typeof key !== 'string')) throw modError('请检查关闭的词条列表');
        next[index].muted = command.muted.length ? [...command.muted].sort() : undefined;
      }
      break;
    case 'move':
      if (!Number.isInteger(command.to) || command.to < 0 || command.to >= items.length) throw modError('排序位置无效');
      next.splice(index, 1);
      next.splice(command.to, 0, row);
      break;
    default: throw modError('无法识别的 Mod 操作');
  }
  return next;
}

export function createModManager(db, { safeMode = process.env.LINSHE_DISABLE_MODS === '1', publish = publishMods } = {}) {
  // Store data-only packages and the last known loadout in one atomic row. A
  // crash cannot leave a half-installed package or a dangling path on disk.
  db.exec(`CREATE TABLE IF NOT EXISTS mod_loadout (
    id INTEGER PRIMARY KEY CHECK(id=1), revision INTEGER NOT NULL,
    current_json TEXT NOT NULL, previous_json TEXT
  );
  INSERT OR IGNORE INTO mod_loadout(id, revision, current_json) VALUES(1,0,'[]');`);
  const read = db.prepare('SELECT * FROM mod_loadout WHERE id=1');
  const origins = createGithubOrigins(db);
  const revision = db.prepare('SELECT revision FROM mod_loadout WHERE id=1');
  const update = db.prepare(`UPDATE mod_loadout SET previous_json=current_json,
    current_json=?,revision=revision+1 WHERE id=1 AND revision=?`);
  const refresh = db.prepare('UPDATE mod_loadout SET current_json=?,revision=revision+1 WHERE id=1 AND revision=?');
  let state, items, compiled, startupError;
  function reload() {
    state = read.get();
    startupError = null;
    try {
      items = JSON.parse(state.current_json);
      compiled = resolveMods(items);
    } catch (err) {
      startupError = `Mod 清单无法加载，已按原版启动。${err.message}`;
      items = [];
      compiled = resolveMods([]);
    }
    publish(safeMode ? resolveMods([]) : compiled);
  }
  reload();

  function view() {
    if (revision.get().revision !== state.revision) reload();
    return { ...compiled.summary, safeMode, startupError, revision: state.revision, canUndo: state.previous_json != null,
      worlds: db.prepare('SELECT id, name, is_active AS active FROM world_settings ORDER BY sort_order,id').all() };
  }
  function prepare(command) {
    if (!command || command.revision !== state.revision) throw stale();
    if (safeMode) throw modError('安全模式下禁止修改，退出安全模式后重试', 403);
    if (startupError && !['undo', 'reset'].includes(command.action)) throw modError(startupError);
    let next;
    if (command.action === 'undo') {
      if (state.previous_json == null) throw modError('没有可恢复的配置');
      try { next = JSON.parse(state.previous_json); } catch { throw modError('上一份清单无法解析'); }
    } else if (startupError && command.action === 'reset') {
      next = [];
    } else {
      next = transform(items, command, db, compiled.summary);
    }
    const result = resolveMods(next);
    // A replacement must not silently remove another working package from play.
    if (command.action === 'install' || command.action === 'installMany') {
      const lost = compiled.summary.order.filter(id => !result.summary.order.includes(id));
      if (lost.length) throw modError(`更新会中断 ${lost.join('、')}，请先处理前置依赖或停用受影响的包`);
    }
    return { next, result };
  }
  function apply(command) {
    const { next, result } = prepare(command);
    if (encode(next) === state.current_json) throw modError('配置没有变化');
    if (!update.run(encode(next), state.revision).changes) { reload(); throw stale(); }
    state = read.get();
    items = next;
    compiled = result;
    startupError = null;
    publish(compiled);
    return view();
  }
  // Keep unselected packages installed. An imported pin for the same field
  // replaces its previous owner, and never clears pins on unrelated fields.
  function planContent(incoming, { revision, restore, suspendOthers, updateOnly, localSource, reloadLocal = false }) {
    const before = view();
    if (before.revision !== revision) throw stale();
    if (safeMode || startupError) throw modError('当前不能导入 Mod', 403);
    const selected = new Set(incoming.map(entry => entry.manifest.id));
    const byId = new Map(items.map(entry => [entry.manifest.id, entry]));
    const imported = incoming.map(entry => {
      const { manifest, enabled, pins } = entry;
      validateMod(manifest);
      const prev = byId.get(manifest.id);
      if (reloadLocal && (!entry.source || prev?.localSource !== entry.source)) throw stale();
      const keys = new Set((manifest.contributes?.['lorebook.entries'] ?? []).map(item => item.id));
      const worldId = restore ? entry.worldId : prev?.worldId;
      const muted = restore ? entry.muted : prev?.muted?.filter(id => keys.has(id));
      if (restore && worldId != null && !before.worlds.some(w => w.id === worldId && w.name === entry.worldName)) {
        throw modError(manifest.name + ' 的世界观与本机不符，请关闭「恢复世界观绑定和词条选择」后手动绑定');
      }
      return { manifest, enabled, pins, localSource, ...keys.size ? { worldId, muted } : {} };
    });
    const incomingPins = new Set();
    for (const item of imported) {
      if (item.pins !== undefined && !Array.isArray(item.pins)) throw modError('请检查字段选择');
      for (const pin of item.pins ?? []) {
        const patch = item.manifest.patches?.[pin];
        if (!Number.isInteger(pin) || !patch) throw modError('请检查字段来源');
        incomingPins.add(patch.target + '/' + patch.field);
      }
    }
    const remaining = items.filter(row => !selected.has(row.manifest.id)).map(row => {
      const pins = row.pins?.filter(index => {
        const patch = row.manifest.patches[index];
        return !incomingPins.has(patch.target + '/' + patch.field);
      });
      return { ...row, enabled: suspendOthers ? false : row.enabled, pins: pins?.length ? pins : undefined };
    });
    // An update keeps the local positions, switches and source pins. Re-map a
    // pin by target/field if the corresponding patch moved within a manifest.
    const next = !incoming.length ? items : updateOnly
      ? install(items, { action: 'installMany', packages: imported.map(({ manifest }) => ({ manifest, replace: true })) }, reloadLocal)
      : [...remaining, ...imported];
    const result = resolveMods(next);
    const encoded = encode(next);
    const changed = encoded !== state.current_json;
    const writeLoadout = reloadLocal ? refresh : update;
    const previous = state;
    return { summary: result.summary, changed,
      // Runs synchronously inside the caller's SQLite savepoint. Publish once
      // the code library and the content row have both committed.
      write() {
        if (state !== previous || (changed && !writeLoadout.run(encoded, revision).changes)) throw stale();
      },
      publish() { if (changed) reload(); },
    };
  }
  function snapshot() {
    const { worlds } = view();
    return items.map(row => ({ ...row, worldName: worlds.find(w => w.id === row.worldId)?.name }));
  }
  return { view, apply, planContent, snapshot, origins, preview: command => prepare(command).result.summary,
    manifest: id => items.find(row => row.manifest.id === id)?.manifest,
  };
}
