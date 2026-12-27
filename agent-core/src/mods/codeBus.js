/** Pure, synchronous hot path. No file IO, SQLite or package resolution here.
 * Trusted code is in-process. A bad return or exception loses only that edit.
 * Never mutate an in-flight request in place, including on a failed filter. */
import { injectLayers } from './contextLayers.js';
export const FILTERS = [
  'chat.prompt', 'chat.omit', 'moments.recall', 'outfit.active', 'standing.scenes', 'schedule.activity', 'scene.time', 'image.prompt',
  'image.workflow', 'image.loras', 'llm.request', 'llm.reply', 'llm.delta', 'llm.sampling',
  'llm.json', 'llm.recovery', 'standing.expression', 'chat.split',
];
export const EVENTS = ['stream', 'chat.draft', 'chat.final', 'chat.saved', 'standing.saved', 'image.prepared', 'image.done', 'llm.done', 'llm.error', 'llm.usage', 'extension'];
export const hasListener = name => running.some(entry => entry.events.has(name) && !entry.signal.aborted);
let running = [];
const resolving = new Set();
export function publishCode(entries) { running = entries.slice(); }
export function hasCode() { return running.length > 0; }
export function withContextLayers(messages, scope, context) {
  return injectLayers(running, messages, scope, context);
}
export function hasFilter(name) { return running.some(entry => entry.filters.has(name)); }

// Optional integrations resolve the current instance at call time. They never
// hold a handle to code that has been disabled or replaced. No RPC exposure.
export function queryCode(id, name, params) {
  const entry = running.find(item => item.id === id);
  const reader = entry?.providers.get(name);
  if (!reader || entry.signal.aborted) return;
  // A provider can call its own hook of the same name to assemble a result.
  // Keep query recursion distinct from the owner/name filter namespace.
  const key = 'query:' + id + '/' + name;
  if (resolving.has(key)) return;
  resolving.add(key);
  try {
    const result = reader(structuredClone(params));
    if (result?.then) {
      Promise.resolve(result).catch(() => {});
      throw Error('扩展查询必须同步返回');
    }
    return structuredClone(result);
  } catch (error) { entry.fail('provide.' + name, error); }
  finally { resolving.delete(key); }
}

export function filterCode(name, original, context, accepts) {
  if (!running.length || resolving.has(name)) return original;
  let value = original;
  resolving.add(name);
  try {
    for (const entry of running) {
      const filter = entry.filters.get(name);
      if (!filter || entry.signal.aborted) continue;
      try {
        const result = filter(structuredClone(value), structuredClone(context));
        if (result === undefined) continue;
        if (result?.then) {
          Promise.resolve(result).catch(() => {});
          throw Error('同步过滤器不能返回 Promise');
        }
        const copy = structuredClone(result);
        if (!accepts(copy)) throw Error('返回值与接口不符');
        value = copy;
      } catch (error) { entry.fail(name, error); }
    }
  } finally { resolving.delete(name); }
  return value;
}

export function notifyCode(name, detail) {
  if (!running.length || resolving.has(name)) return;
  resolving.add(name);
  try {
    for (const entry of running) {
      const listener = entry.events.get(name);
      if (!listener || entry.signal.aborted) continue;
      try {
        Promise.resolve(listener(structuredClone(detail))).catch(err => entry.fail(name, err));
      } catch (error) { entry.fail(name, error); }
    }
  } finally { resolving.delete(name); }
}
