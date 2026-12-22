import { momentDay } from '../../stores/moments.js'

export const languages = { zh: '中文', ja: '日文', en: '英文', photo: '插画' }

export const exportName = name => name.replaceAll('_', ' ')

// Handles are structured-cloneable, unlike filesystem paths in localStorage.
// This store deliberately contains no post ids, output list or export history.
async function preferences(mode, operation) {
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

// Each PNG has its own record. Switching only writes the selected id.
export function savedStickers() {
  return preferences('readonly', store => store.getAll(IDBKeyRange.bound('png:', 'png:\uffff')))
}

export function saveStickers(added, selectedId) {
  return preferences('readwrite', store => {
    let write
    for (const entry of added) write = store.put(entry, 'png:' + entry.id)
    // Per-photo uploads join the library without replacing the default sticker.
    if (!selectedId) return write
    // Replace the old single File only in the same transaction as its new record.
    return store.put(selectedId, 'sticker')
  })
}

export function png(canvas) {
  return encode(canvas, 'image/png')
}

function encode(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('图片编码失败')), type, quality)
  })
}

const clean = s => s.replace(/[\p{Cc}<>:"/\\|?*]/gu, '').trim().replace(/[ .]+$/, '')
export function baseName(post, index) {
  const name = Array.from(clean(exportName(post.name))).slice(0, 48).join('') || '角色'
  const date = momentDay(post.date).slice(5).replace('-', '')
  const text = clean(post.text).replace(/[\p{P}\s]+/gu, '')
  const excerpt = Array.from(text).slice(0, 15).join('') || '动态'
  const number = post.images.length > 1 ? '_' + String(index + 1).padStart(2, '0') : ''
  return `${name}_${date}_${excerpt}${number}`
}

export async function createOutput(directory, options, variants) {
  if (directory) {
    const mode = { mode: 'readwrite' }
    if (await directory.queryPermission(mode) !== 'granted' && await directory.requestPermission(mode) !== 'granted') {
      throw new Error('没有文件夹写入权限，请重新选择目录')
    }
  }
  // Unsupported browsers get one ZIP, with the same paths and no lossy re-encoding.
  const archive = Object.create(null)
  const folders = new Map()
  const reserved = new Set()
  async function folder(path) {
    if (!directory) return null
    if (folders.has(path)) return folders.get(path)
    let dir = directory
    for (const part of path.split('/')) dir = await dir.getDirectoryHandle(part, { create: true })
    folders.set(path, dir)
    return dir
  }
  return {
    // Only disambiguate collisions within this batch. Reuse the same paths on disk.
    reserve(post, index, variant) {
      const translated = variant === 'ja' || variant === 'en'
      const folderName = translated ? '外语' : variants.length > 1 ? languages[variant] : ''
      const path = momentDay(post.date) + (folderName ? '/' + folderName : '')
      const stem = baseName(post, index) + (translated ? '_' + languages[variant] : '')
      const ext = options.quality ? '.jpg' : '.png'
      let name = stem + ext, suffix = 2
      while (reserved.has(path + '/' + name.toLowerCase())) name = `${stem}_(${suffix++})${ext}`
      reserved.add(path + '/' + name.toLowerCase())
      return { path, name }
    },
    async save({ path, name }, canvas, signal) {
      const blob = await (options.quality ? encode(canvas, 'image/jpeg', options.quality / 100) : png(canvas))
      const dir = await folder(path)
      signal.throwIfAborted()
      if (dir) {
        let file, created = false
        try { file = await dir.getFileHandle(name) }
        catch (error) {
          if (error.name !== 'NotFoundError') throw error
          file = await dir.getFileHandle(name, { create: true })
          created = true
        }
        try {
          const stream = await file.createWritable({ keepExistingData: false })
          try { await stream.write(blob); signal.throwIfAborted(); await stream.close() }
          catch (error) { await stream.abort().catch(() => {}); throw error }
        } catch (error) {
          // Only remove an empty placeholder created by this attempt.
          if (created && (await file.getFile().catch(() => null))?.size === 0) await dir.removeEntry(name).catch(() => {})
          throw error
        }
      } else archive[path + '/' + name] = new Uint8Array(await blob.arrayBuffer())
    },
    async finish() {
      if (directory || !Object.keys(archive).length) return
      const { zipSync } = await import('fflate')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([zipSync(archive, { level: 0 })], { type: 'application/zip' }))
      link.download = `朋友圈_${momentDay(new Date())}.zip`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    },
  }
}
