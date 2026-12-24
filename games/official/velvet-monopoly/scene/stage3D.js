import * as T from 'three'
import { gsap } from 'gsap/gsap-core.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import {
  Atelier,
  W,
  D,
  EDGE_STEP,
  TILE_COUNT,
  parcels,
  place,
  lotPlace,
  trackTop,
  lotTop,
  parkTop,
  bands,
  seats,
  building,
  incense,
  seal,
  landmark,
} from './atelier.js'
import { crownProp } from './toyArchitecture.js'
import { lighting, stage, pawn } from './tabletop.js'
import { dieGeometry } from './dice.js'
import { WaterMotion } from './waterMotion.js'
import { bakeMiniatures, updateMiniatures, SCENERY_LAYER, setSceneryLayer } from './miniatureMotion.js'
import { MobileBoardCache } from './mobileBoardCache.js'
import { paintTileTexture, tilePrintKey } from './tileArtwork.js'
import { labelOccluders, tileLabelLayout } from './tileLabelLayout.js'
import { viewFrame, pawnSlot, cameraAim, boardPixelRatio, touchAim } from './boardView.js'

const up = new T.Vector3(0, 1, 0)
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const artLayerCSS = `
.vm-pawn-portrait,.vm-owner-flag,.vm-player-pin,.vm-turn-arrow,.vm-turn-halo{position:absolute;left:0;top:0;pointer-events:none;box-sizing:border-box;}
.vm-pawn-portrait,.vm-owner-flag{object-fit:cover;object-position:50% 25%;border-radius:50%;user-select:none;}
.vm-player-pin{display:grid;place-items:center;background:#fff2ae;color:#5d3822;border:1.5px solid #b96d34;box-shadow:0 1px 2px #7956366b;border-radius:5px;font:900 8px/1 system-ui;white-space:nowrap;}
.vm-turn-arrow{display:grid;place-items:center;filter:drop-shadow(0 1px 0 #8a4b1e) drop-shadow(0 2px 4px rgba(105,54,18,0.38));}
.vm-turn-arrow>svg{width:100%;height:100%;animation:vm-arrow .75s ease-in-out infinite alternate;}
.vm-turn-halo{border-radius:50%;transform-origin:center;}
.vm-turn-halo>i{display:block;width:100%;height:100%;border-radius:50%;background:conic-gradient(from 40deg,#f99b27 0deg,#fffbe0 65deg,transparent 88deg,transparent 140deg,#ffc354 165deg,#fffbe0 235deg,transparent 254deg,transparent 320deg,#f99b27);mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:vm-turn 3s linear infinite;}
.vm-player-pin[hidden]{display:none}
.vm-occluded .vm-turn-arrow>svg,.vm-occluded .vm-turn-halo>i{animation-play-state:paused}
@keyframes vm-turn{to{transform:rotate(360deg)}}
@keyframes vm-arrow{from{transform:translateY(0)}to{transform:translateY(-24%)}}
@media(prefers-reduced-motion: reduce){.vm-turn-arrow>svg,.vm-turn-halo>i{animation:none}}
`

const crownSVG = `<svg viewBox="0 0 36 30" aria-hidden="true">
  <path d="M4 18 L2 6 L11 13 L18 3 L25 13 L34 6 L32 18 Z" fill="#ffd94a" stroke="#995610" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="4" y="18" width="28" height="4.5" rx="2.2" fill="#ffb82b" stroke="#995610" stroke-width="2"/>
  <circle cx="18" cy="3" r="2.2" fill="#fff7bf" stroke="#995610" stroke-width="1.4"/>
  <path d="M13 24.5 L23 24.5 L18 29.2 Z" fill="#ff6e42" stroke="#993414" stroke-width="1.5" stroke-linejoin="round"/>
</svg>`

function contactMap() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const c = canvas.getContext('2d'),
    g = c.createRadialGradient(48, 48, 0, 48, 48, 48)
  g.addColorStop(0, 'rgba(54,56,36,.52)')
  g.addColorStop(0.5, 'rgba(58,54,36,.22)')
  g.addColorStop(1, 'rgba(58,54,36,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 96, 96)
  return new T.CanvasTexture(canvas)
}

export class Stage3D {
  constructor(canvas, context, container, draw) {
    this.container = container
    this.draw = draw
    this.picks = []
    this.lots = []
    this.pawns = []
    this.tweens = new Set()
    this.scene = new T.Scene()
    this.scene.background = null
    this.camera = new T.OrthographicCamera(-9, 9, 6, -6, 0.1, 75)
    this.renderer = new T.WebGLRenderer({
      canvas,
      context,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setClearColor(0, 0)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.toneMapping = T.NeutralToneMapping
    this.renderer.toneMappingExposure = 1.06
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.maxAnisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy() || 4)

    // 4-sample MSAA EffectComposer keeping sky alpha intact and every edge razor-sharp
    const samples = Math.min(4, this.renderer.capabilities.maxSamples || 0)
    this.targetBuffer = new T.WebGLRenderTarget(1, 1, {
      samples,
      type: this.renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType,
      depthBuffer: true,
      stencilBuffer: false,
    })
    this.composer = new EffectComposer(this.renderer, this.targetBuffer)
    this.renderPass = new RenderPass(this.scene, this.camera)
    this.renderPass.clearColor = new T.Color(0, 0, 0)
    this.renderPass.clearAlpha = 0
    this.outputPass = new OutputPass()
    this.composer.addPass(this.renderPass)
    this.composer.addPass(this.outputPass)

    this.light = lighting(this.renderer, this.scene)
    for (const child of this.scene.children) {
      if (child.isLight) child.layers.enable(SCENERY_LAYER)
    }
    this.a = new Atelier(this.maxAnisotropy, () => {
      if (this.boardCache) this.boardCache.dirty = true
      draw()
    })
    this.staticBoard = stage(this.a, this.scene)
    this.water = new WaterMotion(this.scene)
    this.gardenTime = 0
    this.lastGardenFrame = null
    this.wheelEvent = { angle: 0 }
    this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    this.ambientChange = () => {
      clearTimeout(this.waterTimer)
      this.waterTimer = 0
      this.lastGardenFrame = null
      if (!document.hidden) this.draw()
    }
    this.reducedMotion.addEventListener('change', this.ambientChange)
    document.addEventListener('visibilitychange', this.ambientChange)

    this.wheel = new T.Group()
    const [wheelX, wheelZ] = lotPlace(14)
    this.wheel.position.set(wheelX, lotTop + 0.88, wheelZ + 0.05)
    this.wheel.rotation.order = 'YXZ'
    landmark(this.a, this.wheel, 14)
    this.a.bake(this.wheel)
    this.scene.add(this.wheel)

    this.focusPoint = { x: 0, z: 0, zoom: 1 }
    this.ray = new T.Raycaster()
    this.ray.layers.enable(SCENERY_LAYER)
    this.v = new T.Vector3()
    this.shadowMap = contactMap()
    this.shadowMat = new T.MeshBasicMaterial({
      map: this.shadowMap,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
    this.flat = new T.PlaneGeometry(1, 1)
    this.invisible = new T.MeshBasicMaterial({ visible: false })
    this.markMat = new T.MeshBasicMaterial({ color: '#ef7631', toneMapped: false })
    this.ownerRingMat = new T.MeshBasicMaterial({ color: '#14b8ad', toneMapped: false })
    this.trailMat = new T.MeshBasicMaterial({ color: '#fff8c8', toneMapped: false })
    this.pulseMat = new T.MeshBasicMaterial({
      color: '#ffb442',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    })
    this.pulse = new T.Mesh(new T.RingGeometry(0.68, 0.78, 54), this.pulseMat)
    this.pulse.rotation.x = -Math.PI / 2
    this.pulse.visible = false
    this.scene.add(this.pulse)

    const softDot = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <alphatest_fragment>',
        'diffuseColor.a *= exp(-15.0*dot(gl_PointCoord-.5,gl_PointCoord-.5)); if(diffuseColor.a < .025) discard;',
      )
    }
    this.smokeMat = new T.PointsMaterial({
      color: 0x9e9aed,
      size: 0.072,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    })
    this.smokeMat.onBeforeCompile = softDot

    this.steamMat = new T.PointsMaterial({
      color: 0xffffff,
      size: 0.092,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
    this.steamMat.onBeforeCompile = softDot

    this.css = document.createElement('style')
    this.css.textContent = artLayerCSS
    this.container.append(this.css)
    this.arrow = this.overlay('vm-turn-arrow')
    this.arrow.innerHTML = crownSVG
    this.halo = this.overlay('vm-turn-halo', 'i')
    this.pin = this.overlay('vm-player-pin')
    this.pin.textContent = '♛ 我'

    const enamel = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.035, roughness: 0.29 })
    this.dice = [new T.Mesh(undefined, enamel), new T.Mesh(undefined, enamel)]
    this.diceShadows = this.dice.map((die, i) => {
      die.castShadow = die.receiveShadow = true
      die.position.set(i ? 0.57 : -0.72, parkTop + 0.349, i ? 0.3 : -0.18)
      die.rotation.y = i ? 0.35 : -0.41
      this.scene.add(die)
      return this.shadow(die.position.x, parkTop + 0.015, die.position.z, 0.89, 0.8)
    })
    for (let i = 0; i < TILE_COUNT; i++) this.createLot(i)
    for (let i = 0; i < 4; i++) this.createPawn(i)
    this.renderer.shadowMap.needsUpdate = true
  }
  overlay(className, child) {
    const el = document.createElement('span')
    el.className = className
    el.hidden = true
    el.setAttribute('aria-hidden', 'true')
    if (child) el.append(document.createElement(child))
    this.container.append(el)
    return el
  }
  image(className) {
    const img = document.createElement('img')
    img.alt = ''
    img.hidden = true
    img.draggable = false
    img.className = className
    this.container.append(img)
    return img
  }
  imageSource(img, src) {
    if (img.dataset.src === src) return
    img.dataset.src = src
    if (!src) {
      img.hidden = true
      img.removeAttribute('src')
      return
    }
    if (img.getAttribute('src') === src) return
    const next = new Image()
    next.onload = () => {
      if (this.dead || !img.parentNode || img.dataset.src !== src) return
      img.src = src
      img.hidden = false
      this.draw()
    }
    next.src = src
  }
  shadow(x, y, z, w, d) {
    const mesh = new T.Mesh(this.flat, this.shadowMat)
    mesh.rotation.x = -Math.PI / 2
    mesh.scale.set(w, d, 1)
    mesh.position.set(x, y, z)
    this.scene.add(mesh)
    return mesh
  }
  hitBox(parent, width, height, depth, coords, data) {
    const mesh = this.a.box(parent, width, height, depth, this.invisible, ...coords)
    mesh.userData.hit = data
    this.picks.push(mesh)
    return mesh
  }
  groundRing(x, y, z, width, depth, material) {
    const ring = new T.Mesh(new T.RingGeometry(0.91, 1, 64), material)
    ring.rotation.x = -Math.PI / 2
    ring.scale.set(width / 2, depth / 2, 1)
    ring.position.set(x, y, z)
    ring.visible = false
    this.scene.add(ring)
    return ring
  }
  createLot(i) {
    const [x, z] = place(i),
      [lx, lz] = lotPlace(i)
    const tileHit = { kind: 'tile', index: i, tile: i }
    this.hitBox(this.scene, W - 0.02, 0.14, D - 0.02, [x, trackTop - 0.065, z], tileHit)

    // Printed porcelain tile face plate (high-res CanvasTexture)
    const tileMat = new T.MeshPhysicalMaterial({
      color: '#ffffff',
      roughness: 0.39,
      metalness: 0.01,
      clearcoat: 0.65,
      clearcoatRoughness: 0.27,
      transparent: true,
    })
    const tileMesh = new T.Mesh(this.a.topPlateGeo(W - 0.16, D - 0.16, 0.105), tileMat)
    tileMesh.position.set(x, trackTop + 0.004, z)
    tileMesh.rotation.order = 'YXZ'
    tileMesh.receiveShadow = true
    tileMesh.castShadow = false
    this.scene.add(tileMesh)

    const model = new T.Group()
    model.position.set(lx, lotTop, lz)
    this.scene.add(model)
    model.userData.hit = tileHit
    const property = parcels.has(i)
    this.hitBox(this.scene, 1.52, 0.18, 1.14, [lx, lotTop - 0.07, lz], tileHit)
    if (!property)
      this.hitBox(this.scene, 1.38, i === 14 ? 1.78 : 1.45, 0.86, [lx, lotTop + 0.66, lz], tileHit)
    const ownerMark = this.groundRing(lx, lotTop + 0.025, lz, 1.56, 1.28, this.ownerRingMat)
    const plotMark = this.groundRing(lx, lotTop + 0.035, lz, 1.68, 1.4, this.markMat)
    const pathMark = this.groundRing(x, trackTop + 0.018, z, W - 0.06, D - 0.06, this.trailMat)
    const trap = new T.Group()
    trap.position.set(x + W * 0.37, trackTop, z - D * 0.35)
    this.scene.add(trap)
    this.lots.push({
      model,
      tileMesh,
      tileMat,
      tileTexture: null,
      tileSig: '',
      ownerMark,
      plotMark,
      pathMark,
      trap,
      property,
      steam: null,
      crown: null,
      level: null,
      owner: null,
    })
  }
  createPawn(i) {
    const token = pawn(this.a, i)
    this.scene.add(token.group)
    token.hit = this.hitBox(token.group, 0.56, 0.78, 0.52, [0, 0.38, 0], {
      kind: 'player',
      index: i,
      tile: 0,
    })
    token.shadow = this.shadow(0, trackTop + 0.012, 0, 0.64, 0.52)
    token.ring = this.groundRing(0, trackTop + 0.025, 0, 0.76, 0.64, this.markMat)
    token.img = this.image('vm-pawn-portrait')
    token.scale = 1
    this.pawns.push(token)
  }
  animate(target, props, complete) {
    if (reduced()) {
      const { duration, ease, overwrite, delay, ...values } = props
      Object.assign(target, values)
      complete?.()
      this.draw()
      return
    }
    const tween = gsap.to(target, {
      ...props,
      overwrite: true,
      onUpdate: () => {
        this.renderer.shadowMap.needsUpdate = true
        this.draw()
      },
      onComplete: () => {
        this.tweens.delete(tween)
        complete?.()
      },
      onInterrupt: () => this.tweens.delete(tween),
    })
    this.tweens.add(tween)
  }
  bounce(model) {
    if (!model?.children.length || reduced()) return
    gsap.killTweensOf(model.scale)
    setSceneryLayer(model, false)
    if (this.boardCache) this.boardCache.dirty = true
    model.scale.set(1.05, 0.8, 1.05)
    model.position.y = lotTop + 0.16
    this.animate(model.position, { y: lotTop, duration: 0.4, ease: 'bounce.out' })
    this.animate(model.scale, { x: 1, y: 1, z: 1, duration: 0.43, ease: 'back.out(2.5)' }, () => {
      setSceneryLayer(model, true)
      if (this.boardCache) this.boardCache.dirty = true
    })
  }
  clearLotProps(lot) {
    if (lot.steam) {
      lot.model.remove(lot.steam)
      lot.steam.geometry.dispose()
      lot.steam = null
    }
    if (lot.crown) {
      lot.model.remove(lot.crown)
      lot.crown.traverse((o) => {
        if (o.isMesh) o.geometry.dispose()
      })
      lot.crown = null
    }
  }
  replaceLot(t, i) {
    const lot = this.lots[i],
      owned = t.owner != null,
      level = owned ? t.level : 0
    if (lot.property && (lot.level !== level || lot.owner !== t.owner)) {
      const first = lot.level === null
      this.clearLotProps(lot)
      this.a.clearBaked(lot.model)
      if (owned) building(this.a, lot.model, level, bands[t.group], t.owner, i)
      else seal(this.a, lot.model, i, bands[t.group])
      const steamOrigin = lot.model.userData.steamOrigin
      const crownAnchor = lot.model.userData.crownAnchor
      bakeMiniatures(this.a, lot.model)
      if (this.boardCache) this.boardCache.dirty = true
      lot.roofHeight = 0
      if (owned) {
        for (const mesh of lot.model.children) {
          if (!mesh.isMesh) continue
          mesh.geometry.computeBoundingBox()
          lot.roofHeight = Math.max(lot.roofHeight, mesh.geometry.boundingBox.max.y)
        }
      }
      if (owned && steamOrigin) {
        const geo = new T.BufferGeometry()
        geo.setAttribute('position', new T.BufferAttribute(new Float32Array(14 * 3), 3))
        lot.steam = new T.Points(geo, this.steamMat)
        lot.steam.position.set(steamOrigin.x, steamOrigin.y, steamOrigin.z)
        lot.steam.frustumCulled = false
        lot.model.add(lot.steam)
      }
      if (owned && crownAnchor) {
        const crownHolder = new T.Group()
        crownHolder.position.set(crownAnchor.x, crownAnchor.y, crownAnchor.z)
        const unbaked = crownProp(this.a, crownHolder, { x: 0, y: 0, z: 0, scale: crownAnchor.scale })
        this.a.bake(crownHolder)
        lot.crown = crownHolder
        lot.model.add(lot.crown)
      }
      lot.level = level
      lot.owner = t.owner
      if (!first) this.bounce(lot.model)
    }
    if (lot.ownerMark) lot.ownerMark.visible = t.owner === 0
    if (owned) {
      lot.flag ||= this.image('vm-owner-flag')
      const owner = this.state.players[t.owner]
      lot.flag.style.outline = '1.5px solid ' + seats[t.owner]
      this.imageSource(lot.flag, owner.avatar || owner.portraits?.normal || '')
    } else if (lot.flag) {
      lot.flag.onload = lot.flag.onerror = null
      lot.flag.remove()
      lot.flag = null
    }
    if (lot.trapped !== !!t.trap) {
      if (lot.cloud) {
        lot.trap.remove(lot.cloud)
        lot.cloud.geometry.dispose()
        lot.cloud = null
      }
      this.a.clearBaked(lot.trap)
      lot.trapped = !!t.trap
      if (t.trap) {
        incense(this.a, lot.trap)
        this.a.bake(lot.trap)
        const geo = new T.BufferGeometry()
        geo.setAttribute('position', new T.BufferAttribute(new Float32Array(16 * 3), 3))
        lot.cloud = new T.Points(geo, this.smokeMat)
        lot.cloud.frustumCulled = false
        lot.trap.add(lot.cloud)
      }
    }
  }
  updateTileTextures() {
    if (!this.state || !this.frame) return
    const tall = this.frame.tall
    const blocks = labelOccluders(this)
    this.state.tiles.forEach((t, i) => {
      const lot = this.lots[i]
      const layout = tileLabelLayout(this, t, blocks)
      const sig = tilePrintKey(t, tall, this.state.players, layout.id)
      if (lot.tileSig === sig) return
      lot.tileSig = sig
      const oldTex = lot.tileTexture
      const nextTex = paintTileTexture(t, tall, this.maxAnisotropy, this.state.players, layout.values)
      lot.tileTexture = nextTex
      lot.tileMat.map = nextTex
      lot.tileMat.needsUpdate = true
      if (oldTex) oldTex.dispose()
      lot.tileMesh.geometry = tall
        ? this.a.topPlateGeo(D - 0.16, W - 0.16, 0.105)
        : this.a.topPlateGeo(W - 0.16, D - 0.16, 0.105)
      lot.tileMesh.rotation.y = tall ? Math.PI / 2 : 0
    })
  }
  update(state) {
    this.state = state
    state.tiles.forEach((t, i) => this.replaceLot(t, i))
    this.updateTileTextures()
    this.pawns.forEach((token, i) => {
      const p = state.players[i]
      token.group.visible = !!p
      if (!p) {
        this.imageSource(token.img, '')
        token.ring.visible = false
        return
      }
      if (token.tile != null && token.tile !== 14 && p.position === 14)
        this.animate(this.wheelEvent, {
          angle: this.wheelEvent.angle + Math.PI * 3.4,
          duration: 0.85,
          ease: 'power2.out',
        })
      token.tile = p.position
      token.gems.forEach((gem, j) => {
        gem.material = j < (p.attireLevel ?? 4) ? token.jewel : this.a.dark
      })
      this.imageSource(token.img, p.portraits?.[p.emotion] || p.portrait || p.avatar || '')
      this.setPawn(i, p.position)
    })
    this.highlight()
    this.renderer.shadowMap.needsUpdate = true
    this.draw()
  }
  setPawn(seat, tile, lift = 0, from = null, fraction = 1) {
    const token = this.pawns[seat]
    if (!token) return
    const target = pawnSlot(this.state, seat, tile, this.frame.tall)
    const prior = from == null ? target : pawnSlot(this.state, seat, from, this.frame.tall)
    const x = T.MathUtils.lerp(prior.x, target.x, fraction),
      z = T.MathUtils.lerp(prior.z, target.z, fraction)
    const size = T.MathUtils.lerp(prior.scale, target.scale, fraction)
    token.group.position.set(x, trackTop + 0.012 + lift, z)
    token.scale = size
    const stretch = from == null || reduced() ? 0 : Math.sin(2 * Math.PI * fraction) * 0.09
    token.group.scale.set(size * (1 - stretch * 0.42), size * (1 + stretch), size * (1 - stretch * 0.42))
    token.shadow.position.set(x, trackTop + 0.01, z)
    token.shadow.scale.set(0.62 * size, 0.5 * size, 1)
    token.ring.position.set(x, trackTop + 0.022, z)
    token.ring.scale.set(0.35 * size, 0.33 * size, 1)
    token.hit.userData.hit.tile = tile
    this.renderer.shadowMap.needsUpdate = true
    return token.group.position
  }
  land(seat) {
    const p = this.pawns[seat]
    if (!p || reduced()) return
    this.pulse.position.copy(p.group.position)
    this.pulse.position.y = trackTop + 0.03
    this.pulseSize = p.scale
    this.pulseStart = performance.now()
    this.pulse.visible = true
    this.draw()
  }
  resize(w, h, scoresBottom, layout, manualAim) {
    const resized = w !== this.w || h !== this.h || layout !== this.frame?.layout
    if (!this.frame || Boolean(layout) !== Boolean(this.frame.layout)) {
      // Keep the pip centres on the grid, without spending 46k triangles
      // on two dice that are only a few dozen pixels across on phones.
      this.dice.forEach((die, i) => {
        die.geometry.dispose()
        die.geometry = dieGeometry(i, layout ? 24 : 44)
        this.diceShadows[i].scale.set(layout ? 1.34 : 0.89, layout ? 1.18 : 0.8, 1)
      })
    }
    this.w = w
    this.h = h
    this.frame = viewFrame(w, h, scoresBottom, layout)
    const tall = this.frame.tall
    gsap.killTweensOf(this.focusPoint)
    Object.assign(this.focusPoint, manualAim || cameraAim(this.focused, this.inspected, tall))
    this.staticBoard.userData.faceCamera?.(tall)
    this.lots.forEach((lot) => {
      lot.model.rotation.y = tall ? Math.PI / 2 : 0
    })
    const [wx, wz] = lotPlace(14)
    this.wheel.position.set(wx + (tall ? 0.05 : 0), lotTop + 0.88, wz + (tall ? 0 : 0.05))
    this.wheel.rotation.y = tall ? Math.PI / 2 : 0
    const dpr = boardPixelRatio(w, h)
    if (resized || dpr !== this.dpr) {
      this.dpr = dpr
      this.renderer.setDrawingBufferSize(w, h, dpr)
      this.boardCache?.dispose()
      this.boardCache = null
      if (layout) {
        // Use the canvas' own MSAA on phones, without the two multisampled
        // HDR composer buffers or the extra full-screen output pass.
        this.composer.setSize(1, 1)
        this.camera.layers.disable(SCENERY_LAYER)
        const overview = this.camera.clone()
        this.placeCamera(overview, { x: 0, z: 0, zoom: 1 })
        this.boardCache = new MobileBoardCache(this.renderer, this.scene, overview, w, h, this.frame.elevation)
      } else {
        this.camera.layers.enable(SCENERY_LAYER)
        this.composer.setPixelRatio(dpr)
        this.composer.setSize(w, h)
        this.renderer.shadowMap.needsUpdate = true
      }
    }
    this.cameraFrame()
    if (this.state) {
      this.updateTileTextures()
      this.state.players.forEach((p, i) => this.setPawn(i, p.position))
    }
  }
  navigate(from, to) {
    this.inspected = null
    gsap.killTweensOf(this.focusPoint)
    const aim = touchAim(this.frame, this.frame.yaw, this.w, this.focusPoint, from, to)
    Object.assign(this.focusPoint, aim)
    this.draw()
    return aim
  }
  placeCamera(cam, { zoom, x, z }) {
    const { unit, yaw, elevation, centerY } = this.frame
    const pixels = unit * zoom
    cam.left = -this.w / (2 * pixels)
    cam.right = -cam.left
    cam.top = centerY / pixels
    cam.bottom = -(this.h - centerY) / pixels
    cam.position.set(
      x + Math.sin(yaw) * 20 * Math.cos(elevation),
      20 * Math.sin(elevation),
      z + Math.cos(yaw) * 20 * Math.cos(elevation),
    )
    cam.lookAt(x, 0, z)
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    return pixels
  }
  cameraFrame() {
    const cam = this.camera, { yaw } = this.frame
    this.pixelScale = this.placeCamera(cam, this.focusPoint)
    this.pawns.forEach((token) => {
      token.group.rotation.y = yaw
      if (token.badge) token.badge.quaternion.setFromAxisAngle(up, -yaw).multiply(cam.quaternion)
    })
  }
  screen(x, y, z) {
    const v = this.v.set(x, y, z).project(this.camera)
    return { x: ((v.x + 1) * this.w) / 2, y: ((1 - v.y) * this.h) / 2 }
  }
  position(el, pos, w, h) {
    el.style.width = w.toFixed(2) + 'px'
    el.style.height = h.toFixed(2) + 'px'
    el.style.transform =
      'translate3d(' + (pos.x - w / 2).toFixed(2) + 'px,' + (pos.y - h / 2).toFixed(2) + 'px,0)'
  }
  face(seat) {
    const token = this.pawns[seat],
      p = token.group.position
    if (token.badge) {
      const v = token.badge.localToWorld(this.v.set(0, 0, 0.054))
      return this.screen(v.x, v.y, v.z)
    }
    return this.screen(p.x, p.y + 0.455 * token.scale, p.z)
  }
  accessories() {
    const active = this.state?.active
    this.pawns.forEach((token, i) => {
      if (!token.group.visible) return
      const size = 0.422 * token.scale * this.pixelScale,
        pos = this.face(i)
      this.position(token.img, pos, size, size)
      token.img.style.zIndex = String(2 + Math.max(0, Math.round(pos.y * 0.1)))
      if (i === 0) {
        this.pin.hidden = false
        const w = Math.max(15, Math.min(30, size * 0.8)),
          h = Math.max(9, Math.min(13, size * 0.31))
        this.pin.style.fontSize = Math.max(6, h * 0.72) + 'px'
        this.pin.style.zIndex = String(3 + Math.round(pos.y * 0.1))
        this.position(this.pin, { x: pos.x - size * 0.1, y: pos.y + size * 0.5 }, w, h)
      }
      if (i === active) {
        this.arrow.hidden = false
        this.halo.hidden = false
        const p = token.group.position,
          base = this.screen(p.x, trackTop + 0.025, p.z)
        const arrowW = Math.max(12, Math.min(20, size * 0.48))
        const arrowH = arrowW * 0.84
        this.arrow.style.zIndex = String(4 + Math.round(pos.y * 0.1))
        this.position(this.arrow, { x: pos.x, y: pos.y - size * 0.58 - arrowH * 0.38 }, arrowW, arrowH)
        this.position(
          this.halo,
          base,
          token.scale * 0.76 * this.pixelScale,
          token.scale * 0.64 * this.pixelScale,
        )
      }
    })
    this.lots.forEach((lot) => {
      const img = lot.flag,
        anchor = lot.model.userData.flagAnchor
      if (!img || !anchor) return
      const v = lot.model.localToWorld(this.v.set(anchor.x, anchor.y, anchor.z))
      this.position(
        img,
        this.screen(v.x, v.y, v.z),
        anchor.width * this.pixelScale,
        anchor.height * this.pixelScale,
      )
    })
  }
  beginFollow() {
    gsap.killTweensOf(this.focusPoint)
    this.focused = this.inspected = null
    const { x, z, zoom } = this.focusPoint
    return { x, z, zoom }
  }
  render(time, followAim, animating) {
    if (followAim) Object.assign(this.focusPoint, followAim)
    if (document.hidden) return false
    this.cameraFrame()
    let active = false
    const isReduced = this.reducedMotion.matches
    const delta = this.lastGardenFrame == null ? 0 : Math.min(250, Math.max(0, time - this.lastGardenFrame))
    this.lastGardenFrame = time
    if (!isReduced) this.gardenTime += delta
    const pose = isReduced ? 0 : this.gardenTime
    this.water.update(pose)
    this.staticBoard.userData.updateMiniatures(pose)
    this.wheel.rotation.z = this.wheelEvent.angle + pose * 0.00013
    // The sun is fixed. Refresh the ambient shadow poses at a lower cadence
    // than the moving machinery; dice and pawn tweens still request each frame.
    const shadowTick = Math.floor(pose / 400)
    if (shadowTick !== this.shadowTick) {
      this.renderer.shadowMap.needsUpdate = true
      this.shadowTick = shadowTick
    }
    for (const lot of this.lots) {
      updateMiniatures(lot.model, pose)
      if (lot.cloud) {
        const attr = lot.cloud.geometry.attributes.position
        for (let j = 0; j < attr.count; j++) {
          const phase = (j * 0.618 + pose * 0.00048) % 1,
            theta = j * 2.4 + phase * 3.5
          attr.setXYZ(
            j,
            Math.sin(theta) * (0.015 + phase * 0.13),
            0.22 + phase * 0.5,
            Math.cos(theta) * (0.015 + phase * 0.13),
          )
        }
        attr.needsUpdate = true
      }
      if (lot.steam) {
        const attr = lot.steam.geometry.attributes.position
        for (let j = 0; j < attr.count; j++) {
          const phase = (j * 0.73 + 0.3 + pose * 0.00032) % 1,
            theta = j * 1.9 + phase * 2.1
          attr.setXYZ(
            j,
            Math.sin(theta) * (0.04 + phase * 0.11),
            phase * 0.34,
            Math.cos(theta) * (0.04 + phase * 0.11),
          )
        }
        attr.needsUpdate = true
      }
      if (lot.crown) lot.crown.rotation.y = pose * 0.0008
    }
    if (this.pulse.visible) {
      const t = Math.min(1, (time - this.pulseStart) / 420)
      this.pulse.scale.setScalar(this.pulseSize * (0.32 + 0.42 * t))
      this.pulseMat.opacity = (1 - t) * 0.78
      this.pulse.visible = t < 1
      active ||= t < 1
    }
    if (this.boardCache) {
      this.boardCache.adjustResolution(this.renderer, time, animating || followAim?.zoom > 1)
      this.boardCache.render(this.renderer, this.scene, this.camera)
    } else this.composer.render()
    this.accessories()
    if (!isReduced && !active && !this.occluded && !document.hidden && !this.waterTimer) {
      this.waterTimer = setTimeout(() => {
        this.waterTimer = 0
        if (!this.dead && !document.hidden) this.draw()
      }, 42)
    }
    return active
  }
  project(kind, index) {
    if (kind === 'player' && this.pawns[index]) return this.face(index)
    const [x, z] = kind === 'lot' ? lotPlace(index) : place(index)
    return this.screen(x, kind === 'lot' ? lotTop + 0.65 : trackTop, z)
  }
  pick(x, y) {
    if (this.kind !== 'tile' && this.state) {
      let best = null
      this.pawns.forEach((token, i) => {
        if (!token.group.visible || (this.kind && !this.valid.includes(i))) return
        const p = this.face(i),
          d = Math.hypot(x - p.x, y - p.y),
          radius = 0.27 * token.scale * this.pixelScale
        if (d <= Math.max(7, radius) && (!best || d < best.distance))
          best = { distance: d, hit: token.hit.userData.hit }
      })
      if (best) return { ...best.hit }
    }
    this.ray.setFromCamera({ x: (x / this.w) * 2 - 1, y: 1 - (y / this.h) * 2 }, this.camera)
    const objects =
      this.kind === 'player'
        ? this.pawns.map((p) => p.hit)
        : [...this.picks, ...this.lots.filter((l) => l.property).map((l) => l.model)]
    for (const hit of this.ray.intersectObjects(objects, true)) {
      let o = hit.object
      while (o && !o.userData.hit) o = o.parent
      const info = o?.userData.hit
      if (!info || (this.kind && (this.kind !== info.kind || !this.valid.includes(info.index)))) continue
      return { ...info }
    }
    return null
  }
  target(kind, indices) {
    this.kind = kind
    this.valid = indices
    this.highlight()
  }
  hover(hit) {
    if (this.hovered?.kind === hit?.kind && this.hovered?.index === hit?.index) return
    this.hovered = hit
    if (this.kind === 'tile' && hit?.kind === 'tile') this.bounce(this.lots[hit.index].model)
    if (this.kind === 'player' && hit?.kind === 'player') {
      this.land(hit.index)
      if (!reduced()) {
        const pawn = this.pawns[hit.index]
        pawn.group.position.y = trackTop + 0.15 * pawn.scale
        this.animate(pawn.group.position, { y: trackTop + 0.012, duration: 0.42, ease: 'bounce.out' })
      }
    }
    this.highlight()
  }
  highlight() {
    this.lots.forEach((lot, i) => {
      const on = (this.kind === 'tile' && this.valid.includes(i)) || this.hovered?.tile === i
      lot.pathMark.visible = on
      if (lot.plotMark) lot.plotMark.visible = on
    })
    this.pawns.forEach(
      (p, i) =>
        (p.ring.visible =
          (this.kind === 'player' && this.valid.includes(i)) ||
          (this.hovered?.kind === 'player' && this.hovered.index === i)),
    )
    this.draw()
  }
  focus(i) {
    this.focused = i
    this.setCameraAim()
  }
  inspect(i) {
    this.inspected = i
    this.setCameraAim()
  }
  setCameraAim() {
    this.animate(this.focusPoint, {
      ...cameraAim(this.focused, this.inspected, this.frame.tall),
      duration: 0.3,
      ease: 'power2.out',
    })
  }
  diceFrame(frame) {
    frame.dice.forEach(({ p, q }, i) => {
      this.dice[i].position.copy(p)
      this.dice[i].quaternion.copy(q)
      this.diceShadows[i].position.set(p.x, parkTop + 0.015, p.z)
    })
    this.renderer.shadowMap.needsUpdate = true
  }
  dispose() {
    this.dead = true
    clearTimeout(this.waterTimer)
    this.reducedMotion.removeEventListener('change', this.ambientChange)
    document.removeEventListener('visibilitychange', this.ambientChange)
    this.water.dispose()
    this.tweens.forEach((t) => t.kill())
    this.tweens.clear()
    const nodes = [
      ...this.pawns.map((t) => t.img),
      ...this.lots.map((l) => l.flag),
      this.arrow,
      this.halo,
      this.pin,
      this.css,
    ].filter(Boolean)
    nodes.forEach((el) => {
      el.onload = el.onerror = null
      el.remove()
    })
    this.lots.forEach((lot) => {
      this.clearLotProps(lot)
      if (lot.tileTexture) lot.tileTexture.dispose()
      lot.tileMat.dispose()
    })
    this.renderPass.dispose()
    this.outputPass.dispose()
    this.boardCache?.dispose()
    this.composer.dispose()
    this.targetBuffer.dispose()
    this.shadowMap.dispose()
    const geo = new Set(),
      mats = new Set([this.smokeMat, this.steamMat]),
      maps = new Set()
    this.scene.traverse((o) => {
      if (o.geometry) geo.add(o.geometry)
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m))
    })
    mats.forEach((m) => {
      Object.values(m).forEach((v) => {
        if (v?.isTexture) maps.add(v)
      })
      m.dispose()
    })
    geo.forEach((g) => g.dispose())
    maps.forEach((m) => m.dispose())
    this.light.environment.dispose()
    this.light.key.shadow.dispose()
    this.a.dispose()
    this.scene.clear()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}
