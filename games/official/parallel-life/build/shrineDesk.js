import * as T from 'three'
import roomPlate from '../web/assets/ui/archive-room.webp?inline'
import dyeMap from './shrine-mat.webp?inline'
import { box, put, batch, contact, teacup } from './shrineCraft.js'

const face = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
export function makeDesk(scene, m, contactMaterial) {
  const tex = new T.TextureLoader()
  const cloth = tex.load(dyeMap)
  cloth.colorSpace = T.SRGBColorSpace
  cloth.anisotropy = m.indigo.map.anisotropy
  const textile = m.make('linen', { map: cloth, color: 0xd1d9e5, bumpScale: 0.021 })
  // Keep the printed border in place and repeat the fine weave across the cloth independently.
  for (const key of ['bumpMap', 'roughnessMap']) {
    textile[key] = textile[key].clone()
    textile[key].repeat.set(3, 2)
  }
  const room = tex.load(roomPlate)
  room.colorSpace = T.SRGBColorSpace
  room.repeat.set(1, 0.49)
  room.offset.y = 0.51
  const wall = new T.MeshBasicMaterial({ map: room, color: 0xf3ecde, fog: true })
  const desk = new T.Group()
  scene.add(desk)
  // A continuous work surface meets the back rail; its apron and feet continue down to the tatami.
  box(desk, m.wood, 12, -0.255, 0, 52, 0.46, 14, 0.09)
  box(desk, m.aged, 12, -0.51, 6.84, 51.7, 0.08, 0.16)
  box(desk, m.wood, 12, -0.81, 6.62, 51.7, 0.58, 0.24, 0.08)
  for (const x of [-6, 6, 18, 30]) box(desk, m.wood, x, -1.47, 5.94, 0.32, 2.3, 0.43)
  box(desk, m.indigo, 12, -2.71, 0, 90, 0.18, 60)
  for (const x of [-12, 36]) {
    const extension = put(scene, new T.PlaneGeometry(12, 7.1), wall, x, 3.45, -6.98)
    extension.castShadow = extension.receiveShadow = false
  }
  for (const x of [0, 12, 24]) {
    const scenic = put(scene, new T.PlaneGeometry(12, 7.1), wall, x, 3.45, -6.98)
    scenic.castShadow = scenic.receiveShadow = false
    box(desk, m.wood, x, -0.045, -6.79, 12, 0.2, 0.23)
    box(desk, textile, x, -0.054, 0, 10.78, 0.103, 7.9, 0.045)
    // Woven selvedge: one instanced draw rather than a mesh for each loose end.
    const stitch = new T.InstancedMesh(new T.BoxGeometry(0.012, 0.016, 0.1), m.paper, 74)
    const matrix = new T.Matrix4()
    for (let i = 0; i < 74; i++) {
      matrix.makeTranslation(x - 5.03 + i * 0.138, -0.005, 3.972 + 0.016 * Math.sin(i * 2.41))
      stitch.setMatrixAt(i, matrix)
    }
    scene.add(stitch)
    box(desk, m.aged, x, 0.001, -3.88, 10.4, 0.012, 0.018, 0.003)
  }
  batch(desk)
  const sunlight = new T.ShaderMaterial({
    vertexShader: face,
    transparent: true,
    depthWrite: false,
    uniforms: { phase: { value: 0 } },
    fragmentShader: `
    varying vec2 vUv;uniform float phase;
    void main(){vec2 p=vUv*vec2(27.,6.);p.x+=p.y*.57;float x=abs(fract(p.x)-.5),y=abs(fract(p.y)-.5);
      float bars=max(smoothstep(.40,.49,x),smoothstep(.43,.49,y));float edge=smoothstep(.29,.98,vUv.y);
      float shafts=.63+.37*sin(vUv.x*51.+vUv.y*8.+phase*.045);
      gl_FragColor=vec4(vec3(.23,.15,.085),bars*edge*shafts*.17);}`
  })
  const shade = put(scene, new T.PlaneGeometry(51, 10.7), sunlight, 12, 0.005, -1)
  shade.rotation.x = -Math.PI / 2
  shade.castShadow = shade.receiveShadow = false
  teacup(scene, m, 3.91, -2.81)
  contact(scene, contactMaterial, 3.91, -2.81, 0.81, 0.73)
  const steamMaterial = new T.ShaderMaterial({
    vertexShader: face,
    transparent: true,
    depthWrite: false,
    uniforms: { phase: { value: 0 } },
    fragmentShader: `
    uniform float phase;varying vec2 vUv;
    void main(){float y=vUv.y;float axis=.47+.10*sin(y*9.-phase*1.15)+.12*y*sin(y*5.+phase*.8);
    float plume=exp(-pow((vUv.x-axis)/(.05+.11*y),2.))*sin(3.14159*y);
    gl_FragColor=vec4(.99,.91,.75,plume*(.14+.05*sin(y*10.-phase)));}`
  })
  const steam = put(scene, new T.PlaneGeometry(0.52, 0.9), steamMaterial, 3.91, 1.13, -2.81)
  steam.castShadow = steam.receiveShadow = false
  const coords = []
  for (let i = 0; i < 40; i++)
    coords.push(
      ((Math.sin(i * 57.31) * 413.43) % 1) * 6,
      0.3 + (i % 11) * 0.28,
      ((Math.sin(i * 39.13) * 623) % 1) * 4.5
    )
  const dust = new T.Points(
    new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(coords, 3)),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(18./-mv.z,1.,2.5);}',
      fragmentShader:
        'void main(){float a=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.91,.69,a*.35);}'
    })
  )
  scene.add(dust)
  return {
    tick(x, time, camera) {
      steam.quaternion.copy(camera.quaternion)
      steamMaterial.uniforms.phase.value = time
      sunlight.uniforms.phase.value = time
      dust.position.set(x, Math.sin(time * 0.42) * 0.09, Math.cos(time * 0.29) * 0.12)
    }
  }
}
