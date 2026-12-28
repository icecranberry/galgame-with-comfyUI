import { momentDay } from '../../stores/moments.js'
import { archiveFolder, languages } from './layout.js'
import { preferences } from './preferences.js'

export { languages }
export { preference } from './preferences.js'

export const exportName = name => name.replaceAll('_', ' ')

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
    if (directory.name === archiveFolder || directory.name === '无码存档') throw new Error('请选择存放日期文件夹的导出根目录')
    const mode = { mode: 'readwrite' }
    if (await directory.queryPermission(mode) !== 'granted' && await directory.requestPermission(mode) !== 'granted') {
      throw new Error('没有文件夹写入权限，请重新选择目录')
    }
  }
  // Unsupported browsers get one ZIP, with the same paths and no lossy re-encoding.
  const zipFiles = Object.create(null)
  let hasArchive = false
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
  async function write(path, name, data, signal) {
    signal.throwIfAborted()
    if (!directory) {
      zipFiles[path + '/' + name] = data
      return
    }
    const dir = await folder(path)
    let file, created = false
    try { file = await dir.getFileHandle(name) }
    catch (error) {
      if (error.name !== 'NotFoundError') throw error
      file = await dir.getFileHandle(name, { create: true })
      created = true
    }
    try {
      const stream = await file.createWritable({ keepExistingData: false })
      try { await stream.write(data); signal.throwIfAborted(); await stream.close() }
      catch (error) { await stream.abort().catch(() => {}); throw error }
    } catch (error) {
      // Only remove an empty placeholder created by this attempt.
      if (created && (await file.getFile().catch(() => null))?.size === 0) await dir.removeEntry(name).catch(() => {})
      throw error
    }
  }
  async function encodeImage(canvas) {
    const blob = await (options.quality ? encode(canvas, 'image/jpeg', options.quality / 100) : png(canvas))
    return directory ? blob : new Uint8Array(await blob.arrayBuffer())
  }
  return {
    // Only disambiguate collisions within this batch. Reuse the same paths on disk.
    reserve(post, index, variant) {
      const translated = variant === 'ja' || variant === 'en'
      // A loose file in a date folder denotes a Chinese card. Keep single
      // illustrations distinguishable even when there is no archive copy.
      const folderName = translated ? '外语' : variant === 'photo' || variants.length > 1 ? languages[variant] : ''
      const day = momentDay(post.date)
      const path = day + (folderName ? '/' + folderName : '')
      const stem = baseName(post, index) + (translated ? '_' + languages[variant] : '')
      const ext = options.quality ? '.jpg' : '.png'
      let name = stem + ext, suffix = 2
      while (reserved.has(path + '/' + name.toLowerCase())) name = `${stem}_(${suffix++})${ext}`
      reserved.add(path + '/' + name.toLowerCase())
      return { path, name, archivePath: `${day}/${archiveFolder}/${languages[variant]}` }
    },
    async save({ path, name, archivePath }, canvas, original, signal) {
      // Both render paths reuse the source canvas when no mask was applied.
      signal.throwIfAborted()
      if (canvas !== original) {
        try {
          await write(archivePath, name, await encodeImage(original), signal)
          hasArchive = true
        } catch (error) {
          throw new Error('无码存档 · ' + error.message, { cause: error })
        }
      }
      await write(path, name, await encodeImage(canvas), signal)
    },
    async finish() {
      if (directory || !Object.keys(zipFiles).length) return
      const { zipSync } = await import('fflate')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([zipSync(zipFiles, { level: 0 })], { type: 'application/zip' }))
      link.download = `朋友圈_${momentDay(new Date())}${hasArchive ? '_含无码存档' : ''}.zip`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    },
  }
}
