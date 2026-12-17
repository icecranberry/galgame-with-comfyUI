import { activeMods } from './runtime.js';
import { digest } from './schema.js';

function matching(worldId) {
  return activeMods().lore.filter(pack => pack.worldId == null || pack.worldId === worldId);
}
export function loreSignature(worldId, packs = matching(worldId)) {
  return packs.length ? digest(packs.map(pack => pack.signature)) : '';
}

export function withModLore(worldId, original) {
  // An explicit "off" in the player's book always wins. No world book yet?
  // Create a virtual one for this request only. Never save a merged document.
  if (original && !original.enabled) return original;
  const packs = matching(worldId);
  if (!packs.length) return original;
  const book = original || { enabled: true, name: 'Mod 世界书', worldId, revision: 0, settings: {} };
  const entries = { ...book.document?.entries };
  const modSources = {};
  for (const pack of packs) {
    for (const [uid, entry] of Object.entries(pack.entries)) {
      if (Object.hasOwn(entries, uid)) continue; // user-defined entries take priority
      entries[uid] = entry;
      modSources[uid] = pack.id;
    }
  }
  return { ...book, document: { ...book.document, entries }, modSources, modSignature: loreSignature(worldId, packs) };
}
