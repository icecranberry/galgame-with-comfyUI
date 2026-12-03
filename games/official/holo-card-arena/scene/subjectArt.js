// Decode each resident image once. Older standings can still have a white studio backdrop.
const decoded = new WeakMap()

function paper(rgba, index) {
  const i = index * 4
  const low = Math.min(rgba[i], rgba[i + 1], rgba[i + 2])
  const high = Math.max(rgba[i], rgba[i + 1], rgba[i + 2])
  return low >= 228 && high - low <= 14
}

function isWhiteStudio(rgba, width, height) {
  let samples = 0, whites = 0
  for (let y = 0; y < height; y += Math.max(1, Math.floor(height / 32))) {
    for (const x of [0, width - 1]) {
      samples++
      if (paper(rgba, y * width + x)) whites++
    }
  }
  for (let x = 0; x < width; x += Math.max(1, Math.floor(width / 32))) {
    for (const y of [0, height - 1]) {
      samples++
      if (paper(rgba, y * width + x)) whites++
    }
  }
  return whites >= samples * 0.74
}

function removeWhiteBackdrop(rgba, width, height, exterior) {
  const queue = new Uint32Array(width * height)
  let read = 0, write = 0
  function visit(i) {
    if (rgba[i * 4 + 3] && paper(rgba, i)) {
      rgba[i * 4 + 3] = 0
      queue[write++] = i
    }
  }
  function seed(x, y) {
    if (!exterior || exterior(x, y)) visit(y * width + x)
  }
  for (let x = 0; x < width; x++) { seed(x, 0); seed(x, height - 1) }
  for (let y = 0; y < height; y++) { seed(0, y); seed(width - 1, y) }
  while (read < write) {
    const i = queue[read++], x = i % width
    if (x) visit(i - 1)
    if (x + 1 < width) visit(i + 1)
    if (i >= width) visit(i - width)
    if (i + width < width * height) visit(i + width)
  }
  return write > width * height * 0.035
}

export function subjectArt(img) {
  if (!img?.width) return null
  if (decoded.has(img)) return decoded.get(img)
  // This thumbnail measures bounds, dominant ink and backdrop connectivity only.
  // The card print always samples the original source for visible RGB detail.
  const scale = Math.min(1, 320 / Math.max(img.width, img.height))
  const bitmap = document.createElement('canvas')
  const w = bitmap.width = Math.max(1, Math.round(img.width * scale))
  const h = bitmap.height = Math.max(1, Math.round(img.height * scale))
  const c = bitmap.getContext('2d', { willReadFrequently: true })
  c.drawImage(img, 0, 0, w, h)
  const source = c.getImageData(0, 0, w, h)
  const data = source.data
  let clear = 0
  for (let i = 3; i < data.length; i += 4 * 13) if (data[i] < 48) clear++
  let transparent = clear > w * h / 13 * 0.015
  let studioMask = null
  if (!transparent && isWhiteStudio(data, w, h) && removeWhiteBackdrop(data, w, h)) {
    // Cropping the upper body can put a white garment on the new image border.
    // Seed only border pixels connected to the exterior of the original standing.
    studioMask = { w, h, alpha: new Uint8Array(w * h) }
    for (let i = 0; i < w * h; i++) studioMask.alpha[i] = data[i * 4 + 3]
    transparent = true
  }

  let left = w, right = -1, top = h, bottom = -1
  const bins = new Map()
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      if (data[i + 3] < 110) continue
      left = Math.min(left, x); right = Math.max(right, x)
      top = Math.min(top, y); bottom = Math.max(bottom, y)
      const r = data[i], g = data[i + 1], b = data[i + 2]
      const chroma = Math.max(r, g, b) - Math.min(r, g, b)
      if (chroma < 28 || Math.max(r, g, b) < 55) continue
      const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5)
      const bin = bins.get(key) || [0, 0, 0, 0, 0]
      bin[0] += chroma * chroma
      bin[1] += r; bin[2] += g; bin[3] += b; bin[4]++
      bins.set(key, bin)
    }
  }
  const best = [...bins.values()].sort((a, b) => b[0] - a[0])[0]
  const accent = best ? '#' + best.slice(1, 4).map(n => Math.round(n / best[4]).toString(16).padStart(2, '0')).join('') : ''
  const x = Math.floor(Math.max(0, left - 1) * img.width / w)
  const y = Math.floor(Math.max(0, top - 1) * img.height / h)
  const art = right < 0 ? null : { image: img, transparent, accent, studioMask, crops: new Map(),
    x, y, w: Math.ceil(Math.min(w, right + 2) * img.width / w) - x,
    h: Math.ceil(Math.min(h, bottom + 2) * img.height / h) - y }
  decoded.set(img, art)
  return art
}

function drawCrop(c, art, sx, sy, sw, sh, x, y, w, h) {
  c.imageSmoothingQuality = 'high'
  if (!art.studioMask) {
    c.drawImage(art.image, sx, sy, sw, sh, x, y, w, h)
    return
  }

  const transform = c.getTransform()
  const scale = Math.min(1, Math.max(
    w * Math.hypot(transform.a, transform.b) / sw,
    h * Math.hypot(transform.c, transform.d) / sh,
  ))
  const width = Math.max(1, Math.ceil(sw * scale)), height = Math.max(1, Math.ceil(sh * scale))
  const key = [sx, sy, sw, sh].join('/')
  let crop = art.crops.get(key)
  if (!crop || crop.width < width || crop.height < height) {
    crop = document.createElement('canvas')
    crop.width = width
    crop.height = height
    const ctx = crop.getContext('2d', { willReadFrequently: true })
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(art.image, sx, sy, sw, sh, 0, 0, width, height)
    const pixels = ctx.getImageData(0, 0, width, height)
    const mask = art.studioMask
    removeWhiteBackdrop(pixels.data, width, height, (px, py) => {
      const mx = Math.min(mask.w - 1, Math.floor((sx + (px + 0.5) * sw / width) * mask.w / art.image.width))
      const my = Math.min(mask.h - 1, Math.floor((sy + (py + 0.5) * sh / height) * mask.h / art.image.height))
      return mask.alpha[my * mask.w + mx] < 48
    })
    ctx.putImageData(pixels, 0, 0)
    art.crops.set(key, crop)
  }
  c.drawImage(crop, x, y, w, h)
}

// The standard industrial window uses the complete source registration. Its
// upper anchor and cover crop match the original N/R print, including headroom.
export function drawStandardSubject(c, art, x, y, w, h) {
  const img = art.image
  const fill = Math.max(w / img.width, h / img.height)
  const sw = w / fill, sh = h / fill
  drawCrop(c, art, Math.max(0, (img.width - sw) / 2), Math.max(0, (img.height - sh) * 0.035), sw, sh, x, y, w, h)
}

export function drawBreakoutSubject(c, art, x, y, w, h) {
  // Register the first opaque row against the top rail. Keep broad poses readable
  // while letting portraits and close crops extend beyond the side and bottom trim.
  const scale = Math.min(Math.max(w / art.w, h / art.h), w * 1.17 / art.w)
  const dw = art.w * scale
  // Let the padded plate clip the source so a turn can reveal actual artwork below the trim.
  drawCrop(c, art, art.x, art.y, art.w, art.h, x + (w - dw) / 2, y, dw, art.h * scale)
}

export function drawSubject(c, art, x, y, w, h) {
  if (!art) return
  const cropH = art.transparent ? Math.min(art.h, art.w * 1.86) : art.h
  const fit = Math.min(w / art.w, h / cropH)
  const dw = art.w * fit, dh = cropH * fit
  drawCrop(c, art, art.x, art.y, art.w, cropH, x + (w - dw) / 2, y + Math.min(h * 0.11, (h - dh) / 2), dw, dh)
}
