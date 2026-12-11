// The game iframe cannot fetch. Only the official holo game may use this
// bounded, cancellable loader for same-origin image files; never arbitrary URLs.
export function createHoloArtworkLoader(signal) {
  const pending = new Map()
  function cancel(id) { pending.get(id)?.abort() }
  async function load({ id, url, maxBytes }) {
    if (!Number.isSafeInteger(id) || id < 1 || pending.has(id) || pending.size >= 2 ||
        typeof url !== 'string' || url.length > 2048 || url.includes('\\') ||
        !Number.isSafeInteger(maxBytes) || maxBytes < 1 || maxBytes > 16 * 1024 * 1024) {
      throw new Error('卡面预加载参数无效')
    }
    const source = url.startsWith('./assets/')
      ? '/game-assets/holo-card-arena/web/' + url.slice(2) : url
    if (!source.startsWith('/') || source.startsWith('//')) throw new Error('卡面资源不可用')
    const parsed = new URL(source, location.origin)
    const pathname = decodeURIComponent(parsed.pathname)
    if (parsed.origin !== location.origin || parsed.hash || pathname.includes('\\') ||
        pathname.split('/').some(part => part === '.' || part === '..') ||
        !/^\/(?:images\/|avatars\/|game-media\/holo-card-arena\/|game-assets\/holo-card-arena\/web\/assets\/)/.test(pathname)) {
      throw new Error('卡面资源不可用')
    }
    const controller = new AbortController()
    const abort = () => controller.abort()
    if (signal.aborted) return null
    signal.addEventListener('abort', abort, { once: true })
    pending.set(id, controller)
    const timeout = setTimeout(abort, 15000)
    let reader
    try {
      const response = await fetch(parsed.href, { signal: controller.signal, cache: 'force-cache', redirect: 'error' })
      const type = response.headers.get('content-type') || ''
      if (!response.ok || !type.startsWith('image/') ||
          Number(response.headers.get('content-length')) > maxBytes || !response.body?.getReader) {
        await response.body?.cancel()
        return null
      }
      reader = response.body.getReader()
      let length = 0
      const chunks = []
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        length += value.byteLength
        if (length > maxBytes) { await reader.cancel(); return null }
        chunks.push(value)
      }
      return controller.signal.aborted ? null : new Blob(chunks, { type })
    } catch { return null }
    finally {
      reader?.releaseLock()
      clearTimeout(timeout)
      signal.removeEventListener('abort', abort)
      if (pending.get(id) === controller) pending.delete(id)
    }
  }
  function clear() {
    for (const controller of pending.values()) controller.abort()
    pending.clear()
  }
  return { load, cancel, clear }
}
