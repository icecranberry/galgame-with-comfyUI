import { clipKiraSweep } from './kiraFoil.js'

// Dimensions on the 640 × 896 print die. WebGL and paper reflect the same tracks.
const cx = 320, cy = 434, hub = 44, rim = 199, pitch = 4.25
const turn = 2 * Math.PI
let tracks

function groovePath() {
  if (!tracks) {
    tracks = new Path2D()
    for (let r = hub; r <= rim; r += pitch) {
      tracks.moveTo(cx + r, cy)
      tracks.arc(cx, cy, r, 0, turn)
    }
  }
  return tracks
}

export function printSrRecord(c) {
  const bed = c.createRadialGradient(cx, cy, hub, cx, cy, rim)
  bed.addColorStop(0, '#15181e')
  bed.addColorStop(.86, '#21262e')
  bed.addColorStop(1, '#12151a')
  c.beginPath()
  c.arc(cx, cy, rim, 0, turn)
  c.fillStyle = bed
  c.fill()
  c.strokeStyle = '#69707c'
  c.lineWidth = 1
  c.stroke()
  c.strokeStyle = '#424853'
  c.lineWidth = .8
  c.stroke(groovePath())
}

export function reflectSrRecord(c, tiltX, tiltY, time, foilSweep) {
  const axis = .37 + tiltX * 2.4 - tiltY * 1.65 + .17 * time
  c.save()
  c.beginPath()
  c.arc(cx, cy, rim, 0, turn)
  c.moveTo(cx + hub, cy)
  c.arc(cx, cy, hub, 0, turn)
  c.clip('evenodd')
  const fan = c.createConicGradient(-axis, cx, cy)
  for (const start of [0, .5]) {
    for (const [offset, ink] of [[0,'#e4e8ef86'], [.022,'#d3d7dd48'], [.09,'#ffffff00'],
      [.41,'#ffffff00'], [.478,'#d3d7dd48'], [.5,'#e4e8ef86']]) fan.addColorStop(start + offset, ink)
  }
  c.fillStyle = fan
  c.fillRect(cx-rim, cy-rim, rim*2, rim*2)
  c.strokeStyle = fan
  c.lineWidth = 1.3
  c.stroke(groovePath())
  if (foilSweep > 0) {
    clipKiraSweep(c, 640, 896, foilSweep)
    const prism = c.createConicGradient(-axis, cx, cy)
    for (const start of [0, .5]) {
      for (const [offset, ink] of [[0,'#ffffff00'], [.018,'#ffcbe6'], [.04,'#9de5eb'], [.055,'#f7deb1'],
        [.076,'#c6b3ee'], [.10,'#ffffff00'], [.40,'#ffffff00'], [.424,'#c6b3ee'],
        [.445,'#f7deb1'], [.46,'#9de5eb'], [.482,'#ffcbe6'], [.5,'#ffffff00']]) prism.addColorStop(start + offset, ink)
    }
    c.strokeStyle = prism
    c.globalAlpha = .56
    c.stroke(groovePath())
  }
  c.restore()
}

export const srBackOptics = `
// q is in card widths, centered on the rotor. m.r registers the raised metal
// and m.b the six innermost bevels.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-cy/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${hub}.)*TAU/${pitch};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${hub-1}.,${hub+2}.,px)*(1.-smoothstep(${rim-2}.,${rim}.,px))
             *(1.-smoothstep(.02,.22,m.r));
  vec3 white=vec3(.95,.965,.99);
  float polish=exp(-abs(rake+.075*sin(uTime*.56))*11.);
  vec3 color=ink*(1.-.24*m.r*(1.-polish));
  color+=white*(fan*(.052+.10*groove)+peak*(.08+.17*groove))*disc;
  color+=white*((.03+.42*polish)*m.r*(.72+.28*brush)+(.055+.20*polish)*relief);
#if BACK_DETAIL == 1
  float sector=floor(atan(q.x,q.y+.000001)*6./TAU+.5);
  float ignition=pow(.5+.5*cos(TAU*(sector/6.-uTime*.32)),4.);
  color+=white*m.b*(.06+.68*ignition);
  float hex=max(abs(q.x),dot(abs(q),vec2(.5,.866)));
  color+=white*(.26*lineAt(hex-.163,.0018)+.085*lineAt(hex-.178,.001));
#endif
  if(uIsFoil>.01) {
    float slash;
    float coat=kiraSweepMask(uv,slash);
    float spread=abs(dot(radial,vec2(-sin(axis),cos(axis))));
    float phase=spread*2.20+r*1.95+uTilt.x*.53;
    vec3 spectral=.5+.5*cos(TAU*(phase+vec3(.0,.68,.36)));
    vec3 prism=mix(vec3(.58,.60,.68),spectral,.76);
    // Dispersion turns with the shoulders of the silver reflection.
    float shoulders=fan*(1.-peak);
    color+=prism*coat*disc*(.30+.70*groove)*.74*shoulders;
  }
  return color;
}
`
