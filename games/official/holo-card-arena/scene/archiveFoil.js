// Flat foil is printed on a fixed diamond screen. Only the angle to the studio
// light changes; the grains and both families of lines stay on the same cells.
const pitch = 25
const columns = (640 / pitch).toFixed(1)
export const archiveFoilOptics = `
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${columns};
  vec2 aa = max(fwidth(grid)*.5, vec2(.012));
  vec2 dist = abs(fract(grid + .5) - .5);
  vec2 lines = 1. - smoothstep(vec2(.040)-aa, vec2(.040)+aa, dist);
  lines = mix(lines, vec2(.08), smoothstep(vec2(.26),vec2(.52),aa));
  float thread = max(lines.x,lines.y);
  float phase = dot(uv-.5,vec2(.81,.62)) - dot(tilt,vec2(.93,-.46)) + .14*sin(uTime*.48);
  float beam = exp(-phase*phase/.085);
  float specPhase = uv.x*.88 - uv.y*.56 + dot(tilt,vec2(1.08,-.64)) + .11*uTime;
  vec3 prism = kiraPrism(specPhase + .18*(lines.x - lines.y));
  vec3 veil = kiraPrism(specPhase + .37);
  vec3 fleck = kiraDust(uv,vec2(22.,30.),tilt,uTime*.45,.88,0.);
  vec3 tintFleck = fleck * (.65 + .65*kiraPrism(uv.x*1.7 + uv.y*1.1 + uTime*.2));
  float white = smoothstep(.62,.94,dot(ink,vec3(.213,.715,.072)));
  float coat = coverage*strength;
  vec3 borderTint = mix(vec3(.78,.84,.94),prism,.45);
  ink = mix(ink,borderTint,white*thread*(.22+.26*beam)*coat);
  return kiraScreen(ink,coat*(prism*thread*(.09+.21*beam) + veil*(.032+.055*beam) + tintFleck*(.14+.32*beam)));
}
`

// Canvas fallback uses the same physical pitch, diagonal light and fixed grains.
export function drawArchiveFoil(c, tilt, lift, back=false) {
  c.save()
  const cx=320+(tilt*.93-lift*.46)*640/.81
  const stops=[[0,'#ff66c44c'],[.2,'#ffe45e50'],[.42,'#5effcb50'],[.64,'#48d9ff50'],[.84,'#ad75ff50'],[1,'#ff66c44c']]
  const wash=c.createLinearGradient(cx-260,720,cx+260,180)
  for (const [p,ink] of stops) wash.addColorStop(p,ink.slice(0,7)+(back?'0e':'16'))
  c.fillStyle=wash
  c.fillRect(0,0,640,896)
  const g=c.createLinearGradient(cx-210,610,cx+210,270)
  for (const [p,ink] of stops) g.addColorStop(p,ink)
  c.globalAlpha*=back ? .45 : .82
  c.strokeStyle=g
  c.lineWidth=1.5
  c.beginPath()
  for (let x=-900; x<1550; x+=pitch) {
    c.moveTo(x,0); c.lineTo(x+896,896)
  }
  c.stroke()
  const g2=c.createLinearGradient(cx+210,610,cx-210,270)
  for (const [p,ink] of stops) g2.addColorStop(p,ink)
  c.strokeStyle=g2
  c.beginPath()
  for (let x=-900; x<1550; x+=pitch) {
    c.moveTo(x,0); c.lineTo(x-896,896)
  }
  c.stroke()
  const palette=['#ff77d6','#ffe768','#5ff5ff','#c28fff']
  for (let i=0; i<55; i++) {
    const x=(i*281+37)%640, y=(i*157+i*i*3+19)%896
    const phase=(x/640-.5)*.81+(.5-y/896)*.62-tilt*.93+lift*.46
    const band=Math.exp(-phase*phase/.09)
    if (band<.08) continue
    c.save()
    c.globalAlpha*=.18+.34*band
    c.fillStyle=palette[i%palette.length]
    const r=1.5+(i%5)*.48
    c.beginPath()
    c.moveTo(x,y-r*1.6); c.lineTo(x+r*.3,y-r*.3); c.lineTo(x+r,y)
    c.lineTo(x+r*.3,y+r*.3); c.lineTo(x,y+r*1.6); c.lineTo(x-r*.3,y+r*.3)
    c.lineTo(x-r,y); c.lineTo(x-r*.3,y-r*.3); c.closePath(); c.fill()
    c.restore()
  }
  c.restore()
}
