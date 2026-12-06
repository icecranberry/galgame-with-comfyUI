const decoded = new WeakMap()
const portraits = new WeakMap()
const portraitRise = 5

function binColor(bin) {
  return bin ? '#' + bin.slice(1, 4).map(channel => Math.round(channel / bin[4]).toString(16).padStart(2, '0')).join('') : ''
}

function removePortraitWhite(img) {
  if (portraits.has(img)) return portraits.get(img)
  const canvas = document.createElement('canvas')
  const scale = Math.min(1, 1024 / Math.max(img.width, img.height))
  const w = canvas.width = Math.max(1, Math.round(img.width * scale))
  const h = canvas.height = Math.max(1, Math.round(img.height * scale))
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const pixels = ctx.getImageData(0, 0, w, h)
  const data = pixels.data
  const queue = new Int32Array(w * h)
  let tail = 0, edges = 0, transparent = 0
  function visit(p) {
    const offset = p * 4
    if (data[offset + 3] !== 255 || Math.min(data[offset], data[offset + 1], data[offset + 2]) < 232) return
    data[offset + 3] = 0
    queue[tail++] = p
  }
  function edge(p) {
    edges++
    if (data[p * 4 + 3] < 255) transparent++
    else visit(p)
  }
  for (let x = 0; x < w; x++) {
    edge(x)
    if (h > 1) edge((h - 1) * w + x)
  }
  for (let y = 1; y < h - 1; y++) {
    edge(y * w)
    if (w > 1) edge(y * w + w - 1)
  }
  // Keep existing transparency and leave portraits with a non-white backdrop intact.
  if (transparent || tail * 2 < edges) {
    portraits.set(img, img)
    return img
  }
  for (let head = 0; head < tail; head++) {
    const p = queue[head], x = p % w
    if (x > 0) visit(p - 1)
    if (x + 1 < w) visit(p + 1)
    if (p >= w) visit(p - w)
    if (p + w < w * h) visit(p + w)
  }
  // If the input was a blank white asset, keep it visible as the last fallback.
  if (tail === queue.length) {
    portraits.set(img, img)
    return img
  }
  ctx.putImageData(pixels, 0, 0)
  portraits.set(img, canvas)
  return canvas
}

export function subjectArt(img, temporaryPortrait = false) {
  if (!img?.width) return null
  if (temporaryPortrait) img = removePortraitWhite(img)
  if (decoded.has(img)) return decoded.get(img)
  // This thumbnail measures bounds, transparency and dominant ink only.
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
  const transparent = clear > w * h / 13 * 0.015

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
  let discBin, discScore = 0
  for (const bin of bins.values()) {
    const [weight, red, green, blue, count] = bin
    const r = red / count, g = green / count, b = blue / count
    const redLead = r - Math.max(g,b), chroma = r - Math.min(g,b)
    // Favor costume pigments over skin without dropping saturated reds or warm-only art.
    const skinTone = redLead > 0 && redLead < r * .58 && b >= g - chroma * .72 && b <= g + chroma * .40
    const score = weight * (skinTone ? .27 : 1)
    if (score > discScore) {
      discScore = score
      discBin = bin
    }
  }
  let croppedTop = false
  if (transparent && top === 0) {
    // Measure the original top row separately so a small real margin survives downsampling.
    c.clearRect(0, 0, w, 1)
    c.drawImage(img, 0, 0, img.width, 1, 0, 0, w, 1)
    const edge = c.getImageData(0, 0, w, 1).data
    let opaque = 0
    for (let i = 3; i < edge.length; i += 4) if (edge[i] >= 110) opaque++
    croppedTop = opaque >= Math.max(2, Math.ceil(w * .02))
  }
  const x = Math.floor(Math.max(0, left - 1) * img.width / w)
  const y = Math.floor(Math.max(0, top - 1) * img.height / h)
  const art = right < 0 ? null : { image: img, transparent, accent: binColor(best), discAccent: binColor(discBin), croppedTop,
    x, y, w: Math.ceil(Math.min(w, right + 2) * img.width / w) - x,
    h: Math.ceil(Math.min(h, bottom + 2) * img.height / h) - y }
  decoded.set(img, art)
  return art
}

function drawCrop(c, art, sx, sy, sw, sh, x, y, w, h) {
  c.imageSmoothingQuality = 'high'
  c.drawImage(art.image, sx, sy, sw, sh, x, y, w, h)
}

export function drawStandardSubject(c, art, x, y, w, h, frameTop = y) {
  const img = art.image
  const fill = Math.max(w / img.width, h / img.height)
  const sw = w / fill, sh = h / fill
  const sourceY = Math.max(0, (img.height - sh) * .035)
  const sy = art.transparent ? Math.min(sourceY, art.y) : sourceY
  let top = y
  if (art.transparent) {
    const raised = y + (sy - sourceY) * fill - portraitRise
    // Align a pre-cropped source with the inside lip of the window.
    top = art.croppedTop ? frameTop : Math.max(frameTop, raised)
  }
  const visibleRows = Math.min(img.height - sy, (y + h - top) / fill)
  drawCrop(c, art, Math.max(0, (img.width - sw) / 2), sy, sw, visibleRows, x, top, w, visibleRows * fill)
}

export function drawBreakoutSubject(c, art, x, y, w, h) {
  // Register the first opaque row against the top rail. Keep broad poses readable
  // while letting portraits and close crops extend beyond the side and bottom trim.
  const scale = Math.min(Math.max(w / art.w, h / art.h), w * 1.17 / art.w)
  const dw = art.w * scale
  // Let the padded plate clip the source so a turn can reveal actual artwork below the trim.
  drawCrop(c, art, art.x, art.y, art.w, art.h, x + (w - dw) / 2, y, dw, art.h * scale)
}

export function drawSubject(c, art, x, y, w, h, frameTop) {
  if (!art) return
  const cropH = art.transparent ? Math.min(art.h, art.w * 1.86) : art.h
  const fit = Math.min(w / art.w, h / cropH)
  const dw = art.w * fit, dh = cropH * fit
  const top = y + Math.min(h * .11, (h - dh) / 2)
  const keepInsideFrame = frameTop !== undefined && art.transparent
  const portraitTop = keepInsideFrame ? (art.croppedTop ? frameTop : Math.max(frameTop, top - portraitRise)) : top
  const rows = keepInsideFrame ? art.h : cropH
  drawCrop(c, art, art.x, art.y, art.w, rows, x + (w - dw) / 2, portraitTop, dw, rows * fit)
}
