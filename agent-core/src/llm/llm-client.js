import OpenAI from 'openai';
import { createVertexClient, clearVertexTokenCache, vertexBaseURL } from './vertex-client.js';
import { randomUUID, createHash } from 'node:crypto';
import { config, getProfileConnection, updateFreeEggEnabled, FREE_EGG_MODELS } from '../config.js';
import { compressLlmImageInputs } from '../services/llmImageInput.js';
import { acquireSlot, releaseSlot } from '../services/llmConcurrency.js';
import { recordLlmCall } from '../services/llmTelemetry.js';
import { defaultMaxTokens, isValidMaxTokens, MAGPIE_PRESET } from './modelCapabilities.js';
import { AgentStreamTerminationError, buildAgentRequest, readAgentResponse } from './agentStream.js';
import { acceptContinuation, classifyCompletion, CompletionBlockedError, createRelayTextBuffer, isBlockedError, prepareContinuation } from './continuationGuard.js';
import { applyThinking, applyForcedThinking, isThinkingModeRejected, normalizeThinkingEffort, stripRejectedThinkingParams } from './thinkingMode.js';
import { applyRouteSystemRules } from './routeSystemRules.js';
import { canonicalFeatureId } from './featureCatalog.js';
import { LEGACY_FAST_FEATURE_IDS } from './legacyRouting.js';
import { canRestoreStoredLlmProfile } from './storedProfiles.js';

const _limitEnabled = () => config.features.serializeBackgroundLLM;

// 只有显式绑定的 OpenAI 兼容配置才加载生图优先模块，其他调用直接使用原客户端。
function createProfileCompletion(client, llm, params, options, interactive) {
  const id = process.env.LLM_IMAGE_PRIORITY_PROFILE_ID?.trim();
  if (id && llm.profileId === id && !llm.freeEgg && llm.connectionType === 'openai') {
    return import('./imagePriority.js').then(({ dispatch }) => dispatch(client, llm, params, options, interactive));
  }
  return client.chat.completions.create(params, options);
}

// Captured once for a turn with tool continuations or format retries. Only internal callers
// can carry this symbol; request options sent to the provider never contain connection details.
const requestRoute = Symbol('llmRequestRoute');
const ownRoute = Symbol('llmConfiguredRoute');
const defaultRoute = Symbol('llmDefaultRoute');

function snapshotConnection(source) {
  return {
    connectionType: source.connectionType, baseURL: source.baseURL, apiKey: source.apiKey,
    model: source.model, maxTokens: source.maxTokens, thinkingMode: source.thinkingMode,
    headers: source.headers, extraBody: source.extraBody, freeEgg: Boolean(source.freeEgg),
    vertexRegion: source.vertexRegion, vertexServiceAccount: source.vertexServiceAccount,
    mergeMessages: source.mergeMessages ?? config.features.mergeMessages,
  };
}

export function captureLlmRoute(id = '') {
  const rawFeatureId = String(id || '');
  const featureId = canonicalFeatureId(rawFeatureId);
  const { activeProfileId, bindings, foregroundFeatures } = config.llmRouting;
  const moduleId = featureId.split('.')[0];
  const featureProfile = featureId !== moduleId && Object.hasOwn(bindings?.featureProfiles ?? {}, featureId) && bindings.featureProfiles[featureId];
  const moduleProfile = Object.hasOwn(bindings?.moduleProfiles ?? {}, moduleId) && bindings.moduleProfiles[moduleId];
  const legacyProfile = featureId === moduleId && LEGACY_FAST_FEATURE_IDS.has(rawFeatureId)
    && !bindings?.legacyFastExcludedModules?.includes(moduleId) && bindings?.legacyFastProfileId;
  const overrideId = featureProfile || moduleProfile || legacyProfile;
  const selected = overrideId ? getProfileConnection(overrideId) : null;
  const usableOverride = selected && (overrideId === activeProfileId || canRestoreStoredLlmProfile(selected));
  const defaultConnection = config.llm.freeEgg
    ? Object.assign(Object.create(config.llm), { freeEgg: false }) : config.llm;
  const defaultSnapshot = {
    ...snapshotConnection(defaultConnection), featureId, rawFeatureId, profileId: activeProfileId || '默认配置',
    profileName: defaultConnection.profileName || activeProfileId || '默认配置', bindingSource: '全局',
    foreground: Boolean(foregroundFeatures?.has(rawFeatureId)),
    queueLegacyInteractive: Boolean(bindings?.queueLegacyInteractive),
  };
  if (overrideId && !usableOverride) console.warn(`[llm] ${rawFeatureId} 的模型配置不可用，使用全局默认配置`);
  const configured = usableOverride ? {
    ...defaultSnapshot, ...snapshotConnection(overrideId === activeProfileId ? defaultConnection : selected),
    profileId: overrideId, profileName: selected.profileName || overrideId,
    bindingSource: featureProfile ? '功能' : moduleProfile ? '模块' : '快慢迁移',
    ...(overrideId !== activeProfileId ? { [defaultRoute]: defaultSnapshot } : {}),
  } : defaultSnapshot;
  const llm = config.llm.freeEgg ? {
    ...configured, ...snapshotConnection(config.llm), profileId: '免费鸡蛋', profileName: '免费鸡蛋',
    bindingSource: '临时覆盖', queueLegacyInteractive: false, [ownRoute]: configured, [defaultRoute]: defaultSnapshot,
  } : configured;
  return { featureId: rawFeatureId, [requestRoute]: llm };
}

/** Server-only connection snapshot for model capabilities, budgeting and requests in the same turn. */
export function getLlmRouteContext(opts = {}) {
  if (typeof opts === 'string') opts = { featureId: opts };
  const captured = opts[requestRoute];
  const rawFeatureId = String(opts.featureId || '');
  // Two tasks in the same module can have different queue priority. Only the
  // original task owns its captured connection across tools and retries.
  if (captured && (captured.rawFeatureId ?? captured.featureId) === rawFeatureId
    && canonicalFeatureId(captured.featureId) === canonicalFeatureId(rawFeatureId)) {
    return captured.freeEgg && !config.llm.freeEgg ? captured[ownRoute] : captured;
  }
  return captureLlmRoute(opts.featureId)[requestRoute];
}

function defaultRequestOptions(opts, error) {
  const route = opts[requestRoute]?.[defaultRoute];
  if (!route || opts.signal?.aborted || ['AbortError', 'APIUserAbortError'].includes(error?.name) || isBlockedError(error)) return null;
  const fallback = { ...opts, [requestRoute]: route };
  delete fallback.model;
  const budget = fallback.requestBudget;
  if (isValidMaxTokens(route.maxTokens) && isValidMaxTokens(budget?.maxOutputTokens)) {
    fallback.requestBudget = { ...budget, maxOutputTokens: Math.min(route.maxTokens, budget.maxOutputTokens) };
  }
  console.warn(`[llm] ${route.rawFeatureId || opts.label || '通用'} 请求失败，使用全局默认配置重试`);
  return fallback;
}

async function* streamWithDefault(messages, opts, run) {
  let started = false;
  try {
    for await (const part of run(messages, opts)) {
      started = true;
      yield part;
    }
  } catch (error) {
    // Once a caller has received text or a tool event, replay could duplicate output or side effects.
    const fallback = !started && defaultRequestOptions(opts, error);
    if (!fallback) throw error;
    yield* run(messages, fallback);
  }
}

function isThinkingActiveInParams(params) {
  return Boolean(
    params?.thinking?.type === 'enabled'
    || (params?.reasoning_effort && params.reasoning_effort !== 'none')
    || params?.enable_thinking === true
    || params?.reasoning?.enabled === true
    || (params?.generationConfig?.thinkingConfig && params.generationConfig.thinkingConfig.thinkingBudget !== 0),
  );
}

async function createWithThinkingFallback(
  createFn,
  params,
  { llm, extraBody = {}, forced = false, label, signal, canFallbackToConfigured = false, configuredParams = null, applyLimits = null, onFallbackParams = null } = {},
) {
  let activeParams = params;
  let canUseConfigured = canFallbackToConfigured && Boolean(configuredParams);
  let thinkingEnabled = isThinkingActiveInParams(activeParams);
  for (let pass = 0; pass < 3; pass++) {
    try {
      return await createFn(activeParams);
    } catch (err) {
      throwIfSyncAborted(signal, err);
      if (isBlockedError(err)) throw err;
      if (canUseConfigured && isThinkingModeRejected(err)) {
        canUseConfigured = false;
        activeParams = { ...configuredParams };
        applyLimits?.(activeParams);
        thinkingEnabled = isThinkingActiveInParams(activeParams);
        onFallbackParams?.(activeParams);
        console.warn(`[${providerLabel(llm)} → ${label}] 强制开启思考失败，按 LLM 设置重试：${err.message}`);
        continue;
      }
      const next = stripRejectedThinkingParams(activeParams, err, { extraBody, forced, thinkingEnabled });
      if (!next) throw err;
      activeParams = next;
      thinkingEnabled = isThinkingActiveInParams(activeParams);
      onFallbackParams?.(activeParams);
      console.warn(`[${providerLabel(llm)} → ${label}] 兼容接口拒绝思考参数，已自动降级重试：${err.message}`);
    }
  }
}

// 续写只补输出尾部，沿用原请求的思考策略（普通生成默认 low）。
async function continueOnce({ client, llm, params, completion, hasTools, requestOptions, requestBudget, label, interactive }) {
  const { signal } = requestOptions;
  if (!completion.canContinue || hasTools || signal?.aborted) return null;
  const { content, finishReason } = completion;
  const continuation = prepareContinuation(params, content, finishReason);
  if (!continuation) return null;

  const followupLabel = `${label}续写`;
  try {
    const { request } = continuation;
    requestBudget?.validate(request, request.messages);
    console.log(`[${providerLabel(llm)} → ${followupLabel}] 输出中断（${finishReason}），补写一次`);
    const result = await createProfileCompletion(client, llm, request, { ...requestOptions, maxRetries: 0 }, interactive);
    const choice = result.choices?.[0];
    const blocked = classifyCompletion(choice?.finish_reason, choice?.message?.refusal, choice?.message?.content).finishReason === 'content_filter';
    const suffix = blocked ? '' : acceptContinuation(content, continuation, choice);
    logUsage(followupLabel, result.usage);
    recordLlmCall(followupLabel, result.usage, { failed: !suffix });
    throwIfSyncAborted(signal);
    if (blocked) return { finishReason: 'content_filter', suffix: '' };
    return suffix ? { finishReason: 'stop', suffix } : null;
  } catch (err) {
    throwIfSyncAborted(signal, err);
    recordLlmCall(followupLabel, null, { failed: true });
    if (isBlockedError(err)) return { finishReason: 'content_filter', suffix: '' };
    console.warn(`[${providerLabel(llm)} ← ${followupLabel}] 补写失败，保留已有正文`, err.message);
    return null;
  }
}

/** 原生工具流保留消息与工具角色，确认有可用正文时才尝试补尾。 */
export async function* chatAgentStream(messages, opts = {}) {
  yield* streamWithDefault(messages, { ...opts, [requestRoute]: getLlmRouteContext(opts) }, chatAgentStreamInner);
}

async function* chatAgentStreamInner(messages, opts) {
  const { tools = [], toolChoice = 'auto', terminalTool, signal, label = '神说', requestId, forceThinking = true, forceThinkingMode, thinkingEffort = 'low', temperature = 0.72, requestBudget, response_format } = opts;
  const route = getLlmRouteContext(opts);
  const llm = { ...route, model: route.freeEgg ? freeEggCandidates()[0] : route.model };
  messages = applyRouteSystemRules(messages, llm);
  if (!llm.model) throw new Error('请先配置支持思考与工具调用的模型');
  const effort = normalizeThinkingEffort(thinkingEffort, 'low');
  const forceOn = forceThinking && effort !== 'off';
  const params = buildAgentRequest(messages, tools, llm, { forceThinking: forceOn, thinkingEffort: effort, temperature, toolChoice });
  llm.sentModel = params.model;
  const forcedMode = effort === 'off' ? 'disabled' : forceThinkingMode;
  if (forcedMode === 'enabled' || forcedMode === 'disabled') {
    applyForcedThinking(params, forcedMode, llm, effort, { includeThoughts: forceOn && forcedMode === 'enabled', includeExclude: forceOn && forcedMode === 'enabled' });
  }
  if (response_format) params.response_format = response_format;
  applyOutputTokenLimit(params, requestBudget?.maxOutputTokens ?? llm.maxTokens, llm.baseURL);
  if (isDeepseek(llm)) params.stream_options = { ...params.stream_options, include_usage: true };
  const logLabel = requestId ? `${label} [${requestId}]` : label;
  let usage;
  let stream;
  let content = '';
  let reasoning = '';
  let response;
  let outcome = 'interrupted';
  const queueStart = Date.now();
  const limited = !llm.foreground && (llm.queueLegacyInteractive || opts.interactive === false) && _limitEnabled();
  if (limited) await acquireSyncSlot(signal);
  const queueMs = Date.now() - queueStart;
  try {
    signal?.throwIfAborted();
    requestBudget?.validate(params, messages);
    console.log(`\n══════════ [${providerLabel(llm)} → ${logLabel}] ══════════`);
    console.log(JSON.stringify(compressLogMessages(params.messages), null, 2));
    console.log(`[${logLabel}] model=${params.model}, tools=${tools.length}, tool_choice=${params.tool_choice ?? 'none'}, max_tokens=${params.max_completion_tokens ?? params.max_tokens}`);
    if (!forceThinking) {
      const fingerprint = createHash('sha256').update(JSON.stringify({ tools, firstMessage: messages[0] })).digest('hex').slice(0, 16);
      console.log(`[${logLabel}] local_prefix_fingerprint=${fingerprint}（仅本地字节指纹；服务商缓存命中见 usage）`);
    }
    console.log(`[${logLabel} 可用工具] ${tools.map(tool => tool.function?.name).filter(Boolean).join(', ')}`);
    console.log('────────────────────────────────────────────────');
    const sentAt = Date.now();
    const client = getClient(llm);
    const requestOptions = { signal, maxRetries: 0 };
    let effectiveParams = params;
    stream = await createWithThinkingFallback(
      active => createProfileCompletion(client, llm, active, requestOptions, opts.interactive !== false),
      params,
      {
        llm, extraBody: llm.extraBody, forced: Boolean(forceOn || forcedMode), label: logLabel, signal,
        onFallbackParams: next => { effectiveParams = next; },
      },
    );
    console.log(`[${providerLabel(llm)} ← ${logLabel} start]`);
    const textBuffer = createRelayTextBuffer();
    let termination;
    try {
      for await (const event of readAgentResponse(stream, { signal, allowEmpty: !forceThinking, terminalTool })) {
        if (event.type === 'usage') {
          usage = event.usage;
        } else if (event.type === 'text_delta') {
          if (!content && event.text) console.log(`[${providerLabel(llm)} ← ${logLabel}] 排队 ${queueMs}ms · 首字 ${Date.now() - sentAt}ms`);
          content += event.text;
          const text = textBuffer.push(event.text);
          if (text) yield { ...event, text };
        } else if (event.type === 'assistant_end') {
          response = event.message;
        } else {
          if (event.type === 'reasoning_delta') reasoning += event.text;
          yield event;
        }
      }
    } catch (error) {
      if (!(error instanceof AgentStreamTerminationError)) {
        const pending = textBuffer.finish(classifyCompletion(null, false, content));
        if (pending && !signal?.aborted) yield { type: 'text_delta', text: pending };
        throw error;
      }
      termination = error;
    }
    const finishReason = termination ? termination.finishReason : response?.tool_calls?.length ? 'tool_calls' : 'stop';
    const completion = classifyCompletion(finishReason, termination?.hasRefusal, content);
    const pending = textBuffer.finish(completion);
    if (pending) yield { type: 'text_delta', text: pending };
    signal?.throwIfAborted();
    content = completion.content;
    const followup = await continueOnce({
      client, llm, params: effectiveParams, completion, requestOptions, requestBudget, label: logLabel, interactive: opts.interactive !== false,
      hasTools: terminalTool || termination?.hasTools || response?.tool_calls?.length,
    });
    if (followup?.suffix) {
      const { suffix } = followup;
      content += suffix;
      response = { role: 'assistant', content, reasoning_content: reasoning };
      yield { type: 'text_delta', text: suffix };
    } else if (completion.finishReason === 'content_filter' || followup?.finishReason === 'content_filter') {
      throw new CompletionBlockedError();
    } else if (termination) {
      throw termination;
    } else if (completion.relayNotice) {
      response = { ...response, content };
    }
    yield { type: 'assistant_end', message: response };
    outcome = 'completed';
  } catch (error) {
    outcome = signal?.aborted ? 'cancelled' : 'failed';
    console.error(`[${providerLabel(llm)} ← ${logLabel}] ${outcome}:`, error.message);
    if (!isBlockedError(error) && forceThinking && (error.status === 400 || error.status === 422)) throw new Error('当前模型或接口不接受神说的思考 / 工具协议，请检查模型配置；本轮未完成的工具不会执行。');
    throw error;
  } finally {
    if (limited) releaseSlot();
    stream?.controller?.abort?.();
    console.log(`[${providerLabel(llm)} ← ${logLabel} end] ${outcome}`);
    logResponse(llm, outcome === 'completed' ? logLabel : `${logLabel}（流中断，已收到的部分）`, content, reasoning, forcedMode ?? (forceOn ? 'enabled' : undefined));
    if (response?.tool_calls?.length) {
      console.log(`[${providerLabel(llm)} ← ${logLabel} 工具调用]`);
      console.log(JSON.stringify(response.tool_calls, null, 2));
    }
    logUsage(logLabel, usage);
    recordLlmCall(label, usage, { failed: outcome !== 'completed' });
    console.log('═══════════════════════════════════════════════\n');
  }
}

function isDeepseek(llm) {
  return llm.connectionType !== 'vertexai' && (llm.baseURL || '').includes('deepseek.com');
}

function providerLabel(llm) {
  const prefix = llm.profileName ? `${llm.rawFeatureId || llm.featureId || '通用'} / ${llm.bindingSource} · ${llm.profileName} · ${llm.sentModel || llm.model} · ` : '';
  if (llm.connectionType === 'vertexai') return prefix + 'Google Vertex AI';
  const url = llm.baseURL || '';
  try {
    return prefix + new URL(url).hostname;
  } catch {
    return prefix + (url || 'LLM');
  }
}

function configuredThinking(llm) {
  if (llm.thinkingMode === 'omit') return null;
  return { type: llm.thinkingMode === 'enabled' ? 'enabled' : 'disabled' };
}

// 统一使用设置页的输出额度，旧业务参数不再单独限制输出。
// extraBody 可选择协议字段，但数值始终以 MAX_tokens 设置为准。
function applyOutputTokenLimit(params, maxTokens, baseURL) {
  const field = Object.hasOwn(params, 'max_completion_tokens') ? 'max_completion_tokens' : 'max_tokens';
  delete params.max_tokens;
  delete params.max_completion_tokens;
  delete params.max_output_tokens;
  params[field] = isValidMaxTokens(maxTokens) ? maxTokens : defaultMaxTokens(baseURL, params.model);
}

// 模型输出日志上限：小镇相关日志（label 以「小镇」开头）完全输出，不截断
function outputLogLimit(label) {
  const name = String(label || '');
  if (name.startsWith('小镇')) return Infinity;
  return name.startsWith('schedule-gen:') ? 300 : 2000;
}

// 思考内容仅进入日志，不混入业务正文；完整打印，便于检查服务商实际返回的内容。
function logReasoning(llm, label, reasoning, thinkingMode = llm.thinkingMode) {
  // 未开启思考且没有返回思考内容时，不输出空标题和缺失提示。
  if (!reasoning && thinkingMode !== 'enabled') return;
  console.log(`[${providerLabel(llm)} ← ${label} 思考链]`);
  console.log(reasoning || '(服务商未返回思考内容)');
}

function logResponse(llm, label, content, reasoning, thinkingMode) {
  logReasoning(llm, label, reasoning, thinkingMode);
  console.log(`[${providerLabel(llm)} ← ${label} 正文]`);
  const outputText = content || '';
  const outputLimit = outputLogLimit(label);
  console.log(outputLimit === Infinity ? outputText : outputText.slice(0, outputLimit));
  if (outputLimit !== Infinity && outputText.length > outputLimit) console.log(`... (${outputText.length} chars total, truncated)`);
}

// Shared requests reuse the same connection; an in-flight snapshot remains usable after edits.
const clients = new Map();
function getClient(llm) {
  const key = llm.profileId;
  const signature = JSON.stringify([llm.connectionType, llm.baseURL, llm.apiKey, llm.headers,
    llm.vertexServiceAccount, llm.vertexRegion, llm.freeEgg]);
  const cached = clients.get(key);
  if (cached?.signature === signature) return cached.client;
  let client;
  if (llm.connectionType === 'vertexai') {
    client = createVertexClient(llm);
  } else {
    const opts = { baseURL: llm.baseURL, apiKey: llm.apiKey, defaultHeaders: llm.headers };
    if (llm.freeEgg) {
      const sessionId = randomUUID();
      opts.apiKey = sessionId;
      opts.defaultHeaders = { Authorization: null, 'x-opencode-session': sessionId, ...llm.headers };
    }
    client = new OpenAI(opts);
  }
  clients.set(key, { signature, client });
  return client;
}

export function resetClient() {
  clients.clear();
  clearVertexTokenCache();
}

// ── 免费鸡蛋模型轮换：按 deepseek → MiMo → Hy3 依次请求，每个模型只请求一次；
//    本轮（本次开启期间）失败过的模型记在内存里，后续请求直接跳过。
//    全部模型都失败后关闭鸡蛋，并用恢复后的自有配置立即重发当前请求 ──
let _freeEggFailedModels = new Set();

/** 手动开关鸡蛋时清空本轮失败模型记录，下次开启重新从 deepseek 开始 */
export function resetFreeEggFailureCount() {
  _freeEggFailedModels.clear();
}

function freeEggCandidates() {
  return FREE_EGG_MODELS.filter(model => !_freeEggFailedModels.has(model));
}

/**
 * 记录本轮免费鸡蛋中失败的模型；全部模型都失败时关闭鸡蛋并重置客户端。
 * @returns {boolean} true 表示本轮可用模型已全部失败，调用方应改用自有配置重发
 */
function recordFreeEggFailure(model, err) {
  if (!config.llm.freeEgg) return false;
  _freeEggFailedModels.add(model);
  const msg = err?.message || String(err || '');
  console.warn(`[free-egg] 模型 ${model} 失败，本轮免费鸡蛋不再使用：${msg}`);
  if (_freeEggFailedModels.size >= FREE_EGG_MODELS.length) {
    updateFreeEggEnabled(false);
    resetClient();
    _freeEggFailedModels.clear();
    console.warn(`[free-egg] 本轮可用免费模型已全部失败，已自动关闭每日免费鸡蛋，改用自有 LLM 配置（最后错误：${msg}）`);
    return true;
  }
  return false;
}

/**
 * 判断是否可重试的错误
 * 中转站 API 偶尔出现 401/500 但仍有输出，以及网络瞬断都属于可恢复错误
 */
function isRetryableError(err) {
  if (isBlockedError(err)) return false;
  const status = err?.status || err?.response?.status;
  const message = (err?.message || '') + (err?.error?.message || '');
  const code = err?.code || err?.error?.code || '';
  // 中转站：401 可能是认证中间件抖动，500/502/503 是后端瞬断
  if (status === 401 || status === 429 || (status >= 500 && status < 600)) return true;
  // 网络层错误
  if (code === 'ECONNRESET' || code === 'ETIMEDOUT' || code === 'ECONNREFUSED' || code === 'ENOTFOUND') return true;
  if (message.includes('fetch failed') || message.includes('timeout') || message.includes('abort')) return true;
  return false;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 打印 token 用量与前缀缓存命中率。
 * DeepSeek 官方返回 prompt_cache_hit_tokens；OpenAI 风格渠道返回 prompt_tokens_details.cached_tokens。
 * 两者都没有时只打印用量，不打印命中率。
 */
function logUsage(label, usage) {
  if (!usage) return;
  const prompt = usage.prompt_tokens ?? 0;
  const completion = usage.completion_tokens ?? 0;
  const hit = usage.prompt_cache_hit_tokens ?? usage.prompt_tokens_details?.cached_tokens;
  if (hit != null && prompt > 0) {
    const pct = ((hit / prompt) * 100).toFixed(0);
    console.log(`[cache] ${label}: 命中 ${hit}/${prompt} prompt tokens (${pct}%) | 输出 ${completion}`);
  } else {
    console.log(`[usage] ${label}: prompt ${prompt} | 输出 ${completion}`);
  }
}

/**
 * 合并连续同角色（非 system）消息，适配 LM Studio 等严格 Jinja 模板
 * 仅处理 user/assistant 的连续同角色，不合并 system 消息（system 分层是有意设计）
 */
function mergeConsecutiveRoles(messages) {
  const merged = messages.map(message => ({ ...message }));
  for (let i = merged.length - 1; i > 0; i--) {
    if (merged[i].role !== 'system' && merged[i].role === merged[i - 1].role) {
      merged[i - 1].content += '\n\n' + merged[i].content;
      merged.splice(i, 1);
    }
  }
  return merged;
}

/** 免费鸡蛋同步请求：依次尝试本轮尚未失败过的免费模型，每个模型只请求一次 */
async function _chatSyncFreeEgg(messages, opts) {
  throwIfSyncAborted(opts.signal);
  const candidates = freeEggCandidates();
  if (candidates.length === 0) {
    const err = new Error('free egg: all models already failed in this session');
    err.__freeEggFailover = true;
    throw err;
  }
  let lastError = null;
  for (const model of candidates) {
    throwIfSyncAborted(opts.signal);
    if (!config.llm.freeEgg) {
      lastError = lastError || new Error('free egg disabled');
      lastError.__freeEggFailover = true;
      throw lastError;
    }
    try {
      return await _chatSyncInner(messages, { ...opts, model, retries: 0 });
    } catch (err) {
      throwIfSyncAborted(opts.signal, err);
      if (opts.freeEggFailover === false || isBlockedError(err)) throw err;
      lastError = err;
      if (recordFreeEggFailure(model, err)) {
        err.__freeEggFailover = true;
        throw err;
      }
    }
  }
  throwIfSyncAborted(opts.signal);
  if (config.llm.freeEgg) {
    updateFreeEggEnabled(false);
    resetClient();
    _freeEggFailedModels.clear();
  }
  lastError.__freeEggFailover = true;
  throw lastError;
}

/**
 * 非流式聊天（用于摘要、实体抽取、情绪评估等任务）
 * 免费模型耗尽后恢复原功能配置。功能配置请求失败时再用全局默认模型重发。
 * @param {number} opts.retries - 最大重试次数（默认 2，共 3 次尝试）
 * @param {number} opts.retryDelay - 初始重试延迟 ms（默认 1000，指数退避 ×2）
 * @param {AbortSignal} opts.signal - 覆盖排队、退避、请求与免费模型切换；取消后不再重发
 * @param {number} opts.timeout - SDK 单次请求超时 ms（不含排队）；缺省沿用 SDK 默认
 * @param {number} opts.maxRetries - SDK 内部重试次数；与外层 retries 独立，缺省不变
 * @param {boolean} opts.returnMeta - true 时返回 { content, finishReason }（判断是否被服务端长度限制截断）；缺省仍只返回 content 字符串
 * @param {boolean} opts.freeEggFailover - false 禁止免费模型轮换/回退自有端点，缺省保持旧行为
 * @param {boolean} opts.interactive - 交互任务可绕过后台队列；独立于功能选择的 LLM 配置。
 * 单次请求用 { signal, timeout: 10000, retries: 0, maxRetries: 0, freeEggFailover: false }。
 */
export async function chatSync(messages, opts = {}) {
  throwIfSyncAborted(opts.signal);
  if (opts.timeout !== undefined && (!Number.isSafeInteger(opts.timeout) || opts.timeout < 1 || opts.timeout > 2147483647)) {
    throw new TypeError('chatSync timeout must be a positive integer in milliseconds');
  }
  if (opts.maxRetries !== undefined && (!Number.isSafeInteger(opts.maxRetries) || opts.maxRetries < 0)) {
    throw new TypeError('chatSync maxRetries must be a nonnegative integer');
  }
  opts = { ...opts, [requestRoute]: getLlmRouteContext(opts) };
  messages = await compressLlmImageInputs(messages);
  let result;
  try {
    if (opts[requestRoute].freeEgg) {
      try {
        result = await _chatSyncFreeEgg(messages, opts);
      } catch (err) {
        throwIfSyncAborted(opts.signal, err);
        if (!err?.__freeEggFailover || opts.freeEggFailover === false) throw err;
        console.warn(`[free-egg] ▸ 立即改用自有配置重发本次请求 (${opts.label || 'sync'})`);
        opts = { ...opts, [requestRoute]: opts[requestRoute][ownRoute] };
        result = await _chatSyncInner(messages, opts);
      }
    } else {
      result = await _chatSyncInner(messages, opts);
    }
  } catch (err) {
    throwIfSyncAborted(opts.signal, err);
    const fallback = !opts[requestRoute].freeEgg && defaultRequestOptions(opts, err);
    if (!fallback) throw err;
    result = await _chatSyncInner(messages, fallback);
  }
  if (result.finishReason === 'content_filter' && !result.content?.trim()) throw new CompletionBlockedError();
  return opts.returnMeta ? result : result.content;
}

// Sync-path helpers only; streaming and the shared semaphore API retain their existing contract.
function throwIfSyncAborted(signal, error) {
  if (signal?.aborted) throw signal.reason ?? new DOMException('The operation was aborted', 'AbortError');
  if (error?.name === 'AbortError' || error?.name === 'APIUserAbortError') throw error;
}

function awaitSyncSignal(promise, signal) {
  if (!signal) return promise;
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason ?? new DOMException('The operation was aborted', 'AbortError'));
    signal.addEventListener('abort', abort, { once: true });
    // Attach both handlers even for pre-abort, so a late semaphore resolution/rejection is observed.
    promise.then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
    if (signal.aborted) { signal.removeEventListener('abort', abort); abort(); }
  });
}

async function acquireSyncSlot(signal) {
  throwIfSyncAborted(signal);
  let acquired = false, abandoned = false;
  const pending = acquireSlot().then(() => {
    // The existing semaphore cannot remove queued waiters. Return a cancelled waiter's slot immediately.
    if (abandoned) releaseSlot();
    else acquired = true;
  });
  try {
    await awaitSyncSignal(pending, signal);
    throwIfSyncAborted(signal);
  } catch (error) {
    abandoned = true;
    if (acquired) releaseSlot();
    throw error;
  }
}

async function syncRetryDelay(ms, signal) {
  throwIfSyncAborted(signal);
  let timer;
  try { await awaitSyncSignal(new Promise(resolve => { timer = setTimeout(resolve, ms); }), signal); }
  finally { clearTimeout(timer); }
  throwIfSyncAborted(signal);
}

/**
 * 用当前或表单中的 LLM 配置发一次最小对话请求，用于设置页的连接测试。
 * 不修改全局 config，也不走免费鸡蛋/并发队列，避免影响真实聊天请求。
 */
export async function testLlmConnection({ profileId, baseURL = config.llm.baseURL, apiKey = config.llm.apiKey, model = config.llm.model, maxTokens = config.llm.maxTokens, thinkingMode = config.llm.thinkingMode, headers = {}, extraBody = {}, connectionType = config.llm.connectionType, vertexServiceAccount = config.llm.vertexServiceAccount, vertexRegion = config.llm.vertexRegion } = {}) {
  if (connectionType === 'magpie') {
    ({ baseURL, apiKey, model, maxTokens } = MAGPIE_PRESET);
    headers = {};
    extraBody = {};
  }
  if (maxTokens !== undefined && !isValidMaxTokens(maxTokens)) throw Object.assign(new Error('MAX_tokens 必须为正整数'), { status: 400 });
  const effectiveBaseURL = connectionType === 'vertexai' ? vertexBaseURL(vertexRegion) : String(baseURL || '').trim().replace(/\/+$/, '');
  if (!effectiveBaseURL) throw new Error('API 地址未配置');
  try {
    const parsed = new URL(effectiveBaseURL);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('unsupported protocol');
  } catch {
    throw new Error('API 地址格式无效');
  }

  const effectiveModel = model || 'deepseek-flash';
  const effectiveApiKey = apiKey ?? '';
  const effectiveHeaders = headers && typeof headers === 'object' && !Array.isArray(headers) ? headers : {};
  const effectiveExtraBody = extraBody && typeof extraBody === 'object' && !Array.isArray(extraBody) ? extraBody : {};

  const clientOptions = {
    baseURL: effectiveBaseURL,
    apiKey: effectiveApiKey || 'free-egg',
    timeout: 15000,
    maxRetries: 0,
  };
  if (Object.keys(effectiveHeaders).length) clientOptions.defaultHeaders = effectiveHeaders;
  if (!effectiveApiKey) {
    clientOptions.defaultHeaders = { Authorization: null, ...(clientOptions.defaultHeaders || {}) };
  }
  const client = connectionType === 'vertexai'
    ? createVertexClient({ vertexServiceAccount, vertexRegion, headers: effectiveHeaders, timeout: 15000 })
    : new OpenAI(clientOptions);

  const params = {
    model: effectiveModel,
    messages: [{ role: 'user', content: 'ping' }],
  };
  const thinking = thinkingMode === 'omit' ? null : { type: thinkingMode === 'enabled' ? 'enabled' : 'disabled' };
  applyThinking(params, thinking, connectionType, 'low', { maxTokens });
  Object.assign(params, effectiveExtraBody);
  applyOutputTokenLimit(params, maxTokens, effectiveBaseURL);

  const startedAt = Date.now();
  const response = await createWithThinkingFallback(
    active => createProfileCompletion(client, {
      profileId, connectionType, model: effectiveModel, baseURL: effectiveBaseURL,
    }, active, undefined, true),
    params,
    { llm: { baseURL: effectiveBaseURL, connectionType }, extraBody: effectiveExtraBody, forced: false, label: '连接测试' },
  );
  return {
    ok: true,
    model: effectiveModel,
    endpoint: effectiveBaseURL,
    latencyMs: Date.now() - startedAt,
    reply: response?.choices?.[0]?.message?.content?.slice(0, 80) || '',
  };
}

// 日志打印前压缩超大内容：ANIMA3 模板与视觉消息里的图片 base64（几 MB）都不进控制台
function compressLogMessages(messages) {
  return messages.map(m => {
    if (Array.isArray(m.content)) {
      return {
        ...m,
        content: m.content.map(part =>
          part?.type === 'image_url'
            ? { ...part, image_url: { url: `[image base64 omitted: ${String(part.image_url?.url || '').length} chars]` } }
            : part
        ),
      };
    }
    if (m.content && m.content.includes('ANIMA3 提示词生成模板')) {
      return { ...m, content: '# ANIMA3 提示词生成模板 v3.0（已省略，共 ' + m.content.length + ' 字符）' };
    }
    return m;
  });
}

async function _chatSyncInner(messages, opts) {
  const llm = { ...getLlmRouteContext(opts) };
  messages = applyRouteSystemRules(messages, llm);
  const { model = llm.model || 'deepseek-flash', temperature = 0.7, response_format, thinking, forceDisableThinking = false, forceThinkingMode, thinkingEffort, fallbackToConfiguredThinking = false, label = 'sync', retries = 2, retryDelay = 1000, signal, timeout, maxRetries, requestBudget, interactive = false } = opts;
  throwIfSyncAborted(signal);
  if (llm.mergeMessages && !requestBudget) messages = mergeConsecutiveRoles(messages);
  const queueStart = Date.now();
  const limited = !llm.foreground && (llm.queueLegacyInteractive || !interactive) && _limitEnabled();
  if (limited) await acquireSyncSlot(signal);
  const queueMs = Date.now() - queueStart;
  try {
  throwIfSyncAborted(signal);
  const requestOptions = {};
  if (signal !== undefined) requestOptions.signal = signal;
  if (timeout !== undefined) requestOptions.timeout = timeout;
  if (maxRetries !== undefined) requestOptions.maxRetries = maxRetries;
  let params = {
    model,
    messages,
  };
  // temperature 为 null 时不发送（deepseek-reasoner 不支持此参数）
  if (temperature != null) {
    params.temperature = temperature;
  }
  if (response_format) {
    params.response_format = response_format;
  }
  // 全局三态配置默认在开启时注入 low 强度；关闭时绝不因 thinkingEffort 开启思考；选择“不传”时完全省略。
  // 调用方显式传入 thinking/null 时仍可覆盖全局设置。
  const requestedEffort = normalizeThinkingEffort(thinkingEffort, 'low');
  const explicitOff = forceDisableThinking || requestedEffort === 'off';
  const effectiveThinking = explicitOff ? { type: 'disabled' } : (thinking === undefined ? configuredThinking(llm) : thinking);
  applyThinking(params, effectiveThinking, llm.connectionType, requestedEffort, llm);
  // 合并自定义请求体参数（extraBody 可覆盖上述默认值以适配自定义 API）
  const extraBody = llm.extraBody;
  if (extraBody && Object.keys(extraBody).length > 0) {
    Object.assign(params, extraBody);
  }
  const configuredParams = { ...params };
  // 旧业务开关也走完整的提供商参数适配，并且优先于任何开启思考的参数。
  const forcedMode = explicitOff ? 'disabled' : forceThinkingMode;
  if (forcedMode === 'enabled' || forcedMode === 'disabled') {
    applyForcedThinking(params, forcedMode, llm, thinkingEffort ?? 'high');
  }
  applyOutputTokenLimit(params, requestBudget?.maxOutputTokens ?? llm.maxTokens, llm.baseURL);
  let canFallbackThinking = forcedMode === 'enabled' && fallbackToConfiguredThinking;
  llm.sentModel = params.model;

  // 日志打印时压缩 ANIMA3 模板内容，避免刷屏
  const logMsgs = compressLogMessages(messages);
  // 先缓存请求日志，等响应返回后一起输出，避免并行调用时控制台输出串行
  const requestLog =
    `\n══════════ [${providerLabel(llm)} → ${label}] ══════════\n` +
    (forcedMode ? `[thinking-policy] ${JSON.stringify({ model: params.model, forcedMode,
      thinking: params.thinking, reasoning_effort: params.reasoning_effort,
      enable_thinking: params.enable_thinking, reasoningEnabled: params.reasoning?.enabled,
      reasoningEffort: params.reasoning?.effort, templateThinking: params.chat_template_kwargs?.enable_thinking,
      thinkingConfig: params.generationConfig?.thinkingConfig })}\n` : '') +
    JSON.stringify(logMsgs, null, 2) + '\n' +
    '───────────────────────────────────────────────';

  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      // 重试前等待（指数退避）
      if (attempt > 0) {
        const delay = retryDelay * Math.pow(2, attempt - 1);
        console.warn(`[${providerLabel(llm)}] ▸ 第 ${attempt}/${retries} 次重试 (${delay}ms 后退避)...`);
        await syncRetryDelay(delay, signal);
      }

      throwIfSyncAborted(signal);
      requestBudget?.validate(params, messages);
      const sentAt = Date.now();
      const client = getClient(llm);
      const res = await createWithThinkingFallback(
        active => createProfileCompletion(client, llm, active, requestOptions, interactive),
        params,
        {
          llm, extraBody,
          forced: Boolean(forcedMode),
          label,
          signal,
          canFallbackToConfigured: canFallbackThinking,
          configuredParams,
          applyLimits: active => {
            applyOutputTokenLimit(active, requestBudget?.maxOutputTokens ?? llm.maxTokens, llm.baseURL);
            requestBudget?.validate(active, messages);
          },
          onFallbackParams: next => {
            params = next;
            canFallbackThinking = false;
          },
        },
      );
      throwIfSyncAborted(signal);
      const choice = res.choices[0];
      const { content, refusal, tool_calls, function_call } = choice.message;
      const completion = classifyCompletion(choice.finish_reason, refusal, content);

      // 请求+响应一起输出，保证每次调用的日志是完整的原子块
      console.log(requestLog);
      console.log(`[${providerLabel(llm)} ← ${label}] 排队 ${queueMs}ms · 响应 ${Date.now() - sentAt}ms`);
      logResponse(llm, label, content, choice.message.reasoning_content, forcedMode ?? llm.thinkingMode);
      logUsage(label, res.usage);
      recordLlmCall(label, res.usage, { failed: completion.finishReason === 'content_filter' });
      console.log('═════════════════════════════════════════════\n');

      const followup = await continueOnce({
        client, llm, params, completion, hasTools: tool_calls?.length || function_call,
        requestOptions, requestBudget, label, interactive,
      });
      return {
        content: followup?.suffix ? completion.content + followup.suffix : completion.content,
        finishReason: followup?.finishReason ?? completion.finishReason,
        usage: res.usage ?? null,
        model: res.model ?? model,
      };
    } catch (err) {
      throwIfSyncAborted(signal, err);
      lastError = err;
      const status = err?.status || err?.response?.status;
      const code = err?.code || err?.error?.code || '';
      const msg = err?.message || '';


      if (attempt < retries && isRetryableError(err)) {
        console.warn(
          `[${providerLabel(llm)} ← ${label}] 失败 (status=${status}, code=${code}, msg=${msg}), ` +
          `准备重试 (${attempt + 1}/${retries})`
        );
        continue;
      }
      // 不可重试或已耗尽重试次数 → 抛出
      console.log(requestLog);
      console.log(`[${providerLabel(llm)} ← ${label}] ❌ 最终失败: status=${status}, code=${code}, msg=${msg}`);
      recordLlmCall(label, null, { failed: true });
      console.log('═════════════════════════════════════════════\n');
      throw err;
    }
  }
  throw lastError;
  } finally {
    if (limited) releaseSlot();
  }
}

/** 免费鸡蛋流式请求：依次尝试本轮尚未失败过的免费模型，每个模型只请求一次 */
async function* _chatStreamFreeEgg(messages, opts) {
  const candidates = freeEggCandidates();
  if (candidates.length === 0) {
    const err = new Error('free egg: all models already failed in this session');
    err.__freeEggFailover = true;
    throw err;
  }
  let lastError = null;
  for (const model of candidates) {
    if (!config.llm.freeEgg) {
      lastError = lastError || new Error('free egg disabled');
      lastError.__freeEggFailover = true;
      throw lastError;
    }
    // attemptYielded 必须声明在 try 之外：catch 块要读它。
    // 原先写在 try 内，let 的块作用域使 catch 里的读取必然抛 ReferenceError，
    // 于是"已输出内容就不再换模型"的守卫从未生效，真实错误也被替换成 "attemptYielded is not defined"。
    let attemptYielded = false;
    try {
      for await (const delta of _chatStreamInner(messages, { ...opts, model })) {
        attemptYielded = true;
        yield delta;
      }
      return;
    } catch (err) {
      if (isBlockedError(err)) throw err;
      lastError = err;
      if (recordFreeEggFailure(model, err)) {
        err.__freeEggFailover = true;
        throw err;
      }
      // 已输出过内容时不再换模型，避免同一回复拼接两段不同模型的输出
      if (attemptYielded) throw err;
    }
  }
  if (config.llm.freeEgg) {
    updateFreeEggEnabled(false);
    resetClient();
    _freeEggFailedModels.clear();
  }
  lastError.__freeEggFailover = true;
  throw lastError;
}

/**
 * 流式聊天（用于对话）
 * 首段内容发出前允许按配置回退，已开始的回复不重放。
 * @returns {AsyncGenerator<string>}
 */
export async function* chatStream(messages, opts = {}) {
  opts = { ...opts, [requestRoute]: getLlmRouteContext(opts) };
  messages = await compressLlmImageInputs(messages);
  if (!opts[requestRoute].freeEgg) {
    yield* streamWithDefault(messages, opts, _chatStreamInner);
    return;
  }
  let anyYielded = false;
  try {
    for await (const delta of _chatStreamFreeEgg(messages, opts)) {
      anyYielded = true;
      yield delta;
    }
  } catch (err) {
    if (!err?.__freeEggFailover || anyYielded || opts.signal?.aborted) throw err;
    console.warn(`[free-egg] ▸ 立即改用自有配置重发本次请求 (${opts.label || 'stream'})`);
    yield* streamWithDefault(messages, { ...opts, [requestRoute]: opts[requestRoute][ownRoute] }, _chatStreamInner);
  }
}

async function* _chatStreamInner(messages, opts) {
  const llm = { ...getLlmRouteContext(opts) };
  messages = applyRouteSystemRules(messages, llm);
  const {
    model = llm.model || 'deepseek-flash',
    temperature = 0.7,
    thinking,
    forceDisableThinking = false,
    forceThinkingMode,
    thinkingEffort,
    label = 'stream',
    signal, // AbortSignal：客户端断开时中止上游请求，避免空烧 token
  } = opts;
  if (llm.mergeMessages) messages = mergeConsecutiveRoles(messages);
  const queueStart = Date.now();
  const limited = !llm.foreground && _limitEnabled();
  if (limited) await acquireSyncSlot(signal);
  const queueMs = Date.now() - queueStart;
  let total = '';
  let reasoning = '';
  let usage = null;
  let completionRecorded = false;
  const textBuffer = createRelayTextBuffer();
  llm.sentModel = llm.extraBody?.model ?? model;

  try {
    console.log(`\n══════════ [${providerLabel(llm)} → ${label}] ══════════`);
    // 压缩 ANIMA3 等超长模板的日志输出
    const logMsgs = compressLogMessages(messages);
    console.log(JSON.stringify(logMsgs, null, 2));
    console.log('────────────────────────────────────────────────');

    const params = {
      model,
      messages,
      temperature,
      stream: true,
    };

    const requestedEffort = normalizeThinkingEffort(thinkingEffort, 'low');
    const explicitOff = forceDisableThinking || requestedEffort === 'off';
    const effectiveThinking = explicitOff ? { type: 'disabled' } : (thinking === undefined ? configuredThinking(llm) : thinking);
    applyThinking(params, effectiveThinking, llm.connectionType, requestedEffort, llm);

    // 流式 usage（缓存命中率）：末尾 chunk 携带。仅对官方 API 发送，
    // 第三方渠道可能不认识 stream_options 直接报错。
    if (isDeepseek(llm)) {
      params.stream_options = { include_usage: true };
    }

    // 合并自定义请求体参数（extraBody 可覆盖上述默认值以适配自定义 API）
    const extraBody = llm.extraBody;
    if (extraBody && Object.keys(extraBody).length > 0) {
      Object.assign(params, extraBody);
    }
    const forcedMode = explicitOff ? 'disabled' : forceThinkingMode;
    if (forcedMode === 'enabled' || forcedMode === 'disabled') {
      applyForcedThinking(params, forcedMode, llm, thinkingEffort ?? 'high');
    }
    applyOutputTokenLimit(params, llm.maxTokens, llm.baseURL);

    const sentAt = Date.now();
    const client = getClient(llm);
    const requestOptions = { signal };
    let effectiveParams = params;
    const stream = await createWithThinkingFallback(
      active => createProfileCompletion(client, llm, active, requestOptions, opts.interactive !== false),
      params,
      {
        llm, extraBody, forced: Boolean(forcedMode), label, signal,
        onFallbackParams: next => { effectiveParams = next; },
      },
    );

    console.log(`[${providerLabel(llm)} ← ${label} start]`);

    let finishReason;
    let refusal = false;
    let hasTools = false;
    for await (const chunk of stream) {
      if (signal?.aborted) {
        // 客户端已断开：主动终止上游流，不再消耗后续 token
        stream.controller?.abort?.();
        break;
      }
      if (chunk.usage) usage = chunk.usage;
      const choice = chunk.choices?.[0];
      if (choice?.finish_reason && finishReason !== 'content_filter') finishReason = choice.finish_reason;
      const messageDelta = choice?.delta;
      refusal ||= Boolean(messageDelta?.refusal);
      hasTools ||= Boolean(messageDelta?.tool_calls?.length || messageDelta?.function_call);
      if (typeof messageDelta?.reasoning_content === 'string') reasoning += messageDelta.reasoning_content;
      const delta = messageDelta?.content;
      if (delta) {
        if (!total) console.log(`[${providerLabel(llm)} ← ${label}] 排队 ${queueMs}ms · 首字 ${Date.now() - sentAt}ms`);
        total += delta;
        const text = textBuffer.push(delta);
        if (text) yield text;
      }
    }

    const completion = classifyCompletion(finishReason, refusal, total);
    const pending = textBuffer.finish(completion);
    if (pending && !signal?.aborted) yield pending;
    console.log(`[${providerLabel(llm)} ← ${label} end]`);
    logResponse(llm, label, completion.content || '(empty)', reasoning, forcedMode ?? llm.thinkingMode);
    logUsage(label, usage);
    recordLlmCall(label, usage, { failed: completion.finishReason === 'content_filter' });
    completionRecorded = true;
    console.log('═══════════════════════════════════════════════\n');
    const followup = await continueOnce({
      client, llm, params: effectiveParams, completion, hasTools, requestOptions, label, interactive: opts.interactive !== false,
    });
    if (followup?.suffix) {
      yield followup.suffix;
    } else if (!signal?.aborted && (completion.finishReason === 'content_filter' || followup?.finishReason === 'content_filter')) {
      throw new CompletionBlockedError();
    }
  } catch (err) {
    if (reasoning) logReasoning(llm, `${label}（流中断，已收到的部分）`, reasoning);
    // 客户端主动中断不是错误，静默返回
    if (signal?.aborted || err.name === 'AbortError') {
      console.log(`[${providerLabel(llm)} ← ${label}] aborted by client`);
      return;
    }
    const pending = textBuffer.finish(classifyCompletion(null, false, total));
    if (pending) yield pending;
    console.error(`[${providerLabel(llm)} ← ${label}] stream error:`, err.message);
    if (!completionRecorded) recordLlmCall(label, usage, { failed: true });
    throw err;
  } finally {
    if (limited) releaseSlot();
  }
}

/**
 * 生成文本嵌入（通过本地向量服务，不调 DeepSeek）
 * @deprecated 嵌入用本地向量服务，此函数仅作 fallback 标注
 */
export async function embedText(text) {
  const res = await fetch(`${config.vectorService.url}/embed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error(`Vector service error: ${res.status}`);
  const data = await res.json();
  return data.embedding;
}
