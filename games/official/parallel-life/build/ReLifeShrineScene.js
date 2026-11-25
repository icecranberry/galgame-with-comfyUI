import * as T from 'three'
import * as C from 'cannon-es'
import { gsap } from 'gsap'
import { Text, configureTextBuilder } from 'troika-three-text'
import font from './shrine-labels.woff?inline'
import glyphs from './shrine-glyphs.txt?raw'
import matImage from './shrine-mat.webp?inline'
import { STATS } from './engine.js'

configureTextBuilder({ useWorker: false, defaultFontURL: font, sdfGlyphSize: 64 })
const palette = {
  paper: 0xfaf5eb,
  wood: 0xc69c6d,
  ink: 0x24211e,
  red: 0xd64036,
  brass: 0xaf8544,
  indigo: 0x23395b
}
const colors = { common: 0xf2e5c9, rare: 0x2a9d8f, epic: 0x7e57c2, legendary: 0xe8b931 }
const X = Math.PI / 2,
  keys = Object.keys(STATS),
  localGlyphs = new Set(glyphs)
const position = (o, x, y, z) => {
  o.position.set(x, y, z)
  return o
}
const rot = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z))
function surface(linen) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d'),
    pixels = ctx.createImageData(256, 256)
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++) {
      const grain = linen
        ? 10 * Math.sin(x * 1.57) + 9 * Math.cos(y * 1.57)
        : 10 * Math.sin(y * 0.58 + Math.sin(x * 0.027) * 1.3) + 7 * Math.sin(y * 0.16 + 0.35 * Math.cos(x * 0.02))
      const n = grain + Math.random() * 9,
        i = (y * 256 + x) * 4,
        rgb = linen ? [34, 55, 79] : [196, 151, 101]
      for (let k = 0; k < 3; k++) pixels.data[i + k] = rgb[k] + n
      pixels.data[i + 3] = 255
    }
  ctx.putImageData(pixels, 0, 0)
  const texture = new T.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.repeat.set(linen ? 5 : 9, linen ? 4 : 3)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}
function hexagon(radius) {
  return Array.from(
    { length: 6 },
    (_, i) => new T.Vector2(radius * Math.cos((i * Math.PI) / 3), radius * Math.sin((i * Math.PI) / 3))
  )
}
function ring(radius, inner, height) {
  const shape = new T.Shape(hexagon(radius))
  shape.holes.push(new T.Path(hexagon(inner).reverse()))
  const geo = new T.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 4
  })
  geo.rotateX(-X)
  return geo
}
const foilShader = {
  uniforms: { time: { value: 0 } },
  vertexShader:
    'varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:
    'varying vec2 p; uniform float time; void main(){float k=pow(.5+.5*cos(7.*p.x-4.*p.y-time*1.7),8.);gl_FragColor=vec4(mix(vec3(.79,.48,.09),vec3(1.,.95,.58),k),1.);}'
}
export class ReLifeShrineScene {
  constructor(container, { audio, onPick, onShake, onWeight, onPreview, onLanded }) {
    this.host = container
    this.audio = audio
    this.callbacks = { onPick, onShake, onWeight, onPreview, onLanded }
    this.renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' })
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFSoftShadowMap
    container.append(this.renderer.domElement)
    this.scene = new T.Scene()
    this.scene.background = new T.Color(0xd9bb91)
    this.camera = new T.OrthographicCamera(-5, 5, 4, -4, 0.1, 85)
    this.scene.add(new T.HemisphereLight(0xfff4e0, 0xb79a76, 2.1))
    const light = position(new T.DirectionalLight(0xfff4e0, 3), -4, 13, 5)
    light.castShadow = true
    light.shadow.mapSize.set(1024, 1024)
    Object.assign(light.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7 })
    light.shadow.normalBias = 0.025
    this.scene.add(light, light.target)
    this.sun = light
    this.world = new C.World({ gravity: new C.Vec3(0, -15, 0), allowSleep: true })
    this.world.defaultContactMaterial.friction = 0.33
    this.world.defaultContactMaterial.restitution = 0.2
    this.world.solver.iterations = 12
    const floor = new C.Body({ mass: 0, shape: new C.Plane() })
    floor.quaternion.setFromEuler(-X, 0, 0)
    this.world.addBody(floor)
    this.wood = this.mat(palette.wood, { map: surface(false), roughness: 0.55 })
    this.wood.color.set(0xffffff)
    this.wood.bumpMap = this.wood.map
    this.wood.bumpScale = 0.035
    this.brass = this.mat(palette.brass, { metalness: 0.48, roughness: 0.33 })
    this.ink = this.mat(palette.ink)
    this.ivory = this.mat(palette.paper)
    this.foil = new T.ShaderMaterial(foilShader)
    this.objects = []
    this.sticks = []
    this.weights = []
    this.trays = []
    this.slots = []
    this.reels = []
    this.glints = []
    this.moves = new Set()
    this.focus = { x: 0 }
    this.phase = 'draw'
    this.speed = 0
    this.elapsed = 0
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.makeDesk()
    this.makeShaker()
    this.makeTrays()
    this.makeReels()
    this.ray = new T.Raycaster()
    this.down = (e) => {
      this.drag = [e.clientX, e.clientY]
      this.shook = false
    }
    this.move = (e) => {
      if (
        this.drag &&
        !this.shook &&
        this.phase === 'draw' &&
        !this.dealt &&
        Math.hypot(e.clientX - this.drag[0], e.clientY - this.drag[1]) > 18
      ) {
        this.shook = true
        onShake()
      }
    }
    this.up = (e) => {
      if (this.drag && !this.shook && Math.hypot(e.clientX - this.drag[0], e.clientY - this.drag[1]) < 12)
        this.pick(e)
      this.drag = null
    }
    this.cancel = () => {
      this.drag = null
    }
    container.addEventListener('pointerdown', this.down)
    container.addEventListener('pointermove', this.move)
    container.addEventListener('pointerup', this.up)
    container.addEventListener('pointercancel', this.cancel)
    this.observer = new ResizeObserver(() => this.size())
    this.observer.observe(container)
    this.size()
    this.last = performance.now()
    this.frame = requestAnimationFrame((t) => this.tick(t))
  }
  mat(color, opts = {}) {
    return new T.MeshStandardMaterial({ color, roughness: 0.65, ...opts })
  }
  mesh(parent, geo, mat, x = 0, y = 0, z = 0) {
    const m = position(new T.Mesh(geo, mat), x, y, z)
    m.castShadow = m.receiveShadow = true
    parent.add(m)
    return m
  }
  box(parent, mat, x, y, z, w, h, d) {
    return this.mesh(parent, new T.BoxGeometry(w, h, d), mat, x, y, z)
  }
  cyl(parent, mat, x, y, z, rt, rb, h, segments = 32) {
    return this.mesh(parent, new T.CylinderGeometry(rt, rb, h, segments), mat, x, y, z)
  }
  mark(parent, text, size, x, y, z, { vertical = false, color = palette.ink } = {}) {
    let obj
    if ([...text].every((ch) => localGlyphs.has(ch))) {
      obj = new Text()
      obj.text = vertical ? [...text].join('\n') : text
      obj.font = font
      obj.fontSize = size
      obj.lineHeight = 1.02
      obj.textAlign = 'center'
      obj.anchorX = 'center'
      obj.anchorY = 'middle'
      obj.color = color
      obj.sync()
    } else {
      // Newly forged names can use characters outside the bundled SDF subset.
      const chars = [...text],
        canvas = document.createElement('canvas')
      canvas.width = vertical ? 72 : 72 * chars.length
      canvas.height = vertical ? 72 * chars.length : 72
      const c = canvas.getContext('2d')
      c.fillStyle = '#24211e'
      c.font = 'bold 60px serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      chars.forEach((ch, i) => c.fillText(ch, vertical ? 36 : 36 + i * 72, vertical ? 36 + i * 72 : 36))
      const map = new T.CanvasTexture(canvas)
      obj = new T.Mesh(
        new T.PlaneGeometry(size * (vertical ? 1 : chars.length), size * (vertical ? chars.length : 1)),
        new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
      )
    }
    parent.add(position(obj, x, y, z))
    return obj
  }
  tween(obj, vars) {
    if (vars.duration === 0) {
      const { onComplete, ...props } = vars
      gsap.set(obj, props)
      onComplete?.()
      return
    }
    const tween = gsap.to(obj, {
      ...vars,
      onComplete: () => {
        this.moves.delete(tween)
        vars.onComplete?.()
      }
    })
    this.moves.add(tween)
    return tween
  }
  makeDesk() {
    this.box(this.scene, this.wood, 12, -0.4, 0, 46, 0.65, 13)
    const weave = surface(true),
      dye = new T.TextureLoader().load(matImage)
    dye.colorSpace = T.SRGBColorSpace
    dye.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy())
    const cloth = this.mat(0xe5ded1, { map: dye, bumpMap: weave, bumpScale: 0.017 })
    for (const x of [0, 12, 24]) {
      this.box(this.scene, cloth, x, -0.055, 0, 10.8, 0.09, 8)
      const thread = this.mat(0x8f9689)
      for (let i = 0; i < 66; i++)
        this.box(this.scene, thread, x - 5.1 + i * 0.156, -0.035, 4.04, 0.018, 0.021, 0.16)
    }
    const cup = new T.LatheGeometry(
      [
        [0.26, 0],
        [0.32, 0.05],
        [0.42, 0.6],
        [0.39, 0.64],
        [0.34, 0.59],
        [0.28, 0.1]
      ].map(([a, b]) => new T.Vector2(a, b)),
      36
    )
    this.mesh(this.scene, cup, this.ivory, 3.95, 0.03, -2.9)
    this.cyl(this.scene, this.mat(0x77532d), 3.95, 0.57, -2.9, 0.335, 0.335, 0.02)
    const points = []
    for (let i = 0; i < 64; i++)
      points.push(-5 + Math.random() * 10, 0.5 + Math.random() * 3, -4 + Math.random() * 8)
    this.dust = new T.Points(
      new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(points, 3)),
      new T.PointsMaterial({ color: 0xffeed2, size: 0.022, transparent: true, opacity: 0.58 })
    )
    this.scene.add(this.dust)
    this.steam = []
    for (let i = 0; i < 5; i++)
      this.steam.push(
        this.mesh(
          this.scene,
          new T.SphereGeometry(0.048, 7, 5),
          new T.MeshBasicMaterial({ color: 0xfffae3, transparent: true, opacity: 0.18, depthWrite: false }),
          3.95,
          0.7,
          -2.9
        )
      )
    // Strips of crooked window lattice projected across the far edge of the desk.
    const shade = new T.MeshBasicMaterial({ color: 0x60472f, opacity: 0.09, transparent: true, depthWrite: false })
    for (let i = 0; i < 5; i++) {
      const m = this.box(this.scene, shade, -4 + i * 3, 0.004, -3.61, 0.22, 0.008, 2.5)
      m.rotation.y = -0.47
      m.castShadow = false
    }
  }
  makeShaker() {
    const g = (this.shaker = new T.Group())
    this.scene.add(position(g, -3.25, 0.08, -0.6))
    this.mesh(g, ring(0.76, 0.61, 2.65), this.wood)
    this.cyl(g, this.ink, 0, 0.07, 0, 0.61, 0.61, 0.12, 6)
    for (const y of [0.21, 2.29]) {
      this.mesh(g, ring(0.79, 0.69, 0.15), this.brass, 0, y, 0)
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6
        this.mesh(g, new T.SphereGeometry(0.052, 8, 6), this.brass, 0.7 * Math.cos(a), y + 0.07, 0.7 * Math.sin(a))
      }
    }
    for (const z of [-0.44, 0.44]) this.box(g, this.wood, 0, 2.65, z, 1.07, 0.08, 0.37)
    this.box(g, this.mat(palette.red), 0, 1.38, 0.675, 0.45, 1.65, 0.06)
    this.mark(g, '御神签', 0.3, 0, 1.4, 0.714, { vertical: true, color: palette.paper })
    this.objects.push(g)
    g.userData.action = 'shake'
    const body = (this.shakerBody = new C.Body({ mass: 0, type: C.Body.KINEMATIC }))
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 6,
        q = new C.Quaternion()
      q.setFromEuler(0, Math.PI / 2 - a, 0)
      body.addShape(
        new C.Box(new C.Vec3(0.4, 1.3, 0.04)),
        new C.Vec3(0.633 * Math.cos(a), 1.32, 0.633 * Math.sin(a)),
        q
      )
    }
    body.addShape(new C.Box(new C.Vec3(0.65, 0.06, 0.55)), new C.Vec3(0, 0.06, 0))
    for (const z of [-0.44, 0.44]) body.addShape(new C.Box(new C.Vec3(0.54, 0.04, 0.18)), new C.Vec3(0, 2.65, z))
    body.position.copy(g.position)
    this.world.addBody(body)
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 2.55
      this.slots.push(x)
      this.box(this.scene, this.brass, x, 0.055, 3.05, 2.52, 0.1, 0.55)
      this.box(this.scene, this.ink, x, 0.112, 3.05, 2.36, 0.035, 0.38)
    }
  }
  makeTrays() {
    for (let i = 0; i < 4; i++) {
      const x = 12 + (i % 2 === 0 ? -1.68 : 1.68),
        z = i < 2 ? -1.65 : 1.52,
        g = new T.Group()
      this.scene.add(position(g, x, 0.8, z))
      this.cyl(this.scene, this.brass, x, 0.06, z, 0.42, 0.48, 0.14)
      const pts = Array.from(
        { length: 72 },
        (_, j) =>
          new T.Vector3(
            Math.cos((j / 71) * Math.PI * 9) * 0.28,
            (j / 71) * 0.64,
            Math.sin((j / 71) * Math.PI * 9) * 0.28
          )
      )
      const spring = this.mesh(
        this.scene,
        new T.TubeGeometry(new T.CatmullRomCurve3(pts), 72, 0.038, 6, false),
        this.brass,
        x,
        0.08,
        z
      )
      const bowl = this.mesh(
        g,
        new T.LatheGeometry(
          [
            [0.1, 0],
            [0.52, 0.04],
            [1.05, 0.2],
            [1.12, 0.33],
            [1.07, 0.39],
            [0.98, 0.29],
            [0.65, 0.16],
            [0.01, 0.14]
          ].map(([a, b]) => new T.Vector2(a, b)),
          44
        ),
        this.wood
      )
      bowl.userData.action = 'tray'
      bowl.userData.key = keys[i]
      this.objects.push(bowl)
      const plate = this.box(g, this.brass, 0, 0.09, 1.05, 1.04, 0.33, 0.06)
      this.mark(plate, STATS[keys[i]], 0.2, 0, 0, 0.035)
      const base = new C.Body({ mass: 0, type: C.Body.KINEMATIC })
      base.addShape(new C.Cylinder(1, 1, 0.14, 18), new C.Vec3(0, 0.09, 0))
      for (let n = 0; n < 12; n++) {
        const a = (n * Math.PI) / 6,
          q = new C.Quaternion()
        q.setFromEuler(0, -a, 0)
        base.addShape(
          new C.Box(new C.Vec3(0.07, 0.24, 0.27)),
          new C.Vec3(Math.cos(a) * 1.03, 0.27, Math.sin(a) * 1.03),
          q
        )
      }
      base.position.set(x, 0.8, z)
      this.world.addBody(base)
      this.trays.push({ g, spring, base, count: 0 })
    }
  }
  makeReels() {
    const g = (this.projector = new T.Group())
    this.scene.add(position(g, 24, 0, 0))
    this.box(g, this.wood, 0, 0.26, 0.12, 4.2, 0.48, 2.25)
    this.box(g, this.brass, 0, 0.6, 0, 3.4, 0.35, 1.5)
    this.box(g, this.ink, 0, 1.25, -0.22, 2.45, 1.1, 0.68)
    this.box(g, this.brass, 0, 1.28, 0.16, 2.35, 0.95, 0.1)
    for (const x of [-1.12, 1.12]) {
      const s = new T.Shape()
      s.absarc(0, 0, 0.85, 0, 2 * Math.PI, false)
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5,
          h = new T.Path()
        h.absarc(0.5 * Math.cos(a), 0.5 * Math.sin(a), 0.2, 0, 2 * Math.PI, true)
        s.holes.push(h)
      }
      const reel = this.mesh(
        g,
        new T.ExtrudeGeometry(s, {
          depth: 0.09,
          bevelEnabled: true,
          bevelThickness: 0.018,
          bevelSize: 0.018,
          bevelSegments: 2
        }),
        this.brass,
        x,
        2.0,
        0.16
      )
      this.reels.push(reel)
      this.cyl(g, this.brass, x, 1.55, -0.16, 0.08, 0.12, 1)
      this.mesh(reel, new T.SphereGeometry(0.12, 14, 8), this.ink, 0, 0, 0.13)
    }
    this.box(g, this.ink, 0, 0.82, 0.76, 1.98, 0.18, 0.11)
    this.card = new T.Group()
    g.add(position(this.card, 0, 0.69, 1.05))
    this.card.rotation.x = -0.48
    this.box(this.card, this.ivory, 0, 0, 0, 1.9, 1.5, 0.07)
    this.developer = new T.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: foilShader.vertexShader,
      fragmentShader:
        'varying vec2 p;uniform float time;void main(){float w=.5+.5*sin(26.*length(p-vec2(.5)) - time*2.);gl_FragColor=vec4(mix(vec3(.16,.12,.12),vec3(.64,.32,.16),.34+w*.35),1.);}'
    })
    this.photo = this.mesh(this.card, new T.PlaneGeometry(1.65, 1.12), this.developer, 0, 0.06, 0.043)
    this.card.visible = false
    this.card.userData.action = 'photo'
    this.objects.push(this.card)
  }
  size() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight
    if (!w || !h) return
    const aspect = w / h,
      half = Math.max(3.55, 5.35 / aspect)
    Object.assign(this.camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half })
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h, false)
  }
  setPhase(phase) {
    this.phase = phase
    const x = phase === 'draw' ? 0 : phase === 'weights' ? 12 : 24
    this.tween(this.focus, { x, duration: this.reduced ? 0.01 : 0.3, ease: 'power2.inOut', overwrite: true })
  }
  setSpeed(n) {
    if (this.speed && !n) this.audio.play('brake')
    this.speed = n
  }
  deal(talents, instant = false) {
    if (this.dealt) return
    this.dealt = true
    talents.forEach((t, i) => {
      const g = new T.Group()
      this.scene.add(g)
      g.userData = { action: 'stick', id: t.id }
      this.objects.push(g)
      this.box(g, this.wood, 0, 0, 0, 0.34, 2.18, 0.085)
      this.box(
        g,
        t.rarity === 'legendary' ? this.foil : this.mat(colors[t.rarity]),
        0,
        0.89,
        0.001,
        0.35,
        0.4,
        0.092
      )
      this.mark(g, t.name, Math.min(0.21, 1.68 / [...t.name].length), 0, -0.13, 0.048, { vertical: true })
      if (['epic', 'legendary'].includes(t.rarity)) {
        const dots = new T.BufferGeometry().setAttribute(
          'position',
          new T.Float32BufferAttribute([-0.14, 0.79, 0.065, 0.1, 0.98, 0.068, 0.04, 0.89, 0.07], 3)
        )
        const glint = new T.Points(
          dots,
          new T.PointsMaterial({
            color: t.rarity === 'legendary' ? 0xffedab : 0xe1b9ff,
            size: 0.045,
            transparent: true,
            depthWrite: false
          })
        )
        g.add(glint)
        this.glints.push(glint)
      }
      const body = new C.Body({
        mass: 0.075,
        shape: new C.Box(new C.Vec3(0.17, 1.09, 0.043)),
        linearDamping: 0.12,
        angularDamping: 0.24
      })
      body.position.set(
        -3.25 + ((i % 3) - 1) * 0.36,
        1.35 + Math.floor(i / 3) * 0.05,
        -0.67 + (Math.floor(i / 3) - 1) * 0.1
      )
      body.addEventListener('collide', () => {
        if (!this.landed && this.elapsed - this.dealStarted < 3) this.audio.play('wood')
      })
      this.world.addBody(body)
      this.sticks.push({ g, body, t })
    })
    this.dealStarted = this.elapsed
    if (instant || this.reduced) this.land(true)
  }
  land(instant = false) {
    if (this.landed) return
    this.landed = true
    this.sticks.sort((a, b) => a.body.position.x - b.body.position.x)
    this.sticks.forEach((s, i) => {
      this.world.removeBody(s.body)
      s.home = new T.Vector3(-1.48 + (i % 5) * 1.12, 0.17, i < 5 ? -1.58 : 1.02)
      s.angle = ((i % 3) - 1) * 0.07
      this.place(s, s.home, s.angle, instant)
    })
    this.callbacks.onLanded()
  }
  place(s, p, angle, instant) {
    this.tween(s.g.position, {
      x: p.x,
      y: p.y,
      z: p.z,
      duration: instant ? 0 : 0.38,
      ease: 'power2.out',
      overwrite: true
    })
    const e = new T.Euler().setFromQuaternion(rot(-X, 0, angle))
    this.tween(s.g.rotation, { x: e.x, y: e.y, z: e.z, duration: instant ? 0 : 0.38, overwrite: true })
  }
  select(ids) {
    if (!this.landed) return
    for (const s of this.sticks) {
      const i = ids.indexOf(s.t.id)
      this.place(s, i < 0 ? s.home : new T.Vector3(this.slots[i], 0.2, 3.05), i < 0 ? s.angle : X, this.reduced)
    }
  }
  setWeights(allocation) {
    this.trays.forEach((tray, i) => {
      const key = keys[i],
        count = allocation[key]
      while (tray.count < count) {
        const n = tray.count++,
          a = n * 2.4,
          g = new T.Group()
        this.scene.add(g)
        this.cyl(g, this.brass, 0, 0, 0, 0.205, 0.2, 0.15, 22)
        this.cyl(g, this.ivory, 0, 0.045, 0, 0.197, 0.205, 0.12, 22)
        const b = new C.Body({ mass: 0.19, shape: new C.Cylinder(0.2, 0.2, 0.16, 14), angularDamping: 0.55 })
        b.position.set(
          tray.g.position.x + Math.cos(a) * 0.6,
          tray.g.position.y + 1.6 + (n % 4) * 0.19,
          tray.g.position.z + Math.sin(a) * 0.6
        )
        this.world.addBody(b)
        this.weights.push({ key, g, body: b })
      }
      while (tray.count > count) {
        const j = this.weights.findLastIndex((w) => w.key === key)
        const [w] = this.weights.splice(j, 1)
        this.world.removeBody(w.body)
        this.scene.remove(w.g)
        w.g.traverse((m) => m.geometry?.dispose())
        tray.count--
      }
    })
  }
  async film(key, src) {
    this.cardKey = key
    this.card.visible = !!key
    this.filmMaterial?.map?.dispose()
    this.filmMaterial?.dispose()
    this.filmMaterial = null
    this.photo.material = this.developer
    if (!key) return
    this.card.position.y = 0.54
    this.tween(this.card.position, { y: 1.12, duration: this.reduced ? 0 : 0.7 })
    if (!src) return
    const tex = await new T.TextureLoader().loadAsync(src).catch(() => null)
    if (!tex) return
    if (this.dead || key !== this.cardKey) {
      tex.dispose()
      return
    }
    tex.colorSpace = T.SRGBColorSpace
    this.filmMaterial = new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0 })
    this.photo.material = this.filmMaterial
    this.tween(this.filmMaterial, { opacity: 1, duration: 0.3 })
  }
  pick(e) {
    const rect = this.host.getBoundingClientRect()
    this.ray.setFromCamera(
      { x: (2 * (e.clientX - rect.left)) / rect.width - 1, y: 1 - (2 * (e.clientY - rect.top)) / rect.height },
      this.camera
    )
    for (const hit of this.ray.intersectObjects(this.objects, true)) {
      let o = hit.object
      while (o && !o.userData.action) o = o.parent
      if (!o) continue
      const a = o.userData.action
      if (a === 'shake' && this.phase === 'draw' && !this.dealt) this.callbacks.onShake()
      else if (a === 'stick' && this.phase === 'draw' && this.landed) this.callbacks.onPick(o.userData.id)
      else if (a === 'tray' && this.phase === 'weights') this.callbacks.onWeight(o.userData.key)
      else if (a === 'photo' && this.card.visible && this.phase === 'film') this.callbacks.onPreview()
      else continue
      break
    }
  }
  tick(now) {
    if (this.dead) return
    const elapsed = Math.min((now - this.last) / 1000, 0.35),
      dt = Math.min(elapsed, 0.075)
    this.last = now
    this.elapsed += elapsed
    if (!this.landed && this.dealt) {
      const t = this.elapsed - this.dealStarted
      const angle = t < 0.65 ? Math.sin(t * 30) * 0.15 : -2.1 * Math.min(1, (t - 0.65) / 0.58)
      const y = 0.08 + Math.min(1, t) * 2.95,
        x = -3.25 + 0.1 * Math.sin(t * 29) * Math.max(0, 1 - t)
      const body = this.shakerBody
      body.position.copy(this.shaker.position)
      body.quaternion.copy(this.shaker.quaternion)
      const frame = Math.max(0.008, dt)
      body.velocity.set((x - body.position.x) / frame, (y - body.position.y) / frame, 0)
      body.angularVelocity.set(0, 0, (angle - this.shaker.rotation.z) / frame)
      body.aabbNeedsUpdate = true
      this.shaker.rotation.z = angle
      this.shaker.position.set(x, y, -0.6)
      this.sticks.forEach((s, i) => {
        if (s.released || t < 1.03 + i * 0.05) return
        // The impulse follows the slot. Slats keep their simulated poses and collide with the lip and table.
        const local = this.shaker.worldToLocal(new T.Vector3().copy(s.body.position))
        if (local.y > 3.45 || local.length() > 4.5) {
          s.released = true
          return
        }
        const push = new T.Vector3(-local.x * 0.3, 1.15, -local.z * 0.55).applyQuaternion(this.shaker.quaternion)
        s.body.wakeUp()
        s.body.applyForce(new C.Vec3(push.x, push.y, push.z))
      })
      if (t > 3.6) {
        this.land()
        body.velocity.setZero()
        body.angularVelocity.setZero()
        this.tween(this.shaker.position, { x: -3.25, y: 0.08, duration: 0.5 })
        this.tween(this.shaker.rotation, { z: 0, duration: 0.45 })
      }
    }
    for (const tray of this.trays) {
      tray.g.position.y += (0.82 - 0.025 * tray.count - tray.g.position.y) * Math.min(1, dt * 12)
      tray.spring.scale.y = tray.g.position.y / 0.8
      tray.base.position.y = tray.g.position.y
      tray.base.aabbNeedsUpdate = true
    }
    if ((this.dealt && !this.landed) || (this.phase === 'weights' && this.weights.length))
      this.world.step(1 / 60, dt, 5)
    for (const s of [...(this.landed ? [] : this.sticks), ...this.weights]) {
      s.g.position.copy(s.body.position)
      s.g.quaternion.copy(s.body.quaternion)
    }
    this.foil.uniforms.time.value = this.developer.uniforms.time.value = this.elapsed
    this.glints.forEach((glint, i) => {
      glint.material.opacity = this.reduced ? 0.7 : 0.52 + Math.sin(this.elapsed * 2.1 + i) * 0.32
    })
    for (const r of this.reels) r.rotation.z -= this.speed * dt * 1.5
    this.dust.position.y = this.reduced ? 0 : Math.sin(this.elapsed * 0.47) * 0.12
    this.dust.position.x = this.focus.x
    this.steam.forEach((s, i) => {
      const v = (this.elapsed * 0.38 + i / 5) % 1
      s.position.y = 0.68 + v * 0.72
      s.position.x = 3.95 + Math.sin(v * 5) * 0.09
      s.material.opacity = (1 - v) * 0.18
    })
    const x = this.focus.x
    this.camera.position.set(x, 10, 8.4)
    this.camera.lookAt(x, 0, 0.16)
    this.sun.position.x = x - 4
    this.sun.target.position.x = x
    this.renderer.render(this.scene, this.camera)
    this.frame = requestAnimationFrame((t) => this.tick(t))
  }
  dispose() {
    this.dead = true
    cancelAnimationFrame(this.frame)
    this.observer.disconnect()
    for (const [type, fn] of [
      ['pointerdown', this.down],
      ['pointermove', this.move],
      ['pointerup', this.up],
      ['pointercancel', this.cancel]
    ])
      this.host.removeEventListener(type, fn)
    this.moves.forEach((t) => t.kill())
    for (const b of [...this.world.bodies]) this.world.removeBody(b)
    const geometries = new Set(),
      materials = new Set(),
      textures = new Set()
    this.scene.traverse((o) => {
      if (o instanceof Text) o.dispose()
      else if (o.geometry) geometries.add(o.geometry)
      for (const m of [].concat(o.material || [])) {
        materials.add(m)
        if (m.map) textures.add(m.map)
        if (m.bumpMap) textures.add(m.bumpMap)
      }
    })
    for (const resources of [textures, materials, geometries]) resources.forEach((r) => r.dispose())
    this.developer.dispose()
    this.foil.dispose()
    this.sun.shadow.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }
}
