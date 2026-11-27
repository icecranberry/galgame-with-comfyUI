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
    gain: { value: 0 },
    pixel: { value: new T.Vector2() }
  },
  vertexShader:
    'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse,glow;uniform float gain;uniform vec2 pixel;varying vec2 vUv;
    float luma(vec3 rgb){return dot(rgb,vec3(.2126,.7152,.0722));}
    void main(){vec3 plate=texture2D(tDiffuse,vUv).rgb;vec2 d=(vUv-.5)*vec2(.96,1.);
    vec3 n=texture2D(tDiffuse,vUv+vec2(0.,pixel.y)).rgb,s=texture2D(tDiffuse,vUv-vec2(0.,pixel.y)).rgb;
    vec3 e=texture2D(tDiffuse,vUv+vec2(pixel.x,0.)).rgb,w=texture2D(tDiffuse,vUv-vec2(pixel.x,0.)).rgb;
    float h=abs(luma(e-w)),v=abs(luma(n-s));
    plate=mix(plate,.5*(h>v?e+w:n+s),.24*smoothstep(.08,.32,max(h,v)));
    float edge=smoothstep(.22,.72,dot(d,d)*1.55);
    gl_FragColor=vec4((plate+gain*texture2D(glow,vUv).rgb)*(1.-.11*edge),1.);}`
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
  if (!floatTarget && !renderer.extensions.has('EXT_color_buffer_half_float')) {
    throw new Error('当前设备使用印刷签桌')
  }
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.04
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.transmissionResolutionScale = 0.45
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const env = windowReflection(renderer)
  scene.environment = env.texture
  scene.environmentIntensity = 0.82
  scene.background = new T.Color(0xdac7aa)
  scene.fog = new T.FogExp2(0xdccbb0, 0.026)
  const key = new T.DirectionalLight(0xffe4b8, 2.65)
  key.position.set(-5, 10, 4)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 0.5, far: 27 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -0.00045
  key.shadow.normalBias = 0.014
  const sky = new T.HemisphereLight(0xfff1d9, 0x8a715c, 1.08)
  const rim = new T.DirectionalLight(0xc4d9dc, 1.05)
  rim.position.set(4, 5, -4)
  scene.add(key, key.target, sky, rim, rim.target)
  let bloom, beauty, mask, finish, output
  if (floatTarget) {
    bloom = new EffectComposer(renderer)
    bloom.renderToScreen = false
    bloom.setPixelRatio(1)
    bloom.addPass(new RenderPass(scene, camera, null, new T.Color(0), 1))
    mask = new UnrealBloomPass(new T.Vector2(256, 160), 0.42, 0.36, 1.65)
    bloom.addPass(mask)
    beauty = new EffectComposer(renderer)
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
      finish?.uniforms.pixel.value.set(1 / px, 1 / py)
      bloom?.setSize(Math.max(48, Math.round(px * 0.32)), Math.max(48, Math.round(py * 0.32)))
    },
    draw(hasLamp) {
      if (!beauty) {
        renderer.render(scene, camera)
        return
      }
      if (hasLamp) {
        const background = scene.background,
          layer = camera.layers.mask
        scene.background = null
        camera.layers.set(LAMP_LAYER)
        try {
          bloom.render()
        } finally {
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
      env.dispose()
      key.shadow.dispose()
      for (const pass of [mask, finish, output]) pass?.dispose()
      bloom?.dispose()
      beauty?.dispose()
    }
  }
}
