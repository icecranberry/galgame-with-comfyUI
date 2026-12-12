import { seriesInfo, seriesNumber } from './seriesRegistry.js'
import { classNames } from '../classes.mjs'
import { drawSsrIridescence } from './ssrIridescence.js'
import { drawCardBack, makeBackMask } from './backPrint.js'
import { printSRDisc, reflectSRDisc, drawSRFrame, SR_CYAN, SR_SUBJECT_TOP } from './srPressFoil.js'
import { createSsrGuide, registerSsrInkAsync, drawSsrFrame, drawSsrFittings, drawSsrAtmosphere } from './ssrPress.js'
import { createUrEmbossing, drawUrEmbossing, drawUrSceneReflection } from './urPaperFoil.js'
import { registerUrFeatures, engraveUrSubjectAsync } from './urSubjectEtching.js'
import { ResourceBudget, canvasBytes } from './resourceBudget.js'
import { drawUrBezel } from './urBezel.js'
import { drawBreakoutSubject, drawSubject, subjectArt } from './subjectArt.js'
import { TITANIUM_ACCENT, STANDARD_PREFIX_Y, STANDARD_SKILL_RULE_Y,
  paperFibres, standardGround, standardPanel, standardPortrait, archiveTrim,
  clipTitaniumWindow, shadeTitaniumWindow, insetTitaniumPainting, drawTitaniumArmor, silverStamp,
  paintSpotPlate, paintArchiveFoilArea, reflectStandardFront, drawTitaniumKiraFoil } from './standardPrint.js'
import { drawArchiveFoil } from './archiveFoil.js'
import { UR_CAST_RISE, UR_PORTRAIT_MARGIN, UR_SCENE_CROP, UR_SCENE_TRAVEL, UR_SUBJECT_BLEED, UR_SUBJECT_TRAVEL } from './urRegistration.js'
import { clipKiraSweep, drawKiraSlash, drawKiraStar, kiraInkLayout, kiraNamePass, rollFoilStat } from './kiraFoil.js'
import { reelDigit } from './statReel.js'
import { PRINT_YELLOW, SERIES_ACCENTS } from './palette.js'
import { packTearTeeth } from './packTear.js'
import { InspectionAssets } from './inspectionWarmup.js'
export const RANKS = ['N', 'R', 'SR', 'SSR', 'UR']
export const INKS = ['#cbd1dc', TITANIUM_ACCENT, SR_CYAN, '#cf9bff', '#e1fa51']
export const TITLES = ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏']
const SERIES_COLOR = ['#caff18', '#ff6f8c', '#35efff', '#c39aff']
const WIDTH = 640, HEIGHT = 896
const urNumberBounds = { x: 38, y: 27, width: 158, height: 41 }
export const urNumberUv = [urNumberBounds.x / WIDTH, 1 - (urNumberBounds.y + urNumberBounds.height) / HEIGHT,
  urNumberBounds.width / WIDTH, urNumberBounds.height / HEIGHT]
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
export function smallArtwork(url, display = false) {
  return url?.startsWith('/') || /^\.\/assets\/series-[1-4]\.webp$/.test(url)
    ? '/api/games/holo-card-arena/ext/thumbnail-art?source=' + encodeURIComponent(url) + (display ? '&display=hd' : '')
    : ''
}
function printImage(bank, card, url) {
  return bank.get(card.compactArtwork ? smallArtwork(url, card.compactArtwork === 'display') ||
    (/^\.\/assets\/street\//.test(url) ? url : '') : url)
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
function fitParagraph(c, value, w, h, size, weight) {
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
  return { lines, step: Math.min(leading, h / Math.max(1, lines.length)) }
}
function printParagraph(c, { lines, step }, x, y, w, color) {
  c.fillStyle = color
  c.textAlign = 'left'
  c.textBaseline = 'top'
  lines.forEach((s, i) => c.fillText(s, x, y + i * step, w))
  c.textBaseline = 'alphabetic'
}
function paragraph(c, value, x, y, w, h, size, color, weight = 500) {
  printParagraph(c, fitParagraph(c, value, w, h, size, weight), x, y, w, color)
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
function statNumber(c, value, roll, x, y, size, color, width, align = 'left') {
  if (roll == null || Number.isInteger(roll)) {
    type(c, value, x, y, size, color, {mono:true,width,align})
    return
  }
  const digits = String(Math.ceil(roll)).length
  font(c,size,800,MONO)
  const advance = Math.min(c.measureText('0').width,width/digits)
  const left = x - digits * advance * (align === 'right' ? 1 : align === 'center' ? .5 : 0)
  c.save()
  c.beginPath()
  c.rect(left,y-size*.82,digits*advance,size)
  c.clip()
  c.fillStyle = color
  c.textAlign = 'center'
  c.textBaseline = 'alphabetic'
  for (let i=0;i<digits;i++) {
    const {current,next,offset} = reelDigit(roll,10**(digits-i-1))
    const cx = left+(i+.5)*advance, baseline = y-offset*size
    c.fillText(current,cx,baseline,advance)
    if (offset) c.fillText(next,cx,baseline+size,advance)
  }
  c.restore()
}
const standardAtkX = 454, standardHpX = 557
function standardStats(c, atk, hp, foil = false, roll) {
  for (const [x, value, reel] of [[standardAtkX, atk, roll?.atk], [standardHpX, hp, roll?.hp]]) {
    statNumber(c, value ?? 0, reel, x, 769, 42, foil ? opalInk(c, x - 46, 769) : WHITE, 91, 'center')
  }
}
function opalInk(c, x, y) {
  const ink = c.createLinearGradient(x, y - 28, x + 92, y + 6)
  for (const [stop, tone] of [[0, '#88f5ff'], [.24, '#ffffff'], [.48, '#ffe88f'],
    [.72, '#ebb0ff'], [.88, '#ff93cf'], [1, '#ffe6be']]) ink.addColorStop(stop, tone)
  return ink
}
function breakDiamonds(c, card, rank, foil = false) {
  const level = Math.min(5, Math.max(0, Number(card.breaks) || 0))
  const fifth = rank < 2 ? 612 - rank * 8 : WIDTH - (rank === 4 ? 45 : 31)
  const y = rank < 2 ? 68 + rank * 8 : 86
  const radius = rank < 2 ? 5.6 : 5.8
  c.save()
  for (let i = 0; i < 5; i++) {
    const x = fifth - (4 - i) * 16
    c.beginPath()
    c.moveTo(x, y - radius)
    c.lineTo(x + radius, y)
    c.lineTo(x, y + radius)
    c.lineTo(x - radius, y)
    c.closePath()
    if (i < level) {
      c.fillStyle = foil ? opalInk(c, x - 28, y) : rank >= 3 ? '#ffe1a8' : '#e2edf9'
      if (level === 5) {
        c.shadowColor = foil ? '#daa6ff' : rank >= 3 ? '#ffe1a8' : '#b8d4ef'
        c.shadowBlur = Math.max(2, 3 * Math.abs(c.getTransform().a))
      }
      c.fill()
      c.strokeStyle = foil ? '#fcf5ff' : '#ffffffaa'
      c.lineWidth = .8
    } else {
      c.strokeStyle = rank < 2 ? '#dbe4f3bf' : '#abbacd99'
      c.lineWidth = rank < 2 ? 1.6 : 1.45
    }
    c.stroke()
  }
  c.restore()
}
function cardNameLayout(c, name, rank, foil) {
  const standard = rank < 2
  const inset = rank === 4 ? 45 : 32
  const x = standard ? 112 : inset
  const y = standard ? 766 : 798
  const size = standard ? 47 : 44
  const width = standard ? 272 : WIDTH - inset * 2 - 180
  font(c, size, 900)
  const measured = c.measureText(name).width
  const wraps = standard && (measured > width * 1.25 || (foil && name.includes('\n')))
  const wrapped = wraps ? fitParagraph(c, name, width, 56, 32, 850) : null
  const inkWidth = wrapped ? Math.max(...wrapped.lines.map(line => c.measureText(line).width)) : measured
  return { x, y, size, width, wrapped, inkWidth:Math.min(inkWidth,width) }
}

function printCardName(c, name, rank, foil, ink = WHITE, layout = cardNameLayout(c,name,rank,foil)) {
  const { x, y, size, width, wrapped } = layout
  if (wrapped) printParagraph(c, wrapped, x, 723, width, ink)
  else type(c, name, x, y, size, ink, { weight: 900, width })
  return layout
}

function reflectCardName(c, card, rank, time, sweep) {
  if (rank === 0 || !card.isFoil || sweep < .96) return
  const pass = kiraNamePass(time,seedFor(card.id))
  if (pass < 0) return
  const name = cardTitleParts(card).name, layout = cardNameLayout(c,name,rank,true)
  if (!layout.inkWidth) return
  const middle = layout.x + (1.84*pass-.42)*layout.inkWidth
  const radius = layout.inkWidth*.34, y = rank < 2 ? 746 : 771.5
  const ink = c.createLinearGradient(middle-radius,y-radius*.24,middle+radius,y+radius*.24)
  for (const [stop,color] of [[0,'#66efff00'],[.22,'#66efff'],[.38,'#fff5c4'],[.52,'#c280ff'],[.76,'#ff87c7'],[1,'#ff87c700']]) ink.addColorStop(stop,color)
  printCardName(c,name,rank,true,ink,layout)
}

// Flat thumbnail and table prints already contain the face. Overprint just its moving ink.
function flatFoilFace(sheet,card,rank) {
  return (c,tilt,lift,time,sweep=1) => {
    c.drawImage(sheet,0,0,WIDTH,HEIGHT)
    reflectCardName(c,card,rank,time,sweep)
  }
}

function fullArtStat(c, value, right, y, foil = false, roll) {
  statNumber(c,value ?? 0,roll,right,y+2,29,foil ? opalInk(c,right-76,y) : WHITE,100,'right')
}
function drawKiraHud(c, card, rank, sweep, values, roll) {
  const [atk, hp] = values
  const foil = sweep >= .48
  if (sweep >= .96 && card.breaks >= 5) breakDiamonds(c, card, rank, true)
  if (rank < 2) {
    standardStats(c, atk, hp, foil, roll)
  } else {
    const right = WIDTH - (rank === 4 ? 45 : 32)
    fullArtStat(c, atk, right, 803, foil, roll?.atk)
    fullArtStat(c, hp, right, 840, foil, roll?.hp)
  }
}
function drawRevealHud(c, card, rank, sweep, frame) {
  const level = frame?.level ?? card.breaks
  const values = frame ? [frame.atk, frame.hp] : [rollFoilStat(card,'atk',sweep), rollFoilStat(card,'hp',sweep)]
  const current = { ...card, breaks: level }
  drawKiraHud(c,current,rank,card.isFoil ? sweep : 0,values,frame?.statRoll)
  if(card.revealInk && !(card.isFoil && sweep>=.96 && level===5)) breakDiamonds(c,current,rank)
}
function drawKiraPaper(c, card, rank, sweep, time, subject = null, tilt = 0, lift = 0) {
  if (sweep <= 0) return
  c.save()
  clipKiraSweep(c, WIDTH, HEIGHT, sweep)
  if (rank === 1) {
    drawTitaniumKiraFoil(c, subject, card.artStatus === 'pending', tilt, lift, time)
    const edge = c.createLinearGradient(0, 0, WIDTH, HEIGHT * .76)
    edge.addColorStop(0, '#5ef4ff44')
    edge.addColorStop(.32 + .19 * Math.sin(time * .63), '#ff78d248')
    edge.addColorStop(.68, '#ffe77044')
    edge.addColorStop(1, '#9d74ff38')
    c.strokeStyle = edge
    c.lineWidth = 3
    c.strokeRect(1.5, 1.5, WIDTH - 3, HEIGHT - 3)
  }
  if (rank === 2) {
    const rng = random(seedFor(card.id) % 541 + 62)
    const palette = ['#5cf4ff', '#ff75cf', '#ffe870', '#b68aff']
    for (let i = 0; i < 18; i++) {
      const edge = WIDTH * (.048 + .135 * rng())
      const x = i % 2 === 0 ? edge : WIDTH - edge
      const y = 118 + 580 * rng(), radius = 1.6 + 1.5 * rng()
      c.globalAlpha = .34 + .42 * (.5 + .5 * Math.sin(i * 3.4 + time * .95))
      drawKiraStar(c, x, y, radius, palette[i % palette.length])
    }
  } else if (rank === 3) {
    const rng = random(seedFor(card.id) % 541 + 62)
    const palette = ['#5ff5ff', '#ff73ce', '#ffe86e', '#b88aff']
    for (let i = 0; i < 22; i++) {
      const x = WIDTH * (.04 + .92 * rng()), start = rng(), radius = 1.6 + 2.6 * rng()
      const y = 114 + ((start + time * .016) % 1) * 570
      if (x > 182 && x < 452 && y < 435) continue
      c.globalAlpha = .36 + .56 * (.5 + .5 * Math.sin(i * 3.4 + time))
      drawKiraStar(c, x, y, radius, palette[i % palette.length])
    }
  }
  c.restore()
  drawKiraSlash(c, WIDTH, HEIGHT, sweep)
}
export function createKiraHud(card, rank, width, sweep) {
  const scale = Math.min(1.6, width / WIDTH)
  const { height, hudHeight, strips, nameStrip } = kiraInkLayout(rank)
  const canvas = makeCanvas(Math.round(WIDTH * scale), Math.round(height * scale))
  const c = canvas.getContext('2d')
  let nameSpan = [0,1]
  const printHeight = Math.round(hudHeight*canvas.height/height)
  if (card.isFoil) {
    c.save()
    c.scale(canvas.width/WIDTH,canvas.height/height)
    c.translate(0,-nameStrip.offset)
    const {x,inkWidth} = printCardName(c,cardTitleParts(card).name,rank,true)
    nameSpan = [x,inkWidth]
    c.restore()
  }
  let signature
  function paint(sweep, frame) {
    const values = frame ? [frame.atk, frame.hp] : [rollFoilStat(card, 'atk', sweep), rollFoilStat(card, 'hp', sweep)]
    const level = frame?.level ?? card.breaks
    const roll = frame?.statRoll
    const key = [level, ...values, roll && Math.round(roll.atk*16), roll && Math.round(roll.hp*16), sweep >= .48, sweep >= .96].join(':')
    if (signature === key) return false
    signature = key
    c.resetTransform()
    c.clearRect(0, 0, canvas.width, printHeight)
    for (const { start, end, offset } of strips) {
      c.save()
      c.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / height, 0, 0)
      c.beginPath()
      c.rect(0, start - offset, WIDTH, end - start)
      c.clip()
      c.translate(0, -offset)
      drawRevealHud(c,card,rank,sweep,frame)
      c.restore()
    }
    return true
  }
  paint(sweep)
  return { canvas, paint, nameSpan }
}
function gradeCorners(c, card, rank) {
  if (rank === 0) {
    c.strokeStyle = '#fafafa'
    c.lineWidth = 9
    c.strokeRect(4.5, 4.5, WIDTH - 9, HEIGHT - 9)
    archiveTrim(c)
  }
  if (!card.revealInk) breakDiamonds(c, card, rank)
}

// Prefer a clause boundary to splitting a number, its unit or the action it modifies.
function standardSkill(c, effect) {
  const text = String(effect || ''), width = 574, ink = '#d3dbe6'
  if (!text) return
  const fallback = () => paragraph(c, text, 33, 823, width, 56, 22, ink, 550)
  if (text.includes('\n')) return fallback()
  font(c, 22, 550)
  let lines = [text], widest = c.measureText(text).width
  if (widest > width) {
    for (const match of text.matchAll(/[，；：]|概率|\d+次|(?=并|造成)/gu)) {
      const end = match.index + match[0].length
      const a = text.slice(0, end), b = text.slice(end)
      const span = Math.max(c.measureText(a).width, c.measureText(b).width)
      if (span <= width && a.length >= b.length && /[，；：]$/.test(a)) {
        lines = [a, b]
        widest = span
        break
      }
      if (span < widest) {
        lines = [a, b]
        widest = span
      }
    }
    if (widest > width * 1.2) return fallback()
  }
  const size = Math.min(22, Math.round(22 * width / widest))
  lines.forEach((line, i) => type(c, line, 33, 846 + (size - 22) * .5 + i * 26, size, ink, { width, weight: 550 }))
}

function StandardCardTemplate(c, card, subject, badge, separateFoil, fibres) {
  const rank = rarity(card), seed = seedFor(card.id || card.name), series = Number(card.seriesId) || 1
  const offset = rank * 8, accent = rank === 1 ? TITANIUM_ACCENT : ACID
  const separateStats = separateFoil || card.revealInk
  const legacyPainting = Boolean(subject && !subject.transparent)
  standardGround(c, card, rank, fibres)
  if (subject) standardPortrait(c, subject, rank)
  else if (rank === 0) mark(c, 172, 234, 1.1, '#667079')
  if (rank === 1 && legacyPainting) insetTitaniumPainting(c)
  if (card.artStatus === 'pending') {
    c.save()
    if (rank === 1) clipTitaniumWindow(c)
    rect(c, card.previewUrl ? '#08323d40' : '#071b28bb', 0, 0, WIDTH, 720)
    for (let i = 110; i < 700; i += 11) rect(c, 'rgba(19,236,246,.15)', 0, i, WIDTH, 1)
    const pct = Math.round(Math.max(0, Math.min(1, Number(card.artProgress) || 0)) * 100)
    const y = 442 - pct * 2.8
    rect(c, '#11e8ff65', 0, y - 10, WIDTH, 10)
    rect(c, '#b5ffff', 0, y, WIDTH, 2)
    cut(c, 30, 454, 250, 59, BLACK)
    barcode(c, 56, 466, 96, 22, seed, ACID)
    type(c, pct + '%', 253, 489, 27, CYAN, { mono: true, align: 'right' })
    type(c, '显影中', 59, 506, 12, WHITE)
    c.restore()
  }
  if (rank === 1) shadeTitaniumWindow(c)
  standardPanel(c, rank)
  if (rank === 1) drawTitaniumArmor(c, legacyPainting)
  barcode(c, 22 + offset, 20 + offset, 37, 18, seed, BLACK)
  type(c, 'S' + (card.seriesNumber ?? seriesNumber(series)), 64 + offset, 35 + offset, 17, '#3e4b58', { mono: true, width: 30 })
  cut(c, 94 + offset, 19 + offset, 6.5, 20, '#1220317d', 5)
  type(c, card.number || '—', 104 + offset, 36 + offset, 19, BLACK, { mono: true, width: 69 })
  type(c, RANKS[rank], 585 - offset, 47 + offset, 40, BLACK, { align: 'center', weight: 900 })

  const { prefix, name } = cardTitleParts(card)
  cut(c, 29, 725, 74, 54, rank === 1 ? '#0e1721' : '#242a33', 11)
  if (badge) drawContain(c, badge, 26, 703, 80, 80)
  else type(c, classNames[card.classId] || '特殊', 66, 760, 23, WHITE, { align: 'center', width: 56 })
  if (prefix) {
    const scale = 1.2
    // Custom forms can be longer than the three-character system labels.
    font(c, 18 * scale, 850)
    const width = Math.min(272, Math.max(89 * scale, c.measureText(prefix).width + 24 * scale))
    cut(c, 113, STANDARD_PREFIX_Y - 13.5 * scale, width, 27 * scale, rank === 1 ? '#92d5ff' : '#ecf0f5', 8 * scale)
    type(c, prefix, 113 + width / 2, STANDARD_PREFIX_Y + 6.5 * scale, 18 * scale, BLACK, { align: 'center', width: width - 24 * scale, weight: 850 })
  }
  printCardName(c, name, rank, card.isFoil)
  for (const x of [395, 494]) cut(c, x, 718, 16.5, 57, '#bbcde355', 15)
  type(c, 'ATK', standardAtkX, 732, 19, accent, { mono: true, align: 'center' })
  type(c, 'HP', standardHpX, 732, 19, accent, { mono: true, align: 'center' })
  if (!separateStats) standardStats(c, card.atk, card.hp)
  cut(c, 32, 786, 76, 24, '#2a333f', 7)
  type(c, 'SKILL', 70, 804, 16, WHITE, { mono: true, align: 'center', width: 58 })
  type(c, card.skillName || '—', 119, 809, 27, accent, { width: 490, weight: 850 })
  rect(c, '#acc3de75', 32, STANDARD_SKILL_RULE_Y, 577, 1.5)
  rect(c, accent, 32, STANDARD_SKILL_RULE_Y, 66, 2)
  for (let i = 0; i < 5; i++) cut(c, 570 + i * 7, STANDARD_SKILL_RULE_Y - 4, 4.5, 9, '#b5c4d5be', 3)
  standardSkill(c, card.skillEffect)
  if (rank === 1) silverStamp(c, chrome(c, 0, HEIGHT, WIDTH, -HEIGHT))
  gradeCorners(c, card, rank)
}
function packPrint(c, { id: series, accent, name }, img) {
  laminate(c, 93 + series, accent)
  rect(c, chrome(c, -94, -70, 940, 990), 0, 0, WIDTH, HEIGHT)
  shape(c, [0, 47, 543, 47, 380, 739, 0, 837], BLACK)
  // The four die-cut artworks carry their edition numeral at the very top.
  // Anchor the printed plate below the tear seam so that the whole numeral survives.
  if (img) drawCover(c, img, 9, 89, 622, 720, 0)
  else mark(c, 94, 281, 1.68, chrome(c, 0, 0, 311, 182))
  shape(c, [0, 681, 179, 681, 211, 652, 640, 652, 640, 864, 0, 864], BLACK)
  cut(c, 24, 687, 132, 25, accent, 7)
  type(c, 'SERIES ' + seriesNumber(series), 39, 706, 18, BLACK, { mono: true })
  type(c, name, 26, 771, 59, WHITE, { width: 529, weight: 900 })
  type(c, '01 CARD', 33, 810, 21, SILVER, { mono: true })
  barcode(c, 425, 786, 179, 28, series * 79, SILVER)
  rect(c, PRINT_YELLOW, 0, 0, WIDTH, 91)
  // Separate the bright tear strip from the same spot ink on the poster wall.
  c.strokeStyle = '#391498'
  c.lineWidth = 5
  c.strokeRect(2.5, 2.5, WIDTH - 5, 86)
  rect(c, BLACK, 0, 86, WIDTH, 5)
  hazard(c, 14, 18, 83, 36, BLACK, 15)
  type(c, '撕开', 117, 53, 30, BLACK)
  type(c, 'TEAR   >>>', 602, 52, 24, BLACK, { mono: true, align: 'right' })
  for (let i = 0; i < packTearTeeth; i++) rect(c, BLACK, (i + 0.5) * WIDTH / packTearTeeth - 4.5, 72, 9, 4)
  rect(c, '#acb4bf', 0, 827, WIDTH, 69)
  for (let x = 2; x < WIDTH; x += 7) {
    rect(c, x % 2 ? '#7d8794' : '#d4dce5', x, 832, 2, 61)
  }
}
class ImageBank {
  constructor(loadImage, imageBudget = 160 * 1024 * 1024, resourceBudget) {
    this.images = new Map()
    this.displayImages = new Map()
    this.loadImage = loadImage
    this.pending = new Set()
    this.failed = new Set()
    this.imageBudget = imageBudget
    this.imageSizes = new Map()
    this.resourceBudget = resourceBudget || new ResourceBudget(imageBudget)
    this.analysis = new Map()
    this.live = true
    this.prefetched = new InspectionAssets(16 * 1024 * 1024, this.resourceBudget)
  }
  trackRequired(url, promise) {
    this.pending.add(promise)
    promise.then(image => {
      this.pending.delete(promise)
      if (!image) this.failed.add(url)
      else this.failed.delete(url)
    })
    return promise
  }
  get(url, optional = false) {
    if (!url) return Promise.resolve(null)
    const display = url.endsWith('&display=hd')
    const images = display ? this.displayImages : this.images
    if (images.has(url)) {
      const cached = images.get(url)
      this.resourceBudget.touch(cached)
      images.delete(url)
      images.set(url, cached)
      return optional ? cached : this.trackRequired(url, cached)
    }
    let promise
    if (this.loadImage) {
      promise = Promise.resolve().then(() => this.loadImage(url)).catch(() => null)
    } else {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.decoding = 'async'
      promise = new Promise(resolve => {
        let objectUrl
        const release = () => { if (objectUrl) URL.revokeObjectURL(objectUrl) }
        const failed = () => {
          release()
          if (images.get(url) === promise) images.delete(url)
          resolve(null)
        }
        img.onload = () => img.decode().then(() => { release(); resolve(img) }, failed)
        img.onerror = failed
        const prefetched = this.prefetched.take(url)
        if (prefetched) void prefetched.then(blob => {
          if (blob) objectUrl = URL.createObjectURL(blob)
          img.src = objectUrl || url
        }).catch(failed)
        else img.src = url
      })
    }
    images.set(url, promise)
    if (!optional) this.trackRequired(url, promise)
    promise.then(image => {
      if (image) this.failed.delete(url)
      if (this.live && image && images.get(url) === promise) {
        this.imageSizes.set(url, image.width * image.height * 4)
        this.resourceBudget.set(promise, image.width * image.height * 4, () => {
          if (images.get(url) === promise) images.delete(url)
          this.imageSizes.delete(url)
        }, 2)
        this.trim()
      }
    })
    if (images.size > (display ? 8 : 48)) {
      const oldest = images.keys().next().value
      this.resourceBudget.delete(images.get(oldest))
      this.imageSizes.delete(oldest)
      images.delete(oldest)
    }
    return promise
  }
  trim() {
    const entries = [...this.images, ...this.displayImages]
    const urls = new Set(entries.map(([url]) => url))
    for (const url of this.imageSizes.keys()) if (!urls.has(url)) this.imageSizes.delete(url)
    let bytes = [...this.imageSizes.values()].reduce((sum, size) => sum + size, 0)
    for (const [url, promise] of entries) {
      if (bytes <= this.imageBudget) break
      bytes -= this.imageSizes.get(url) || 0
      this.imageSizes.delete(url)
      this.resourceBudget.delete(promise)
      this.images.delete(url)
      this.displayImages.delete(url)
    }
  }
  findAnalysis(key) {
    const value = this.analysis.get(key)
    if (value) this.resourceBudget.touch(value)
    return value
  }
  rememberAnalysis(key, value) {
    if (!this.live) return
    const old = this.analysis.get(key)
    if (old) this.resourceBudget.delete(old)
    this.analysis.set(key, value)
    this.resourceBudget.set(value, canvasBytes(Object.values(value)), () => this.analysis.delete(key), 2)
    while (this.analysis.size > 48) {
      const key = this.analysis.keys().next().value
      this.resourceBudget.delete(this.analysis.get(key))
      this.analysis.delete(key)
    }
  }
  analyze(kind, target, source, separate, live) {
    // The host intentionally disallows workers. Keep the same pixel algorithms
    // and yield between passes, including normal inspection and catalog prints.
    return kind === 'ssr' ? registerSsrInkAsync(target, source, separate, live)
      : engraveUrSubjectAsync(target, source, live)
  }

  prefetch(urls) {
    this.prefetched.retain(urls.filter(url => !this.images.has(url) && !this.displayImages.has(url)))
  }
  async ready() {
    while (this.pending.size) await Promise.all([...this.pending])
    if (this.failed.size) throw new Error('卡面素材未能完整加载，请检查连接后重试。')
  }
  dispose() {
    this.live = false
    for (const entry of [...this.images.values(), ...this.displayImages.values(), ...this.analysis.values()])
      this.resourceBudget.delete(entry)
    this.analysis.clear()
    this.images.clear(); this.displayImages.clear(); this.failed.clear()
    this.imageSizes.clear(); this.prefetched.retain([])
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

function drawSRGrade(c, right) {
  const x = right - 84
  const metal = c.createLinearGradient(x,23,x + 69,78)
  for (const [pos, color] of [[0,'#e8f3fa'],[.37,'#a4b9c9'],[.56,'#879bab'],[.81,'#c1d9e6'],[1,'#b1f1ed']]) {
    metal.addColorStop(pos,color)
  }
  cut(c,x,27,88,46,metal,13)
  c.strokeStyle = '#bdf9f2'
  c.lineWidth = 1.5
  c.stroke()
  c.save()
  c.clip()
  c.strokeStyle = '#e8f3fa48'
  c.lineWidth = .8
  c.beginPath()
  for (let y = 25; y < 75; y += 2.6) {
    c.moveTo(x,y); c.lineTo(x + 88,y - 3)
  }
  c.stroke()
  rect(c,SR_CYAN,x,71,88,1.6)
  c.restore()
  type(c,'SR',right - 38,61,30,'#edf9ff',{align:'center',weight:900,mono:true})
  type(c,'SR',right - 38,60,30,'#121b22',{align:'center',weight:900,mono:true})
}

function drawSRCaption(c, left, right) {
  const metal = c.createLinearGradient(0,726,0,876)
  metal.addColorStop(0,'#313d4d8a')
  metal.addColorStop(1,'#171f2bb9')
  shape(c,[34,726,616,726,616,866,606,876,24,876,24,736],metal)
  c.lineWidth = 1
  c.strokeStyle = '#9fb2c43e'
  c.stroke()
  rect(c,'#a3b8c7a6',left + 4,727,right - left - 7,1)
  rect(c,SR_CYAN,left + 4,726,50,2)
  for (let x = right - 3; x > right - 33; x -= 6) rect(c,'#c0d7e799',x,729,1,4)
  for (const y of [803,840]) {
    cut(c,right - 152,y - 15,42,20,'#17202ad9',4)
    c.strokeStyle = '#89a1b25e'
    c.lineWidth = 1
    c.stroke()
  }
}

function drawFullArtNumber(c, card, rank, left) {
  cut(c, left - 5, 29, 154, 37, rank === 2 ? '#17202ad9' : '#0a0c10b8', 8)
  if (rank === 2) {
    c.lineWidth = 1.15
    c.strokeStyle = '#9fb2c4b8'
    c.stroke()
    c.strokeStyle = SR_CYAN
    c.beginPath()
    c.moveTo(left - 3,53); c.lineTo(left + 3,29); c.lineTo(left + 39,29)
    c.stroke()
  }
  barcode(c, left + 8, 41, 36, 12, seedFor(card.id || card.name), '#e9edf2')
  type(c, card.number || '—', left + 53, 55, 17, WHITE, { mono: true, width: 85 })
}

function createUrNumberPlate(card, size) {
  const { x, y, width, height } = urNumberBounds
  const plate = makeCanvas(Math.ceil(size * width / WIDTH), Math.ceil(size * height / WIDTH))
  const c = plate.getContext('2d')
  c.scale(plate.width / width, plate.height / height)
  c.translate(-x, -y)
  drawFullArtNumber(c, card, 4, 45)
  return plate
}

function fullArtHUD(c, card, rank) {
  const left = rank === 4 ? 45 : 32, right = WIDTH - left
  const ink = '#e5ff00'
  if (rank === 4) c.drawImage(urCaptionShadow(), 0, HEIGHT * 0.78, WIDTH, HEIGHT * 0.22)
  else {
    const scrim = c.createLinearGradient(0, HEIGHT * 0.78, 0, HEIGHT)
    scrim.addColorStop(0, 'rgba(10,12,15,0)')
    scrim.addColorStop(0.32, rank === 2 ? '#151d2852' : 'rgba(10,12,15,.48)')
    scrim.addColorStop(1, rank === 2 ? '#101823bf' : 'rgba(10,12,15,.88)')
    rect(c, scrim, 0, HEIGHT * 0.78, WIDTH, HEIGHT * 0.22)
    drawFullArtNumber(c, card, rank, left)
  }
  if (rank === 4) {
    drawUrGrade(c, right + 4)
  } else if (rank === 3) {
    // The metal badge is on the die plate; only its dark lettering is on the HUD.
    type(c, 'SSR', right - 38, 60, 30, '#23152b', { align: 'center', weight: 900, mono: true })
  } else {
    drawSRGrade(c,right)
  }
  if (!card.revealInk) breakDiamonds(c, card, rank)

  if (rank === 2) {
    drawSRCaption(c,left,right)
  } else if (rank === 3) {
    cut(c, left - 11, 724, right - left + 22, 140, '#bcd7d916', 12)
  }
  c.save()
  c.shadowColor = '#040509'
  c.shadowBlur = 5
  const { prefix, name } = cardTitleParts(card)
  type(c, [prefix, classNames[card.classId]].filter(Boolean).join('  /  '), left, 751, 16, ink, { width: 295 })
  printCardName(c, name, rank, card.isFoil)
  type(c, card.skillName || '', left, 831, 23, WHITE, { width: right - left - 176 })
  paragraph(c, card.skillEffect || '', left, 843, right - left - 174, 31, 16, '#ebeff4', 600)
  for (const [i, [label, value]] of [['ATK', card.atk], ['HP', card.hp]].entries()) {
    const y = 803 + i * 37
    type(c, label, right - 145, y, 15, ink, { mono: true })
    if (!card.isFoil && !card.revealInk) fullArtStat(c, value, right, y)
  }
  if (card.artStatus === 'pending') {
    type(c, '显影 ' + Math.round(100 * (card.artProgress || 0)) + '%', left, 93, 17, WHITE, { mono: true })
  }
  c.restore()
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
function FullArtCardTemplate(bank, card, size, kind, onChange, stored, { compactBattle = false, thumbnail = false } = {}) {
  const rank = rarity(card), series = Math.max(1, Number(card.seriesId) || 1)
  const canvas = (width = size) => makeCanvas(width, Math.ceil(width * HEIGHT / WIDTH))
  const layeredOutput = kind === 'layers', inspect = kind === 'inspect-front'
  const flatReveal = kind === 'flat-reveal-front', flat = kind === 'flat-front' || flatReveal
  const fallbackScene = card.seriesArt || './assets/series-' + ((series - 1) % 4 + 1) + '.webp'
  const original = card.artUrl || ''
  const legacyScene = !card.artLayout && (card.artStatus === 'ready' || original.includes('/game-media/'))
  const composed = card.artLayout === 'scene' || legacyScene || (rank === 3 && card.previewUrl && card.artLayout !== 'layered')
  // Generated SSRs and older complete UR paintings already contain the resident.
  const separate = rank === 2 || !composed
  const resident = original === fallbackScene ? '' : original
  const figureUrl = separate ? card.sceneSubjectUrl || card.cutoutUrl || (!card.artLayout || rank === 2 ? resident : '') : ''
  const sceneUrl = rank === 2 ? '' : (!card.compactArtwork && card.previewUrl) || (card.artLayout || composed ? original : fallbackScene)
  let accent = rank === 2 ? '#657785' : card.seriesAccent || SERIES_COLOR[(series - 1) % 4]
  // The vector HUD benefits from the full inspection size. Raster art gets its own
  // budget and a complete painting needs only a transparent texel for its subject.
  const artWidth = Math.min(size, 2048)
  // Budget additional texels for the wider UR bleed at the same on-card detail.
  const subjectWidth = rank === 4
    ? Math.min(Math.max(2048, size), Math.ceil(artWidth * (1 + 2 * UR_SUBJECT_BLEED) / (1 + 2 * UR_PORTRAIT_MARGIN)))
    : artWidth
  const layers = stored ? { ...stored.images, featureCenter: stored.meta.featureCenter } : (!flat && (layeredOutput || inspect || rank >= 3)) ? {
    hud: canvas(),
    subject: figureUrl ? canvas(subjectWidth) : makeCanvas(1, 1),
    subjectFoil: rank === 4 ? (figureUrl && !compactBattle ? canvas(Math.min(640, artWidth)) : makeCanvas(1, 1)) : null,
    ssrGuide: rank === 3 ? createSsrGuide() : null,
    scene: rank > 2 || inspect ? canvas(artWidth) : null,
    accentColor: accent,
  } : null
  const sheet = stored || layeredOutput ? layers.hud : canvas()
  const numberPlate = rank === 4 ? createUrNumberPlate(card, size) : null
  if (layers && numberPlate) layers.numberPlate = numberPlate
  if (layers && !stored) fullArtHUD(printContext(layers.hud), card, rank)
  let live = true, sceneArt = null, figure = null
  let embossing = null
  let faceCenter = { x:.50, y:.25 }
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
    drawSubject(c, figure, margin, 30, WIDTH - 2 * margin, HEIGHT * 1.02, rank === 2 ? SR_SUBJECT_TOP : undefined)
  }
  function drawPaper(c, tilt = 0, lift = 0, time = 0, sweep = 1, frame) {
    const rise = rank === 4 && figure?.transparent ? (frame?.portraitLift || 0) * UR_CAST_RISE : 0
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
      if (card.isFoil && sweep > 0) {
        c.save()
        clipKiraSweep(c, WIDTH, HEIGHT, sweep)
        reflectSRDisc(c, WIDTH, HEIGHT, accent, seed, tilt, lift, true)
        c.restore()
      }
      drawSRFrame(c, WIDTH, HEIGHT, tilt, lift, time, card.isFoil, sweep)
    } else if (rank === 4) {
      const activeFoil = card.isFoil ? sweep : 0
      if (!flat) drawUrSceneReflection(c, tilt, lift, time, figure?.transparent, layers.featureCenter)
      drawUrBezel(c, tilt, lift, time, activeFoil > 0)
      const { x, y, width, height } = urNumberBounds
      c.drawImage(numberPlate, x, y, width, height)
    } else {
      const activeFoil = Boolean(card.isFoil && sweep > 0)
      if (!flat) drawSsrAtmosphere(c,time,tilt,lift,faceCenter,activeFoil)
      drawSsrFrame(c,tilt,lift,time,activeFoil)
    }
    if (rise) {
      // Only the top of the character plate may cross the trim.
      c.restore()
      c.save()
      c.beginPath()
      c.rect(0, -HEIGHT * rise, WIDTH, HEIGHT * (1 + rise))
      c.clip()
    }
    c.save()
    if (rank === 2 && figure?.transparent) {
      const scale = c.getTransform().a
      c.shadowColor = '#080e19a6'
      c.shadowOffsetX = -(6 + 5 * tilt) * scale
      c.shadowOffsetY = -(4 - 5 * lift) * scale
      c.shadowBlur = 11 * scale
    }
    if (figure) {
      if (flat) portrait(c)
      else if (rank === 4) {
        c.translate(WIDTH * (UR_SUBJECT_TRAVEL * tilt - UR_SUBJECT_BLEED), HEIGHT * (UR_SUBJECT_TRAVEL * lift - UR_SUBJECT_BLEED - rise))
        c.scale(1 + 2 * UR_SUBJECT_BLEED, 1 + 2 * UR_SUBJECT_BLEED)
        c.save()
        c.shadowColor='rgba(41,43,66,.24)'
        c.shadowBlur=layers.subject.width*.009
        c.shadowOffsetX=(.007-tilt*.024)*c.canvas.width
        c.shadowOffsetY=(.009-lift*.024)*c.canvas.height + rise * HEIGHT * c.getTransform().d * .24
        c.drawImage(layers.subject, 0, 0, WIDTH, HEIGHT)
        c.restore()
        if (embossing) drawUrEmbossing(c, embossing, tilt, lift, time, Boolean(card.isFoil && sweep > 0))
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
    if (!flatReveal && card.isFoil) drawKiraPaper(c,card,rank,sweep,time)
    if (!flatReveal && (card.isFoil || card.revealInk)) drawRevealHud(c,card,rank,sweep,frame)
    reflectCardName(c,card,rank,time,sweep)
    if (rank === 3 && !flat) drawSsrIridescence(c,tilt,lift,time,card.isFoil ? sweep : 0)
    c.restore()
  }
  function paint(drawFace = true) {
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
        c.restore()
      }

    }
    if (drawFace && !layeredOutput) drawPaper(printContext(sheet))
  }
  if (stored) {
    figure = stored.meta.hasFigure ? { transparent: stored.meta.transparent } : null
    faceCenter = stored.meta.faceCenter
    if (layers.mask) {
      const reflection = makeCanvas(layers.mask.width, layers.mask.height)
      embossing = { ...layers, face: layers.featureCenter, reflection, ctx: reflection.getContext('2d') }
    }
    return { canvas: sheet, drawPaper,
      get bytes() { return canvasBytes([sheet, ...Object.values(layers), ...Object.values(embossing || {})]) },
      dispose() {},
    }
  }
  const assets = []
  paint()
  if (figureUrl) assets.push(printImage(bank, card, figureUrl).then(async image => {
    if (!live) return
    let subject = subjectArt(image, figureUrl === card.fallbackPortrait)
    if (!subject && rank === 2 && resident && resident !== figureUrl) {
      subject = subjectArt(await printImage(bank, card, resident), resident === card.fallbackPortrait)
    }
    // Some nominally layered paintings have an opaque first export. Prefer the actual cutout.
    if (rank >= 3 && !subject?.transparent && card.cutoutUrl && card.cutoutUrl !== figureUrl) {
      const standing = subjectArt(await printImage(bank, card, card.cutoutUrl), card.cutoutUrl === card.fallbackPortrait)
      if (standing?.transparent) subject = standing
    }
    if (!live || !subject) return
    figure = subject
    accent = (rank === 2 ? figure.discAccent : figure.accent) || accent
    if (!thumbnail) paint()
    onChange()
    return Boolean(image)
  }))
  if (rank > 2) assets.push(printImage(bank, card, sceneUrl || fallbackScene).then(async image => {
    const preferred = Boolean(image)
    if (!image && live && card.previewUrl && original) image = await printImage(bank, card, original)
    if (!image && live && sceneUrl !== fallbackScene) image = await printImage(bank, card, fallbackScene)
    if (!live || !image) return
    sceneArt = image
    if (!thumbnail) paint()
    onChange()
    return preferred
  }))
  const paperFace = flatReveal ? flatRevealFace(sheet, card, rank)
    : !flat && (inspect || (rank >= 3 && !layeredOutput)) ? drawPaper
    : kind === 'front' && card.isFoil ? flatFoilFace(sheet,card,rank) : null
  const registration = Promise.all(assets).then(async loaded => {
    if (!live) return loaded
    // Thumbnail consumers only copy the placeholder and the finished frame.
    // Paint the two loaded plates together and defer foil until registration.
    const needsRegistration = layers && rank >= 3 && (figure || sceneArt)
    if (thumbnail) paint(!needsRegistration)
    if (!needsRegistration) return loaded
    if (compactBattle) {
      // The mobile battle shader samples the printed silhouette directly.
      figure = figure ? { transparent: figure.transparent } : null
      sceneArt = null
      return loaded
    }
    const key = JSON.stringify([rank, size, subjectWidth, sceneUrl, figureUrl, card.cutoutUrl,
      card.fallbackPortrait, Boolean(figure?.transparent)])
    const cached = bank.findAnalysis(key)
    const copy = source => {
      const result = makeCanvas(source.width, source.height)
      result.getContext('2d').drawImage(source, 0, 0)
      return result
    }
    if (rank === 3) {
      if (cached) {
        layers.ssrGuide.getContext('2d').drawImage(cached.guide, 0, 0)
        faceCenter = cached.face
      } else {
        faceCenter = await bank.analyze('ssr', layers.ssrGuide,
          figure?.transparent ? layers.subject : layers.scene, !!figure?.transparent, () => live)
        if (live && faceCenter) bank.rememberAnalysis(key, { guide: copy(layers.ssrGuide), face: faceCenter })
      }
    } else if (figure?.transparent) {
      let face = cached?.face
      if (cached) layers.subjectFoil.getContext('2d').drawImage(cached.mask, 0, 0)
      else {
        face = await bank.analyze('ur', layers.subjectFoil, layers.subject, false, () => live)
        if (live && face) bank.rememberAnalysis(key, { mask: copy(layers.subjectFoil), face })
      }
      if (live && face) {
        embossing = createUrEmbossing(layers.subject, layers.subjectFoil, !layeredOutput, face)
        layers.featureCenter = face
      }
    } else {
      layers.featureCenter = cached?.face || registerUrFeatures(layers.scene)
      if (!cached) bank.rememberAnalysis(key, { face: layers.featureCenter })
    }
    if (live) {
      if (!layeredOutput) drawPaper(printContext(sheet))
      onChange()
      // All painting sources have settled. Dynamic high-rarity fronts sample
      // their retained layers, so idle thumbnails need not pin decoded originals.
      figure = figure ? { transparent: figure.transparent } : null
      sceneArt = null
    }
    return loaded
  })
  const ready = () => registration

  async function snapshot() {
    if (!(await ready()).every(Boolean) || !live) return null
    if (flat || rank < 3) return { images: { face: sheet } }
    const images = { scene: layers.scene, hud: layers.hud }
    if (figure) images.subject = layers.subject
    if (embossing) Object.assign(images, { mask: embossing.mask, silhouette: embossing.silhouette, starMask: embossing.starMask })
    return { images, meta: { hasFigure: !!figure, transparent: !!figure?.transparent, faceCenter, featureCenter: layers.featureCenter } }
  }
  return { canvas: sheet, layers, drawPaper:paperFace, ready, snapshot,
    get bytes() { return canvasBytes([sheet, ...Object.values(layers || {}), ...Object.values(embossing || {})]) },
    dispose() { live = false; figure = sceneArt = null },
  }
}

function flatRevealFace(sheet, card, rank) {
  return (c, tilt, lift, time, sweep = 1, frame) => {
    c.drawImage(sheet, 0, 0, WIDTH, HEIGHT)
    if (card.isFoil && sweep > 0 && sweep < 1) drawKiraSlash(c, WIDTH, HEIGHT, sweep)
    drawRevealHud(c, card, rank, sweep, frame)
  }
}

export function createPrints({ loadImage, imageBudget, resourceBudget } = {}) {
  const bank = new ImageBank(loadImage, imageBudget, resourceBudget)
  let fibres
  const backMasks = new Map()
  const backPlates = new Map()
  return {
    anisotropy: 1,
    ready: () => bank.ready(),
    get loading() { return bank.pending.size > 0 },
    prefetchArtwork(cards) {
      bank.prefetch([...new Set(cards.flatMap(card => [
        card.previewUrl, card.artUrl, card.sceneSubjectUrl, card.cutoutUrl,
      ]).filter(Boolean))])
    },
    inspectionBytes(card, size) {
      // Conservative working estimate for a speculative sheet, including spare
      // paint surfaces/registration scratch. This is not total browser/GPU memory.
      const pixels = width => width * Math.ceil(width * HEIGHT / WIDTH) * 4
      const rank = rarity(card), artWidth = Math.min(size, 2048)
      const subjectWidth = rank === 4
        ? Math.min(Math.max(2048, size), Math.ceil(artWidth * (1 + 2 * UR_SUBJECT_BLEED) / (1 + 2 * UR_PORTRAIT_MARGIN)))
        : artWidth
      return pixels(size) * 2 + (rank >= 2 ? pixels(subjectWidth) + pixels(artWidth) : pixels(Math.min(size, 1024))) + 12 * 1024 * 1024
    },
    detailWidth: 1024,
    tableWidth: 512,
    backMask(rank) {
      if (!backMasks.has(rank)) backMasks.set(rank, makeBackMask(rank))
      return backMasks.get(rank)
    },
    sheet(...args) {
      const sheet = this.makeSheet(...args)
      if (sheet.ready && !args[5]?.speculative) {
        const work = Promise.resolve(sheet.ready())
        bank.pending.add(work)
        work.then(() => bank.pending.delete(work), () => bank.pending.delete(work))
      }
      return sheet
    },
    makeSheet(kind, data = {}, width = 1024, onChange = () => {}, stored, options) {
      // Speculative failures belong to that prepared sheet, not the active
      // scene's readiness gate. A later explicit request can retry normally.
      const sourceBank = options?.speculative ? { get: url => bank.get(url, true),
        findAnalysis: key => bank.findAnalysis(key), rememberAnalysis: (key, value) => bank.rememberAnalysis(key, value),
        analyze: (...args) => bank.analyze(...args) } : bank
      const isFront = ['front', 'flat-front', 'flat-reveal-front', 'layers', 'inspect-front', 'webgl-front'].includes(kind)
      const size = Math.max(128, Math.round(width))
      if (stored?.images.face) {
        const face = stored.images.face
        const sheet = makeCanvas(face.width, face.height)
        sheet.getContext('2d').drawImage(face, 0, 0)
        return { canvas: sheet, drawPaper: flatFoilFace(sheet, data, rarity(data)),
          get bytes() { return canvasBytes([sheet]) }, dispose() {} }
      }
      if (isFront && !data.mystery && rarity(data) >= 2) {
        return FullArtCardTemplate(sourceBank, data, size, kind, onChange, stored, options)
      }
      const rank = rarity(data)
      const foil = !!(isFront && !data.mystery && data.isFoil)
      const inspect = kind === 'inspect-front'
      const flatReveal = kind === 'flat-reveal-front'
      const archiveFoil = rank === 0 && foil && kind !== 'flat-front' && !flatReveal
      const glSpot = kind === 'webgl-front' && (rank === 1 || archiveFoil) && !data.mystery
      const separateFoil = foil && (inspect || kind === 'webgl-front' || flatReveal)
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
      if (data.compactArtwork === 'display') c.imageSmoothingQuality = 'high'
      const spotWidth = Math.min(size, 1024)
      const makeSpot = () => makeCanvas(spotWidth, Math.round(spotWidth * HEIGHT / WIDTH))
      let spot = glSpot || archiveFoil ? makeSpot() : null, reflection = null, reflectionShift = null
      let live = true, art = null, subject = null, emblem = null
      const series = Math.max(1, Number(data.seriesId) || 1)
      const pack = kind === 'pack' ? data.packSeries || seriesInfo(series) : null
      function foilOverprint(ctx, time, sweep, frame, tilt=0, lift=0) {
        if (archiveFoil && sweep > 0) {
          const shift=Math.round((tilt*.93-lift*.46)*640)
          if (reflectionShift !== shift) {
            reflection ??= makeSpot()
            const coat=reflection.getContext('2d')
            coat.setTransform(reflection.width/WIDTH,0,0,reflection.height/HEIGHT,0,0)
            coat.clearRect(0,0,WIDTH,HEIGHT)
            drawArchiveFoil(coat,tilt,lift)
            coat.globalCompositeOperation='destination-in'
            coat.drawImage(spot,0,0,WIDTH,HEIGHT)
            coat.globalCompositeOperation='source-over'
            reflectionShift=shift
          }
          ctx.save()
          clipKiraSweep(ctx,WIDTH,HEIGHT,sweep)
          ctx.drawImage(reflection,0,0,WIDTH,HEIGHT)
          ctx.restore()
        }
        if (foil) drawKiraPaper(ctx, data, rank, sweep, time, subject, tilt, lift)
        drawRevealHud(ctx,data,rank,sweep,frame)
      }
      const paint = () => {
        if (!live) return
        c.setTransform(sheet.width / WIDTH, 0, 0, sheet.height / HEIGHT, 0, 0)
        if (pack) packPrint(c, pack, art)
        else {
          if (rank === 0) fibres ??= paperFibres(c)
          StandardCardTemplate(c, data, subject, emblem, foil, fibres)
          if (spot) {
            if (archiveFoil) paintArchiveFoilArea(spot, subject, data.artStatus === 'pending')
            else paintSpotPlate(spot, subject, data.artStatus === 'pending', inspect)
            reflectionShift = null
          }
          if (foil && !separateFoil) foilOverprint(c, 0, 1)
        }
      }
      paint()
      const assets = []
      if (kind === 'pack' || kind === 'front') {
        const seriesPlate = './assets/series-' + series + '.webp'
        const resident = data.artUrl !== seriesPlate ? data.artUrl : ''
        const target = pack ? pack.coverUrl : data.cutoutUrl || resident
        const update = () => { if (live) { paint(); onChange() } }
        assets.push(printImage(sourceBank, data, target).then(async image => {
          const preferred = !target || Boolean(image)
          const source = !image && live && kind === 'front' && resident ? resident : target
          if (source !== target) image = await printImage(sourceBank, data, source)
          if (live && image) {
            if (kind === 'pack') art = image
            else subject = subjectArt(image, source === data.fallbackPortrait)
            update()
          }
          return preferred
        }))
        if (kind === 'front' && classNames[data.classId]) {
          assets.push(sourceBank.get('./assets/street/' + data.classId + '.png').then(image => {
            if (live && image) { emblem = image; update() }
            return Boolean(image)
          }))
        }
      }
      const drawPaper = flatReveal ? flatRevealFace(sheet, data, rank) : inspect && (rank === 1 || foil || data.revealInk) ? (ctx, tilt, lift, time, sweep = 1, frame) => {
        ctx.drawImage(sheet, 0, 0, WIDTH, HEIGHT)
        if (rank === 1) {
          if (!spot) {
            spot = makeSpot()
            reflection = makeSpot()
            paintSpotPlate(spot, subject, data.artStatus === 'pending', true)
          }
          const shift = Math.round(-tilt * 474 + lift * 245)
          if (shift !== reflectionShift) {
            reflectStandardFront(spot, reflection, shift, Boolean(subject && !subject.transparent))
            reflectionShift = shift
          }
          ctx.drawImage(reflection, 0, 0, WIDTH, HEIGHT)
        }
        if (foil || data.revealInk) foilOverprint(ctx, time, sweep, frame, tilt, lift)
        reflectCardName(ctx,data,rank,time,sweep)
      } : foil && !separateFoil ? flatFoilFace(sheet,data,rank) : null
      const ready = () => Promise.all(assets)
      async function snapshot() {
        return (await ready()).every(Boolean) && live ? { images: { face: sheet } } : null
      }
      return { canvas: sheet, spotPlate: glSpot ? spot : null, drawPaper, ready, snapshot, dispose() { live = false; spot = reflection = null } }
    },
    dispose() { backPlates.clear(); backMasks.clear(); bank.dispose(); fibres = null },
  }
}
