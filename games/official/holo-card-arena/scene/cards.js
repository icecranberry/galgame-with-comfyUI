import * as T from 'three'
import { rarity, seedFor } from './print.js'
import { lines, mesh, roundedShape, slab } from './materials.js'

const vertex = [
  'varying vec2 printUV; varying vec3 viewNormal; varying vec3 toEye;',
  'void main(){',
  '  printUV=uv;',
  '  vec4 point= modelViewMatrix*vec4(position,1.0);',
  '  viewNormal=normalize(normalMatrix*normal);',
  '  toEye=normalize(-point.xyz);',
  '  gl_Position=projectionMatrix*point;',
  '}',
].join('\n')

const fragment = [
  'uniform sampler2D face;',
  'uniform float grade, time, maxBreak, pending, seed, flash;',
  'varying vec2 printUV; varying vec3 viewNormal; varying vec3 toEye;',
  'float hash(vec2 p){return fract(sin(dot(p,vec2(41.39,19.73))+seed)*18243.795);}',
  'vec3 spectrum(float p){return .50+.50*cos(6.283185*(p+vec3(.0,.34,.67)));}',
  'float ridge(float x,float width){return 1.-smoothstep(0.,width,abs(fract(x)-.5));}',
  'void main(){',
  '  vec2 uv=printUV; vec3 n=normalize(viewNormal), eye=normalize(toEye);',
  '  vec3 color=texture2D(face,uv).rgb;',
  '  float rim=pow(1.-clamp(dot(n,eye),0.,1.),1.55);',
  '  float margin=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));',
  '  float cutEdge=1.-smoothstep(.006,.021,margin);',
  '  float artWindow=smoothstep(.337,.389,uv.y)*(1.-smoothstep(.915,.962,uv.y));',
  '  float portrait=1.-smoothstep(.54,1.14,length((uv-vec2(.51,.738))/vec2(.34,.225)));',
  '  float eyeLine=smoothstep(.58,.72,uv.y)*(1.-smoothstep(.84,.96,uv.y));',
  '  float offCenter=smoothstep(.07,.23,uv.x)*(1.-smoothstep(.77,.93,uv.x));',
  '  float faceSafe=artWindow*(1.-max(.975*portrait,.44*eyeLine*offCenter));',
  '  float lean=n.x*.68-n.y*.42+eye.x*.23; float t=time*.076;',
  '  float plane=uv.x*1.13+uv.y*.64+lean;',
  '  float band=ridge(plane*.93-t,.13);',
  '  vec2 lattice=uv*vec2(19.,27.);vec2 inside=fract(lattice);',
  '  float tile=hash(floor(lattice)+vec2(step(1.-inside.x,inside.y)*.47));',
  '  float edgeThread=ridge(uv.x*86.+uv.y*26.,.14);',
  '  float rolled=ridge(uv.y*244.+uv.x*15.,.23);',
  '  float satin=.30+.25*sin(lean*6.+plane*2.1);',
  '  float coated=step(.9,grade);',
  '  color+=vec3(.52,.66,.78)*coated*(cutEdge*(satin+rolled*.20)+band*.11*faceSafe);',
  '  if(grade>1.5){',
  '    float stamp=(ridge(uv.x*7.+uv.y*3.4,.033)+ridge(uv.x*7.+uv.y*3.4+.10,.017))*.65;',
  '    float screen=pow(max(0.,sin(uv.x*285.)*cos(uv.y*326.)),4.);',
  '    vec3 spot=mix(vec3(.06,.91,.93),vec3(.61,.17,1.),.5+.5*sin(plane*7.+lean*4.));',
  '    color+=spot*faceSafe*(.055+stamp*.74+screen*.105)*(band*.83+.31+rim*.42);',
  '  }',
  '  if(grade>2.5){',
  '    float ice=ridge(plane*1.8-t+tile*.23,.19);',
  '    vec3 foil=spectrum(plane*.89+tile*.32+t);',
  '    color+=foil*(faceSafe*(ice*(.19+tile*.39)+band*.36+edgeThread*.034)+cutEdge*(.28+.70*band));',
  '  }',
  '  if(grade>3.5){',
  '    float curve=sin(uv.y*6.+lean*3.+t)*.16;',
  '    float arc=ridge(plane*.87+curve+t*.64,.19);',
  '    color+=spectrum(plane*1.54+curve+t*.62)*(faceSafe*(arc*.86+rim*.24+.075)+cutEdge*(arc*.76+.30));',
  '  }',
  '  vec2 sparkGrid=uv*vec2(65.,91.);vec2 delta=fract(sparkGrid)-.5;',
  '  float glint=step(.968,hash(floor(sparkGrid)))*pow(max(0.,cos(plane*7.+tile*9.+time*1.22)),16.);',
  '  float crossGlow=exp(-abs(delta.x)*32.-abs(delta.y)*4.)+exp(-abs(delta.y)*32.-abs(delta.x)*4.);',
  '  color+=mix(vec3(.82,.91,1.),spectrum(plane+t),step(1.9,grade))*maxBreak*glint*crossGlow*(faceSafe+cutEdge)*2.3;',
  '  color+=mix(vec3(.76,.86,.94),spectrum(plane+t),step(1.9,grade))*flash*(cutEdge*.68+faceSafe*(band+.09));',
  '  float scan=ridge(uv.y*.99+time*.27,.020);',
  '  color+=pending*artWindow*vec3(.01,.85,.93)*scan*(1.-.55*portrait);',
  '  gl_FragColor=vec4(color,1.);',
  '  #include <tonemapping_fragment>',
  '  #include <colorspace_fragment>',
  '}',
].join('\n')

export function printedTexture(holder, prints, kind, data, width = 1024) {
  let texture
  const sheet = prints.sheet(kind, data, width, () => { if (texture) texture.needsUpdate = true })
  texture = new T.CanvasTexture(sheet.canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = prints.anisotropy || 1
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  const previous = holder.userData.cancelPrint
  holder.userData.cancelPrint = () => { previous?.(); sheet.dispose() }
  return texture
}
function surface(w, h, r) {
  const geometry = new T.ShapeGeometry(roundedShape(w, h, r), 16)
  const position = geometry.attributes.position, uv = geometry.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5)
  return geometry
}
function raisedFoilFrame(w, h, r, metal) {
  const shape = roundedShape(w, h, r)
  const inner = new T.Path(roundedShape(w - 0.031, h - 0.031, r - 0.012).getPoints(15).reverse())
  shape.holes.push(inner)
  const ring = new T.ExtrudeGeometry(shape, {
    depth: 0.0022, bevelEnabled: true, bevelSize: 0.0013, bevelThickness: 0.0013, bevelSegments: 3, curveSegments: 12,
  })
  const rim = new T.Mesh(ring, metal)
  rim.position.z = 0.021
  return rim
}
export function HoloCard3D(prints, data = {}, { small = false, hidden = false } = {}) {
  const body = new T.Group(), w = 1.55, h = 2.17, r = 0.065
  const rank = data.mystery ? 0 : rarity(data)
  const grade = Math.max(rank, data.coating ? Math.min(4, data.coating + 2) : 0)
  const stock = new T.MeshPhysicalMaterial({
    color: rank === 0 ? 0xaeb4bf : 0xd9dee7,
    metalness: rank === 0 ? 0.59 : 0.94, roughness: rank === 0 ? 0.40 : 0.25,
    clearcoat: 0.45, clearcoatRoughness: 0.22, iridescence: grade >= 2 ? 0.69 : 0,
    iridescenceIOR: 1.42, iridescenceThicknessRange: [150, 465],
  })
  slab(body, w - 0.009, h - 0.009, 0.030, r, stock, 0, 0, 0, 0.0046)
  const print = printedTexture(body, prints, data.mystery ? 'hidden' : 'front', data)
  const front = new T.ShaderMaterial({
    uniforms: {
      face: { value: print }, grade: { value: grade }, time: { value: 0 }, flash: { value: 0 },
      maxBreak: { value: data.breaks >= 4 ? 1 : 0 }, pending: { value: data.artStatus === 'pending' ? 1 : 0 },
      seed: { value: seedFor(data.id) % 113 },
    },
    vertexShader: vertex, fragmentShader: fragment,
  })
  const faceGeometry = surface(w - 0.006, h - 0.006, r)
  mesh(body, faceGeometry, front, 0, 0, 0.020)
  if (rank === 3) body.add(raisedFoilFrame(w - 0.005, h - 0.005, r, stock))
  const backPrint = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })
  const back = mesh(body, faceGeometry, backPrint, 0, 0, -0.020)
  back.rotation.y = Math.PI
  function mountBack() {
    backPrint.map = data.mystery ? print : printedTexture(body, prints, hidden ? 'hidden' : 'back', data)
    backPrint.needsUpdate = true
  }
  if (small && !hidden && !data.mystery) {
    // Shelf and combat cards normally show only the front. Allocate the full-size reverse
    // when its side actually comes into view, at the same print resolution as inspection.
    const localEye = new T.Vector3()
    back.onBeforeRender = (_renderer, _scene, camera) => {
      camera.getWorldPosition(localEye)
      if (body.worldToLocal(localEye).z < 0) { mountBack(); back.onBeforeRender = () => {} }
    }
  } else mountBack()
  body.userData.surface = front.uniforms
  body.userData.card = data
  return body
}
export function updateHolo(group, time) {
  group.traverse(node => { if (node.userData.surface) node.userData.surface.time.value = time })
}

const PACK_W = 2.18, PACK_H = 3.31, CUT = 0.894
function tooth(u, count) { return 1 - Math.abs((u * count % 1) * 2 - 1) }
function foilPoint(u, v, side) {
  const a = u * 2 - 1, b = v * 2 - 1
  const notch = Math.max(0, 1 - Math.abs(v - CUT) / 0.014)
  const x = a * (PACK_W * 0.5 - 0.021 * (1 - b * b) - notch * 0.048)
  const edge = Math.min(v, 1 - v)
  const toothEnd = v === 1 ? tooth(u, 43) * 0.045 : v === 0 ? -tooth(u, 43) * 0.032 : 0
  const tear = Math.max(0, 1 - Math.abs(v - CUT) / 0.012) * (tooth(u, 28) * 0.023 + Math.sin(u * 14) * 0.010)
  const y = b * PACK_H * 0.5 + toothEnd + tear
  const cushion = Math.pow(Math.max(0, Math.sin(Math.PI * u) * Math.sin(Math.PI * v)), 0.57)
  const central = 1 - Math.min(1, Math.exp(-edge * 27))
  const crease = Math.exp(-Math.pow((Math.abs(a) - 0.76 - 0.092 * Math.sin(9 * v + side)) * 14, 2)) * 0.044
  const diagonal = Math.exp(-Math.pow((Math.abs(a) - 0.48 - 0.38 * Math.cos(5 * v)) * 19, 2)) * 0.028
  const sideFold = Math.sin(v * 58 + Math.cos(a * 19)) * Math.pow(Math.abs(a), 2.7) * 0.018
  const crimp = Math.max(0, 1 - edge / 0.084)
  const grooves = 0.008 * Math.cos(u * Math.PI * 108)
  const z = 0.025 + crimp * grooves + (1 - crimp) * (cushion * 0.201 - (crease + diagonal - sideFold) * central)
  return [x, y, side * Math.max(0.012, z)]
}
function wrapper(start, end, side) {
  const sx = 129, sy = Math.max(10, Math.round((end - start) * 94)), positions = [], uv = [], indices = []
  for (let j = 0; j <= sy; j++) {
    for (let i = 0; i <= sx; i++) {
      const u = i / sx, v = start + (end - start) * j / sy
      positions.push(...foilPoint(u, v, side))
      uv.push(side > 0 ? u : 1 - u, v)
    }
  }
  for (let j = 0; j < sy; j++) {
    for (let i = 0; i < sx; i++) {
      const a = j * (sx + 1) + i, b = a + 1, c = a + sx + 1, d = c + 1
      if (side > 0) indices.push(a,b,c, b,d,c)
      else indices.push(a,c,b, b,c,d)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
function foldedEdges(start, end) {
  const points = [], indices = []
  function run(samples) {
    const first = points.length / 3
    samples.forEach(([u, v]) => points.push(...foilPoint(u,v,1), ...foilPoint(u,v,-1)))
    for (let i = 0; i + 1 < samples.length; i++) {
      const j = first + i * 2
      indices.push(j,j+1,j+2, j+1,j+3,j+2)
    }
  }
  for (const u of [0,1]) run(Array.from({length:65}, (_,i) => [u, start + (end-start)*i/64]))
  // The tear line is an opening, with separate folded foil lips on either side.
  for (const v of [start,end]) {
    if (v !== CUT) run(Array.from({length:130}, (_,i) => [i/129,v]))
  }
  const intoBag = end === CUT ? -1 : 1
  for (const side of [1,-1]) {
    const first = points.length / 3
    for (let i = 0; i <= 129; i++) {
      const [x,y,z] = foilPoint(i / 129, CUT, side)
      points.push(x,y,z, x,y + intoBag * 0.045,z * 0.83)
      if (i < 129) {
        const j = first + i * 2
        indices.push(j,j+1,j+2, j+1,j+3,j+2)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
export function BoosterPack3D(prints, series) {
  const pack = new T.Group(), lower = new T.Group(), strip = new T.Group()
  pack.add(lower, strip)
  const map = printedTexture(pack, prints, 'pack', { seriesId: series })
  const foil = new T.MeshPhysicalMaterial({
    map, color: 0xffffff, metalness: 0.47, roughness: 0.31, clearcoat: 0.79, clearcoatRoughness: 0.22,
    iridescence: 0.28, iridescenceIOR: 1.48, iridescenceThicknessRange: [170, 455],
  })
  const seal = new T.MeshPhysicalMaterial({ map, color: 0xffffff, metalness: 0.27, roughness: 0.34, clearcoat: 0.46, emissive: 0x1b2200, emissiveIntensity: 0.42 })
  const silver = new T.MeshPhysicalMaterial({
    color: 0xc4ccd7, metalness: 0.89, roughness: 0.31, clearcoat: 0.3, side: T.DoubleSide,
  })
  const graphite = new T.MeshStandardMaterial({ color: 0x272c31, metalness: 0.74, roughness: 0.3 })
  for (const [part, start, end, material] of [[lower,0,CUT,foil],[strip,CUT,1,seal]]) {
    const shell = mesh(part, wrapper(start, end, 1), material)
    shell.castShadow = true
    mesh(part, wrapper(start, end, -1), silver)
    mesh(part, foldedEdges(start, end), silver)
  }
  slab(lower, 1.93, 0.026, 0.16, 0.011, graphite, 0, 1.18, 0, 0.003)
  for (const lineV of [0.033,0.963]) {
    const marks = []
    for (let i = 0; i < 54; i++) {
      const u = (i + 0.5) / 54
      const p = foilPoint(u, lineV - 0.026, 1), q = foilPoint(u, lineV + 0.025, 1)
      p[2] += 0.002; q[2] += 0.002
      marks.push([p,q])
    }
    lines(lineV > 0.5 ? strip : lower, marks, lineV > 0.5 ? 0xa2ce12 : 0x697382, 0.44)
  }
  // The fin seam is bonded to the reverse; the detached top exposes its own silver edge.
  slab(lower, 0.145, 2.55, 0.018, 0.015, graphite, 0.17, -0.09, -0.206, 0.006)
  return { pack, lower, strip }
}
