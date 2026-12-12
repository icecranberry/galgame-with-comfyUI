// The official game's sandbox has an opaque origin. Keep its derived artwork
// in the player's IndexedDB, separate from inventory and save slots.
let connection
const cacheLimit = 256 * 1024 * 1024
const cacheTarget = 224 * 1024 * 1024
const cacheStores = ['prints', 'thumbnails', 'entries', 'cacheMeta']
// Blob bytes plus a small allowance for signatures/metadata. Browser database
// bookkeeping is implementation-dependent and is not part of the Blob budget.
function recordBytes(id, value) {
  const blobs = value.record instanceof Blob ? [value.record] : Object.values(value.record?.images || {})
  return blobs.reduce((sum, blob) => sum + (blob.size || 0), 0) + 1024 + 2 * (id.length + value.signature.length)
}
function openCache() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('linshe-holo-catalog-prints', 3)
    request.onupgradeneeded = ({ oldVersion }) => {
      const db = request.result, tx = request.transaction
      if (oldVersion < 1) db.createObjectStore('prints')
      if (oldVersion < 2) db.createObjectStore('thumbnails')
      const entries = db.createObjectStore('entries', { keyPath: ['name', 'id'] })
      entries.createIndex('used', 'used')
      const meta = db.createObjectStore('cacheMeta')
      let total = 0, remaining = 2
      // Preserve v1/v2 artwork, measuring each record once during the upgrade.
      // Thereafter eviction walks lightweight metadata, never all image Blobs.
      for (const name of ['prints', 'thumbnails']) {
        const cursor = tx.objectStore(name).openCursor()
        cursor.onsuccess = () => {
          const row = cursor.result
          if (row) {
            const bytes = recordBytes(String(row.key), row.value)
            total += bytes
            entries.put({ name, id: row.key, bytes, used: 0 })
            row.continue()
          } else if (!--remaining) {
            meta.put({ total, clock: 0 }, 'usage')
            trimCache(tx, total, cacheLimit, cacheTarget)
          }
        }
      }
    }
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const db = request.result
      db.onversionchange = () => { db.close(); connection = undefined }
      resolve(db)
    }
  }).catch(error => { connection = undefined; throw error })
  return connection
}

function trimCache(tx, total, limit, target, keep, clock = 0) {
  const finish = () => tx.objectStore('cacheMeta').put({ total, clock }, 'usage')
  if (total <= limit) { finish(); return }
  const entries = tx.objectStore('entries')
  const request = entries.index('used').openCursor()
  request.onsuccess = () => {
    const cursor = request.result
    if (!cursor || total <= target) { finish(); return }
    const entry = cursor.value
    if (!keep || entry.name !== keep.name || entry.id !== keep.id) {
      tx.objectStore(entry.name).delete(entry.id)
      cursor.delete()
      total = Math.max(0, total - entry.bytes)
    }
    cursor.continue()
  }
}

export async function catalogPrintRecord({ id, signature, record }, write) {
  if (typeof id !== 'string' || !id || id.length > 160 || typeof signature !== 'string' || signature.length > 65536) throw new Error('无效卡面标识')
  if (write) {
    const layers = Object.values(record?.images || {})
    if (!layers.length || layers.length > 6 || layers.some(blob => !(blob instanceof Blob) || blob.type !== 'image/png') ||
        layers.reduce((sum, blob) => sum + blob.size, 0) > 12 * 1024 * 1024) throw new Error('无效卡面图层')
  }
  return printRecord('prints', id, signature, record, write)
}

const pendingThumbnails = new Map()
const pendingSaves = new Map()
let thumbnailWrite = Promise.resolve(), resumeAt = 0
function saveThumbnail(url, id, signature, blob) {
  // Deliver the WebP to the iframe immediately. A burst of scrolling can defer
  // writes, but cannot accumulate an unbounded queue of downloaded previews.
  if (pendingSaves.size >= 32) return
  pendingSaves.set(url, blob)
  thumbnailWrite = thumbnailWrite.then(async () => {
    while (performance.now() < resumeAt) {
      await new Promise(resolve => setTimeout(resolve, resumeAt - performance.now()))
    }
    if (globalThis.requestIdleCallback) await new Promise(resolve => requestIdleCallback(resolve, { timeout: 180 }))
    await printRecord('thumbnails', id, signature, blob, true)
  }).catch(() => {}).finally(() => pendingSaves.delete(url))
}

export function catalogThumbnail(url, signal) {
  const match = typeof url === 'string' &&
    /^\/api\/games\/holo-card-arena\/ext\/card-thumbnail\/([a-z0-9_%\-.]{1,384})\/([a-f0-9]{64})\.webp$/i.exec(url)
  if (!match) throw new Error('无效缩略卡面地址')
  resumeAt = performance.now() + 120
  if (pendingSaves.has(url)) return Promise.resolve(pendingSaves.get(url))
  if (pendingThumbnails.has(url)) return pendingThumbnails.get(url)
  const [, id, signature] = match
  const task = (async () => {
    const cached = await printRecord('thumbnails', id, signature).catch(() => null)
    if (cached) return cached
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error('缩略卡面暂不可用')
    const blob = await response.blob()
    if (blob.type !== 'image/webp' || !blob.size || blob.size > 512 * 1024) throw new Error('无效缩略卡面')
    saveThumbnail(url, id, signature, blob)
    return blob
  })().finally(() => pendingThumbnails.delete(url))
  pendingThumbnails.set(url, task)
  return task
}

async function printRecord(name, id, signature, record, write = false) {
  const db = await openCache()
  const operate = () => new Promise((resolve, reject) => {
    // Claim a new signature on lookup. A slow encode from an older card or
    // another game window must never replace the most recently requested print.
    // All stores share one transaction: parallel tabs cannot lose byte accounting
    // or evict a record while another transaction is replacing its signature.
    const tx = db.transaction(cacheStores, 'readwrite')
    const store = tx.objectStore(name)
    const request = store.get(id)
    let result = null
    request.onsuccess = () => {
      const existing = request.result
      // An evicted claim is intentionally not recreated by a slow old encode.
      if (write && existing?.signature !== signature) return
      const value = { signature, record: write ? record : existing?.signature === signature ? existing.record : null }
      if (!write) result = value.record
      const entries = tx.objectStore('entries')
      const previous = entries.get([name, id])
      previous.onsuccess = () => {
        const usage = tx.objectStore('cacheMeta').get('usage')
        usage.onsuccess = () => {
          const { total = 0, clock = 0 } = usage.result || {}
          const bytes = recordBytes(id, value), used = Math.max(Date.now(), clock + 1)
          if (write || existing?.signature !== signature) store.put(value, id)
          entries.put({ name, id, bytes, used })
          trimCache(tx, total - (previous.result?.bytes || 0) + bytes, cacheLimit, cacheTarget, { name, id }, used)
        }
      }
    }
    tx.onabort = () => reject(tx.error || new Error('卡面缓存不可用'))
    tx.oncomplete = () => resolve(result)
  })
  try { return await operate() }
  catch (error) {
    if (error?.name !== 'QuotaExceededError') throw error
    // A smaller browser/site quota can fill before our budget. Drop older
    // derived artwork once, then retry; inventory and save stores are untouched.
    await new Promise((resolve, reject) => {
      const tx = db.transaction(cacheStores, 'readwrite')
      const usage = tx.objectStore('cacheMeta').get('usage')
      usage.onsuccess = () => {
        const { total = 0, clock = 0 } = usage.result || {}
        trimCache(tx, total, 0, Math.floor(total / 2), { name, id }, clock)
      }
      tx.oncomplete = resolve
      tx.onabort = () => reject(tx.error || error)
    })
    return operate()
  }
}
