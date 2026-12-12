// All coordinates are on the 640 × 896 print master, including the spot plates.
import { seriesNumber } from './seriesRegistry.js'
import { drawStandardSubject } from './subjectArt.js'

export const TITANIUM_ACCENT = '#8ed2ff'
export const STANDARD_PREFIX_Y = 701
export const STANDARD_SKILL_RULE_Y = 817

// Let the portrait show through the nameplate, but keep highlights off the print.
const panelEdge = 'M9 720H87L109 706H516L534 696H631'
const panelPath = new Path2D(panelEdge + 'V887H9Z')
const exposedEdge = `V720H30V703H106L114 ${STANDARD_PREFIX_Y - 17}H385V706H516L534 696`
const N_FOIL_PATH = new Path2D('M9 48' + exposedEdge + 'H631V81H523L546 9H190L176 48Z')
const R_FOIL_PATH = new Path2D('M18 56' + exposedEdge + 'H622V89H515L538 18H198L184 56Z')
const R_WINDOW_PATH = new Path2D('M18 18H622V878H18Z')
const R_MATTE_PATH = new Path2D('M0 0H640V896H0Z')
R_MATTE_PATH.addPath(R_FOIL_PATH)
const R_OUTER_FRAME_PATH = new Path2D('M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z')
const R_BEVEL_LIP_PATH = new Path2D('M12 12H628V884H12Z M18 18V878H622V18Z')
const R_BEVEL_RIM_PATH = 'M18 57V718 M199 18H537 M622 90V694 M44 12L12 44 M12 852L44 884 M596 884L628 852'
const R_BRIDGE_PATH = new Path2D('M18 718H86L108 704H515L533 694H622V698H535L517 708H110L88 722H18Z')
const R_TOP_PLATE_PATH = new Path2D('M17 17H198L184 56H17Z')
const R_BADGE_HOUSING_PATH = new Path2D('M538 16H624V89H515Z')
const R_BADGE_PLATE_PATH = new Path2D('M542 17H623V64H527Z')
const R_PAINTING_PATH = new Path2D('M60 73H580L590 83V666L580 676H60L50 666V83Z')
const R_PAINTING_CLIPS = new Path2D('M46 89V79L56 69H84L80 76H60L53 83V89Z M556 69H584L594 79V89H587V83L580 76H560Z M46 660H53V666L60 673H80L84 680H56L46 670Z M587 660H594V670L584 680H556L560 673H580L587 666Z')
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
  archiveHalftone(c, 518, 95, 720, '#626872')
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
  c.fillText('ARCHIVE // UNIT-'+(card.seriesNumber ?? seriesNumber(card.seriesId)),0,0)
  c.restore()
  for (const [x,y] of [[32,120],[603,505],[100,500]]) {
    stroke(c,`M${x-7} ${y}h14 M${x} ${y-7}v14`, '#9298a3',1)
  }
  c.globalAlpha=.58
  c.fillStyle=fibres
  c.fillRect(0,0,640,896)
}

export function archiveTrim(c) {
  c.save()
  c.strokeStyle='#424751'
  c.lineWidth=1
  c.strokeRect(3.5,3.5,633,889)
  c.strokeRect(6.5,6.5,627,883)
  c.restore()
}

export function standardGround(c, card, rank, fibres) {
  if (rank === 1) {
    c.fillStyle = '#0c1016'
    c.fillRect(0, 0, 640, 896)
    c.save()
    clipTitaniumWindow(c)
    c.fillStyle = linear(c, 45, 24, 565, 595, [[0, '#1c2531'], [1, '#10151d']])
    c.fillRect(0, 0, 640, 896)
    c.fillStyle = linear(c, 155, 145, 380, 570, [[0, '#738eab00'], [.42, '#738eab2b'], [.53, '#9ebbd834'], [1, '#738eab00']])
    c.fillRect(0, 0, 640, 896)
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
    stroke(c, 'M35 116V93H57 M583 128H605V151 M35 692V714H57 M583 714H604V692', '#8ca7bf9c', 1.2)
    c.restore()
    return
  }
  const gradient = c.createLinearGradient(42, 0, 555, 612)
  gradient.addColorStop(0, '#23262d')
  gradient.addColorStop(1, '#16181e')
  c.fillStyle = gradient
  c.fillRect(0, 0, 640, 896)
  c.save()
  archiveGround(c, card, fibres)
  c.restore()
}

export function standardPanel(c, rank) {
  c.save()
  c.globalAlpha = .92
  fill(c, panelPath, rank === 0 ? '#090a0e' : linear(c, 270, 702, 300, 881, [[0, '#1c2734'], [1, '#0a0f18']]))
  c.restore()
  stroke(c, panelEdge, '#05080eb8', 8)
  if (rank === 0) {
    fill(c, new Path2D('M546 8H632V81H523Z'), '#090c12')
    fill(c, new Path2D('M9 9H190L176 48H9Z M550 9H631V56H535Z'), '#f5f6f7')
    stroke(c, 'M10 48H70', '#ccff15', 2.3)
    stroke(c, panelEdge, '#d6dbe3', 3)
    c.save()
    c.setLineDash([2, 4])
    stroke(c, 'M248 713H518L535 703H627', '#d3e0f079', 1)
    c.restore()
    return
  }
  c.save()
  c.clip(panelPath)
  c.beginPath()
  for (let x = 6; x < 775; x += 5) {
    c.moveTo(x, 690); c.lineTo(x - 121, 889)
  }
  c.lineWidth = .72
  c.strokeStyle = '#b6d7ff14'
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
    [R_BRIDGE_PATH, metal],
    [R_TOP_PLATE_PATH, ink || linear(c, 17, 17, 198, 39, serialPlate)],
    [R_BADGE_PLATE_PATH, ink || linear(c, 527, 17, 618, 39, polishedPlate)],
    [R_OUTER_FRAME_PATH, metal, 'evenodd'],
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
  titaniumBodies(c, legacyPainting)
  stroke(c, 'M44 12H608L628 32V852L596 884H44L12 852V44Z', '#101720', 1.6)
  stroke(c, 'M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z', '#dbebfc66', 1)
  stroke(c, 'M18 56H78 M528 64H622', TITANIUM_ACCENT, 2)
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
  stroke(c, 'M40 17H198L184 56 M527 64L542 17H612 M40 725H103L92 779H29Z', ink, 1.5)
  stroke(c, 'M20 718H38 M92 714L108 704 M385 704H515L533 694H620', ink, 1.35)
  stroke(c, `M98 ${STANDARD_SKILL_RULE_Y}H609 M289 891H351`, ink, 1)
  for (const [x, y] of R_RIVETS) drawRivet(c, x, y, 3.2, ink)
  c.restore()
}

export function standardPortrait(c, subject, rank = 0) {
  if (rank === 1) {
    c.save()
    clipTitaniumWindow(c)
    if (subject.transparent) drawStandardSubject(c, subject, 18, 22, 604, 856, 20)
    else {
      c.clip(R_PAINTING_PATH)
      drawStandardSubject(c, subject, 50, 73, 540, 603)
    }
    c.restore()
    return
  }
  // The white archive border covers the first nine pixels of the print.
  if (subject.transparent) drawStandardSubject(c, subject, 0, 19, 640, 872, 10)
  else drawStandardSubject(c, subject, 58, 73, 524, 603)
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
    c.fill(N_FOIL_PATH)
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
  const shift = Math.round(tilt * 320 - lift * 190)
  const viewGate = .20 + .80 * Math.min(1, Math.hypot(tilt, lift) / .32)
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
    wc.clip(R_FOIL_PATH)
    wc.globalAlpha = viewGate
    const wash = linear(wc, 60 + shift, 20, 580 + shift, 590, [
      [0, '#44ebff00'], [.22, '#66dcff12'], [.43, '#9b6bff25'], [.58, '#ff6ec72b'], [.74, '#ffe79b18'], [1, '#44ebff00'],
    ])
    wc.fillStyle = wash
    wc.fillRect(0, 0, 640, 720)
    wc.restore()
    if (subject) {
      wc.save()
      wc.globalCompositeOperation = 'destination-out'
      wc.globalAlpha = .65
      standardPortrait(wc, subject, 1)
      wc.globalAlpha = 1
      const faceQuiet = wc.createRadialGradient(320, 225, 25, 320, 225, 125)
      faceQuiet.addColorStop(0, '#000000d9')
      faceQuiet.addColorStop(1, '#00000000')
      wc.fillStyle = faceQuiet
      wc.fillRect(160, 60, 320, 330)
      wc.restore()
    }
    c.save()
    c.globalCompositeOperation = 'screen'
    c.drawImage(titaniumWindowScratch, 0, 0, 640, 896)
    c.restore()
  }
  c.save()
  c.globalCompositeOperation = 'screen'
  c.globalAlpha = viewGate
  const anodized = linear(c, 30 + shift, 20, 610 + shift, 870, [
    [0, '#4be9ff00'], [.24, '#63cfff22'], [.44, '#9e75ff46'], [.59, '#ff81ca4a'], [.74, '#ffe6a02c'], [1, '#58f2ff00'],
  ])
  titaniumBodies(c, legacyPainting, anodized)
  const rimPrism = linear(c, 40 + shift * .7, 860, 600 + shift * .7, 40, [
    [0, '#62f5ff44'], [.33, '#ff77cf44'], [.66, '#ffe97d44'], [1, '#9d74ff44'],
  ])
  silverStamp(c, rimPrism)
  c.restore()
}
