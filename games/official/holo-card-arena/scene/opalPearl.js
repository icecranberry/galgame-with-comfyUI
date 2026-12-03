// The reverse, front die, rolled edge and software print use the same four interference colours.
const stones = [[255, 111, 216], [56, 242, 255], [255, 225, 90], [185, 124, 255]]

export const UR_FRAME_FLOW_RATE = 1.5

// Width is measured at half intensity. Feather is the distance from full colour
// to bare pearl, so widening it does not move the half-intensity edge.
function frameBand(center, inner, outer) {
  const radius = (inner + outer) * 0.5 * 1.5
  const halfFeather = (outer - inner) * 0.5 * 1.3
  return { center, inner: radius - halfFeather, outer: radius + halfFeather }
}
export const UR_FRAME_BANDS = [frameBand(-.041, .035, .145), frameBand(.229, .019, .093)]
const frameStops = UR_FRAME_BANDS.map(({ center, inner, outer }) =>
  `vec3(${center.toFixed(5)}, ${inner.toFixed(5)}, ${outer.toFixed(5)})`)

export function opalInk(phase, alpha = 1) {
  const step = (phase - Math.floor(phase)) * stones.length
  const index = Math.floor(step), f = step - index
  const blend = f * f * (3 - 2 * f)
  const rgb = stones[index].map((v, i) => Math.round(v + blend * (stones[(index + 1) % stones.length][i] - v)))
  return `rgba(${rgb.join(',')},${alpha})`
}

const pigments = stones.map(rgb => 'vec3(' + rgb.map(v => (v/255).toFixed(5)).join(',') + ')')
export const opalOptics = `
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${pigments[0]},${pigments[1]},f)
             : x < 2. ? mix(${pigments[1]},${pigments[2]},f)
             : x < 3. ? mix(${pigments[2]},${pigments[3]},f)
                      : mix(${pigments[3]},${pigments[0]},f);
  return sRGBTransferEOTF(vec4(stone,1.)).rgb;
}
float opalDistance(vec2 uv, vec2 tilt, float time) {
  return .71 * (uv.x + uv.y - 1.) - .76 * tilt.x - .43 * tilt.y - .085 * sin(time*.57);
}
float opalBands(vec2 uv, vec2 tilt, float time, vec3 first, vec3 second) {
  float d = opalDistance(uv,tilt,time);
  float primary = 1. - smoothstep(first.y,first.z,abs(d-first.x));
  float companion = 1. - smoothstep(second.y,second.z,abs(d-second.x));
  float viewZ = sqrt(max(.001,1.-dot(tilt,tilt)));
  vec2 towardsEdge = normalize((uv-.5)*vec2(1.,1.4)+vec2(.0001));
  float incidence = clamp(dot(normalize(vec3(towardsEdge*.74,1.)),normalize(vec3(tilt,viewZ))),0.,1.);
  float fresnel = pow(1.-incidence,3.);
  return max(primary, companion * (.79 + .21*fresnel));
}
float opalGate(vec2 uv, vec2 tilt, float time) {
  return opalBands(uv,tilt,time,vec3(-.037,.035,.145),vec3(.208,.019,.093));
}
float frontOpalGate(vec2 uv, vec2 tilt, float frameTime) {
  return opalBands(uv,tilt,frameTime,${frameStops.join(', ')});
}
`
