// Handles are structured-cloneable, unlike filesystem paths in localStorage.
// This store deliberately contains no post ids, output list or export history.
export async function preferences(mode, operation) {
  const db = await new Promise((resolve, reject) => {
    const open = indexedDB.open('linshe-moment-export', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('preferences')
    open.onsuccess = () => resolve(open.result)
    open.onerror = () => reject(open.error)
  })
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('preferences', mode)
      const action = operation(tx.objectStore('preferences'))
      tx.oncomplete = () => resolve(action.result)
      tx.onabort = () => reject(tx.error)
    })
  } finally { db.close() }
}

export function preference(key, value) {
  return value === undefined
    ? preferences('readonly', store => store.get(key))
    : preferences('readwrite', store => store.put(value, key))
}
