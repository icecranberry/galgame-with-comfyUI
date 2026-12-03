import * as T from 'three'
import { EDGE_STEP, seats } from './atelier.js'
import { titleText } from './boardView.js'
import { tileLayoutPlans } from './tileLabelLayout.js'
import { printEmblem } from './tileEmblems.js'

const districts = [
  { die: 'blossom', main: '#d45f82', rim: '#a44b69', pearl: '#ffc6cd' },
  { die: 'lighthouse', main: '#268fae', rim: '#326e8c', pearl: '#a7e4ed' },
  { die: 'confection', main: '#db9930', rim: '#9f671f', pearl: '#ffe9a0' },
  { die: 'pavilion', main: '#976dc3', rim: '#69508f', pearl: '#dfc4f6' },
]

const events = {
  start:    { main: '#de775b', light: '#ffe2a0', ink: '#8a412f', action: '经过 +¥1,500' },
  shop:     { main: '#c75180', light: '#ffd1dc', ink: '#853755', action: '黑市买卡' },
  news:     { main: '#dd7945', light: '#ffe2ab', ink: '#8d4628', action: '全桌头条' },
  bonus:    { main: '#dc9b38', light: '#ffe9a0', ink: '#895b20', action: '领 ¥1,800' },
  jail:     { main: '#4b95aa', light: '#c9eef2', ink: '#315e71', action: '候场 2 轮' },
  tax:      { main: '#438d83', light: '#c0eada', ink: '#2d5e54', action: '按衣征税' },
  heal:     { main: '#cb6186', light: '#ffd5dd', ink: '#913953', action: '回防 / 拍照' },
  dare:     { main: '#ce5965', light: '#ffcec3', ink: '#873746', action: '点名挑战' },
  wheel:    { main: '#ea9764', light: '#ffe29f', ink: '#964f39', action: '幸运转盘' },
  fate:     { main: '#c65e83', light: '#ffd6e0', ink: '#8d3f5d', action: '绯闻奇遇' },
  robin:    { main: '#c99839', light: '#ffe7a9', ink: '#805b2b', action: '分红 18%' },
  snapshot: { main: '#419dae', light: '#c4eef1', ink: '#2b6471', action: '街拍 ¥1,200' },
  warp:     { main: '#4a9991', light: '#bcf2da', ink: '#2d645c', action: '任意传送' },
  ticket:   { main: '#ce6365', light: '#ffdbcb', ink: '#8e3a44', action: '罚单 ¥1,800' },
  auction:  { main: '#926ab2', light: '#ebd5f6', ink: '#664578', action: '暗标竞拍' },
  chaos:    { main: '#8173bb', light: '#dfd9fa', ink: '#5b4a84', action: '换位 / 摸牌' },
}

const fontFace = '"Microsoft YaHei UI","PingFang SC",system-ui,sans-serif'
const foil = '#ffe19a'
const ivory = '#fff9dd'
const currency = new Intl.NumberFormat('zh-CN')

function pill(c, x, y, w, h, radius, fill, stroke = null, pen = 2) {
  c.beginPath()
  c.roundRect(x, y, w, h, Math.min(radius, w / 2, h / 2))
  c.fillStyle = fill
  c.fill()
  if (stroke) {
    c.lineWidth = pen
    c.strokeStyle = stroke
    c.stroke()
  }
}

function line(c, x1, y1, x2, y2, color, width) {
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.lineWidth = width
  c.strokeStyle = color
  c.stroke()
}

function gradient(c, x1, y1, x2, y2, stops) {
  const paint = c.createLinearGradient(x1, y1, x2, y2)
  for (const [stop, color] of stops) paint.addColorStop(stop, color)
  return paint
}

function textFit(c, value, x, y, size, maxWidth, ink) {
  c.font = `900 ${size}px ${fontFace}`
  const width = c.measureText(value).width
  // Keep the glyphs round even on a narrow occupied tile; use at most a
  // small horizontal squeeze at the minimum readable size.
  if (width > maxWidth) c.font = `900 ${size * Math.max(0.74, maxWidth / width)}px ${fontFace}`
  c.fillStyle = ink
  c.fillText(value, x, y, maxWidth)
}

function gradeStar(c, x, y, r) {
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const angle = Math.PI * (i / 5 - 0.5)
    const radius = i % 2 ? r * 0.49 : r
    const dx = x + Math.cos(angle) * radius
    const dy = y + Math.sin(angle) * radius
    if (i) c.lineTo(dx, dy)
    else c.moveTo(dx, dy)
  }
  c.closePath()
  c.fillStyle = gradient(c, x, y - r, x, y + r, [[0, '#fffaad'], [0.48, '#ffe189'], [1, '#eaa149']])
  c.fill()
  c.lineWidth = Math.max(2, r * 0.11)
  c.strokeStyle = '#855d36'
  c.stroke()
}

function propertyMark(c, tile, people, w, y, h) {
  const district = districts[tile.group] || districts[0]
  const x = w * 0.055
  const width = w - 2 * x
  const cy = y + h / 2
  // An enamel stripe set into the tile with a broad, directional glaze.
  const enamel = gradient(c, x, y, x + width * 0.27, y + h * 1.24, [
    [0, district.pearl], [0.34, district.main], [0.8, district.main], [1, district.rim],
  ])
  pill(c, x, y + h * 0.035, width, h, h * 0.36, district.rim)
  pill(c, x, y, width, h * 0.94, h * 0.36, enamel)
  line(c, x + h * 0.38, y + h * 0.10, x + width - h * 0.38, y + h * 0.10, '#fff8db99', h * 0.034)
  const paint = { accent: district.main, ink: district.rim, light: ivory, foil }
  const unowned = tile.owner == null
  const motifX = unowned ? w / 2 : x + h * 0.61
  printEmblem(c, district.die, motifX, cy, h * 0.92, paint)
  if (unowned) {
    for (const direction of [-1, 1]) {
      line(c, motifX + direction * h * 0.78, cy, motifX + direction * width * 0.38, cy, '#fff8d9ba', h * 0.038)
    }
    return
  }

  for (let i = 0; i < tile.level; i++) {
    gradeStar(c, w * 0.5 + (i - (tile.level - 1) / 2) * h * 0.68, cy, h * 0.32)
  }
  const tabSize = h * 0.73
  const tagX = x + width - h * 0.19 - tabSize
  const tagY = cy - tabSize / 2
  const seatInk = ['#286886', '#a43e60', '#684793', '#226755'][tile.owner] || district.rim
  pill(c, tagX, tagY, tabSize, tabSize, tabSize * 0.34, tile.owner === 0 ? '#ffe291' : ivory, seats[tile.owner], 4)
  const initial = tile.owner === 0 ? '我' : [...(people[tile.owner]?.name || '')][0] || String(tile.owner + 1)
  textFit(c, initial, tagX + tabSize / 2, cy + 1, tabSize * 0.72, tabSize * 0.82, seatInk)
}

function eventMark(c, type, sp, w, cy, h, corner) {
  const length = w * (corner ? 0.60 : 0.46)
  const depth = h * (corner ? 0.63 : 0.51)
  // A pointed escutcheon with pierced brass ends. Only the junctions of the
  // route get full-colour side wings; ordinary events stay light.
  c.save()
  c.translate(w / 2, cy)
  c.beginPath()
  c.moveTo(-length / 2, 0)
  c.lineTo(-length / 2 + depth * 0.43, -depth / 2)
  c.lineTo(length / 2 - depth * 0.43, -depth / 2)
  c.lineTo(length / 2, 0)
  c.lineTo(length / 2 - depth * 0.43, depth / 2)
  c.lineTo(-length / 2 + depth * 0.43, depth / 2)
  c.closePath()
  c.fillStyle = corner ? sp.main : sp.light
  c.fill()
  c.strokeStyle = corner ? sp.ink : '#d7bc96'
  c.lineWidth = corner ? 4 : 2
  c.stroke()
  for (const direction of [-1, 1]) {
    const end = direction * (length / 2 - depth * 0.35)
    line(c, direction * h * 0.56, 0, end, 0, corner ? ivory : sp.main, corner ? 4 : 3)
  }
  const diameter = h * 0.96
  const seal = gradient(c, 0, -diameter / 2, 0, diameter / 2, [[0, ivory], [0.72, '#fff3d8'], [1, foil]])
  pill(c, -diameter/2, -diameter/2, diameter, diameter, diameter / 2, seal, corner ? '#c29152' : sp.main, 3)
  printEmblem(c, type, 0, 0, h * 0.91, { accent: sp.main, light: sp.light, ink: sp.ink, foil })
  c.restore()
}

export function paintTileFace(tile, tall, people, layout, resolution = 1) {
  const w = tall ? 554 : 768
  const h = tall ? 768 : 554
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(w * resolution)
  canvas.height = Math.round(h * resolution)
  const c = canvas.getContext('2d')
  c.scale(canvas.width / w, canvas.height / h)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.lineJoin = 'round'
  c.lineCap = 'round'

  const estate = tile.type === 'property'
  const corner = tile.id % EDGE_STEP === 0
  const mine = estate && tile.owner === 0
  const sp = events[tile.type] || events.fate
  const papery = mine ? '#d9f2e4' : '#ffefd3'
  const rimColor = mine ? '#358e82' : corner ? '#b78c51' : '#cdb690'
  const edge = gradient(c, 0, 0, w * 0.3, h, [[0, '#fffbe9'], [0.72, '#fae8c7'], [1, '#c6a57d']])
  pill(c, 0, 0, w, h, 50, edge)
  const porcelain = gradient(c, 0, 0, w * 0.15, h, [[0, '#fffdf0'], [0.48, '#fff9e9'], [1, papery]])
  pill(c, 12, 10, w - 24, h - 25, 40, porcelain, rimColor, mine ? 6 : 4)
  // A fine glaze meniscus at the bottom picks up the direction of the sun.
  line(c, 55, h - 13, w - 55, h - 13, '#fff9df', 4)

  const plan = layout || tileLayoutPlans(tile, tall)[0]
  const [tx, ty, tw, px, py, pw, ph] = plan
  // Moving the words for a pawn or roof can lift them into the top third.
  // Compress the header as well, to keep the print from colliding with itself.
  const cap = Math.min(ty - 0.124, py - 0.021, 0.36)
  const headerY = h * 0.055
  const headerH = h * Math.min(tall ? 0.226 : 0.27, cap - 0.055)
  if (estate) propertyMark(c, tile, people, w, headerY, headerH)
  else eventMark(c, tile.type, sp, w, headerY + headerH / 2, headerH, corner)

  if (tile.trap) {
    const size = Math.min(0.12 * w, 0.115 * h)
    const trapX = estate ? w * 0.20 : w * 0.86
    const trapY = headerY + headerH * 0.74
    pill(c, trapX - size / 2, trapY - size / 2, size, size, size * 0.32, '#6e528a', '#fff3d0', 3)
    printEmblem(c, 'incense', trapX, trapY, size * 0.82, { accent: '#7f5983', light: ivory, ink: '#564160', foil })
  }

  const title = titleText(tile.name)
  const sideBySide = Math.abs(tx - px) > 0.25
  const titleSize = Math.min(w, h) * (sideBySide ? 0.17 : tall ? 0.183 : 0.193)
  textFit(c, title, w * tx, h * ty, titleSize, w * tw, '#273943')

  const plateH = h * ph
  const plateW = w * pw
  const plateX = w * px - plateW / 2
  const plateY = h * py
  const signed = estate && tile.owner != null
  const pricePaper = mine ? '#d6f1dc' : estate ? '#fff0ca' : sp.light
  pill(c, plateX, plateY, plateW, plateH, plateH * 0.35, pricePaper, mine ? '#72aa8d' : '#d3ba92', 3)
  const label = estate
    ? (signed ? (mine ? '收租' : '租金') : '待售') + ' ¥' + currency.format(signed ? tile.rent : tile.price)
    : sp.action
  textFit(c, label, w * px, plateY + plateH * 0.515, plateH * 0.685, plateW * 0.92, mine ? '#195e53' : estate ? '#614733' : sp.ink)
  return canvas
}

export function tilePrintKey(tile, tall, players, layoutId) {
  const initial = tile.owner == null ? '' : [...(players[tile.owner]?.name || '')][0]
  return [tile.name, tile.type, tile.group, tile.price, tile.owner, tile.level, tile.rent, initial, !!tile.trap, tall, layoutId].join('|')
}

export function paintTileTexture(tile, tall, maxAnisotropy = 4, players = [], layout = null) {
  const texture = new T.CanvasTexture(paintTileFace(tile, tall, players, layout))
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = Math.min(8, maxAnisotropy)
  return texture
}
