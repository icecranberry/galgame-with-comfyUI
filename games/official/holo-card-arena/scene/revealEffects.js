import * as T from 'three'
import { ascensionMotion, createAscensionPillar, pillarFoot } from './ascensionPillar.js'
import { CHROME_YELLOW } from './palette.js'

const vertex = `varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const echoInk = `varying vec2 vUv;uniform sampler2D plate;uniform float opacity;
void main(){vec4 ink=texture2D(plate,vUv);
  float rim=step(.48,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  float luma=dot(ink.rgb,vec3(.21,.72,.07));
  gl_FragColor=vec4(mix(vec3(.30,.16,.019),vec3(1.,.91,.59),max(luma,rim)),opacity*(.35+.65*max(ink.a,rim)));
}`
const limit = n => Math.min(1, Math.max(0, n))
const prism = [0xff48ba, 0xc3bcff, 0xffdb69, 0xaf71ff, 0xfbfcff]
const gold = [CHROME_YELLOW, 0xfff5cf, 0xffde9a, 0xfffff2, 0xc4a7ff]
const point = new T.Object3D()
const printInks = [0xffe64d, 0xccff00, 0xf4f6ff, 0x8f5cff]

function printBurst(add, rank) {
  const count = 20+rank*3
  const shards = add(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),count)
  for (let i=0;i<count;i++) shards.setColorAt(i,new T.Color(printInks[i%printInks.length]))
  const impression = add(new T.PlaneGeometry(1.72,2.40),new T.ShaderMaterial({vertexShader:vertex,
    uniforms:{progress:{value:0}},transparent:true,depthWrite:false,
    fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}))
  impression.position.z = -.10
  return t => {
    const p=limit((t-.05)/.50)
    impression.visible=p>0 && p<1
    impression.scale.setScalar(.96+.61*Math.sqrt(p))
    impression.material.uniforms.progress.value=p
    const flight=limit((t-.035)/.65)
    shards.visible=flight>0 && flight<1
    shards.material.opacity=Math.sin(flight*Math.PI)**.65
    for(let i=0;shards.visible && i<count;i++) {
      const a=i*2.39996, seed=(i*37%101)/101, r=.64+Math.sqrt(flight)*(.43+seed*.72)
      point.position.set(Math.cos(a)*r,Math.sin(a)*r*1.30,.1+seed*.52*flight)
      const size=.028+seed*.042
      point.scale.set(size,size*(i%3===0 ? 2.8 : 1.2),size)
      point.rotation.set(a,a+flight*4,a+flight*3)
      point.updateMatrix(); shards.setMatrixAt(i,point.matrix)
    }
    shards.instanceMatrix.needsUpdate=shards.visible
  }
}

function chargeBurst(add, maxed) {
  const seal=createAscensionPillar(add,maxed,{smoke:false})
  const count=24
  const shards=add(new T.OctahedronGeometry(.055),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),count)
  for(let i=0;i<count;i++) shards.setColorAt(i,new T.Color((i%2 ? prism : gold)[i%5]))
  return (t,_,height,compact) => {
    const windup=.28*limit(t/.92)
    seal.draw(windup,ascensionMotion(windup,maxed),height,compact)
    shards.material.opacity=limit(t/.19)*limit((.92-t)/.14)
    for(let i=0;i<count;i++) {
      const offset=i/count, a=offset*Math.PI*6+t*8, r=(.62+offset*.65)*(1-.46*t)
      point.position.set(r*Math.cos(a),pillarFoot+offset*(1.7+t),r*Math.sin(a))
      point.rotation.set(a,offset,a); point.scale.setScalar(.6+offset)
      point.updateMatrix(); shards.setMatrixAt(i,point.matrix)
    }
    shards.instanceMatrix.needsUpdate=true
  }
}

const prismBurstInk = `varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`

// Each active slot owns its geometry and materials. The echo borrows the card's print texture.
export function createRevealEffect(model, kind, maxed, rank, { smoke = true } = {}) {
  if (kind === 'double') {
    const root = new T.Group()
    const column = createRevealEffect(model,'ascend',maxed,rank,{smoke:false})
    const coating = createRevealEffect(model,'foil',false,rank)
    root.add(column.root,coating.root)
    return {root,draw(t,motion,height,compact){
      column.draw(t,motion,height,compact)
      coating.draw(t+.15,motion,height,compact)
    },dispose(){column.dispose();coating.dispose();root.removeFromParent()}}
  }
  const root = new T.Group(), releases = []
  function add(geometry, material, count) {
    const mesh = count ? new T.InstancedMesh(geometry, material, count) : new T.Mesh(geometry, material)
    mesh.frustumCulled = false
    root.add(mesh)
    releases.push(() => { if (count) mesh.dispose(); geometry.dispose(); material.dispose() })
    return mesh
  }
  const effect = draw => ({root,draw,dispose(){root.removeFromParent();for(const release of releases)release();root.clear()}})
  if (kind === 'new') return effect(printBurst(add,rank))
  if (kind === 'cutin') return effect(chargeBurst(add,maxed))
  const foil = kind === 'foil'
  const count = foil ? 32 : maxed ? 48 : 26
  const palette = foil ? prism : gold
  const shards = add(foil ? new T.OctahedronGeometry(1) : new T.ConeGeometry(1,2,3),
    new T.MeshStandardMaterial({metalness:foil ? .78 : .24,roughness:.21,emissive:foil ? 0x443245 : 0x685611,
      transparent:true,depthWrite:false}), count)
  for (let i=0;i<count;i++) shards.setColorAt(i,new T.Color(palette[i%palette.length]).multiplyScalar(1.45))
  const rings = foil ? [] : [0xffda52,0x8f5cff].map(color => add(new T.RingGeometry(.959,1,4),
    new T.MeshBasicMaterial({color,transparent:true,depthWrite:false,side:T.DoubleSide})))
  let pillar, echoes, ribbons, starburst
  if (foil) {
    starburst=add(new T.PlaneGeometry(3.42,3.42),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:prismBurstInk,
      uniforms:{burst:{value:0}},transparent:true,depthWrite:false}))
    starburst.position.z=.28
    const path = new T.CatmullRomCurve3([new T.Vector3(-.50,-.46,0),new T.Vector3(-.22,-.08,.14),
      new T.Vector3(.24,.14,.03),new T.Vector3(.59,.53,-.04)])
    ribbons=add(new T.TubeGeometry(path,14,.014,3,false),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),6)
    for(let i=0;i<6;i++) ribbons.setColorAt(i,new T.Color(prism[i%5]).multiplyScalar(1.8))
  } else {
    pillar = createAscensionPillar(add,maxed,{smoke})
    const surface=model.userData.surface
    echoes=[-1,1].map(()=>add(new T.PlaneGeometry(1.55,2.17),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:echoInk,
      uniforms:{plate:surface.face || surface.subject,opacity:{value:0}},transparent:true,depthWrite:false})))
  }
  // Two staggered planes of four-point stars accompany the fifth socket's cascade.
  const nova = maxed && !foil ? add(new T.PlaneGeometry(3.65,3.65),new T.ShaderMaterial({
    vertexShader:vertex, uniforms:{burst:{value:0}},transparent:true,depthWrite:false,
    fragmentShader:`varying vec2 vUv;uniform float burst;
    void main(){
      vec2 p=vUv-.5;float a=atan(p.y,p.x),r=length(p);
      float outer=exp(-abs(r-.27-.20*burst)*35.)*pow(abs(cos(8.*a)),24.);
      float inner=exp(-abs(r-.20-.16*burst)*42.)*pow(abs(sin(6.*a)),24.);
      vec3 gold=mix(vec3(1.,.73,.14),vec3(1.,.97,.79),inner);
      gl_FragColor=vec4(mix(gold,vec3(.76,.64,1.),outer*.12)*1.45,
        (outer+inner)*sin(3.14159*burst));
    }`})) : null
  if(nova) nova.position.z=.25
  function draw(t, motion, height, compact) {
    if(nova) nova.material.uniforms.burst.value=limit((t-.57)/.38)
    const flight=limit(foil ? (t-.22)/1.34 : (t-.31)/.64)
    const novaFlight=maxed && !foil ? limit((t-.58)/.36) : 0
    shards.visible=flight>0 && flight<1
    shards.material.opacity=Math.min(1,flight*12,(1-flight)*5)
    for(let i=0;shards.visible && i<count;i++) {
      const angle=i*2.39996, seed=(i*37%101)/101, side=i%2 ? 1 : -1
      if(foil) {
        const line=side*(.24+seed*.84)*flight
        point.position.set(Math.cos(angle)*(.34+flight*(.34+seed*.28))+line,
          Math.sin(angle)*(.49+flight*(.40+seed*.30))+line,.16+flight*(.21+.43*seed))
      } else if(maxed && i>=count-18) {
        const r=.48+Math.sqrt(novaFlight)*(1.02+seed*.63)
        point.position.set(Math.cos(angle)*r,Math.sin(angle)*r*1.12,.2+seed*.55*novaFlight)
      }
      else {
        const travel=(seed+flight*(1.46+.57*seed))%1
        const plume=(compact ? .80 : 1)*(.74+.38*seed+.13*travel)
        point.position.set(side*plume+.045*Math.sin(angle+flight*10),
          pillarFoot+travel*height*motion.head,-.16+.20*Math.cos(angle))
      }
      const s=(.035+seed*.054)*(maxed && !foil && i>=count-18 ? Math.sin(novaFlight*Math.PI) : 1)
      point.scale.set(s*(foil ? 1 : .52),s*(foil ? 1.7 : 2.3+3.2*seed),s*.58)
      point.rotation.set(foil ? angle+flight*4 : 0,angle+flight*6,foil ? angle+flight*2 : 0)
      point.updateMatrix(); shards.setMatrixAt(i,point.matrix)
    }
    shards.instanceMatrix.needsUpdate=shards.visible
    if(foil) {
      const impact=limit((t-.48)/.52)
      starburst.visible=impact>0 && impact<1
      starburst.material.uniforms.burst.value=impact
      ribbons.visible=shards.visible
      ribbons.material.opacity=.82*Math.sin(flight*Math.PI)
      for(let i=0;i<6;i++){
        const a=i*1.047
        point.position.set(Math.cos(a)*(.6+flight*.56),Math.sin(a)*(.86+flight*.63),.22)
        point.rotation.set(0,a*.5,-.27+a*.16); point.scale.setScalar(.18+.83*flight)
        point.updateMatrix();ribbons.setMatrixAt(i,point.matrix)
      }
      ribbons.instanceMatrix.needsUpdate=true
    } else {
      rings.forEach((ring,i)=>{
        const impact=limit((t-.285-i*.035)/.43)
        ring.visible=impact>0 && impact<1
        ring.position.z=.21-i*.04
        ring.scale.set((1.54+i*.22)*Math.sqrt(impact)+.06,(1.83+i*.25)*Math.sqrt(impact)+.08,1)
        ring.material.opacity=(1-impact)*.94
      })
      pillar.draw(t,motion,height,compact)
      const charge=limit((t-.03)/.16), crash=limit((t-.175)/.115)
      const offset=charge*(1-crash*crash)
      echoes.forEach((echo,i)=>{
        const side=i===0 ? -1 : 1
        echo.visible=offset>.001
        echo.position.set(side*.80*offset,.54*offset,.17+i*.02)
        echo.rotation.z=-side*.21*offset
        echo.material.uniforms.opacity.value=.70*offset
      })
    }
  }
  return effect(draw)
}
