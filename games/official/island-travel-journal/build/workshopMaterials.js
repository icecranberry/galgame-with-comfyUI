import * as THREE from 'three'

// One pack per MiniTourScene. Finishes are neutral so a tint or baked vertex
// color can describe several objects without uploading another set of maps.
const finishes = {
  wood:  { roughness: 0.78, bumpScale: 0.008 },
  brass: { roughness: 0.54, bumpScale: 0.0022, metalness: 0.91 },
  paper: { roughness: 0.98, bumpScale: 0.0045 },
  cloth: { roughness: 0.94, bumpScale: 0.005 },
  glaze: { roughness: 0.69, bumpScale: 0.003, clearcoat: 0.27, clearcoatRoughness: 0.36 },
  glass: { roughness: 0.16, bumpScale: 0.00065, transmission: 0.94, thickness: 0.038,
    ior: 1.49, clearcoat: 0.68, clearcoatRoughness: 0.095 }
}

const sine = Float32Array.from({ length: 4096 }, (_, i) => Math.sin(Math.PI * 2 * i / 4096))
const wave = turns => sine[Math.floor(turns * 4096) & 4095]
const byte = n => Math.round(Math.max(0, Math.min(255, n)))

// A periodic lattice gives the pigment wash and the larger surface marks a
// common physical origin. Finer scratches, yarn relief and finish wear differ.
const lattice = new Float32Array(128 * 128)
let latticeSeed = 49381
for (let i = 0; i < lattice.length; i++) {
  latticeSeed = (Math.imul(latticeSeed, 1664525) + 1013904223) >>> 0
  lattice[i] = latticeSeed / 4294967296
}
function field(u, v, cols, rows) {
  const x = u * cols, y = v * rows
  const ix = Math.floor(x), iy = Math.floor(y)
  const fx = x - ix, fy = y - iy
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy)
  const l = ix & (cols - 1), r = (ix + 1) & (cols - 1)
  const t = (iy & (rows - 1)) * 128, b = ((iy + 1) & (rows - 1)) * 128
  const a = lattice[t + l] + sx * (lattice[t + r] - lattice[t + l])
  return a + sy * (lattice[b + l] + sx * (lattice[b + r] - lattice[b + l]) - a)
}

// out holds pigment RGB, roughness and height, each in its own value range.
const painters = {
  wood(u, v, wash, dust, out) {
    const drift = 0.030 * wave(u) + 0.012 * wave(2 * u + v) + 0.014 * (wash - 0.5)
    const across = v + drift
    const annual = 0.5 + 0.5 * wave(9 * across + 0.35 * wave(u + 2 * v) + 0.55 * (wash - 0.5))
    const late = annual ** 6 * (0.43 + 0.57 * field(u, v, 8, 8))
    const pores = field(u, across, 32, 128)
    const cut = Math.max(0, wave(79 * across + 0.6 * wave(2 * u)) - 0.62) * pores
    const grain = 245 + 9 * (wash - 0.5) - 18 * late - 16 * cut + 5 * dust
    out[0] = grain + 5; out[1] = grain - 1 - 2 * late; out[2] = grain - 8 - 3 * late
    out[3] = 162 + 65 * pores + 12 * late - 22 * wash
    out[4] = 136 - 38 * cut - 24 * late + 15 * (pores - 0.5) + 4 * dust
  },
  brass(u, v, wash, dust, out) {
    const polish = field(u, v + 0.003 * wave(u), 8, 128)
    const scratch = Math.max(0, wave(109 * v + 0.12 * wave(3 * u)) - 0.75) * field(u, v, 16, 8)
    const patina = Math.max(0, wash - 0.43) * (0.47 + field(u, v, 32, 32))
    const tone = 249 - 41 * patina - 11 * scratch + 3 * dust
    out[0] = tone + 2; out[1] = tone - 1; out[2] = tone - 6 + 7 * patina
    out[3] = 107 + 67 * polish + 65 * patina + 36 * scratch
    out[4] = 130 + 10 * (polish - 0.5) - 28 * scratch + 4 * dust
  },
  paper(u, v, wash, dust, out) {
    const pulp = field(u, v, 64, 64)
    const fiber = Math.max(0, field(u + 0.03 * wave(v), v, 32, 128) - 0.69)
    const tone = 247 + 10 * (wash - 0.5) - 27 * fiber + 6 * (pulp - 0.5) + 5 * dust
    out[0] = tone + 3; out[1] = tone + 1; out[2] = tone - 4
    out[3] = 218 + 28 * pulp + 7 * dust
    out[4] = 124 + 49 * fiber + 24 * (pulp - 0.5) + 15 * dust
  },
  cloth(u, v, wash, dust, out) {
    const warp = 36 * u + 0.075 * wave(3 * v)
    const weft = 32 * v + 0.075 * wave(2 * u)
    const x = 0.5 + 0.5 * wave(warp), y = 0.5 + 0.5 * wave(weft)
    const cross = (Math.floor(warp) + Math.floor(weft)) & 1
    const yarn = cross ? x * (0.65 + 0.35 * y) : y * (0.65 + 0.35 * x)
    const lint = field(u, v, 64, 64)
    const tone = 222 + 21 * yarn + 10 * wash + 4 * dust
    out[0] = tone + 4; out[1] = tone + 1; out[2] = tone - 3
    out[3] = 215 + 24 * lint + 13 * (1 - yarn)
    out[4] = 89 + 74 * yarn + 13 * (lint - 0.5) + 4 * dust
  },
  glaze(u, v, wash, dust, out) {
    const clay = field(u, v, 32, 32)
    const pin = Math.max(0, field(u, v, 128, 128) - 0.80) * 4
    const tone = 244 + 11 * (wash - 0.5) + 5 * (clay - 0.5) - 21 * pin
    out[0] = tone + 1; out[1] = tone + 2; out[2] = tone - 2
    out[3] = 128 + 77 * clay + 21 * pin + 6 * dust
    out[4] = 131 + 12 * (clay - 0.5) - 31 * pin + 4 * dust
  },
  glass(u, v, wash, dust, out) {
    const blown = wave(3 * u + 0.21 * wave(v)) * (0.4 + wash)
    const frost = field(u, v, 32, 32)
    out[0] = 249 + 2 * wash; out[1] = 253; out[2] = 252
    out[3] = 81 + 42 * frost + 16 * wash + 5 * dust
    out[4] = 127 + 10 * blown + 4 * (frost - 0.5)
  }
}

function configureMap(map, name, colorSpace = THREE.NoColorSpace) {
  map.name = name
  map.colorSpace = colorSpace
  // The canvas pigment and the linear typed arrays are painted in the same
  // row order. CanvasTexture normally flips its source; keep all three in register.
  map.flipY = false
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.minFilter = THREE.LinearMipmapLinearFilter
  map.magFilter = THREE.LinearFilter
  map.generateMipmaps = true
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}

function makeMaps(kind, size, own) {
  const count = size * size
  const canvas = typeof document !== 'undefined' ? document.createElement('canvas')
    : typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(size, size) : null
  if (canvas) canvas.width = canvas.height = size
  const context = canvas?.getContext('2d')
  const ink = context?.createImageData(size, size)
  const pigment = ink?.data ?? new Uint8Array(4 * count)
  // Three samples the green channel for roughness and red for bump. RG8 and
  // R8 keep those linear maps independent with three bytes per texel combined.
  const rough = new Uint8Array(2 * count), height = new Uint8Array(count)
  const paint = painters[kind], sample = new Float32Array(5)
  let seed = 7829
  for (let y = 0, i = 0; y < size; y++) {
    const v = y / size
    for (let x = 0; x < size; x++, i++) {
      const u = x / size
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      paint(u, v, field(u, v, 4, 4), seed / 4294967296 - 0.5, sample)
      pigment[4 * i] = byte(sample[0])
      pigment[4 * i + 1] = byte(sample[1])
      pigment[4 * i + 2] = byte(sample[2])
      pigment[4 * i + 3] = 255
      rough[2 * i + 1] = byte(sample[3])
      height[i] = byte(sample[4])
    }
  }
  const id = 'workshop/' + kind + '/' + size + '/'
  let color
  if (ink) {
    context.putImageData(ink, 0, 0)
    color = new THREE.CanvasTexture(canvas)
    function releaseBacking() {
      canvas.width = canvas.height = 0
      color.removeEventListener('dispose', releaseBacking)
    }
    color.addEventListener('dispose', releaseBacking)
  } else {
    // Non-DOM geometry tools use the same swatch bytes.
    color = new THREE.DataTexture(pigment, size, size, THREE.RGBAFormat)
  }
  return {
    map: own(configureMap(color, id + 'color', THREE.SRGBColorSpace)),
    roughnessMap: own(configureMap(new THREE.DataTexture(rough, size, size, THREE.RGFormat), id + 'roughness')),
    bumpMap: own(configureMap(new THREE.DataTexture(height, size, size, THREE.RedFormat), id + 'height'))
  }
}

/**
 * Make once for a scene. get(kind, {color, size, vertexColors, side, roughness,
 * bumpScale, metalness, clearcoat}) returns a borrowed material. Scale the
 * geometry's UVs for tiling. A newly created pack owns independent GPU resources.
 */
export function createWorkshopMaterials() {
  const maps = new Map(), surfaces = new Map(), shadows = new Map(), live = new Set()
  const transmissionTargets = new Set()
  let plane, latestTarget, disposed = false
  function own(resource) {
    live.add(resource)
    function released() {
      live.delete(resource)
      resource.removeEventListener('dispose', released)
    }
    resource.addEventListener('dispose', released)
    return resource
  }

  // Colour only: sand grains do not encode height and the dial is not a normal map.
  // The fallback remains bound until the img has decoded in the sandbox.
  function loadCoastalAlbedo(file, repeat, apply) {
    if (disposed || typeof document === 'undefined') return
    const url = './assets/ui/tidepool/' + file + '.webp'
    const texture = own(new THREE.TextureLoader().setCrossOrigin('anonymous').load(url, loaded => {
      if (apply) apply(loaded)
      else loaded.source.data = null
      apply = null
    }, undefined, () => { if (apply) texture.dispose() }))
    texture.name = url
    texture.colorSpace = THREE.SRGBColorSpace
    texture.wrapS = texture.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping
    texture.minFilter = THREE.LinearMipmapLinearFilter
    texture.magFilter = THREE.LinearFilter
    texture.anisotropy = 4
    function releaseImage() {
      apply = null
      texture.source.data = null
      texture.removeEventListener('dispose', releaseImage)
    }
    texture.addEventListener('dispose', releaseImage)
  }

  // r176 binds a transmission target per scene/camera and drops the render
  // state without disposing the targets. The island uses one view and one
  // still camera. Older hosts clone the latter for every shot. Retain just
  // the two most recently sampled targets; Three can recreate an evicted one.
  function trackTransmission(material) {
    material.onBeforeCompile = shader => {
      const uniforms = shader.uniforms
      let bound = uniforms.transmissionSamplerMap.value
      uniforms.transmissionSamplerMap = {
        get value() { return bound },
        set value(texture) {
          bound = texture
          const target = texture?.renderTarget
          if (!target || target === latestTarget || disposed) return
          latestTarget = target
          transmissionTargets.delete(target)
          transmissionTargets.add(target)
          if (transmissionTargets.size > 2) {
            const oldest = transmissionTargets.values().next().value
            transmissionTargets.delete(oldest)
            oldest.dispose()
          }
        }
      }
    }
  }

  function get(kind, options = {}) {
    if (disposed) throw new Error('Workshop materials have been released')
    if (!Object.hasOwn(finishes, kind)) throw new RangeError('Unknown workshop finish: ' + kind)
    const defaults = finishes[kind], size = options.size === 1024 ? 1024 : 512
    const color = new THREE.Color(options.color ?? 0xffffff)
    const vertexColors = options.vertexColors ?? false, side = options.side ?? THREE.FrontSide
    const roughness = options.roughness ?? defaults.roughness
    const bumpScale = options.bumpScale ?? defaults.bumpScale
    const metalness = options.metalness ?? defaults.metalness ?? 0
    const clearcoat = options.clearcoat ?? defaults.clearcoat ?? 0
    const id = kind + '/' + size
    const key = [id, color.r, color.g, color.b, vertexColors, side, roughness, bumpScale, metalness, clearcoat].join('/')
    if (!surfaces.has(key)) {
      if (!maps.has(id)) maps.set(id, makeMaps(kind, size, own))
      const parameters = { ...maps.get(id), color, vertexColors, side, roughness, bumpScale, metalness }
      const material = defaults.transmission || clearcoat
        ? new THREE.MeshPhysicalMaterial({ ...defaults, ...parameters, clearcoat })
        : new THREE.MeshStandardMaterial(parameters)
      if (material.transmission) trackTransmission(material)
      material.name = 'workshop/' + id
      surfaces.set(key, own(material))
    }
    return surfaces.get(key)
  }

  // Place the returned mesh just above the receiver. Geometry and material
  // are shared across equal footprints regardless of their physical dimensions.
  function contactShadow(width, depth, opacity = 0.22, shape = 'oval') {
    if (disposed) throw new Error('Workshop materials have been released')
    plane ||= own(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2))
    const box = shape === 'box', key = [box, opacity].join('/')
    if (!shadows.has(key)) {
      const material = new THREE.ShaderMaterial({
        name: 'workshop/contact',
        uniforms: { box: { value: Number(box) }, strength: { value: opacity } },
        transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
        vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `
          varying vec2 vUv; uniform float box, strength;
          void main() {
            vec2 q = abs(vUv * 2. - 1.);
            float sd = length(max(q - vec2(.84), 0.)) + min(max(q.x,q.y) - .84, 0.) + .84;
            float radius = mix(length(q), sd, box);
            gl_FragColor = vec4(.034,.040,.030,strength * (1.-smoothstep(mix(.43,.82,box),1.,radius)));
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`
      })
      shadows.set(key, own(material))
    }
    const mesh = new THREE.Mesh(plane, shadows.get(key))
    mesh.name = '工坊 · 接触影'
    mesh.scale.set(width, 1, depth)
    return mesh
  }

  function dispose() {
    if (disposed) return
    disposed = true
    // MiniTourScene also collects attached resources. A previously dispatched
    // dispose event already removed that resource from this set.
    for (const resource of live) resource.dispose()
    for (const target of transmissionTargets) target.dispose()
    transmissionTargets.clear()
    maps.clear(); surfaces.clear(); shadows.clear()
    plane = latestTarget = null
  }
  return { get, loadCoastalAlbedo, contactShadow, dispose }
}
