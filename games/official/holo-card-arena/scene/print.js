import { drawCardBack, makeBackMask } from './backPrint.js'
import { printSRDisc, reflectSRDisc } from './srPressFoil.js'
import { createSsrGuide, registerSsrInk, drawSsrFrame, drawSsrFittings, drawSsrAtmosphere } from './ssrPress.js'
import { createUrEmbossing, drawUrEmbossing, drawUrSceneReflection } from './urPaperFoil.js'
import { registerUrFeatures } from './urSubjectEtching.js'
import { drawUrBezel } from './urBezel.js'
import { drawBreakoutSubject, drawStandardSubject, drawSubject, subjectArt } from './subjectArt.js'
import { UR_PORTRAIT_MARGIN, UR_SCENE_CROP, UR_SCENE_TRAVEL, UR_SUBJECT_BLEED, UR_SUBJECT_TRAVEL } from './urRegistration.js'
export const RANKS = ['N', 'R', 'SR', 'SSR', 'UR']
export const INKS = ['#cbd1dc', '#b7d4e7', '#38eadc', '#cf9bff', '#e1fa51']
export const TITLES = ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏']
export const CLASSES = { saber: '剑刃', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '乖离' }
const SERIES_COLOR = ['#caff18', '#ff6f8c', '#35efff', '#c39aff']
const WIDTH = 640, HEIGHT = 896
const BLACK = '#0a0c10', GRAPHITE = '#191d24', SILVER = '#cfd6e2', WHITE = '#f4f6fa', ACID = '#ccff00', CYAN = '#00f0ff'
const SANS = '"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif'
const MONO = '"Cascadia Mono","Consolas","SFMono-Regular",monospace'

function cardTitleParts(card) {
  const title = String(card.name || '闪卡')
  const prefix = card.formPrefix || title.match(/^([^·]+型)·/)?.[1] || ''
  const suffix = prefix && title.startsWith(prefix) ? title.slice(prefix.length).replace(/^·/, '') : ''
  return { prefix, name: card.characterName || suffix || title }
}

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
  type(c, text, left + labelWidth + gap, y + 2, 48, WHITE, { mono: true, width: numberWidth })
}
function bottomPlate(c, a, av, b, bv) {
  rect(c, '#5c636d', 0, 797, WIDTH, 99)
  rect(c, '#171a1f', 0, 800, WIDTH, 85)
  rect(c, '#929ba7', 319, 812, 2, 56)
  rect(c, '#171a1f', 309, 823, 22, 33)
  barcode(c, 303, 831, 34, 15, 878, '#747b87')
  stat(c, a, av, 161, 853, a === 'KILL' ? 59 : 49)
  stat(c, b, bv, 479, 853, b === 'KILL' ? 59 : 49)
  rect(c, BLACK, 0, 885, WIDTH, 11)
}
function gradeCorners(c, card, rank) {
  const metal = rank > 0 ? chrome(c, 0, 0, WIDTH, HEIGHT) : '#b6bdc7'
  const width = rank === 1 ? 5 : 3
  c.strokeStyle = metal
  c.lineWidth = width
  c.strokeRect(width / 2, width / 2, WIDTH - width, HEIGHT - width)
  for (let i = 0; i < (card.maxBreaks ?? 5); i++) {
    const x = 493 + i * 31
    shape(c, [x, 78, x + 10, 85, x, 92, x - 10, 85], i < (card.breaks || 0) ? ACID : '#72808e')
    if (i >= (card.breaks || 0)) shape(c, [x, 81, x + 5.5, 85, x, 89, x - 5.5, 85], BLACK)
  }
}
function StandardCardTemplate(c, card, subject, badge) {
  const rank = rarity(card), seed = seedFor(card.id || card.name), ink = INKS[rank], series = Number(card.seriesId) || 1
  rect(c, '#1c2025', 0, 0, WIDTH, HEIGHT)
  if (rank === 1) {
    const gradient = c.createLinearGradient(0, 40, WIDTH, 600)
    gradient.addColorStop(0, '#36404c')
    gradient.addColorStop(1, '#1c232b')
    rect(c, gradient, 0, 0, WIDTH, 604)
    shape(c, [0, 430, 335, 10, 375, 10, 0, 500], '#9baec016')
    shape(c, [420, 604, 640, 300, 640, 440, 525, 604], '#9baec014')
  }
  if (subject) drawStandardSubject(c, subject, 0, 19, WIDTH, 597)
  else mark(c, 172, 234, 1.1, '#667079')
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
  shape(c, [0, 0, 311, 0, 286, 66, 0, 66], WHITE)
  barcode(c, 20, 14, 75, 33, seed, BLACK)
  type(c, 'SERIES 0' + series, 106, 27, 13, GRAPHITE, { mono: true })
  type(c, card.number || '—', 105, 52, 24, BLACK, { mono: true, width: 154 })
  shape(c, [493, 0, 640, 0, 640, 99, 461, 99], BLACK)
  cut(c, 493, 11, 132, 62, SILVER, 17)
  type(c, RANKS[rank], 558, 59, 46, BLACK, { align: 'center', weight: 900 })
  shape(c, [0, 601, 167, 601, 210, 572, 535, 572, 565, 547, 640, 547, 640, 805, 0, 805], BLACK)
  shape(c, [0, 592, 166, 592, 209, 563, 537, 563, 564, 539, 640, 539, 640, 545, 568, 545, 540, 569, 212, 569, 169, 598, 0, 598], ink)
  const { prefix, name } = cardTitleParts(card)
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

function reportMissingCutout(card, requested, image) {
  if (card.owned && card.id && card.cutoutUrl && requested === card.cutoutUrl && rarity(card) <= 2 && !subjectArt(image)?.transparent) {
    window.dispatchEvent(new CustomEvent('holo-cutout-needed', { detail: { cardId: card.id } }))
  }
}

function drawUrGrade(c, right) {
  // Lay out the 45 × 37 foil label and its lettering together, then skew the print by 10°.
  const scale = 46 / 37
  c.save()
  c.translate(right - 45 * scale, 27)
  c.scale(scale, scale)
  c.transform(1, 0, -Math.tan(Math.PI / 18), 1, 0, 0)
  const foil = c.createLinearGradient(-3.1, 6.6, 48.1, 30.4)
  foil.addColorStop(0, '#8cf2e7')
  foil.addColorStop(0.5, '#e7b7ff')
  foil.addColorStop(1, '#f0ff79')
  rect(c, foil, 0, 0, 45, 37)
  const letters = new Path2D(
    'M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4' +
    'Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z ' +
    'M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z ' +
    'M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z'
  )
  for (const [offset, color] of [[-0.68, '#397bd2'], [0.68, '#c96643'], [0, '#161a1e']]) {
    c.save()
    c.translate(offset, 0)
    c.fillStyle = color
    c.fill(letters, 'evenodd')
    c.restore()
  }
  c.restore()
}

let urCaptionShade
function urCaptionShadow() {
  if (urCaptionShade) return urCaptionShade
  // Keep the dark ink under the lettering, feathering out before the pale trim.
  urCaptionShade = makeCanvas(WIDTH, Math.ceil(HEIGHT * 0.22))
  const ctx = urCaptionShade.getContext('2d')
  const h = urCaptionShade.height
  const vertical = ctx.createLinearGradient(0, 0, 0, h)
  for (const [stop, alpha] of [[0, 0], [0.32, 0.48], [0.86, 0.88], [0.91, 0.84], [0.99, 0]]) {
    vertical.addColorStop(stop, `rgba(10,12,15,${alpha})`)
  }
  ctx.fillStyle = vertical
  ctx.fillRect(0, 0, WIDTH, h)
  const margin = ctx.createLinearGradient(0, 0, WIDTH, 0)
  for (const [stop, alpha] of [[0.018, 0], [0.061, 1], [0.939, 1], [0.982, 0]]) {
    margin.addColorStop(stop, `rgba(0,0,0,${alpha})`)
  }
  ctx.globalCompositeOperation = 'destination-in'
  ctx.fillStyle = margin
  ctx.fillRect(0, 0, WIDTH, h)
  return urCaptionShade
}

function fullArtHUD(c, card, rank) {
  const left = rank === 4 ? 45 : 32, right = WIDTH - left
  const ink = '#e5ff00', seed = seedFor(card.id || card.name)
  if (rank === 4) c.drawImage(urCaptionShadow(), 0, HEIGHT * 0.78, WIDTH, HEIGHT * 0.22)
  else {
    const scrim = c.createLinearGradient(0, HEIGHT * 0.78, 0, HEIGHT)
    scrim.addColorStop(0, 'rgba(10,12,15,0)')
    scrim.addColorStop(0.32, 'rgba(10,12,15,.48)')
    scrim.addColorStop(1, 'rgba(10,12,15,.88)')
    rect(c, scrim, 0, HEIGHT * 0.78, WIDTH, HEIGHT * 0.22)
  }
  // Small registration plates leave the middle of the portrait clear.
  cut(c, left - 5, 29, 154, 37, '#0a0c10b8', 8)
  barcode(c, left + 8, 41, 36, 12, seed, '#e9edf2')
  type(c, card.number || '—', left + 53, 55, 17, WHITE, { mono: true, width: 85 })
  if (rank === 4) {
    drawUrGrade(c, right + 4)
  } else if (rank === 3) {
    // The metal badge is on the die plate; only its dark lettering is on the HUD.
    type(c, 'SSR', right - 38, 60, 30, '#23152b', { align: 'center', weight: 900, mono: true })
  } else {
    const tag = c.createLinearGradient(0, 24, 22, 83)
    for (const [pos, color] of [[0, '#ffffff'], [.38, INKS[rank]], [.48, '#858996'], [.56, '#f7f4ed'], [1, INKS[rank]]]) {
      tag.addColorStop(pos, color)
    }
    cut(c, right - 84, 27, 88, 46, rank === 2 ? '#102026d9' : tag, 13)
    type(c, RANKS[rank], right - 38, 60, 30, rank === 2 ? '#d7fff5' : BLACK, { align: 'center', weight: 900, mono: true })
  }
  if (card.breaks) {
    for (let i = 0; i < Math.min(card.maxBreaks ?? 5, card.breaks); i++) cut(c, right - 18 - i * 15, 78, 12, 4, ink, 2)
  }

  if (rank === 3) {
    cut(c, left - 11, 724, right - left + 22, 140, '#bcd7d916', 12)
  }
  c.save()
  c.shadowColor = '#040509'
  c.shadowBlur = 5
  const { prefix, name } = cardTitleParts(card)
  type(c, [prefix, CLASSES[card.classId]].filter(Boolean).join('  /  '), left, 751, 16, ink, { width: 295 })
  type(c, name, left, 798, 44, WHITE, { width: right - left - 180, weight: 900 })
  type(c, card.skillName || '', left, 831, 23, WHITE, { width: right - left - 176 })
  paragraph(c, card.skillEffect || '', left, 843, right - left - 174, 31, 16, '#ebeff4', 600)
  for (const [i, [label, value]] of [['ATK', card.atk], ['HP', card.hp]].entries()) {
    const y = 803 + i * 37
    type(c, label, right - 145, y, 15, ink, { mono: true })
    type(c, value ?? 0, right, y + 2, 29, WHITE, { mono: true, align: 'right', width: 100 })
  }
  if (card.artStatus === 'pending') {
    type(c, '显影 ' + Math.round(100 * (card.artProgress || 0)) + '%', left, 93, 17, WHITE, { mono: true })
  }
  c.restore()
  if (rank === 2) {
    c.strokeStyle = '#a8dbd666'
    c.lineWidth = 1.3
    c.strokeRect(2, 2, WIDTH - 4, HEIGHT - 4)
  }
}

function technicalGround(c, accent) {
  rect(c, '#0e141c', 0, 0, WIDTH, HEIGHT)
  const glow = c.createRadialGradient(402, 302, 9, 402, 302, 640)
  glow.addColorStop(0, accent + 'a3')
  glow.addColorStop(1, accent + '03')
  rect(c, glow, 0, 0, WIDTH, HEIGHT)
  c.lineWidth = 1
  c.strokeStyle = '#dff4fc2e'
  c.beginPath()
  for (let x = -680; x <= WIDTH; x += 49) { c.moveTo(x, 0); c.lineTo(x + 670, HEIGHT) }
  for (let y = 55; y < HEIGHT; y += 55) { c.moveTo(0, y); c.lineTo(WIDTH, y) }
  c.stroke()
  shape(c, [0, 107, 130, 0, 308, 0, 0, 374], accent + '42')
  shape(c, [0, 513, 483, 0, 506, 0, 0, 560], '#caf9fa26')
  dots(c, 6, 248, 145, 410, '#e5f6ff51', 11)
}

function printContext(canvas) {
  const c = canvas.getContext('2d')
  c.imageSmoothingQuality = 'high'
  c.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0)
  return c
}

// The WebGL face samples the three registered plates at independent UVs; the
// paper renderer draws the same plates in print order when WebGL is unavailable.
function FullArtCardTemplate(bank, card, size, kind, onChange) {
  const rank = rarity(card), series = Math.max(1, Math.min(4, Number(card.seriesId) || 1))
  const canvas = (width = size) => makeCanvas(width, Math.ceil(width * HEIGHT / WIDTH))
  const layeredOutput = kind === 'layers', inspect = kind === 'inspect-front'
  const fallbackScene = './assets/series-' + series + '.webp'
  const original = card.artUrl || ''
  const legacyScene = !card.artLayout && (card.artStatus === 'ready' || original.includes('/game-media/'))
  const composed = card.artLayout === 'scene' || legacyScene || (rank === 3 && card.previewUrl && card.artLayout !== 'layered')
  // Generated SSRs and older complete UR paintings already contain the resident.
  const separate = rank === 2 || !composed
  const resident = original === fallbackScene ? '' : original
  const figureUrl = separate ? card.sceneSubjectUrl || card.cutoutUrl || (!card.artLayout || rank === 2 ? resident : '') : ''
  const sceneUrl = rank === 2 ? '' : card.previewUrl || (card.artLayout || composed ? original : fallbackScene)
  let accent = SERIES_COLOR[series - 1]
  // The vector HUD benefits from the full inspection size. Raster art gets its own
  // budget and a complete painting needs only a transparent texel for its subject.
  const artWidth = Math.min(size, 2048)
  // Budget additional texels for the wider UR bleed at the same on-card detail.
  const subjectWidth = rank === 4
    ? Math.min(Math.max(2048, size), Math.ceil(artWidth * (1 + 2 * UR_SUBJECT_BLEED) / (1 + 2 * UR_PORTRAIT_MARGIN)))
    : artWidth
  const layers = (layeredOutput || inspect || rank >= 3) ? {
    hud: canvas(),
    subject: figureUrl ? canvas(subjectWidth) : makeCanvas(1, 1),
    subjectFoil: rank === 4 ? (figureUrl ? canvas(Math.min(640, artWidth)) : makeCanvas(1, 1)) : null,
    ssrGuide: rank === 3 ? createSsrGuide() : null,
    scene: rank > 2 || inspect ? canvas(artWidth) : null,
    accentColor: accent,
  } : null
  const sheet = layeredOutput ? layers.hud : canvas()
  if (layers) fullArtHUD(printContext(layers.hud), card, rank)
  let live = true, sceneArt = null, figure = null
  let embossing = null, embossedFigure = null
  let guideSource = null, guideBackdrop = null, faceCenter = { x:.50, y:.25 }
  const seed = seedFor(card.id)
  function ground(c) {
    if (rank === 4 && figure && !figure.transparent) drawCover(c, figure.image, 0, 0, WIDTH, HEIGHT, 0.12)
    else if (rank === 2) printSRDisc(c, WIDTH, HEIGHT, accent, seed)
    else if (sceneArt) drawCover(c, sceneArt, 0, 0, WIDTH, HEIGHT, 0.12)
    else technicalGround(c, accent)
    if (rank === 3 && figure && !figure.transparent) {
      drawSubject(c, figure, 35, 30, WIDTH - 70, HEIGHT * 1.02)
    }
  }
  function portrait(c) {
    if (!figure || (rank === 3 && !figure.transparent)) return
    if (rank === 4) {
      if (figure.transparent) {
        const margin = UR_PORTRAIT_MARGIN
        const top = HEIGHT * 0.030
        drawBreakoutSubject(c, figure, -WIDTH * margin, top, WIDTH * (1 + 2 * margin), HEIGHT * (1 + margin) - top)
      }
      return
    }
    const margin = figure.transparent ? 0 : 35
    drawSubject(c, figure, margin, 30, WIDTH - 2 * margin, HEIGHT * 1.02)
  }
  function drawPaper(c, tilt = 0, lift = 0, time = 0) {
    if (rank === 4) {
      const room = (1 - UR_SCENE_CROP) / (2 * UR_SCENE_TRAVEL)
      tilt = Math.max(-room,Math.min(room,tilt))
      lift = Math.max(-room,Math.min(room,lift))
    }
    c.save()
    c.beginPath()
    c.rect(0, 0, WIDTH, HEIGHT)
    c.clip()
    if (layers?.scene) {
      if (rank === 4) {
        const scale = 1 / UR_SCENE_CROP
        c.drawImage(layers.scene, WIDTH * ((1 - scale) / 2 - tilt * UR_SCENE_TRAVEL * scale),
          HEIGHT * ((1 - scale) / 2 - lift * UR_SCENE_TRAVEL * scale), WIDTH * scale, HEIGHT * scale)
      } else if (rank === 3 && figure?.transparent) {
        const x = Math.min(.04,Math.max(-.04,tilt*.04)), y = Math.min(.04,Math.max(-.04,lift*.04))
        c.drawImage(layers.scene, WIDTH*x, HEIGHT*y, WIDTH, HEIGHT)
      } else {
        const depth = rank === 2 ? 7 : 0
        c.drawImage(layers.scene, -depth * (1 + tilt), -depth * (1 + lift), WIDTH + 2 * depth, HEIGHT + 2 * depth)
      }
    } else ground(c)
    if (rank === 2) {
      reflectSRDisc(c, WIDTH, HEIGHT, accent, seed, tilt, lift)
    } else if (rank === 4) {
      drawUrSceneReflection(c, tilt, lift, time, figure?.transparent, layers.featureCenter)
      drawUrBezel(c, tilt, lift, time)
    } else {
      drawSsrAtmosphere(c,time,tilt,lift,faceCenter)
      drawSsrFrame(c,tilt,lift,time)
    }
    c.save()
    if (rank === 2 && figure?.transparent) {
      c.shadowColor = accent
      c.shadowOffsetX = 2 + 3 * tilt
      c.shadowOffsetY = -2 - 3 * lift
      c.shadowBlur = 3
    }
    if (figure) {
      if (rank === 4) {
        c.translate(WIDTH * (UR_SUBJECT_TRAVEL * tilt - UR_SUBJECT_BLEED), HEIGHT * (UR_SUBJECT_TRAVEL * lift - UR_SUBJECT_BLEED))
        c.scale(1 + 2 * UR_SUBJECT_BLEED, 1 + 2 * UR_SUBJECT_BLEED)
        c.save()
        c.shadowColor='rgba(41,43,66,.24)'
        c.shadowBlur=layers.subject.width*.009
        c.shadowOffsetX=(.007-tilt*.024)*c.canvas.width
        c.shadowOffsetY=(.009-lift*.024)*c.canvas.height
        c.drawImage(layers.subject, 0, 0, WIDTH, HEIGHT)
        c.restore()
        if (embossing) drawUrEmbossing(c, embossing, tilt, lift, time)
      } else if (rank === 3 && figure.transparent) {
        c.shadowColor='#ddbb7f'; c.shadowBlur=2
        c.drawImage(layers.subject,-WIDTH*tilt*.020,-HEIGHT*lift*.020,WIDTH,HEIGHT)
      } else if (layers) c.drawImage(layers.subject, 0, 0, WIDTH, HEIGHT)
      else portrait(c)
    }
    c.restore()
    if (rank === 3) drawSsrFittings(c,time,tilt)
    if (layers) c.drawImage(layers.hud, 0, 0, WIDTH, HEIGHT)
    else fullArtHUD(c, card, rank)
    c.restore()
  }
  function paint() {
    if (layers) {
      layers.accentColor = accent
      layers.hasSubject = Boolean(figure?.transparent)
      if (layers.scene) ground(printContext(layers.scene))
      if (figure) {
        const c = printContext(layers.subject)
        c.clearRect(0, 0, WIDTH, HEIGHT)
        c.save()
        if (rank === 4) {
          const scale = 1 / (1 + 2 * UR_SUBJECT_BLEED)
          c.scale(scale, scale)
          c.translate(WIDTH * UR_SUBJECT_BLEED, HEIGHT * UR_SUBJECT_BLEED)
        }
        portrait(c)
        if (rank === 4 && figure.transparent && embossedFigure !== figure) {
          embossing = createUrEmbossing(layers.subject, layers.subjectFoil, !layeredOutput)
          layers.featureCenter = embossing.face
          embossedFigure = figure
        }
        c.restore()
      }
      if (rank === 4 && !layers.hasSubject && (!figureUrl || figure) && (figure || sceneArt) && guideSource !== (figure || sceneArt)) {
        layers.featureCenter=registerUrFeatures(layers.scene)
        guideSource=figure || sceneArt
      }
      if (rank === 3) {
        const source = figure || sceneArt
        const backdrop = figure?.transparent ? null : sceneArt
        if (source && (source !== guideSource || backdrop !== guideBackdrop)) {
          faceCenter = registerSsrInk(layers.ssrGuide, figure?.transparent ? layers.subject : layers.scene, !!figure?.transparent)
          guideSource = source
          guideBackdrop = backdrop
        }
      }
    }
    if (!layeredOutput) drawPaper(printContext(sheet))
  }
  paint()
  if (figureUrl) bank.get(figureUrl).then(async image => {
    if (!live) return
    reportMissingCutout(card, figureUrl, image)
    let subject = subjectArt(image)
    if (!subject && rank === 2 && resident && resident !== figureUrl) {
      subject = subjectArt(await bank.get(resident))
    }
    // Some nominally layered paintings have an opaque first export. Prefer the actual cutout.
    if (rank >= 3 && !subject?.transparent && card.cutoutUrl && card.cutoutUrl !== figureUrl) {
      const standing = subjectArt(await bank.get(card.cutoutUrl))
      if (standing?.transparent) subject = standing
    }
    if (!live || !subject) return
    figure = subject
    accent = figure?.accent || accent
    paint()
    onChange()
  })
  if (rank > 2) bank.get(sceneUrl || fallbackScene).then(async image => {
    if (!image && live && card.previewUrl && original) image = await bank.get(original)
    if (!image && live && sceneUrl !== fallbackScene) image = await bank.get(fallbackScene)
    if (!live || !image) return
    sceneArt = image
    paint()
    onChange()
  })
  return { canvas: sheet, layers, drawPaper: inspect || (rank >= 3 && !layeredOutput) ? drawPaper : null, dispose() { live = false } }
}

export function createPrints() {
  const bank = new ImageBank()
  const backMasks = new Map()
  const backPlates = new Map()
  return {
    anisotropy: 1,
    detailWidth: 1024,
    tableWidth: 512,
    backMask(rank) {
      if (!backMasks.has(rank)) backMasks.set(rank, makeBackMask(rank))
      return backMasks.get(rank)
    },
    sheet(kind, data = {}, width = 1024, onChange = () => {}) {
      const isFront = ['front', 'layers', 'inspect-front'].includes(kind)
      const size = Math.max(128, Math.round(width))
      if (isFront && !data.mystery && rarity(data) >= 2) {
        return FullArtCardTemplate(bank, data, size, kind, onChange)
      }
      if (isFront) kind = data.mystery ? 'hidden' : 'front'
      if (kind === 'back' || kind === 'hidden') {
        const rank = kind === 'hidden' || data.mystery ? 0 : rarity(data)
        let plate = backPlates.get(rank)
        if (!plate || plate.width < size) {
          plate = makeCanvas(size, Math.ceil(size * HEIGHT / WIDTH))
          const ink = plate.getContext('2d', { alpha: false })
          ink.scale(plate.width / WIDTH, plate.height / HEIGHT)
          drawCardBack(ink, rank)
          backPlates.set(rank, plate)
        }
        return { canvas: plate, dispose() {} }
      }
      const sheet = makeCanvas(size, Math.ceil(size * HEIGHT / WIDTH))
      const c = sheet.getContext('2d', { alpha: false })
      let live = true, art = null, emblem = null
      const series = Math.max(1, Math.min(4, Number(data.seriesId) || 1))
      const paint = () => {
        if (!live) return
        c.setTransform(sheet.width / WIDTH, 0, 0, sheet.height / HEIGHT, 0, 0)
        if (kind === 'pack') packPrint(c, series, art)
        else StandardCardTemplate(c, data, subjectArt(art), emblem)
      }
      paint()
      if (kind === 'pack' || kind === 'front') {
        const seriesPlate = './assets/series-' + series + '.webp'
        const resident = data.artUrl !== seriesPlate ? data.artUrl : ''
        const target = kind === 'pack' ? './assets/street/series-' + series + '.png' : data.cutoutUrl || resident
        const update = () => { if (live) { paint(); onChange() } }
        bank.get(target).then(async image => {
          if (live && kind === 'front') reportMissingCutout(data, target, image)
          if (!image && live && kind === 'front' && resident && resident !== target) image = await bank.get(resident)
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
    dispose() { backPlates.clear(); backMasks.clear(); bank.dispose() },
  }
}
