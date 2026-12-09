import * as T from 'three'
import { clearGroup } from './materials.js'

export const runeBreakMs = 820
const tau = Math.PI * 2
const segments = 24
const repeats = 8
const inkWidth = 256
const inkHeight = 64
let tape, clasp, glint, glassPane
const iridescentStops = [[0,'#decfff'],[.19,'#b8a1ff'],[.39,'#f9e6b4'],[.53,'#fff7df'],[.72,'#d5baff'],[1,'#decfff']]

function foilLine(c,points) {
  c.beginPath()
  c.moveTo(points[0],points[1])
  for (let i=2; i<points.length; i+=2) c.lineTo(points[i],points[i+1])
  c.stroke()
}

// Translucent violet stock with pearlescent edges and offset foil glyphs.
function tapeInk() {
  if (tape) return tape
  tape = document.createElement('canvas')
  tape.width = inkWidth
  tape.height = inkHeight
  const c = tape.getContext('2d')
  const glass = c.createLinearGradient(0,0,0,64)
  for (const [at, ink] of [[0,'#f8e6ff'], [.06,'#9684cd'], [.17,'#36244edb'], [.46,'#48315cba'], [.69,'#2f184cbf'], [.89,'#6f518ac7'], [1,'#e1b9ee']])
    glass.addColorStop(at,ink)
  c.fillStyle = glass
  c.fillRect(0,0,256,64)
  const foil = c.createLinearGradient(0,0,inkWidth,0)
  for (const [at,color] of iridescentStops) foil.addColorStop(at,color)
  c.fillStyle = foil
  c.fillRect(0,4,inkWidth,2)
  c.fillRect(0,56,inkWidth,1.5)
  // Leave clear glass between strokes so the portrait can show through.
  const etchings = [
    [10,34, 22,34, 34,19, 34,45, 45,32],
    [64,35, 77,19, 89,31, 76,46, 76,30],
    [104,39, 116,25, 126,25, 117,39, 129,39],
    [151,43, 151,22, 166,34, 176,22, 176,43],
    [201,33, 212,21, 224,33, 212,45, 206,38],
    [234,38, 245,26],
  ]
  c.lineJoin = 'bevel'
  for (const [offset,ink,width] of [[1.7,'#9d64ee',4],[0,foil,3.3]]) {
    c.save()
    c.translate(0,offset)
    c.strokeStyle=ink; c.lineWidth=width
    for (const glyph of etchings) foilLine(c,glyph)
    c.restore()
  }
  return tape
}

// The clasp is pinned to the crossing while the etchings move underneath it.
const claspSize = .43, claspY = -.28, claspZ = .397
function claspInk() {
  if (clasp) return clasp
  clasp = document.createElement('canvas')
  clasp.width = clasp.height = 192
  const c = clasp.getContext('2d')
  c.translate(96,96)
  const halo = c.createRadialGradient(0,0,4,0,0,84)
  halo.addColorStop(0,'#fff2a8bd'); halo.addColorStop(.38,'#dfb5fa77'); halo.addColorStop(1,'#9a61ec00')
  c.fillStyle=halo; c.fillRect(-96,-96,192,192)
  c.strokeStyle='#ffe8b2'; c.lineWidth=2.8
  for (let i=0; i<4; i++) {
    foilLine(c,[-22,-49, 0,-69, 21,-49])
    foilLine(c,[0,-71,0,-84])
    c.rotate(Math.PI/2)
  }
  const points = [[0,-54],[42,0],[0,54],[-42,0]]
  const inks = ['#fff2ae','#b99ce6','#5f3e92','#e9ceff']
  for (let i=0; i<4; i++) {
    c.beginPath(); c.moveTo(-5,3); c.lineTo(...points[i]); c.lineTo(...points[(i+1)%4]); c.closePath()
    c.fillStyle=inks[i]; c.fill()
  }
  c.strokeStyle='#fff4cb'; c.lineWidth=3
  foilLine(c,[0,-54,42,0,0,54,-42,0,0,-54])
  c.fillStyle='#fffce6'; c.shadowColor='#ffdc71'; c.shadowBlur=10
  c.beginPath(); c.moveTo(-5,-29); c.lineTo(1,-3); c.lineTo(18,3); c.lineTo(0,8)
  c.lineTo(-5,30); c.lineTo(-10,9); c.lineTo(-27,3); c.lineTo(-11,-3); c.closePath(); c.fill()
  return clasp
}
function claspOpacity(progress,clock) {
  return (.93+.07*Math.cos(clock*1.8))*Math.max(0,1-Math.max(0,progress-.1)/.22)
}

function glintInk() {
  if (glint) return glint
  glint = document.createElement('canvas')
  glint.width = glint.height = 128
  const c = glint.getContext('2d')
  c.translate(64,64)
  const halo = c.createRadialGradient(0,0,1,0,0,61)
  halo.addColorStop(0,'#fffbe8'); halo.addColorStop(.14,'#ffe2acdc')
  halo.addColorStop(.45,'#d7aaff77'); halo.addColorStop(1,'#aa7eff00')
  c.fillStyle=halo; c.fillRect(-64,-64,128,128)
  c.fillStyle='#fff4cd'
  c.beginPath(); c.moveTo(-62,0); c.lineTo(-6,-4); c.lineTo(0,-35); c.lineTo(4,-4)
  c.lineTo(62,0); c.lineTo(6,3); c.lineTo(0,35); c.lineTo(-4,3); c.closePath(); c.fill()
  return glint
}

// Four tracking highlights meet at the clasp every cycle. They follow the
// same ellipse as the glass, so tilting or flipping the card preserves depth.
const glints = []
for (const slope of [-.49,.49]) for (const side of [-1,1]) glints.push({slope,side})
glints.push({core:true})
function placeGlints(progress,clock) {
  const phase = (clock % 3.8)/3.8
  const travel = Math.min(1,phase/.65)
  const distance = .94*(1-travel*travel)
  const depth = Math.sqrt(1-(distance/.96)**2)
  for (const light of glints) {
    if (light.core) {
      const pulse = progress ? Math.max(0,1-Math.abs(progress-.16)/.17)
        : Math.max(0,1-Math.abs(phase-.65)/.14)
      Object.assign(light,{x:0,y:claspY,z:claspZ+.012,width:.37+.4*pulse,
        height:.32+.17*pulse,angle:0,opacity:.18+.82*pulse})
      if (progress) light.opacity *= Math.max(0,1-progress/.43)
    } else {
      light.x = distance*light.side
      light.y = -.13+light.slope*light.x-.15*depth
      light.z = (light.slope>0 ? .38 : .29)*depth+.012
      light.angle = Math.atan(light.slope+.15*light.x/(.96**2*depth))
      light.width=.24; light.height=.085
      light.opacity = progress ? 0 : .93*Math.sin(Math.PI*travel)**.55
    }
  }
}

export function inspectRuneProgress(card, reduced) {
  if (card.sealed) return 0
  if (card.sealBrokenAt == null || reduced) return 1
  return Math.min(1,(performance.now()-card.sealBrokenAt)/runeBreakMs)
}

function paneInk() {
  if (glassPane) return glassPane
  glassPane = document.createElement('canvas')
  glassPane.width = inkWidth
  glassPane.height = inkHeight
  const c = glassPane.getContext('2d')
  const wash = c.createLinearGradient(0,0,inkWidth,inkHeight)
  for (const [at,ink] of [[0,'#74579155'],[.32,'#b28ed438'],[.57,'#e1c6f424'],
    [.60,'#fff0da83'],[.65,'#e8caff32'],[1,'#c4acdc18']]) wash.addColorStop(at,ink)
  c.fillStyle=wash
  c.fillRect(0,0,inkWidth,inkHeight)
  c.strokeStyle='#f9e7ff96'; c.lineWidth=2
  c.strokeRect(1,1,inkWidth-2,inkHeight-2)
  c.strokeStyle='#fff2ca66'; c.lineWidth=1
  foilLine(c,[0,0,inkWidth,inkHeight])
  return glassPane
}

// Both renderers use the same two closed loops. Split each quad along an
// alternating diagonal so its ink stays on the corresponding glass fragment.
const facets = []
for (const slope of [-.49,.49]) {
  function corner(i, side) {
    const a = i*tau/segments
    const x = .96*Math.cos(a)
    return { x, y: -.13+slope*x-.15*Math.sin(a)+side*(slope>0 ? .12 : .096), z: (slope>0 ? .38 : .29)*Math.sin(a),
      u: -i/segments*repeats, v: side>0 ? 0 : 1 }
  }
  for (let i=0; i<segments; i++) {
    const a=corner(i,1), b=corner(i+1,1), c=corner(i+1,-1), d=corner(i,-1)
    const triangles = i%2 ? [[a,b,d],[b,c,d]] : [[a,b,c],[a,c,d]]
    for (const points of triangles) {
      const center = new T.Vector3()
      for (const p of points) center.add(p)
      center.multiplyScalar(1/3)
      const distance = Math.hypot(center.x,center.z-claspZ)
      facets.push({points,center,delay:Math.min(.23,distance*.20),spin:Math.sin(facets.length*2.31)*2.4})
    }
  }
}

// Small pieces of bevelled glass straddle the rim at different depths.
// Their two facets use the same fracture timing and projection as the bands.
const bandVertexCount = facets.length*3
const glassOutlines = [
  [[-.83,.65,.13],[-.67,.78,.16],[-.56,.36,.20],[-.76,.23,.17]],
  [[.62,.23,.22],[.79,.49,.15],[.84,.14,.12],[.70,-.08,.19]],
  [[-.79,-.53,.16],[-.69,-.40,.20],[-.63,-.60,.23],[-.73,-.72,.17]],
]
for (const outline of glassOutlines) {
  const corners = outline.map(([x,y,z],i) => ({x,y,z,u:Number(i===1 || i===2),v:Number(i>=2)}))
  for (const indexes of [[0,1,2],[0,2,3]]) {
    const points = indexes.map(i=>corners[i])
    const center = new T.Vector3()
    for (const point of points) center.add(point)
    center.multiplyScalar(1/3)
    facets.push({points,center,glass:true,delay:.22,spin:Math.sin(facets.length*2.31)*2.4})
  }
}

function facetPoints(facet, progress, out) {
  const release = .16+facet.delay
  const flight = Math.max(0,(progress-release)/(1-release))
  const spread = flight*(2-flight)
  const {center,spin,points} = facet
  const sn = Math.sin(spin*spread), cs = Math.cos(spin*spread)
  const tilt = Math.cos(spin*flight*1.2)
  for (let i=0;i<3;i++) {
    const p = points[i], dx = p.x-center.x, dy = p.y-center.y
    out[i].set(center.x*(1+.42*spread)+(dx*cs-dy*sn)*tilt,
      center.y+(center.y+.23)*.55*spread-.32*flight**2+dx*sn+dy*cs,
      p.z+center.z*.85*spread+dx*Math.sin(spin*flight))
  }
}

const vertices = [new T.Vector3(),new T.Vector3(),new T.Vector3()]
const basePositions = new Float32Array(facets.flatMap(f=>f.points.flatMap(p=>[p.x,p.y,p.z])))
const uvs = new Float32Array(facets.flatMap(f=>f.points.flatMap(p=>[p.u,1-p.v])))
const fade = progress => 1-Math.max(0,(progress-.36)/.64)**1.4
function crackLight(progress,facet) {
  const age = Math.max(0,progress-facet.delay)
  return Math.min(1,age/.10)*Math.max(0,1-age/.65)
}

function createBands() {
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(basePositions.slice(),3).setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('uv',new T.BufferAttribute(uvs,2))
  const crackColors = new Float32Array(facets.length*3*4).fill(1)
  geometry.setAttribute('color',new T.BufferAttribute(crackColors,4).setUsage(T.DynamicDrawUsage))
  const map = new T.CanvasTexture(tapeInk())
  map.colorSpace = T.SRGBColorSpace
  map.wrapS = T.RepeatWrapping
  const paneMap = new T.CanvasTexture(paneInk())
  paneMap.colorSpace = T.SRGBColorSpace
  // Draw the glass behind the lettering at the points where they overlap.
  geometry.addGroup(bandVertexCount,basePositions.length/3-bandVertexCount,1)
  geometry.addGroup(0,bandVertexCount,0)
  const band = new T.Mesh(geometry,[map,paneMap].map(texture=>new T.MeshBasicMaterial({
    map:texture,side:T.DoubleSide,transparent:true,depthWrite:false,toneMapped:false,
  })))
  band.renderOrder = 5
  band.frustumCulled = false
  const cracks = new T.Mesh(geometry,new T.MeshBasicMaterial({
    color:0xffeac6,vertexColors:true,wireframe:true,transparent:true,depthWrite:false,
  }))
  cracks.renderOrder = 6
  cracks.frustumCulled = false
  const gemMap = new T.CanvasTexture(claspInk())
  gemMap.colorSpace = T.SRGBColorSpace
  const gem = new T.Mesh(new T.PlaneGeometry(claspSize,claspSize),new T.MeshBasicMaterial({
    map:gemMap,transparent:true,depthWrite:false,toneMapped:false,
  }))
  gem.position.set(0,claspY,claspZ)
  gem.renderOrder=7
  band.add(cracks,gem)
  const glintMap = new T.CanvasTexture(glintInk())
  glintMap.colorSpace = T.SRGBColorSpace
  const plane = new T.PlaneGeometry(1,1)
  for (const light of glints) {
    const gleam = new T.Mesh(plane,new T.MeshBasicMaterial({map:glintMap,transparent:true,
      side:T.DoubleSide,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}))
    gleam.renderOrder=8
    band.add(gleam)
  }
  return band
}

export function updateRuneBands(model,progress,clock) {
  let band = model.userData.rune
  if (progress >= 1) {
    if (band) {
      band.removeFromParent()
      clearGroup(band)
      delete model.userData.rune
    }
    return
  }
  if (!band) {
    band = model.userData.rune = createBands()
    model.add(band)
  }
  band.material[0].map.offset.x = clock*.12
  for (const material of band.material) material.opacity = fade(progress)
  const [cracks,gem] = band.children
  gem.material.opacity = claspOpacity(progress,clock)
  placeGlints(progress,clock)
  for (const [i,light] of glints.entries()) {
    const gleam = band.children[2+i]
    gleam.visible = light.opacity>.005
    gleam.position.set(light.x,light.y,light.z)
    gleam.rotation.z = light.angle
    gleam.scale.set(light.width,light.height,1)
    gleam.material.opacity = light.opacity
  }
  cracks.visible = progress>0
  if (!progress) return
  const attr = band.geometry.attributes.position
  const colors = band.geometry.attributes.color
  let index = 0
  for (const facet of facets) {
    facetPoints(facet,progress,vertices)
    const alpha = crackLight(progress,facet)
    for (const p of vertices) {
      colors.setW(index,alpha)
      attr.setXYZ(index++,p.x,p.y,p.z)
    }
  }
  attr.needsUpdate = true
  colors.needsUpdate = true
}

// The paper renderer projects the same textured facets either side of its card
// draw. Back-facing spans disappear behind the print and emerge at the edges.
const paperFacets = [...facets.slice(bandVertexCount/3),...facets.slice(0,bandVertexCount/3)]
let bandPattern, panePattern
export function paperRuneBands(c,width,yaw,progress,clock,front) {
  bandPattern ??= c.createPattern(tapeInk(),'repeat')
  panePattern ??= c.createPattern(paneInk(),'no-repeat')
  const cos = Math.cos(yaw), sin = Math.sin(yaw)
  c.save()
  c.scale(width/1.55,-width/1.55)
  c.globalAlpha *= fade(progress)
  for (const facet of paperFacets) {
    if ((facet.center.z*cos >= 0) !== front) continue
    facetPoints(facet,progress,vertices)
    for (const p of vertices) p.x = p.x*cos+p.z*sin
    const [a,b,d] = vertices, [s,t,r] = facet.points
    const du=(t.u-s.u)*inkWidth, dv=(t.v-s.v)*inkHeight
    const eu=(r.u-s.u)*inkWidth, ev=(r.v-s.v)*inkHeight, det=du*ev-dv*eu
    const xx=((b.x-a.x)*ev-(d.x-a.x)*dv)/det, xy=((b.y-a.y)*ev-(d.y-a.y)*dv)/det
    const yx=(du*(d.x-a.x)-eu*(b.x-a.x))/det, yy=(du*(d.y-a.y)-eu*(b.y-a.y))/det
    const path = new Path2D()
    path.moveTo(a.x,a.y); path.lineTo(b.x,b.y); path.lineTo(d.x,d.y); path.closePath()
    const pattern = facet.glass ? panePattern : bandPattern
    const u=(s.u+(facet.glass ? 0 : clock*.12))*inkWidth, v=s.v*inkHeight
    pattern.setTransform(new DOMMatrix([xx,xy,yx,yy,a.x-xx*u-yx*v,a.y-xy*u-yy*v]))
    c.fillStyle=pattern; c.fill(path)
    if (progress>0) {
      c.strokeStyle='rgba(255,234,198,'+crackLight(progress,facet)+')'
      c.lineWidth=.006; c.stroke(path)
    }
  }
  if (front && cos>0) {
    c.save()
    c.globalAlpha *= claspOpacity(progress,clock)
    c.translate(claspZ*sin,claspY)
    c.scale(cos,-1)
    c.drawImage(claspInk(),-claspSize/2,-claspSize/2,claspSize,claspSize)
    c.restore()
  }
  if (front === (cos>=0)) {
    placeGlints(progress,clock)
    c.globalCompositeOperation='lighter'
    for (const light of glints) {
      if (light.opacity<=.005) continue
      c.save()
      c.globalAlpha *= light.opacity
      c.translate(light.x*cos+light.z*sin,light.y)
      c.scale(cos,1)
      c.rotate(light.angle)
      c.drawImage(glintInk(),-light.width/2,-light.height/2,light.width,light.height)
      c.restore()
    }
  }
  c.restore()
}
