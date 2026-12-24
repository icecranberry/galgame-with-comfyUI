import * as T from 'three'
import { SCENERY_LAYER } from './miniatureMotion.js'

// The phone camera only pans and zooms. At a fixed viewing angle the same
// orthographic transform maps every point on the island, including its depth.
// Cache the stationary meshes once and depth-test the live pieces against them.
export class MobileBoardCache {
  constructor(renderer, scene, camera, w, h, elevation) {
    this.camera = camera
    camera.layers.set(SCENERY_LAYER)
    this.dirty = true
    this.width = w
    this.height = h
    this.fullRatio = renderer.getPixelRatio()
    this.slowFrames = 0

    // Supersample the overview for close-ups, with a fixed memory ceiling.
    const scale = Math.min(3.5, Math.sqrt(1600000 / (w * h)), renderer.capabilities.maxTextureSize / Math.max(w, h))
    const width = Math.floor(w * scale), height = Math.floor(h * scale)
    this.target = new T.WebGLRenderTarget(width, height, {
      type: renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
      depthTexture: new T.DepthTexture(width, height),
    })
    this.transform = new T.Matrix4()
    // Depth is nearest-sampled. Allow half a texel of slope on horizontal
    // surfaces so the live tile lettering and contact shadows never flicker.
    const bias = (camera.top - camera.bottom) / (2 * height * Math.tan(elevation) * (camera.far - camera.near))
    this.plane = new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms: {
          overviewToView: { value: this.transform },
          colorMap: { value: this.target.texture },
          depthMap: { value: this.target.depthTexture },
          depthBias: { value: bias },
        },
        vertexShader: `
          uniform mat4 overviewToView;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = overviewToView * vec4(position, 1.);
          }`,
        fragmentShader: `
          uniform mat4 overviewToView;
          uniform sampler2D colorMap, depthMap;
          uniform float depthBias;
          varying vec2 vUv;
          void main() {
            vec4 color = texture2D(colorMap, vUv);
            if (color.a == 0.) discard;
            gl_FragDepth = texture2D(depthMap, vUv).r + overviewToView[3].z * .5 + depthBias;
            gl_FragColor = vec4(color.rgb / color.a, color.a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            gl_FragColor.rgb *= color.a;
          }`,
      }),
    )
    this.plane.frustumCulled = false
    this.plane.renderOrder = -1
    scene.add(this.plane)
  }

  adjustResolution(renderer, time, moving) {
    // Ignore idle frames and isolated stalls. Downshift at most once during
    // a move and restore the native board resolution on the last frame.
    if (!moving) {
      this.lastMotion = null
      this.slowFrames = 0
      if (renderer.getPixelRatio() !== this.fullRatio)
        renderer.setDrawingBufferSize(this.width, this.height, this.fullRatio)
      return
    }
    if (renderer.getPixelRatio() <= 1.4) return
    this.slowFrames = this.lastMotion != null && time - this.lastMotion > 34 ? this.slowFrames + 1 : 0
    this.lastMotion = time
    if (this.slowFrames === 3) renderer.setDrawingBufferSize(this.width, this.height, 1.4)
  }

  render(renderer, scene, camera) {
    if (this.dirty) {
      renderer.setRenderTarget(this.target)
      renderer.shadowMap.needsUpdate = true
      renderer.render(scene, this.camera)
      renderer.setRenderTarget(null)
      this.dirty = false
    }
    this.transform.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      .multiply(this.camera.matrixWorld).multiply(this.camera.projectionMatrixInverse)
    // The sun and scenery are fixed. Pawns and dice carry contact shadows.
    renderer.shadowMap.needsUpdate = false
    renderer.render(scene, camera)
  }

  dispose() {
    this.plane.removeFromParent()
    this.plane.geometry.dispose()
    this.plane.material.dispose()
    this.target.dispose()
  }
}
