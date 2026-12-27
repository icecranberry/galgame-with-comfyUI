import { estimateTokens } from '../services/lorebook/engine.js';
import { findDynamicContextEnd } from '../services/chatMessageText.js';

// Keep the model's input ceiling off the serialized messages, even through
// preset application and tool continuations that copy the message array.
const windows = new WeakMap();
export function recordLayerWindow(messages, limit, currentTask) {
  const user = messages.findLast(m => m.role === 'user');
  if (user) windows.set(user, { limit, currentTask });
  return messages;
}
export function inheritLayerWindow(original, messages, currentTask) {
  const window = windows.get(original.findLast(m => m.role === 'user'));
  if (window || currentTask !== undefined) recordLayerWindow(messages, window?.limit, currentTask);
  return messages;
}
function remainingTokens(messages, limit) {
  if (!Number.isFinite(limit)) return 2048;
  for (const { content } of messages) {
    const text = Array.isArray(content) ? content.filter(p => p?.type === 'text').map(p => p.text).join('\n') : content;
    limit -= estimateTokens(text ?? '') + 4;
    if (limit <= 0) return 0;
  }
  return Math.min(2048, limit);
}

// Cache a provider's contribution on the business turn, not on the character.
// Tool continuations and format retries reuse the same scope object. Removing
// a provider immediately removes its contribution from subsequent requests.
const snapshots = new WeakMap();
const kinds = { persona: '人设补充', memory: '记忆补充', emotion: '情绪补充' };
export function layerRegistry(installing, permissions) {
  const layers = new Map();
  function register({ kind, features, budget = 256 }, provide) {
    if (!installing() || typeof kind !== 'string' || !Object.hasOwn(kinds, kind) || layers.has(kind) || typeof provide !== 'function'
        || !Number.isInteger(budget) || budget < 1 || budget > 1024
        || (features !== undefined && (!Array.isArray(features) || !features.length ||
          features.some(key => typeof key !== 'string' || !key)))) throw Error('无效或重复的角色附加层');
    layers.set(kind, { kind, features: features && new Set(features), budget, provide, permissions });
  }
  return { layers, register };
}

function readLayer(layer, scope, context, fail) {
  let cache = snapshots.get(scope);
  if (!cache) snapshots.set(scope, cache = new Map());
  if (cache.has(layer)) return cache.get(layer);
  cache.set(layer, '');
  try {
    const result = layer.provide(structuredClone(context));
    if (result == null || result === '') return '';
    if (result?.then) Promise.resolve(result).catch(() => {});
    if (typeof result !== 'string' || result.length > 8192) throw Error('附加层须同步返回文本');
    const text = result.trim();
    const block = text ? '【' + kinds[layer.kind] + '】\n' + text + '\n\n' : '';
    if (estimateTokens(block) > layer.budget) throw Error('附加层超过声明预算');
    cache.set(layer, block);
    return block;
  } catch (error) { fail('context.' + layer.kind, error); return ''; }
}

export function injectLayers(entries, messages, scope, context) {
  if (!scope || !(scope.characterId > 0 || scope.memberIds?.length) || !entries.some(e => e.layers?.size)) return messages;
  const index = messages.findLastIndex(m => m.role === 'user');
  if (index < 0) return messages;
  const content = messages[index].content;
  const part = Array.isArray(content) ? content.findIndex(p => p?.type === 'text' && typeof p.text === 'string') : -1;
  const text = part < 0 ? content : content[part].text;
  if (typeof text !== 'string') return messages;
  const window = windows.get(messages[index]);
  const end = findDynamicContextEnd(text, window?.currentTask);
  let total = remainingTokens(messages, window?.limit) - (end < 0 ? 0 : 1), prefix = '';
  for (const entry of entries) {
    if (total <= 0) break;
    if (!entry.layers?.size || entry.signal.aborted) continue;
    let used = 0;
    for (const layer of entry.layers.values()) {
      if (layer.features && !layer.features.has(context.featureId)) continue;
      const allowance = layer.permissions(layer.kind);
      if (allowance <= used) continue;
      const block = readLayer(layer, scope, context, entry.fail);
      const cost = estimateTokens(block);
      if (!cost || cost > Math.min(total, allowance - used)) continue;
      prefix += block;
      total -= cost;
      used += cost;
    }
  }
  if (!prefix) return messages;
  const next = end < 0 ? prefix + text : text.slice(0, end) + '\n' + prefix + text.slice(end);
  const copy = messages.slice();
  copy[index] = { ...messages[index], content: part < 0 ? next :
    content.map((item, i) => i === part ? { ...item, text: next } : item) };
  return copy;
}
