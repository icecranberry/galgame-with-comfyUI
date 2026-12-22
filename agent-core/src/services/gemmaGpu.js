import { setTimeout as wait } from 'node:timers/promises';

// Optional loopback control only. The manager never receives messages, prompts or workflow data.
function endpoint(base) {
  const port = Number(process.env.LLM_IMAGE_PRIORITY_MANAGER_PORT);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) return null;
  try {
    const url = new URL(base);
    if (url.protocol !== 'http:' || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
        || url.port !== '8188' || url.pathname !== '/') return null;
  } catch { return null; }
  return 'http://127.0.0.1:' + port;
}

async function send(target, event, timeout, signal) {
  const limit = AbortSignal.timeout(timeout);
  const response = await fetch(target + '/' + event, {
    method: 'POST', redirect: 'error', headers: { 'X-Linshe-GPU': '1' },
    signal: signal ? AbortSignal.any([signal, limit]) : limit,
  });
  await response.body?.cancel();
  return response.status;
}

export function touchImageChat(base, feature) {
  if (feature !== 'private.reply' && feature !== 'group.reply') return;
  const target = endpoint(base);
  if (target) void send(target, 'chat', 800).catch(() => {});
}

export async function prepareImageGpu(base, scene, signal) {
  const target = endpoint(base);
  if (!target) return;
  const event = scene === 'chat' || scene === 'group' ? 'chat-image' : 'image';
  const start = performance.now();
  while (performance.now() - start < 120000) {
    signal?.throwIfAborted();
    let status;
    try {
      status = await send(target, event, 4200, signal);
    } catch (err) {
      signal?.throwIfAborted();
      // Game pause, original engine or a stopped tray. ComfyUI can work independently.
      if (['ECONNREFUSED', 'ECONNRESET', 'UND_ERR_SOCKET'].includes(err.cause?.code)) return;
      throw err;
    }
    if (status === 200) return;
    if (status !== 409) throw new Error('本地显存调度返回 HTTP ' + status);
    await wait(250, undefined, { signal });
  }
  throw new Error('等待本地文字推理释放显存超时，请稍后重试');
}
