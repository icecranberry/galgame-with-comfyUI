import * as T from 'three'
import TinySDF from '@mapbox/tiny-sdf'
import { GlyphsGeometry } from 'troika-three-text/src/GlyphsGeometry.js'
import { createTextDerivedMaterial } from 'troika-three-text/src/TextDerivedMaterial.js'

// The host disables connections and workers. Shape local CJK glyphs into an in-memory
// distance atlas and let Troika instance the board's two engraving passes on the GPU.
export class Engravings {
  constructor(parent, height) {
    this.glyphs = new Map()
    this.edge = 1024
    this.cell = 64
    this.bytes = new Uint8Array(this.edge * this.edge * 4)
    this.texture = new T.DataTexture(this.bytes, this.edge, this.edge)
    this.texture.magFilter = T.LinearFilter
    this.texture.minFilter = T.LinearMipmapLinearFilter
    this.texture.generateMipmaps = true
    this.texture.anisotropy = 4
    this.sdf = new TinySDF({
      fontSize: 44,
      buffer: 5,
      cutoff: 0.5,
      radius: 16,
      fontWeight: '800',
      fontFamily: 'ui-rounded, "Microsoft YaHei", "PingFang SC", system-ui, sans-serif',
      lang: 'zh-CN',
    })
    this.base = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, depthWrite: false })
    this.material = createTextDerivedMaterial(this.base)
    const u = this.material.uniforms
    u.uTroikaSDFTexture.value = this.texture
    u.uTroikaSDFTextureSize.value.set(this.edge, this.edge)
    u.uTroikaSDFGlyphSize.value = this.cell
    u.uTroikaSDFExponent.value = 8
    u.uTroikaTotalBounds.value.set(-10, -10, 10, 10)
    u.uTroikaClipRect.value.set(-11, -11, 11, 11)
    this.geo = new GlyphsGeometry()
    this.mesh = new T.Mesh(this.geo, this.material)
    this.mesh.rotation.x = -Math.PI / 2
    this.mesh.position.y = height
    this.mesh.renderOrder = 2
    parent.add(this.mesh)
  }
  glyph(char) {
    if (this.glyphs.has(char)) return this.glyphs.get(char)
    const g = this.sdf.draw(char)
    const index = this.glyphs.size
    const tile = Math.floor(index / 4)
    const channel = index % 4
    const col = (tile % 16) * this.cell
    const row = Math.floor(tile / 16) * this.cell
    for (let y = 0; y < Math.min(g.height, this.cell); y++) {
      for (let x = 0; x < Math.min(g.width, this.cell); x++) {
        this.bytes[((row + this.cell - 1 - y) * this.edge + col + x) * 4 + channel] =
          g.data[y * g.width + x]
      }
    }
    const info = { index, advance: g.glyphAdvance, top: g.glyphTop }
    this.glyphs.set(char, info)
    this.texture.needsUpdate = true
    return info
  }
  set(lines) {
    const bounds = [],
      indices = [],
      colors = []
    for (const { text, size, x, z, color, maxWidth } of lines) {
      const glyphs = Array.from(text).map((char) => this.glyph(char))
      const width = glyphs.reduce((sum, g) => sum + g.advance, 0)
      const scale = Math.min(size / 44, maxWidth / Math.max(1, width))
      let cursor = x - width * scale * 0.5
      const ink = new T.Color(color)
      for (const g of glyphs) {
        const left = cursor - 5 * scale
        const top = -z + (g.top + 5 - 17) * scale
        bounds.push(left, top - this.cell * scale, left + this.cell * scale, top)
        indices.push(g.index)
        colors.push(ink.r * 255, ink.g * 255, ink.b * 255)
        cursor += g.advance * scale
      }
    }
    this.geo.updateGlyphs(
      new Float32Array(bounds),
      new Float32Array(indices),
      [-8, -6, 8, 6],
      null,
      new Uint8Array(colors),
    )
  }
  dispose() {
    this.texture.dispose()
    this.base.dispose()
    this.material.dispose()
    this.geo.dispose()
    this.glyphs.clear()
  }
}
