import { randomUUID } from 'node:crypto';
import { filterCode, hasFilter, hasListener, notifyCode } from './codeBus.js';
import { modelRequestId } from './modelRecovery.js';
export { noteUsage, recoverModelOutput } from './modelRecovery.js';

const text = (value, limit) => typeof value === 'string' && value.length <= limit;
const outfit = item => item && text(item.name, 256) && text(item.description, 8192);

// Take a snapshot per reply. A toggle during streaming must not change the
// meaning of a delimiter that was already buffered by the previous chunk.
export function chatSplitPolicy(channel) {
  if (!hasFilter('chat.split')) return;
  const defaults = { softLimit: 20, shortPauses: false, beforePair: false };
  return filterCode('chat.split', defaults, { channel }, value =>
    Number.isInteger(value?.softLimit) && value.softLimit >= 4 && value.softLimit <= 200
    && typeof value.shortPauses === 'boolean' && typeof value.beforePair === 'boolean');
}

// Presentation scope only. No SQL writes, raw text, changes to consolidation,
// checkpoint boundaries or the currently submitted input. A group has one
// shared transcript, so filters must choose ranges for the whole conversation.
export function historyMask(context, currentId) {
  if (!hasFilter('chat.omit')) return;
  const ranges = filterCode('chat.omit', [], context, rows =>
    Array.isArray(rows) && rows.length <= 512 && rows.every(row =>
      Array.isArray(row) && row.length === 2 && row.every(Number.isSafeInteger) && row[0] > 0 && row[0] <= row[1]));
  if (!ranges.length) return;
  const first = Math.min(...ranges.map(row => row[0]));
  return {
    keep: ({ id }) => id === currentId || !ranges.some(([start, end]) => id >= start && id <= end),
    // Rolling summaries may quote a hidden message even if the next raw
    // segment starts later. Suppress the entire affected summary in this view.
    summary: end => end < first,
  };
}

// Only normal chat turns. Keep tools, routing, credentials, cancellation,
// reasoning effort and all other request fields entirely outside the filter.
export function applyChatSampling(params, opts) {
  const featureId = opts?.featureId;
  if (!['private.reply', 'group.reply'].includes(featureId) || !hasFilter('llm.sampling')) return;
  const values = filterCode('llm.sampling', {}, { featureId }, row =>
    row && Object.getPrototypeOf(row) === Object.prototype && Object.entries(row).every(([key, value]) =>
      ['frequency_penalty', 'presence_penalty'].includes(key) && Number.isFinite(value) && value >= -2 && value <= 2));
  for (const key of ['frequency_penalty', 'presence_penalty']) {
    if (Object.hasOwn(values, key)) params[key] = values[key];
  }
}
// A scene clock projects read-only gameplay time. Never replace Date.now,
// credential expiry, storage timestamps, scheduler deadlines or lock timers.
export function sceneTime(real = new Date()) {
  if (!hasFilter('scene.time')) return real;
  const stamp = real.getTime();
  const value = filterCode('scene.time', stamp, { real: stamp }, ms =>
    Number.isSafeInteger(ms) && ms >= -2208988800000 && ms < 7258118400000);
  return value === stamp ? real : new Date(value);
}

export function applyOutfits(original, characterId, hour = sceneTime().getHours()) {
  return filterCode('outfit.active', original, { characterId: Number(characterId), hour },
    row => row && Array.isArray(row.limited) && row.limited.length <= 100 &&
      row.limited.every(outfit) && (row.exclusive === null || outfit(row.exclusive)));
}

export function applyActivity(original, characterId, now) {
  return filterCode('schedule.activity', original, { characterId: Number(characterId), time: now.getTime(), hour: now.getHours() },
    row => row === null || (row && text(row.activity, 1024) && text(row.location, 1024)
      && Number.isFinite(row.replyDelay) && row.replyDelay >= -1 && Array.isArray(row.tags)
      && (row.replyDelay !== -1 || /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(row.sleepEndTime || row.endTime))));
}

export function applyImagePrompt(prompt, negative, context) {
  const input = { prompt, negative };
  if (!context) return input;
  return filterCode('image.prompt', input, context,
    row => row && text(row.prompt, 64000) && row.prompt.trim().length > 0 && text(row.negative, 16000));
}

// Extensions may add named blocks, but the host keeps the core prompt order.
// Stable blocks land after the core static task; dynamic blocks stay next to
// the final user turn. Existing core content is never passed to the filter.
export function applyPromptBlocks(messages, { surface, featureId, stableAfter, context = {} } = {}) {
  if (!hasFilter('prompt.blocks')) return messages;
  const lastUser = messages.findLastIndex(message => message?.role === 'user');
  if (!text(surface, 64) || !surface || !text(featureId, 160) || !featureId
      || !Number.isInteger(stableAfter) || stableAfter < 0 || stableAfter > lastUser || lastUser < 0) {
    throw new Error('提示词块调用边界无效');
  }
  const blocks = filterCode('prompt.blocks', [], { surface, featureId, ...structuredClone(context) }, rows =>
    Array.isArray(rows) && rows.length <= 8 && rows.every(row =>
      row && Object.getPrototypeOf(row) === Object.prototype
      && Object.keys(row).every(key => key === 'stage' || key === 'content')
      && ['stable', 'dynamic'].includes(row.stage) && text(row.content, 4000) && row.content.trim())
    && rows.reduce((sum, row) => sum + row.content.length, 0) <= 16000);
  if (!blocks.length) return messages;
  const stable = blocks.filter(block => block.stage === 'stable').map(block => ({ role: 'system', content: block.content }));
  const dynamic = blocks.filter(block => block.stage === 'dynamic').map(block => ({ role: 'system', content: block.content }));
  return [
    ...messages.slice(0, stableAfter),
    ...stable,
    ...messages.slice(stableAfter, lastUser),
    ...dynamic,
    ...messages.slice(lastUser),
  ];
}

// Only per-request LoRAs, never a provider, workflow path, API key or global settings.
// The provider still resolves the model names and applies global precedence.
export function applyImageLoras(loras, context) {
  if (context?.provider !== 'comfyui' || !hasFilter('image.loras')) return loras;
  const original = (loras || []).map(({ path, weight, triggerWord, enabled }) => ({ path, weight, triggerWord, enabled }));
  const edited = filterCode('image.loras', original, context, rows =>
    Array.isArray(rows) && rows.length <= 64 && rows.every(row => row &&
      Object.keys(row).every(key => ['path', 'weight', 'triggerWord', 'enabled'].includes(key)) &&
      text(row.path, 500) && row.path.trim() && !/(?:^[/\\]|[:\0\r\n]|(?:^|[/\\])\.\.(?:$|[/\\]))/.test(row.path) &&
      (row.weight == null || (Number.isFinite(row.weight) && Math.abs(row.weight) <= 5)) &&
      (row.enabled == null || typeof row.enabled === 'boolean') &&
      (row.triggerWord == null || text(row.triggerWord, 4000))));
  return edited === original ? loras : edited;
}

export function imageContext(options, provider) {
  const { sourceWorkflow, scene, outputScope, promptScene, modSubjects } = options;
  if (sourceWorkflow || [scene, outputScope, promptScene, modSubjects?.scene].some(key => /^(games?|trpg|town)(?:$|[.:_-])/i.test(key))) return null;
  const ids = [...new Set((modSubjects?.ids ?? []).map(Number).filter(n => Number.isSafeInteger(n) && n > 0))];
  return { scene: modSubjects?.scene || scene || promptScene || 'unspecified', provider,
    ...(modSubjects?.outfitLocked === true ? { outfitLocked: true } : {}),
    characterIds: ids, solo: ids.length === 1 && modSubjects?.solo === true, hour: sceneTime().getHours() };
}

// Preserve the caller's route, credential, thinking strength, AbortSignal and
// tool protocol. Filters may adapt the message list and sampling temperature.
function begin(messages, opts, mode) {
  const featureId = String(opts.featureId || '');
  if (/^(?:games?|trpg|town)(?:$|[.:_-])/i.test(featureId)) return null;
  const context = { mode, featureId, label: String(opts.label || ''), requestId: randomUUID() };
  const input = { messages, temperature: opts.temperature };
  const changed = filterCode('llm.request', input, context, row =>
    Array.isArray(row?.messages) && row.messages.length > 0 && row.messages.every(m => typeof m?.role === 'string')
      && (row.temperature === undefined || (Number.isFinite(row.temperature) && row.temperature >= 0 && row.temperature <= 2)));
  let options = changed === input || changed.temperature === opts.temperature ? opts : { ...opts, temperature: changed.temperature };
  if (hasListener('llm.usage')) options = { ...options, [modelRequestId]: context.requestId };
  const started = Date.now();
  function finish(error) {
    notifyCode(error ? 'llm.error' : 'llm.done', { ...context, durationMs: Date.now() - started,
      ...(error ? { reason: error.name || 'Error', status: error.status } : {}) });
  }
  return { messages: changed.messages, options, context, finish };
}

export async function runSyncModel(run, messages, opts) {
  const turn = begin(messages, opts, 'sync');
  if (!turn) return run(messages, opts);
  try {
    const result = await run(turn.messages, turn.options);
    const body = opts.returnMeta ? result.content : result;
    turn.finish();
    if (typeof body !== 'string' || !hasFilter('llm.reply')) return result;
    const content = filterCode('llm.reply', body, turn.context, value => text(value, 1024 * 1024));
    return opts.returnMeta ? { ...result, content } : content;
  } catch (error) { turn.finish(error); throw error; }
}

export async function* runStreamingModel(run, messages, opts, mode) {
  const turn = begin(messages, opts, mode);
  if (!turn) { yield* run(messages, opts); return; }
  try {
    for await (const delta of run(turn.messages, turn.options)) {
      // Structured tool streams pair text_delta with an assistant_end record.
      // Preserve both so the protocol and subsequent tool turns stay identical.
      if (mode === 'stream' && typeof delta === 'string' && hasFilter('llm.delta')) {
        yield filterCode('llm.delta', delta, turn.context, value => text(value, 1024 * 1024));
      } else yield delta;
    }
    turn.finish();
  } catch (error) { turn.finish(error); throw error; }
}
