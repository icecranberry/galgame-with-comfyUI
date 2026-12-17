import { evaluateBook } from '../services/lorebook/engine.js';
import { modError } from './schema.js';
import { matchChatPrompts } from './prompts.js';

// This is a catalog preview. Never load real personas, histories or model settings.
export function previewMods(snapshot, input) {
  const { text = '', worldId = null, channel = 'private', hour = 21 } = input ?? {};
  if (typeof text !== 'string' || text.length > 500 ||
      (worldId != null && (!Number.isSafeInteger(worldId) || worldId <= 0)) ||
      !['private', 'group'].includes(channel) || !Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw modError('请检查试运行的会话、时刻和输入长度');
  }
  const entries = {}, modSources = {};
  for (const pack of snapshot.lore) {
    if (pack.worldId != null && pack.worldId !== worldId) continue;
    for (const [key, entry] of Object.entries(pack.entries)) {
      entries[key] = entry;
      modSources[key] = pack.id;
    }
  }
  const activation = evaluateBook({ entries }, {}, { history: [{ role: 'user', content: text }], modSources });
  const changedTags = new Set(snapshot.summary.changes.filter(edit => edit.target.startsWith('clothing.'))
    .map(edit => edit.target.slice('clothing.'.length)));
  const clothes = snapshot.clothing.entries.filter(item => item.modId || changedTags.has(item.tag));
  const backgrounds = snapshot.backgrounds.entries.filter(item => item.modId || item.modFields);

  return {
    lore: activation.entries.map(({ uid, content, comment }) => ({ uid, modId: modSources[uid], comment, content })),
    total: Object.keys(entries).length,
    skipped: new Set(activation.trace.filter(step => ['budget', 'mod-budget', 'context-limit'].includes(step.reason)).map(step => step.uid)).size,
    prompts: matchChatPrompts(snapshot.prompts, { text, channel, hour }),
    clothing: { total: clothes.length, sample: clothes.slice(0, 12) },
    backgrounds: { total: backgrounds.length, sample: backgrounds.slice(0, 12) },
    theme: snapshot.theme,
  };
}
