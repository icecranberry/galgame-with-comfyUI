export const RANKS = ['N', 'R', 'SR', 'SSR', 'UR']
export const INKS = ['#cbd1dc', '#b7d4e7', '#38eadc', '#cf9bff', '#e1fa51']
export const TITLES = ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏']
const CLASSES = { saber: '剑刃', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '乖离' }
const FINISH = ['哑光精装', '拉丝银箔', '局部压纹', '碎冰闪膜', '棱镜全息']
const SERIES_COLOR = ['#caff18', '#ff6f8c', '#35efff', '#c39aff']
const WIDTH = 640, HEIGHT = 896
const BLACK = '#0a0c10', GRAPHITE = '#191d24', SILVER = '#cfd6e2', WHITE = '#f4f6fa', ACID = '#ccff00', CYAN = '#00f0ff'
const SANS = '"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif'
const MONO = '"Cascadia Mono","Consolas","SFMono-Regular",monospace'

export function rarity(card) { return Math.max(0, RANKS.indexOf(card?.rarity)) }
export function seedFor(value) {
  let hash = 2166136261
  for (const char of String(value)) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  return hash >>> 0
}
export function random(seed = 871) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
export function makeCanvas(width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas
}
function rect(c, color, x, y, w, h) {
  c.fillStyle = color
  c.fillRect(x, y, w, h)
}
function shape(c, points, color) {
  c.fillStyle = color
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.closePath()
  c.fill()
}
function cut(c, x, y, w, h, color, slant = 12) {
  shape(c, [x + slant, y, x + w, y, x + w - slant, y + h, x, y + h], color)
}
function font(c, size, weight = 700, family = SANS) {
  c.font = weight + ' ' + size + 'px ' + family
}
function type(c, text, x, y, size, color = WHITE, options = {}) {
  font(c, size, options.weight ?? 800, options.mono ? MONO : SANS)
  c.fillStyle = color
  c.textAlign = options.align ?? 'left'
  c.textBaseline = 'alphabetic'
  if (options.width) c.fillText(String(text ?? ''), x, y, options.width)
  else c.fillText(String(text ?? ''), x, y)
}
function rows(c, value, maxWidth) {
  const result = []
  let row = ''
  for (const ch of String(value ?? '')) {
    if (ch === '\n' || (row && c.measureText(row + ch).width > maxWidth && !/[，。！？、；：”’）]/u.test(ch))) {
      result.push(row)
      row = ''
      if (ch === '\n') continue
    }
    row += ch
  }
  if (row) result.push(row)
  return result
}
// Both text size and line count come from the available print area; complete custom
// inscriptions survive longer Chinese names, Latin words and manual line breaks.
function paragraph(c, value, x, y, w, h, size, color, weight = 500) {
  let lines, leading
  do {
    font(c, size, weight)
    lines = rows(c, value, w)
    leading = size * 1.27
    if (lines.length * leading <= h || size <= 12) break
    size--
  } while (size > 0)
  if (lines.length === 2 && !String(value).includes('\n') && c.measureText(lines[1]).width < w * 0.32) {
    const totalWidth = c.measureText(String(value)).width
    const balanced = rows(c, value, Math.min(w, totalWidth * 0.59))
    if (balanced.length === 2) lines = balanced
  }
  c.fillStyle = color
  c.textAlign = 'left'
  c.textBaseline = 'top'
  const step = Math.min(leading, h / Math.max(1, lines.length))
  lines.forEach((s, i) => c.fillText(s, x, y + i * step, w))
  c.textBaseline = 'alphabetic'
}
function barcode(c, x, y, w, h, seed, color) {
  const next = random(seed), bars = []
  let units = 0
  for (let i = 0; i < 32; i++) {
    const bar = 1 + Math.floor(next() * 4), gap = 1 + Math.floor(next() * 2)
    bars.push([units, bar])
    units += bar + gap
  }
  c.fillStyle = color
  for (const [left, bar] of bars) c.fillRect(x + left * w / units, y, bar * w / units, h)
}
function hazard(c, x, y, w, h, fill, pitch = 17) {
  c.save()
  c.beginPath()
  c.rect(x, y, w, h)
  c.clip()
  for (let i = -h; i < w + h; i += pitch) cut(c, x + i, y, pitch * 0.52 + h * 0.36, h, fill, h * 0.36)
  c.restore()
}
function dots(c, x, y, w, h, color, spacing = 13) {
  c.fillStyle = color
  for (let row = 0; row * spacing < h; row++) {
    for (let col = 0; col * spacing < w; col++) {
      const px = col * spacing + (row % 2) * spacing * 0.5
      const radius = 0.8 + 2.3 * (1 - px / w)
      c.beginPath()
      c.arc(x + px, y + row * spacing, Math.max(0.6, radius), 0, Math.PI * 2)
      c.fill()
    }
  }
}
function chrome(c, x, y, w, h) {
  const grad = c.createLinearGradient(x, y, x + w, y + h)
  for (const [pos, color] of [[0, '#666e7a'], [0.21, '#f0f4fb'], [0.34, '#a3acb9'], [0.48, '#737b87'], [0.51, '#d9dfe7'], [0.73, '#f4f6fa'], [1, '#79828f']]) grad.addColorStop(pos, color)
  return grad
}
function laminate(c, seed, ink) {
  rect(c, GRAPHITE, 0, 0, WIDTH, HEIGHT)
  shape(c, [0, 40, 368, 0, 150, 678, 0, 724], '#292f38')
  shape(c, [640, 190, 640, 850, 251, 896], '#101317')
  const rng = random(seed)
  for (let i = 0; i < 64; i++) {
    const x = rng() * WIDTH
    rect(c, 'rgba(226,233,246,.055)', x, 0, 0.7, HEIGHT)
  }
  dots(c, 13, 89, 208, 459, '#e1e8f51a', 16)
  cut(c, 35, 462, 111, 9, ink, 4)
}
function mark(c, x, y, scale, ink, shadow = true) {
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  const upper = [0, 62, 51, 0, 226, 0, 175, 62, 113, 62, 148, 20, 118, 20, 84, 62]
  const lower = [41, 152, 92, 89, 151, 89, 117, 132, 147, 132, 181, 89, 267, 89, 215, 152]
  if (shadow) {
    c.translate(5, 7)
    shape(c, upper, BLACK)
    shape(c, lower, BLACK)
    c.translate(-5, -7)
  }
  shape(c, upper, ink)
  shape(c, lower, ink)
  shape(c, [23, 89, 40, 69, 236, 69, 219, 89], ACID)
  c.restore()
}
function drawCover(c, img, x, y, w, h, vertical = 0.24) {
  if (!img?.width || !img.height) return
  const scale = Math.max(w / img.width, h / img.height)
  const iw = w / scale, ih = h / scale
  c.drawImage(img, (img.width - iw) * 0.5, (img.height - ih) * vertical, iw, ih, x, y, w, h)
}
function drawContain(c, img, x, y, w, h) {
  const ratio = Math.min(w / img.width, h / img.height)
  const iw = img.width * ratio, ih = img.height * ratio
  c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih)
}
function stat(c, label, value, center, y, labelWidth = 49) {
  const text = String(value ?? 0)
  font(c, 48, 800, MONO)
  const numberWidth = Math.min(132, c.measureText(text).width)
  const gap = 11, left = center - (labelWidth + gap + numberWidth) / 2
  cut(c, left, y - 28, labelWidth, 29, GRAPHITE, 5)
  type(c, label, left + labelWidth / 2, y - 7, 16, WHITE, { mono: true, align: 'center' })
  type(c, text, left + labelWidth + gap, y + 2, 48, BLACK, { mono: true, width: numberWidth })
}
function bottomPlate(c, a, av, b, bv) {
  rect(c, SILVER, 0, 797, WIDTH, 99)
  rect(c, '#e6eaf0', 0, 802, WIDTH, 82)
  rect(c, '#929ba7', 319, 812, 2, 56)
  rect(c, '#e6eaf0', 309, 823, 22, 33)
  barcode(c, 303, 831, 34, 15, 878, '#747b87')
  stat(c, a, av, 161, 853, a === 'KILL' ? 59 : 49)
  stat(c, b, bv, 479, 853, b === 'KILL' ? 59 : 49)
  rect(c, BLACK, 0, 885, WIDTH, 11)
}
function gradeCorners(c, card, rank) {
  const metal = rank > 0 ? chrome(c, 0, 0, WIDTH, HEIGHT) : '#b6bdc7'
  const width = [4, 6, 6, 8, 2][rank]
  c.strokeStyle = metal
  c.lineWidth = width
  c.strokeRect(width / 2, width / 2, WIDTH - width, HEIGHT - width)
  if (rank >= 2) {
    const ink = INKS[rank]
    cut(c, 6, 113, 10, 86, ink, 5)
    cut(c, 622, 444, 12, 74, ink, 5)
    if (rank === 3) {
      shape(c, [4, 4, 110, 4, 91, 14, 23, 14, 12, 26, 12, 102, 4, 119], metal)
      shape(c, [636, 892, 528, 892, 548, 882, 616, 882, 628, 870, 628, 796, 636, 779], metal)
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 493 + i * 31
    shape(c, [x, 78, x + 10, 85, x, 92, x - 10, 85], i < (card.breaks || 0) ? ACID : '#72808e')
    if (i >= (card.breaks || 0)) shape(c, [x, 81, x + 5.5, 85, x, 89, x - 5.5, 85], BLACK)
  }
}
function spotVarnish(c, rank, seed) {
  if (rank < 2) return
  // Screen-printed varnish on the margins also reads in the non-WebGL display.
  // Its die-cut window leaves the face, header and type outside the coating.
  c.save()
  c.beginPath()
  c.moveTo(0, 120); c.lineTo(55, 120); c.lineTo(19, 385); c.lineTo(146, 587); c.lineTo(0, 590); c.closePath()
  c.moveTo(640, 125); c.lineTo(579, 178); c.lineTo(625, 385); c.lineTo(485, 567); c.lineTo(640, 543); c.closePath()
  c.clip()
  const ink = c.createLinearGradient(0, 120, 380, 605)
  const colors = rank === 2 ? ['#00ffdf66', '#b5a2ff88', '#2cc7df77'] : ['#7aeeff99', '#eaa5ff99', '#04fae788', '#d3ff637c']
  colors.forEach((v,i) => ink.addColorStop(i / (colors.length - 1), v))
  c.strokeStyle = ink
  const rng = random(seed)
  for (let i = 0; i < (rank === 2 ? 14 : 23); i++) {
    const x = i * 41 - 156
    c.lineWidth = i % 4 === 0 ? 3.8 : 1.4
    c.beginPath()
    c.moveTo(x + 198, 110); c.lineTo(x + 82, 354); c.lineTo(x + 99 + rng() * 35, 399); c.lineTo(x - 23, 612)
    c.stroke()
  }
  c.restore()
}
function front(c, card, img, badge) {
  const rank = rarity(card), seed = seedFor(card.id || card.name), ink = INKS[rank], series = Number(card.seriesId) || 1
  laminate(c, seed, ink)
  if (img) {
    c.save()
    if (card.artStatus === 'pending' && !card.previewUrl) c.filter = 'grayscale(1) contrast(1.32)'
    // Most portrait originals place the eyes near the first fifth of the frame.
    // Reserve space for the registration strip before cropping away the lower body.
    drawCover(c, img, 0, 19, WIDTH, 597, 0.035)
    c.restore()
  } else {
    mark(c, 121, 225, 1.4, chrome(c, 0, 0, 270, 150))
  }
  if (card.artStatus === 'pending') {
    rect(c, card.previewUrl ? '#08323d40' : '#071b28bb', 0, 0, WIDTH, 608)
    for (let i = 110; i < 572; i += 11) rect(c, 'rgba(19,236,246,.15)', 0, i, WIDTH, 1)
    const pct = Math.round(Math.max(0, Math.min(1, Number(card.artProgress) || 0)) * 100)
    const y = 442 - pct * 2.8
    rect(c, '#11e8ff65', 0, y - 10, WIDTH, 10)
    rect(c, '#b5ffff', 0, y, WIDTH, 2)
    cut(c, 30, 454, 250, 59, BLACK)
    barcode(c, 56, 466, 96, 22, seed, ACID)
    type(c, pct + '%', 253, 489, 27, CYAN, { mono: true, align: 'right' })
    type(c, '显影中', 59, 506, 12, WHITE)
  }
  spotVarnish(c, rank, seed)
  const serialInk = rank === 4 ? ACID : BLACK
  shape(c, [0, 0, 311, 0, 286, 66, 0, 66], rank === 4 ? BLACK : WHITE)
  barcode(c, 20, 14, 75, 33, seed, serialInk)
  type(c, 'SERIES 0' + series, 106, 27, 13, rank === 4 ? SILVER : GRAPHITE, { mono: true })
  type(c, card.number || '—', 105, 52, 24, serialInk, { mono: true, width: 154 })
  shape(c, [493, 0, 640, 0, 640, 99, 461, 99], BLACK)
  cut(c, 493, 11, 132, 62, rank === 4 ? ACID : rank === 2 ? CYAN : rank === 3 ? '#c8acf6' : SILVER, 17)
  type(c, RANKS[rank], 558, 59, 46, BLACK, { align: 'center', weight: 900 })
  shape(c, [0, 601, 167, 601, 210, 572, 535, 572, 565, 547, 640, 547, 640, 805, 0, 805], BLACK)
  shape(c, [0, 592, 166, 592, 209, 563, 537, 563, 564, 539, 640, 539, 640, 545, 568, 545, 540, 569, 212, 569, 169, 598, 0, 598], ink)
  const title = String(card.name || card.characterName || '闪卡')
  const split = title.indexOf('·')
  const prefix = split >= 0 ? title.slice(0, split) : card.formPrefix || ''
  const name = split >= 0 ? title.slice(split + 1) : title
  cut(c, 24, 607, 88, 65, '#2a303a', 11)
  if (badge) drawContain(c, badge, 27, 594, 82, 82)
  else type(c, CLASSES[card.classId] || '特殊', 69, 646, 25, WHITE, { align: 'center' })
  if (prefix) {
    font(c, 17, 800)
    const w = Math.min(190, Math.max(69, c.measureText(prefix).width + 22))
    cut(c, 126, 587, w, 25, ink, 6)
    type(c, prefix, 137, 605, 16, BLACK, { width: w - 21 })
  }
  font(c, 53, 900)
  if (c.measureText(name).width <= 580) type(c, name, 123, 666, 53, WHITE, { weight: 900, width: 479 })
  else paragraph(c, name, 123, 613, 479, 65, 40, WHITE, 850)
  rect(c, '#424a56', 31, 683, 577, 2)
  rect(c, ACID, 31, 683, 43, 3)
  type(c, 'SKILL', 33, 716, 15, SILVER, { mono: true })
  type(c, card.skillName || '—', 106, 719, 29, WHITE, { width: 489, weight: 850 })
  paragraph(c, card.skillEffect, 32, 735, 576, 55, 22, '#e0e5ec')
  bottomPlate(c, 'ATK', card.atk, 'HP', card.hp)
  gradeCorners(c, card, rank)
}
function reverse(c, card, hidden) {
  const rank = rarity(card), seed = hidden ? 6791 : seedFor(card.id), series = Number(card.seriesId) || 1
  laminate(c, seed, ACID)
  shape(c, [306, 0, 640, 0, 640, 413, 442, 465, 240, 465, 516, 116, 218, 116], chrome(c, 85, -20, 840, 520))
  hazard(c, 438, 18, 184, 19, BLACK, 16)
  cut(c, 31, 25, 107, 28, ACID, 7)
  type(c, 'H / A', 54, 46, 17, BLACK, { mono: true })
  type(c, hidden ? 'SEALED EDITION' : 'SERIES 0' + series, 34, 83, 23, WHITE, { mono: true })
  barcode(c, 36, 99, 174, 15, seed, SILVER)
  mark(c, 74, hidden ? 273 : 161, hidden ? 1.82 : 1.69, chrome(c, -15, 0, 285, 230))
  if (hidden) {
    shape(c, [0, 599, 433, 599, 495, 563, 640, 563, 640, 896, 0, 896], BLACK)
    type(c, '闪卡对决', 32, 727, 80, WHITE, { weight: 900 })
    rect(c, ACID, 34, 749, 135, 6)
    type(c, '密封卡面', 38, 793, 24, SILVER)
    hazard(c, 419, 762, 194, 39, '#d5dce6', 22)
    barcode(c, 37, 837, 274, 27, seed, '#a5aeba')
    return
  }
  shape(c, [0, 414, 355, 414, 400, 387, 640, 387, 640, 805, 0, 805], BLACK)
  const finish = ['', '碎冰镀膜', '虹彩镀膜'][card.coating] || FINISH[rank]
  type(c, 'FINISH', 33, 449, 16, ACID, { mono: true })
  type(c, finish, 32, 501, 45, WHITE, { width: 370 })
  type(c, 'NO. ' + (card.number || '—'), 608, 455, 19, SILVER, { align: 'right', mono: true, width: 235 })
  type(c, (CLASSES[card.classId] || '特殊') + '  /  ' + RANKS[rank], 607, 498, 23, WHITE, { align: 'right' })
  rect(c, '#515865', 32, 521, 576, 2)
  if (card.quote && card.quote !== card.bio) {
    rect(c, ACID, 34, 548, 5, 47)
    paragraph(c, '“' + card.quote + '”', 57, 544, 541, 64, 23, WHITE, 750)
  }
  const y = card.quote && card.quote !== card.bio ? 623 : 559
  paragraph(c, card.bio || card.quote || '', 34, y, 571, 779 - y, 25, '#dce1e9')
  bottomPlate(c, 'WIN', card.wins || 0, 'KILL', card.kills || 0)
}
function packPrint(c, series, img) {
  const accent = SERIES_COLOR[series - 1]
  laminate(c, 93 + series, accent)
  rect(c, chrome(c, -94, -70, 940, 990), 0, 0, WIDTH, HEIGHT)
  shape(c, [0, 47, 543, 47, 380, 739, 0, 837], BLACK)
  // The four die-cut artworks carry their edition numeral at the very top.
  // Anchor the printed plate below the tear seam so that the whole numeral survives.
  if (img) drawCover(c, img, 9, 89, 622, 720, 0)
  else mark(c, 94, 281, 1.68, chrome(c, 0, 0, 311, 182))
  shape(c, [0, 681, 179, 681, 211, 652, 640, 652, 640, 864, 0, 864], BLACK)
  cut(c, 24, 687, 132, 25, accent, 7)
  type(c, 'SERIES 0' + series, 39, 706, 18, BLACK, { mono: true })
  type(c, TITLES[series - 1], 26, 771, 59, WHITE, { width: 529, weight: 900 })
  type(c, '05 CARDS', 33, 810, 21, SILVER, { mono: true })
  barcode(c, 425, 786, 179, 28, series * 79, SILVER)
  rect(c, ACID, 0, 0, WIDTH, 91)
  rect(c, BLACK, 0, 86, WIDTH, 5)
  hazard(c, 14, 18, 83, 36, BLACK, 15)
  type(c, '撕开', 117, 53, 30, BLACK)
  type(c, 'TEAR   >>>', 602, 52, 24, BLACK, { mono: true, align: 'right' })
  for (let x = 7; x < WIDTH; x += 19) rect(c, BLACK, x, 72, 9, 4)
  rect(c, '#acb4bf', 0, 827, WIDTH, 69)
  for (let x = 2; x < WIDTH; x += 7) {
    rect(c, x % 2 ? '#7d8794' : '#d4dce5', x, 832, 2, 61)
  }
}
class ImageBank {
  constructor() { this.images = new Map() }
  get(url) {
    if (!url) return Promise.resolve(null)
    if (this.images.has(url)) return this.images.get(url)
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.decoding = 'async'
    const promise = new Promise(resolve => {
      img.onload = () => resolve(img)
      img.onerror = () => {
        if (this.images.get(url) === promise) this.images.delete(url)
        resolve(null)
      }
    })
    img.src = url
    this.images.set(url, promise)
    if (this.images.size > 48) this.images.delete(this.images.keys().next().value)
    return promise
  }
  dispose() { this.images.clear() }
}
export function createPrints() {
  const bank = new ImageBank()
  let hiddenSheet
  return {
    anisotropy: 1,
    sheet(kind, data = {}, width = 1024, onChange = () => {}) {
      if (kind === 'front' && data.mystery) kind = 'hidden'
      const size = Math.max(1024, width)
      if (kind === 'hidden' && hiddenSheet?.width === size) return { canvas: hiddenSheet, dispose() {} }
      const sheet = makeCanvas(size, Math.ceil(size * HEIGHT / WIDTH))
      const c = sheet.getContext('2d', { alpha: false })
      let live = true, art = null, emblem = null
      const series = Math.max(1, Math.min(4, Number(data.seriesId) || 1))
      const paint = () => {
        if (!live) return
        c.setTransform(sheet.width / WIDTH, 0, 0, sheet.height / HEIGHT, 0, 0)
        if (kind === 'pack') packPrint(c, series, art)
        else if (kind === 'back' || kind === 'hidden') reverse(c, data, kind === 'hidden')
        else front(c, data, art, emblem)
      }
      paint()
      if (kind === 'hidden') hiddenSheet = sheet
      if (kind === 'pack' || kind === 'front') {
        const target = kind === 'pack' ? './assets/street/series-' + series + '.png' : data.previewUrl || data.artUrl
        const backup = kind === 'front' ? './assets/series-' + series + '.webp' : ''
        const update = () => { if (live) { paint(); onChange() } }
        bank.get(target).then(async image => {
          if (!image && live && data.previewUrl && data.artUrl && data.artUrl !== target) image = await bank.get(data.artUrl)
          if (!image && live && backup && target !== backup) image = await bank.get(backup)
          if (live && image) { art = image; update() }
        })
        if (kind === 'front' && CLASSES[data.classId]) {
          bank.get('./assets/street/' + data.classId + '.png').then(image => {
            if (live && image) { emblem = image; update() }
          })
        }
      }
      return { canvas: sheet, dispose() { live = false } }
    },
    dispose() { hiddenSheet = null; bank.dispose() },
  }
}
