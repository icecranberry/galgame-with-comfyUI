import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileLimit, readCodeZip, MAX_EXTENSIONS } from './codeSpec.js';
import { extensionBytes, settingsFor } from './collection.js';
import { modError, digest } from './schema.js';

// Only a confirmed local install or an explicit re-approval can update this
// per-installation allowlist. It is never populated from a database or backup.
export function localAuthority(directory) {
  const filename = directory && path.join(directory, 'approved.json');
  let allowed = new Map();
  if (directory && fs.existsSync(filename)) {
    try {
      const stat = fs.lstatSync(filename);
      if (!stat.isFile() || stat.size > 65536) throw Error();
      const records = JSON.parse(fs.readFileSync(filename, 'utf8'));
      if (records.format !== 'linshe-local-approvals/1') throw Error();
      // The optional third column binds an explicitly enabled development
      // directory. Old grants and ordinary downloads only trust one digest.
      allowed = new Map(records.entries.map(([id, sha, source]) => [id, { sha, source }]));
    } catch { console.warn('[mods] 无法核对本机授权，导入的扩展需重新确认'); }
  }
  function write(file, content) {
    if (!directory) return;
    fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
    if (fs.lstatSync(directory).isSymbolicLink()) throw modError('本机授权目录不能是链接');
    const temp = path.join(directory, '.' + randomUUID() + '.tmp');
    try {
      fs.writeFileSync(temp, content, { flag: 'wx', mode: 0o600 });
      fs.renameSync(temp, file);
    } catch {
      try { fs.unlinkSync(temp); } catch { /* no temp */ }
      throw modError('本机授权目录无法写入，请检查权限');
    }
  }
  function save(entries) {
    const rows = [...entries].map(([id, { sha, source }]) => source ? [id, sha, source] : [id, sha]);
    const data = JSON.stringify({ format: 'linshe-local-approvals/1', entries: rows });
    if (Buffer.byteLength(data) > 65536) throw modError('本机授权数量过多');
    write(filename, data);
    allowed = entries;
  }
  function approve(entries) {
    const next = new Map(allowed);
    for (const [id, sha, source] of entries) next.set(id, { sha, source });
    save(next);
  }
  function revoke(ids) {
    const next = new Map(allowed);
    for (const id of ids) next.delete(id);
    if (next.size !== allowed.size) save(next);
  }
  const permits = pack => allowed.get(pack.manifest.id)?.sha === pack.sha256;
  return { approve, revoke, permits, source: pack => permits(pack) ? allowed.get(pack.manifest.id).source : undefined };
}

export function codeShelf(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS mod_code_library (
    id TEXT PRIMARY KEY, position INTEGER NOT NULL, sha256 TEXT NOT NULL, archive BLOB NOT NULL
  )`);
  const list = db.prepare('SELECT id,sha256,length(archive) AS bytes FROM mod_code_library ORDER BY position, id LIMIT ?');
  const get = db.prepare('SELECT archive FROM mod_code_library WHERE id=? AND length(archive)<=?');
  const put = db.prepare('INSERT OR REPLACE INTO mod_code_library(id,position,sha256,archive) VALUES(?,?,?,?)');
  const del = db.prepare('DELETE FROM mod_code_library WHERE id=?');
  const setting = db.prepare('SELECT value FROM mod_code_data WHERE id=? AND key=?');
  const restore = db.prepare('INSERT OR REPLACE INTO mod_code_data(id,key,value) VALUES(?,?,?)');
  async function load(records, authority, refused) {
    let bytes = 0;
    // Read one extra row so an over-capacity library is reported on startup.
    for (const row of list.all(MAX_EXTENSIONS + 1)) {
      if (records.has(row.id)) continue; // An explicit CLI pin always wins.
      try {
        if (records.size >= MAX_EXTENSIONS || row.bytes > fileLimit || (bytes += row.bytes) > 32 * 1024 * 1024) throw Error();
        const pack = await readCodeZip(get.get(row.id, fileLimit).archive);
        if (pack.manifest.id !== row.id || pack.sha256 !== row.sha256) throw Error();
        records.set(row.id, { pack, manifest: pack.manifest, library: true, approved: authority.permits(pack),
          localSource: authority.source(pack), errors: 0 });
      } catch { refused.push('本机库 ' + (refused.length + 1)); }
    }
  }
  function plan(next) {
    const rows = [];
    let total = 0;
    for (const [id, row] of next) {
      if (!row.library) continue;
      const archive = extensionBytes(row.pack);
      if (archive.length > fileLimit || (total += archive.length) > 32 * 1024 * 1024) throw modError('扩展库超过大小限制，请分批整理');
      rows.push([id, rows.length, row.pack.sha256, archive]);
    }
    return () => { for (const row of rows) put.run(...row); };
  }
  function settings(pack) {
    const values = {};
    for (const key of pack.manifest.backupKeys ?? []) {
      const saved = setting.get(pack.manifest.id, key);
      if (saved) values[key] = JSON.parse(saved.value);
    }
    return Object.keys(values).length ? values : undefined;
  }
  // Only explicitly declared maps are split into records. Ordinary objects
  // such as a clock configuration must be restored as one coherent value.
  function planSettings(pack, data, mode) {
    const { id, backupMaps = [] } = pack.manifest;
    const values = {};
    const checks = [];
    const counts = { id, added: 0, kept: 0, replaced: 0, removed: 0 };
    for (const [key, incoming] of Object.entries(settingsFor(pack, data))) {
      const original = setting.get(id, key)?.value;
      checks.push([key, original]);
      const local = original === undefined ? undefined : JSON.parse(original);
      if (backupMaps.includes(key) && (local === undefined ||
          (local && typeof local === 'object' && !Array.isArray(local)))) {
        const records = new Map(Object.entries(local ?? {}));
        if (mode === 'replace') {
          for (const name of records.keys()) {
            if (!Object.hasOwn(incoming, name)) { records.delete(name); counts.removed++; }
          }
        }
        for (const [name, record] of Object.entries(incoming)) {
          if (!records.has(name)) counts.added++;
          else if (JSON.stringify(records.get(name)) === JSON.stringify(record)) continue;
          else if (mode === 'keep') { counts.kept++; continue; }
          else counts.replaced++;
          records.set(name, record);
        }
        const next = Object.fromEntries(records);
        if (JSON.stringify(next) !== original) values[key] = next;
      } else if (JSON.stringify(incoming) !== original) {
        if (original === undefined) counts.added++;
        else if (mode === 'keep') { counts.kept++; continue; }
        else counts.replaced++;
        values[key] = incoming;
      }
    }
    const fingerprint = () => digest(checks.map(([key]) => [key, setting.get(id, key)?.value]));
    const before = digest(checks);
    return { id, counts, values: settingsFor(pack, values), before,
      check() { if (before !== fingerprint()) throw modError('本机偏好已更改，请重新预览', 409); } };
  }
  function applySettings(id, values) {
    for (const [key, value] of Object.entries(values ?? {})) restore.run(id, key, JSON.stringify(value));
  }
  return { load, plan, settings, planSettings, applySettings, remove: id => del.run(id) };
}
