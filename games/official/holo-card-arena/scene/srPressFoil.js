import { clipKiraSweep } from './kiraFoil.js'

// Normalized to the card width so a groove stays round on a 5:7 print.
const discCenterX = 0.785
const discCenterY = 0.412
const outer = 0.568
const inner = 0.126
const skew = 0.17
const groovesPerWidth = 86
const stripSlope = 0.69
const stripMin = -0.18
const stripMax = 0.08
const printWidth = 640
const printHeight = 896
const outerRail = 6
const innerRail = 14
const chamfer = 20
export const SR_CYAN = '#38eadc'
export const SR_SUBJECT_TOP = innerRail + 2

export const srBackground = `
float grooveLine(float phase, float width) {
  float footprint = max(fwidth(phase), 0.014);
  float line = 1.0 - smoothstep(width, width + footprint, abs(fract(phase + 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.26, 0.82, footprint));
}
float engravedLine(float value, float width) {
  return 1.0 - smoothstep(width, width + max(fwidth(value), 0.0007), abs(value));
}
vec3 srCyan() {
  return sRGBTransferEOTF(vec4(0.220, 0.918, 0.863, 1.0)).rgb;
}
vec3 srIce() {
  return sRGBTransferEOTF(vec4(.910,.953,.980,1.)).rgb;
}
vec3 srFrameOverlay(vec3 base, vec2 p) {
  vec2 corner = (.5 - abs(p - .5)) * vec2(${printWidth}.0,${printHeight}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${chamfer}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${outerRail}.0) / ${printWidth}.0,.00135);
  float innerRail = engravedLine((edge - ${innerRail}.0) / ${printWidth}.0,.00085);
  float channel = smoothstep(5.,7.,edge) * (1. - smoothstep(13.,15.,edge));
  float rake = dot(p - .5,vec2(.84,.56)) - dot(uTilt,vec2(.77,-.46));
  float sweep = (rake + .12) * 5.3;
  float polish = exp(-sweep * sweep);
  float cornerWindow = 1. - smoothstep(28.,32.,max(corner.x,corner.y));
  float clasp = channel * cornerWindow;
  float slots = engravedLine((miter - 9.) / 640.,.0006) + engravedLine((miter - 11.5) / 640.,.0006);
  slots *= smoothstep(5.,8.,abs(corner.x - corner.y)) * clasp;
  float rivet = 1. - smoothstep(1.,2.2,length(corner - vec2(17.,17.)));
  vec3 titanium = sRGBTransferEOTF(vec4(.624,.698,.769,1.)).rgb;
  vec3 silver = mix(titanium,srIce(),.20 + .54 * polish);
  float glint = cornerWindow * (.30 + .40 * polish + .12 * sin(uTime * .72 + p.x * 3. + p.y * 4.));
  vec3 color = mix(base,vec3(.018,.024,.034),channel * .76);
  color = mix(color,silver * .54,clasp * .75);
  color = mix(color,vec3(.020,.028,.038),slots * .72);
  color = mix(color,silver,clamp(outerRail * .77 + innerRail * .54 + rivet * .70,0.,1.));
  color = mix(color,srCyan(),glint * (.82 * outerRail + .30 * innerRail + .32 * rivet));
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p,slash);
    float prism = clamp(outerRail + innerRail * .66 + clasp * .42,0.,1.);
    vec3 split = mix(srCyan(),kiraSpectrum(rake * 1.75 + uTime * .09),.78);
    color = kiraScreen(color,split * coat * prism * (.08 + .22 * polish + .19 * glint));
  }
  return color;
}
float srCoatingCenter(vec2 tilt) {
  return -.05 + clamp(dot(tilt,vec2(.34,-.20)),-.10,.10);
}
float srRegisterMark(vec2 p, vec2 center) {
  vec2 d = abs(p - center) * vec2(1.,1.4);
  float crosshair = engravedLine(d.x,.0008) * (1. - smoothstep(.011,.013,d.y))
                  + engravedLine(d.y,.0008) * (1. - smoothstep(.011,.013,d.x));
  float scale = grooveLine(d.y * 95.,.10) * (1. - smoothstep(.004,.008,d.x))
              * smoothstep(.017,.020,d.y) * (1. - smoothstep(.045,.048,d.y));
  return clamp(crosshair + scale,0.,1.);
}
vec3 screenprint(vec2 p) {
  vec2 uv = p - uTilt * 0.026;
  float accentPeak = max(accent.r, max(accent.g, accent.b));
  vec3 pigment = accent / max(.12,accentPeak);
  vec3 ice = srIce();
  vec3 silver = mix(ice,accent / max(.27,accentPeak),.17);
  vec2 hub = vec2(${discCenterX},1.0 - ${discCenterY});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${skew};
  float r = max(length(q), 0.0001);
  vec2 radial = q / r;
  float a = atan(q.y, q.x);
  float registerPhase = mod(seed, 11.0) * 0.27;
  float angle = 0.67 + registerPhase * 0.19 + dot(uTilt, vec2(1.48, -0.97)) + sin(uTime * 0.23) * 0.052;
  float anisotropy = abs(dot(radial, vec2(cos(angle), sin(angle))));
  float fan = pow(anisotropy, 8.0);
  float caustic = pow(anisotropy, 72.0);
  float wash = pow(anisotropy, 2.8);

  // A cut diagonal swath of pigmented foil lies beneath the circular engraving.
  float stripCoord = uv.x - uv.y * ${stripSlope};
  float swath = smoothstep(${stripMin}, ${stripMin + .008}, stripCoord) * (1.0 - smoothstep(${stripMax - .008}, ${stripMax}, stripCoord));
  float hatch = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 30.0, 0.095);
  float brush = grooveLine((uv.y * 1.4 + uv.x * .14) * 206.,.12);
  vec3 ground = mix(vec3(.010,.014,.020),vec3(.028,.038,.055),smoothstep(.05,1.03,uv.y * .74 + uv.x * .41));
  ground += silver * brush * .012;
  vec3 enamel = mix(pigment,ice,.17);
  ground = mix(ground,ground * .66 + enamel * (.115 + .060 * hatch),swath);
  float beam = (stripCoord - srCoatingCenter(uTilt)) * 26.;
  float sheen = exp(-beam * beam);
  ground += mix(pigment,ice,sheen * .72) * swath * sheen * (.036 + .077 * min(length(uTilt),1.));
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p, slash);
    float swathGrid = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 44.0, 0.14);
    vec3 swathPrism = kiraPrism(stripCoord * 2.8 + uv.y * .85 + dot(uTilt, vec2(.9, -.5)) + uTime * .08);
    ground = kiraScreen(ground, swath * coat * swathPrism * (.09 + .15 * swathGrid + .18 * sheen));
  }
  float insideRail = engravedLine(stripCoord + .174,.0013) + engravedLine(stripCoord - .074,.0013);
  float outsideRail = engravedLine(stripCoord + .182,.0009) + engravedLine(stripCoord - .082,.0009);
  ground += ice * insideRail * .24 + pigment * outsideRail * .28;
  vec2 openSide = vec2(1. - hub.x,0.);
  ground += silver * (.18 * srRegisterMark(uv,vec2(openSide.x,.30))
                    + .12 * srRegisterMark(uv,vec2(openSide.x,.73)));

  // Two reflected fans run across the radial grooves of the nickel master.
  float die = 1.0 - smoothstep(${outer - 0.004}, ${outer}, r);
  float cutTrack = smoothstep(${inner}, ${inner + 0.004}, r) * die;
  float groove = grooveLine(r * ${groovesPerWidth}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
  float oblique = dot(uv - 0.5, vec2(1.18, 0.63)) - dot(uTilt, vec2(0.60, 0.28));
  float rakeOffset = (oblique + 0.15) * 5.4;
  float rake = exp(-rakeOffset * rakeOffset);
  // Lift dark pigments on the nickel surface while leaving the bright glint silver.
  vec3 discSilver = mix(ice,pigment,.42);
  float interference = .5 + .5 * cos(r * 17. - a - angle * 2.6);
  vec3 nacre = mix(discSilver,pigment,.15 + .28 * interference);
  vec3 record = vec3(.027,.032,.041) + pigment * (.105 + fan * .125);
  record += cutTrack * (discSilver * (.046 + wash * .054 + fan * .09) + nacre * groove * (.12 + fan * .38 + rake * .15)
            + mix(nacre,ice,.46) * caustic * (.13 + .27 * groove));
  record += enamel * swath * (.008 + .011 * sheen);
  float labelEdge = engravedLine(r - ${inner}, 0.0017) + engravedLine(r - 0.113, 0.0009);
  float boss = smoothstep(0.043, 0.058, r) * (1.0 - smoothstep(0.085, 0.090, r));
  float spindle = engravedLine(r - .058,.0016) + engravedLine(r - .085,.0013);
  record += silver * (labelEdge * .44 + boss * (.10 + .25 * fan) + spindle * (.24 + .28 * wash));

  // Counter-running engine-turned waves form the security rosette on the outer track.
  float ribbon = 0.477 + 0.008 * sin(a * 5.0 + registerPhase);
  float etchA = engravedLine(r - ribbon - 0.021 * sin(a * 16.0 + registerPhase), 0.0011);
  float etchB = engravedLine(r - ribbon + 0.021 * sin(a * 16.0 + registerPhase + 0.34), 0.0011);
  float rim = engravedLine(r - 0.539, 0.0014) + engravedLine(r - 0.552, 0.0011);
  record += (ice * etchA + mix(ice,srCyan(),.62) * etchB) * (.24 + fan * .34 + rake * .10);
  record += silver * rim * (0.37 + 0.42 * fan);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    // Both lobes share the original nickel master axis and the concentric tracks.
    float diffraction=pow(anisotropy,3.8);
    float wavelength=abs(sin(a-angle))*2.30+r*.78+.063*sin(r*190.)+uTilt.x*.58;
    vec3 dyeBand=.5+.5*cos(6.2831853*(wavelength+vec3(.0,.70,.38)));
    vec3 spectrum=mix(vec3(.18,.22,.35),dyeBand,.84);
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${outer},r));
    record=kiraScreen(record,spectrum*foundation*coat);
  }
  vec3 color = mix(ground, record, die);

  // Broken revolution markers leave quiet sectors between the indexed ticks.
  float revolution = (a + 3.14159265) / 6.28318531;
  float sector = fract(revolution * 3.0 + registerPhase * 0.17);
  float ticks = grooveLine(revolution * 96.0, 0.095);
  float majors = grooveLine(revolution * 12.0, 0.035);
  float indexBand = step(0.577, r) * (1.0 - step(0.596, r));
  float tickBand = step(0.577, r) * (1.0 - step(0.587, r));
  color += silver * step(0.33, sector) * (ticks * tickBand * 0.30 + majors * indexBand * 0.47);
  return color;
}
`

function mountDisc(c, width, height) {
  c.translate(width * discCenterX, height * discCenterY)
  c.transform(1, 0, -skew, 1, 0, 0)
  c.scale(width, -width)
}
function ring(c, r, color, weight) {
  c.strokeStyle = color
  c.lineWidth = weight
  c.beginPath()
  c.arc(0, 0, r, 0, Math.PI * 2)
  c.stroke()
}
function stripRail(c, width, height, offset) {
  c.moveTo((offset + stripSlope) * width, 0)
  c.lineTo(offset * width, height)
}
function stripPath(c, width, height) {
  c.beginPath()
  stripRail(c, width, height, stripMin)
  c.lineTo(stripMax * width, height)
  c.lineTo((stripMax + stripSlope) * width, 0)
  c.closePath()
}
function registerMarks(c, width, height) {
  const x = width * (1 - discCenterX)
  const unit = width / printWidth
  c.strokeStyle = '#c3d6e575'
  c.lineWidth = unit
  c.beginPath()
  for (const y of [height * .27, height * .70]) {
    c.moveTo(x - 8 * unit, y); c.lineTo(x + 8 * unit, y)
    c.moveTo(x, y - 8 * unit); c.lineTo(x, y + 8 * unit)
    for (const dy of [-28, -22, -16, 16, 22, 28]) {
      c.moveTo(x - 3 * unit, y + dy * unit); c.lineTo(x + 3 * unit, y + dy * unit)
    }
  }
  c.stroke()
}
function discPigment(color) {
  const rgb = color.slice(1).match(/../g).map(channel => parseInt(channel,16))
  const lift = 220 / Math.max(96, ...rgb)
  return '#' + rgb.map(channel => Math.round(channel * lift).toString(16).padStart(2,'0')).join('')
}
export function printSRDisc(c, width, height, color, seed) {
  const index = seed % 113, phase = index % 11 * 0.27
  const unit = width / printWidth
  const pigment = discPigment(color)
  c.save()
  const ground = c.createLinearGradient(width * .9, 0, 0, height)
  ground.addColorStop(0, '#262e39')
  ground.addColorStop(1, '#181e27')
  c.fillStyle = ground
  c.fillRect(0, 0, width, height)
  c.strokeStyle = '#d8edff18'
  c.lineWidth = .65 * unit
  c.beginPath()
  for (let y = -width * .14; y < height; y += 3.2 * unit) {
    c.moveTo(0, y); c.lineTo(width, y + width * .14)
  }
  c.stroke()
  stripPath(c, width, height)
  c.fillStyle = pigment + '4d'
  c.fill()
  c.save()
  c.clip()
  c.strokeStyle = '#e8f3fa2f'
  c.lineWidth = 1.2 * unit
  c.beginPath()
  for (let y = 0; y < height + width; y += 22 * unit) { c.moveTo(0, y); c.lineTo(width, y - width * .92) }
  c.stroke()
  c.restore()
  for (const [inset, ink, weight] of [[.006,'#e8f3fa7a',1.7],[-.002,pigment + '86',1.2]]) {
    c.strokeStyle = ink
    c.lineWidth = weight * unit
    c.beginPath()
    stripRail(c,width,height,stripMin + inset)
    stripRail(c,width,height,stripMax - inset)
    c.stroke()
  }
  registerMarks(c,width,height)
  mountDisc(c, width, height)
  const nickel = c.createLinearGradient(-outer,-outer,outer,outer)
  nickel.addColorStop(0,'#3b4654')
  nickel.addColorStop(.47,'#596978')
  nickel.addColorStop(1,'#343e4b')
  c.fillStyle = nickel
  c.beginPath(); c.arc(0, 0, outer, 0, Math.PI * 2); c.fill()
  c.fillStyle = pigment + '78'
  c.fill()
  for (let n = Math.ceil(inner * groovesPerWidth); n < outer * groovesPerWidth; n++) {
    ring(c, n / groovesPerWidth, n % 5 === 0 ? '#d5e5ed41' : pigment + '4c', 0.0018)
  }
  ring(c,.0715,'#9fb2c466',.027)
  for (const [r, weight] of [[.058,.0027],[.085,.0018],[.113,.0017],[inner,.0028],[.539,.0025],[.552,.002]]) {
    ring(c,r,'#e8f3fa92',weight)
  }
  for (const side of [-1, 1]) {
    c.beginPath()
    for (let i = 0; i <= 360; i++) {
      const a = Math.PI * i / 180
      const r = 0.477 + 0.008 * Math.sin(a * 5 + phase) + side * 0.021 * Math.sin(a * 16 + phase + (side > 0 ? 0 : 0.34))
      const x = r * Math.cos(a), y = r * Math.sin(a)
      if (i === 0) c.moveTo(x, y)
      else c.lineTo(x, y)
    }
    c.strokeStyle = side > 0 ? '#e8f3faaa' : SR_CYAN + '82'
    c.lineWidth = 0.002; c.stroke()
  }
  c.beginPath()
  for (let i = 0; i < 96; i++) {
    if ((i / 32 + phase * 0.17) % 1 < 0.33) continue
    const a = Math.PI * 2 * i / 96 - Math.PI
    const end = i % 8 === 0 ? 0.596 : 0.587
    c.moveTo(Math.cos(a) * 0.577, Math.sin(a) * 0.577)
    c.lineTo(Math.cos(a) * end, Math.sin(a) * end)
  }
  c.strokeStyle = '#dae4e5a6'; c.lineWidth = 0.0025; c.stroke()
  c.restore()
}

// The backing plate is cached by the paper inspector; turning it sweeps the coating and fans.
export function reflectSRDisc(c, width, height, color, seed, tilt, lift, isFoil = false) {
  const index = seed % 113
  const pigment = discPigment(color)
  if (!isFoil) {
    const center = -.05 + Math.max(-.10,Math.min(.10,tilt * .34 - lift * .20))
    const lineNormal = [1 / width, stripSlope / height]
    const normalSquared = lineNormal[0] ** 2 + lineNormal[1] ** 2
    const lo = (center + stripSlope - .078) / normalSquared
    const hi = (center + stripSlope + .078) / normalSquared
    const coat = c.createLinearGradient(lo * lineNormal[0],lo * lineNormal[1],hi * lineNormal[0],hi * lineNormal[1])
    coat.addColorStop(0,pigment + '00')
    coat.addColorStop(.32,pigment + '29')
    coat.addColorStop(.5,'#e8f3fa44')
    coat.addColorStop(.68,pigment + '29')
    coat.addColorStop(1,pigment + '00')
    c.save()
    stripPath(c,width,height)
    c.clip()
    c.fillStyle = coat
    c.globalAlpha *= .46 + .54 * Math.min(1,Math.hypot(tilt,lift))
    c.fillRect(0,0,width,height)
    c.restore()
  } else {
    c.save()
    stripPath(c, width, height)
    c.clip()
    const holo = c.createLinearGradient(0, height, width, 0)
    holo.addColorStop(0, '#4beeff2e')
    holo.addColorStop(.32, '#aa75ff36')
    holo.addColorStop(.66, '#ff6bc938')
    holo.addColorStop(1, '#ffe66d30')
    c.fillStyle = holo
    c.fillRect(0, 0, width, height)
    c.restore()
  }
  c.save()
  mountDisc(c, width, height)
  const angle = 0.67 + (index % 11) * 0.27 * 0.19 + tilt * 1.48 - lift * 0.97
  c.beginPath(); c.arc(0, 0, outer, 0, Math.PI * 2); c.arc(0, 0, inner, 0, Math.PI * 2, true)
  if (isFoil) {
    const spectrum = c.createConicGradient(angle - .54, 0, 0)
    const lobe = [[0, '#cb84ff00'], [.035, '#d592fdc2'], [.070, '#5ef4ffdc'],
      [.110, '#a6ffb8c8'], [.150, '#ffe36ec8'], [.190, '#ff72c9b8'], [.235, '#fd9ad300']]
    for (const start of [0, .5]) for (const [stop, tone] of lobe) spectrum.addColorStop(start + stop, tone)
    spectrum.addColorStop(1, '#cb84ff00')
    c.fillStyle = spectrum
  } else {
    const fan = c.createConicGradient(angle, 0, 0)
    for (const start of [0,.5]) {
      for (const [fraction, tone] of [[0,'#e8f3fa91'],[.024,'#c3d9ea66'],[.075,pigment + '76'],
        [.14,pigment + '2a'],[.25,pigment + '00'],[.36,pigment + '2a'],[.425,pigment + '76'],[.476,'#c3d9ea66']]) {
        fan.addColorStop(start + fraction,tone)
      }
    }
    fan.addColorStop(1,'#e8f3fa91')
    c.fillStyle = fan
  }
  c.fill('evenodd')
  c.restore()
}

function frameRail(inset) {
  const rail = new Path2D()
  const left = inset, right = printWidth - inset
  const top = inset, bottom = printHeight - inset
  rail.moveTo(left + chamfer,top)
  rail.lineTo(right - chamfer,top); rail.lineTo(right,top + chamfer)
  rail.lineTo(right,bottom - chamfer); rail.lineTo(right - chamfer,bottom)
  rail.lineTo(left + chamfer,bottom); rail.lineTo(left,bottom - chamfer)
  rail.lineTo(left,top + chamfer); rail.closePath()
  return rail
}
let rails
export function drawSRFrame(c, width, height, tilt = 0, lift = 0, time = 0, isFoil = false, sweep = 1) {
  rails ??= [frameRail(outerRail),frameRail((outerRail + innerRail) / 2),frameRail(innerRail)]
  const [outer, channel, inner] = rails
  c.save()
  c.scale(width / printWidth,height / printHeight)
  c.lineJoin = 'round'
  c.strokeStyle = '#111821cc'
  c.lineWidth = 8
  c.stroke(channel)
  const pivot = .38 + Math.max(-.25,Math.min(.25,tilt * .37 - lift * .22))
  const silver = c.createLinearGradient(0,printHeight,printWidth,0)
  silver.addColorStop(0,'#8094a6')
  silver.addColorStop(pivot,'#e8f3fa')
  silver.addColorStop(1,'#9fb2c4')
  c.strokeStyle = silver
  c.lineWidth = 1.7
  c.stroke(outer)
  c.lineWidth = 1.1
  c.stroke(inner)

  const claspEdges = new Path2D()
  for (const sx of [1,-1]) for (const sy of [1,-1]) {
    const x = sx < 0 ? printWidth : 0, y = sy < 0 ? printHeight : 0
    claspEdges.moveTo(x + sx * 31,y + sy * 12)
    claspEdges.lineTo(x + sx * 12,y + sy * 31)
    c.save()
    c.translate(x,y)
    c.scale(sx,sy)
    c.beginPath()
    c.moveTo(32,7); c.lineTo(27,7); c.lineTo(7,27); c.lineTo(7,32)
    c.lineTo(13,32); c.lineTo(32,13); c.closePath()
    const clasp = c.createLinearGradient(5,5,26,26)
    clasp.addColorStop(0,'#e8f3fa')
    clasp.addColorStop(.48,'#8197a9')
    clasp.addColorStop(1,'#414e5d')
    c.fillStyle = clasp
    c.fill()
    c.strokeStyle = '#263543'
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(23,15); c.lineTo(27,11)
    c.moveTo(28,14); c.lineTo(31,11)
    c.moveTo(15,23); c.lineTo(11,27)
    c.moveTo(14,28); c.lineTo(11,31)
    c.stroke()
    c.fillStyle = '#d5e6ef'
    c.beginPath(); c.arc(17,17,1.65,0,Math.PI * 2); c.fill()
    const glint = .48 + .24 * Math.sin(time * .72 + sx * 1.5 - sy * 2 + tilt * sx * 2 + lift * sy)
    c.globalAlpha *= glint
    c.strokeStyle = SR_CYAN
    c.lineWidth = 1.6
    c.beginPath(); c.moveTo(6,32); c.lineTo(6,26); c.lineTo(26,6); c.lineTo(32,6)
    c.stroke()
    c.restore()
  }
  if (isFoil && sweep > 0) {
    clipKiraSweep(c,printWidth,printHeight,sweep)
    const split = c.createLinearGradient(0,printHeight,printWidth,0)
    split.addColorStop(0,'#85e9ff18')
    split.addColorStop(pivot * .7,'#a1aafd86')
    split.addColorStop(pivot,'#cbfaffbd')
    split.addColorStop((pivot + 1) / 2,'#93f9e07d')
    split.addColorStop(1,'#d0b7ff2b')
    c.strokeStyle = split
    c.lineWidth = 2.3
    c.stroke(outer)
    c.lineWidth = 1.3
    c.stroke(inner)
    c.stroke(claspEdges)
  }
  c.restore()
}
