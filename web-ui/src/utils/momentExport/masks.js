import { request } from '../../api/index.js'
import { canvasOf } from './render.js'

const clamp = n => Math.min(1, Math.max(0, n))

// Only send the detector's small square input to the local service. Keep all
// edit coordinates relative to the uncropped illustration, independent of DPI.
export async function detectRegions(photo, signal) {
  const size = 640, factor = size / Math.max(photo.width, photo.height)
  const w = photo.width * factor, h = photo.height * factor
  const dx = (size - w) / 2, dy = (size - h) / 2
  const square = canvasOf(size, size)
  const ctx = square.getContext('2d')
  ctx.fillStyle = '#727272'
  ctx.fillRect(0, 0, size, size)
  ctx.drawImage(photo, dx, dy, w, h)
  const { regions } = await request('/moments/export/censor', {
    method: 'POST', body: { image: square.toDataURL('image/jpeg', 0.96) }, signal,
  })
  return regions.map(box => {
    const x = clamp((box.x - dx - box.w * 0.1) / w), y = clamp((box.y - dy - box.h * 0.1) / h)
    const right = clamp((box.x - dx + box.w * 1.1) / w), bottom = clamp((box.y - dy + box.h * 1.1) / h)
    return { x, y, w: right - x, h: bottom - y, part: box.part, score: box.score }
  }).filter(box => box.w > 0 && box.h > 0)
}

function paintStickers(ctx, { x, y, w, h }, sticker, options, seed) {
  const { width, height } = ctx.canvas
  let state = seed >>> 0
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  const size = Math.min(width, height, Math.max(3, Math.min(w, h) * options.size / 100))
  const step = Math.max(size / (options.density / 100), Math.sqrt(w * h / 1200))
  const cols = Math.ceil(w / step), rows = Math.ceil(h / step)
  const ratio = Math.max(sticker.naturalWidth, sticker.naturalHeight)
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const k = size * (0.4 + 0.6 * random()) / ratio
      const sw = sticker.naturalWidth * k, sh = sticker.naturalHeight * k
      // The box positions the centers, not the outlines. Only the photo
      // bounds may move a sticker inward, so the entire PNG stays visible.
      const cx = x + (j + 0.3 + 0.4 * random()) * w / cols
      const cy = y + (i + 0.3 + 0.4 * random()) * h / rows
      const left = Math.max(0, Math.min(cx - sw / 2, width - sw))
      const top = Math.max(0, Math.min(cy - sh / 2, height - sh))
      ctx.drawImage(sticker, left, top, sw, sh)
    }
  }
}

export function hasMask(item) {
  return !!item?.regions.length && !(item.mask.style === 'sticker' && item.mask.transparency >= 100)
}

export function paintRegions(photo, item) {
  if (!photo || !hasMask(item)) return photo
  const { regions, mask: options, seed } = item
  const { width, height } = photo
  const out = canvasOf(width, height)
  const ctx = out.getContext('2d')
  ctx.drawImage(photo, 0, 0)
  const rects = regions.map(box => {
    const x = Math.floor(box.x * width), y = Math.floor(box.y * height)
    const w = Math.min(width, Math.ceil((box.x + box.w) * width)) - x
    const h = Math.min(height, Math.ceil((box.y + box.h) * height)) - y
    return { x, y, w, h }
  })
  if (options.style === 'sticker') {
    // Draw only the PNGs over the original. Transparent pixels and gaps stay untouched.
    const sticker = options.sticker?.image
    if (!sticker) throw new Error('请先添加 PNG 贴纸')
    ctx.save()
    ctx.globalAlpha = 1 - clamp((options.transparency ?? 0) / 100)
    rects.forEach((rect, index) => paintStickers(ctx, rect, sticker, options, seed + index))
    ctx.restore()
    return out
  }
  const block = Math.max(4, Math.ceil(Math.max(width, height) / 90))
  rects.forEach(({ x, y, w, h }) => {
    ctx.save()
    ctx.translate(x, y)
    if (options.style === 'mosaic') {
      const small = canvasOf(Math.max(1, Math.floor(w / block)), Math.max(1, Math.floor(h / block)))
      small.getContext('2d').drawImage(photo, x, y, w, h, 0, 0, small.width, small.height)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(small, 0, 0, w, h)
    } else {
      ctx.fillStyle = options.style === 'white' ? '#fff' : '#000'
      ctx.fillRect(0, 0, w, h)
    }
    ctx.restore()
  })
  return out
}
