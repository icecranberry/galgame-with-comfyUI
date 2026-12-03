import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { INKS, createPrints, makeCanvas, rarity } from './print.js'
import { clamp, ease, lerp, clearGroup, studioEnvironment, tuneTextures, vec } from './materials.js'
import { HoloCard3D, BoosterPack3D, createCardBacks, updateHolo } from './cards.js'
import { ArenaMat3D, DECK_CASE_FRAME, DeckCase3D } from './table.js'
import { lightsAndFragments } from './effects.js'
import { paperStage } from './paperStage.js'

function glassStage(canvas, prints, gl, lightweight) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0, 0)
  // Printed card colors are already display-referred. OutputPass still converts to sRGB.
  renderer.toneMapping = T.NoToneMapping
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy()
  prints.anisotropy = Math.min(16, maxAnisotropy)
  const cardBacks = createCardBacks(prints, maxAnisotropy)
  prints.cardBacks = cardBacks
  renderer.shadowMap.enabled = !lightweight
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(26, 1, 0.1, 60)
  camera.position.set(0, 0, 14)
  camera.lookAt(0, 0, 0)
  const env = studioEnvironment(renderer)
  scene.environment = env.texture
  scene.environmentIntensity = 1.05
  const sun = new T.DirectionalLight(0xf4f8ff, 2.12)
  sun.position.set(-3.8, 5, 7)
  sun.castShadow = !lightweight
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5 })
  sun.shadow.bias = -0.0007
  sun.shadow.normalBias = 0.008
  scene.add(sun)
  const cool = new T.DirectionalLight(0x91faff, 1.16)
  cool.position.set(4, -1, 4)
  scene.add(cool)
  scene.add(new T.HemisphereLight(0xecf3fa, 0x4d5964, 0.77))
  const center = new T.Group(),
    content = new T.Group(),
    fxRoot = new T.Group()
  scene.add(center)
  center.add(content, fxRoot)
  const fx = lightsAndFragments(fxRoot)
  let composer, bloom, output, scenePass
  const reflections = !lightweight && renderer.extensions.has('EXT_color_buffer_float')
  const sampleCounts = reflections
    ? [...gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)].filter(n => n >= 2 && n <= 8)
    : []
  if (sampleCounts.length) {
    const target = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType })
    composer = new EffectComposer(renderer, target)
    scenePass = new RenderPass(scene, camera)
    composer.addPass(scenePass)
    bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.21, 0.2, 1.03)
    // Preserve the scene's alpha channel so the gallery artwork behind the canvas stays visible.
    Object.assign(bloom.blendMaterial, {
      blending: T.CustomBlending,
      blendSrc: T.OneFactor,
      blendDst: T.OneFactor,
      blendEquation: T.AddEquation,
      blendSrcAlpha: T.ZeroFactor,
      blendDstAlpha: T.OneFactor,
      blendEquationAlpha: T.AddEquation,
    })
    composer.addPass(bloom)
    output = new OutputPass()
    // RenderPass and bloom both use the read buffer; the final pass writes to the screen.
    output.needsSwap = false
    composer.addPass(output)
  }
  let w = 1,
    h = 1,
    frameH = 1,
    pixel = 1,
    mode = '',
    time = 0,
    age = 0,
    fitW = 5,
    fitH = 4,
    dragX = 0,
    dragY = 0,
    hoverPitch = 0,
    hoverYaw = 0,
    rotX = 0,
    rotY = 0
  let book = null,
    pack = null,
    inspect = null,
    fan = [],
    arena = null,
    arenaMove = null,
    tearPose = null,
    hoverIndex = -1,
    hoverAge = 9,
    pageMotion = null,
    inspectEntry = null
  let page = 0,
    faceCount = 0,
    viewCards = [],
    previousId = null,
    previousArtStatus = null,
    zoom = 0,
    shake = 0,
    lastReduced = false
  let picks = [],
    appearance = 0
  const pointer = new T.Vector2(),
    caster = new T.Raycaster(),
    drawingSize = new T.Vector2(),
    from = vec(),
    to = vec()
  function disposeModel(model) {
    if (model) {
      model.removeFromParent()
      clearGroup(model)
    }
  }
  function reset(next) {
    clearGroup(content)
    fx.reset()
    mode = next
    age = 0
    appearance = 0
    book = pack = inspect = arena = arenaMove = pageMotion = inspectEntry = null
    tearPose = null
    fan = []
    picks = []
    zoom = shake = 0
    hoverIndex = -1
    if (next !== 'inspect') previousId = null
  }
  function frame(width, height) {
    fitW = width
    fitH = height
    projection()
  }
  function projection() {
    camera.aspect = w / h
    // Keep models at the same screen size when the canvas extends past the showcase for light effects.
    const nominal = frameHeight() * (h / frameH)
    camera.fov = (2 * Math.atan(nominal / (2 * 14)) * 180) / Math.PI
    camera.updateProjectionMatrix()
  }
  function frameHeight() {
    return Math.max(fitH, (fitW * frameH) / w)
  }
  function resize(width, height, d, lightOutset = 0) {
    w = width
    frameH = height
    h = height + 2 * lightOutset
    pixel = d
    renderer.setPixelRatio(pixel)
    renderer.setSize(w, h, false)
    if (composer) {
      renderer.getDrawingBufferSize(drawingSize)
      const { x: bufferWidth, y: bufferHeight } = drawingSize
      const sampleLimit = bufferWidth * bufferHeight <= 1750000 ? 8 : 4
      const samples = Math.max(Math.min(...sampleCounts), ...sampleCounts.filter(n => n <= sampleLimit))
      const target = composer.readBuffer
      if (target.samples !== samples) {
        target.dispose()
        target.samples = samples
      }
      composer.setSize(bufferWidth, bufferHeight)
    }
    if (mode === 'reveal') fanFrame()
    else projection()
  }
  function showBinder(cards, pageIndex = 0) {
    const direction = mode === 'binder' ? Math.sign(pageIndex - page) : 0
    if (book && mode === 'binder') {
      if (pageMotion) disposeModel(pageMotion.outgoing)
      const outgoing = book.refill(cards.slice(0, 9))
      if (direction) pageMotion = { outgoing, direction, elapsed: 0 }
      else {
        disposeModel(outgoing)
        pageMotion = null
      }
    } else {
      reset('binder')
      book = DeckCase3D(prints, cards.slice(0, 9), reflections, camera.position.z)
      content.add(book.root)
    }
    page = pageIndex
    hoverIndex = -1
    picks = book.cards
    frame(DECK_CASE_FRAME.width, DECK_CASE_FRAME.height)
  }
  function showPack(seriesId = 1, rearSeries = []) {
    reset('pack')
    dragX = dragY = 0
    const group = new T.Group(),
      centerPack = BoosterPack3D(prints, seriesId)
    for (const [i, rearId] of rearSeries.entries()) {
      const second = BoosterPack3D(prints, rearId)
      second.pack.rotation.set(-0.1, i ? -0.26 : 0.2, i ? -0.23 : 0.23)
      second.pack.position.set(i ? 0.7 : -0.73, i ? 0.08 : 0.02, -0.35 - i * 0.055)
      group.add(second.pack)
    }
    centerPack.pack.rotation.set(-0.02, -0.09, -0.065)
    centerPack.pack.position.z = 0.24
    group.add(centerPack.pack)
    pack = { group, ...centerPack }
    content.add(group)
    frame(rearSeries.length ? 4.42 : 3.96, 4.22)
  }
  function beginTear(cards, reduced) {
    if (!pack || reduced) return
    // Release the foil strip from the wrapper so they can move independently.
    content.attach(pack.strip)
    tearPose = {
      stripPosition: pack.strip.position.clone(),
      stripRoll: pack.strip.rotation.z,
      wrapperY: pack.group.position.y,
    }
    const rank = Math.max(0, ...cards.map(rarity)),
      tint = INKS[rank],
      origin = content.worldToLocal(pack.strip.localToWorld(vec(0, 1.34, 0.22)))
    fx.beam(origin, vec(origin.x + 0.47, origin.y + 3.4, origin.z - 0.25), rank >= 2 ? tint : 0x00f1ff, 1.39, 0.6)
    fx.shock(origin, tint, 2.24)
    fx.burst(origin, tint, 82, 1.17, 1.38)
  }
  function showInspect(card) {
    const same = mode === 'inspect' && card.id === previousId,
      wasPending = same && previousArtStatus === 'pending'
    const selected = !same && picks.find((model) => model.userData.card?.id === card.id)
    const source = selected ? selected.getWorldPosition(vec()).project(camera) : null
    const oldHeight = frameHeight()
    const sourceScale = selected ? selected.scale.x : 1
    reset('inspect')
    if (!same) {
      hoverYaw = hoverPitch = 0
      const fullFoil = rarity(card) >= 3
      dragX = fullFoil ? 0 : -0.12
      dragY = fullFoil ? 0 : -0.06
      rotY = -0.39
      rotX = -0.12
    }
    previousId = card.id
    previousArtStatus = card.artStatus
    viewCards = [card]
    inspect = HoloCard3D(prints, card)
    content.add(inspect)
    picks = [inspect]
    frame(2.12, 2.79)
    if (source) {
      const depth = vec(0, 0, 0).project(camera).z
      source.z = depth
      source.unproject(camera)
      inspectEntry = { source, scale: (sourceScale * frameHeight()) / oldHeight }
    }
    if (wasPending && card.artStatus === 'ready') {
      const origin = vec(0, 0.08, 0.25),
        tint = INKS[rarity(card)]
      fx.shock(origin, tint, 2.8)
      fx.burst(origin, tint, 88, 1.35)
    }
  }
  function fanFrame() {
    w / frameH < 1.12 ? frame(5.85, 5.47) : frame(9.15, 3.58)
  }
  function revealPack(cards, count = 0) {
    const maintain =
      mode === 'reveal' &&
      cards.length === viewCards.length &&
      cards.every((c, i) => c.id === viewCards[i]?.id)
    const oldRot = maintain ? fan.map((x) => x.rotation.y) : null
    reset('reveal')
    viewCards = cards
    faceCount = count
    if (maintain) age = 1.1
    fan = cards.map((card, i) => {
      const model = HoloCard3D(prints, card, { printWidth: prints.tableWidth, backFacing: true })
      model.userData.index = i
      model.rotation.y = oldRot?.[i] ?? Math.PI
      content.add(model)
      return model
    })
    picks = fan
    fanFrame()
  }
  function reveal(n) {
    for (let i = faceCount; i < n && i < fan.length; i++) {
      const card = viewCards[i]
      const rank = rarity(card)
      if (rank > 1) fx.shock(fan[i].position, INKS[rank], 2.29)
      fx.burst(fan[i].position, INKS[rank], rank > 1 ? 47 : 18, rank > 1 ? 0.8 : 0.56)
    }
    faceCount = n
  }
  function showArena(fighters, options = {}) {
    reset('arena')
    arena = ArenaMat3D(prints, fighters, options, reflections)
    content.add(arena.root)
    frame(9.3, 5.32)
    picks = [...arena.entries.values()].map((e) => e.card)
  }
  function settleAttack(move) {
    if (!move) return
    const { a, b, e } = move
    a.card.position.copy(a.home)
    b.card.position.copy(b.home)
    a.card.rotation.z = a.angle
    b.card.rotation.z = b.angle
    a.card.scale.setScalar(a.scale)
    b.card.scale.setScalar(b.scale)
    b.hp = e.hp
    b.cracks.visible = b.hp > 0 && b.hp / b.totalHp < 0.32
    if (e.dead) {
      b.card.visible = false
      b.shadow.visible = false
    }
  }
  function attack(e) {
    if (!arena || !e) return
    // At double speed a new strike can arrive before the previous impact frame.
    if (arenaMove) animateArena(0.64, lastReduced)
    const a = arena.entries.get(e.actor),
      b = arena.entries.get(e.target)
    if (!a || !b) return
    arena.matchup(a.slot, b.slot)
    arenaMove = { a, b, e, t: 0, impact: false }
  }
  function animateArena(dt, reduced) {
    if (!arenaMove) return
    const m = arenaMove,
      { a, b, e } = m
    m.t += dt / (reduced ? 0.2 : 0.6)
    const t = clamp(m.t, 0, 1),
      key = e.type,
      skill = key === 'skill',
      evade = key === 'dodge'
    const windup = Math.sin(Math.PI * clamp(t / 0.26, 0, 1)),
      impactAt = 0.49
    const attackWave =
      t < impactAt ? ease(clamp((t - 0.18) / (0.49 - 0.18), 0, 1)) : 1 - ease((t - impactAt) / (1 - impactAt))
    const impulse = (skill ? 0.18 : 0.67) * attackWave - (reduced ? 0 : windup * 0.12)
    a.card.position.lerpVectors(a.home, b.home, impulse)
    a.card.position.z += attackWave * (skill ? 0.53 : 0.41)
    a.card.rotation.z = a.angle + windup * 0.13 - attackWave * 0.08
    a.card.scale.setScalar(a.scale * (1 + (skill ? 0.17 : 0.05) * attackWave))
    if (t >= 0.33 && evade) {
      const dodge = Math.sin(Math.PI * clamp((t - 0.33) / 0.67, 0, 1))
      b.card.position.set(b.home.x, b.home.y + 0.63 * dodge, b.home.z + dodge * 0.24)
      b.card.rotation.z = b.angle + 0.33 * dodge
    }
    if (t >= impactAt && !m.impact) {
      m.impact = true
      arena.board.updateMatrixWorld(true)
      a.card.getWorldPosition(from)
      b.card.getWorldPosition(to)
      fxRoot.worldToLocal(from)
      fxRoot.worldToLocal(to)
      const tint = evade
        ? 0x00f4ff
        : skill
          ? 0x7af2ff
          : key === 'critical'
            ? 0xc4ff00
            : key === 'burn'
              ? 0xff495a
              : 0xbaff00
      if (skill || key === 'combo') fx.beam(from, to, tint, skill ? 0.48 : 0.19)
      if (evade) fx.afterimage(to, b.scale, b.angle)
      if (!evade) fx.shock(to, tint, e.dead ? 3.14 : skill ? 2.63 : 1.83, e.dead)
      fx.burst(to, tint, e.dead ? 96 : skill ? 72 : evade ? 25 : 38, e.dead ? 1.57 : 0.97)
      if (!evade) {
        b.card.userData.surface.flash.value = skill ? 0.78 : 0.62
        shake = reduced ? 0 : e.dead ? 0.11 : key === 'critical' ? 0.072 : 0.036
      }
      if (!reduced && skill) zoom = a.card.userData.card.rarity === 'UR' ? 0.19 : 0.1
    }
    if (t > impactAt && !evade) {
      const recoil = Math.sin((Math.PI * (t - impactAt)) / (1 - impactAt))
      b.card.position.lerpVectors(b.home, a.home, -recoil * 0.095)
      b.card.rotation.z = b.angle + recoil * 0.16
      if (e.dead) {
        const k = ease(clamp((t - 0.6) / 0.4, 0, 1))
        b.card.scale.setScalar(b.scale * (1 - 0.95 * k))
        b.card.rotation.z += k * 1.1
      }
    }
    b.card.userData.surface.flash.value *= Math.exp(-dt * 7)
    if (t >= 1) {
      settleAttack(m)
      arenaMove = null
    }
  }
  function animateBook(dt, reduced) {
    hoverAge += dt
    let slide = 0
    if (pageMotion) {
      pageMotion.elapsed += dt
      const t = reduced ? 1 : clamp(pageMotion.elapsed / 0.3, 0, 1),
        p = ease(t)
      slide = pageMotion.direction * (1 - p)
      pageMotion.outgoing.position.set(
        -pageMotion.direction * p * 3.05,
        -p * 0.33,
        -p * 1.85,
      )
      pageMotion.outgoing.scale.setScalar(1 - 0.98 * p)
      if (t >= 1) {
        disposeModel(pageMotion.outgoing)
        pageMotion = null
      }
    }
    for (const model of book.cards) {
      const data = model.userData,
        slot = data.slot,
        focus = data.index === hoverIndex ? 1 : 0
      data.focus = lerp(data.focus, focus, reduced ? 1 : 1 - Math.exp(-dt * 13))
      const f = data.focus,
        bob = reduced ? 0 : Math.sin(time * 0.85 + data.index * 0.62) * 0.024
      model.position.set(
        slot.x + slide * 2.78 + f * Math.sin(slot.yaw) * 0.42,
        slot.y + bob + f * 0.12,
        slot.z + f * 0.73 - Math.abs(slide) * 1.52,
      )
      model.rotation.set(
        -0.026 + f * 0.035,
        slot.yaw * (1 - f * 0.58) + slide * 0.28,
        slot.roll * (1 - f * 0.54),
      )
      model.scale.setScalar(slot.scale * (1 + f * 0.19) * (1 - 0.29 * Math.abs(slide)))
      model.userData.surface.flash.value =
        f * (reduced ? 0.25 : 0.35 + 0.53 * Math.exp(-Math.pow(hoverAge / 0.24, 2)))
    }
  }
  function draw(width, height, dt, reduced, tearProgress = null) {
    time += dt
    age += dt
    lastReduced = reduced
    appearance = clamp(appearance + dt / 0.3, 0, 1)
    if (mode === 'pack' && pack && tearPose && tearProgress !== null) {
      const peel = ease(clamp(tearProgress / 0.88, 0, 1)),
        drop = ease(clamp((tearProgress - 0.3) / 0.7, 0, 1))
      const direction = dragX < 0 ? -1 : 1
      pack.strip.position.copy(tearPose.stripPosition)
      pack.strip.position.x += direction * peel * 1.92
      pack.strip.position.y += peel * 1.87
      pack.strip.position.z += peel * 0.32
      pack.strip.rotation.z = tearPose.stripRoll - direction * peel * 1.16
      pack.group.position.y = tearPose.wrapperY - drop * 4.4
      pack.group.rotation.z = drop * 0.27
      pack.group.scale.setScalar(1 - 0.16 * drop)
      pack.group.visible = pack.strip.visible = tearProgress < 1
    } else if (mode === 'pack' && pack) {
      pack.group.rotation.y = Math.sin(time * 0.48) * (reduced ? 0 : 0.13) + dragX
      pack.group.rotation.x = Math.cos(time * 0.42) * (reduced ? 0 : 0.037) + dragY
      pack.group.position.y = Math.sin(time * 0.81) * (reduced ? 0 : 0.045)
      pack.strip.rotation.z = dragX * 0.09
      pack.strip.position.set(dragX * 0.13, Math.abs(dragX) * 0.048, Math.abs(dragX) * 0.025)
    }
    if (mode === 'inspect' && inspect) {
      const k = reduced ? 1 : 1 - Math.exp(-dt * 15)
      const foil = !viewCards[0]?.mystery && rarity(viewCards[0]) >= 3
      const breathe = foil && !reduced ? 1 : 0
      rotX = lerp(rotX, dragY + hoverPitch + breathe * 0.021 * Math.sin(time * 0.54), k)
      rotY = lerp(rotY, dragX + hoverYaw + breathe * 0.038 * Math.sin(time * 0.43), k)
      inspect.rotation.set(rotX, rotY, foil || Math.cos(rotY) < 0 ? 0 : 0.015)
      const p = inspectEntry && !reduced ? ease(clamp(age / 0.32, 0, 1)) : 1
      const bob = reduced || viewCards[0]?.rarity === 'SSR' || Math.cos(rotY) < 0 ? 0 : Math.sin(time * 0.8) * 0.013
      if (inspectEntry) {
        inspect.position.copy(inspectEntry.source).multiplyScalar(1 - p)
        inspect.position.y += bob
        inspect.scale.setScalar(lerp(inspectEntry.scale, 1, p))
        if (p === 1) inspectEntry = null
      } else inspect.position.set(0, bob, 0)
    }
    if (mode === 'binder' && book) animateBook(dt, reduced)
    if (mode === 'reveal') {
      const narrow = w / frameH < 1.12,
        cols = narrow ? 3 : 5
      fan.forEach((card, i) => {
        const row = Math.floor(i / cols),
          rowN = Math.min(cols, fan.length - row * cols)
        const j = (i % cols) - (rowN - 1) / 2
        const p = reduced ? 1 : ease(clamp((age - i * 0.045) / 0.6, 0, 1))
        const y = narrow ? (0.5 - row) * 2.38 : Math.cos(j * 0.68) * 0.21
        card.position.set(
          j * (narrow ? 1.63 : 1.64) * p,
          lerp(-0.26, y, p),
          0.06 + i * 0.014 + 0.4 * Math.sin(p * Math.PI),
        )
        card.rotation.z = lerp(-0.18, j * -0.052, p)
        const destination = i < faceCount ? 0 : Math.PI
        card.rotation.y = lerp(card.rotation.y, destination, reduced ? 1 : 1 - Math.exp(-dt * 11))
      })
    }
    if (mode === 'arena') animateArena(dt, reduced)
    zoom *= Math.exp(-dt * 5)
    shake *= Math.exp(-dt * 9)
    camera.zoom = 1 + zoom
    camera.updateProjectionMatrix()
    center.position.x = Math.sin(time * 74) * shake
    center.position.y = Math.cos(time * 69) * shake * 0.52
    content.scale.setScalar(reduced ? 1 : 0.979 + 0.021 * ease(appearance))
    cardBacks.time.value = reduced ? 0 : time
    updateHolo(content, cardBacks.time.value, camera)
    fx.update(dt, pixel)
    composer ? composer.render() : renderer.render(scene, camera)
  }
  function pick(x, y) {
    pointer.set((x / w) * 2 - 1, 1 - (y / h) * 2)
    caster.setFromCamera(pointer, camera)
    const hit = caster.intersectObjects(
      picks.filter((o) => o.visible),
      true,
    )[0]
    let obj = hit?.object
    while (obj && obj.userData.index == null) obj = obj.parent
    return obj?.userData.index ?? -1
  }
  function hover(x, y) {
    if (mode === 'inspect' && !viewCards[0]?.mystery && (rarity(viewCards[0]) >= 3 || Math.cos(rotY) < 0)) {
      const dx = (x - w * 0.5) / Math.min(w * 0.40, h * 0.32)
      const dy = (y - h * 0.5) / Math.min(w * 0.56, h * 0.45)
      const inside = x >= 0 && Math.abs(dx) <= 1 && Math.abs(dy) <= 1
      hoverYaw = inside ? dx * 0.14 : 0
      hoverPitch = inside ? dy * 0.10 : 0
      return
    }
    if (mode !== 'binder') return
    const i = x < 0 || y < 0 ? -1 : pick(x, y)
    if (i !== hoverIndex) {
      hoverIndex = i
      hoverAge = 0
    }
  }
  function drag(dx, dy) {
    if (mode === 'inspect') {
      hoverYaw = hoverPitch = 0
      dragX += dx * 0.015
      dragY = clamp(dragY + dy * 0.011, -1.16, 1.16)
    }
    if (mode === 'pack') {
      dragX = clamp(dragX + dx * 0.007, -0.37, 0.37)
      dragY = clamp(dragY + dy * 0.004, -0.2, 0.2)
    }
  }
  function dispose() {
    clearGroup(content)
    cardBacks.dispose()
    clearGroup(fxRoot)
    sun.shadow.map?.dispose()
    bloom?.dispose()
    output?.dispose()
    scenePass?.dispose()
    composer?.dispose()
    scene.environment = null
    env.dispose()
    scene.clear()
    const alreadyLost = gl.isContextLost()
    renderer.dispose()
    if (!alreadyLost) renderer.forceContextLoss()
  }
  function prepare(fn) {
    return (...args) => {
      fn(...args)
      tuneTextures(content, prints.anisotropy)
    }
  }
  return {
    showPack: prepare(showPack),
    beginTear,
    clear() {
      reset('')
      renderer.clear()
    },
    showBinder: prepare(showBinder),
    showInspect: prepare(showInspect),
    revealPack: prepare(revealPack),
    reveal,
    showArena: prepare(showArena),
    attack,
    resize,
    draw,
    pick,
    hover,
    drag,
    dispose,
    flip() {
      dragX = Math.round(dragX / Math.PI) * Math.PI + Math.PI
      dragY = -0.04
    },
  }
}
export function createStage(container, { onCard, onTear } = {}) {
  const prints = createPrints(),
    listeners = new AbortController(),
    reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const animatedThumbnails = new Map()
  let lastThumbnailTime = -1
  const thumbnailVisibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const thumbnail = animatedThumbnails.get(entry.target)
      if (thumbnail) {
        thumbnail.visible = entry.isIntersecting
        if (entry.isIntersecting && reduced.matches) thumbnail.paint(0)
      }
    }
  })
  let canvas,
    driver,
    packTear = null,
    mode = '',
    state = [],
    count = 0,
    page = 0,
    series = 1,
    rearSeries = [],
    arenaOptions = {},
    disposed = false,
    visible = true,
    focus = true,
    raf = 0,
    last = 0
  let width = 1,
    height = 1,
    lightOutset = 0,
    down = null,
    webgl = false,
    renderLimit = Infinity,
    detailLimit = 2048,
    lastEvents = []
  function element() {
    const c = document.createElement('canvas')
    c.style.cssText = 'touch-action:none;outline-offset:-3px;'
    c.setAttribute('role', 'img')
    c.setAttribute('aria-label', '闪卡收藏馆三维舞台')
    canvas?.replaceWith(c)
    if (!c.isConnected) container.append(c)
    canvas = c
  }
  element()
  try {
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    if (gl) {
      const info = gl.getExtension('WEBGL_debug_renderer_info')
      const device = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''
      const maxTexture = gl.getParameter(gl.MAX_TEXTURE_SIZE)
      const lightweight =
        /swiftshader|llvmpipe|software|microsoft basic render/i.test(device) ||
        maxTexture < 8192
      driver = glassStage(canvas, prints, gl, lightweight)
      renderLimit = Math.min(maxTexture, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
      detailLimit = Math.min(lightweight ? 2048 : 3072, Math.floor(maxTexture / 1.4))
      webgl = true
    }
  } catch (error) {
    console.warn('[闪卡对决] 三维舞台使用印刷模式', error.message)
  }
  if (!driver) {
    element()
    driver = paperStage(canvas, prints)
  }
  function record(method) {
    const args =
      method === 'showPack'
        ? [series, rearSeries]
        : method === 'showArena'
          ? [state, arenaOptions]
          : method === 'showInspect'
            ? [state[0]]
            : method === 'showBinder'
              ? [state, page]
              : method === 'revealPack'
                ? [state, count]
                : [state]
    driver[method](...args)
  }
  function restore() {
    if (!mode) return
    record(mode)
    if (mode === 'showArena') for (const e of lastEvents) driver.attack(e)
  }
  function finishTear() {
    const pending = packTear
    packTear = null
    pending?.resolve()
  }
  function resize(restoreLargerPrint = true) {
    const rect = container.getBoundingClientRect()
    width = rect.width
    height = rect.height
    if (width <= 0 || height <= 0) {
      finishTear()
      return
    }
    const useLightOutset = webgl && (mode === 'showPack' || mode === 'revealPack')
    lightOutset = useLightOutset ? Math.round(clamp(height * 0.14, 56, 104)) : 0
    canvas.style.setProperty('--stage-light-outset', `${lightOutset}px`)
    const renderHeight = height + 2 * lightOutset
    // Supersample the projected edges and keep extra print samples for card tilts.
    const density = Math.min(
      Math.max(1.6, (devicePixelRatio || 1) * 1.2),
      3.5,
      Math.max(1, Math.sqrt(5000000 / (width * renderHeight))),
      renderLimit / Math.max(width, renderHeight),
    )
    const detailPixels = Math.min(width * 0.8, height * 0.65) * density
    const tablePixels = Math.min(width * 0.34, height * 0.42) * density
    const detailWidth = clamp(Math.ceil(detailPixels * 1.8 / 256) * 256, 1536, detailLimit)
    const tableWidth = clamp(Math.ceil(tablePixels * 1.5 / 128) * 128, 768, Math.min(1024, detailLimit))
    const largerPrint = mode === 'showInspect' ? detailWidth > prints.detailWidth : tableWidth > prints.tableWidth
    prints.detailWidth = detailWidth
    prints.tableWidth = tableWidth
    driver.resize(width, height, density, lightOutset)
    if (restoreLargerPrint && largerPrint && mode && mode !== 'showPack') restore()
  }
  function loop(stamp) {
    if (disposed) return
    raf = requestAnimationFrame(loop)
    if (focus && animatedThumbnails.size) {
      const time = reduced.matches ? 0 : stamp / 1000
      if (time < lastThumbnailTime || time - lastThumbnailTime >= 1 / 24) {
        for (const item of animatedThumbnails.values()) if (item.visible) item.paint(time)
        lastThumbnailTime = time
      }
    }
    if (!focus || !visible || width < 1 || height < 1 || !mode) {
      last = 0
      return
    }
    const dt = last ? Math.min(0.2, (stamp - last) / 1000) : 0.016
    last = stamp
    const tear = packTear
    const frameDt = tear ? Math.min(dt, 0.055) : dt
    let progress = null
    if (tear) {
      if (!tear.started) {
        tear.started = true
        driver.beginTear?.(tear.cards, reduced.matches)
        tear.onStart?.()
      }
      progress = reduced.matches ? 1 : clamp(tear.elapsed / 0.62, 0, 1)
      tear.elapsed += frameDt
    }
    driver.draw(width, height, frameDt, reduced.matches, progress)
    if (progress === 1) finishTear()
  }
  const signal = listeners.signal
  function pos(event) {
    const r = canvas.getBoundingClientRect()
    return [event.clientX - r.left, event.clientY - r.top]
  }
  function bindCanvas() {
    canvas.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0 || down || packTear) return
        const [x, y] = pos(event)
        if (y < lightOutset || y >= lightOutset + height) return
        down = { id: event.pointerId, x, y, lastX: x, lastY: y, max: 0 }
        canvas.setPointerCapture(event.pointerId)
      },
      { signal },
    )
    canvas.addEventListener(
      'pointermove',
      (event) => {
        const [x, y] = pos(event)
        if (!down) {
          driver.hover?.(x, y)
          return
        }
        if (down.id !== event.pointerId) return
        down.max = Math.max(down.max, Math.hypot(x - down.x, y - down.y))
        driver.drag(x - down.lastX, y - down.lastY)
        down.lastX = x
        down.lastY = y
      },
      { signal },
    )
    canvas.addEventListener(
      'pointerup',
      (event) => {
        if (!down || event.pointerId !== down.id) return
        const [x, y] = pos(event),
          gesture = down
        down = null
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId)
        const dx = Math.abs(x - gesture.x),
          dy = Math.abs(y - gesture.y)
        if (
          mode === 'showPack' &&
          (gesture.max < 9 || (dx >= Math.max(30, width * 0.083) && dx > dy * 1.25))
        ) {
          onTear?.()
          return
        }
        if (gesture.max <= 10) {
          if (mode === 'showInspect') {
            driver.flip()
            return
          }
          const i = driver.pick(x, y)
          if (i >= 0) onCard?.(i)
        }
      },
      { signal },
    )
    canvas.addEventListener('pointerleave', () => driver.hover?.(-1, -1), { signal })
    canvas.addEventListener(
      'lostpointercapture',
      () => {
        down = null
      },
      { signal },
    )
    canvas.addEventListener(
      'pointercancel',
      () => {
        down = null
      },
      { signal },
    )
    canvas.addEventListener(
      'webglcontextlost',
      (event) => {
        if (disposed || !webgl) return
        event.preventDefault()
        finishTear()
        webgl = false
        renderLimit = Infinity
        detailLimit = 2048
        driver.dispose()
        element()
        driver = paperStage(canvas, prints)
        resize()
        restore()
        bindCanvas()
      },
      { signal },
    )
  }
  bindCanvas()
  const watcher = new ResizeObserver(() => resize())
  watcher.observe(container)
  const visibility = new IntersectionObserver((records) => {
    visible = records.some((r) => r.isIntersecting)
    if (!visible) finishTear()
  })
  visibility.observe(container)
  document.addEventListener(
    'visibilitychange',
    () => {
      focus = !document.hidden
      last = 0
      if (!focus) finishTear()
    },
    { signal },
  )
  resize()
  raf = requestAnimationFrame(loop)
  function show(method, cards, value) {
    if (disposed) return
    finishTear()
    const hadLightOutset = mode === 'showPack' || mode === 'revealPack'
    if (method !== mode) last = 0
    mode = method
    state = cards
    if (method === 'showPack') series = value
    if (method === 'showBinder') page = value
    if (method === 'revealPack') count = value
    if (method === 'showArena') lastEvents = []
    const needsLightOutset = method === 'showPack' || method === 'revealPack'
    if (webgl && hadLightOutset !== needsLightOutset) resize(false)
    record(method)
    if (!webgl && width > 0 && height > 0) driver.draw(width, height, 0, reduced.matches)
  }
  return {
    get renderer() {
      return webgl ? 'webgl' : 'canvas'
    },
    thumbnail(card, width) {
      const rank = rarity(card)
      if (card.mystery || rank < 3) return prints.sheet('front', card, width)
      const sheet = prints.sheet('front', card, width, () => paint(reduced.matches ? 0 : performance.now() / 1000))
      const preview = makeCanvas(sheet.canvas.width, sheet.canvas.height)
      const ctx = preview.getContext('2d', { alpha: false })
      ctx.scale(preview.width / 640, preview.height / 896)
      function paint(time) {
        sheet.drawPaper(ctx, 0, 0, time)
      }
      function release() {
        thumbnailVisibility.unobserve(preview)
        animatedThumbnails.delete(preview)
        sheet.dispose()
      }
      paint(reduced.matches ? 0 : performance.now() / 1000)
      animatedThumbnails.set(preview, { visible: false, paint, release })
      thumbnailVisibility.observe(preview)
      return { canvas: preview, dispose: release }
    },
    showBinder: (cards = [], pageIndex = 0) => show('showBinder', cards, pageIndex),
    showInspect: (card) => show('showInspect', [card]),
    showPack(seriesId = 1, copies = 1) {
      rearSeries = Array.isArray(copies)
        ? copies
            .map(Number)
            .filter((id) => Number.isInteger(id) && id >= 1 && id <= 4)
            .slice(0, 2)
        : Array(clamp(Math.trunc(Number(copies) || 1), 1, 3) - 1).fill(seriesId)
      show('showPack', [], seriesId)
    },
    tearPack(cards, onStart) {
      if (disposed || mode !== 'showPack' || document.hidden || !visible || width < 1 || height < 1)
        return Promise.resolve()
      finishTear()
      down = null
      return new Promise((resolve) => {
        packTear = { cards, onStart, resolve, elapsed: 0, started: false }
      })
    },
    clear() {
      if (disposed) return
      finishTear()
      mode = ''
      state = []
      lastEvents = []
      if (lightOutset) resize(false)
      driver.clear()
    },
    revealPack: (cards, n = 0) => show('revealPack', cards, n),
    reveal(n) {
      count = n
      driver.reveal(n)
    },
    flip() {
      driver.flip()
    },
    showArena(fighters, options = {}) {
      arenaOptions = options
      show('showArena', fighters)
    },
    attack(e) {
      lastEvents.push(e)
      driver.attack(e)
    },
    dispose() {
      if (disposed) return
      disposed = true
      finishTear()
      listeners.abort()
      cancelAnimationFrame(raf)
      watcher.disconnect()
      visibility.disconnect()
      for (const item of animatedThumbnails.values()) item.release()
      thumbnailVisibility.disconnect()
      driver.dispose()
      prints.dispose()
      canvas.remove()
    },
  }
}
