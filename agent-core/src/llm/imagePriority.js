import { config } from '../config.js';
import { touchImageChat } from '../services/gemmaGpu.js';

// 单个 OpenAI 兼容配置可选用生图优先。主模型和备用模型共用网关与凭据。
// 环境变量、单位、接口格式和停用方式见 agent-core/.env.example。
function setting(key) {
  return process.env['LLM_IMAGE_PRIORITY_' + key]?.trim() || '';
}

function integer(key, fallback, min = 1) {
  const value = Number(setting(key) || fallback);
  return Number.isInteger(value) && value >= min && value <= 2_147_483_647 ? value : fallback;
}

function loadPolicy() {
  const baseURL = setting('BASE_URL');
  const model = setting('MODEL');
  const fallback = setting('FALLBACK_MODEL');
  const statusURL = setting('STATUS_URL');
  const localModel = setting('LOCAL_MODEL');
  const metadata = setting('PRIMARY_METADATA');
  try {
    if (!baseURL || !model || !fallback || model === fallback) throw new Error();
    if (statusURL && !['http:', 'https:'].includes(new URL(statusURL).protocol)) throw new Error();
    if (localModel && !statusURL) throw new Error();
    const primaryMetadata = metadata ? JSON.parse(metadata) : null;
    if (metadata && (!primaryMetadata || Array.isArray(primaryMetadata) || typeof primaryMetadata !== 'object'
        || Object.values(primaryMetadata).some(v => typeof v !== 'string'))) throw new Error();
    return { baseURL, model, fallback, statusURL, localModel, primaryMetadata, effortOnly: setting('EFFORT_ONLY') === 'true' };
  } catch {
    console.warn('[生图优先] 网关、模型、状态地址或附加字段配置不完整或无效，沿用原调用路径。');
    return null;
  }
}

const policy = loadPolicy();
const MAX_WAITING = integer('MAX_WAITING', 3);
const POLL_MS = integer('POLL_MS', 2000, 250);
const COOL_MS = integer('COOLDOWN_MS', 5000, 0);
const MAX_WAIT_MS = integer('MAX_WAIT_MS', 240_000);

async function readStatus(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(1200), redirect: 'error',
  });
  if (!res.ok) {
    await res.body?.cancel();
    throw new Error('HTTP ' + res.status);
  }
  return res.json();
}

let idleSince = null;
let probe;
async function availability() {
  const [local, comfy] = await Promise.allSettled([
    policy.statusURL ? readStatus(policy.statusURL) : null,
    // Only a count. ComfyUI includes both the current workflow and pending jobs.
    readStatus(config.comfyui.url + '/prompt'),
  ]);
  const remaining = comfy.value?.exec_info?.queue_remaining;
  const offline = comfy.reason?.cause?.code === 'ECONNREFUSED';
  const now = performance.now();
  if (!offline && remaining !== 0) idleSince = 0;
  else if (remaining === 0 && idleSince === 0) idleSince = now;
  if (offline) idleSince = null;
  const status = local.value;
  if (policy.statusURL && (!status?.loaded || !Number.isInteger(status.activity?.in_flight)
      || (policy.localModel && status.model !== policy.localModel))) {
    return 'offline';
  }
  // A timeout can mean the image server is saturated. Only connection refusal means it's off.
  if (!offline && remaining !== 0) return 'image';
  if (idleSince !== null && now - idleSince < COOL_MS) return 'cooldown';
  return status?.activity?.in_flight > 0 ? 'busy' : 'ready';
}

function check() {
  return probe ??= availability().finally(() => { probe = null; });
}

const waiting = [];
let reserved = false;
let polling = false;
let timer;

function reserve() {
  reserved = true;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    reserved = false;
    void drain();
  };
}

async function drain() {
  if (polling || !waiting.length) return;
  clearTimeout(timer);
  polling = true;
  try {
    const state = await check();
    if (state === 'offline') {
      for (const job of [...waiting]) job.finish('offline');
    } else if (state === 'ready' && !reserved && waiting.length) {
      waiting[0].finish('local', reserve());
    }
  } finally {
    polling = false;
    if (waiting.length) {
      const remaining = idleSince ? idleSince + COOL_MS - performance.now() : 0;
      timer = setTimeout(drain, remaining > 0 ? Math.min(remaining, POLL_MS) : POLL_MS);
    }
  }
}

async function acquire(interactive, signal) {
  signal?.throwIfAborted();
  if (interactive) {
    if (reserved || waiting.length) return { reason: 'busy' };
    const state = await check();
    signal?.throwIfAborted();
    if (state !== 'ready') return { reason: state };
    return reserved || waiting.length ? { reason: 'busy' } : { reason: 'local', release: reserve() };
  }
  if (waiting.length >= MAX_WAITING) return { reason: 'overflow' };
  return new Promise((resolve, reject) => {
    const job = {
      finish(reason, release) {
        const index = waiting.indexOf(job);
        if (index < 0) return;
        waiting.splice(index, 1);
        clearTimeout(timeout);
        signal?.removeEventListener('abort', abort);
        if (!waiting.length) clearTimeout(timer);
        if (reason === 'abort') reject(signal.reason);
        else resolve({ reason, release });
      },
    };
    const abort = () => job.finish('abort');
    const timeout = setTimeout(() => job.finish('timeout'), MAX_WAIT_MS);
    signal?.addEventListener('abort', abort, { once: true });
    waiting.push(job);
    void drain();
  });
}

// 仅转换所选网关的参数格式，保留业务档位。常规创作默认 low 以降低延迟，显式关闭仍为 none。
export async function dispatch(client, llm, params, options, interactive) {
  // 同一配置可能临时更换网关或覆盖请求模型，此时不探测、不改写、不排队。
  if (!policy || llm.baseURL !== policy.baseURL || llm.model !== policy.model || params.model !== policy.model) {
    return client.chat.completions.create(params, options);
  }
  touchImageChat(config.comfyui.url, llm.rawFeatureId);
  const start = performance.now();
  const vision = params.messages?.some(m => Array.isArray(m.content)
    && m.content.some(p => p?.type === 'image_url' || p?.type === 'input_image'));
  const slot = vision ? { reason: 'vision' } : await acquire(interactive || llm.foreground, options?.signal);
  let release = slot.release;
  try {
    options?.signal?.throwIfAborted();
    const body = { ...params, model: release ? policy.model : policy.fallback };
    if (policy.effortOnly) {
      if (body.thinking?.type === 'disabled') body.reasoning_effort = 'none';
      if (body.reasoning_effort != null) delete body.thinking;
    }
    if (release && policy.primaryMetadata) {
      body.metadata = { ...body.metadata, ...policy.primaryMetadata };
    }
    llm.sentModel = body.model;
    console.log('[生图优先] %s · %s · %s · %dms', llm.rawFeatureId || 'chat', slot.reason,
      body.model, Math.round(performance.now() - start));
    const response = await client.chat.completions.create(body, options);
    if (!release || !body.stream) return response;

    // Hand the reservation to the iterator until EOF, abort or early return.
    const finish = release;
    release = null;
    return {
      controller: response.controller,
      async *[Symbol.asyncIterator]() {
        try { yield* response; }
        finally { finish(); }
      },
    };
  } finally {
    release?.();
  }
}
