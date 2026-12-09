import * as T from 'three'

// Stage coordinates. The resting card spans -1.085 to +1.085 vertically.
export const fountainFrame = {width:2.30,height:2.96}
const tau = Math.PI*2
const floorY = -1.17, tilt = -1.21, radius = 1.09, depth = .63
const count = 14, lifetime = 7.4
const glyphPaths = [
  [[-14,15, 0,-21, 15,13],[-8,4, 8,4],[0,10, 0,22]],
  [[-14,-11, 0,-22, 13,-10, 0,2, 0,21],[-11,6, 0,14, 10,6]],
  [[-11,21,-11,-19,13,-4,-11,7],[3,4,14,17]],
  [[-13,-17,0,-5,13,-17],[0,-5,0,20],[-10,0,0,10,10,0]],
]
const ringArt = [], glyphArt = []
const ringSpeed = [tau/64,-tau/46]

function trace(c,points,closed=false) {
  c.beginPath()
  c.moveTo(points[0],points[1])
  for (let i=2;i<points.length;i+=2) c.lineTo(points[i],points[i+1])
  if (closed) c.closePath()
  c.stroke()
}
function drawGlyph(c,index) {
  c.lineJoin='bevel'
  for (const [ink,width] of [['#aa51ff32',14],['#c28cff77',9],['#633f81',5.8],['#fff4cd',3]]) {
    c.strokeStyle=ink
    c.lineWidth=width
    for (const stroke of glyphPaths[index]) trace(c,stroke)
  }
}
// Bake the diffuse halo and the sharp diffraction spike separately from the
// engraved contours. They then travel and fracture on the same UVs as the ink.
function flare(c,x,y,reach) {
  c.save(); c.translate(x,y); c.scale(reach,reach)
  const halo=c.createRadialGradient(0,0,0,0,0,1)
  halo.addColorStop(0,'#fff7d6'); halo.addColorStop(.12,'#ffe9aedd')
  halo.addColorStop(.38,'#d98dff94'); halo.addColorStop(1,'#ae65ff00')
  c.fillStyle=halo; c.fillRect(-1,-1,2,2)
  c.beginPath(); c.moveTo(-1,0); c.lineTo(-.10,-.08); c.lineTo(0,-.70)
  c.lineTo(.08,-.08); c.lineTo(1,0); c.lineTo(.10,.08); c.lineTo(0,.70); c.lineTo(-.08,.08)
  c.closePath(); c.fillStyle='#fff6db'; c.fill()
  c.restore()
}
function glyph(index) {
  if (glyphArt[index]) return glyphArt[index]
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d')
  c.translate(64,64); c.scale(2,2)
  drawGlyph(c,index)
  const tip=glyphPaths[index][0]
  flare(c,tip[2],tip[3],11)
  return glyphArt[index]=canvas
}
function ring(index) {
  if (ringArt[index]) return ringArt[index]
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1024
  const c=canvas.getContext('2d')
  c.translate(512,512); c.scale(2,2)
  const outer=index===0
  const rim=outer?237:168, inner=outer?183:130
  c.beginPath(); c.arc(0,0,rim,0,tau); c.arc(0,0,inner,0,tau,true)
  c.fillStyle=outer?'#55386362':'#725a8429'; c.fill()
  for (const r of [rim,inner]) {
    const glow=c.createRadialGradient(0,0,r-13,0,0,r+13)
    glow.addColorStop(0,'#ab63fa00'); glow.addColorStop(.40,'#c887ff66')
    glow.addColorStop(.50,'#ffe4c6c9'); glow.addColorStop(.60,'#d59bff78'); glow.addColorStop(1,'#a364ff00')
    c.fillStyle=glow; c.fillRect(-256,-256,512,512)
    c.beginPath(); c.arc(0,0,r,0,tau)
    c.strokeStyle='#503963'; c.lineWidth=4.8; c.stroke()
    c.strokeStyle=outer?'#fff0be':'#f6dcff'; c.lineWidth=2.6; c.stroke()
  }
  const marks=outer?16:8
  for (let i=0;i<marks;i++) {
    c.save()
    c.translate(0,-(rim+inner)/2)
    const glyphScale = outer ? .78 : .54
    c.scale(glyphScale,glyphScale)
    drawGlyph(c,(i+index)%glyphPaths.length)
    c.restore()
    if (i%(outer?4:3)===0) flare(c,0,-(outer?rim:inner),outer?18:12)
    c.rotate(tau/marks)
  }
  if (!outer) {
    for (let i=0;i<2;i++) {
      for (const [ink,width] of [['#59436d',4],['#dfc4eb',1.7]]) {
        c.strokeStyle=ink; c.lineWidth=width
        trace(c,[0,-130,112.6,65,-112.6,65],true)
      }
      c.rotate(Math.PI)
    }
  }
  return ringArt[index]=canvas
}

// Successive launches sample the entire engraved circumference, including
// the front and rear of the print.
function sample(i,clock,out) {
  const elapsed=clock/lifetime+i/count
  const t=elapsed-Math.floor(elapsed)
  const launch=clock-t*lifetime
  const mark=(i*7+Math.floor(elapsed)*5)%16
  const angle=mark*tau/16+Math.PI/2+launch*ringSpeed[0]
  const rim=.82*Math.sin(angle)
  out.x=radius*.82*Math.cos(angle)+Math.sin(t*Math.PI)*.077*Math.sin(i+t*tau)
  out.z=depth*rim*Math.sin(tilt)
  const start=floorY+depth*rim*Math.cos(tilt)
  out.y=start+(1.43-start)*t
  out.size=.14+.052*(.5+.5*Math.sin(i*4.2))
  out.roll=.22*Math.sin(angle+t*tau)
  const shimmer=.89+.10*Math.sin(t*tau*1.5+i)
  out.alpha=shimmer*Math.min(1,t/.085)*Math.min(1,Math.max(0,(1.43-out.y)/(1.43-1.085)))
}
const particle={}
export function fountainTime(card,reduced) {
  return reduced ? 0 : (card.sealBrokenAt ?? performance.now())/1000
}

// The UVs on each shard never move. Sector boundaries pass through the
// engraved glyphs, so the actual strokes split with the ring.
function piece(points,index) {
  const x=(points[0]+points[2]+points[4])/3
  const y=(points[1]+points[3]+points[5])/3
  return {points,x,y,spin:Math.sin(index*4.1+.7)*1.4}
}
const sectors=Array.from({length:16},(_,i)=>{
  const a=i*tau/16,b=(i+1)*tau/16
  return piece([0,0,Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b)],i)
})
const halves=[piece([-1,-1,1,-1,1,1],0),piece([-1,-1,1,1,-1,1],1)]
const flight = progress => Math.max(0,(progress-.15)/.85)
const opacity = progress => 1-Math.max(0,(progress-.4)/.6)**1.3

function transformShard(shard,t,out) {
  const spread=t*(2-t)
  const angle=shard.spin*spread
  const cs=Math.cos(angle),sn=Math.sin(angle)
  out.a=cs; out.b=sn; out.c=-sn; out.d=cs
  out.e=shard.x*(1+1.1*spread)-cs*shard.x+sn*shard.y
  out.f=shard.y*(1+1.1*spread)-sn*shard.x-cs*shard.y
}
const matrix={}
function positionShards(geometry,pieces,t) {
  const attr=geometry.attributes.position
  let index=0
  for (const shard of pieces) {
    transformShard(shard,t,matrix)
    for (let j=0;j<6;j+=2) {
      const x=shard.points[j],y=shard.points[j+1]
      attr.setXYZ(index++,matrix.a*x+matrix.c*y+matrix.e,matrix.b*x+matrix.d*y+matrix.f,0)
    }
  }
  attr.needsUpdate=true
}
function geometryFor(pieces) {
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(new Float32Array(pieces.length*9),3).setUsage(T.DynamicDrawUsage))
  geo.setAttribute('uv',new T.Float32BufferAttribute(pieces.flatMap(p=>p.points.map(n=>(n+1)*.5)),2))
  positionShards(geo,pieces,0)
  return geo
}
function inkMaterial(art,anisotropy) {
  const map=new T.CanvasTexture(art)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=anisotropy
  return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,side:T.DoubleSide})
}
export function createFountain(anisotropy) {
  const root=new T.Group(), floor=new T.Group()
  floor.position.y=floorY; floor.rotation.x=tilt
  floor.scale.set(radius,depth,1)
  root.add(floor)
  const sectorsGeo=geometryFor(sectors), glyphGeo=geometryFor(halves)
  for (let i=0;i<ringSpeed.length;i++) {
    const mesh=new T.Mesh(sectorsGeo,inkMaterial(ring(i),anisotropy))
    mesh.renderOrder=2+i; mesh.frustumCulled=false
    floor.add(mesh)
  }
  const materials=glyphPaths.map((_,i)=>inkMaterial(glyph(i),anisotropy))
  for (let i=0;i<count;i++) {
    const mat=materials[i%materials.length]
    const mote=new T.Mesh(glyphGeo,i<materials.length?mat:mat.clone())
    mote.renderOrder=4; mote.frustumCulled=false
    root.add(mote)
  }
  return root
}
export function updateFountain(root,clock,progress) {
  const alpha=opacity(progress), t=flight(progress)
  const floor=root.children[0]
  if (t>0) {
    positionShards(floor.children[0].geometry,sectors,t)
    positionShards(root.children[1].geometry,halves,t)
  }
  for (const [i,mesh] of floor.children.entries()) {
    mesh.rotation.z=clock*ringSpeed[i]
    mesh.material.opacity=alpha
  }
  for (let i=0;i<count;i++) {
    sample(i,clock,particle)
    const mote=root.children[i+1]
    mote.position.set(particle.x,particle.y,particle.z)
    mote.scale.setScalar(particle.size*.5)
    mote.rotation.z=particle.roll
    mote.material.opacity=particle.alpha*alpha
  }
}
function stamp(c,art) {
  c.save(); c.scale(1,-1); c.drawImage(art,-1,-1,2,2); c.restore()
}
function drawPieces(c,art,pieces,t) {
  if (!t) { stamp(c,art); return }
  for (const shard of pieces) {
    transformShard(shard,t,matrix)
    c.save()
    c.transform(matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f)
    const p=shard.points
    c.beginPath(); c.moveTo(p[0],p[1]); c.lineTo(p[2],p[3]); c.lineTo(p[4],p[5]); c.closePath(); c.clip()
    stamp(c,art)
    c.restore()
  }
}
export function paintFountain(c,w,h,yaw,clock,progress,front) {
  const sin=Math.sin(yaw),cos=Math.cos(yaw),t=flight(progress)
  const unit=Math.min(w/fountainFrame.width,h/fountainFrame.height)
  c.save(); c.translate(w/2,h/2); c.scale(unit,-unit)
  c.globalAlpha*=opacity(progress)
  if (!front) {
    c.save(); c.translate(0,floorY); c.scale(radius,depth*Math.cos(tilt))
    for (const [i,speed] of ringSpeed.entries()) {
      c.save(); c.rotate(clock*speed); drawPieces(c,ring(i),sectors,t); c.restore()
    }
    c.restore()
  }
  for (let i=0;i<count;i++) {
    sample(i,clock,particle)
    if ((particle.x*sin+particle.z*cos>=0)!==front) continue
    c.save(); c.globalAlpha*=particle.alpha
    c.translate(particle.x,particle.y); c.rotate(particle.roll)
    c.scale(particle.size*.5,particle.size*.5)
    drawPieces(c,glyph(i%4),halves,t)
    c.restore()
  }
  c.restore()
}
