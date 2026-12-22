import { config, getNovelaiApiKey } from '../config.js';
import { checkNovelaiConnection } from './novelaiClient.js';
import { broadcast } from './unifiedStreamBus.js';

export const IMAGE_SERVICE_UNAVAILABLE = '图片服务未连接';
export const IMAGE_SERVICE_UNAVAILABLE_CODE = 'image_service_unavailable';

const PROVIDERS = ['comfyui', 'novelai'];
const TICK_MS = 15_000;
const DOWN_RECHECK_MS = 15_000;
const UP_RECHECK_MS = 30_000;
const GATEWAY_ERRORS = new Set([502, 503, 504]);

const newComfyState = () => ({
  connected: null, checkedAt: null, detail: null, nextCheckAt: 0, checking: false,
  wasOnline: false, refreshOnConnect: false,
});
let comfyState = newComfyState();
let timer = null;
let onComfyReady;

export const normalizeImageProvider = value => value === 'novelai' ? 'novelai' : 'comfyui';
const activeImageProvider = () => normalizeImageProvider(config.comfyui.imageProvider);

// 设置页可以测试尚未保存的地址，不改变当前服务的连接状态。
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
  return checkComfyConnection(url ?? config.comfyui.url, { timeoutMs });
}

const ADDRESS_HINT = '请填写完整的 ComfyUI 服务地址，例如 http://127.0.0.1:8188。';
export const COMFY_INVALID_RESPONSE = '该地址没有返回 ComfyUI 接口数据。请核对服务地址，检查代理是否跳转到了登录页。';

// 只解释连接问题，不把用户取消、模型缺失或工作流执行错误归为断线。
export function comfyConnectionMessage(err, url = config.comfyui.url) {
  if (err?.name === 'AbortError') return null;
  if (err?.comfyTransport) return err.message;
  const code = err?.cause?.code || err?.code || '';
  const local = isLoopbackUrl(url);
  const check = local ? '请在运行邻舍的电脑上启动 ComfyUI，并核对端口。'
    : '请核对远程地址和端口，确认服务器和转发服务都在运行。';
  if (code === 'ERR_INVALID_URL' || /invalid url|failed to parse url/i.test(err?.message)) return ADDRESS_HINT;
  if (/ENOTFOUND|EAI_AGAIN/.test(code)) return '无法解析 ComfyUI 域名。请核对域名拼写，并检查后端电脑的 DNS 设置。';
  if (/WRONG_VERSION_NUMBER|EPROTO/.test(code)) return '无法建立加密连接。请核对 ComfyUI 地址使用的是 http 还是 https。';
  if (/CERT|TLS|SSL|UNABLE_TO_VERIFY_LEAF_SIGNATURE/.test(code)) return 'ComfyUI 的 HTTPS 验证失败。请检查证书有效期、域名和电脑时间。';
  if (err?.name === 'TimeoutError' || /TIMEOUT|ETIMEDOUT/.test(code)) {
    return local ? '本机 ComfyUI 响应超时。请等它启动完成后重试。'
      : '远程 ComfyUI 响应超时。请检查网络和转发服务，稍后重试。';
  }
  if (code === 'ECONNREFUSED') return `连接被拒绝。${check}`;
  if (/ECONNRESET|UND_ERR_SOCKET|EPIPE/.test(code) || /socket hang up/i.test(err?.message)) {
    return '与 ComfyUI 的连接中断了。请确认服务仍在运行，恢复连接后重试。';
  }
  if (/EHOSTUNREACH|ENETUNREACH/.test(code)) return '无法访问 ComfyUI 所在的网络。请检查网络连接和服务器地址。';
  if (/^(fetch failed|failed to fetch)$/i.test(err?.message)) return `连不上 ComfyUI。${check}`;
  return null;
}

export function comfyHttpMessage(status) {
  const label = `（HTTP ${status}）`;
  if (GATEWAY_ERRORS.has(status)) return `网关未能连接到 ComfyUI${label}。请确认服务已启动，并检查代理或内网穿透配置。`;
  if (status === 401 || status === 403) return `没有权限访问 ComfyUI${label}。请检查服务或代理的访问权限。`;
  if (status === 404 || status === 405) return `找不到可用的 ComfyUI 接口${label}。请核对服务地址和代理转发路径。`;
  if (status === 429) return `ComfyUI 请求过于频繁${label}。请稍后重试。`;
  if (status >= 300 && status < 400) return `ComfyUI 地址发生了跳转${label}。请填写跳转后的服务地址。`;
  return `ComfyUI 请求失败${label}。请检查服务日志。`;
}

async function checkComfyConnection(url, { timeoutMs, background = false } = {}) {
  const baseUrl = String(url || '').trim().replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(baseUrl) || !URL.canParse(baseUrl)) {
    return { connected: false, provider: 'comfyui', error: ADDRESS_HINT };
  }
  try {
    const cres = await fetch(`${baseUrl}/system_stats`, {
      signal: AbortSignal.timeout(timeoutMs ?? (isLoopbackUrl(baseUrl) ? 3000 : 8000)),
      redirect: background ? 'manual' : 'follow',
    });
    if (cres.ok) {
      const stats = await cres.json().catch(() => null);
      // 穿透服务可能返回 HTTP 200 的 HTML 提示页，不能据此判定 ComfyUI 已恢复。
      if (!stats || typeof stats !== 'object' || Array.isArray(stats)) {
        return { connected: false, provider: 'comfyui', url: baseUrl, error: COMFY_INVALID_RESPONSE };
      }
      return {
        connected: true,
        provider: 'comfyui',
        url: baseUrl,
        device: stats?.devices?.[0]?.name || stats?.system?.device || 'unknown',
        vram_total: stats?.devices?.[0]?.vram_total || 0,
      };
    }
    // 反向代理在上游重启时常返回网关错误。其他 HTTP 错误可能只是状态接口受限。
    const gatewayDown = GATEWAY_ERRORS.has(cres.status);
    return { connected: background && !gatewayDown ? null : false, provider: 'comfyui', url: baseUrl, error: comfyHttpMessage(cres.status) };
  } catch (err) {
    return { connected: false, provider: 'comfyui', url: baseUrl, error: comfyConnectionMessage(err, baseUrl) || '无法检测 ComfyUI 连接，请核对服务地址后重试。' };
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

export function captureComfyHealth() {
  return comfyState;
}

function snapshotOf(provider) {
  const s = provider === 'comfyui' ? comfyState : null;
  return { connected: s?.connected ?? null, checkedAt: s?.checkedAt ?? null, detail: s?.detail ?? null };
}

export function getImageServiceStatus() {
  const provider = activeImageProvider();
  const available = !isImageProviderUnavailable(provider);
  return {
    provider,
    available,
    message: provider === 'comfyui' ? comfyState.detail : null,
    providers: Object.fromEntries(PROVIDERS.map(p => [p, snapshotOf(p)])),
  };
}

function setComfyState(health, connected, detail) {
  if (health !== comfyState) return;
  const changed = health.connected !== connected;
  const detailChanged = health.detail !== (detail || null);
  // 断开期间可能经过多次失败或未知状态。只在恢复时消费一次刷新标记。
  if (connected === false && health.wasOnline) health.refreshOnConnect = true;
  if (connected === true && changed) {
    onComfyReady?.({ refresh: health.refreshOnConnect });
    health.refreshOnConnect = false;
    health.wasOnline = true;
  }
  health.connected = connected;
  health.detail = detail || null;
  health.checkedAt = new Date().toISOString();
  health.nextCheckAt = Date.now() + (connected === false || health.refreshOnConnect ? DOWN_RECHECK_MS : UP_RECHECK_MS);
  if (changed || detailChanged) {
    console.log(`[imageHealth] comfyui ${connected === false ? 'unreachable' : connected ? 'reachable' : 'unknown'}${detail ? ` (${detail})` : ''}`);
    broadcast('image_service_status', getImageServiceStatus());
  }
}

export function isImageProviderUnavailable(provider = activeImageProvider()) {
  // 远端的代理超时或限制 /system_stats 时仍允许实际生图请求。
  return provider === 'comfyui' && isLoopbackUrl(config.comfyui.url) && comfyState.connected === false;
}

export function unavailableImageResult(message = comfyState.detail) {
  return { success: false, images: [], source: null, error: message || IMAGE_SERVICE_UNAVAILABLE, errorCode: IMAGE_SERVICE_UNAVAILABLE_CODE };
}

export function reportComfyConnectionFailure(health, err) {
  if (GATEWAY_ERRORS.has(err?.status)) {
    if (health) setComfyState(health, false, comfyHttpMessage(err.status));
    return false; // 保留提交端原有的 HTTP 错误重试
  }
  const message = comfyConnectionMessage(err);
  if (!message) return false;
  if (health) setComfyState(health, false, message);
  return true;
}

export function reportComfyConnectionSuccess(health) {
  if (health && health.connected !== true) setComfyState(health, true, null);
}

async function tick() {
  const health = comfyState;
  if (activeImageProvider() !== 'comfyui' && health.connected !== false) return;
  if (health.checking || Date.now() < health.nextCheckAt) return;
  health.checking = true;
  try {
    const result = await checkComfyConnection(config.comfyui.url, { background: true });
    setComfyState(health, result.connected, result.error);
  } finally {
    health.checking = false;
  }
}

export function startImageServiceHealth(onReady) {
  if (timer) return;
  onComfyReady = onReady;
  tick();
  timer = setInterval(tick, TICK_MS);
  timer.unref();
}

export function resetImageServiceHealth() {
  comfyState = newComfyState();
  broadcast('image_service_status', getImageServiceStatus());
  if (timer) tick();
}
