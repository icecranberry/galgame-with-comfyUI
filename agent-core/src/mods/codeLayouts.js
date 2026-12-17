import { randomUUID } from 'node:crypto';
import { digest, modError } from './schema.js';
import { MAX_EXTENSIONS } from './codeSpec.js';

// A local layout stores identities and switches only. Reading a layout does not
// grant permission, add packages, mutate preferences, or activate any program.
export function createCodeLayouts(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS mod_code_layouts (
    id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, created INTEGER NOT NULL, entries TEXT NOT NULL
  )`);
  const list = db.prepare('SELECT id,name,created,entries FROM mod_code_layouts ORDER BY created DESC,id LIMIT 16');
  const save = db.prepare('INSERT INTO mod_code_layouts(id,name,created,entries) VALUES (?,?,?,?)');
  const remove = db.prepare('DELETE FROM mod_code_layouts WHERE id=?');
  const move = db.prepare('UPDATE mod_code_library SET position=? WHERE id=? AND sha256=?');
  function read() {
    return list.all().map(row => ({ ...row, entries: JSON.parse(row.entries) }));
  }
  function edit(command, records) {
    if (command.action === 'saveLayout') {
      const name = typeof command.name === 'string' ? command.name.trim() : '';
      if (!name || name.length > 40 || /[\x00-\x1F\x7F]/.test(name)) throw modError('请输入 1 至 40 字的组合名');
      const existing = read();
      if (existing.length >= 16) throw modError('最多保存 16 套扩展组合，请先删除不需要的组合');
      if (existing.some(item => item.name === name)) throw modError('已有同名组合，请换个名字');
      const entries = [...records].filter(([, row]) => row.library).map(([id, row]) =>
        ({ id, sha256: row.pack.sha256, enabled: row.enabled }));
      if (!entries.length) throw modError('本机库还没有扩展');
      save.run(randomUUID(), name, Date.now(), JSON.stringify(entries));
    } else if (command.action === 'removeLayout') {
      if (typeof command.id !== 'string' || !remove.run(command.id).changes) throw modError('组合已不存在，请刷新', 409);
    } else throw modError('不支持的组合操作');
    return read();
  }
  function plan({ revision, entries }, records, active, planFor) {
    const pinned = [...records].filter(([, row]) => !row.library);
    const proposed = new Map(pinned);
    if (!Array.isArray(entries) || !entries.length || entries.length > MAX_EXTENSIONS ||
        entries.length !== records.size - pinned.length) throw modError('请重新核对本机扩展列表', 409);
    const normalized = [];
    for (const item of entries) {
      const row = records.get(item?.id);
      if (!row?.library || proposed.has(item.id) || row.pack.sha256 !== item.sha256 || typeof item.enabled !== 'boolean') {
        throw modError('扩展缺失、重复或版本已变，请重新核对', 409);
      }
      if (!row.approved && row.enabled !== item.enabled) throw modError('不能通过组合切换待授权扩展');
      proposed.set(item.id, item.enabled === row.enabled ? row : { ...row, enabled: item.enabled });
      normalized.push({ id: item.id, sha256: item.sha256, enabled: item.enabled });
    }
    const next = planFor(proposed.values());
    const order = [...records.keys()].slice(pinned.length);
    const changed = normalized.some((item, index) =>
      item.id !== order[index] || item.enabled !== records.get(item.id).enabled);
    const summary = {
      changed, order: next.order, blocked: [...next.blocked],
      starts: next.order.filter(id => !active.includes(id)),
      stops: active.filter(id => !next.order.includes(id)),
    };
    return { proposed, next, preview: { ...summary, expect: digest({ revision, normalized, summary }) },
      write(persist) {
        for (const [index, item] of normalized.entries()) {
          // A previously removed or CLI-shadowed row may leave gaps in position.
          if (!move.run(index, item.id, item.sha256).changes) {
            throw modError('本机库已更改，请重新核对', 409);
          }
          if (item.enabled !== records.get(item.id).enabled) persist.run(item.id, item.sha256, Number(item.enabled));
        }
      },
    };
  }
  return { read, edit, plan };
}
