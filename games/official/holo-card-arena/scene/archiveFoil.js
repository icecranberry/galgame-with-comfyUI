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
  float phase = dot(uv-.5,vec2(.81,.62)) - dot(tilt,vec2(.93,-.46));
  float beam = exp(-phase*phase/.042);
  vec3 pearl = mix(vec3(.83,.89,.98),kiraSpectrum(phase+.58*uv.x+.17*uv.y),.38);
  vec3 fleck = kiraDust(uv,vec2(24.,33.),tilt,0.,.91,0.);
  float white = smoothstep(.62,.94,dot(ink,vec3(.213,.715,.072)));
  float coat = coverage*strength;
  ink = mix(ink,vec3(.50,.61,.79),white*thread*(.27+.58*beam)*coat);
  return kiraScreen(ink,coat*(pearl*(thread*(.036+.21*beam)+.007*beam)+fleck*(.14+.60*beam)));
}
`

// Canvas fallback uses the same physical pitch, diagonal light and fixed grains.
export function drawArchiveFoil(c, tilt, lift, back=false) {
  c.save()
  const cx=320+(tilt*.93-lift*.46)*640/.81
  const g=c.createLinearGradient(cx-156,522,cx+156,354)
  for (const [p,ink] of [[0,'#bfcedc30'],[.24,'#c8cedb48'],[.48,'#e5dcee91'],[.59,'#deedf58a'],[.78,'#d1dfeb48'],[1,'#c7cfdd30']]) g.addColorStop(p,ink)
  c.globalAlpha*=back ? .52 : .85
  c.strokeStyle=g
  c.lineWidth=1.65
  c.beginPath()
  for (let x=-900; x<1550; x+=pitch) {
    c.moveTo(x,0); c.lineTo(x+896,896)
    c.moveTo(x,0); c.lineTo(x-896,896)
  }
  c.stroke()
  for (let i=0; i<70; i++) {
    const x=(i*281+37)%640, y=(i*157+i*i*3+19)%896
    const phase=(x/640-.5)*.81+(.5-y/896)*.62-tilt*.93+lift*.46
    const band=Math.exp(-phase*phase/.042)
    if (band<.08) continue
    c.fillStyle=`rgba(231,237,249,${.2+.59*band})`
    const r=1.4+(i%5)*.43
    c.beginPath()
    c.moveTo(x,y-r*1.6); c.lineTo(x+r*.3,y-r*.3); c.lineTo(x+r,y)
    c.lineTo(x+r*.3,y+r*.3); c.lineTo(x,y+r*1.6); c.lineTo(x-r*.3,y+r*.3)
    c.lineTo(x-r,y); c.lineTo(x-r*.3,y-r*.3); c.closePath(); c.fill()
  }
  c.restore()
}
