import { config, getNovelaiApiKey } from '../config.js';
import { checkNovelaiConnection } from './novelaiClient.js';
import { broadcast } from './unifiedStreamBus.js';

export const IMAGE_SERVICE_UNAVAILABLE = '图片服务未连接';
export const IMAGE_SERVICE_UNAVAILABLE_CODE = 'image_service_unavailable';

const PROVIDERS = ['comfyui', 'novelai'];
const TICK_MS = 15_000;
const DOWN_RECHECK_MS = 15_000;
const UP_RECHECK_MS = 30_000;

const newLocalState = () => ({ connected: null, checkedAt: null, detail: null, nextCheckAt: 0, checking: false });
let localState = newLocalState();
let timer = null;

export const normalizeImageProvider = value => value === 'novelai' ? 'novelai' : 'comfyui';
const activeImageProvider = () => normalizeImageProvider(config.comfyui.imageProvider);

// On-demand diagnostics used by the settings page, including for remote providers.
export async function checkImageProviderConnection({ provider, url, apiKey, model, apiFormat, proxyUrl, timeoutMs } = {}) {
  const activeProvider = normalizeImageProvider(provider);
  if (activeProvider === 'novelai') {
    return { provider: activeProvider, ...await checkNovelaiConnection({
      apiFormat: apiFormat ?? config.comfyui.novelaiApiFormat,
      url: url ?? config.comfyui.novelaiUrl,
      apiKey: apiKey ?? getNovelaiApiKey(), model: model ?? config.comfyui.novelaiModel,
      proxyUrl: proxyUrl ?? config.comfyui.novelaiProxyUrl,
      timeoutMs,
    }) };
  }
  return checkComfyConnection(url || config.comfyui.url, { timeoutMs });
}

async function checkComfyConnection(url, { timeoutMs, background = false } = {}) {
  const baseUrl = String(url || '').replace(/\/+$/, '');
  try {
    const cres = await fetch(`${baseUrl}/system_stats`, {
      signal: AbortSignal.timeout(timeoutMs ?? 3000),
      redirect: background ? 'manual' : 'follow',
    });
    if (cres.ok) {
      const stats = await cres.json().catch(() => ({}));
      return {
        connected: true,
        provider: 'comfyui',
        url: baseUrl,
        device: stats?.devices?.[0]?.name || stats?.system?.device || 'unknown',
        vram_total: stats?.devices?.[0]?.vram_total || 0,
      };
    }
    // An HTTP error from the health endpoint does not establish whether generation works.
    return { connected: background ? null : false, provider: 'comfyui', url: baseUrl, error: `HTTP ${cres.status}` };
  } catch (err) {
    return { connected: false, provider: 'comfyui', url: baseUrl, error: err?.cause?.code || err?.name || err?.message };
  }
}

export function isLoopbackUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    return url.hostname === 'localhost' || url.hostname === 'localhost.'
      || url.hostname === '[::1]' || /^127(?:\.\d{1,3}){3}$/.test(url.hostname);
  } catch {
    return false;
  }
}

export function captureLocalComfyHealth() {
  return isLoopbackUrl(config.comfyui.url) ? localState : null;
}

function snapshotOf(provider) {
  const s = provider === 'comfyui' ? captureLocalComfyHealth() : null;
  return { connected: s?.connected ?? null, checkedAt: s?.checkedAt ?? null, detail: s?.detail ?? null };
}

export function getImageServiceStatus() {
  const provider = activeImageProvider();
  const available = !isImageProviderUnavailable(provider);
  return {
    provider,
    available,
    message: available ? null : IMAGE_SERVICE_UNAVAILABLE,
    providers: Object.fromEntries(PROVIDERS.map(p => [p, snapshotOf(p)])),
  };
}

function setLocalState(health, connected, detail) {
  if (health !== localState) return;
  const changed = health.connected !== connected;
  health.connected = connected;
  health.detail = detail || null;
  health.checkedAt = new Date().toISOString();
  health.nextCheckAt = Date.now() + (connected === false ? DOWN_RECHECK_MS : UP_RECHECK_MS);
  if (changed) {
    console.log(`[imageHealth] comfyui ${connected === false ? 'unreachable' : connected ? 'reachable' : 'unknown'}${detail ? ` (${detail})` : ''}`);
    broadcast('image_service_status', getImageServiceStatus());
  }
}

export function isImageProviderUnavailable(provider = activeImageProvider()) {
  return provider === 'comfyui' && captureLocalComfyHealth()?.connected === false;
}

export function unavailableImageResult() {
  return { success: false, images: [], source: null, error: IMAGE_SERVICE_UNAVAILABLE, errorCode: IMAGE_SERVICE_UNAVAILABLE_CODE };
}

const TRANSPORT_CODES = /ECONNREFUSED|ECONNRESET|ETIMEDOUT|EHOSTUNREACH|ENETUNREACH|ENOTFOUND|EAI_AGAIN|UND_ERR_CONNECT_TIMEOUT|UND_ERR_SOCKET/;

export function reportComfyConnectionFailure(health, err) {
  const code = err?.cause?.code || err?.code;
  if (!TRANSPORT_CODES.test(code || '') && err?.message !== 'fetch failed' && err?.name !== 'TimeoutError') return false;
  if (health) setLocalState(health, false, code || err.message);
  return true;
}

export function reportComfyConnectionSuccess(health) {
  if (health && health.connected !== true) setLocalState(health, true, null);
}

async function tick() {
  const health = captureLocalComfyHealth();
  if (!health || (activeImageProvider() !== 'comfyui' && health.connected !== false)) return;
  if (health.checking || Date.now() < health.nextCheckAt) return;
  health.checking = true;
  try {
    const result = await checkComfyConnection(config.comfyui.url, { background: true });
    setLocalState(health, result.connected, result.error);
  } finally {
    health.checking = false;
  }
}

export function startImageServiceHealth() {
  if (timer) return;
  tick();
  timer = setInterval(tick, TICK_MS);
  timer.unref();
}

export function resetImageServiceHealth() {
  localState = newLocalState();
  broadcast('image_service_status', getImageServiceStatus());
  if (timer) tick();
}
