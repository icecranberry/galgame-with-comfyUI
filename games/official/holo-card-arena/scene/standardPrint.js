// All coordinates are on the 640 × 896 print master, including the spot plates.
import { drawStandardSubject } from './subjectArt.js'

export const TITANIUM_ACCENT = '#8ed2ff'

const R_BRIDGE = 'M12 597H167L210 568H535L565 543H628'
const R_WINDOW_TOP = 18
const R_WINDOW_PATH = new Path2D(`M314.2 ${R_WINDOW_TOP}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`)
const R_MATTE_PATH = new Path2D('M0 0H640V896H0Z')
R_MATTE_PATH.addPath(R_WINDOW_PATH)
const R_OUTER_FRAME_PATH = new Path2D('M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z')
const R_BEVEL_LIP_PATH = new Path2D('M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z')
const R_BEVEL_RIM_PATH = 'M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852'
const R_PANEL_PATH = new Path2D(R_BRIDGE + 'V884H12Z')
const R_BRIDGE_PATH = new Path2D('M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z')
const R_TOP_PLATE_PATH = new Path2D('M14 14H316L290 72H14Z')
const R_BADGE_HOUSING_PATH = new Path2D('M488 12H628V112H456Z')
const R_BADGE_PLATE_PATH = new Path2D('M506 17H621L605 70H490Z')
const R_STAT_RAIL_PATH = new Path2D('M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z')
const R_STAT_SOCKET_PATH = new Path2D('M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z')
const R_PAINTING_PATH = new Path2D('M60 88H580L590 98V546L580 556H60L50 546V98Z')
const R_PAINTING_CLIPS = new Path2D('M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z')
const R_RIVETS = [[18, 23], [627, 13], [18, 875], [622, 875]]

const titanium = [[0, '#596679'], [.29, '#8e9eaf'], [.49, '#c8d4e0'], [.56, '#9aa8ba'], [.74, '#728194'], [1, '#536073']]
const polishedPlate = [[0, '#596679'], [.25, '#b6c5d4'], [.45, '#edf4fb'], [.51, '#c2cfdd'], [.76, '#8e9eaf'], [1, '#c8d4e0']]
const serialPlate = [[0, '#a8b6c8'], [.28, '#dde5ef'], [.56, '#bac6d6'], [.73, '#d5e0ec'], [1, '#95a5b9']]

const classMarks = {
  saber: 'M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91',
  caster: 'M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78',
  shielder: 'M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81',
  ranger: 'M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32',
  ex: 'M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z',
}

function stroke(ctx, path, ink, width) {
  ctx.strokeStyle = ink
  ctx.lineWidth = width
  ctx.stroke(new Path2D(path))
}

function linear(c, x0, y0, x1, y1, stops) {
  const ink = c.createLinearGradient(x0, y0, x1, y1)
  for (const [at, color] of stops) ink.addColorStop(at, color)
  return ink
}

function fill(c, path, ink, rule = 'nonzero') {
  c.fillStyle = ink
  c.fill(path, rule)
}

const brushPaths = new Map()

function brush(c, light, dark, pitch = 2.4) {
  if (!brushPaths.has(pitch)) {
    const paths = [new Path2D(), new Path2D()]
    let seed = 71243
    for (let y = 0; y < 955; y += pitch) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      paths[(seed >>> 8) & 1].rect((seed >>> 18) % 930 - 270, y, 65 + ((seed >>> 6) % 520), .78)
    }
    brushPaths.set(pitch, paths)
  }
  const [darkLines, lightLines] = brushPaths.get(pitch)
  c.save()
  c.transform(1, -.09, 0, 1, 0, 0)
  fill(c, darkLines, dark)
  fill(c, lightLines, light)
  c.restore()
}

function drawBrushedMetalFill(c, path, base, lineAlpha, rule = 'nonzero') {
  c.save()
  c.clip(path, rule)
  c.fillStyle = base
  c.fillRect(0, 0, 640, 896)
  c.globalAlpha = lineAlpha
  brush(c, '#e2f0ff', '#182230')
  c.restore()
}

function drawRivet(c, x, y, r, ink) {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.strokeStyle = ink
  c.lineWidth = 1.05
  c.stroke()
}

export function paperFibres(ctx) {
  // A small seamless ink tile survives mip filtering in thumbnails and Canvas mode.
  const tile = document.createElement('canvas')
  tile.width = tile.height = 96
  const c = tile.getContext('2d')
  const pixels = c.createImageData(96, 96)
  let seed = 314159
  for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const i = (y * 96 + x) * 4
    const light = seed >>> 31 ? 255 : 0
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = light
    pixels.data[i + 3] = 2 + (seed >>> 26) * .19 + ((x + y) % 8 < 2 ? 3 : 0)
  }
  c.putImageData(pixels, 0, 0)
  return ctx.createPattern(tile, 'repeat')
}

// Round screen dots shrink toward both edges of a diagonal swath. Spacing stays
// constant so the fade reads as a change in ink coverage on the same screen.
export function archiveHalftone(c, intercept, spread, height, ink) {
  c.fillStyle = ink
  c.beginPath()
  for (let y = 0; y < height; y += 7) {
    for (let x = (y % 14 ? 3.5 : 0); x <= 640; x += 7) {
      const coverage = 1 - Math.abs(y + .71*x - intercept) / spread
      if (coverage <= .04) continue
      const radius = 2.1 * Math.sqrt(coverage)
      c.moveTo(x + radius, y)
      c.arc(x, y, radius, 0, Math.PI*2)
    }
  }
  c.fill()
}

function archiveGround(c, card, fibres) {
  c.fillStyle = '#2f333d'
  c.fill(new Path2D('M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z'))
  archiveHalftone(c, 518, 95, 608, '#626872')
  stroke(c, 'M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129', '#636a76', 1)
  c.beginPath()
  for (let i=0; i<34; i++) {
    const y=151+i*9
    c.moveTo(32,y); c.lineTo(32+(i%5===0 ? 12 : 4),y)
  }
  c.stroke()
  c.save()
  c.translate(607,204)
  c.rotate(Math.PI/2)
  c.font='600 13px Consolas, monospace'
  c.textAlign='left'
  c.fillStyle='#a2a8b1'
  c.fillText('ARCHIVE // UNIT-'+String(card.seriesId || 1).padStart(2,'0'),0,0)
  c.restore()
  for (const [x,y] of [[32,120],[603,505],[100,500]]) {
    stroke(c,`M${x-7} ${y}h14 M${x} ${y-7}v14`, '#9298a3',1)
  }
  c.globalAlpha=.58
  c.fillStyle=fibres
  c.fillRect(0,0,640,612)
}

export function archiveTrim(c) {
  c.save()
  c.strokeStyle='#424751'
  c.lineWidth=1
  c.strokeRect(3.5,3.5,633,889)
  c.strokeRect(6.5,6.5,627,883)
  stroke(c, 'M259 39l9 -13 M267 39l9 -13 M275 39l9 -13', '#454953', 2.3)
  c.setLineDash([2,5])
  stroke(c,'M18 606H165L210 576H533L565 552H622','#a2a6ad',1.2)
  c.restore()
}

export function standardGround(c, card, rank, fibres) {
  if (rank === 1) {
    c.fillStyle = '#0c1016'
    c.fillRect(0, 0, 640, 896)
    c.save()
    clipTitaniumWindow(c)
    c.fillStyle = linear(c, 45, 24, 565, 595, [[0, '#1c2531'], [1, '#10151d']])
    c.fillRect(0, 0, 640, 600)
    c.fillStyle = linear(c, 155, 145, 380, 570, [[0, '#738eab00'], [.42, '#738eab2b'], [.53, '#9ebbd834'], [1, '#738eab00']])
    c.fillRect(0, 0, 640, 600)
    brush(c, '#bad1eb11', '#05091037', 3.6)
    c.save()
    c.translate(247, 284)
    c.scale(2.06, 2.06)
    c.lineJoin = 'bevel'
    const mark = classMarks[card.classId] || classMarks.ex
    stroke(c, mark, '#060a11a6', 8)
    c.translate(-1, -1)
    stroke(c, mark, '#a4bfd73d', 6)
    c.restore()
    stroke(c, 'M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504', '#8ca7bf9c', 1.2)
    c.restore()
    return
  }
  const gradient = c.createLinearGradient(42, 0, 555, 612)
  gradient.addColorStop(0, '#23262d')
  gradient.addColorStop(1, '#16181e')
  c.fillStyle = gradient
  c.fillRect(0, 0, 640, 896)
  c.save()
  c.beginPath()
  c.rect(0, 0, 640, 601)
  c.clip()
  archiveGround(c, card, fibres)
  c.restore()
}

const panel = 'M0 601H167L210 572H535L565 547H640V805H0Z'

export function standardPanel(c, rank) {
  if (rank === 0) {
    fill(c, new Path2D(panel), '#0b0b0c')
    return
  }
  c.save()
  c.clip(R_PANEL_PATH)
  c.fillStyle = linear(c, 130, 560, 425, 885, [[0, '#1a222d'], [.31, '#121720'], [1, '#0d1118']])
  c.fillRect(12, 543, 616, 341)
  c.fillStyle = '#05091035'
  for (let x = 31; x < 628; x += 37) c.fillRect(x, 543, 8, 341)
  c.beginPath()
  for (let x = -190; x < 850; x += 5) {
    c.moveTo(x, 543); c.lineTo(x - 211, 884)
  }
  c.lineWidth = .8
  c.strokeStyle = '#bfcfe01a'
  c.stroke()
  c.restore()
}

export function clipTitaniumWindow(c) {
  c.clip(R_WINDOW_PATH)
}

export function shadeTitaniumWindow(c) {
  c.save()
  clipTitaniumWindow(c)
  c.lineJoin = 'bevel'
  c.strokeStyle = '#05080dc0'
  c.lineWidth = 4
  c.stroke(R_WINDOW_PATH)
  c.strokeStyle = '#05080d58'
  c.lineWidth = 12
  c.stroke(R_WINDOW_PATH)
  c.restore()
}

// Ink, the WebGL separation and Paper reflections share the same tooling.
function titaniumBodies(c, legacyPainting, ink) {
  const metal = ink || linear(c, 20, 0, 606, 865, titanium)
  const chassis = [
    [R_OUTER_FRAME_PATH, metal, 'evenodd'],
    [R_BRIDGE_PATH, metal],
    [R_STAT_RAIL_PATH, metal],
    [R_STAT_SOCKET_PATH, metal, 'evenodd'],
    [R_TOP_PLATE_PATH, ink || linear(c, 21, 19, 304, 65, serialPlate)],
    [R_BADGE_PLATE_PATH, ink || linear(c, 490, 67, 621, 16, polishedPlate)],
  ]
  for (const [path, base, rule] of chassis) {
    if (ink) fill(c, path, base, rule)
    else drawBrushedMetalFill(c, path, base, .16, rule)
  }
  if (legacyPainting) {
    c.save()
    clipTitaniumWindow(c)
    if (ink) fill(c, R_PAINTING_CLIPS, ink)
    else drawBrushedMetalFill(c, R_PAINTING_CLIPS, metal, .16)
    c.restore()
  }
}

export function drawTitaniumArmor(c, legacyPainting) {
  c.save()
  fill(c, R_BEVEL_LIP_PATH, linear(c, 12, 0, 628, 375, [[0, '#435063'], [.11, '#111923'], [.48, '#566579'], [1, '#1b2431']]))
  fill(c, R_BADGE_HOUSING_PATH, linear(c, 480, 14, 606, 112, [[0, '#394453'], [.42, '#101821'], [1, '#0b111a']]))
  stroke(c, R_BRIDGE, '#070b10', 11)
  titaniumBodies(c, legacyPainting)
  stroke(c, 'M44 12H608L628 32V852L596 884H44L12 852V44Z', '#101720', 1.6)
  stroke(c, 'M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z', '#dbebfc66', 1)
  fill(c, new Path2D('M488 77H626V93H482Z'), '#080c12')
  stroke(c, 'M483 93H626', '#778697', 1)
  stroke(c, 'M478 72L493 29M482 72L493 41', '#647388', 1.1)
  stroke(c, 'M513 23h21m-24 4h9 M586 63h14', '#3d4c60', 1.25)
  stroke(c, 'M19 69H160m6 0h13', TITANIUM_ACCENT, 2.4)
  c.font = '900 46px Bahnschrift, Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'alphabetic'
  c.fillStyle = '#f2f7fd'
  c.fillText('R', 556.8, 60)
  c.fillStyle = '#10151d'
  c.fillText('R', 556, 59)
  for (const [x, y] of R_RIVETS) {
    drawRivet(c, x, y, 3.8, '#3b4858')
    fill(c, new Path2D(`M${x-2.3} ${y-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`), '#161e2a')
  }
  stroke(c, 'M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891', '#364456', 1.25)
  c.restore()
}

export function silverStamp(c, ink) {
  c.save()
  c.lineJoin = 'bevel'
  stroke(c, R_BEVEL_RIM_PATH, ink, 1.5)
  stroke(c, 'M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z', ink, 1.5)
  stroke(c, 'M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825', ink, 1.35)
  stroke(c, 'M75 683.5H608 M320 810V819 M320 858V868 M289 891H351', ink, 1)
  for (const [x, y] of R_RIVETS) drawRivet(c, x, y, 3.2, ink)
  for (let i = 0; i < 8; i++) {
    const x = 537 + i * 8
    stroke(c, `M${x} 678l-3 ${i % 3 ? 5 : 9}`, ink, 1.4)
  }
  c.restore()
}

export function standardPortrait(c, subject, rank = 0) {
  if (rank === 1) {
    c.save()
    clipTitaniumWindow(c)
    if (subject.transparent) drawStandardSubject(c, subject, 18, 22, 604, 575, R_WINDOW_TOP + 2)
    else {
      c.clip(R_PAINTING_PATH)
      drawStandardSubject(c, subject, 50, 88, 540, 468)
    }
    c.restore()
    return
  }
  // The white archive border covers the first nine pixels of the print.
  if (subject.transparent) drawStandardSubject(c, subject, 0, 19, 640, 597, 10)
  else drawStandardSubject(c, subject, 58, 92, 524, 490)
}

export function insetTitaniumPainting(c) {
  c.save()
  clipTitaniumWindow(c)
  c.lineJoin = 'bevel'
  c.strokeStyle = '#0a0f17'
  c.lineWidth = 6
  c.stroke(R_PAINTING_PATH)
  c.strokeStyle = '#7f90a4'
  c.lineWidth = 1.2
  c.stroke(R_PAINTING_PATH)
  c.restore()
}

// White is printable foil coverage. The portrait (including opaque legacy
// paintings), pending-art window, barcode, grade and information panel are reserved.
export function paintArchiveFoilArea(canvas, subject, pending) {
  const c=canvas.getContext('2d')
  c.save()
  c.scale(canvas.width/640, canvas.height/896)
  c.clearRect(0,0,640,896)
  c.fillStyle='#fff'
  if (!pending) {
    c.fill(new Path2D('M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z'))
    c.globalCompositeOperation='destination-out'
    if (subject) standardPortrait(c,subject)
    else c.fillRect(166,230,304,177)
    c.globalCompositeOperation='source-over'
  }
  c.strokeStyle='#fff'
  c.lineWidth=7
  c.strokeRect(3.5,3.5,633,889)
  c.restore()
}

function paintVarnish(c, subject, pending) {
  if (!subject || pending) return
  standardPortrait(c, subject, 1)
  c.globalCompositeOperation = 'source-in'
  c.fillStyle = '#000'
  c.fillRect(0, 0, 640, 896)
  c.globalCompositeOperation = 'source-over'
}

export function paintSpotPlate(canvas, subject, pending, varnishOnly = false) {
  const c = canvas.getContext('2d')
  c.save()
  c.scale(canvas.width / 640, canvas.height / 896)
  c.clearRect(0, 0, 640, 896)
  const legacyPainting = Boolean(subject && !subject.transparent)
  paintVarnish(c, subject, pending)
  // Paper only needs the residual alpha. WebGL samples the four premultiplied
  // channels together, so opaque materials erase varnish in the same order.
  if (varnishOnly) c.globalCompositeOperation = 'destination-out'
  fill(c, R_MATTE_PATH, '#0000ff', 'evenodd')
  titaniumBodies(c, legacyPainting, '#ff0000')
  silverStamp(c, '#00ff00')
  c.restore()
}

export function reflectStandardFront(varnish, scratch, shift, legacyPainting) {
  const center = 580 + shift
  const coat = scratch.getContext('2d')
  coat.save()
  coat.setTransform(scratch.width / 640, 0, 0, scratch.height / 896, 0, 0)
  coat.clearRect(0, 0, 640, 896)
  coat.drawImage(varnish, 0, 0, 640, 896)
  coat.globalCompositeOperation = 'source-in'
  const strip = linear(coat, center - 92, 315, center + 90, 223, [[0, '#eaf5ff00'], [.35, '#eaf5ff0a'],
    [.5, '#eff8ff3b'], [.57, '#eaf5ff18'], [1, '#eaf5ff00']])
  coat.fillStyle = strip
  coat.fillRect(0, 0, 640, 896)
  coat.globalCompositeOperation = 'source-over'
  const panelSheen = linear(coat, center - 400, 640, center + 100, 480, [[0, '#b8d7ff00'], [.53, '#b8d7ff08'], [1, '#b8d7ff00']])
  fill(coat, R_MATTE_PATH, panelSheen, 'evenodd')
  const satin = linear(coat, center - 385, 310, center + 82, 170, [[0, '#dcf0ff00'], [.3, '#dcf0ff13'],
    [.52, '#eff8ff3d'], [.63, '#d6edff2a'], [1, '#dcf0ff00']])
  titaniumBodies(coat, legacyPainting, satin)
  const silver = linear(coat, center - 380, 310, center + 20, 108, [[0, '#65748719'], [.31, '#99a8bb44'],
    [.48, '#f4f8ffe6'], [.54, '#ccd6e175'], [.78, '#58647633'], [1, '#95a3b719']])
  silverStamp(coat, silver)
  coat.restore()
}

let titaniumWindowScratch
export function drawTitaniumKiraFoil(c, subject, pending, tilt = 0, lift = 0, time = 0) {
  const legacyPainting = Boolean(subject && !subject.transparent)
  const shift = Math.round(tilt * 220 - lift * 130 + 36 * Math.sin(time * .55))
  if (!pending) {
    titaniumWindowScratch ??= document.createElement('canvas')
    if (titaniumWindowScratch.width !== 640 || titaniumWindowScratch.height !== 896) {
      titaniumWindowScratch.width = 640
      titaniumWindowScratch.height = 896
    }
    const wc = titaniumWindowScratch.getContext('2d')
    wc.setTransform(1, 0, 0, 1, 0, 0)
    wc.clearRect(0, 0, 640, 896)
    wc.save()
    clipTitaniumWindow(wc)
    const wash = linear(wc, 60 + shift, 20, 580 + shift, 590, [
      [0, '#44ebff16'], [.28, '#9b6bff15'], [.55, '#ff6ec718'], [.78, '#ffe76b16'], [1, '#44ebff16'],
    ])
    wc.fillStyle = wash
    wc.fillRect(0, 0, 640, 610)
    const stripe = linear(wc, 40 + shift, 40, 600 + shift, 560, [
      [0, '#5ef4ff34'], [.25, '#ad78ff34'], [.5, '#ff73cb3a'], [.75, '#ffe57034'], [1, '#5ef4ff34'],
    ])
    wc.strokeStyle = stripe
    wc.lineWidth = 1.5
    wc.beginPath()
    for (let x = -600; x < 1240; x += 11) {
      wc.moveTo(x, 0)
      wc.lineTo(x - 600, 610)
    }
    wc.stroke()
    const stars = ['#62f5ff', '#ff79d3', '#ffe878', '#b78aff']
    for (let i = 0; i < 24; i++) {
      const x = 32 + ((i * 251 + 41) % 576), y = 28 + ((i * 173 + i * 7 + 17) % 540)
      const pulse = .48 + .52 * Math.sin(i * 2.1 + time * 1.4 + tilt * 3)
      const r = (1.4 + (i % 4) * .55) * (.75 + .35 * pulse)
      wc.globalAlpha = .16 + .22 * pulse
      wc.fillStyle = stars[i % stars.length]
      wc.beginPath()
      wc.moveTo(x, y - r * 1.5); wc.lineTo(x + r * .28, y - r * .28); wc.lineTo(x + r, y)
      wc.lineTo(x + r * .28, y + r * .28); wc.lineTo(x, y + r * 1.5); wc.lineTo(x - r * .28, y + r * .28)
      wc.lineTo(x - r, y); wc.lineTo(x - r * .28, y - r * .28); wc.closePath()
      wc.fill()
    }
    wc.restore()
    if (subject) {
      wc.save()
      wc.globalCompositeOperation = 'destination-out'
      standardPortrait(wc, subject, 1)
      wc.restore()
    }
    c.save()
    c.globalCompositeOperation = 'screen'
    c.drawImage(titaniumWindowScratch, 0, 0, 640, 896)
    c.restore()
  }
  c.save()
  c.globalCompositeOperation = 'screen'
  const anodized = linear(c, 30 + shift, 20, 610 + shift, 870, [
    [0, '#4be9ff1b'], [.24, '#8d6dff1d'], [.49, '#ff68c420'], [.74, '#ffe16c1d'], [1, '#58f2ff1a'],
  ])
  titaniumBodies(c, legacyPainting, anodized)
  const rimPrism = linear(c, 40 + shift * .7, 860, 600 + shift * .7, 40, [
    [0, '#62f5ff44'], [.33, '#ff77cf44'], [.66, '#ffe97d44'], [1, '#9d74ff44'],
  ])
  silverStamp(c, rimPrism)
  c.restore()
}
