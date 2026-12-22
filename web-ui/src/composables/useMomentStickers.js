import { inject, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { preference, savedStickers, saveStickers } from '../utils/momentExport/files.js'
import { loadImage } from '../utils/momentShareRenderer.js'

async function decode(file) {
  const src = URL.createObjectURL(file)
  try {
    const image = await loadImage(src)
    if (!image) throw new Error('贴纸读取失败')
    return image
  } finally { URL.revokeObjectURL(src) }
}

// Keep thumbnails in the library and decoded images only on the masks using them.
function thumbnail(image) {
  const scale = Math.min(1, 80 / Math.max(image.naturalWidth, image.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/png')
}

async function importPng(file, entries) {
  if (file.type !== 'image/png' || file.size > 12 * 1024 * 1024) throw new Error('请使用 12 MB 以内的 PNG 贴纸')
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (![137, 80, 78, 71, 13, 10, 26, 10].every((byte, i) => bytes[i] === byte)) throw new Error('请选择有效的 PNG 贴纸')
  // File names can change or collide. Only compare contents for matching sizes.
  for (const entry of entries) {
    if (entry.file.size !== file.size) continue
    const saved = new Uint8Array(await entry.file.arrayBuffer())
    if (saved.every((byte, i) => byte === bytes[i])) return entry
  }
  const blob = new Blob([bytes], { type: 'image/png' })
  const thumb = thumbnail(await decode(blob))
  const id = Date.now() + '-' + crypto.getRandomValues(new Uint32Array(2)).join('-')
  return { id, name: file.name || 'PNG 贴纸', file: blob, thumb }
}

export function useMomentStickers(defaultMask, editableMask) {
  const toast = inject('toast')
  const stickers = shallowRef([])
  const importing = ref(true), switching = ref(false)
  let disposed = false
  onBeforeUnmount(() => { disposed = true })

  async function selectSticker(entry, added = [], target = editableMask()) {
    // Capture the target before decoding so a quick photo change cannot redirect the selection.
    switching.value = true
    try {
      const image = await decode(entry.file)
      if (disposed) return
      target.sticker = { id: entry.id, image }
    } catch {
      if (!disposed) toast('贴纸读取失败，请重新添加', 'warning')
      return
    } finally {
      switching.value = false
    }
    if (!added.length && target !== defaultMask) return
    try { await saveStickers(added, target === defaultMask ? entry.id : null) }
    catch { toast('贴纸本次可用，浏览器未能保存更改', 'warning') }
  }

  async function addFiles(files, target) {
    importing.value = true
    const added = []
    let chosen, failed = 0, message
    try {
      for (const file of files) {
        try {
          const entry = await importPng(file, stickers.value)
          if (disposed) return
          if (!stickers.value.includes(entry)) {
            added.push(entry)
            stickers.value = [entry, ...stickers.value]
          }
          chosen = entry
        } catch (err) { failed++; message = err.message }
      }
      if (chosen) await selectSticker(chosen, added, target)
      if (failed) toast(files.length === 1 ? message : failed + ' 张贴纸未添加，请检查 PNG 格式和大小', 'warning')
    } finally { importing.value = false }
  }

  function upload(event) {
    const files = Array.from(event.target.files)
    event.target.value = ''
    if (files.length) return addFiles(files, editableMask())
  }

  onMounted(async () => {
    try {
      const [entries, last] = await Promise.all([savedStickers(), preference('sticker')])
      if (disposed) return
      stickers.value = entries.reverse()
      if (last instanceof Blob) await addFiles([last], defaultMask)
      else if (last && entries.length) {
        const entry = entries.find(item => item.id === last)
        if (entry) defaultMask.sticker = { id: entry.id, image: await decode(entry.file) }
      }
    } catch { toast('无法读取本地贴纸，请重新添加 PNG', 'warning') }
    finally { importing.value = false }
  })

  return { stickers, importing, switching, upload, selectSticker }
}
