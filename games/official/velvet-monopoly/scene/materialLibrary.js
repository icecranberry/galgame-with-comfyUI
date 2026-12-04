import * as T from 'three'
import grass from '../web/assets/materials/grass.webp'
import cliff from '../web/assets/materials/cliff.webp'
import pavers from '../web/assets/materials/pavers.webp'
import roof from '../web/assets/materials/roof.webp'
import plaster from '../web/assets/materials/plaster.webp'
import windows from '../web/assets/materials/windows.webp'
import roundel from '../web/assets/materials/garden-roundel.webp'

// esbuild embeds each image as a data URI. A sandboxed game has an opaque origin
// and cannot upload a texture loaded from the host's URL or fetch an asset.
export const materialArt = { grass, cliff, pavers, roof, plaster, windows, roundel }

// Keep the hand-painted brushwork while the landscape sits below the candy
// district colours. Surface relief is always derived from the original art.
export function landscapeAlbedo(key, img) {
  const grade = key === 'grass' ? ['#a0c17b', 0.47] : key === 'cliff' ? ['#b9a79d', 0.5] : null
  if (!grade) return img
  const canvas = document.createElement('canvas')
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight
  const g = canvas.getContext('2d')
  g.drawImage(img, 0, 0)
  g.globalAlpha = grade[1]
  g.fillStyle = grade[0]
  g.fillRect(0, 0, canvas.width, canvas.height)
  return canvas
}

const surfaces = {
  grass: { fallback: '#8cbb72', roughness: 0.91, bumpScale: 0.025 },
  cliff: { fallback: '#b49378', roughness: 0.86, bumpScale: 0.065 },
  pavers: { fallback: '#e6d5b8', roughness: 0.68, bumpScale: 0.025 },
  roundel: { fallback: '#f4dfb4', roughness: 0.66, clearcoat: 0.18 },
  roof: { fallback: '#e3d6c8', roughness: 0.46, bumpScale: 0.021, clearcoat: 0.34 },
  plaster: { fallback: '#fff0d8', roughness: 0.78, bumpScale: 0.008 },
  windows: {
    fallback: '#ffe5ac',
    roughness: 0.23,
    clearcoat: 0.7,
    emissive: '#ffc680',
    emissiveIntensity: 0.28,
  },
}

function swatch(color) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 2
  const g = canvas.getContext('2d')
  g.fillStyle = color
  g.fillRect(0, 0, 2, 2)
  return canvas
}

function texture(image, colorSpace, anisotropy, name, key) {
  const map = new T.CanvasTexture(image)
  map.name = name
  map.wrapS = ['grass', 'plaster', 'cliff'].includes(key) ? T.MirroredRepeatWrapping : T.RepeatWrapping
  map.wrapT = ['grass', 'plaster'].includes(key) ? T.MirroredRepeatWrapping : T.RepeatWrapping
  if (key === 'windows' || key === 'roundel') map.wrapS = map.wrapT = T.ClampToEdgeWrapping
  map.colorSpace = colorSpace
  map.anisotropy = anisotropy
  return map
}

function relief(image) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = Math.min(256, image.naturalWidth, image.naturalHeight)
  const g = canvas.getContext('2d', { willReadFrequently: true })
  g.drawImage(image, 0, 0, canvas.width, canvas.height)
  const pixels = g.getImageData(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < pixels.data.length; i += 4) {
    const luma = 0.2126 * pixels.data[i] + 0.7152 * pixels.data[i + 1] + 0.0722 * pixels.data[i + 2]
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = luma
  }
  g.putImageData(pixels, 0, 0)
  return canvas
}

export class MaterialLibrary {
  constructor(anisotropy, draw) {
    this.maps = {}
    this.images = []
    for (const [name, src] of Object.entries(materialArt)) {
      const spec = surfaces[name]
      const color = texture(swatch(spec.fallback), T.SRGBColorSpace, anisotropy, 'Painted ' + name, name)
      const bump = spec.bumpScale
        ? texture(swatch('#808080'), T.NoColorSpace, anisotropy, 'Relief ' + name, name)
        : null
      this.maps[name] = { color, bump }
      const img = new Image()
      this.images.push(img)
      img.onload = () => {
        // WebGL2 texture storage is immutable. The decoded art has a new extent,
        // so release the tiny stand-in before allocating the full-resolution image.
        color.dispose()
        color.source = new T.Source(landscapeAlbedo(name, img))
        color.needsUpdate = true
        if (bump) {
          bump.dispose()
          bump.source = new T.Source(relief(img))
          bump.needsUpdate = true
        }
        draw()
      }
      img.src = src
    }
  }
  material(name, tint, options) {
    const { fallback, ...spec } = surfaces[name]
    const { color, bump } = this.maps[name]
    const params = { ...spec, ...options, color: tint, map: color }
    if (bump) params.bumpMap = bump
    if (name === 'windows') params.emissiveMap = color
    const m = params.clearcoat
      ? new T.MeshPhysicalMaterial({ clearcoatRoughness: 0.25, ...params })
      : new T.MeshStandardMaterial(params)
    m.name = 'Island ' + name
    return m
  }
  dispose() {
    this.images.forEach((img) => {
      img.onload = null
    })
    this.images.length = 0
    for (const { color, bump } of Object.values(this.maps)) {
      color.dispose()
      bump?.dispose()
    }
    this.maps = {}
  }
}
