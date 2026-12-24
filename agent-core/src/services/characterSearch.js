import { getDb } from '../db/index.js';

let registry = [];

// An explicit user appearance must not also load a namesake character's card or LoRA.
// Callers with explicit character IDs can still request both people.
export function matchSceneCharacters(text, userName = '', excludeId) {
  // 先移除本人称呼，避免「用户自定义角色」中的「角色」等短名被当作另一位入镜人。
  const scene = userName?.length >= 2 ? text.replaceAll(userName, ' ') : text;
  return matchAll(scene, excludeId).filter(entry => entry.display_name !== userName);
}

export function refresh() {
  const db = getDb();
  const rows = db.prepare('SELECT id, name, display_name FROM characters').all();
  registry = rows
    .map(r => ({ id: r.id, name: r.name, display_name: r.display_name, len: r.display_name.length }))
    .sort((a, b) => b.len - a.len);
}

export function match(text, excludeId) {
  for (const entry of registry) {
    if (entry.len < 2) continue;
    if (entry.id === excludeId) continue;
    if (text.includes(entry.display_name)) return entry;
  }
  return null;
}

export function matchAll(text, excludeId) {
  const results = [];
  for (const entry of registry) {
    if (entry.len < 2) continue;
    if (entry.id === excludeId) continue;
    if (text.includes(entry.display_name)) results.push(entry);
  }
  return results;
}
