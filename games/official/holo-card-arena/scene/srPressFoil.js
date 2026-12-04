// Normalized to the card width so a groove stays round on a 5:7 print.
const leftHub = 0.215
const rightHub = 0.785
const outer = 0.568
const inner = 0.126
const skew = 0.17
const groovesPerWidth = 86

export const srBackground = `
float grooveLine(float phase, float width) {
  float footprint = max(fwidth(phase), 0.014);
  float line = 1.0 - smoothstep(width, width + footprint, abs(fract(phase + 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.26, 0.82, footprint));
}
float engravedLine(float value, float width) {
  return 1.0 - smoothstep(width, width + max(fwidth(value), 0.0007), abs(value));
}
vec3 screenprint(vec2 p) {
  vec2 uv = p - uTilt * 0.026;
  vec3 dye = accent / max(0.27, max(accent.r, max(accent.g, accent.b)));
  vec3 silver = mix(vec3(0.74, 0.85, 0.90), dye, 0.36);
  vec2 hub = vec2(mod(seed, 2.0) < 1.0 ? ${leftHub} : ${rightHub}, 0.57 + mod(seed, 5.0) * 0.018);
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

  // A cut diagonal swath of pigmented foil lies beneath the circular engraving.
  float stripCoord = uv.x - uv.y * 0.69;
  float swath = smoothstep(-0.18, -0.17, stripCoord) * (1.0 - smoothstep(0.08, 0.09, stripCoord));
  float hatch = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 30.0, 0.095);
  vec3 ground = mix(vec3(0.012, 0.017, 0.022), dye * 0.15 + 0.020, swath);
  ground += silver * hatch * (0.015 + 0.087 * swath);
  float swathEdge = engravedLine(stripCoord + 0.182, 0.0017) + engravedLine(stripCoord - 0.097, 0.0010);
  ground += silver * swathEdge * 0.30;

  // Two reflected fans run across the radial grooves of the nickel master.
  float die = 1.0 - smoothstep(${outer - 0.004}, ${outer}, r);
  float cutTrack = smoothstep(${inner}, ${inner + 0.004}, r) * die;
  float groove = grooveLine(r * ${groovesPerWidth}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
  float oblique = dot(uv - 0.5, vec2(1.18, 0.63)) - dot(uTilt, vec2(0.60, 0.28));
  float rakeOffset = (oblique + 0.15) * 5.4;
  float rake = exp(-rakeOffset * rakeOffset);
  vec3 nacre = mix(silver, dye, 0.18 * (0.5 + 0.5 * cos(r * 17.0 - a - angle * 2.6)));
  vec3 record = vec3(0.025, 0.030, 0.033) + dye * (0.044 + fan * 0.17);
  record += cutTrack * (silver * (0.037 + fan * 0.13) + nacre * groove * (0.09 + fan * 0.46 + rake * 0.18)
            + nacre * caustic * (0.15 + 0.31 * groove));
  float labelEdge = engravedLine(r - ${inner}, 0.0017) + engravedLine(r - 0.113, 0.0009);
  float boss = smoothstep(0.043, 0.058, r) * (1.0 - smoothstep(0.085, 0.090, r));
  record += silver * (labelEdge * 0.42 + boss * (0.07 + 0.25 * fan));

  // Counter-running engine-turned waves form the security rosette on the outer track.
  float ribbon = 0.477 + 0.008 * sin(a * 5.0 + registerPhase);
  float etchA = engravedLine(r - ribbon - 0.021 * sin(a * 16.0 + registerPhase), 0.0011);
  float etchB = engravedLine(r - ribbon + 0.021 * sin(a * 16.0 + registerPhase + 0.34), 0.0011);
  float rim = engravedLine(r - 0.539, 0.0014) + engravedLine(r - 0.552, 0.0011);
  record += nacre * (etchA + etchB) * (0.23 + fan * 0.36 + rake * 0.11);
  record += silver * rim * (0.37 + 0.42 * fan);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    // Both lobes share the original nickel master axis and the concentric tracks.
    float diffraction=pow(anisotropy,6.0);
    float wavelength=abs(sin(a-angle))*2.30+r*.78+.063*sin(r*190.)+uTilt.x*.58;
    vec3 dyeBand=.5+.5*cos(6.2831853*(wavelength+vec3(.0,.70,.38)));
    vec3 spectrum=mix(vec3(.20,.25,.37),dyeBand,.74);
    float foundation=cutTrack*diffraction*(.26+.43*groove)*(1.-smoothstep(.52,${outer},r));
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

function mountDisc(c, width, height, index) {
  const hub = index % 2 < 1 ? leftHub : rightHub
  c.translate(width * hub, height * (1 - 0.57 - (index % 5) * 0.018))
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
export function printSRDisc(c, width, height, color, seed) {
  const index = seed % 113, phase = index % 11 * 0.27
  c.save()
  c.fillStyle = '#171c22'
  c.fillRect(0, 0, width, height)
  const stripOffset = u => (u + 0.69) * width
  c.beginPath()
  c.moveTo(stripOffset(-0.18), 0); c.lineTo(stripOffset(0.09), 0)
  c.lineTo(width * 0.09, height); c.lineTo(width * -0.18, height)
  c.closePath()
  c.fillStyle = color + '65'
  c.fill()
  c.strokeStyle = '#cadbd866'
  c.lineWidth = 2
  c.stroke()
  c.save()
  c.clip()
  c.lineWidth = 1.5
  c.beginPath()
  for (let y = -width; y < height; y += 22) { c.moveTo(0, y); c.lineTo(width, y + width * 0.92) }
  c.stroke()
  c.restore()
  mountDisc(c, width, height, index)
  c.fillStyle = '#23272d'
  c.beginPath(); c.arc(0, 0, outer, 0, Math.PI * 2); c.fill()
  c.fillStyle = color + '34'
  c.fill()
  for (let n = Math.ceil(inner * groovesPerWidth); n < outer * groovesPerWidth; n++) {
    ring(c, n / groovesPerWidth, n % 5 === 0 ? '#d5e5ed41' : '#c6d7e126', 0.0018)
  }
  for (const [r, weight] of [[0.050, 0.015], [0.113, 0.0017], [inner, 0.0028], [0.539, 0.0025], [0.552, 0.002]]) ring(c, r, '#e1eeed75', weight)
  for (const side of [-1, 1]) {
    c.beginPath()
    for (let i = 0; i <= 360; i++) {
      const a = Math.PI * i / 180
      const r = 0.477 + 0.008 * Math.sin(a * 5 + phase) + side * 0.021 * Math.sin(a * 16 + phase + (side > 0 ? 0 : 0.34))
      const x = r * Math.cos(a), y = r * Math.sin(a)
      if (i === 0) c.moveTo(x, y)
      else c.lineTo(x, y)
    }
    c.strokeStyle = side > 0 ? '#cfebf5a2' : color + 'b8'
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

// The backing plate is cached by the paper inspector; turning it changes only the two reflected fans.
export function reflectSRDisc(c, width, height, color, seed, tilt, lift, isFoil = false) {
  const index = seed % 113
  c.save()
  mountDisc(c, width, height, index)
  const angle = 0.67 + (index % 11) * 0.27 * 0.19 + tilt * 1.48 - lift * 0.97
  c.beginPath(); c.arc(0, 0, outer, 0, Math.PI * 2); c.arc(0, 0, inner, 0, Math.PI * 2, true)
  if (isFoil) {
    const spectrum = c.createConicGradient(angle - .42, 0, 0)
    const lobe = [[0, '#cb84ff00'], [.022, '#d592fda9'], [.041, '#84eafb91'],
      [.063, '#bcfbb288'], [.083, '#ffe388a0'], [.106, '#fd9ad389'], [.134, '#fd9ad300']]
    for (const start of [0, .5]) for (const [stop, tone] of lobe) spectrum.addColorStop(start + stop, tone)
    spectrum.addColorStop(1, '#cb84ff00')
    c.fillStyle = spectrum
  } else {
    const fan = c.createConicGradient(angle, 0, 0)
    for (const [fraction, tone] of [[0, '#e2f4fa93'], [.022, color + '87'], [.095, '#cbdcef15'], [.25, '#02060410'],
      [.405, '#cbdcef15'], [.478, color + '87'], [.50, '#e2f4fa93'], [.522, color + '87'], [.595, '#cbdcef15'],
      [.75, '#02060410'], [.905, '#cbdcef15'], [.978, color + '87'], [1, '#e2f4fa93']]) fan.addColorStop(fraction, tone)
    c.fillStyle = fan
  }
  c.fill('evenodd')
  c.restore()
}
