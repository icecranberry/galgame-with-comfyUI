import { drawKiraStar } from './kiraFoil.js'

const width = 640, height = 896
// The diagonal coordinate ranges from 0 at the top left to 1 at the bottom right.
const sweepX = .73, sweepY = .27, spread = .22
const batchOffset = .055, baseOpacity = .20, reflectionOpacity = .78
const starScale = .49
// Pixels per second in print coordinates (positive y is down).
const drift = [[2.2, -3.3], [3.6, -5.3]]
const firstAngle = .045, fullAngle = .13, fadeAngle = .62, lastAngle = .77
const colors = ['#60cdff', '#64ffe5', '#ffe584', '#ff89cb', '#af96ff']
let plates, patterns

function stampStar(c, x, y, radius, rotation, hue) {
  const color = colors[hue], split = colors[(hue + 2) % colors.length]
  c.save()
  c.translate(x, y)
  c.scale(starScale, starScale)
  c.rotate(rotation)
  if (radius > 9) {
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, radius)
    halo.addColorStop(0, color + 'de')
    halo.addColorStop(.27, color + '81')
    halo.addColorStop(.65, split + '24')
    halo.addColorStop(1, split + '00')
    c.fillStyle = halo
    c.fillRect(-radius, -radius, radius*2, radius*2)
    c.save()
    c.rotate(Math.PI/4)
    drawKiraStar(c, 0, 0, radius*.60, split)
    c.restore()
  }
  const rays = c.createLinearGradient(-radius*.36, -radius*.65, radius*.36, radius*.65)
  rays.addColorStop(0, color)
  rays.addColorStop(.42, color)
  rays.addColorStop(.54, '#fff8eb')
  rays.addColorStop(.68, split)
  rays.addColorStop(1, split)
  drawKiraStar(c, 0, 0, radius, rays)
  drawKiraStar(c, 0, 0, radius*.42, '#fffaff')
  c.restore()
}

// Stamp both halves of an edge-crossing star so the moving print tiles seamlessly.
export function ssrStarPlates() {
  if (plates) return plates
  plates = drift.map(() => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    return canvas
  })
  const inks = plates.map(canvas => canvas.getContext('2d'))
  let seed = 3917
  function random() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (const [columns, rows, minRadius, spread] of [[9,13,7,23],[18,25,1.8,5]]) {
    for (let row=0; row<rows; row++) for (let col=0; col<columns; col++) {
      const x = (col + random()) * width/columns
      const y = (row + random()) * height/rows
      const radius = minRadius + spread*random()**2
      const ink = inks[(col + row) % 2]
      const rotation = (random()-.5)*.95, hue = Math.floor(random()*colors.length)
      const reach = radius*starScale + 1
      const xs = [x], ys = [y]
      if (x < reach) xs.push(x+width)
      if (x > width-reach) xs.push(x-width)
      if (y < reach) ys.push(y+height)
      if (y > height-reach) ys.push(y-height)
      for (const px of xs) for (const py of ys) stampStar(ink, px, py, radius, rotation, hue)
    }
  }
  return plates
}

export const ssrIridescence = `
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${spread},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float visible=smoothstep(${firstAngle},${fullAngle},angle)*(1.-smoothstep(${fadeAngle},${lastAngle},angle));
  if(visible<=0.) return color;
  float travel=(angle-${firstAngle})/(${lastAngle}-${firstAngle});
  float center=mix(-.12,1.12,travel)+.017*sin(uTime*1.32);
  float position=p.x*${sweepX}+(1.-p.y)*${sweepY};
  float d=(tilt<0.?1.-position:position)-center;
  vec2 travelUV=uTime/vec2(${width}.,-${height}.);
  vec4 first=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${drift[0].join(',')})));
  vec4 second=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${drift[1].join(',')})));
  color=mix(color,first.rgb,first.a*visible*${baseOpacity});
  color=mix(color,second.rgb,second.a*visible*${baseOpacity});
  float phase=uTime*2.65+travel*18.;
  float a=ssrStarReflection(d-${batchOffset},phase);
  float b=ssrStarReflection(d+${batchOffset},phase+2.6);
  vec3 spectral=.5+.5*cos(d*17.+vec3(.1,2.2,4.3));
  float veil=1.-smoothstep(0.,${spread},abs(d));
  vec3 reflected=first.a*a*(first.rgb*1.12+.28*spectral)+second.a*b*(second.rgb*1.12+.28*spectral);
  return color+visible*(reflected*${reflectionOpacity}+.095*veil*veil*spectral);
}
`

function smoothstep(lo, hi, x) {
  const t = Math.min(1,Math.max(0,(x-lo)/(hi-lo)))
  return t*t*(3-2*t)
}

// Map the card-space sweep to Canvas gradient endpoints, accounting for the print aspect ratio.
function bandGradient(ctx, center, direction) {
  const dx = direction*sweepX/width, dy = direction*sweepY/height
  const norm = dx*dx+dy*dy
  const origin = direction>0 ? 0 : 1
  const start = (center-spread-origin)/norm, end = (center+spread-origin)/norm
  return ctx.createLinearGradient(start*dx,start*dy,end*dx,end*dy)
}

let reflection
function drawDriftingStars(ctx, layer, time) {
  patterns ??= ssrStarPlates().map(canvas => ctx.createPattern(canvas,'repeat'))
  const x = drift[layer][0]*time % width, y = drift[layer][1]*time % height
  ctx.save()
  ctx.translate(x,y)
  ctx.fillStyle = patterns[layer]
  ctx.fillRect(-x,-y,width,height)
  ctx.restore()
}

export function drawSsrIridescence(c, tilt, lift, time) {
  const view = tilt+.30*lift, angle = Math.abs(view)
  const visible = smoothstep(firstAngle,fullAngle,angle)*(1-smoothstep(fadeAngle,lastAngle,angle))
  if (visible<=0) return
  const travel = (angle-firstAngle)/(lastAngle-firstAngle)
  const center = -.12+1.24*travel+.017*Math.sin(time*1.32)
  const direction = Math.sign(view), phase = time*2.65+travel*18
  if (!reflection) {
    reflection = document.createElement('canvas')
    reflection.width = width
    reflection.height = height
  }
  const ink = reflection.getContext('2d')
  c.save()
  c.globalAlpha *= visible
  c.save()
  c.globalAlpha *= baseOpacity
  for (let i=0;i<2;i++) drawDriftingStars(c,i,time)
  c.restore()

  c.globalCompositeOperation='screen'
  const veil = bandGradient(c,center,direction)
  for (let j=0;j<=12;j++) {
    const at=j/12, d=(2*at-1)*spread
    const rgb=[.1,2.2,4.3].map(offset=>Math.round(255*(.5+.5*Math.cos(d*17+offset))))
    const lobe=1-smoothstep(0,spread,Math.abs(d))
    veil.addColorStop(at,`rgba(${rgb.join(',')},${.22*lobe*lobe})`)
  }
  c.fillStyle=veil
  c.fillRect(0,0,width,height)
  c.globalAlpha *= reflectionOpacity
  for (let i=0;i<2;i++) {
    ink.clearRect(0,0,width,height)
    drawDriftingStars(ink,i,time)
    ink.save()
    ink.globalCompositeOperation='destination-in'
    const mask=bandGradient(ink,center+(i===0?batchOffset:-batchOffset),direction)
    for (let j=0;j<=12;j++) {
      const at=j/12, d=(2*at-1)*spread
      const lobe=1-smoothstep(0,spread,Math.abs(d))
      const glint=.76+.24*Math.cos(phase+2.6*i+d*21)
      mask.addColorStop(at,`rgba(255,255,255,${lobe*glint})`)
    }
    ink.fillStyle=mask
    ink.fillRect(0,0,width,height)
    ink.restore()
    c.drawImage(reflection,0,0)
  }
  c.restore()
}
