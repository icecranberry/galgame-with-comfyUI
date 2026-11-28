import * as T from 'three'

// The color, height and roughness share the same grain. Lighting can follow a scratch or a wood pore.
const surfaces = {
  hinoki: { rgb: [198, 145, 90], rough: 0.5, relief: 0.03 },
  bamboo: { rgb: [223, 185, 125], rough: 0.53, relief: 0.012 },
  brass: { rgb: [191, 153, 90], rough: 0.36, relief: 0.009, metal: 0.83 },
  iron: { rgb: [68, 77, 76], rough: 0.45, relief: 0.012, metal: 0.75 },
  linen: { rgb: [215, 205, 185], rough: 0.93, relief: 0.025 },
  paper: { rgb: [243, 228, 193], rough: 0.88, relief: 0.012 },
  glaze: { rgb: [218, 213, 181], rough: 0.27, relief: 0.011 },
  glass: { rgb: [227, 238, 224], rough: 0.13, relief: 0.002 }
}
const TAU = Math.PI * 2
function canvas(n) {
  const c = document.createElement('canvas')
  c.width = c.height = n
  return c
}
function channel(canvas, data, srgb) {
  canvas.getContext('2d').putImageData(data, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  if (srgb) map.colorSpace = T.SRGBColorSpace
  return map
}
function grain(kind, x, y, fine) {
  const u = x / 512,
    v = y / 512
  if (kind === 'hinoki' || kind === 'bamboo') {
    const flow = 1.13 * Math.sin(TAU * u) + 0.62 * Math.sin(TAU * (u + v)) + 0.35 * Math.sin(TAU * (2 * u - v))
    const vein = Math.sin(TAU * v * (kind === 'hinoki' ? 23 : 38) + flow)
    return (
      0.12 * Math.sin(TAU * v * 3 + 0.5 * flow) -
      (kind === 'hinoki' ? 0.39 : 0.28) * Math.pow(0.5 + 0.5 * vein, 7) +
      0.09 * Math.sin(TAU * 79 * v + flow * 2) +
      0.16 * fine
    )
  }
  if (kind === 'brass' || kind === 'iron') {
    const brush = Math.sin(TAU * (y * 0.29 + u * 2)) * Math.sin(TAU * (y * 0.053 + u))
    const score = Math.cos(TAU * (v * 117 + 0.08 * Math.sin(TAU * u * 2))) > 0.987 ? -0.4 : 0
    return brush * 0.19 + fine * 0.12 + score + 0.09 * Math.sin(TAU * (u - v))
  }
  if (kind === 'linen') {
    const warp = Math.cos((TAU * x) / 5.12),
      weft = Math.cos((TAU * y) / 6.4)
    return 0.46 * warp + 0.41 * weft + 0.2 * warp * weft + 0.16 * fine
  }
  const cloud = Math.sin(TAU * (u * 3 + v)) * Math.cos(TAU * (v * 4 - u))
  if (kind === 'glaze') return cloud * 0.22 + (fine > 0.975 ? -0.8 : 0.14 * fine) + 0.1 * Math.cos(TAU * v * 17)
  if (kind === 'glass') return 0.13 * cloud + 0.08 * fine
  return (
    0.23 * fine +
    cloud * 0.13 +
    (Math.sin(TAU * (u * 34 + v * 22) + Math.sin(TAU * v * 5) * 1.6) > 0.985 ? 0.28 : 0)
  )
}
function makeMaps(kind) {
  const spec = surfaces[kind],
    n = 512
  const canvases = [canvas(n), canvas(n), canvas(n)]
  const [color, height, roughness] = canvases.map((c) => c.getContext('2d').createImageData(n, n))
  let seed = 0x36ba412
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const micro = (seed / 4294967296) * 2 - 1,
        h = grain(kind, x, y, micro),
        i = (y * n + x) * 4
      for (let k = 0; k < 3; k++) {
        color.data[i + k] = spec.rgb[k] * (1 + h * (kind === 'glass' ? 0.09 : 0.26)) + micro * 1.5
        height.data[i + k] = 128 + 95 * h
        roughness.data[i + k] = Math.max(8, Math.min(249, (spec.rough + h * 0.12 + micro * 0.022) * 255))
      }
      color.data[i + 3] = height.data[i + 3] = roughness.data[i + 3] = 255
    }
  return {
    map: channel(canvases[0], color, true),
    bumpMap: channel(canvases[1], height, false),
    roughnessMap: channel(canvases[2], roughness, false)
  }
}
export function createAtelierMaterials(renderer) {
  const generated = new Map(),
    materials = new Set()
  const make = (surface, options = {}) => {
    if (!generated.has(surface)) {
      const maps = makeMaps(surface)
      Object.values(maps).forEach((t) => {
        t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
      })
      generated.set(surface, maps)
    }
    const spec = surfaces[surface]
    const material = new T.MeshPhysicalMaterial({
      ...generated.get(surface),
      color: 0xffffff,
      roughness: 1,
      metalness: spec.metal || 0,
      bumpScale: spec.relief,
      envMapIntensity: 0.85,
      ...options
    })
    materials.add(material)
    return material
  }
  const wood = make('hinoki', { clearcoat: 0.2, clearcoatRoughness: 0.46 })
  const bamboo = make('bamboo'),
    brass = make('brass'),
    iron = make('iron')
  const aged = make('brass', { color: 0x95795d, roughness: 1.24 })
  const lacquer = make('glaze', { color: 0xa63c32, clearcoat: 0.72, clearcoatRoughness: 0.2 })
  const ink = make('iron', { color: 0x766c62, metalness: 0.42, clearcoat: 0.26 })
  const indigo = make('linen', { color: 0x3a4b60 }),
    paper = make('paper')
  const ceramic = make('glaze', { clearcoat: 0.9, clearcoatRoughness: 0.13 })
  const lens = make('glass', {
    color: 0x91b9a8,
    transmission: 0.73,
    ior: 1.48,
    thickness: 0.13,
    clearcoat: 1,
    clearcoatRoughness: 0.08
  })
  return {
    make,
    wood,
    bamboo,
    brass,
    aged,
    iron,
    ink,
    lacquer,
    indigo,
    paper,
    ceramic,
    lens,
    collect(usedMaterials, usedTextures) {
      for (const m of materials) usedMaterials.add(m)
      for (const maps of generated.values()) for (const map of Object.values(maps)) usedTextures.add(map)
      materials.clear()
      generated.clear()
    }
  }
}

export function createContactShade() {
  const c = canvas(128),
    ctx = c.getContext('2d'),
    gradient = ctx.createRadialGradient(64, 64, 2, 64, 64, 64)
  for (const [p, a] of [
    [0, 0.66],
    [0.25, 0.54],
    [0.52, 0.27],
    [0.81, 0.065],
    [1, 0]
  ])
    gradient.addColorStop(p, 'rgba(48,32,25,' + a + ')')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  return new T.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -1
  })
}
