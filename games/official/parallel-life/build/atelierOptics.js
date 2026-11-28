import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

export const LAMP_LAYER = 1
const finishShader = {
  uniforms: {
    tDiffuse: { value: null },
    glow: { value: null },
    gain: { value: 0 }
  },
  vertexShader:
    'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse,glow;uniform float gain;varying vec2 vUv;
    void main(){vec3 plate=texture2D(tDiffuse,vUv).rgb;vec2 d=(vUv-.5)*vec2(.96,1.);
    float edge=smoothstep(.22,.72,dot(d,d)*1.55);
    gl_FragColor=vec4((plate+gain*texture2D(glow,vUv).rgb)*(1.-.045*edge),1.);}`
}
function windowReflection(renderer) {
  const room = new T.Scene()
  room.background = new T.Color(0xb2a08b)
  const panel = (rgb, intensity, x, y, z, width, height) => {
    const geo = new T.PlaneGeometry(width, height)
    const material = new T.MeshBasicMaterial({
      color: new T.Color(rgb).multiplyScalar(intensity),
      side: T.DoubleSide
    })
    const m = new T.Mesh(geo, material)
    m.position.set(x, y, z)
    m.lookAt(0, 1, 0)
    room.add(m)
  }
  // The lit shoji leaves elongated ivory rectangles in lacquer and turned brass.
  for (let u = 0; u < 4; u++)
    for (let v = 0; v < 2; v++) panel(0xffe9bd, 3.2, -3.7, 1.4 + v * 1.8, -3 + u * 1.65, 1.48, 1.58)
  panel(0xb9c7c4, 1.12, 4.4, 3, -1.3, 5, 5)
  panel(0x28394a, 0.67, 1.6, 2.8, 5, 5.5, 4)
  panel(0xb68551, 0.85, 0, -3, 0.1, 9, 8)
  const pmrem = new T.PMREMGenerator(renderer)
  try {
    return pmrem.fromScene(room, 0, 0.1, 22)
  } finally {
    pmrem.dispose()
    room.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose()
    })
    room.clear()
  }
}
export function createAtelierOptics(renderer, scene, camera) {
  const floatTarget = renderer.extensions.has('EXT_color_buffer_float')
  const gl = renderer.getContext()
  const samples = floatTarget
    ? Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)).find((n) => n > 0 && n <= 4)
    : 0
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.04
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.transmissionResolutionScale = 0.45
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const env = floatTarget || renderer.extensions.has('EXT_color_buffer_half_float') ? windowReflection(renderer) : null
  scene.environment = env?.texture || null
  scene.environmentIntensity = 0.82
  scene.background = new T.Color(0xdac7aa)
  scene.fog = new T.FogExp2(0xdccbb0, 0.021)
  const key = new T.DirectionalLight(0xffe4b8, 2.65)
  key.position.set(-5, 10, 4)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -5.8, right: 5.8, top: 5, bottom: -5, near: 0.5, far: 27 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -0.00022
  key.shadow.normalBias = 0.008
  const sky = new T.HemisphereLight(0xfff1d9, 0x8a715c, 1.08)
  const rim = new T.DirectionalLight(0xc4d9dc, 1.05)
  rim.position.set(4, 5, -4)
  scene.add(key, key.target, sky, rim, rim.target)
  let bloom, beauty, mask, finish, output
  if (samples) {
    bloom = new EffectComposer(renderer)
    bloom.renderToScreen = false
    bloom.setPixelRatio(1)
    bloom.addPass(new RenderPass(scene, camera, null, new T.Color(0), 1))
    mask = new UnrealBloomPass(new T.Vector2(256, 160), 0.42, 0.36, 1.65)
    bloom.addPass(mask)
    beauty = new EffectComposer(renderer, new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples }))
    // RenderPass draws into the read buffer. The full-screen finish and output make two swaps per frame.
    beauty.writeBuffer.samples = 0
    beauty.writeBuffer.depthBuffer = false
    beauty.setPixelRatio(1)
    beauty.addPass(new RenderPass(scene, camera))
    finish = new ShaderPass(finishShader)
    beauty.addPass(finish)
    output = new OutputPass()
    beauty.addPass(output)
  }
  return {
    lightAt(x) {
      key.position.x = x - 5
      key.target.position.x = x
      rim.position.x = x + 4
      rim.target.position.x = x
    },
    size(w, h, ratio) {
      const px = Math.max(1, Math.round(w * ratio)),
        py = Math.max(1, Math.round(h * ratio))
      beauty?.setSize(px, py)
      bloom?.setSize(Math.max(48, Math.round(px * 0.32)), Math.max(48, Math.round(py * 0.32)))
    },
    draw(hasLamp) {
      if (!beauty) {
        renderer.render(scene, camera)
        return
      }
      if (hasLamp) {
        const background = scene.background, layer = camera.layers.mask
        const updateShadows = renderer.shadowMap.needsUpdate
        scene.background = null
        camera.layers.set(LAMP_LAYER)
        // Only the full scene has the shadow casters. Preserve its update for the beauty pass.
        renderer.shadowMap.needsUpdate = false
        try {
          bloom.render()
        } finally {
          renderer.shadowMap.needsUpdate = updateShadows
          scene.background = background
          camera.layers.mask = layer
        }
      }
      finish.uniforms.glow.value = bloom.readBuffer.texture
      finish.uniforms.gain.value = hasLamp ? 0.3 : 0
      beauty.render()
    },
    dispose() {
      scene.environment = null
      env?.dispose()
      key.shadow.dispose()
      for (const pass of [mask, finish, output]) pass?.dispose()
      bloom?.dispose()
      beauty?.dispose()
    }
  }
}
