import * as T from 'three'
import { ssrStarPlates } from './ssrIridescence.js'
import { createKiraHud, drawKiraBackStamp, makeCanvas, rarity, seedFor } from './print.js'
import { clamp, lines, mesh, slab } from './materials.js'
import { cardStockGeometry } from './cardStockGeometry.js'
import { cardVertex, fullArtFragment, standardFragment } from './frontMaterials.js'
import { makeEditionMachiningMap, makeUrMachiningMap } from './backPrint.js'
import { finishBevel, createBackMaskTexture, createBackMaterial } from './backMaterial.js'
import { urBezelEtching, urBezelPlate } from './urBezel.js'
import { UR_SUBJECT_DEPTH } from './urRegistration.js'
import { packCut as CUT, packWidth as PACK_W, sealCurl, zipLift } from './packTear.js'

function printTexture(canvas, prints, hasAlpha = false) {
  const texture = new T.CanvasTexture(canvas)
  // Filtering transparent ink before unpremultiplying keeps the neighboring clear pixels
  // from dimming thin lettering or darkening the edge of a cutout.
  texture.colorSpace = hasAlpha ? T.NoColorSpace : T.SRGBColorSpace
  texture.premultiplyAlpha = hasAlpha
  texture.anisotropy = prints.anisotropy || 1
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  return texture
}

function keepSheet(holder, sheet) {
  const previous = holder.userData.cancelPrint
  holder.userData.cancelPrint = () => { previous?.(); sheet.dispose() }
}

export function printedTexture(holder, prints, kind, data, width = 1024) {
  let texture
  const sheet = prints.sheet(kind, data, width, () => { if (texture) texture.needsUpdate = true })
  keepSheet(holder, sheet)
  texture = printTexture(sheet.canvas, prints)
  return texture
}

export function createCardBacks(prints, maxAnisotropy) {
  const backs = new Map()
  const time = { value: 0 }
  const stamp = makeCanvas(232, 44)
  const ink = stamp.getContext('2d')
  ink.scale(2, 2)
  drawKiraBackStamp(ink)
  const kiraBack = printTexture(stamp, prints, true)
  return {
    time,
    material(data, width, fullDetail) {
      const rank = data.mystery ? 0 : rarity(data)
      const { canvas } = prints.sheet('back', data, rank >= 3 ? width : Math.min(width, 2048))
      let back = backs.get(rank)
      if (back?.baseMap.value.image !== canvas) {
        const texture = printTexture(canvas, prints)
        if (rank >= 3) texture.anisotropy = maxAnisotropy
        texture.userData.sharedCardBack = true
        if (back) {
          back.baseMap.value.dispose()
          back.baseMap.value = texture
        } else {
          const tooling = rank === 4 ? makeUrMachiningMap() : rank >= 2 ? makeEditionMachiningMap(rank) : null
          back = {
            baseMap: { value: texture },
            mask: createBackMaskTexture(prints.backMask(rank), texture.anisotropy),
            machining: tooling ? createBackMaskTexture(tooling, texture.anisotropy) : null,
            materials: [],
          }
          if (rank === 3) {
            back.mask.userData.sharedCardBack = true
            back.machining.userData.sharedCardBack = true
          }
          backs.set(rank, back)
        }
      }
      const detail = Number(rank >= 2 && fullDetail)
      let material = back.materials[detail]
      if (!material) {
        material = createBackMaterial(back.baseMap, back.mask, kiraBack, rank, time, detail, back.machining)
        material.userData.sharedCardBack = true
        back.materials[detail] = material
      }
      return material
    },
    dispose() {
      for (const { baseMap, mask, machining, materials } of backs.values()) {
        for (const material of materials) material?.dispose()
        baseMap.value.dispose()
        mask.dispose()
        machining?.dispose()
      }
      backs.clear()
      kiraBack.dispose()
    },
  }
}

let starTextures, bezelTexture, bezelEtching
function frontMaterial(body, prints, data, rank, width, sweep, frontSheet) {
  const uniforms = {
    uTime: { value: 0 },
    uRarityLevel: { value: rank },
    flash: { value: 0 },
    uSkillSweep: { value: 0 },
    uSkillWeight: { value: 1 },
    seed: { value: seedFor(data.id) % 113 },
    coating: { value: data.coating || 0 },
    uIsFoil: { value: Number(!data.mystery && !!data.isFoil) },
    uFoilSweep: { value: sweep },
    uStatPulse: { value: 0 }, uFusionFlash: { value: 0 },
    uAscendProgress: { value: 0 }, uMaxArrival: { value: Number(!!data.isMaxBreakNow) },
    uRevealInk: { value: Number(!!data.revealInk) },
    uNameSpan: { value: new T.Vector2(0,1) },
    uKiraArrival: { value: 0 }, uNewPulse: { value: 0 },
    kiraPrint: { value: null },
  }
  if (uniforms.uIsFoil.value || data.revealInk) {
    const hud = createKiraHud(data, rank, width, sweep)
    uniforms.uNameSpan.value.fromArray(hud.nameSpan)
    const texture = printTexture(hud.canvas, prints, true)
    uniforms.kiraPrint.value = texture
    body.userData.paintFoil = (value, frame) => {
      if (hud.paint(value, frame)) texture.needsUpdate = true
    }
  }
  if (rank < 2) {
    if (data.mystery) uniforms.face = prints.cardBacks.material(data, width, false).uniforms.baseMap
    else {
      const sheet = frontSheet ?? prints.sheet('webgl-front', data, width, () => {
        uniforms.face.value.needsUpdate = true
        if (uniforms.spotPlate) uniforms.spotPlate.value.needsUpdate = true
      })
      keepSheet(body, sheet)
      uniforms.face = { value: printTexture(sheet.canvas, prints) }
      if (sheet.spotPlate) uniforms.spotPlate = { value: printTexture(sheet.spotPlate, prints, true) }
    }
  } else {
    const textures = []
    const accent = new T.Color()
    const sheet = frontSheet ?? prints.sheet('layers', data, width, () => {
      for (const texture of textures) texture.needsUpdate = true
      accent.set(sheet.layers.accentColor)
      if (rank === 4 && sheet.layers.featureCenter) {
        const { x, y, rx, ry } = sheet.layers.featureCenter
        uniforms.uFeatureCenter.value.set(x,1-y,rx,ry)
      }
      if (rank >= 3) uniforms.uSeparateSubject.value = Number(sheet.layers.hasSubject)
    })
    keepSheet(body, sheet)
    const add = (name, canvas, hasAlpha) => {
      const texture = printTexture(canvas, prints, hasAlpha)
      textures.push(texture)
      uniforms[name] = { value: texture }
    }
    accent.set(sheet.layers.accentColor)
    uniforms.accent = { value: accent }
    add('hud', sheet.layers.hud, true)
    add('subject', sheet.layers.subject, true)
    if (rank >= 3) {
      add('scenePrint', sheet.layers.scene)
      uniforms.uSeparateSubject = { value: Number(sheet.layers.hasSubject) }
    }
    if (rank === 3) {
      add('ssrRegistration', sheet.layers.ssrGuide, true)
      starTextures ??= ssrStarPlates().map(plate => {
        const texture = printTexture(plate, prints, true)
        texture.wrapS = texture.wrapT = T.RepeatWrapping
        return texture
      })
      uniforms.ssrFirstStars = { value: starTextures[0].clone() }
      uniforms.ssrSecondStars = { value: starTextures[1].clone() }
    }
    if (rank === 4) {
      const face = sheet.layers.featureCenter || { x:.50, y:.30, rx:.082, ry:.057 }
      uniforms.uFeatureCenter = { value: new T.Vector4(face.x,1-face.y,face.rx,face.ry) }
      add('subjectFoil', sheet.layers.subjectFoil, true)
      // Independently disposable handles share a single static die plate on the GPU.
      bezelTexture ??= printTexture(urBezelPlate(), prints, true)
      uniforms.bezelPrint = { value: bezelTexture.clone() }
      bezelEtching ??= printTexture(urBezelEtching(), prints, true)
      uniforms.bezelEtching = { value: bezelEtching.clone() }
    }
  }
  return new T.ShaderMaterial({
    name: ['Printed Card','Printed Card','Printed Card','Champagne Violet Relief','Holographic Diffraction Foil'][rank],
    defines: { CARD_RANK: rank },
    uniforms,
    vertexShader: cardVertex,
    fragmentShader: rank < 2 ? standardFragment : fullArtFragment,
  })
}

export function HoloCard3D(prints, data = {}, {
  printWidth = prints.detailWidth, backFacing = false, fullBack = true, sweep = 1, foilCue = false, frontSheet,
} = {}) {
  const body = new T.Group(), w = 1.55, h = 2.17, r = 0.065
  const rank = data.mystery ? 0 : rarity(data)
  const stockFinish = rank === 0 ? { color: 0x25272c, metalness: 0, roughness: 0.93 }
    : rank === 1 ? { color: 0x798696, metalness: 0.76, roughness: 0.46 }
    : { color: 0xd9dee7, metalness: 0.83, roughness: 0.37 }
  const stock = new T.MeshPhysicalMaterial({
    ...stockFinish,
    clearcoat: rank === 0 ? 0 : 0.33,
    clearcoatRoughness: 0.32,
    iridescence: rank === 3 ? 0.56 : 0,
    iridescenceIOR: 1.42, iridescenceThicknessRange: [150, 465],
  })
  const { face, rim } = cardStockGeometry(w, h, r)
  // The shadow-map bias is comparable to the width of the bevel. Cast the
  // silhouette onto the table without letting the rim shadow its own reflection.
  mesh(body, rim, stock).castShadow = true
  const front = frontMaterial(body, prints, data, rank, printWidth, sweep, frontSheet)
  const { uIsFoil, uFoilSweep } = front.uniforms
  if (rank >= 2 || uIsFoil.value) finishBevel(stock, front.uniforms, rank, w, h)
  if (rank === 4) {
    // Independently drawn layers share the same texture handles and animation clock.
    const depths = [-0.045, 0, UR_SUBJECT_DEPTH, 0.042]
    const names = ['Scene', 'Bezel', 'Character Glints', 'Foreground and HUD']
    depths.forEach((depth, layer) => {
      const material = layer === 0 ? front : new T.ShaderMaterial({
        vertexShader: front.vertexShader, fragmentShader: front.fragmentShader, uniforms: front.uniforms,
        transparent: true, depthWrite: false,
      })
      material.name = 'UR ' + names[layer]
      material.defines = { CARD_RANK: 4, UR_LAYER: layer, UR_DEPTH: depth.toFixed(3) }
      mesh(body, face, material, 0, 0, depth).castShadow = layer === 1
    })
  } else mesh(body, face, front).castShadow = true
  const back = mesh(body, face, stock)
  back.quaternion.set(0, 1, 0, 0)
  back.castShadow = true
  function mountBack() {
    back.material = prints.cardBacks.material(data, printWidth, fullBack)
    back.onBeforeRender = () => {
      const material = back.material
      material.uniforms.uIsFoil.value = uIsFoil.value
      material.uniforms.uFoilSweep.value = uFoilSweep.value
      material.uniforms.uFoilCue.value = Number(foilCue)
      material.uniformsNeedUpdate = true
    }
  }
  // Interactive cards submit both faces on their opening frame, before a flip.
  if (!fullBack && !backFacing && !data.mystery) body.userData.mountBack = mountBack
  else mountBack()
  body.userData.surface = front.uniforms
  body.userData.card = data
  return body
}

export function setCardFoilSweep(model, progress) {
  const sweep = model?.userData.surface.uFoilSweep
  if (!sweep || sweep.value === progress) return
  sweep.value = progress
  model.userData.paintFoil?.(progress)
}

const eye = new T.Vector3()
const localEye = new T.Vector3()
export function updateHolo(group, time, camera) {
  camera.getWorldPosition(eye)
  group.traverseVisible(node => {
    const data = node.userData
    if (data.surface) {
      const u=data.surface
      const settledArchive = u.uRarityLevel.value === 0 && u.uFoilSweep.value >= 1 && !(u.uKiraArrival.value > 0 && u.uKiraArrival.value < 1)
      u.uTime.value = settledArchive ? 0 : time
    }
    // Table cards normally stay front-facing. Use their lightweight reverse if exposed.
    if (data.mountBack && node.worldToLocal(localEye.copy(eye)).z < 0) {
      data.mountBack()
      delete data.mountBack
    }
  })
}

const PACK_H = 3.31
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
export const packSealPoints = [foilPoint(0, CUT, 1), foilPoint(1, CUT, 1), foilPoint(0.5, 1, 1), foilPoint(0.5, 0, 1)]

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
  const points = [], indices = [], columns = []
  function run(samples) {
    const first = points.length / 3
    for (const [u, v] of samples) {
      points.push(...foilPoint(u,v,1), ...foilPoint(u,v,-1))
      if (start === CUT) columns.push(u, u)
    }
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
      if (start === CUT) columns.push(i / 129, i / 129)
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
  if (columns.length) geometry.userData.sealColumns = columns
  return geometry
}

export function animatePackSeal(strip) {
  const crown = PACK_H / 2, sealHeight = PACK_H * (1 - CUT)
  const shapes = strip.children.map(({ geometry }) => {
    const position = geometry.getAttribute('position'), uv = geometry.getAttribute('uv')
    const base = position.array.slice()
    const columns = geometry.userData.sealColumns ?? Float32Array.from({ length: position.count }, (_, i) => {
      if (uv) return position.getZ(i) > 0 ? uv.getX(i) : 1 - uv.getX(i)
      return position.getX(i) / PACK_W + 0.5
    })
    return { geometry, position, base, columns }
  })
  let start = 0, end = 0
  return (tear) => {
    if (tear.start === start && tear.end === end) return
    start = tear.start
    end = tear.end
    for (const { geometry, position, base, columns } of shapes) {
      for (let i = 0; i < position.count; i++) {
        const lift = zipLift(columns[i], tear)
        const y = base[i * 3 + 1] - crown, z = base[i * 3 + 2]
        // Bend around the crimped top so the torn lip curls up toward the player.
        const angle = sealCurl(lift, clamp(-y / sealHeight, 0, 1))
        const cos = Math.cos(angle), sin = Math.sin(angle)
        position.setY(i, crown + y * cos + z * sin + lift * PACK_W * 0.14)
        position.setZ(i, z * cos - y * sin + lift * PACK_W * 0.035)
      }
      position.needsUpdate = true
      if (geometry.getAttribute('normal')) geometry.computeVertexNormals()
    }
  }
}

let packShellTemplates

export function BoosterPack3D(prints, series) {
  const pack = new T.Group(), lower = new T.Group(), strip = new T.Group()
  pack.add(lower, strip)
  const map = printedTexture(pack, prints, 'pack', { seriesId: series })
  const foil = new T.MeshPhysicalMaterial({
    map, color: 0xffffff, metalness: 0.47, roughness: 0.31, clearcoat: 0.79, clearcoatRoughness: 0.22,
    iridescence: 0.28, iridescenceIOR: 1.48, iridescenceThicknessRange: [170, 455],
  })
  const seal = new T.MeshPhysicalMaterial({ map, color: 0xffffff, metalness: 0.27, roughness: 0.34, clearcoat: 0.46, emissive: 0x2a1e00, emissiveIntensity: 0.42 })
  const silver = new T.MeshPhysicalMaterial({
    color: 0xc4ccd7, metalness: 0.89, roughness: 0.31, clearcoat: 0.3, side: T.DoubleSide,
  })
  const graphite = new T.MeshStandardMaterial({ color: 0x272c31, metalness: 0.74, roughness: 0.3 })
  // All series share the same shape. Keep the templates offstage so each pack
  // owns its disposable buffers and the front seal can deform independently.
  packShellTemplates ??= [[0, CUT], [CUT, 1]].map(([start, end]) => ({
    front: wrapper(start, end, 1),
    back: wrapper(start, end, -1),
    edge: foldedEdges(start, end),
  }))
  for (const [index, [part, material]] of [[lower, foil], [strip, seal]].entries()) {
    const { front, back, edge } = packShellTemplates[index]
    const shell = mesh(part, front.clone(), material)
    shell.castShadow = true
    mesh(part, back.clone(), silver)
    mesh(part, edge.clone(), silver)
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
    lines(lineV > 0.5 ? strip : lower, marks, lineV > 0.5 ? 0xd49b00 : 0x697382, 0.44)
  }
  // The fin seam is bonded to the reverse; the detached top exposes its own silver edge.
  slab(lower, 0.145, 2.55, 0.018, 0.015, graphite, 0.17, -0.09, -0.206, 0.006)
  return { pack, lower, strip }
}
