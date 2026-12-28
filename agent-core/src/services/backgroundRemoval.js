import { fork } from 'node:child_process';
import sharp from 'sharp';
import { backgroundRemovalModelPath } from './backgroundRemovalModel.js';
import { removeWhiteBackground } from './whiteBackground.js';
import { broadcast } from './unifiedStreamBus.js';

let worker;
let idleTimer;
let retryAfter = 0;
let downloadRetryAfter = 0;
let modelDownload;
let queue = Promise.resolve();

let modelStatus = { phase: 'checking' };

function publishModelStatus(status) {
  modelStatus = status;
  broadcast('background_removal_model', status);
}

export function getBackgroundRemovalModelStatus() {
  return modelStatus;
}

export function startBackgroundRemovalModelSetup() {
  if (modelDownload) return modelDownload;
  modelDownload = (async () => {
    try {
      const model = await backgroundRemovalModelPath();
      if (model) {
        publishModelStatus({ phase: 'ready' });
        console.info('[backgroundRemoval] IS-Net 模型完整性检查通过。');
        return model;
      }
      publishModelStatus({ phase: 'download_start' });
      return await backgroundRemovalModelPath(undefined, { download: true });
    } catch (error) {
      downloadRetryAfter = Date.now() + 5 * 60_000;
      publishModelStatus({ phase: 'download_end', success: false });
      console.warn('[backgroundRemoval] 启动时安装 IS-Net 失败，继续使用原抠白算法：', error.message);
      return null;
    }
  })().then(model => {
    if (model && modelStatus.phase === 'download_start') publishModelStatus({ phase: 'download_end', success: true });
    return model;
  }).finally(() => { modelDownload = undefined; });
  return modelDownload;
}

function installModelInBackground() {
  if (!modelDownload) {
    publishModelStatus({ phase: 'download_start' });
    modelDownload = backgroundRemovalModelPath(undefined, { download: true })
    .then(() => {
      console.info('[backgroundRemoval] IS-Net 抠图模型已安装，后续图片将使用模型处理。');
      publishModelStatus({ phase: 'download_end', success: true });
    })
    .catch(error => {
      downloadRetryAfter = Date.now() + 5 * 60_000;
      console.warn('[backgroundRemoval] IS-Net 模型下载失败，当前继续使用原抠白算法：', error.message);
      publishModelStatus({ phase: 'download_end', success: false });
    })
    .finally(() => { modelDownload = undefined; });
  }
}

function stop(child) {
  if (worker === child) {
    worker = undefined;
    clearTimeout(idleTimer);
  }
  child.kill();
}

async function processSubject(buffer, { signal, character }) {
  signal?.throwIfAborted();
  if (Date.now() < retryAfter) return null;
  clearTimeout(idleTimer);
  if (!worker) {
    const model = await backgroundRemovalModelPath(signal);
    signal?.throwIfAborted();
    if (!model) {
      if (Date.now() >= downloadRetryAfter) installModelInBackground();
      return null;
    }
    worker = fork(new URL('./backgroundRemovalWorker.js', import.meta.url), [model], {
      execArgv: [],
      windowsHide: true,
      serialization: 'advanced',
      stdio: ['ignore', 'inherit', 'inherit', 'ipc'],
    });
    const child = worker;
    child.once('exit', () => {
      if (worker === child) worker = undefined;
    });
  }
  const child = worker;
  child.ref();
  child.channel?.ref();
  try {
    return await new Promise((resolve, reject) => {
      let settled = false;
      // Bound model load/inference as well as native runtime hangs; queued jobs then use the fallback.
      const timeout = setTimeout(() => failed(Error('抠图模型运行超时')), 120000);
      function done(error, output) {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        child.off('message', message);
        child.off('exit', exit);
        child.off('error', failed);
        signal?.removeEventListener('abort', abort);
        if (error) reject(error);
        else resolve(output);
      }
      function message(result) {
        if (result.code === 'UNUSABLE_SUBJECT_MASK') done(Object.assign(new Error(result.error), { code: result.code }));
        else if (result.error) failed(Error(result.error));
        else done(null, result.output);
      }
      function exit(code) {
        done(Error('抠图模型进程已退出：' + code));
      }
      function failed(error) {
        if (!settled) {
          stop(child);
          done(error);
        }
      }
      function abort() {
        failed(signal.reason);
      }
      child.once('message', message);
      child.once('exit', exit);
      child.once('error', failed);
      signal?.addEventListener('abort', abort, { once: true });
      child.send({ buffer, character }, error => {
        if (error) failed(error);
      });
    });
  } finally {
    if (worker === child) {
      // One shared, serialized session across standings, town assets and cards; release idle GPU memory.
      idleTimer = setTimeout(() => stop(child), 60000);
      idleTimer.unref();
      child.unref();
      child.channel?.unref();
    }
  }
}

/**
 * Automatic cutouts use anime-seg IS-Net unless the caller prefers a confirmed white backdrop.
 * Normal cutouts preserve authored alpha and fall back to the original white-background algorithm.
 * Explicit model-only reprocessing always runs inference and requires a usable mask.
 */
export async function removeImageBackground(buffer, {
  signal, character = false, tolerance = 28, softEdges = false, sampleBackdrop = false,
  requireModel = false, preferWhiteBackdrop = false,
} = {}) {
  signal?.throwIfAborted();
  if (!requireModel) {
    const image = sharp(buffer, { limitInputPixels: 67108864 });
    const meta = await image.metadata();
    if (meta.hasAlpha && !(await image.stats()).isOpaque) return image.png().toBuffer();
    if (preferWhiteBackdrop) {
      // 人物模型可能把整栋建筑误判为背景。白底像素素材只抠除与四边连通的底色，
      // 用较窄的容差保留浅色墙面；非白底仍交给模型。
      const cutout = await removeWhiteBackground(buffer, Math.min(tolerance, 12), softEdges, true, { requireUniformBackdrop: true });
      signal?.throwIfAborted();
      if (cutout) return cutout;
    }
  }
  const next = queue.then(async () => {
    try {
      return await processSubject(buffer, { signal, character });
    } catch (error) {
      signal?.throwIfAborted();
      if (error.code !== 'UNUSABLE_SUBJECT_MASK') retryAfter = Date.now() + 60000;
      if (requireModel) throw new Error(`IS-Net 抠图失败：${error.message}`, { cause: error });
      console.warn('[backgroundRemoval] 使用原抠白算法：', error.message);
      return null;
    }
  });
  queue = next.catch(() => {});
  const output = await next;
  signal?.throwIfAborted();
  if (!output && requireModel) throw new Error('IS-Net 模型暂不可用，请稍后重试');
  return output ?? removeWhiteBackground(buffer, tolerance, softEdges, sampleBackdrop);
}
