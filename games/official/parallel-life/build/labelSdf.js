import createGenerator from 'webgl-sdf-generator/dist/webgl-sdf-generator.mjs'
import { LinearFilter } from 'three'

// Four glyphs share one RGBA cell. Keep the original bottom-up bytes, including meaningful
// RGB where alpha is zero, and let the scene upload the atlas as a single data texture.
const atlases = new WeakMap()
function resize(canvas, width, height) {
  let atlas = atlases.get(canvas)
  const data = new Uint8Array(width * height * 4)
  if (atlas) {
    const rowBytes = Math.min(atlas.width, width) * 4
    for (let y = 0; y < Math.min(atlas.height, height); y++) {
      const offset = y * atlas.width * 4
      data.set(atlas.data.subarray(offset, offset + rowBytes), y * width * 4)
    }
  } else {
    atlas = {}
    atlases.set(canvas, atlas)
  }
  Object.assign(atlas, { width, height, data })
  canvas.width = width
  canvas.height = height
  return atlas
}
function write(canvas, rgba, x, y, width, height, mask) {
  const atlas = atlases.get(canvas) || resize(canvas, canvas.width, canvas.height)
  for (let k = 0; k < 4; k++) {
    if (!(mask & (8 >> k))) continue
    for (let row = 0; row < height; row++) {
      let dest = ((row + y) * atlas.width + x) * 4 + k
      let source = row * width * 4 + k
      for (let col = 0; col < width; col++, dest += 4, source += 4) atlas.data[dest] = rgba[source]
    }
  }
}
export function bindLabelAtlas(texture) {
  const atlas = atlases.get(texture.image)
  if (!atlas) return
  texture.image = atlas
  texture.isDataTexture = true
  texture.flipY = false
  texture.minFilter = texture.magFilter = LinearFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
}
export default function createLabelGenerator() {
  return {
    javascript: createGenerator().javascript,
    webgl: { isSupported: () => false },
    webglUtils: { renderImageData: write, resizeWebGLCanvasWithoutClearing: resize }
  }
}
