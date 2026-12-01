/**
 * 后台 LLM 任务并发限制器 (Semaphore)
 *
 * - 仅当 config.features.serializeBackgroundLLM 为 true 时生效
 * - 限制后台任务（朋友圈/奇遇/主动聊天配图）的 LLM+ComfyUI 全流程并发数
 * - 云端 API 用户（maxConcurrency = null）零开销
 */

let maxConcurrency = null;
let activeCount = 0;
let waitQueue = [];

export function setMaxConcurrency(n) {
  if (maxConcurrency === (n ?? null)) return;
  maxConcurrency = n ?? null;
  if (maxConcurrency !== null) {
    console.log(`[llmConcurrency] 并发封印生效，后台 LLM 最多同时运行 ${maxConcurrency} 项`);
  } else {
    console.log('[llmConcurrency] 并发封印已解除，后台 LLM 并发不限');
  }
  processQueue();
}

function processQueue() {
  while ((maxConcurrency === null || activeCount < maxConcurrency) && waitQueue.length > 0) {
    const next = waitQueue.shift();
    activeCount++;
    next();
  }
}

export async function acquireSlot(signal) {
  signal?.throwIfAborted();
  if (maxConcurrency === null || activeCount < maxConcurrency) {
    activeCount++;
    return;
  }
  return new Promise((resolve, reject) => {
    const next = () => {
      signal?.removeEventListener('abort', abort);
      resolve();
    };
    const abort = () => {
      const position = waitQueue.indexOf(next);
      if (position !== -1) waitQueue.splice(position, 1);
      reject(signal.reason);
    };
    waitQueue.push(next);
    signal?.addEventListener('abort', abort, { once: true });
    processQueue();
  });
}

export function releaseSlot() {
  activeCount--;
  processQueue();
}

/**
 * 包裹后台 LLM 全流程函数，限制并发
 * @param {() => Promise<T>} fn 后台任务全流程（LLM → ComfyUI）
 * @returns {Promise<T>}
 */
export async function runWithLimit(fn) {
  if (maxConcurrency === null) return fn();
  await acquireSlot();
  try {
    return await fn();
  } finally {
    releaseSlot();
  }
}

/**
 * 从 config 对象读取并应用并发限制
 * @param {object} cfg - config 对象
 */
export function applyFromConfig(cfg) {
  const enabled = cfg.features?.serializeBackgroundLLM;
  if (enabled) {
    setMaxConcurrency(cfg.features.backgroundLLMMaxConcurrency ?? 3);
  } else {
    setMaxConcurrency(null);
  }
}
