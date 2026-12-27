import { randomUUID } from 'node:crypto';
import { approvedCode, codeParts, MAX_EXTENSIONS } from './codeSpec.js';
import { startInstance } from './codeInstance.js';
import { publishCode } from './codeBus.js';
import { loadOrder } from './resolver.js';
import { modError } from './schema.js';
import { codeShelf, localAuthority } from './localLibrary.js';
import { createCodeLayouts } from './codeLayouts.js';

// Ordinary installs trust exact bytes. Development reloads also require a
// matching local grant for the same directory and currently installed digest.
// A database snapshot, uploaded bundle or UI switch by itself cannot run code.
export async function createCodeHost(db, approvals, host = {}, runtime = null) {
  if (process.env.LINSHE_DISABLE_MODS === '1') return null;
  if (approvals.length > MAX_EXTENSIONS) throw Error(`一次最多登记 ${MAX_EXTENSIONS} 个代码扩展`);
  let records = new Map();
  const authority = localAuthority(host.sandbox ? null : host.libraryDir);
  const refused = [];
  // Scan all tickets first. A broken or replaced file cannot execute even when
  // one of the other, independent programs is valid.
  for (const [index, ticket] of approvals.entries()) {
    try {
      const pack = await approvedCode(ticket);
      const id = pack.manifest.id;
      if (records.has(id)) throw Error('扩展 ID 重复 ' + id);
      records.set(id, { pack, manifest: pack.manifest, approved: true, enabled: false, errors: 0 });
    } catch (err) {
      refused.push(index + 1);
      console.warn('[mods] 未登记第 %d 项', index + 1, err.message);
    }
  }
  db.exec(`CREATE TABLE IF NOT EXISTS mod_code_data (
    id TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY(id,key)
  );
  CREATE TABLE IF NOT EXISTS mod_code_switches (
    id TEXT PRIMARY KEY, sha256 TEXT NOT NULL, enabled INTEGER NOT NULL
  );`);
  const preference = db.prepare('SELECT enabled FROM mod_code_switches WHERE id=? AND sha256=?');
  const persist = db.prepare('INSERT OR REPLACE INTO mod_code_switches(id,sha256,enabled) VALUES(?,?,?)');
  const erase = db.prepare('DELETE FROM mod_code_data WHERE id=?');
  const shelf = codeShelf(db);
  const layouts = createCodeLayouts(db);
  await shelf.load(records, authority, refused);
  for (const [id, row] of records) row.enabled = preference.get(id, row.pack.sha256)?.enabled !== 0;

  let revision = randomUUID(), busy = false, closed = false, active = [];
  const planFor = rows => loadOrder([...rows].map(row => ({ manifest: row.manifest, enabled: row.enabled && row.approved })));
  function syncBus() { publishCode(active.map(id => records.get(id).instance)); }
  function stop(id) {
    const row = records.get(id);
    row.instance?.stop();
    row.instance = null;
  }
  function stopAll() {
    closed = true;
    publishCode([]);
    for (const id of active.slice().reverse()) stop(id);
    active = [];
  }
  async function reconcile({ order, blocked }) {
    for (const id of active.slice().reverse()) if (!order.includes(id)) stop(id);
    active = active.filter(id => order.includes(id));
    syncBus();
    for (const [id, row] of records) row.blocked = row.approved ? blocked.get(id) : '等待本机授权';
    const next = [];
    for (const id of order) {
      const row = records.get(id);
      const missing = Object.keys(row.manifest.dependencies ?? {}).find(dep => !next.includes(dep));
      if (missing) { row.blocked = '前置未启动 ' + missing; stop(id); continue; }
      if (!row.instance) {
        const fail = (stage, error) => {
          row.errors++;
          row.lastError = stage;
          console.warn('[mods]', id, stage, String(error?.message ?? '失败').slice(0, 250));
        };
        try { row.instance = await startInstance(row.pack, db, host, fail, runtime); }
        catch (err) {
          fail('activate', err);
          row.blocked = '启动失败，查看本机日志后再重试';
          continue;
        }
      }
      if (closed) { stop(id); return; }
      next.push(id);
      // Keep new instances reachable for shutdown even during async activation.
      if (!active.includes(id)) active.push(id);
    }
    active = next;
    syncBus();
  }

  function view() {
    return { revision, refused, order: active.slice(),
      entries: [...records.values()].map(({ pack, enabled, approved, library, localSource, blocked, instance, errors, lastError }) => ({
        ...pack.manifest, sha256: pack.sha256, enabled, blocked, errors, lastError,
        approved, library: !!library, localSource,
        ...codeParts(pack), token: instance?.token,
        filters: [...(instance?.filters.keys() ?? [])], events: [...(instance?.events.keys() ?? [])],
        methods: instance?.methods ?? [], provides: [...(instance?.providers.keys() ?? [])],
        hooks: [...(instance?.hooks ?? [])],
        layers: [...(instance?.layers.keys() ?? [])],
      })) };
  }
  function current(id, token) {
    const row = records.get(id);
    if (!closed && token && row?.instance?.token === token) return row;
    throw modError('扩展已停用或已变更，请刷新', 409);
  }
  async function edit(command) {
    if (closed || busy || command?.revision !== revision) throw modError('扩展清单已变化，请刷新', 409);
    if (['saveLayout', 'removeLayout'].includes(command.action)) return layouts.edit(command, records);
    if (command.action === 'previewLayout' || command.action === 'applyLayout') {
      const plan = layouts.plan(command, records, active, planFor);
      if (command.action === 'previewLayout') return plan.preview;
      if (command.expect !== plan.preview.expect) throw modError('组合已变化，请重新预览', 409);
      if (!plan.preview.changed) throw modError('本机正在使用这套组合');
      busy = true;
      try {
        atomic(() => plan.write(persist));
        records = plan.proposed;
        revision = randomUUID();
        await reconcile(plan.next);
        return view();
      } finally { busy = false; }
    }
    if (['approve', 'revoke', 'remove', 'switchMany'].includes(command.action)) return editMany(command);
    const row = records.get(command.id);
    if (!row) throw modError('扩展未登记', 404);
    busy = true;
    try {
      if (command.action === 'clear') {
        if (row.enabled) throw modError('请先停用扩展');
        erase.run(row.manifest.id);
      } else if (command.action === 'enable' && typeof command.enabled === 'boolean') {
        const next = [...records.values()].map(item => item === row ? { ...item, enabled: command.enabled } : item);
        if (!row.approved) throw modError('请先在本机核对并授权');
        const plan = planFor(next);
        persist.run(row.manifest.id, row.pack.sha256, Number(command.enabled));
        row.enabled = command.enabled;
        await reconcile(plan);
      } else throw modError('不支持的扩展管理操作');
      revision = randomUUID();
      return view();
    } finally { busy = false; }
  }

  function selection(ids) {
    if (!Array.isArray(ids) || !ids.length || ids.length > MAX_EXTENSIONS || new Set(ids).size !== ids.length ||
        !ids.every(id => records.has(id))) throw modError('请核对当前选择的扩展');
    return ids.map(id => [id, records.get(id).pack.sha256]);
  }
  function atomic(fn) {
    db.exec('SAVEPOINT mod_library_change');
    try { fn(); db.exec('RELEASE mod_library_change'); }
    catch (error) {
      db.exec('ROLLBACK TO mod_library_change');
      db.exec('RELEASE mod_library_change');
      throw error;
    }
  }
  async function editMany(command) {
    const { action, ids } = command;
    const entries = selection(ids);
    const selected = ids.map(id => records.get(id));
    if (action !== 'switchMany' && selected.some(row => !row.library)) throw modError('启动参数登记的扩展请从启动参数移除');
    if (action === 'approve' && selected.some(row => row.approved)) throw modError('请选择未授权的扩展');
    const proposed = new Map(records);
    for (const id of ids) {
      const row = records.get(id);
      if (action === 'remove') {
        if (row.instance) throw modError('请先停用要移除的扩展');
        proposed.delete(id);
      } else if (action === 'switchMany') {
        if (!row.approved || typeof command.enabled !== 'boolean') throw modError('只可切换已授权的扩展');
        proposed.set(id, { ...row, enabled: command.enabled });
      } else {
        proposed.set(id, { ...row, approved: action === 'approve', localSource: undefined });
      }
    }
    const next = planFor(proposed.values());
    busy = true;
    try {
      if (action === 'approve') authority.approve(entries);
      if (['revoke','remove'].includes(action)) authority.revoke(ids);
      if (action === 'switchMany') atomic(() => {
        for (const [id, sha] of entries) persist.run(id, sha, Number(command.enabled));
      });
      if (action === 'remove') atomic(() => { for (const id of ids) shelf.remove(id); });
      records = proposed;
      revision = randomUUID();
      await reconcile(next);
      return view();
    } finally { busy = false; }
  }
  function inspect(id) {
    const pack = records.get(id)?.pack;
    if (!pack) throw modError('找不到扩展', 404);
    return { manifest: pack.manifest, sha256: pack.sha256,
      sources: Object.entries(pack.files).map(([name, bytes]) => ({ name, size: bytes.length, text: Buffer.from(bytes).toString('utf8') })) };
  }
  function snapshot(ids, personal) {
    const selected = new Set(ids);
    if (selected.size !== ids.length || ids.some(id => !records.has(id))) throw modError('找不到选择的扩展');
    return [...records].filter(([id]) => selected.has(id)).map(([, row]) => ({
      pack: row.pack, enabled: row.enabled, settings: personal ? shelf.settings(row.pack) : undefined,
    }));
  }
  function planImport(incoming, { codeRevision, restore, updateOnly, settingsMode = 'keep', localSource, reloadLocal = false }) {
    if (closed || busy || revision !== codeRevision) throw modError('扩展清单已变化，请重新预览', 409);
    if (!['keep', 'merge', 'replace'].includes(settingsMode)) throw modError('请选择偏好合并方式');
    const proposed = new Map(records);
    const changed = [], settings = [], stops = [], plans = [];
    for (const { pack, enabled, settings: data, source } of incoming) {
      const { id } = pack.manifest;
      const prior = records.get(id);
      const directory = reloadLocal ? source : localSource;
      if (reloadLocal && (!directory || !prior?.approved || !prior.library || prior.localSource !== directory
          || authority.source(prior.pack) !== directory || prior.enabled !== enabled)) {
        throw modError('本地开发来源已变化，请重新确认 ' + id, 409);
      }
      const same = prior?.pack.sha256 === pack.sha256 && (!directory || prior.localSource === directory);
      const pref = restore && data ? shelf.planSettings(pack, data, settingsMode) : null;
      if (pref) plans.push(pref);
      const restoring = pref && Object.keys(pref.values).length;
      if (!reloadLocal && prior?.instance && (!same || restoring)) stops.push(id);
      if (restoring) settings.push([id, pref.values]);
      if (same) continue; // Importing a file never re-enables a known program.
      if (prior && !prior.library) throw modError('启动参数已固定 ' + id + '，请先移除相应启动参数');
      changed.push(id);
      if (!updateOnly) proposed.delete(id);
      proposed.set(id, { pack, manifest: pack.manifest, library: true, approved: true, enabled, errors: 0,
        localSource: directory });
    }
    if (proposed.size > MAX_EXTENSIONS) throw modError(`最多登记 ${MAX_EXTENSIONS} 个扩展`);
    const preview = planFor(proposed.values());
    const paused = stops.length ? planFor([...records.values()].map(row =>
      stops.includes(row.manifest.id) ? { ...row, enabled: false } : row)) : null;
    const dependents = paused ? active.filter(id => !stops.includes(id) && !paused.order.includes(id)) : [];
    const save = changed.length ? shelf.plan(proposed) : null;
    return { changed, stops, dependents, settings: settings.map(([id, data]) => ({ id, keys: Object.keys(data) })),
      preferences: plans.map(p => p.counts), before: plans.map(p => p.before),
      order: preview.order, blocked: [...preview.blocked],
      async commit(content) {
        if (closed || busy || revision !== codeRevision) throw modError('请重新预览', 409);
        if (stops.length) throw modError('请先停用 ' + stops.join('、') + ' 并重新预览', 409);
        busy = true;
        try {
          atomic(() => {
            for (const plan of plans) plan.check();
            content.write();
            save?.();
            const approvals = changed.map(id => {
              const row = proposed.get(id);
              persist.run(id, row.pack.sha256, Number(row.enabled));
              return [id, row.pack.sha256, row.localSource];
            });
            for (const pair of settings) shelf.applySettings(...pair);
            // Only the reviewed, selected bytes get a local grant. A failed
            // allowlist write rolls back the entire database change.
            if (approvals.length) authority.approve(approvals);
          });
          if (reloadLocal && changed.length) {
            // Stop the old instances only after validation and commit. A new
            // instance token invalidates old RPCs and remounts browser code.
            for (const id of active.slice().reverse()) if (changed.includes(id)) stop(id);
            active = active.filter(id => !changed.includes(id));
            syncBus();
          }
          if (changed.length || settings.length) {
            records = proposed;
            revision = randomUUID();
          }
          content.publish();
          // Never run extension code during preview or inside the savepoint.
          if (changed.length) await reconcile(preview);
        } finally { busy = false; }
      },
    };
  }
  let plan;
  try { plan = planFor(records.values()); }
  catch (error) {
    for (const row of records.values()) { row.enabled = false; row.blocked = error.message; }
    console.warn('[mods] 代码扩展组合无法启动', error.message);
  }
  if (plan) await reconcile(plan);
  function manage(id, command) {
    const row = records.get(id);
    if (!runtime || !row?.pack.server) throw modError('当前环境未提供正式宿主服务', 404);
    if (closed || busy || (command && command.sha256 !== row.pack.sha256)) throw modError('扩展已变更，请刷新', 409);
    return runtime.manage(row.pack, command);
  }
  return { view, current, edit, inspect, snapshot, planImport, stopAll, layouts: layouts.read, manage };
}
