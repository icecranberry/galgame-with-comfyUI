import * as T from 'three'
import * as C from 'cannon-es'
import { gsap } from 'gsap'
import font from './shrine-labels.woff?inline'
import { createAtelierMaterials, createContactShade } from './atelierMaterials.js'
import { createAtelierOptics, LAMP_LAYER } from './atelierOptics.js'
import { makeDesk } from './shrineDesk.js'
import { PACK_ORDER, placeShaker, POUR_END, ShrinePour } from './shrinePour.js'
import {
  box,
  contact,
  craftPlaybackControls,
  craftProjector,
  craftScaleBase,
  craftShaker,
  craftSlot,
  craftSlat,
  craftTray,
  craftWeight
} from './shrineCraft.js'
import { STATS, TALENT_DRAW_SIZE } from './engine.js'

let labelFont
function loadLabelFont() {
  if (!labelFont) {
    // Load the bundled face from bytes; the game sandbox disallows data: font requests.
    const binary = atob(font.slice(font.indexOf(',') + 1))
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i)
    labelFont = new FontFace('Shrine Kai', bytes)
    document.fonts.add(labelFont)
    labelFont.load().catch(() => {})
  }
  return labelFont
}
const palette = {
  paper: 0xfaf5eb,
  ink: 0x1c1814
}
const X = Math.PI / 2,
  keys = Object.keys(STATS)
const position = (o, x, y, z) => {
  o.position.set(x, y, z)
  return o
}
const rot = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z))
const foilShader = {
  vertexShader:
    'varying vec2 p; void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 p;
    uniform float time;
    uniform vec3 pigment;
    void main() {
      float streak = pow(.5 + .5 * cos(7. * p.x - 4. * p.y - time * 1.7), 8.);
      gl_FragColor = vec4(mix(pigment, vec3(1.), .26 * streak), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
}
export class ReLifeShrineScene {
  constructor(
    container,
    { audio, projectorOnly = false, onFirstFrame, onPick, onInspect, onSlipLayout, onShake, onWeight, onTrayLayout, onPreview, onArrange, onLanded, onUnavailable, onPlayback, onPlaybackLayout }
  ) {
    this.host = container
    this.audio = audio
    this.onFirstFrame = onFirstFrame
    this.callbacks = { onPick, onInspect, onSlipLayout, onShake, onWeight, onTrayLayout, onPreview, onArrange, onLanded, onUnavailable, onPlayback, onPlaybackLayout }
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    })
    if (!context) throw new Error('此设备使用印刷签桌')
    const gpu = context.getExtension('WEBGL_debug_renderer_info')
    const software = gpu && /swiftshader|llvmpipe|software/i.test(context.getParameter(gpu.UNMASKED_RENDERER_WEBGL))
    if (software && !projectorOnly) {
      context.getExtension('WEBGL_lose_context')?.loseContext()
      throw new Error('此设备使用印刷签桌')
    }
    this.renderer = new T.WebGLRenderer({ canvas, context, antialias: true, alpha: false })
    this.maxDpr = software ? 1 : 2
    this.maxBufferSize = Math.min(
      this.renderer.capabilities.maxTextureSize, context.getParameter(context.MAX_RENDERBUFFER_SIZE)
    )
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
      const style = getComputedStyle(container)
      const pigment = rarity => new T.Color(style.getPropertyValue('--slip-' + rarity).trim())
      // Keep the lacquer's relief, but keep the amber bamboo grain out of its pigment.
      const lacquerTip = rarity => {
        const color = pigment(rarity)
        return m.make('glaze', {
          map: null, color: color.clone().multiplyScalar(.25), emissive: color, emissiveIntensity: .75,
          specularIntensity: .25, envMapIntensity: .25
        })
      }
      this.foil = new T.ShaderMaterial({
        ...foilShader,
        uniforms: { time: { value: 0 }, pigment: { value: pigment('legendary') } }
      })
      this.tips = {
        common: lacquerTip('common'),
        rare: lacquerTip('rare'),
        epic: lacquerTip('epic'),
        legendary: this.foil
      }
      this.objects = []
      this.sticks = []
      this.weights = []
      this.trays = []
      this.reels = []
      this.glints = []
      this.moves = new Set()
      this.focus = { x: 0, drawWide: 0, weights: 0, film: 0 }
      this.lookAt = new T.Vector3()
      this.target = new T.Vector3()
      this.eye = new T.Vector3()
      this.hoverPoint = new T.Vector3()
      this.hoverSize = new T.Vector3()
      this.phase = 'draw'
      this.speed = 0
      this.curtain = false
      this.elapsed = 0
      this.renderScale = 1
      this.slowFrames = 0
      this.shadowUntil = 0.6
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      this.desk = makeDesk(this.scene, m, this.contactMaterial)
      if (!projectorOnly) {
        this.makeShaker()
        this.makeTrays()
      }
      this.makeReels()
      if (projectorOnly && onPlayback) this.makePlaybackControls()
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
        // Resolve the tap before an airborne weight can clear the pan beneath the finger.
        this.pressTarget = this.phase === 'weights' ? this.targetAt(e) : undefined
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
          this.pick(e, this.pressTarget)
        this.drag = null
        this.pressTarget = undefined
      }
      this.cancel = (e) => {
        if (e.pointerType !== 'touch') {
          this.hover(null)
          this.callbacks.onInspect(null)
        }
        this.drag = null
        this.pressTarget = undefined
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
    const chars = [...text], cell = 80, columns = vertical ? 1 : chars.length, rows = vertical ? chars.length : 1
    const canvas = document.createElement('canvas')
    canvas.width = cell * columns
    canvas.height = cell * rows
    const c = canvas.getContext('2d')
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy())
    const paint = () => {
      if (this.dead) return
      c.clearRect(0, 0, canvas.width, canvas.height)
      c.fillStyle = '#' + new T.Color(color).getHexString()
      c.font = '74px "Shrine Kai", "KaiTi", "Songti SC", serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      chars.forEach((ch, i) => c.fillText(ch, cell * (0.5 + (vertical ? 0 : i)), cell * (0.5 + (vertical ? i : 0))))
      map.needsUpdate = true
    }
    const face = loadLabelFont()
    paint()
    if (face.status === 'loading') face.loaded.then(paint).catch(() => {})
    const obj = new T.Mesh(new T.PlaneGeometry(size * columns, size * rows),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }))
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
    craftShaker(g, this.finishes)
    const blank = new T.Group()
    craftSlat(blank, this.finishes, this.tips.common)
    this.packedSlips = Array.from({ length: TALENT_DRAW_SIZE }, (_, i) => {
      const slip = blank.clone()
      slip.rotation.y = Math.PI
      g.add(slip)
      return position(slip, ((i % 3) - 1) * 0.35, 1.74 + Math.sin(i * 1.8) * 0.1, (Math.floor(i / 3) - 1.5) * 0.095)
    })
    this.shakerShade = contact(this.scene, this.contactMaterial.clone(), -3.25, -0.6, 0.99, 0.91)
    this.mark(g, '御神签', 0.28, 0, 1.4, 0.754, { vertical: true, color: palette.paper })
    this.objects.push(g)
    g.userData.action = 'shake'
    craftSlot(this.scene, this.finishes, 0)
    contact(this.scene, this.contactMaterial, 0, 3.05, 1.48, 0.43)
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
    const { reels, crank } = craftProjector(g, this.finishes)
    this.reels = reels
    this.crank = crank
    contact(this.scene, this.contactMaterial, 24, 0, 2.43, 1.52)
    this.card = new T.Group()
    g.add(position(this.card, -0.53, 0.52, 1.15))
    this.card.rotation.x = -0.58
    box(this.card, this.finishes.paper, 0, 0, 0, 1.65, 1.24, 0.044, 0.024)
    this.developer = new T.ShaderMaterial({
      uniforms: {
        time: { value: 0 }, developed: { value: 0 }, exposure: { value: 0 },
        image: { value: null }, aspect: { value: 1.33 }
      },
      vertexShader: foilShader.vertexShader,
      fragmentShader: `varying vec2 p;uniform float time,developed,exposure,aspect;uniform sampler2D image;
        float hash(vec2 xy){return fract(sin(dot(xy,vec2(41.7,113.5)))*43758.54);}
        void main(){float grain=hash(floor(p*230.));float fog=.5+.5*sin(3.2*p.y+6.*p.x+time*.8);
          vec3 emulsion=mix(vec3(.035,.048,.053),vec3(.34,.20,.087),fog*.60+grain*.12);
          emulsion+=exposure*vec3(.18,.07,.015)*exp(-8.*abs(p.y-.5-.35*sin(time*1.25)));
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
  makePlaybackControls() {
    const deck = this.playbackDeck = new T.Group()
    this.scene.add(deck)
    deck.visible = false
    this.deckAim = new T.Vector2()
    this.deckAnchor = new T.Vector3()
    this.deckPlane = new T.Plane(new T.Vector3(0, 1, 0), 0)
    this.playbackKeys = craftPlaybackControls(deck, this.finishes).map(cap => {
      const action = cap.userData.command
      const titles = action === 'pause' ? ['暂停', '继续'] : ['倍速', '常速']
      const faces = titles.map(title => this.mark(cap, title, .32, 0, 0, .072, { color: palette.paper }))
      this.objects.push(cap)
      return { action, cap, faces, box: null }
    })
    this.setPlayback(1)
  }
  setPlayback(speed, locked = false) {
    this.playbackLocked = locked
    for (const key of this.playbackKeys || []) {
      const alternate = key.action === 'pause' ? speed === 0 : speed === 3
      key.faces.forEach((face, i) => {
        face.visible = i === Number(alternate)
        face.material.opacity = locked ? .52 : 1
      })
    }
  }
  pressPlayback(action) {
    if (this.playbackLocked || this.phase !== 'film') return
    const key = this.playbackKeys?.find(key => key.action === action)
    if (!key) return
    if (!this.reduced) {
      this.shadowUntil = this.elapsed + .25
      this.tween(key.cap.position, {
        z: .07, duration: .065, ease: 'power2.out', overwrite: 'auto',
        onComplete: () => this.tween(key.cap.position, { z: .115, duration: .14, ease: 'power2.out', overwrite: 'auto' })
      })
    }
    this.callbacks.onPlayback(action)
  }
  projectPlaybackControls() {
    const w = this.viewWidth, h = this.viewHeight
    if (!w || !h) return
    this.camera.updateMatrixWorld()
    this.deckAim.set(0, -1 + 78 / h)
    this.ray.setFromCamera(this.deckAim, this.camera)
    this.deckPlane.constant = 0
    if (!this.ray.ray.intersectPlane(this.deckPlane, this.deckAnchor)) return
    const depth = -this.screenPoint.copy(this.deckAnchor).applyMatrix4(this.camera.matrixWorldInverse).z
    const worldPerPixel = 2 * depth * Math.tan(T.MathUtils.degToRad(this.camera.fov) / 2) / h
    const scale = worldPerPixel * T.MathUtils.clamp(w * .12, 66, 85)
    this.deckPlane.constant = -.55 * scale
    if (!this.ray.ray.intersectPlane(this.deckPlane, this.deckAnchor)) return
    const deck = this.playbackDeck
    deck.scale.setScalar(scale)
    deck.position.set(this.deckAnchor.x, .005, this.deckAnchor.z)
    deck.rotation.y = Math.atan2(this.camera.position.x - this.lookAt.x, this.camera.position.z - this.lookAt.z)
    deck.updateWorldMatrix(true, true)
    for (const key of this.playbackKeys) {
      let left = w, right = 0, top = h, bottom = 0
      for (let i = -1; i <= 1; i += 2) for (let j = -1; j <= 1; j += 2) {
        const p = this.screenPoint.set(i * .59, j * .30, .072).applyMatrix4(key.cap.matrixWorld).project(this.camera)
        const x = (1 + p.x) * w / 2, y = (1 - p.y) * h / 2
        left = Math.min(left, x)
        right = Math.max(right, x)
        top = Math.min(top, y)
        bottom = Math.max(bottom, y)
      }
      const width = Math.max(44, Math.round(right - left)), height = Math.max(44, Math.round(bottom - top))
      const x = Math.round((left + right - width) / 2), y = Math.round((top + bottom - height) / 2)
      const last = key.box
      if (last && x === last.x && y === last.y && width === last.width && height === last.height) continue
      key.box = { x, y, width, height }
      this.callbacks.onPlaybackLayout?.(key.action, key.box)
    }
  }
  size() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight
    if (!w || !h) return
    this.viewWidth = w
    this.viewHeight = h
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr)
    const ratio = Math.min(this.renderScale * dpr, this.maxBufferSize / Math.max(w, h))
    // The canvas follows the sliding pane in CSS. Allocate new MSAA buffers once the pane settles.
    const apply = () => {
      this.renderer.setDrawingBufferSize(w, h, ratio)
      this.optics.size(w, h, ratio)
    }
    clearTimeout(this.resizeTimer)
    if (this.cameraReady) this.resizeTimer = setTimeout(apply, 80)
    else apply()
  }
  setPhase(phase) {
    this.phase = phase
    if (this.playbackDeck) this.playbackDeck.visible = phase === 'film'
    this.shadowUntil = this.elapsed + 1.1
    this.hover(null)
    this.tween(this.focus, {
      x: phase === 'draw' ? 0 : phase === 'weights' ? 12 : 24,
      weights: phase === 'weights' ? 1 : 0,
      film: phase === 'film' ? 1 : 0,
      duration: this.reduced || !this.cameraReady ? 0 : 0.3,
      ease: 'power3.inOut',
      overwrite: 'auto'
    })
  }
  setSpeed(n) {
    const speed = Math.max(0, Number(n) || 0)
    if (this.speed && !speed && !this.curtain) this.audio.play('brake')
    this.speed = speed
  }
  setCurtain(curtain) {
    if (curtain && !this.curtain && this.speed) this.audio.play('brake')
    this.curtain = curtain
  }
  beginShake() {
    if (this.dealt || this.shakeStarted != null) return
    this.shakeStarted = this.elapsed
    this.shakeBeat = 0
    this.hover(null)
  }
  cancelShake() {
    if (this.dealt || this.shakeStarted == null) return
    this.shakeStarted = null
    this.setCupPose(0)
  }
  deal(talents, instant = false) {
    if (this.dealt) return
    this.beginShake()
    this.dealt = true
    const skip = instant || this.reduced
    this.tween(this.focus, { drawWide: 1, delay: skip ? 0 : .2, duration: skip ? 0 : .94, ease: 'sine.inOut' })
    talents.forEach((t, i) => {
      const g = this.packedSlips[PACK_ORDER[i]]
      g.userData = { action: 'stick', id: t.id }
      g.traverse(part => { if (part.material === this.tips.common) part.material = this.tips[t.rarity] })
      const letters = [...t.name].length
      const size = Math.min(0.248, 1.74 / letters)
      const looseLabel = this.mark(g, t.name, size, 0, -0.13, 0.05, { vertical: true })
      looseLabel.rotation.z = Math.PI
      // Keep even a long name between the lacquer tip and the selection seal.
      const slotLabel = this.mark(g, t.name, Math.min(size, 1.40 / letters), 0, -.03, .05)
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
      const seal = this.mesh(g, new T.CircleGeometry(0.105, 24), this.finishes.lacquer, 0, -0.87, 0.057)
      seal.visible = false
      this.sticks.push({
        g, t, looseLabel, slotLabel, seal, layout: {},
        home: new T.Vector3((i % 5 - 2) * 1.38, .05, i < 5 ? -1.82 : .98),
        homeRotation: rot(-X, 0, Math.PI)
      })
    })
    if (!skip) {
      this.pour = new ShrinePour(this.sticks.map(s => s.g), () => this.audio.play('wood_clack'))
      this.pour.advance(Math.min(.41, this.elapsed - this.shakeStarted))
      this.shakeStarted = this.elapsed - this.pour.time
    }
    for (const s of this.sticks) {
      this.scene.attach(s.g)
      this.objects.push(s.g)
    }
    if (skip) {
      this.setCupPose(POUR_END)
      this.finishRows()
    }
  }
  setCupPose(time) {
    placeShaker(this.shaker, time)
    const base = this.shaker.position
    this.shakerShade.position.set(base.x, .009, base.z)
    this.shakerShade.material.opacity = 1 - .94 * T.MathUtils.smoothstep(base.y, .08, .8)
  }
  advancePour(time) {
    if (this.arrangeStarted != null) {
      this.arrangeRows(this.elapsed - this.arrangeStarted)
      return
    }
    if (this.pour) {
      // Keep the cup and rigid bodies on the same clock, even when a slow renderer skips a frame.
      this.pour.advance(Math.min(time, this.pour.time + .10))
      time = this.pour.time
      this.pour.slips.forEach((pose, i) => {
        this.sticks[i].g.position.copy(pose.position)
        this.sticks[i].g.quaternion.copy(pose.rotation)
      })
    }
    this.setCupPose(time)
    const beat = time >= .46 ? 2 : time >= .2 ? 1 : 0
    if (beat > this.shakeBeat) this.audio.play('shaker_rattle')
    this.shakeBeat = beat
    if (this.pour?.settled) {
      this.pour = null
      this.arrangeStarted = this.elapsed
      for (const s of this.sticks) {
        s.fromPile = s.g.position.clone()
        s.pileRotation = s.g.quaternion.clone()
      }
      this.callbacks.onArrange?.()
    }
  }
  arrangeRows(time) {
    // Let the loose pile read, then straighten and turn over the sticks in row order.
    const duration = .59, hold = .16, stagger = .021
    this.sticks.forEach((s, i) => {
      const u = T.MathUtils.smootherstep(time - hold - i * stagger, 0, duration)
      if (!u) return
      s.g.position.lerpVectors(s.fromPile, s.home, u)
      s.g.position.y += (.23 + .06 * (i % 3)) * Math.sin(Math.PI * u)
      const q = s.g.quaternion.slerpQuaternions(s.pileRotation, s.homeRotation, u)
      // An overturned stick may roll through its edge. Its corners must clear the desk while rotating.
      const height = .1725 * Math.abs(2 * (q.x * q.y + q.z * q.w)) +
        1.09 * Math.abs(1 - 2 * (q.x * q.x + q.z * q.z)) + .043 * Math.abs(2 * (q.y * q.z - q.x * q.w))
      s.g.position.y = Math.max(s.g.position.y, height)
    })
    if (time >= hold + duration + (this.sticks.length - 1) * stagger) this.finishRows()
  }
  finishRows() {
    for (const s of this.sticks) {
      s.g.position.copy(s.home)
      s.g.quaternion.copy(s.homeRotation)
      s.pose = 'rest'
    }
    this.shakeStarted = null
    this.landed = true
    this.callbacks.onLanded(this.sticks.map(s => s.t))
  }
  poseSlip(s, pose, instant) {
    if (s.pose === pose) return
    const seated = pose === 'seated'
    s.motion?.kill()
    s.motion = null
    s.pose = pose
    const sealFrom = s.seal.visible ? s.seal.scale.x : 0
    const end = seated ? new T.Vector3(0, 0.22, 3.05) : s.home
    const facing = seated ? rot(-X, 0, X) : s.homeRotation
    const start = s.g.position.clone(),
      rotation = s.g.quaternion.clone()
    const wasHorizontal = s.slotLabel.visible
    const update = (progress) => {
      s.g.position.lerpVectors(start, end, progress)
      s.g.position.y += (seated ? .92 : .50) * Math.sin(Math.PI * progress)
      s.g.quaternion.slerpQuaternions(rotation, facing, progress)
      const horizontal = progress < 0.48 ? wasHorizontal : seated
      s.slotLabel.visible = horizontal
      s.looseLabel.visible = !horizontal
      const sealScale = T.MathUtils.lerp(sealFrom, pose === 'rest' ? 0 : 1, T.MathUtils.smoothstep(progress, 0.45, 0.9))
      s.seal.scale.setScalar(sealScale)
      s.seal.visible = sealScale > 0.001
    }
    if (instant) {
      update(1)
      return
    }
    const travel = { progress: 0 }, duration = .54
    this.shadowUntil = Math.max(this.shadowUntil, this.elapsed + duration)
    s.motion = this.tween(travel, {
      progress: 1,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => update(travel.progress),
      onComplete: () => {
        s.motion = null
        if (seated && this.phase === 'draw') this.audio.play('wood_clack')
      }
    })
  }
  select(id) {
    if (!this.landed) return
    for (const s of this.sticks) {
      this.poseSlip(s, s.t.id === id ? 'seated' : 'rest', this.reduced)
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
  projectTrayReadings() {
    this.camera.updateMatrixWorld()
    const compact = this.viewWidth < 580 || this.viewHeight < 340
    for (const { g } of this.trays) {
      const point = this.screenPoint.copy(g.position)
      point.x += compact ? .82 : 1.16
      point.y += compact ? .17 : .32
      point.z += compact ? 1.06 : .46
      point.project(this.camera)
      const x = Math.round((point.x + 1) * this.viewWidth / 2)
      const y = Math.round((1 - point.y) * this.viewHeight / 2)
      const visible = Math.abs(point.x) <= 1 && Math.abs(point.y) <= 1 && Math.abs(point.z) <= 1
      this.callbacks.onTrayLayout(g.userData.key, x, y, visible)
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
        g.userData = { action: 'weight', key }
        this.scene.add(g)
        this.objects.push(g)
        if (!this.weightModel) {
          this.weightModel = new T.Group()
          craftWeight(this.weightModel, this.finishes)
        }
        for (const part of this.weightModel.children) g.add(part.clone())
        const b = new C.Body({ mass: 0.19, shape: new C.Cylinder(0.2, 0.2, 0.16, 14), angularDamping: 0.55 })
        b.position.set(
          tray.g.position.x + Math.cos(a) * 0.6,
          tray.g.position.y + 0.72 + Math.floor(n / 6) * 0.22,
          tray.g.position.z + Math.sin(a) * 0.6
        )
        b.quaternion.setFromEuler((Math.random() - 0.5) * 0.25, a, (Math.random() - 0.5) * 0.25)
        const firstContact = ({ body }) => {
          if (body !== tray.base && !this.weights.some((w) => w.body === body)) return
          b.removeEventListener('collide', firstContact)
          if (this.phase === 'weights') this.audio.play('weight_drop')
        }
        b.addEventListener('collide', firstContact)
        g.position.copy(b.position)
        g.quaternion.copy(b.quaternion)
        this.world.addBody(b)
        this.weights.push({ key, g, body: b })
      }
      while (tray.count > count) {
        const picked = this.weights.findIndex((w) => w.g === this.pickedWeight && w.key === key)
        const j = picked >= 0 ? picked : this.weights.findLastIndex((w) => w.key === key)
        const [w] = this.weights.splice(j, 1)
        w.g.userData.action = 'lifting'
        if (this.hovered === w.g) this.hover(null)
        this.world.removeBody(w.body)
        // A picked weight can be supporting another sleeping piece.
        for (const other of this.weights) if (other.key === key) other.body.wakeUp()
        this.flyWeight(w.g)
        tray.count--
      }
    })
  }
  flyWeight(g) {
    const remove = () => {
      this.objects.splice(this.objects.indexOf(g), 1)
      g.removeFromParent()
    }
    if (this.reduced || this.phase !== 'weights') {
      remove()
      return
    }
    const start = g.position.clone(), facing = g.quaternion.clone()
    const exit = start.clone().project(this.camera)
    const side = exit.x < 0 ? -1 : 1
    const spinAxis = new T.Vector3(.24, .32, -side).normalize()
    const flight = { progress: 0 }
    this.tween(flight, {
      progress: 1, duration: .54, ease: 'none',
      onUpdate: () => {
        g.visible = this.phase === 'weights'
        if (!g.visible) return
        // Unproject the side of the current frame at the coin's launch depth, including after a resize.
        exit.copy(start).project(this.camera)
        exit.x = side * 1.16
        exit.unproject(this.camera)
        const t = flight.progress
        const height = T.MathUtils.clamp(start.distanceTo(exit) * .46, .95, 2.2)
        g.position.lerpVectors(start, exit, t)
        g.position.y += 4 * height * t * (1 - t)
        g.quaternion.copy(facing)
        g.rotateOnWorldAxis(spinAxis, t * Math.PI * 2)
      },
      onComplete: remove
    })
  }
  async film(key, src, status = src ? 'ready' : 'pending') {
    const loadId = (this.filmLoad = (this.filmLoad || 0) + 1)
    this.shadowUntil = this.elapsed + 0.9
    const newCard = this.cardKey !== key || !this.card.visible
    this.cardKey = key
    this.card.visible = !!key
    const u = this.developer.uniforms
    gsap.killTweensOf(u.developed)
    u.developed.value = 0
    u.exposure.value = status === 'pending' ? 1 : 0
    u.image.value?.dispose()
    u.image.value = null
    if (!key) return
    if (newCard) {
      this.card.position.y = 0.5
      this.tween(this.card.position, { y: 0.88, duration: this.reduced ? 0 : 0.6, ease: 'power2.out', overwrite: true })
    }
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
      // A weight being lifted still covers the pan until it clears the pointer.
      if (a === 'lifting' && this.phase === 'weights') return null
      if (
        (a === 'shake' && this.phase === 'draw' && !this.dealt) ||
        (a === 'stick' && this.phase === 'draw' && this.landed) ||
        ((a === 'tray' || a === 'weight') && this.phase === 'weights') ||
        (a === 'playback' && this.phase === 'film' && !this.playbackLocked) ||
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
    if (o?.userData.action === 'stick') this.audio.play('paper_flip')
  }
  updateHover(dt) {
    const ring = this.hoverRing, target = this.hovered?.userData.action === 'playback' ? null : this.hovered
    const blend = this.reduced ? 1 : 1 - Math.exp(-18 * dt)
    if (target) {
      target.getWorldPosition(this.hoverPoint)
      const a = target.userData.action
      const radius = a === 'tray' ? 1.2 : a === 'shake' ? 0.92 : a === 'photo' ? 0.96 : 0.29
      this.hoverPoint.y = a === 'weight' ? target.position.y + 0.11 : a === 'tray' ? target.position.y + 0.06 : 0.037
      this.hoverSize.set(radius, radius * (a === 'stick' ? 3.75 : 0.92), 1)
      const follow = ring.material.opacity < 0.005 ? 1 : blend
      ring.position.lerp(this.hoverPoint, follow)
      ring.scale.lerp(this.hoverSize, follow)
      ring.rotation.z = T.MathUtils.lerp(ring.rotation.z, a === 'stick' ? target.rotation.z : 0, follow)
    }
    ring.material.opacity = T.MathUtils.lerp(ring.material.opacity, target ? 0.46 : 0, blend)
    ring.visible = ring.material.opacity > 0.002
  }
  pick(e, o = this.targetAt(e)) {
    if (!o) {
      this.callbacks.onInspect(null)
      return
    }
    const a = o.userData.action
    if (a === 'shake') this.callbacks.onShake()
    if (a === 'stick') this.callbacks.onPick(o.userData.id, e.pointerType)
    if (a === 'tray') this.callbacks.onWeight(o.userData.key, 1)
    if (a === 'weight') {
      // The allocation watcher chooses the tapped piece when it applies this debit.
      // A blocked click must not affect a later debit from the side panel.
      this.pickedWeight = o
      this.callbacks.onWeight(o.userData.key, -1)
      queueMicrotask(() => { if (this.pickedWeight === o) this.pickedWeight = null })
    }
    if (a === 'photo') this.callbacks.onPreview()
    if (a === 'playback') this.pressPlayback(o.userData.command)
  }
  tick(now) {
    if (this.dead) return
    const reelsTurning = this.phase === 'film' && this.speed > 0 && !this.curtain && !this.reduced
    const moving = this.shakeStarted != null || (this.dealt && !this.landed) || this.moves.size > 0 || reelsTurning
    if (document.hidden || (this.reduced && !moving && now - this.last < 1000 / 18)) {
      if (document.hidden) this.last = now
      this.frame = requestAnimationFrame((t) => this.tick(t))
      return
    }
    const elapsed = Math.min((now - this.last) / 1000, 0.35),
      dt = Math.min(elapsed, 0.075)
    this.slowFrames = elapsed > 0.075 && !this.reduced ? this.slowFrames + 1 : 0
    if (this.slowFrames >= 12 && this.renderScale > 0.85) {
      this.renderScale = Math.max(0.85, this.renderScale - 0.075)
      this.slowFrames = 0
      this.size()
    }
    this.last = now
    this.elapsed += elapsed
    if (this.shakeStarted != null && !this.reduced) {
      const time = this.elapsed - this.shakeStarted
      this.advancePour(this.dealt ? time : Math.min(time, .41))
    }
    for (const tray of this.trays) {
      tray.g.position.y += (0.82 - 0.025 * tray.count - tray.g.position.y) * Math.min(1, dt * 12)
      tray.spring.scale.y = tray.g.position.y / 0.8
      tray.dial.rotation.z +=
        ((0.68 - Math.min(tray.count, 20) * 0.068) * Math.PI - tray.dial.rotation.z) * Math.min(1, dt * 14)
      tray.base.position.y = tray.g.position.y
      tray.base.aabbNeedsUpdate = true
    }
    if (this.phase === 'weights' && this.weights.length) this.world.step(1 / 60, dt, 5)
    for (const w of this.weights) {
      w.g.position.copy(w.body.position)
      w.g.quaternion.copy(w.body.quaternion)
    }
    this.foil.uniforms.time.value = this.developer.uniforms.time.value = this.elapsed
    this.glints.forEach((glint, i) => {
      glint.material.opacity = this.reduced ? 0.7 : 0.52 + Math.sin(this.elapsed * 2.1 + i) * 0.32
    })
    if (reelsTurning) {
      const angle = 1.5 * this.speed * elapsed
      for (const reel of this.reels) reel.rotation.z -= angle
      this.crank.rotation.x -= angle
    }
    const f = this.focus,
      draw = 1 - f.weights - f.film,
      wide = f.drawWide
    // Follow the lifted rim during the pullback, then bring the gaze down to the mat.
    const lift = 3.2 * wide * (1 - wide)
    const x = f.x + draw * -2.72 * (1 - wide),
      y = draw * (1.54 - .99 * wide + lift) + f.weights * 0.55 + f.film * 1.37
    const fitW = draw * (2.8 + wide * 1.82) + f.weights * 3.78 + f.film * 2.6
    const fitH = draw * (2.40 + wide * 1.59) + f.weights * 3.17 + f.film * 2.07
    // Widen the vertical lens in portrait so the ten slips fit without putting the camera deep in the room fog.
    const lens = Math.tan(T.MathUtils.degToRad(18)) * (1 + draw * Math.max(0, 1 / this.camera.aspect - 1))
    const follow = !this.cameraReady || this.reduced ? 1 : 1 - Math.exp(-15 * dt)
    const fov = T.MathUtils.lerp(this.camera.fov, T.MathUtils.radToDeg(2 * Math.atan(lens)), follow)
    if (Math.abs(this.camera.fov - fov) > 0.001) {
      this.camera.fov = fov
      this.camera.updateProjectionMatrix()
    }
    const distance = Math.max(fitH, fitW / this.camera.aspect) / lens
    const filmTargetZ = this.playbackDeck ? 1.83 - 1.08 * T.MathUtils.smoothstep(this.viewHeight, 190, 600) : .12
    this.target.set(x, y, draw * (-.4 + wide * .1) + f.weights * 0.24 + f.film * filmTargetZ)
    this.eye.set(
      draw * (0.22 - 0.19 * wide) + f.weights * 0.06 + f.film * 0.27,
      draw * (0.43 + 0.53 * wide) + f.weights * 0.96 + f.film * 0.47,
      0.85
    ).normalize().multiplyScalar(distance).add(this.target)
    this.camera.position.lerp(this.eye, follow)
    this.lookAt.lerp(this.target, follow)
    this.camera.lookAt(this.lookAt)
    this.cameraReady = true
    if (this.phase === 'draw' && this.landed) this.projectSlips()
    if (this.phase === 'weights') this.projectTrayReadings()
    if (this.phase === 'film' && this.playbackDeck) this.projectPlaybackControls()
    this.updateHover(dt)
    this.optics.lightAt(this.lookAt.x)
    this.desk.tick(f.x, this.reduced ? 0 : this.elapsed, this.camera)
    this.renderer.shadowMap.needsUpdate = this.elapsed < this.shadowUntil || moving
    try {
      this.optics.draw(
        this.phase === 'film' || (this.phase === 'draw' && this.sticks.some((s) => s.t.rarity === 'legendary'))
      )
    } catch (error) {
      if (!this.onFirstFrame || !this.callbacks.onUnavailable) throw error
      this.callbacks.onUnavailable()
      return
    }
    if (this.onFirstFrame) {
      this.onFirstFrame()
      this.onFirstFrame = null
    }
    this.frame = requestAnimationFrame((t) => this.tick(t))
  }
  dispose() {
    if (this.dead) return
    this.dead = true
    cancelAnimationFrame(this.frame)
    clearTimeout(this.resizeTimer)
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
      if (o.geometry) geometries.add(o.geometry)
      for (const m of [].concat(o.material || [])) {
        materials.add(m)
        for (const value of Object.values(m)) if (value?.isTexture) textures.add(value)
        for (const u of Object.values(m.uniforms || {})) if (u.value?.isTexture) textures.add(u.value)
      }
    })
    if (this.foil) materials.add(this.foil)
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
