import { filterCode, hasFilter, hasListener, notifyCode } from './codeBus.js';
import { classifyCompletion } from '../llm/continuationGuard.js';

// Keep the correlation key across internal option spreads without serializing
// it in a provider request or requiring an extension to match messages by time.
export const modelRequestId = Symbol('modRequestId');

const eligible = opts => !/^(?:games?|trpg|town)(?:$|[.:_-])/i.test(opts.featureId || '');
const count = n => Number.isSafeInteger(n) && n >= 0 ? n : null;
const reasoning = usage => count(usage?.completion_tokens_details?.reasoning_tokens ?? usage?.completion_thinking_tokens);
const jsonObject = value => {
  if (typeof value !== 'string' || value.length > 1024 * 1024 || !value.trimStart().startsWith('{')) return false;
  try { JSON.parse(value); return true; } catch { return false; }
};

export function noteUsage(opts, messages, usage, mode, status) {
  if (!hasListener('llm.usage') || !eligible(opts)) return;
  notifyCode('llm.usage', {
    ...(opts[modelRequestId] ? { requestId: opts[modelRequestId] } : {}),
    featureId: String(opts.featureId || ''), mode, status: String(status || ''),
    promptChars: messages.reduce((n, m) => n + (typeof m?.content === 'string' ? m.content.length : 0), 0),
    promptTokens: count(usage?.prompt_tokens), completionTokens: count(usage?.completion_tokens),
    reasoningTokens: reasoning(usage),
  });
}

// A successfully completed plain sync response may be locally repaired. The
// optional retry is a single request on the current route. Do not re-enter
// the SDK retry loop, continuation, tool or route failover machinery.
export async function recoverModelOutput({ opts, params, completion, usage, hasTools, send, record }) {
  if ((!hasFilter('llm.recovery') && !hasFilter('llm.json')) || !eligible(opts) ||
      hasTools || params.tools?.length || params.functions?.length || opts.signal?.aborted ||
      completion.relayNotice || !['stop', 'length'].includes(completion.finishReason)) return;
  const isJson = params.response_format?.type === 'json_object';
  const body = completion.content ?? '';
  if (typeof body !== 'string' || body.length > 1024 * 1024) return;
  const featureId = String(opts.featureId || '');
  const repair = isJson && completion.finishReason === 'stop' && body.trim() && !jsonObject(body);
  if (repair && hasFilter('llm.json')) {
    const fixed = filterCode('llm.json', body, { featureId }, jsonObject);
    if (fixed !== body) return { content: fixed, finishReason: 'stop', usage };
  }
  if (!hasFilter('llm.recovery') || opts.maxRetries === 0 || opts.retries === 0 || opts.requestBudget ||
      params.messages.some(m => m.role === 'tool' || m.tool_calls?.length || typeof m.content !== 'string')) return;
  const maxTokens = params.max_completion_tokens ?? params.max_tokens;
  const reasoningTokens = reasoning(usage);
  const empty = !body.trim() && reasoningTokens > 0;
  if (!empty && !(repair && body.length <= 16000)) return;
  const decision = filterCode('llm.recovery', { retry: false, maxTokens }, {
    featureId, reason: empty ? 'reasoning' : 'format', maxTokens, reasoningTokens, isJson,
  }, value => typeof value?.retry === 'boolean' && Number.isSafeInteger(value.maxTokens) &&
    (empty ? value.maxTokens > maxTokens && value.maxTokens <= 8192 : value.maxTokens === maxTokens));
  if (!decision.retry) return;
  const request = { ...params };
  if (empty) {
    request[Object.hasOwn(params, 'max_completion_tokens') ? 'max_completion_tokens' : 'max_tokens'] = decision.maxTokens;
  } else {
    request.messages = [...params.messages, { role: 'assistant', content: body },
      { role: 'user', content: '仅把上一条已有结果整理为请求的 JSON 对象，保持字段和含义不变，不添加说明或 Markdown。' }];
  }
  opts.signal?.throwIfAborted();
  let answer;
  try { answer = await send(request); }
  catch {
    record(null, true);
    noteUsage(opts, request.messages, null, 'recovery', 'failed');
    opts.signal?.throwIfAborted();
    return;
  }
  const next = answer?.choices?.[0];
  const checked = classifyCompletion(next?.finish_reason, next?.message?.refusal, next?.message?.content);
  const accepted = checked.finishReason === 'stop' && !checked.relayNotice && !next?.message?.tool_calls?.length &&
    !next?.message?.function_call && typeof checked.content === 'string' && checked.content.trim() &&
    (!isJson || jsonObject(checked.content));
  record(answer?.usage ?? null, !accepted);
  noteUsage(opts, request.messages, answer?.usage, 'recovery', accepted ? 'stop' : 'failed');
  opts.signal?.throwIfAborted();
  if (accepted) return { content: checked.content, finishReason: 'stop', usage: answer.usage ?? null };
}
