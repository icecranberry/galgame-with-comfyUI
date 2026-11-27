import * as T from 'three'
import * as C from 'cannon-es'
import { gsap } from 'gsap'
import { Text, configureTextBuilder } from 'troika-three-text'
import font from './shrine-labels.woff?inline'
import glyphs from './shrine-glyphs.txt?raw'
import { createAtelierMaterials, createContactShade } from './atelierMaterials.js'
import { createAtelierOptics, LAMP_LAYER } from './atelierOptics.js'
import { makeDesk } from './shrineDesk.js'
import { bindLabelAtlas } from './labelSdf.js'
import {
  box,
  contact,
  craftProjector,
  craftScaleBase,
  craftShaker,
  craftSlot,
  craftSlat,
  craftTray,
  craftWeight
} from './shrineCraft.js'
import { STATS } from './engine.js'

configureTextBuilder({ useWorker: false, defaultFontURL: font, sdfGlyphSize: 64 })
const palette = {
  paper: 0xfaf5eb,
  ink: 0x24211e
}
const X = Math.PI / 2,
  keys = Object.keys(STATS),
  localGlyphs = new Set(glyphs)
const position = (o, x, y, z) => {
  o.position.set(x, y, z)
  return o
}
const rot = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z))
const foilShader = {
  uniforms: { time: { value: 0 } },
  vertexShader:
    'varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:
    'varying vec2 p; uniform float time; void main(){float k=pow(.5+.5*cos(7.*p.x-4.*p.y-time*1.7),8.);gl_FragColor=vec4(mix(vec3(.79,.48,.09),vec3(1.,.95,.58),k),1.);}'
}
export class ReLifeShrineScene {
  constructor(
    container,
    { audio, onPick, onInspect, onSlipLayout, onShake, onWeight, onPreview, onLanded, onUnavailable }
  ) {
    this.host = container
    this.audio = audio
    this.callbacks = { onPick, onInspect, onSlipLayout, onShake, onWeight, onPreview, onLanded }
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    })
    if (!context) throw new Error('此设备使用印刷签桌')
    this.renderer = new T.WebGLRenderer({ canvas, context, antialias: true, alpha: false })
    container.append(canvas)
    this.scene = new T.Scene()
    this.camera = new T.PerspectiveCamera(36, 1, 0.15, 90)
    this.onLost = (e) => {
      e.preventDefault()
      if (!this.dead) onUnavailable?.()
    }
    canvas.addEventListener('webglcontextlost', this.onLost)
    try {
      this.optics = createAtelierOptics(this.renderer, this.scene, this.camera)
      const m = (this.finishes = createAtelierMaterials(this.renderer))
      this.lettering = new T.MeshBasicMaterial()
      this.labelAtlases = new Set()
      m.blue = m.make('glaze', { color: 0x365f60, metalness: 0.34, clearcoat: 0.78, clearcoatRoughness: 0.21 })
      m.polished = m.make('brass', { color: 0xfff1d2, roughness: 0.74, envMapIntensity: 1.16 })
      m.cord = m.make('linen', { color: 0xb4382d })
      m.tea = m.make('glaze', { color: 0x895520, clearcoat: 1, clearcoatRoughness: 0.055 })
      m.lamp = new T.MeshBasicMaterial({ color: new T.Color(0xffae4b).multiplyScalar(4.6) })
      this.contactMaterial = createContactShade()
      this.world = new C.World({ gravity: new C.Vec3(0, -15, 0), allowSleep: true })
      this.world.defaultContactMaterial.friction = 0.33
      this.world.defaultContactMaterial.restitution = 0.2
      this.world.solver.iterations = 12
      const floor = new C.Body({ mass: 0, shape: new C.Plane() })
      floor.quaternion.setFromEuler(-X, 0, 0)
      this.world.addBody(floor)
      this.brass = m.brass
      this.foil = new T.ShaderMaterial(foilShader)
      this.tips = {
        common: m.paper,
        rare: m.make('bamboo', { color: 0x65b7a6 }),
        epic: m.make('bamboo', { color: 0xbc87c2 }),
        legendary: this.foil
      }
      this.objects = []
      this.sticks = []
      this.weights = []
      this.trays = []
      this.slots = []
      this.reels = []
      this.glints = []
      this.moves = new Set()
      this.focus = { x: 0, drawWide: 0, weights: 0, film: 0 }
      this.phase = 'draw'
      this.speed = 0
      this.elapsed = 0
      this.renderScale = 1
      this.slowFrames = 0
      this.shadowUntil = 0.6
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      this.desk = makeDesk(this.scene, m, this.contactMaterial)
      this.makeShaker()
      this.makeTrays()
      this.makeReels()
      this.ray = new T.Raycaster()
      // A glint is a speck of foil, not the one-world-unit pick radius used by Three.js points.
      this.ray.params.Points.threshold = 0
      this.pointer = new T.Vector2()
      this.screenPoint = new T.Vector3()
      this.hoverRing = new T.Mesh(
        new T.RingGeometry(0.89, 1, 64),
        new T.MeshBasicMaterial({ color: 0xe9ba6a, transparent: true, opacity: 0, depthWrite: false })
      )
      this.hoverRing.rotation.x = -X
      this.hoverRing.renderOrder = 3
      this.scene.add(this.hoverRing)
      this.down = (e) => {
        if (!e.isPrimary || e.button !== 0) return
        this.drag = [e.clientX, e.clientY]
        this.shook = false
      }
      this.move = (e) => {
        if (!e.isPrimary) return
        if (!this.drag && e.pointerType !== 'touch') {
          const target = this.targetAt(e)
          this.hover(target)
          this.callbacks.onInspect(target?.userData.action === 'stick' ? target.userData.id : null)
        }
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
        if (!e.isPrimary) return
        if (this.drag && !this.shook && Math.hypot(e.clientX - this.drag[0], e.clientY - this.drag[1]) < 12)
          this.pick(e)
        this.drag = null
      }
      this.cancel = (e) => {
        if (e.pointerType !== 'touch') {
          this.hover(null)
          this.callbacks.onInspect(null)
        }
        this.drag = null
      }
      canvas.addEventListener('pointerdown', this.down)
      canvas.addEventListener('pointermove', this.move)
      canvas.addEventListener('pointerup', this.up)
      canvas.addEventListener('pointercancel', this.cancel)
      canvas.addEventListener('pointerleave', this.cancel)
      this.observer = new ResizeObserver(() => this.size())
      this.observer.observe(container)
      this.size()
      this.last = performance.now()
      this.frame = requestAnimationFrame((t) => this.tick(t))
    } catch (error) {
      this.dispose()
      throw error
    }
  }
  mesh(parent, geo, mat, x = 0, y = 0, z = 0) {
    const m = position(new T.Mesh(geo, mat), x, y, z)
    m.castShadow = m.receiveShadow = true
    parent.add(m)
    return m
  }
  mark(parent, text, size, x, y, z, { vertical = false, color = palette.ink } = {}) {
    let obj
    if ([...text].every((ch) => localGlyphs.has(ch))) {
      obj = new Text()
      obj.material = this.lettering
      obj.gpuAccelerateSDF = false
      obj.text = vertical ? [...text].join('\n') : text
      obj.font = font
      obj.fontSize = size
      obj.lineHeight = 1.02
      obj.textAlign = 'center'
      obj.anchorX = 'center'
      obj.anchorY = 'middle'
      obj.color = color
      obj.sync(() => {
        const atlas = obj.textRenderInfo.sdfTexture
        bindLabelAtlas(atlas)
        if (!this.dead) this.labelAtlases.add(atlas)
      })
    } else {
      // Newly forged names can use characters outside the bundled SDF subset.
      const chars = [...text],
        canvas = document.createElement('canvas')
      canvas.width = vertical ? 72 : 72 * chars.length
      canvas.height = vertical ? 72 * chars.length : 72
      const c = canvas.getContext('2d')
      c.fillStyle = '#' + new T.Color(color).getHexString()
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
      onInterrupt: () => this.moves.delete(tween),
      onComplete: () => {
        this.moves.delete(tween)
        vars.onComplete?.()
      }
    })
    this.moves.add(tween)
    return tween
  }
  makeShaker() {
    const g = (this.shaker = new T.Group())
    this.scene.add(position(g, -3.25, 0.08, -0.6))
    this.idleSlats = craftShaker(g, this.finishes)
    contact(this.scene, this.contactMaterial, -3.25, -0.6, 0.99, 0.91)
    this.mark(g, '御神签', 0.28, 0, 1.4, 0.754, { vertical: true, color: palette.paper })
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
      craftSlot(this.scene, this.finishes, x)
      contact(this.scene, this.contactMaterial, x, 3.05, 1.48, 0.43)
    }
  }
  makeTrays() {
    for (let i = 0; i < 4; i++) {
      const x = 12 + (i % 2 === 0 ? -1.68 : 1.68),
        z = i < 2 ? -1.65 : 1.52,
        g = new T.Group()
      this.scene.add(position(g, x, 0.8, z))
      const dial = craftScaleBase(this.scene, this.finishes, x, z)
      contact(this.scene, this.contactMaterial, x, z, 1.36, 1.31)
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
      craftTray(g, this.finishes, i)
      g.userData = { action: 'tray', key: keys[i] }
      this.objects.push(g)
      this.mark(g, STATS[keys[i]], 0.19, 0, 0.105, 1.113)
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
      this.trays.push({ g, spring, base, dial, count: 0 })
    }
  }
  makeReels() {
    const g = (this.projector = new T.Group())
    this.scene.add(position(g, 24, 0, 0))
    this.reels = craftProjector(g, this.finishes)
    contact(this.scene, this.contactMaterial, 24, 0, 2.43, 1.52)
    this.card = new T.Group()
    g.add(position(this.card, -0.53, 0.52, 1.15))
    this.card.rotation.x = -0.58
    box(this.card, this.finishes.paper, 0, 0, 0, 1.65, 1.24, 0.044, 0.024)
    this.developer = new T.ShaderMaterial({
      uniforms: { time: { value: 0 }, developed: { value: 0 }, image: { value: null }, aspect: { value: 1.33 } },
      vertexShader: foilShader.vertexShader,
      fragmentShader: `varying vec2 p;uniform float time,developed,aspect;uniform sampler2D image;
        float hash(vec2 xy){return fract(sin(dot(xy,vec2(41.7,113.5)))*43758.54);}
        void main(){float grain=hash(floor(p*230.));float fog=.5+.5*sin(3.2*p.y+6.*p.x+time*.8);
          vec3 emulsion=mix(vec3(.035,.048,.053),vec3(.34,.20,.087),fog*.60+grain*.12);
          vec2 q=(p-.5)*vec2(max(1.,1.48/aspect),max(1.,aspect/1.48))+.5;
          float insideFrame=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
          vec3 photo=mix(vec3(.08,.072,.059),texture2D(image,clamp(q,0.,1.)).rgb,insideFrame);
          float reveal=smoothstep(.0,.23,developed*1.28-(p.y*.64+grain*.20));
          gl_FragColor=vec4(mix(emulsion,photo,reveal),1.);}`
    })
    this.photo = this.mesh(this.card, new T.PlaneGeometry(1.48, 1.0), this.developer, 0, 0.033, 0.029)
    this.card.visible = false
    this.card.userData.action = 'photo'
    this.objects.push(this.card)
  }
  size() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight
    if (!w || !h) return
    this.viewWidth = w
    this.viewHeight = h
    const ratio =
      this.renderScale * Math.min(window.devicePixelRatio || 1, w < 540 ? 1.65 : 1.8, 1550 / Math.max(w, h))
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setPixelRatio(ratio)
    this.renderer.setSize(w, h, false)
    this.optics.size(w, h, ratio)
  }
  setPhase(phase) {
    this.phase = phase
    this.shadowUntil = this.elapsed + 0.6
    this.hover(null)
    this.tween(this.focus, {
      x: phase === 'draw' ? 0 : phase === 'weights' ? 12 : 24,
      weights: phase === 'weights' ? 1 : 0,
      film: phase === 'film' ? 1 : 0,
      duration: this.reduced ? 0 : 0.3,
      ease: 'power2.inOut',
      overwrite: 'auto'
    })
  }
  setSpeed(n) {
    if (this.speed && !n) this.audio.play('brake')
    this.speed = n
  }
  deal(talents, instant = false) {
    if (this.dealt) return
    this.dealt = true
    this.idleSlats.visible = false
    this.hover(null)
    this.tween(this.focus, { drawWide: 1, duration: instant || this.reduced ? 0 : 0.7, ease: 'power2.out' })
    talents.forEach((t, i) => {
      const g = new T.Group()
      this.scene.add(g)
      g.userData = { action: 'stick', id: t.id }
      this.objects.push(g)
      craftSlat(g, this.finishes, this.tips[t.rarity])
      const size = Math.min(0.21, 1.68 / [...t.name].length)
      const looseLabel = this.mark(g, t.name, size, 0, -0.13, 0.05, { vertical: true })
      const slotLabel = this.mark(g, t.name, size, 0, -0.13, 0.05)
      slotLabel.rotation.z = -X
      slotLabel.visible = false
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
        if (t.rarity === 'legendary') {
          glint.layers.enable(LAMP_LAYER)
          glint.material.color.multiplyScalar(3.1)
        }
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
      const seal = this.mesh(g, new T.CircleGeometry(0.105, 24), this.finishes.lacquer, 0, -0.87, 0.057)
      seal.visible = false
      this.sticks.push({ g, body, t, looseLabel, slotLabel, seal, layout: {} })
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
      s.home = new T.Vector3(-1.65 + (i % 5) * 1.22, 0.12, i < 5 ? -1.62 : 0.98)
      s.angle = ((i % 3) - 1) * 0.07
      this.poseSlip(s, 'rest', -1, instant)
    })
    this.callbacks.onLanded(this.sticks.map((stick) => stick.t))
  }
  poseSlip(s, pose, slot, instant, delay = 0) {
    if (s.pose === pose && s.slot === slot) return
    const fromSlot = s.pose === 'seated',
      seated = pose === 'seated',
      lifted = pose === 'raised'
    s.motion?.kill()
    s.motion = null
    s.pose = pose
    s.slot = slot
    s.seal.visible = lifted
    const end = seated ? new T.Vector3(this.slots[slot], 0.22, 3.05) : s.home.clone()
    if (lifted) end.y += 0.38
    const facing = rot(-X + (lifted ? 0.24 : 0), 0, seated ? X : s.angle)
    const start = s.g.position.clone(),
      rotation = s.g.quaternion.clone()
    const arc = seated || fromSlot ? 0.92 : lifted ? 0.13 : 0
    const update = (progress) => {
      s.g.position.lerpVectors(start, end, progress)
      s.g.position.y += arc * Math.sin(Math.PI * progress)
      s.g.quaternion.slerpQuaternions(rotation, facing, progress)
      const horizontal = progress < 0.46 ? fromSlot : seated
      s.slotLabel.visible = horizontal
      s.looseLabel.visible = !horizontal
    }
    if (instant) {
      update(1)
      return
    }
    const travel = { progress: 0 },
      duration = seated || fromSlot ? 0.54 : 0.32
    this.shadowUntil = this.elapsed + duration + delay
    s.motion = this.tween(travel, {
      progress: 1,
      duration,
      delay,
      ease: 'power2.inOut',
      onUpdate: () => update(travel.progress),
      onComplete: () => {
        s.motion = null
        if (seated && this.phase === 'draw') this.audio.play('wood')
      }
    })
  }
  select(ids, slots) {
    if (!this.landed) return
    for (const s of this.sticks) {
      const slot = slots.indexOf(s.t.id)
      const pose = slot >= 0 ? 'seated' : ids.includes(s.t.id) ? 'raised' : 'rest'
      this.poseSlip(s, pose, slot, this.reduced, slot >= 0 ? slot * 0.065 : 0)
    }
  }
  highlightSlip(id) {
    this.hover(this.sticks.find((s) => s.t.id === id)?.g || null)
  }
  projectSlips() {
    this.camera.updateMatrixWorld()
    const v = this.screenPoint,
      w = this.viewWidth,
      h = this.viewHeight
    const project = (matrix, x, y) => v.set(x, y, 0.055).applyMatrix4(matrix).project(this.camera)
    for (const s of this.sticks) {
      s.g.updateWorldMatrix(true, false)
      const matrix = s.g.matrixWorld
      project(matrix, 0, 1.09)
      const tipX = v.x,
        tipY = v.y
      project(matrix, 0, -1.09)
      const dx = ((tipX - v.x) * w) / 2,
        dy = ((v.y - tipY) * h) / 2
      const box = s.layout
      box.x = ((1 + (tipX + v.x) / 2) * w) / 2
      box.y = ((1 - (tipY + v.y) / 2) * h) / 2
      box.length = Math.hypot(dx, dy)
      box.turn = Math.atan2(dy, dx) + X
      project(matrix, 0.174, 0)
      const edgeX = v.x,
        edgeY = v.y
      project(matrix, -0.174, 0)
      box.width = Math.hypot(((edgeX - v.x) * w) / 2, ((edgeY - v.y) * h) / 2)
      this.callbacks.onSlipLayout(s.t.id, box)
    }
  }
  setWeights(allocation) {
    this.shadowUntil = this.elapsed + 2.2
    this.trays.forEach((tray, i) => {
      const key = keys[i],
        count = allocation[key]
      while (tray.count < count) {
        const n = tray.count++,
          a = n * 2.4,
          g = new T.Group()
        this.scene.add(g)
        if (!this.weightModel) {
          this.weightModel = new T.Group()
          craftWeight(this.weightModel, this.finishes)
        }
        for (const part of this.weightModel.children) g.add(part.clone())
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
        tray.count--
      }
    })
  }
  async film(key, src) {
    const loadId = (this.filmLoad = (this.filmLoad || 0) + 1)
    this.shadowUntil = this.elapsed + 0.9
    this.cardKey = key
    this.card.visible = !!key
    const u = this.developer.uniforms
    u.developed.value = 0
    u.image.value?.dispose()
    u.image.value = null
    if (!key) return
    this.card.position.y = 0.5
    this.tween(this.card.position, { y: 0.88, duration: this.reduced ? 0 : 0.6, ease: 'power2.out' })
    if (!src) return
    const tex = await new T.TextureLoader().loadAsync(src).catch(() => null)
    if (!tex) return
    if (this.dead || loadId !== this.filmLoad) {
      tex.dispose()
      return
    }
    tex.colorSpace = T.SRGBColorSpace
    u.image.value = tex
    u.aspect.value = tex.image.width / tex.image.height
    this.tween(u.developed, { value: 1, duration: this.reduced ? 0 : 0.87, ease: 'sine.inOut', overwrite: true })
  }
  targetAt(e) {
    const rect = this.host.getBoundingClientRect()
    this.pointer.set(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.top)) / rect.height
    )
    this.ray.setFromCamera(this.pointer, this.camera)
    for (const hit of this.ray.intersectObjects(this.objects, true)) {
      let o = hit.object
      while (o && o.visible && !o.userData.action) o = o.parent
      if (!o?.visible) continue
      const a = o.userData.action
      if (
        (a === 'shake' && this.phase === 'draw' && !this.dealt) ||
        (a === 'stick' && this.phase === 'draw' && this.landed) ||
        (a === 'tray' && this.phase === 'weights') ||
        (a === 'photo' && this.card.visible && this.phase === 'film')
      )
        return o
    }
    if (this.phase !== 'draw' || !this.landed) return null
    // A finger can land just outside a slender bamboo edge. Use its projected axes, including in a slot.
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top,
      touch = e.pointerType === 'touch'
    let nearest = null,
      best = Infinity
    for (const s of this.sticks) {
      const b = s.layout,
        dx = x - b.x,
        dy = y - b.y
      const cos = Math.cos(b.turn),
        sin = Math.sin(b.turn)
      const across = Math.abs(dx * cos + dy * sin),
        along = Math.abs(dx * sin - dy * cos)
      if (across <= Math.max(b.width / 2 + 3, touch ? 21 : 8) && along <= b.length / 2 + 5 && across < best) {
        nearest = s.g
        best = across
      }
    }
    return nearest
  }
  hover(o) {
    if (this.hovered === o) return
    this.hovered = o
    this.host.style.cursor = o ? 'pointer' : ''
    if (!this.hoverRing) return
    if (o) {
      o.getWorldPosition(this.hoverRing.position)
      const a = o.userData.action,
        r = a === 'tray' ? 1.2 : a === 'shake' ? 0.92 : a === 'photo' ? 0.96 : 0.29
      this.hoverRing.position.y = a === 'tray' ? o.position.y + 0.06 : a === 'stick' ? o.position.y - 0.018 : 0.031
      this.hoverRing.rotation.z = 0
      this.hoverRing.scale.set(r, r * (a === 'stick' ? 3.75 : 0.92), 1)
    }
    this.tween(this.hoverRing.material, {
      opacity: o ? 0.46 : 0,
      duration: this.reduced ? 0 : 0.14,
      overwrite: true
    })
  }
  pick(e) {
    const o = this.targetAt(e)
    if (!o) {
      this.callbacks.onInspect(null)
      return
    }
    const a = o.userData.action
    if (a === 'shake') this.callbacks.onShake()
    if (a === 'stick') this.callbacks.onPick(o.userData.id, e.pointerType)
    if (a === 'tray') this.callbacks.onWeight(o.userData.key)
    if (a === 'photo') this.callbacks.onPreview()
  }
  tick(now) {
    if (this.dead) return
    const moving = (this.dealt && !this.landed) || this.moves.size > 0 || this.speed > 0
    if (!moving && now - this.last < 1000 / (this.reduced ? 18 : 30)) {
      this.frame = requestAnimationFrame((t) => this.tick(t))
      return
    }
    const elapsed = Math.min((now - this.last) / 1000, 0.35),
      dt = Math.min(elapsed, 0.075)
    this.slowFrames = elapsed > 0.075 && !document.hidden ? this.slowFrames + 1 : 0
    if (this.slowFrames >= 12 && this.renderScale > 0.72) {
      this.renderScale = Math.max(0.72, this.renderScale - 0.14)
      this.slowFrames = 0
      this.size()
    }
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
      tray.dial.rotation.z +=
        ((0.68 - Math.min(tray.count, 20) * 0.068) * Math.PI - tray.dial.rotation.z) * Math.min(1, dt * 14)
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
    const f = this.focus,
      draw = 1 - f.weights - f.film,
      wide = f.drawWide
    const x = f.x + draw * -2.72 * (1 - wide),
      y = draw * (1.3 - 0.93 * wide) + f.weights * 0.55 + f.film * 1.37
    const fitW = draw * (2.63 + wide * 1.8) + f.weights * 3.78 + f.film * 2.6
    const fitH = draw * (1.73 + wide * 1.86) + f.weights * 3.17 + f.film * 2.07
    // Widen the vertical lens in portrait so the ten slips fit without putting the camera deep in the room fog.
    const lens = Math.tan(T.MathUtils.degToRad(18)) * (1 + draw * Math.max(0, 1 / this.camera.aspect - 1))
    const fov = T.MathUtils.radToDeg(2 * Math.atan(lens))
    if (Math.abs(this.camera.fov - fov) > 0.001) {
      this.camera.fov = fov
      this.camera.updateProjectionMatrix()
    }
    const distance = Math.max(fitH, fitW / this.camera.aspect) / lens
    const target = new T.Vector3(x, y, draw * (-0.4 + wide * 1.02) + f.weights * 0.24 + f.film * 0.12)
    const dir = new T.Vector3(
      draw * (0.22 - 0.19 * wide) + f.weights * 0.06 + f.film * 0.27,
      draw * (0.43 + 0.53 * wide) + f.weights * 0.96 + f.film * 0.47,
      0.85
    ).normalize()
    this.camera.position.copy(target).addScaledVector(dir, distance)
    this.camera.lookAt(target)
    if (this.phase === 'draw' && this.landed) {
      this.projectSlips()
      if (this.hovered?.userData.action === 'stick') {
        const slip = this.hovered
        this.hoverRing.position.set(slip.position.x, 0.037, slip.position.z)
        this.hoverRing.rotation.z = slip.rotation.z
      }
    }
    this.optics.lightAt(f.x)
    this.desk.tick(f.x, this.reduced ? 0 : this.elapsed, this.camera)
    this.renderer.shadowMap.needsUpdate = this.elapsed < this.shadowUntil || moving
    this.optics.draw(
      this.phase === 'film' || (this.phase === 'draw' && this.sticks.some((s) => s.t.rarity === 'legendary'))
    )
    this.frame = requestAnimationFrame((t) => this.tick(t))
  }
  dispose() {
    if (this.dead) return
    this.dead = true
    cancelAnimationFrame(this.frame)
    this.observer?.disconnect()
    this.renderer?.domElement.removeEventListener('webglcontextlost', this.onLost)
    for (const [type, fn] of [
      ['pointerdown', this.down],
      ['pointermove', this.move],
      ['pointerup', this.up],
      ['pointercancel', this.cancel],
      ['pointerleave', this.cancel]
    ])
      if (fn) this.renderer.domElement.removeEventListener(type, fn)
    this.host.style.cursor = ''
    this.moves?.forEach((t) => t.kill())
    if (this.world) for (const body of [...this.world.bodies]) this.world.removeBody(body)
    const geometries = new Set(),
      materials = new Set(),
      textures = new Set()
    this.weightModel?.traverse((o) => {
      if (o.geometry) geometries.add(o.geometry)
    })
    this.scene?.traverse((o) => {
      if (o.isInstancedMesh) o.dispose()
      if (o instanceof Text) {
        o.dispose()
        return
      }
      if (o.geometry) geometries.add(o.geometry)
      for (const m of [].concat(o.material || [])) {
        materials.add(m)
        for (const value of Object.values(m)) if (value?.isTexture) textures.add(value)
        for (const u of Object.values(m.uniforms || {})) if (u.value?.isTexture) textures.add(u.value)
      }
    })
    if (this.foil) materials.add(this.foil)
    if (this.lettering) materials.add(this.lettering)
    this.labelAtlases?.forEach((atlas) => textures.add(atlas))
    this.labelAtlases?.clear()
    this.finishes?.collect(materials, textures)
    for (const res of [textures, materials, geometries]) res.forEach((r) => r.dispose())
    this.optics?.dispose()
    this.scene?.clear()
    this.renderer?.dispose()
    const context = this.renderer?.getContext()
    if (context && !context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext()
    this.renderer?.domElement.remove()
  }
}
