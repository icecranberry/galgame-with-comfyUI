// The official game's sandbox has an opaque origin. Keep its derived artwork
// in the player's IndexedDB, separate from inventory and save slots.
let connection
function openCache() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('linshe-holo-catalog-prints', 2)
    request.onupgradeneeded = ({ oldVersion }) => {
      if (oldVersion < 1) request.result.createObjectStore('prints')
      request.result.createObjectStore('thumbnails')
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
export function catalogThumbnail(url, signal) {
  const match = typeof url === 'string' &&
    /^\/api\/games\/holo-card-arena\/ext\/card-thumbnail\/([a-z0-9_%\-.]{1,384})\/([a-f0-9]{64})\.webp$/i.exec(url)
  if (!match) throw new Error('无效缩略卡面地址')
  if (pendingThumbnails.has(url)) return pendingThumbnails.get(url)
  const [, id, signature] = match
  const task = (async () => {
    const cached = await printRecord('thumbnails', id, signature).catch(() => null)
    if (cached) return cached
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error('缩略卡面暂不可用')
    const blob = await response.blob()
    if (blob.type !== 'image/webp' || !blob.size || blob.size > 512 * 1024) throw new Error('无效缩略卡面')
    await printRecord('thumbnails', id, signature, blob, true).catch(() => {})
    return blob
  })().finally(() => pendingThumbnails.delete(url))
  pendingThumbnails.set(url, task)
  return task
}

async function printRecord(name, id, signature, record, write = false) {
  const db = await openCache()
  return new Promise((resolve, reject) => {
    // Claim a new signature on lookup. A slow encode from an older card or
    // another game window must never replace the most recently requested print.
    const tx = db.transaction(name, 'readwrite')
    const store = tx.objectStore(name)
    const request = store.get(id)
    let result = null
    request.onsuccess = () => {
      if (request.result?.signature !== signature) {
        if (!write) store.put({ signature, record: null }, id)
      } else if (write) store.put({ signature, record }, id)
      else result = request.result.record
    }
    tx.onabort = () => reject(tx.error || new Error('卡面缓存不可用'))
    tx.oncomplete = () => resolve(result)
  })
}
