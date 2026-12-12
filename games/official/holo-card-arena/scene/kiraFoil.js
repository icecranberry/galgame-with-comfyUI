// Foil stays on the registered print planes. These functions are shared by
// the front, reverse and metal stock without modifying the underlying plates.
export const kiraOptics = `
#ifndef KIRA_CLOCK
#define KIRA_CLOCK uTime
#endif
uniform float uIsFoil, uFoilSweep;

float kiraSweepMask(vec2 uv, out float slash) {
  float ripple=.025*sin(uv.y*16.-KIRA_CLOCK*14.)+.018*cos(uv.x*12.+KIRA_CLOCK*10.);
  float d=dot(uv,vec2(.62,.38))+ripple-mix(-.22,1.28,uFoilSweep);
  float sweepEnvelope=smoothstep(0.,.06,uFoilSweep)*(1.-smoothstep(.90,1.,uFoilSweep));
  slash=uIsFoil*exp(-d*d/.011)*sweepEnvelope;
  return uIsFoil*(1.-smoothstep(-.045,.045,d));
}
vec3 kiraSpectrum(float phase) {
  vec3 tones=.5+.5*cos(6.2831853*(phase+vec3(.01,.34,.68)));
  return mix(vec3(.78,.82,.91),tones,.37);
}
vec3 kiraPrism(float phase) {
  vec3 tones=.5+.5*cos(6.2831853*(phase+vec3(.00,.33,.67)));
  return pow(tones,vec3(1.18))*.92+vec3(.08);
}
vec3 kiraSlash(vec2 uv, float line) {
  float phase=uv.y*.95-uv.x*.42+sin(uv.y*17.+KIRA_CLOCK*8.)*.09+KIRA_CLOCK*.35;
  vec3 dye=.50+.50*cos(6.28318*(phase+vec3(.0,.67,.33)));
  return dye*dye*line*1.42+vec3(1.65,1.50,1.30)*pow(line,19.);
}
vec3 kiraScreen(vec3 ink, vec3 light) {
  return ink+(1.-min(ink,vec3(1.)))*clamp(light,0.,1.);
}
float kiraHash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float kiraStar(vec2 d, float radius, float aa) {
  vec2 q=abs(d)/radius;
  float shape=pow(q.x,.57)+pow(q.y,.57);
  return 1.-smoothstep(1.-aa,1.+aa,shape);
}
vec3 kiraDust(vec2 uv, vec2 grid, vec2 tilt, float time, float density, float fall) {
  vec2 p=uv*grid+vec2(0.,time*fall);
  vec2 cell=floor(p);
  float seed=kiraHash(cell);
  vec2 d=fract(p)-vec2(kiraHash(cell+15.),kiraHash(cell+31.))*.62-.19;
  float radius=.038+.060*seed;
  float aa=clamp(max(fwidth(p.x),fwidth(p.y))/radius,.02,.60);
  float wink=.36+.64*pow(.5+.5*cos(seed*47.+dot(tilt,vec2(7.,-6.))+time*.95),3.);
  return step(density,seed)*kiraStar(d,radius,aa)*wink*kiraSpectrum(seed+dot(tilt,vec2(.64,-.44)));
}
`

export function kiraInkLayout(rank) {
  const regions = rank < 2 ? [[50, 96], [716, 792]] : [[68, 116], [747, 896]]
  // Leave transparent rows between strips so filtered samples can't pick up neighboring ink.
  const gutter = 8
  let height = 0
  const strips = regions.map(([start, end]) => {
    const offset = start - height
    height += end - start + gutter
    return { start, end, offset }
  })
  // Keep the animated name glyphs separate from the stat ink.
  const start = rank < 2 ? 706 : 730, end = rank < 2 ? 786 : 813
  const nameStrip = {start, end, offset:start-height}
  return { height:height+end-start, hudHeight:height-gutter, strips, nameStrip }
}

const namePeriod = 4.8, namePass = 1.15
export function kiraNamePass(time, seed) {
  if (time <= 0) return -1
  const phase = ((time + (seed % 113)*.031) % namePeriod) / namePass
  return phase <= 1 ? phase : -1
}

function kiraInkSamples(rank) {
  const { height, strips } = kiraInkLayout(rank)
  return strips.map(({ start, end, offset }) =>
    `if(row>=${start}. && row<${end}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${offset}.)/${height}.));`).join('\n  ')
}

// A standard card can use the stat atlas during a plain limit break without carrying foil ink.
const buildKiraFront = (standard = false) => `
// The atlas packs the small, interchangeable registration and stat strips.
uniform sampler2D kiraPrint;
uniform vec2 uNameSpan;
uniform float uKiraArrival, uAscendProgress, uMaxArrival, uRevealInk, uStatPulse, uFusionFlash, uNewPulse;
vec4 newPrintLight(vec2 uv) {
  if(uNewPulse<=0. || uNewPulse>=1.) return vec4(0.);
  float axis=.57*uv.x+.43*uv.y;
  float d=(axis-mix(-.12,1.12,uNewPulse))*18.;
  float edge=1.-smoothstep(.012,.065,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
  float band=exp(-d*d);
  return vec4(mix(vec3(1.,.88,.29),vec3(.91,.96,1.),band),
    (.56*band+.43*edge)*sin(3.14159*uNewPulse));
}
vec3 ascensionLight(vec2 uv) {
  float p=uAscendProgress;
#if CARD_RANK < 2
  float statBand=smoothstep(.57,.68,uv.x)*(1.-smoothstep(.035,.085,abs(uv.y-.168)));
#else
  float statBand=1.-smoothstep(.08,.16,uv.y);
#endif
  vec3 hot=mix(vec3(1.,.73,.21),vec3(.96,.85,1.),step(uStatPulse,0.));
  vec3 hit=hot*abs(uStatPulse)*statBand*.52+vec3(.91,.83,.63)*uFusionFlash;
  if(p<=0. || p>=1.) return hit;
  float live=smoothstep(0.,.10,p)*(1.-smoothstep(.78,1.,p));
  float d=uv.y-mix(-.18,1.2,p);
  float band=exp(-d*d/.016);
  float rim=smoothstep(.82,.97,2.*max(abs(uv.x-.5),abs(uv.y-.5)));
  float streak=pow(.5+.5*cos(uv.x*106.),7.)*exp(-abs(d+.15)*6.);
  return hit+live*(vec3(1.,.77,.20)*(band*.74+streak*.31)+vec3(.98)*band*band*.48+
    mix(vec3(1.,.84,.29),vec3(.68,1.,0.),uMaxArrival)*rim*.65);
}
vec4 kiraOver(vec4 base, vec4 ink) {
  float coverage=ink.a+base.a*(1.-ink.a);
  return vec4((ink.rgb*ink.a+base.rgb*base.a*(1.-ink.a))/max(coverage,.00001),coverage);
}
vec4 kiraFrontInk(vec2 p) {
  if(uIsFoil<.5 && uRevealInk<.5) return vec4(0.);
  float row=(1.-p.y)*896.;
  vec4 ink=vec4(0.);
#if CARD_RANK < 2
  ${kiraInkSamples(0)}
#else
  ${kiraInkSamples(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${standard ? '*step(.5,uIsFoil)' : ''};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${namePeriod})/${namePass};
#if CARD_RANK < 2
    const float top=${kiraInkLayout(0).nameStrip.start}., bottom=${kiraInkLayout(0).nameStrip.end}.;
    const float offset=${kiraInkLayout(0).nameStrip.offset}., height=${kiraInkLayout(0).height}.;
#else
    const float top=${kiraInkLayout(2).nameStrip.start}., bottom=${kiraInkLayout(2).nameStrip.end}.;
    const float offset=${kiraInkLayout(2).nameStrip.offset}., height=${kiraInkLayout(2).height}.;
#endif
    if(pass<=1. && row>=top && row<bottom) {
      float x=(p.x*640.-uNameSpan.x+(row-(top+bottom)*.5)*.24)/max(1.,uNameSpan.y);
      float d=x-mix(-.42,1.42,pass);
      float band=1.-smoothstep(.11,.34,abs(d));
      if(band>0.) {
        float glyph=texture2D(kiraPrint,vec2(p.x,1.-(row-offset)/height)).a;
        vec3 dye=mix(vec3(.40,.94,1.),vec3(.76,.50,1.),smoothstep(-.20,.0,d));
        dye=mix(dye,vec3(1.,.53,.78),smoothstep(.0,.15,d));
        dye=mix(dye,vec3(1.,.96,.77),1.-smoothstep(.0,.07,abs(d+.08)));
        ink=kiraOver(ink,vec4(sRGBTransferEOTF(vec4(dye,1.)).rgb,glyph*band));
      }
    }
  }
  return ink;
}
float kiraRake(vec2 uv) {
  return dot(uv-.5,vec2(.86,.58))-dot(uTilt,vec2(.80,-.62))+.10*sin(uTime*.65);
}
float kiraArrival(vec2 uv) {
  float front=mix(-.04,1.04,uKiraArrival);
  float d=(dot(uv,vec2(.65,.35))-front)/.052;
  float edge=1.-smoothstep(.012,.18,borderDistance(uv));
  return exp(-d*d)*sin(3.14159265*uKiraArrival)*(.12+.33*edge);
}
`

export const kiraFront = buildKiraFront()
export const standardKiraFront = buildKiraFront(true)

export function rollFoilStat(card, stat, sweep) {
  const value = card[stat] ?? 0
  const normal = card[stat === 'atk' ? 'normalAtk' : 'normalHp'] ?? value
  const t = Math.max(0, Math.min(1, (sweep - 0.35) / 0.65))
  return Math.round(normal + (value - normal) * t * t * (3 - 2 * t))
}

export function clipKiraSweep(c, width, height, sweep) {
  const edge = -.10 + 1.20 * sweep
  const x = y => (edge - (1 - y) * .35) / .65 * width
  c.beginPath()
  c.moveTo(0, 0)
  c.lineTo(x(0), 0)
  c.lineTo(x(1), height)
  c.lineTo(0, height)
  c.closePath()
  c.clip()
}

export function drawKiraSlash(c, width, height, sweep) {
  if (sweep <= 0 || sweep >= 1) return
  const edge = -.10 + 1.20 * sweep
  const x = y => (edge - (1 - y) * .35) / .65 * width
  const tint = c.createLinearGradient(x(0), 0, x(1), height)
  for (const [stop, color] of [[0, '#f9d6ff'], [.24, '#e5ffff'], [.53, '#fff8d9'], [.78, '#d0e4ff'], [1, '#f9deff']]) tint.addColorStop(stop, color)
  c.save()
  c.shadowColor = '#e3d4ff'
  c.shadowBlur = 12
  c.globalAlpha *= Math.min(1, sweep * 12, (1 - sweep) * 12)
  c.strokeStyle = tint
  c.lineWidth = width * .15
  c.beginPath()
  c.moveTo(x(0), 0)
  c.lineTo(x(1), height)
  c.stroke()
  c.lineWidth = width * .017
  c.strokeStyle = '#fffafa'
  c.stroke()
  c.restore()
}

export function drawKiraStar(c, x, y, radius, color) {
  c.beginPath()
  c.moveTo(x, y - radius)
  c.quadraticCurveTo(x + radius * .16, y - radius * .16, x + radius * .75, y)
  c.quadraticCurveTo(x + radius * .16, y + radius * .16, x, y + radius)
  c.quadraticCurveTo(x - radius * .16, y + radius * .16, x - radius * .75, y)
  c.quadraticCurveTo(x - radius * .16, y - radius * .16, x, y - radius)
  c.fillStyle = color
  c.fill()
}
