import * as T from 'three'
import { createAscensionPillar, pillarFoot } from './ascensionPillar.js'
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

// Each active slot owns its geometry and materials. The echo borrows the card's print texture.
export function createRevealEffect(model, kind, maxed) {
  const root = new T.Group(), releases = []
  function add(geometry, material, count) {
    const mesh = count ? new T.InstancedMesh(geometry, material, count) : new T.Mesh(geometry, material)
    mesh.frustumCulled = false
    root.add(mesh)
    releases.push(() => { if (count) mesh.dispose(); geometry.dispose(); material.dispose() })
    return mesh
  }
  const foil = kind === 'foil'
  const count = foil ? 32 : maxed ? 48 : 26
  const palette = foil ? prism : gold
  const shards = add(foil ? new T.OctahedronGeometry(1) : new T.ConeGeometry(1,2,3),
    new T.MeshStandardMaterial({metalness:foil ? .78 : .24,roughness:.21,emissive:foil ? 0x443245 : 0x685611,
      transparent:true,depthWrite:false}), count)
  for (let i=0;i<count;i++) shards.setColorAt(i,new T.Color(palette[i%palette.length]).multiplyScalar(1.45))
  const ring = add(new T.RingGeometry(.955,1,foil ? 44 : 4),new T.MeshBasicMaterial({
    color:foil ? 0xfcd0ff : 0xffda52, transparent:true,depthWrite:false,side:T.DoubleSide}))
  let pillar, echo, ribbons
  if (foil) {
    const path = new T.CatmullRomCurve3([new T.Vector3(-.50,-.46,0),new T.Vector3(-.22,-.08,.14),
      new T.Vector3(.24,.14,.03),new T.Vector3(.59,.53,-.04)])
    ribbons=add(new T.TubeGeometry(path,14,.014,3,false),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),6)
    for(let i=0;i<6;i++) ribbons.setColorAt(i,new T.Color(prism[i%5]).multiplyScalar(1.8))
  } else {
    pillar = createAscensionPillar(add, maxed)
    const surface=model.userData.surface
    echo=add(new T.PlaneGeometry(1.55,2.17),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:echoInk,
      uniforms:{plate:surface.face || surface.subject,opacity:{value:0}},transparent:true,depthWrite:false}))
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
    const flight=limit(foil ? (t-.18)/.81 : (t-.31)/.64)
    shards.visible=flight>0 && flight<1
    shards.material.opacity=Math.min(1,flight*12,(1-flight)*5)
    for(let i=0;shards.visible && i<count;i++) {
      const angle=i*2.39996, seed=(i*37%101)/101, side=i%2 ? 1 : -1
      if(foil) point.position.set(Math.cos(angle)*(.43+flight*(.62+seed))+.48*flight,
        Math.sin(angle)*(.64+flight*(.45+seed))+.61*flight, .14+flight*(.24+.64*seed))
      else {
        const travel=(seed+flight*(1.46+.57*seed))%1
        const plume=(compact ? .80 : 1)*(.74+.38*seed+.13*travel)
        point.position.set(side*plume+.045*Math.sin(angle+flight*10),
          pillarFoot+travel*height*motion.head,-.16+.20*Math.cos(angle))
      }
      const s=.035+seed*.054
      point.scale.set(s*(foil ? 1 : .52),s*(foil ? 1.7 : 2.3+3.2*seed),s*.58)
      point.rotation.set(foil ? angle+flight*4 : 0,angle+flight*6,foil ? angle+flight*2 : 0)
      point.updateMatrix(); shards.setMatrixAt(i,point.matrix)
    }
    shards.instanceMatrix.needsUpdate=shards.visible
    const impact=limit((t-(foil ? .54 : .28))/(foil ? .34 : .36))
    ring.visible=impact>0 && impact<1
    ring.position.set(foil ? .53 : 0,foil ? .62 : 0,.19)
    ring.scale.setScalar((foil ? .47 : 1.55)*Math.sqrt(impact)+.04)
    ring.material.opacity=(1-impact)*.92
    if(foil) {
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
      pillar.draw(t,motion,height,compact)
      const charge=limit((t-.04)/.15), crash=limit((t-.19)/.13)
      const offset=charge*(1-crash*crash)
      echo.visible=offset>.001
      echo.position.set(.69*offset,.47*offset,.19); echo.rotation.z=-.14*offset
      echo.material.uniforms.opacity.value=.80*offset
    }
  }
  function fade(fraction) {
    ring.visible=false
    if (echo) echo.visible=false
    pillar?.hide()
    if (nova) nova.visible=false
    shards.material.opacity=Math.min(shards.material.opacity,fraction)
    if (ribbons) ribbons.material.opacity=Math.min(ribbons.material.opacity,fraction)
  }
  return {root,draw,fade,dispose(){root.removeFromParent();for(const release of releases)release();root.clear()}}
}
