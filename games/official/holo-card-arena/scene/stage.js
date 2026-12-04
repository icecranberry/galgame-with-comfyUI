export { isTeamMode, teamBonds } from '../bonds.mjs'
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { createPrints, makeCanvas, rarity, seedFor } from './print.js'
import { ARENA_STRIKE_INK, ELECTRIC_VIOLET, FOIL_SILVER, REVEAL_RANK_INK } from './palette.js'
import { kiraNamePass } from './kiraFoil.js'
import { clamp, ease, lerp, clearGroup, studioEnvironment, tuneTextures, vec, TAU } from './materials.js'
import { HoloCard3D, BoosterPack3D, createCardBacks, setCardFoilSweep, updateHolo } from './cards.js'
import { ArenaMat3D, casePose, mountedPose, restingLidNormal, deckCaseFrame, DeckCase3D, cardOutline, compactArenaFrame, compactArenaSlots, displayShelf, openingArenaLineup, shelfSlot } from './table.js'
import { lightsAndFragments } from './effects.js'
import { paperStage } from './paperStage.js'
import { dropIn, exchangeEnd, exhibitTracks, flightEnd, flyOut } from './exhibitMotion.js'
import { carouselFrame, createCardCarousel } from './cardCarousel.js'

import { createRevealEffect } from './revealEffects.js'
export { createRevealOverlay } from './revealOverlay.js'
export { PackRevealChoreographer, isDoubleReveal, isNewReveal } from './PackRevealChoreographer.js'
export { rollFoilStat } from './kiraFoil.js'
export { arenaSlots, matchup } from './table.js'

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
  const cool = new T.DirectionalLight(0xdcecff, 1.0)
  cool.position.set(4, -1, 4)
  scene.add(cool)
  const rim = new T.DirectionalLight(0xffffff, 1.4)
  rim.position.set(2.5, 4, -3)
  scene.add(rim)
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
    shelf = null,
    inspect = null,
    fan = [],
    arena = null,
    arenaMove = null,
    tearPose = null,
    swayX = 0,
    swayY = 0,
    hoverIndex = -1,
    hoverAge = 9,
    pageMotion = null,
    inspectEntry = null,
    inspectionOrigin = null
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
  const carousel = createCardCarousel()
  const lidNormal = vec()
  let revealCompact = false, arenaFocus = null
  let tiltX = 0, tiltY = 0, tiltTargetX = 0, tiltTargetY = 0
  function disposeModel(model) {
    if (model) {
      model.removeFromParent()
      clearGroup(model)
    }
  }
  const revealEffects = new Map(), turned = new Set()
  const retiring = new Map()
  function clearRevealEffects() {
    for (const effect of retiring.keys()) effect.dispose()
    retiring.clear()
    for (const effect of revealEffects.values()) effect.dispose()
    revealEffects.clear()
  }
  function reset(next) {
    clearRevealEffects()
    turned.clear()
    clearGroup(content)
    fx.reset()
    canvas.style.cursor = ''
    const foilPack = next === 'pack' || next === 'shop'
    sun.intensity = foilPack ? 1.26 : 2.12
    scene.environmentIntensity = foilPack ? 0.82 : 1.05
    camera.position.set(0, 0, 14)
    camera.zoom = 1
    camera.lookAt(0, 0, 0)
    mode = next
    age = 0
    appearance = 0
    book = pack = shelf = inspect = arena = arenaMove = pageMotion = inspectEntry = null
    tearPose = null
    fan = []
    picks = []
    zoom = shake = 0
    hoverIndex = -1
    swayX = swayY = hoverPitch = hoverYaw = 0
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
    else if (mode === 'arena' && arenaFocus && arenaFocus.portrait !== (w / frameH < 0.86)) placeArenaPair()
    else projection()
  }
  function startExchange(outgoing, cards, compact) {
    const previous = outgoing.children.map(model => model.userData.card)
    const exitTracks = exhibitTracks(previous, compact ? 0 : Math.floor(previous.length / 2))
    const departing = outgoing.children.map((model, i) => ({
      model, position: model.position.clone(), roll: model.rotation.z, track: exitTracks[i],
    }))
    return { outgoing, departing, elapsed: 0, tracks: exhibitTracks(cards, compact ? 0 : Math.floor(cards.length / 2)) }
  }
  function showBinder(cards, pageIndex = 0) {
    const direction = mode === 'binder' ? Math.sign(pageIndex - page) : 0
    if (book && mode === 'binder') {
      if (pageMotion) disposeModel(pageMotion.outgoing)
      const outgoing = book.refill(cards.slice(0, 5))
      if (direction) pageMotion = startExchange(outgoing, cards, false)
      else {
        disposeModel(outgoing)
        pageMotion = null
      }
    } else {
      reset('binder')
      book = DeckCase3D(prints, cards.slice(0, 5), camera.position.z)
      content.add(book.root)
    }
    page = pageIndex
    hoverIndex = -1
    book.cassette.userData.index = -2
    picks = [...book.cards, ...book.cassette.children.filter(child => !child.userData.slot)]
    const bounds = deckCaseFrame(book.cards.length)
    frame(bounds.width, bounds.height)
  }
  function showCarousel(cards, index, direction = 0) {
    if (direction && mode === 'carousel') {
      if (pageMotion) disposeModel(pageMotion.outgoing)
      const outgoing = new T.Group()
      content.add(outgoing)
      outgoing.add(...picks)
      pageMotion = startExchange(outgoing, cards, true)
    } else reset('carousel')
    carousel.open(index, 0)
    picks = cards.map((card, index) => {
      const model = HoloCard3D(prints, card, { printWidth: prints.tableWidth, fullBack: false })
      model.userData.index = index
      cardOutline(model)
      content.add(model)
      return model
    })
    frame(carouselFrame.width, carouselFrame.height)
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
  function showShop(seriesId, editions) {
    if (shelf?.editions !== editions) {
      reset('shop')
      shelf = { editions, ...displayShelf(content, editions, seriesId) }
      for (const [i, edition] of editions.entries()) {
        const { pack: item } = BoosterPack3D(prints, edition.id)
        item.rotation.set(-0.03, -0.22, -0.09)
        item.userData.index = i
        content.add(item)
        picks.push(item)
      }
      frame(9.26, 4.7)
    }
    shelf.select(seriesId)
    const selected = editions.findIndex((edition) => edition.id === seriesId)
    for (const [i, edition] of editions.entries()) {
      const item = picks[i]
      const slot = shelfSlot(i, selected)
      item.position.set(slot.x, slot.y, slot.z)
      item.scale.setScalar(edition.id === seriesId ? 0.92 : 0.81)
    }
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
      tint = REVEAL_RANK_INK[rank],
      origin = content.worldToLocal(pack.strip.localToWorld(vec(0, 1.34, 0.22)))
    fx.beam(origin, vec(origin.x + 0.47, origin.y + 3.4, origin.z - 0.25), rank >= 2 ? tint : ELECTRIC_VIOLET, 1.39, 0.6)
    fx.shock(origin, tint, 2.24)
    fx.burst(origin, tint, 82, 1.17, 1.38)
  }
  function captureInspectionOrigin(id) {
    const model = picks.find(item => item.userData.card?.id === id)
    inspectionOrigin = null
    if (!model || !['binder', 'carousel', 'reveal'].includes(mode)) return
    const rect = canvas.getBoundingClientRect()
    const location = model.getWorldPosition(vec()).project(camera)
    const right = model.localToWorld(vec(0.775, 0, 0)).project(camera)
    inspectionOrigin = {
      x: rect.left + (location.x + 1) * rect.width / 2,
      y: rect.top + (1 - location.y) * rect.height / 2,
      width: Math.abs(right.x - location.x) * rect.width,
    }
  }
  function showInspect(card, sweep = 1, compact = false) {
    const same = mode === 'inspect' && card.id === previousId,
      wasPending = same && previousArtStatus === 'pending'
    const startsFoil = same && card.isFoil && !viewCards[0]?.isFoil && sweep === 0
    const origin = inspectionOrigin
    inspectionOrigin = null
    reset('inspect')
    if (!same) {
      hoverYaw = hoverPitch = 0
      const angled = card.mystery || rarity(card) === 2
      dragX = angled ? -0.12 : 0
      dragY = angled ? -0.06 : 0
      rotY = -0.39
      rotX = -0.12
    }
    if (startsFoil) {
      dragX = rotY = Math.round(rotY / TAU) * TAU
      dragY = rotX = 0
    }
    previousId = card.id
    previousArtStatus = card.artStatus
    viewCards = [card]
    inspect = HoloCard3D(prints, card, { sweep })
    cardOutline(inspect)
    content.add(inspect)
    picks = [inspect]
    if (compact) frame(carouselFrame.width, carouselFrame.height)
    else frame(2.12, 2.79)
    if (origin) {
      const rect = canvas.getBoundingClientRect()
      const units = frameHeight() / frameH
      inspectEntry = {
        source: vec((origin.x - rect.left - rect.width / 2) * units, (rect.top + rect.height / 2 - origin.y) * units, 0),
        scale: origin.width * units / 1.55,
      }
    }
    if (wasPending && card.artStatus === 'ready') {
      const origin = vec(0, 0.08, 0.25),
        tint = REVEAL_RANK_INK[rarity(card)]
      fx.shock(origin, tint, 2.8)
      fx.burst(origin, tint, 88, 1.35)
    }
  }
  function fanFrame() {
    if (revealCompact) frame(carouselFrame.width, carouselFrame.height)
    else if (w / frameH < 1.12) frame(5.85, 5.47)
    else frame(9.15, 3.58)
  }
  function fanSlot(index) {
    const narrow=w/frameH<1.12, cols=narrow ? 3 : 5
    const row=Math.floor(index/cols), rowCount=Math.min(cols,fan.length-row*cols)
    const column=index%cols-(rowCount-1)/2
    return {x:column*(narrow ? 1.63 : 1.64), y:narrow ? (.5-row)*2.38 : Math.cos(column*.68)*.21,
      z:.06+index*.014, roll:column*-.052}
  }
  function revealPack(cards, count = 0, sweeps = [], compact = false) {
    const maintain =
      mode === 'reveal' &&
      cards.length === viewCards.length &&
      cards.every((c, i) => c.id === viewCards[i]?.id)
    const oldRot = maintain ? fan.map((x) => x.rotation.y) : null
    reset('reveal')
    viewCards = cards
    faceCount = count
    revealCompact = compact
    if (compact) carousel.open(Math.max(0, count - 1), 0)
    if (maintain) age = 1.1
    fan = cards.map((card, i) => {
      const model = HoloCard3D(prints, card.didLimitBreak ? { ...card, revealInk: true } : card, {
        printWidth: prints.tableWidth, backFacing: true, sweep: sweeps[i] ?? 1,
        foilCue: card.foilRevealMode === 'direct',
      })
      model.userData.index = i
      model.rotation.y = oldRot?.[i] ?? (i < count ? 0 : Math.PI)
      model.userData.flipAngle = model.rotation.y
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
      const origin = revealCompact ? from.set(0, 0, 0.26) : fan[i].position
      if (turned.has(i)) continue
      if (rank > 1) fx.shock(origin, REVEAL_RANK_INK[rank], 2.29)
      fx.burst(origin, REVEAL_RANK_INK[rank], rank > 1 ? 47 : 18, rank > 1 ? 0.8 : 0.56)
    }
    faceCount = n
    if (revealCompact) carousel.select(Math.max(0, n - 1))
  }
  function turnSlot(index, snap, ordinary) {
    if (!snap && ordinary && !lastReduced && !turned.has(index)) {
      const rank=rarity(viewCards[index]), origin=fan[index].position
      if (rank > 1) fx.shock(origin, REVEAL_RANK_INK[rank], 2.29)
      fx.burst(origin, REVEAL_RANK_INK[rank], rank > 1 ? 47 : 18, rank > 1 ? 0.8 : 0.56)
    }
    turned.add(index)
    if (snap && fan[index]) fan[index].userData.flipAngle = 0
    if (revealCompact) carousel.select(index)
  }
  function revealFrame(index, f, skip) {
    const card = mode === 'inspect' ? inspect : fan[index]
    if (!card) return
    const info = card.userData, surface = info.surface
    const effectKind = ['ascend','foil'].includes(f?.phase) ? f.phase : null
    if (info.reveal?.phase !== f?.phase || !f) {
      const previous = revealEffects.get(index)
      if (skip && previous) { previous.fade(1); retiring.set(previous,.10) }
      else previous?.dispose()
      revealEffects.delete(index)
      if (effectKind) {
        const effect = createRevealEffect(card,effectKind,info.card.isMaxBreakNow)
        fxRoot.add(effect.root)
        revealEffects.set(index,effect)
      }
    }
    info.reveal = f
    if (!f || f.phase !== 'ascend') surface.flash.value=0
    surface.uFusionFlash.value = f?.phase === 'ascend' ? Math.max(0,1-Math.abs(f.t-.32)/.035) : 0
    const foil = f?.phase === 'foil'
    const counter = f && (foil || f.phase === 'ascend') ? clamp((f.t-(foil ? .65 : .43))/.40,0,1) : 0
    surface.uStatPulse.value = Math.sin(Math.PI*counter)*(foil ? -1 : 1)
    surface.uAscendProgress.value = f?.ascend ?? 0
    surface.uFoilSweep.value = f?.sweep ?? 1
    info.paintFoil?.(surface.uFoilSweep.value,f)
  }
  function location(index) {
    const card = mode === 'inspect' ? inspect : fan[index]
    if (!card) return null
    const mid = card.getWorldPosition(from).project(camera)
    const right = card.localToWorld(to.set(.775,0,0)).project(camera)
    // Project the resting slot with the neutral camera. Reveal zoom and shake only affect the live box.
    const slot = mode === 'reveal' && !revealCompact ? fanSlot(index) : {x:0,y:0,z:0}
    const unit = frameH/frameHeight()*camera.position.z/(camera.position.z-slot.z)
    return {x:(1+mid.x)*w/2,y:(1-mid.y)*h/2-(h-frameH)/2,
      width:Math.max(1.1*frameH/frameHeight(),Math.abs(right.x-mid.x)*w),
      statAnchor:{x:w/2+slot.x*unit, bottom:frameH/2+(1.085-slot.y)*unit, width:1.55*unit}}
  }
  function setFoilSweep(index, progress) {
    const model = mode === 'inspect' ? inspect : fan[index]
    const surface = model?.userData.surface
    if (!surface?.uIsFoil.value) return
    if (!lastReduced && surface.uFoilSweep.value === 0 && progress > 0 && progress < 1) {
      shake = Math.max(shake, .022)
      fx.burst(model.position, FOIL_SILVER, 19, .62, .46)
    }
    setCardFoilSweep(model, progress)
  }
  function showArena(fighters, options = {}) {
    reset('arena')
    arena = ArenaMat3D(prints, fighters, options)
    content.add(arena.root)
    arenaFocus = options.compact ? {
      pair: ['player', 'enemy'].map(side => fighters.find(f => f.side === side)?.key),
      portrait: null,
    } : null
    if (arenaFocus) placeArenaPair()
    else frame(9.3, 5.32)
    picks = [...arena.entries.values()].map((e) => e.card)
    if (!options.preview) {
      for (const fighter of openingArenaLineup(fighters, options.mode)) markFoilArrival(arena.entries.get(fighter.key))
    }
  }
  function placeArenaPair() {
    if (arenaMove) {
      settleAttack(arenaMove)
      arenaMove = null
    }
    arenaFocus.portrait = w / frameH < 0.86
    const bounds = compactArenaFrame(arena.slots.length, arenaFocus.portrait)
    frame(bounds.width, bounds.height)
    for (const { f, x, y, z, roll, scale, yaw } of compactArenaSlots(arena.slots, arenaFocus.pair, arenaFocus.portrait)) {
      const entry = arena.entries.get(f.key)
      entry.home.set(x, y, z)
      entry.scale = scale
      entry.angle = roll
      entry.card.position.copy(entry.home)
      entry.card.scale.setScalar(scale)
      entry.card.rotation.set(-0.018, yaw + (f.mystery ? Math.PI : 0), roll)
    }
  }
  function markFoilArrival({ card, slot }) {
    if (slot.f.mystery || !slot.f.isFoil || card.userData.foilEntered) return
    card.userData.foilArrival = age
    card.userData.foilEntered = true
  }
  function settleAttack(move) {
    if (!move) return
    const { a, b, e } = move
    for (const { entry, visible } of move.cast || []) {
      entry.card.position.copy(entry.home)
      entry.card.scale.setScalar(entry.scale)
      entry.card.rotation.z = entry.angle
      entry.card.visible = visible
      setCardFoilSweep(entry.card, 1)
    }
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
      if (b.shadow) b.shadow.visible = false
    }
  }
  function attack(e) {
    if (!arena || !e) return
    // At double speed a new strike can arrive before the previous impact frame.
    if (arenaMove) animateArena(0.64, lastReduced)
    const a = arena.entries.get(e.actor),
      b = arena.entries.get(e.target)
    if (!a || !b) return
    if (arenaFocus && (!arenaFocus.pair.includes(e.actor) || !arenaFocus.pair.includes(e.target))) {
      arenaFocus.pair = [e.actor, e.target]
      placeArenaPair()
    }
    markFoilArrival(a)
    markFoilArrival(b)
    arena.matchup?.(a.slot, b.slot)
    const keys = e.type === 'burst' ? e.members : e.type === 'assist' ? [e.actor] : []
    const cast = keys.map(key => arena.entries.get(key)).filter(Boolean)
      .map(entry => ({ entry, visible: entry.card.visible }))
    arenaMove = { a, b, e, t: 0, impact: false, cast }
  }
  function animateArena(dt, reduced) {
    if (!arenaMove) return
    const m = arenaMove,
      { a, b, e } = m
    m.t += dt / (reduced ? 0.2 : 0.6)
    const t = clamp(m.t, 0, 1),
      key = e.type,
      skill = ['skill','assist','burst'].includes(key),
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
    if (m.cast.length && !reduced) {
      const wave = Math.sin(Math.PI * t)
      const burst = key === 'burst'
      const spread = arenaFocus?.portrait ? .83 : 1.55
      m.cast.forEach(({ entry }, i) => {
        const card = entry.card
        card.visible = true
        const x = burst ? (i - 1) * spread : (a.home.x <= 0 ? -1 : 1) * spread
        card.position.set(lerp(entry.home.x, x, wave), lerp(entry.home.y, burst ? .4 : .05, wave),
          entry.home.z + wave * 1.1)
        card.scale.setScalar(lerp(entry.scale, arenaFocus?.portrait ? .52 : .85, wave))
        card.rotation.z = entry.angle * (1 - wave)
        setCardFoilSweep(card, t)
      })
    }
    if (t >= 0.33 && evade) {
      const dodge = Math.sin(Math.PI * clamp((t - 0.33) / 0.67, 0, 1))
      b.card.position.set(b.home.x, b.home.y + (arenaFocus ? 0.23 : 0.63) * dodge, b.home.z + dodge * 0.24)
      b.card.rotation.z = b.angle + 0.33 * dodge
    }
    if (t >= impactAt && !m.impact) {
      m.impact = true
      arena.board.updateMatrixWorld(true)
      a.card.getWorldPosition(from)
      b.card.getWorldPosition(to)
      fxRoot.worldToLocal(from)
      fxRoot.worldToLocal(to)
      const tint = ({ daily: '#f5b800', festival: '#e6324b', armored: '#2b66ff', awakened: '#e62e8a', parallel: '#d6d2e6' })[e.lineage] || ARENA_STRIKE_INK[key] || ARENA_STRIKE_INK.hit
      if (skill || key === 'combo') fx.beam(from, to, tint, skill ? 0.48 : 0.19)
      if (evade) fx.afterimage(to, b.scale, b.angle)
      if (!evade) fx.shock(to, tint, e.dead ? 3.14 : skill ? 2.63 : 1.83, e.dead)
      fx.burst(to, tint, e.dead ? 96 : skill ? 72 : evade ? 25 : 38, e.dead ? 1.57 : 0.97)
      if (!evade) {
        b.card.userData.surface.flash.value = skill ? 0.78 : 0.62
        shake = reduced ? 0 : e.dead ? 0.11 : key === 'critical' ? 0.072 : 0.036
      }
      if (!reduced && skill && !arenaFocus) zoom = a.card.userData.card.rarity === 'UR' ? 0.19 : 0.1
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
  function advanceExchange(dt, reduced) {
    if (!pageMotion) return
    pageMotion.elapsed += dt
    if (reduced || pageMotion.elapsed >= exchangeEnd) {
      disposeModel(pageMotion.outgoing)
      pageMotion = null
      return
    }
    const { outgoing, elapsed } = pageMotion
    outgoing.visible = elapsed < flightEnd
    if (!outgoing.visible) return
    const height = frameHeight()
    for (const { model, position, roll, track } of pageMotion.departing) {
      const flight = flyOut(elapsed, track)
      model.position.set(position.x + flight.x * height, position.y + flight.y * height, position.z)
      model.rotation.z = roll + flight.roll
    }
  }
  function animateBook(dt, reduced) {
    hoverAge += dt
    const follow = 1 - Math.exp(-dt * 6)
    camera.position.x = lerp(camera.position.x, reduced ? 0 : swayX * 0.21, follow)
    camera.position.y = lerp(camera.position.y, reduced ? 0 : -swayY * 0.1, follow)
    camera.lookAt(0, 0, 0)
    const motion = pageMotion
    book.cassette.rotation.z = casePose.roll
    book.cassette.rotation.y = casePose.yaw + (reduced ? 0 : swayX * 0.065)
    book.cassette.rotation.x = casePose.pitch + (reduced ? 0 : swayY * 0.04)
    lidNormal.set(0, 0, 1).applyQuaternion(book.cassette.quaternion)
    const hero = Math.floor(book.cards.length / 2)
    const recoil = motion && motion.tracks[hero] ? dropIn(motion.elapsed, motion.tracks[hero]).recoil : 0
    book.cassette.position.set(casePose.x, casePose.y + (reduced ? 0 : Math.sin(time * .81) * .028), casePose.z)
      .addScaledVector(lidNormal, -.19 * recoil)
    for (const model of book.cards) {
      const data = model.userData, slot = data.slot
      const drop = motion && dropIn(motion.elapsed, motion.tracks[data.index])
      const distance = drop?.distance || 0
      model.visible = drop?.visible ?? true
      const focus = data.index === hoverIndex && !motion ? 1 : 0
      data.focus = lerp(data.focus, focus, reduced ? 1 : 1 - Math.exp(-dt * 13))
      const f = data.focus
      data.surface.flash.value = f * (reduced ? 0.15 : 0.21 + 0.25 * Math.exp(-Math.pow(hoverAge / 0.24, 2)))
      if (drop) data.surface.flash.value = Math.max(data.surface.flash.value, drop.flash * (slot.mounted ? .52 : .23))
      if (slot.mounted) {
        // The mounted card already inherits the cassette rotation and scale.
        const scale = book.cassette.scale
        model.position.set((drop?.x || 0) / scale.x, (drop?.y || 0) / scale.y, mountedPose.z + distance / scale.z)
        model.rotation.set(drop?.pitch || 0, mountedPose.yaw + (drop?.yaw || 0), drop?.roll || 0)
        if (drop?.landed && !motion.flashed) {
          motion.flashed = true
          model.getWorldPosition(to)
          fx.shock(to, ELECTRIC_VIOLET, 1.85)
          shake = Math.max(shake, .065)
        }
        continue
      }
      const bob = reduced ? 0 : Math.sin(time * 0.85 + data.index * 0.77) * 0.026
      model.position.set(slot.x + (drop?.x || 0), slot.y + (drop?.y || 0) + bob + f * 0.17, slot.z + f * 0.46).addScaledVector(lidNormal, distance)
      model.rotation.set(-0.026 + f * hoverPitch + (drop?.pitch || 0),
        slot.yaw + f * hoverYaw + (drop?.yaw || 0), slot.roll * (1 - f * .35) + (drop?.roll || 0))
      model.scale.setScalar(slot.scale * (1 + f * 0.075))
    }
  }
  function draw(width, height, dt, reduced, tearProgress = null) {
    time += dt
    age += dt
    lastReduced = reduced
    const tiltBlend = reduced ? 1 : 1 - Math.exp(-dt * 12)
    tiltX = lerp(tiltX, reduced ? 0 : tiltTargetX, tiltBlend)
    tiltY = lerp(tiltY, reduced ? 0 : tiltTargetY, tiltBlend)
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
      rotX = lerp(rotX, dragY + hoverPitch + tiltY + breathe * 0.021 * Math.sin(time * 0.54), k)
      rotY = lerp(rotY, dragX + hoverYaw + tiltX + breathe * 0.038 * Math.sin(time * 0.43), k)
      inspect.rotation.set(rotX, rotY, foil || rarity(viewCards[0]) < 2 || Math.cos(rotY) < 0 ? 0 : 0.015)
      if (!inspectEntry) inspect.scale.setScalar(1)
      const p = inspectEntry && !reduced ? ease(clamp(age / 0.32, 0, 1)) : 1
      const plainStock = rarity(viewCards[0]) === 0 || (rarity(viewCards[0]) === 1 && !viewCards[0]?.isFoil)
      const bob = reduced || plainStock || viewCards[0]?.rarity === 'SSR' || Math.cos(rotY) < 0 ? 0 : Math.sin(time * 0.8) * 0.013
      if (inspectEntry) {
        inspect.position.copy(inspectEntry.source).multiplyScalar(1 - p)
        inspect.position.y += bob
        inspect.scale.setScalar(lerp(inspectEntry.scale, 1, p))
        if (p === 1) inspectEntry = null
      } else inspect.position.set(0, bob, 0)
    }
    advanceExchange(dt, reduced)
    if (mode === 'binder' && book) animateBook(dt, reduced)
    shelf?.update(dt, reduced)
    if (mode === 'carousel') {
      carousel.update(dt, reduced)
      picks.forEach((model, index) => {
        const slot = carousel.slot(index)
        const drop = pageMotion && dropIn(pageMotion.elapsed, pageMotion.tracks[index])
        model.position.set(slot.x + (drop?.x || 0), slot.y + (drop?.y || 0), slot.z).addScaledVector(restingLidNormal, drop?.distance || 0)
        model.visible = (drop?.visible ?? true) && (Boolean(pageMotion) || Math.abs(slot.x) < frameHeight() * w / frameH / 2 + 0.79)
        model.rotation.set(tiltY + (drop?.pitch || 0), slot.yaw + tiltX + (drop?.yaw || 0), slot.roll + (drop?.roll || 0))
        model.userData.surface.flash.value = (drop?.flash || 0) * (index === 0 ? .48 : .20)
        if (index === 0 && drop?.landed && !pageMotion.flashed) {
          pageMotion.flashed = true
          shake = Math.max(shake, .037)
        }
        model.scale.setScalar(slot.scale)
      })
    }
    if (mode === 'reveal') {
      if (revealCompact) carousel.update(dt, reduced)
      fan.forEach((card, i) => {
        if (revealCompact) {
          const slot = carousel.slot(i)
          card.visible = Math.abs(slot.x) < frameHeight() * w / frameH / 2 + 0.79
          card.position.set(slot.x, slot.y, slot.z)
          card.rotation.z = slot.roll
          card.scale.setScalar(slot.scale)
        } else {
          const slot = fanSlot(i)
          const p = reduced ? 1 : ease(clamp((age - i * 0.045) / 0.6, 0, 1))
          card.position.set(slot.x*p, lerp(-0.26, slot.y, p), slot.z+0.4*Math.sin(p*Math.PI))
          card.rotation.z = lerp(-0.18, slot.roll, p)
        }
        const destination = i < faceCount || turned.has(i) ? 0 : Math.PI
        card.userData.flipAngle = lerp(card.userData.flipAngle, destination, reduced ? 1 : 1 - Math.exp(-dt * 13))
        card.rotation.y = card.userData.flipAngle
        card.rotation.x = 0
        if (!revealCompact) card.scale.setScalar(1)
      })
    }
    if (mode === 'arena') {
      for (const { card } of arena.entries.values()) {
        const arrival = card.userData.foilArrival
        if (arrival == null) continue
        const p = reduced ? 1 : clamp((age - arrival) / .46, 0, 1)
        card.userData.surface.uKiraArrival.value = p
        if (p === 1) delete card.userData.foilArrival
      }
      animateArena(dt, reduced)
    }
    zoom *= Math.exp(-dt * 5)
    shake *= Math.exp(-dt * 9)
    for (const [effect,left] of retiring) {
      if (left <= dt) { effect.dispose(); retiring.delete(effect) }
      else { effect.fade((left-dt)/.10); retiring.set(effect,left-dt) }
    }
    let push = 0, focusX = 0, focusY = 0
    for (const [index,effect] of revealEffects) {
      const card = mode === 'inspect' ? inspect : fan[index]
      const {phase,t,compact,pillar} = card.userData.reveal
      effect.root.position.copy(card.position)
      const foil = phase === 'foil'
      const envelope = Math.min(1,t/.10,Math.max(0,((foil ? 1.65 : .95)-t)/.21))
      if (!compact && foil) {
        push = .105*ease(envelope)
        focusX = card.position.x; focusY = card.position.y
      }
      if (foil) {
        const rock = clamp((t-.95)/.70,0,1)
        card.rotation.y += Math.sin(rock*Math.PI*2)*.40*Math.sin(Math.PI*rock)**.22
        const brace = t < .10 ? ease(t/.10) : t < .18 ? 1 : Math.max(0,1-(t-.18)/.16)
        card.rotation.x -= .11*brace
        if(t>=.10 && t<.18) {
          effect.hold ??= {y:card.rotation.y, height:card.position.y}
          card.rotation.y=effect.hold.y;card.position.y=effect.hold.height
        }
        if(t>.18 && t<.72) card.position.x += .014*Math.sin(t*88)
      } else {
        card.position.y += pillar.lift*card.scale.y
        if (!compact) focusY = .09*pillar.strength
        if(t>.29 && t<.37) { card.position.x += .033*Math.sin(t*125); shake=Math.max(shake,.021) }
        card.userData.surface.flash.value = Math.max(0,1-Math.abs(t-.32)/.041)
      }
      if (foil) effect.root.position.copy(card.position)
      effect.root.scale.copy(card.scale)
      const sky = frameHeight() * h / frameH * .56
      const height = Math.max(3.8, 1.32 + (sky-effect.root.position.y)/card.scale.y)
      effect.draw(t,pillar,height,compact)
    }
    if (mode === 'inspect' || mode === 'reveal') {
      camera.position.x = focusX*push/(1+push)
      camera.position.y = push ? focusY*push/(1+push) : focusY
    }
    camera.zoom = 1 + zoom + push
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
    if (mode === 'inspect' && !viewCards[0]?.mystery && (viewCards[0]?.isFoil || rarity(viewCards[0]) !== 2 || Math.cos(rotY) < 0)) {
      const dx = (x - w * 0.5) / Math.min(w * 0.40, h * 0.32)
      const dy = (y - h * 0.5) / Math.min(w * 0.56, h * 0.45)
      const inside = x >= 0 && Math.abs(dx) <= 1 && Math.abs(dy) <= 1
      hoverYaw = inside ? dx * 0.14 : 0
      hoverPitch = inside ? dy * 0.10 : 0
      return
    }
    if (mode !== 'binder') return
    swayX = x < 0 ? 0 : x / w * 2 - 1
    swayY = y < 0 ? 0 : y / h * 2 - 1
    const i = x < 0 || y < 0 ? -1 : pick(x, y)
    if (i >= 0) {
      const location = book.cards[i].getWorldPosition(from).project(camera)
      hoverYaw = clamp((swayX - location.x) * 1.7, -0.18, 0.18)
      hoverPitch = clamp((swayY + location.y) * 0.55, -0.11, 0.11)
    }
    canvas.style.cursor = i >= 0 || i === -2 ? 'pointer' : ''
    if (i !== hoverIndex) {
      hoverIndex = i
      hoverAge = 0
    }
    return i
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
    clearRevealEffects()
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
    showShop: prepare(showShop),
    beginTear,
    clear() {
      reset('')
      renderer.clear()
    },
    showBinder: prepare(showBinder),
    plinthPosition() {
      const point = book.base.localToWorld(from.set(1.50, 0.16, 0.44)).project(camera)
      return [(1 + point.x) * w / 2, (1 - point.y) * h / 2]
    },
    showCarousel: prepare(showCarousel),
    selectCarousel: index => carousel.select(index),
    dragCarousel: offset => carousel.drag(offset),
    setTilt(x, y) { tiltTargetX = x; tiltTargetY = y },
    captureInspectionOrigin,
    showInspect: prepare(showInspect),
    revealPack: prepare(revealPack),
    reveal, turnSlot, revealFrame, location,
    setFoilSweep,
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
export function createStage(container, { onCard, onTear, onCase, onHoverCard, onPlinthPosition, onSwipe, onRevealNext, onSkip } = {}) {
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
    carouselIndex = 0,
    inspectCompact = false,
    revealCompact = false,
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
    lastEvents = [],
    sweeps = [],
    hovered = -1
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
  const liveSlots = new Set(), liveFrames = new Map()
  function record(method, direction = 0) {
    const args =
      method === 'showShop' ? [series, state] : method === 'showPack'
        ? [series, rearSeries]
        : method === 'showArena'
          ? [state, arenaOptions]
          : method === 'showInspect'
            ? [state[0], sweeps[0], inspectCompact]
            : method === 'showCarousel'
              ? [state, carouselIndex, direction]
            : method === 'showBinder'
              ? [state, page]
              : method === 'revealPack'
                ? [state, count, sweeps, revealCompact]
                : [state]
    driver[method](...args)
  }
  function restore() {
    if (!mode) return
    record(mode)
    if (mode === 'revealPack') for (const index of liveSlots) driver.turnSlot(index,true)
    for (const [index,frame] of liveFrames) driver.revealFrame(index,frame)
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
    const useLightOutset = webgl && (mode === 'showPack' || mode === 'revealPack' && !revealCompact)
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
    const compactPixels = Math.min(width * 0.9, height * 0.66) * density
    const detailPixels = inspectCompact ? compactPixels : Math.min(width * 0.8, height * 0.65) * density
    const largeTableCards = mode === 'showCarousel' || mode === 'revealPack' && revealCompact
    const tablePixels = largeTableCards ? compactPixels : Math.min(width * 0.34, height * 0.42) * density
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
    if (mode === 'showBinder' && onPlinthPosition) {
      const [x, y] = driver.plinthPosition(width, height)
      onPlinthPosition(Math.round(x), Math.round(y))
    }
    if (progress === 1) finishTear()
  }
  const signal = listeners.signal
  function pos(event) {
    const r = canvas.getBoundingClientRect()
    return [event.clientX - r.left, event.clientY - r.top]
  }
  function hover(x, y) {
    const index = driver.hover?.(x, y) ?? -1
    if (index === hovered) return
    hovered = index
    if ((mode === 'showBinder' || mode === 'showCarousel') && index >= 0) onHoverCard?.(index)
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
          hover(x, y)
          return
        }
        if (down.id !== event.pointerId) return
        down.max = Math.max(down.max, Math.hypot(x - down.x, y - down.y))
        if (mode === 'showCarousel') {
          const dx = x - down.x
          if (!reduced.matches && Math.abs(dx) > Math.abs(y - down.y)) {
            const edge = dx > 0 ? carouselIndex === 0 : carouselIndex === state.length - 1
            driver.dragCarousel(clamp(dx / (width * 0.42), -1, 1) * (edge ? 0.45 : 1))
          }
        } else driver.drag(x - down.lastX, y - down.lastY)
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
        const horizontalSwipe = dx >= Math.max(30, width * 0.08) && dx > dy * 1.25
        if (mode === 'showCarousel') {
          driver.selectCarousel(carouselIndex)
          if (horizontalSwipe) {
            onSwipe?.(x < gesture.x ? 1 : -1)
            return
          }
        } else if (mode === 'revealPack' && revealCompact && horizontalSwipe) {
          onRevealNext?.()
          return
        }
        if (
          mode === 'showPack' &&
          (gesture.max < 9 || (dx >= Math.max(30, width * 0.083) && dx > dy * 1.25))
        ) {
          onTear?.()
          return
        }
        if (Math.max(gesture.max, Math.hypot(dx, dy)) <= 10) {
          if (onSkip?.()) return
          if (mode === 'showInspect') {
            driver.flip()
            return
          }
          const i = driver.pick(x, y)
          if (i >= 0) onCard?.(i)
          else if (i === -2 && mode === 'showBinder') onCase?.()
        }
      },
      { signal },
    )
    canvas.addEventListener('pointerleave', () => hover(-1, -1), { signal })
    const cancelGesture = () => {
      if (down && mode === 'showCarousel') driver.selectCarousel(carouselIndex)
      down = null
    }
    canvas.addEventListener(
      'lostpointercapture',
      cancelGesture,
      { signal },
    )
    canvas.addEventListener(
      'pointercancel',
      cancelGesture,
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
  function show(method, cards, value, direction = 0) {
    if (disposed) return
    finishTear()
    liveSlots.clear(); liveFrames.clear()
    const hadLightOutset = mode === 'showPack' || mode === 'revealPack'
    if (method !== mode) last = 0
    if (method === 'showInspect') {
      sweeps = [reduced.matches ? 1 : value]
    } else if (method === 'revealPack') {
      const same = method === mode && state.length === cards.length && state.every((card, index) => card.id === cards[index]?.id)
      if (!same) sweeps = cards.map((card, index) =>
        !reduced.matches && index >= value && card.foilRevealMode === 'reversal' ? 0 : 1)
    } else sweeps = []
    if (method !== mode) {
      hovered = -1
      down = null
    }
    mode = method
    state = cards
    if (method === 'showPack' || method === 'showShop') series = value
    if (method === 'showBinder') page = value
    if (method === 'showCarousel') carouselIndex = value
    if (method === 'revealPack') count = value
    if (method === 'showArena') lastEvents = []
    const needsLightOutset = method === 'showPack' || method === 'revealPack'
    if (method === 'showInspect' || method === 'showCarousel' || method === 'revealPack' || (webgl && hadLightOutset !== needsLightOutset)) resize(false)
    record(method, direction)
    if (!webgl && width > 0 && height > 0) driver.draw(width, height, 0, reduced.matches)
  }
  return {
    get renderer() {
      return webgl ? 'webgl' : 'canvas'
    },
    thumbnail(card, width) {
      const rank = rarity(card)
      if (card.mystery || rank === 0 || (rank < 3 && !card.isFoil)) return prints.sheet('front', card, width)
      const seed = seedFor(card.id)
      let wasMoving = false
      const sheet = prints.sheet('front', card, width, () => paint(reduced.matches ? 0 : performance.now() / 1000,true))
      const preview = makeCanvas(sheet.canvas.width, sheet.canvas.height)
      const ctx = preview.getContext('2d', { alpha: false })
      ctx.scale(preview.width / 640, preview.height / 896)
      function paint(time, force = false) {
        const moving = rank >= 3 || kiraNamePass(time,seed) >= 0
        if (!moving && !wasMoving && !force) return
        sheet.drawPaper(ctx, 0, 0, time)
        wasMoving = moving
      }
      function release() {
        thumbnailVisibility.unobserve(preview)
        animatedThumbnails.delete(preview)
        sheet.dispose()
      }
      paint(reduced.matches ? 0 : performance.now() / 1000,true)
      animatedThumbnails.set(preview, { visible: false, paint, release })
      thumbnailVisibility.observe(preview)
      return { canvas: preview, dispose: release }
    },
    captureInspectionOrigin(id) { driver.captureInspectionOrigin(id) },
    showBinder: (cards = [], pageIndex = 0) => show('showBinder', cards, pageIndex),
    showCarousel: (cards, index, direction) => show('showCarousel', cards, index, direction),
    selectCarousel(index) {
      if (mode !== 'showCarousel') return
      carouselIndex = index
      driver.selectCarousel(index)
    },
    showInspect(card, sweep = 1, compact = false) {
      inspectCompact = compact
      show('showInspect', [card], sweep)
    },
    setTilt(x, y) { driver.setTilt(x, y) },
    showPack(seriesId = 1, copies = 1) {
      rearSeries = Array.isArray(copies)
        ? copies
            .map(Number)
            .filter((id) => Number.isInteger(id) && id >= 1 && id <= 4)
            .slice(0, 2)
        : Array(clamp(Math.trunc(Number(copies) || 1), 1, 3) - 1).fill(seriesId)
      show('showPack', [], seriesId)
    },
    showShop: (seriesId, editions) => show('showShop', editions, seriesId),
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
      liveSlots.clear(); liveFrames.clear()
      mode = ''
      state = []
      lastEvents = []
      sweeps = []
      hovered = -1
      if (lightOutset) resize(false)
      driver.clear()
    },
    revealPack(cards, n = 0, compact = false) {
      revealCompact = compact
      show('revealPack', cards, n)
    },
    turnSlot(index, snap = false, ordinary = false) {
      liveSlots.add(index)
      driver.turnSlot(index, snap, ordinary)
    },
    location(index) { return driver.location(index) },
    revealFrame(index, frame, skip) {
      if (frame) liveFrames.set(index,frame)
      else liveFrames.delete(index)
      sweeps[index] = frame?.sweep ?? 1
      driver.revealFrame(index, frame, skip)
    },
    reveal(n) {
      liveSlots.clear()
      count = n
      driver.reveal(n)
    },
    setFoilSweep(index, progress) {
      if (disposed || (mode !== 'showInspect' && mode !== 'revealPack') || !state[index]?.isFoil) return
      const sweep = reduced.matches ? 1 : clamp(progress, 0, 1)
      sweeps[index] = sweep
      driver.setFoilSweep(index, sweep)
    },
    flip() {
      driver.flip()
    },
    showArena(fighters, options = {}) {
      arenaOptions = options
      show('showArena', fighters)
    },
    setArenaCompact(compact) {
      if (mode !== 'showArena' || arenaOptions.compact === compact) return
      arenaOptions = { ...arenaOptions, compact }
      resize(false)
      restore()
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
