import * as T from 'three'

const ramp = (t, start, end) => Math.max(0, Math.min(1, (t-start)/(end-start)))
const smooth = t => t*t*(3-2*t)
export const pillarFoot = -1.19

// All heights are measured from the seal on the table; the card moves independently.
export function ascensionMotion(t, maxed) {
  const charge = smooth(ramp(t,.02,.29))
  const launch = ramp(t,.285,.54)
  const second = maxed ? ramp(t,.58,.815) : 0
  const release = smooth(ramp(t,.80,.95))
  const strength = smooth(ramp(t,.285,.38))*(1-release)
  const head = launch*launch*(2.35-1.35*launch)
  const aftershock = Math.sin(second*Math.PI)
  return {
    charge, head, second, aftershock, release, strength,
    pilot: smooth(ramp(t,.22,.38)),
    tail: .96*release*release,
    spread: .57+.43*smooth(ramp(t,.32,.54))+.23*aftershock,
    exposure: smooth(ramp(t,.035,.25))*(1-release),
    lift: -.065*charge*(1-smooth(ramp(t,.285,.37)))+
      (.34*smooth(ramp(t,.30,.49))+.11*aftershock)*(1-smooth(ramp(t,.69,.95))),
  }
}

const vertex = `varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`

// The shell opens from a pointed leading edge. A helical ridge on its surface
// crosses the front, slips around the side, and climbs out past the viewport.
const shellVertex = `
uniform float head, spread, clock;
varying vec2 inkUV;
void main(){
  inkUV=uv;
  vec3 p=position;
  float h=uv.y;
  float endCap=mix(.07,1.,smoothstep(0.,.15,1.-h));
  float flute=1.+.045*sin(uv.x*37.7-h*8.+clock*13.);
  float waist=.90+.13*exp(-h*9.)+.09*h;
  p.xz*=endCap*spread*flute*waist;
  p.y=(p.y+.5)*head;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`
const shellInk = `
uniform float head, tail, clock, strength, second, overdrive;
varying vec2 inkUV;
void main(){
  float y=inkUV.y*head, angle=6.2831853*inkUV.x;
  float front=head-y;
  float side=abs(sin(angle)), middle=1.-side;
  float crest=exp(-front*38.);
  float twist=.5+.5*cos(2.*angle-10.*y+clock*18.);
  float braid=pow(twist,13.);
  float grooves=pow(.5+.5*cos(angle*15.+.6*sin(y*14.-clock*26.)),8.);
  float rising=pow(.5+.5*cos(y*24.-clock*44.+angle*2.),5.);
  float secondFront=exp(-abs(y-second)*18.)*overdrive;
  float core=pow(middle,2.);
  float a=(.16+.53*core+.29*braid+.28*grooves*(.22+.78*rising)+.48*crest+.32*secondFront)
    *smoothstep(tail-.045,tail+.045,y)*strength;
  vec3 amber=vec3(1.0,.48,.045);
  vec3 violet=vec3(.43,.22,1.);
  vec3 dye=mix(amber,violet,smoothstep(.75,.98,side)*(.14+.18*braid));
  vec3 col=mix(dye,vec3(1.,.96,.73),clamp(core+.58*braid+.8*crest+secondFront,0.,1.));
  gl_FragColor=vec4(col*(.89+.37*braid+.62*crest),clamp(a,0.,.96));
}`
const wakeInk = `
uniform float clock, pilot, head, tail, exposure, strength, second, overdrive, smokeOpacity;
varying vec2 inkUV;
void main(){
  float x=(inkUV.x-.5)*2., h=inkUV.y;
  float halo=1.-smoothstep(.22,1.,abs(x));
  float sky=halo*smoothstep(0.,.12,h)*exposure;
  sky*=mix(.48,1.,strength)*exp(-max(h-head,0.)*2.3);
  // The outriders have different speeds and lengths; their bright tips all travel upward.
  float lane=floor(inkUV.x*56.);
  float seed=fract(sin(lane*41.73)*437.12);
  float tick=fract(h*(2.7+seed*1.6)-clock*(1.25+seed*2.3)+seed*7.);
  float hair=1.-smoothstep(.018,.095,abs(fract(inkUV.x*56.)-.5));
  float trail=hair*pow(tick,8.)*smoothstep(.20,.39,abs(x))*halo*2.1;
  float reach=(1.-smoothstep(head,head+.065,h))*smoothstep(tail-.06,tail+.06,h);
  float pin=exp(-abs(x)*175.)*(1.-smoothstep(pilot-.025,pilot,h))*exposure;
  // At maximum level a second pair of jets peels out from the common foot.
  float jetAxis=.20+.42*pow(h,.73);
  float jet=exp(-abs(abs(x)-jetAxis)*140.)*(1.-smoothstep(second,second+.055,h));
  float light=clamp(trail*reach*strength+pin*(1.-.70*strength)+jet*overdrive,0.,1.);
  float smoke=smokeOpacity*.82*sky;
  vec3 dark=mix(vec3(.031,.018,.062),vec3(.17,.115,.038),halo*.55);
  float alpha=smoke+light*(1.-smoke);
  vec3 col=mix(dark*smoke,vec3(1.,.86,.38),light);
  gl_FragColor=vec4(col/max(alpha,.001),alpha);
}`
const sealInk = `
uniform float clock, charge, strength, overdrive, release;
varying vec2 inkUV;
void main(){
  vec2 p=inkUV*2.-1.;
  float r=length(p), a=atan(p.y,p.x);
  float hot=exp(-r*r*12.);
  float trace=exp(-abs(r-.54)*130.)+.75*exp(-abs(r-.61)*160.);
  float teeth=pow(.5+.5*cos(40.*a-clock*6.),8.)*smoothstep(.63,.66,r)*(1.-smoothstep(.70,.73,r));
  float shock=clamp((clock-.29)/.32,0.,1.);
  float wave=exp(-abs(r-mix(.24,.98,shock))*72.)*(1.-shock)*step(.29,clock);
  float ignite=charge*(1.-release);
  float alpha=clamp((.66*trace+teeth+hot*.83)*ignite+wave*strength*2.,0.,1.);
  vec3 col=mix(vec3(.96,.61,.12),vec3(1.,.99,.77),hot+min(wave,.65));
  col=mix(col,vec3(.62,.42,1.),teeth*.34);
  gl_FragColor=vec4(col*(1.+strength*.28+overdrive*.30),alpha);
}`

export function createAscensionPillar(add, maxed, { smoke = true } = {}) {
  const uniforms = Object.fromEntries(['clock','charge','head','tail','pilot','second','exposure','strength','spread','release','overdrive'].map(k=>[k,{value:0}]))
  uniforms.smokeOpacity = {value:Number(smoke)}
  function ink(fragmentShader, vertexShader = vertex) {
    return new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false})
  }
  const wake = add(new T.PlaneGeometry(1,1),ink(wakeInk))
  const shell = add(new T.CylinderGeometry(1,1,1,40,22,true),ink(shellInk,shellVertex))
  const seal = add(new T.PlaneGeometry(1,1),ink(sealInk))
  seal.position.set(0,pillarFoot,.12)
  const hoops = Array.from({length:maxed ? 3 : 2},(_,i)=>{
    const mesh=add(new T.TorusGeometry(1,.024,6,72),new T.MeshBasicMaterial({
      color:i===1 ? 0xffc800 : 0xffe797,transparent:true,depthWrite:false
    }))
    mesh.rotation.x=1.32
    return mesh
  })
  function draw(t, motion, height, compact) {
    uniforms.clock.value=t
    for(const key of ['charge','head','tail','pilot','second','exposure','strength','spread','release']) uniforms[key].value=motion[key]
    uniforms.overdrive.value=motion.aftershock
    const radius=(maxed ? 1.13 : 1.00)*(compact ? .52 : 1)
    uniforms.smokeOpacity.value = Number(smoke && !compact)
    shell.position.set(0,pillarFoot,-.61)
    shell.scale.set(radius,height,.38)
    shell.visible=motion.head>.001 && motion.strength>.001
    const margin=.68
    wake.position.set(0,pillarFoot+(height-margin)/2,-.99)
    wake.scale.set(compact ? 1.52 : radius*5.7,height+margin,1)
    wake.visible=motion.exposure>.001
    const footprint=radius*(2.85*motion.charge+.52*motion.strength+.28*motion.aftershock)
    const sealWidth = compact ? Math.min(1.52,footprint) : footprint
    seal.scale.set(sealWidth,sealWidth*.235,1)
    hoops.forEach((hoop,i)=>{
      const launch=[.285,.423,.62][i]
      const climb=ramp(t,launch,launch+(i===2 ? .20 : .30))
      hoop.visible=climb>0 && climb<1
      if(!hoop.visible) return
      const width=radius*(.46+.75*Math.sin(climb*1.9))
      hoop.position.set(0,pillarFoot+height*climb*climb,-.45)
      hoop.scale.set(width,width*.73,width)
      hoop.material.opacity=Math.min(1,climb*8,(1-climb)*5)*.86
    })
  }
  function hide() { for(const mesh of [wake,shell,seal,...hoops]) mesh.visible=false }
  return {draw,hide}
}
