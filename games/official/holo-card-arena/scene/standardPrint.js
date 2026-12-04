// All coordinates are on the 640 × 896 print master, including the spot plates.
import { drawStandardSubject } from './subjectArt.js'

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
  const gradient = c.createLinearGradient(42, 0, 555, 612)
  gradient.addColorStop(0, rank ? '#1e2632' : '#23262d')
  gradient.addColorStop(1, rank ? '#12171f' : '#16181e')
  c.fillStyle = gradient
  c.fillRect(0, 0, 640, 896)
  c.save()
  c.beginPath()
  c.rect(0, 0, 640, 601)
  c.clip()
  if (rank === 0) {
    archiveGround(c, card, fibres)
  } else {
    c.strokeStyle = '#a9bfd214'
    c.lineWidth = .85
    c.beginPath()
    for (let x = -624; x < 1264; x += 16) {
      c.moveTo(x, 0); c.lineTo(x + 444, 612)
      c.moveTo(x, 0); c.lineTo(x - 444, 612)
    }
    c.stroke()
    c.translate(247, 284)
    c.scale(2.06, 2.06)
    c.globalAlpha = .12
    c.lineJoin = 'bevel'
    stroke(c, classMarks[card.classId] || classMarks.ex, '#c6d7ed', 10)
  }
  c.restore()
}

const panel = 'M0 601H167L210 572H535L565 547H640V805H0Z'
const rBadge = 'M510 12H624L607 72H493Z'

export function standardPanel(c, rank) {
  const face = new Path2D(panel)
  c.fillStyle = rank ? '#151a22' : '#0b0b0c'
  c.fill(face)
  if (!rank) return
  c.save()
  c.clip(face)
  c.beginPath()
  for (let x = -190; x < 850; x += 5) {
    c.moveTo(x, 543); c.lineTo(x - 165, 805)
  }
  c.lineWidth = .8
  c.strokeStyle = '#bfcfe00c'
  c.stroke()
  c.restore()
}

// The same paths and glyph are printed in ink, in the foil separation and in Canvas inspection.
export function silverStamp(c, ink) {
  c.save()
  c.lineJoin = 'bevel'
  stroke(c, 'M10 113V79L18 71H276 M319 10H460L476 25 M630 112V523L617 536 M10 545V574L21 585H156 M12 691V773L22 783 M627 684V779L600 806H550', ink, 1.7)
  stroke(c, rBadge, ink, 2.1)
  c.fillStyle = ink
  c.font = '900 46px Bahnschrift, Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'alphabetic'
  c.fillText('R', 559, 59)
  stroke(c, 'M36 608H110L100 671H25Z', ink, 1.6)
  stroke(c, 'M0 597H167L210 568H536L565 543H640 M34 684H88 M320 811V823 M320 854V869', ink, 2.3)
  for (let i = 0; i < 8; i++) {
    const x = 537 + i * 8
    stroke(c, `M${x} 678l-3 ${i % 3 ? 5 : 9}`, ink, 1.4)
  }
  c.restore()
}

export function standardPortrait(c, subject) {
  // Keep the original crop for standings. Give a legacy opaque painting a visible paper margin.
  if (subject.transparent) drawStandardSubject(c, subject, 0, 19, 640, 597)
  else drawStandardSubject(c, subject, 58, 92, 524, 490)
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

export function paintSpotPlate(canvas, subject, pending, withSilver) {
  const c = canvas.getContext('2d')
  c.save()
  c.scale(canvas.width / 640, canvas.height / 896)
  c.clearRect(0, 0, 640, 896)
  if (subject?.transparent && !pending) {
    // The cutout and its varnish use the same crop. Knock out the overlying labels.
    c.save()
    c.clip(new Path2D('M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z'))
    standardPortrait(c, subject)
    c.globalCompositeOperation = 'source-in'
    c.fillStyle = '#000'
    c.fillRect(0, 0, 640, 896)
    c.restore()
  }
  if (withSilver) silverStamp(c, '#00ff00')
  c.restore()
}

export function reflectStandardFront(spot, scratch, shift) {
  const center = 580 + shift
  const coat = scratch.getContext('2d')
  coat.setTransform(scratch.width / 640, 0, 0, scratch.height / 896, 0, 0)
  coat.clearRect(0, 0, 640, 896)
  coat.drawImage(spot, 0, 0, 640, 896)
  coat.globalCompositeOperation = 'source-in'
  const strip = coat.createLinearGradient(center - 92, 315, center + 90, 223)
  for (const [at, ink] of [[0,'#eaf5ff00'],[.35,'#eaf5ff0c'],[.5,'#eff8ff4c'],[.57,'#eaf5ff21'],[1,'#eaf5ff00']]) strip.addColorStop(at, ink)
  coat.fillStyle = strip
  coat.fillRect(0, 0, 640, 896)
  coat.globalCompositeOperation = 'source-over'
  const silver = coat.createLinearGradient(center - 380, 310, center + 20, 108)
  for (const [at, ink] of [[0,'#657487'],[.31,'#99a8bb'],[.48,'#f4f8ff'],[.54,'#ccd6e1'],[.78,'#586476'],[1,'#95a3b7']]) silver.addColorStop(at, ink)
  silverStamp(coat, silver)
}
