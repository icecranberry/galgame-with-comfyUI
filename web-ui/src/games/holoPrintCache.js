// The official game's sandbox has an opaque origin. Keep its derived artwork
// in the player's IndexedDB, separate from inventory and save slots.
let connection
function openCache() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('linshe-holo-catalog-prints', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('prints')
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
  const db = await openCache()
  return new Promise((resolve, reject) => {
    // Claim a new signature on lookup. A slow encode from an older card or
    // another game window must never replace the most recently requested print.
    const tx = db.transaction('prints', 'readwrite')
    const store = tx.objectStore('prints')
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
