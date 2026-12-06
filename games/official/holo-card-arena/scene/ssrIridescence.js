import { clipKiraSweep, drawKiraStar } from './kiraFoil.js'

const width = 640, height = 896
// The diagonal coordinate ranges from 0 at the top left to 1 at the bottom right.
const sweepX = .73, sweepY = .27, spread = .30
const batchOffset = .055, baseOpacity = .17, reflectionOpacity = .48
const starScale = .49
// Pixels per second in print coordinates (positive y is down).
const drift = [[2.2, -3.3], [3.6, -5.3]]
const fadeAngle = .65, lastAngle = .82
const rainbowColors = ['#52e6ff', '#5cffdb', '#ffe86e', '#ff70c8', '#ad88ff']
const gildedColors = ['#ffe08a', '#fff6dc', '#c684ff', '#8f52e8']
let rainbowPlates, gildedPlates, rainbowPatterns, gildedPatterns

function drawGildedDiamond(c, x, y, radius, color) {
  c.beginPath()
  c.moveTo(x, y - radius * 1.15)
  c.lineTo(x + radius * .48, y)
  c.lineTo(x, y + radius * 1.15)
  c.lineTo(x - radius * .48, y)
  c.closePath()
  c.fillStyle = color
  c.fill()
}

function stampStar(c, x, y, radius, rotation, hue, palette, gilded = false) {
  const color = palette[hue], split = palette[(hue + 2) % palette.length]
  c.save()
  c.translate(x, y)
  c.scale(starScale, starScale)
  c.rotate(rotation)
  if (radius > 9) {
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, radius)
    halo.addColorStop(0, color + 'e2')
    halo.addColorStop(.28, color + '86')
    halo.addColorStop(.66, split + '28')
    halo.addColorStop(1, split + '00')
    c.fillStyle = halo
    c.fillRect(-radius, -radius, radius * 2, radius * 2)
    if (!gilded) {
      c.save()
      c.rotate(Math.PI / 4)
      drawKiraStar(c, 0, 0, radius * .64, split)
      c.restore()
    }
  }
  const rays = c.createLinearGradient(-radius * .36, -radius * .65, radius * .36, radius * .65)
  rays.addColorStop(0, color)
  rays.addColorStop(.42, color)
  rays.addColorStop(.54, '#fff8eb')
  rays.addColorStop(.68, split)
  rays.addColorStop(1, split)
  if (gilded && hue % 2 === 1) {
    drawGildedDiamond(c, 0, 0, radius * .92, rays)
    drawGildedDiamond(c, 0, 0, radius * .38, '#fffaf0')
  } else {
    drawKiraStar(c, 0, 0, radius, rays)
    drawKiraStar(c, 0, 0, radius * .42, '#fffaff')
  }
  c.restore()
}

function buildStarPlates(palette, gilded = false) {
  const result = drift.map(() => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    return canvas
  })
  const inks = result.map(canvas => canvas.getContext('2d'))
  let seed = gilded ? 5419 : 3917
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const specs = gilded ? [[9, 13, 6.2, 20], [18, 25, 1.8, 4.5]] : [[9, 13, 7.6, 25], [18, 25, 2.0, 5.5]]
  for (const [columns, rows, minRadius, span] of specs) {
    for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
      const x = (col + random()) * width / columns
      const y = (row + random()) * height / rows
      const radius = minRadius + span * random() ** 2
      const ink = inks[(col + row) % 2]
      const rotation = (random() - .5) * .95, hue = Math.floor(random() * palette.length)
      const reach = radius * starScale + 1
      const xs = [x], ys = [y]
      if (x < reach) xs.push(x + width)
      if (x > width - reach) xs.push(x - width)
      if (y < reach) ys.push(y + height)
      if (y > height - reach) ys.push(y - height)
      for (const px of xs) for (const py of ys) stampStar(ink, px, py, radius, rotation, hue, palette, gilded)
    }
  }
  return result
}

// Stamp both halves of an edge-crossing star so the moving print tiles seamlessly.
export function ssrStarPlates() {
  return (rainbowPlates ??= buildStarPlates(rainbowColors, false))
}

export function ssrGildedPlates() {
  return (gildedPlates ??= buildStarPlates(gildedColors, true))
}

export const ssrIridescence = `
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${spread},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${fadeAngle},${lastAngle},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${lastAngle},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${sweepX}+(1.-p.y)*${sweepY};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${width}.,-${height}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${batchOffset},phase);
  float b=ssrStarReflection(d+${batchOffset},phase+2.6);
  float veil=1.-smoothstep(0.,${spread},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${drift[0].join(',')})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${drift[1].join(',')})));
  vec3 normalColor=mix(color,gFirst.rgb,gFirst.a*normalVis*.22);
  normalColor=mix(normalColor,gSecond.rgb,gSecond.a*normalVis*.22);
  vec3 gReflected=gFirst.a*a*(gFirst.rgb*1.12+vec3(.13,.09,.02))+gSecond.a*b*(gSecond.rgb*1.12+vec3(.11,.04,.16));
  vec3 velvet=mix(vec3(.24,.06,.42),vec3(1.0,.82,.40),pow(veil,1.4));
  normalColor+=normalVis*(gReflected*.72+.11*veil*velvet);

  float slash;
  float foilMask=kiraSweepMask(p,slash);
  if(foilMask<=.001) return normalColor;

  // Foil SSR: 5-color rainbow stars & prism diffraction veil, smooth across all tilt angles.
  float foilVis=baseVis*mix(.68,1.,smoothstep(0.,.18,angle));
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${drift[0].join(',')})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${drift[1].join(',')})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${baseOpacity});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${baseOpacity});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${reflectionOpacity}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`

function smoothstep(lo, hi, x) {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)))
  return t * t * (3 - 2 * t)
}

// Map the card-space sweep to Canvas gradient endpoints, accounting for the print aspect ratio.
function bandGradient(ctx, center, direction) {
  const dx = direction * sweepX / width, dy = direction * sweepY / height
  const norm = dx * dx + dy * dy
  const origin = direction > 0 ? 0 : 1
  const start = (center - spread - origin) / norm, end = (center + spread - origin) / norm
  return ctx.createLinearGradient(start * dx, start * dy, end * dx, end * dy)
}

let reflection
function drawDriftingStars(ctx, layer, time, isFoil) {
  const bank = isFoil
    ? (rainbowPatterns ??= ssrStarPlates().map(canvas => ctx.createPattern(canvas, 'repeat')))
    : (gildedPatterns ??= ssrGildedPlates().map(canvas => ctx.createPattern(canvas, 'repeat')))
  const x = drift[layer][0] * time % width, y = drift[layer][1] * time % height
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = bank[layer]
  ctx.fillRect(-x, -y, width, height)
  ctx.restore()
}

function paintSsrSweepLayer(c, tilt, lift, time, isFoil) {
  const view = tilt + .30 * lift, angle = Math.abs(view)
  const baseVis = 1 - smoothstep(fadeAngle, lastAngle, angle)
  if (baseVis <= 0) return
  const visible = baseVis * (isFoil ? .68 + .32 * smoothstep(0, .18, angle) : .56 + .44 * smoothstep(0, .18, angle))
  const signedTravel = Math.max(-1, Math.min(1, view / lastAngle))
  const center = .5 + .42 * signedTravel + .10 * Math.sin(time * .62)
  const direction = 1, phase = time * 2.65 + signedTravel * 18
  if (!reflection) {
    reflection = document.createElement('canvas')
    reflection.width = width
    reflection.height = height
  }
  const ink = reflection.getContext('2d')
  c.save()
  c.globalAlpha *= visible
  c.save()
  c.globalAlpha *= isFoil ? baseOpacity : .22
  for (let i = 0; i < 2; i++) drawDriftingStars(c, i, time, isFoil)
  c.restore()

  c.globalCompositeOperation = 'screen'
  const veil = bandGradient(c, center, direction)
  for (let j = 0; j <= 12; j++) {
    const at = j / 12, d = (2 * at - 1) * spread
    const lobe = 1 - smoothstep(0, spread, Math.abs(d))
    if (isFoil) {
      const rgb = [0, 2.094, 4.188].map(offset => Math.round(255 * (.08 + .92 * Math.pow(.5 + .5 * Math.cos(d * 13 + time * .5 + offset), 1.18))))
      veil.addColorStop(at, `rgba(${rgb.join(',')},${.14 * lobe * lobe})`)
    } else {
      const gold = Math.pow(lobe, 1.4)
      const rgb = [Math.round(61 + 194 * gold), Math.round(15 + 194 * gold), Math.round(107 - 5 * gold)]
      veil.addColorStop(at, `rgba(${rgb.join(',')},${.20 * lobe})`)
    }
  }
  c.fillStyle = veil
  c.fillRect(0, 0, width, height)
  c.globalAlpha *= isFoil ? reflectionOpacity : .72
  for (let i = 0; i < 2; i++) {
    ink.clearRect(0, 0, width, height)
    drawDriftingStars(ink, i, time, isFoil)
    ink.save()
    ink.globalCompositeOperation = 'destination-in'
    const mask = bandGradient(ink, center + (i === 0 ? batchOffset : -batchOffset), direction)
    for (let j = 0; j <= 12; j++) {
      const at = j / 12, d = (2 * at - 1) * spread
      const lobe = 1 - smoothstep(0, spread, Math.abs(d))
      const glint = .76 + .24 * Math.cos(phase + 2.6 * i + d * 21)
      mask.addColorStop(at, `rgba(255,255,255,${lobe * glint})`)
    }
    ink.fillStyle = mask
    ink.fillRect(0, 0, width, height)
    ink.restore()
    c.drawImage(reflection, 0, 0)
  }
  c.restore()
}

export function drawSsrIridescence(c, tilt, lift, time, foilSweep = 0) {
  if (foilSweep <= 0) {
    paintSsrSweepLayer(c, tilt, lift, time, false)
    return
  }
  if (foilSweep < 1) {
    paintSsrSweepLayer(c, tilt, lift, time, false)
    c.save()
    clipKiraSweep(c, width, height, foilSweep)
    paintSsrSweepLayer(c, tilt, lift, time, true)
    c.restore()
    return
  }
  paintSsrSweepLayer(c, tilt, lift, time, true)
}
