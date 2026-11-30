import { config, getNovelaiApiKey } from '../config.js';
import { checkNovelaiConnection } from './novelaiClient.js';
import { broadcast } from './unifiedStreamBus.js';

export const IMAGE_SERVICE_UNAVAILABLE = '图片服务未连接';
export const IMAGE_SERVICE_UNAVAILABLE_CODE = 'image_service_unavailable';

const PROVIDERS = ['comfyui', 'novelai'];
const TICK_MS = 15_000;
const DOWN_RECHECK_MS = 15_000;
// NovelAI is a paid remote API, so while it works we only look at it occasionally
// and rely on real generation failures to notice an outage sooner.
const UP_RECHECK_MS = { comfyui: 30_000, novelai: 5 * 60_000 };

const state = new Map(PROVIDERS.map(p => [p, { connected: null, checkedAt: null, detail: null, nextCheckAt: 0, checking: null }]));
let timer = null;

export const normalizeImageProvider = value => value === 'novelai' ? 'novelai' : 'comfyui';
export const activeImageProvider = () => normalizeImageProvider(config.comfyui.imageProvider);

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

  const baseUrl = String(url || config.comfyui.url || '').replace(/\/+$/, '');
  try {
    const cres = await fetch(`${baseUrl}/system_stats`, { signal: AbortSignal.timeout(timeoutMs ?? 3000) });
    if (cres.ok) {
      const stats = await cres.json().catch(() => ({}));
      return {
        connected: true,
        provider: 'comfyui',
        url: baseUrl,
        device: stats.devices?.[0]?.name || stats.system?.device || 'unknown',
        vram_total: stats.devices?.[0]?.vram_total || 0,
      };
    }
    return { connected: false, provider: 'comfyui', url: baseUrl, error: `HTTP ${cres.status}` };
  } catch (err) {
    return { connected: false, provider: 'comfyui', url: baseUrl, error: err?.cause?.code || err?.name || err?.message };
  }
}

function snapshotOf(provider) {
  const s = state.get(provider);
  return { connected: s.connected, checkedAt: s.checkedAt, detail: s.detail };
}

export function getImageServiceStatus() {
  const provider = activeImageProvider();
  return {
    provider,
    available: state.get(provider).connected !== false,
    message: state.get(provider).connected === false ? IMAGE_SERVICE_UNAVAILABLE : null,
    providers: Object.fromEntries(PROVIDERS.map(p => [p, snapshotOf(p)])),
  };
}

function setState(provider, connected, detail) {
  const s = state.get(provider);
  const changed = s.connected !== connected;
  s.connected = connected;
  s.detail = detail || null;
  s.checkedAt = new Date().toISOString();
  s.nextCheckAt = Date.now() + (connected === false ? DOWN_RECHECK_MS : UP_RECHECK_MS[provider]);
  if (changed) {
    console.log(`[imageHealth] ${provider} ${connected === false ? 'unreachable' : connected ? 'reachable' : 'unknown'}${detail ? ` (${detail})` : ''}`);
    broadcast('image_service_status', getImageServiceStatus());
  }
}

/** Only an explicit failed probe blocks requests; an unknown state lets them through. */
export function isImageProviderUnavailable(provider = activeImageProvider()) {
  return state.get(normalizeImageProvider(provider)).connected === false;
}

export function unavailableImageResult() {
  return { success: false, images: [], source: null, error: IMAGE_SERVICE_UNAVAILABLE, errorCode: IMAGE_SERVICE_UNAVAILABLE_CODE };
}

const TRANSPORT_CODES = /ECONNREFUSED|ECONNRESET|ETIMEDOUT|EHOSTUNREACH|ENETUNREACH|ENOTFOUND|EAI_AGAIN|UND_ERR_CONNECT_TIMEOUT|UND_ERR_SOCKET/;

export function isTransportError(err) {
  if (!err) return false;
  if (err.transport === true) return true;
  const code = String(err.cause?.code || err.code || '');
  if (TRANSPORT_CODES.test(code)) return true;
  return err.message === 'fetch failed' || err.name === 'TimeoutError';
}

/**
 * A generation that could not reach the service marks it down right away, so the
 * queued requests behind it fail fast instead of each waiting for their own timeout.
 */
export function reportImageProviderFailure(provider, err) {
  if (!isTransportError(err)) return false;
  setState(normalizeImageProvider(provider), false, err.cause?.code || err.code || err.message);
  return true;
}

export function reportImageProviderSuccess(provider) {
  const p = normalizeImageProvider(provider);
  if (state.get(p).connected !== true) setState(p, true, null);
}

export function checkImageProvider(provider) {
  const p = normalizeImageProvider(provider);
  const s = state.get(p);
  if (s.checking) return s.checking;
  s.checking = (async () => {
    try {
      const result = await checkImageProviderConnection({ provider: p, timeoutMs: p === 'novelai' ? 10_000 : 3000 });
      if (result.connected === true) setState(p, true, null);
      // NovelAI reports null when the relay has no probe endpoint; we cannot tell, so do not block.
      else if (result.connected === null) setState(p, null, result.error);
      else setState(p, false, result.error);
    } catch (err) {
      setState(p, false, err?.message);
    } finally {
      s.checking = null;
    }
    return snapshotOf(p);
  })();
  return s.checking;
}

function tick() {
  const active = activeImageProvider();
  const now = Date.now();
  for (const p of PROVIDERS) {
    const s = state.get(p);
    // Inactive providers are only watched while some forced-provider path left them marked down.
    if (p !== active && s.connected !== false) continue;
    if (now >= s.nextCheckAt) checkImageProvider(p);
  }
}

export function startImageServiceHealth() {
  if (timer) return;
  tick();
  timer = setInterval(tick, TICK_MS);
  timer.unref();
}

/** Called after the image settings change so the new address is judged on its own. */
export function resetImageServiceHealth() {
  for (const p of PROVIDERS) {
    const s = state.get(p);
    s.connected = null;
    s.detail = null;
    s.nextCheckAt = 0;
  }
  broadcast('image_service_status', getImageServiceStatus());
  if (timer) tick();
}
