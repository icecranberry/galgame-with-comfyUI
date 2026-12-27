export { ResourceBudget } from './resourceBudget.js'
export { cardPrintAssetRevision } from '../printCache.mjs'
export { configureSeries, seriesNumber } from './seriesRegistry.js'
export { createPackPreview } from './packPreview.js'
export { isTeamMode, teamBonds, teamBondProgress, meetsTrendLineup } from '../bonds.mjs'
export { classNames, casterDescription, casterEchoDescription, casterSpecialistDescription, curseDescription, curseSpecialistWeaken } from '../classes.mjs'
export { strongAgainst, advantage } from '../classes.mjs'
import { isTeamMode } from '../bonds.mjs'
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { makeCanvas, rarity } from './print.js'
import { createStagePrints } from './stagePrints.js'
import { InspectionFrameBudget } from './inspectionWarmup.js'
import { createProgramWarmup } from './programWarmup.js'
export { smallArtwork } from './print.js'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, MAGENTA, REVEAL_RANK_INK } from './palette.js'
import { clamp, ease, lerp, clearGroup, studioEnvironment, tuneTextures, vec, TAU } from './materials.js'
import { HoloCard3D, BoosterPack3D, animatePackSeal, createCardBacks, packSealPoints, setCardFoilSweep, updateHolo } from './cards.js'
import { bodyContact, heldTear, packMouthY, packWidth, packHeight, packFanWidth, rearPackPose, packExitFrame, packExitSeconds, sealContact, sealFrame } from './packTear.js'
import { packIdlePose } from './packIdle.js'
import { displayShelf, shelfLayout, scrollShelfFrame } from './shelfTray.js'
import { createPackRadiance, fieldAbove, fieldBelow, fieldWidth, mouthLightOpacity, packFlashReflection, packLightTier, prismReflection } from './packLight.js'
import { ArenaMat3D, arenaCardCorners, arenaCardSilhouette, arenaSlotFoot, restingLidNormal, DeskSpread3D, compactArenaFrame, compactArenaSlots, homePreviewFrame, openingArenaLineup, arenaFrame, royalePlaqueY } from './table.js'
import { lightsAndFragments } from './effects.js'
import { arenaFlightBounds, awakeningTiming, battleFrame, battlePose, castPose, castTiming, createRelayFormation, curseExposure,
  dodgePoint, knockoutBurst, impactAt, launchAt, projectileOrigin } from './battleMotion.js'
import { ARCANE_CYAN, ARCANE_GOLD, ARROW_JADE, GLASS_DUST, GLASS_ICE, burstResonance, castFocus,
  chargeInk, curseWisps, impactInk, knockoutCracks, shieldBreakInk, shieldPulse, wardOpacity } from './battleInk.js'
export { battleCasts, battlePresentation } from './battleMotion.js'
import { updateRuneBands, inspectRuneProgress } from './runeSeal.js'
import { createFountain, fountainFrame, fountainTime, updateFountain } from './runeFountain.js'
export { runeBreakMs } from './runeSeal.js'
import { updateStatusInk, updateKnockoutFlash } from './statusInk.js'
import { dropIn, exchangeEnd, exhibitTracks, flightEnd, flyOut } from './exhibitMotion.js'
import { deskFrame, deskShuffle, deskDeparture, deskArrival, deskHoverPose, deskExitEnd, deskExchangeEnd } from './deskSpread.js'
import { deskKeyPosition, updateDeskFinish } from './deskLighting.js'
import { createDeskPreparation } from './deskPreparation.js'
import { createArenaPreviews } from './arenaPreviews.js'
import { carouselFrame, createCardCarousel } from './cardCarousel.js'
import { impactStarted, inspectionImpacts, inspectionTurnFrame } from './inspectionImpact.js'

import { createRevealEffect } from './revealEffects.js'
import { isFoilReveal, isNewReveal } from './PackRevealChoreographer.js'
export { createRevealOverlay } from './revealOverlay.js'
export { PackRevealChoreographer, isDoubleReveal, isFoilReveal, isNewReveal } from './PackRevealChoreographer.js'
export { rollFoilStat } from './kiraFoil.js'
export { arenaSlots, matchup } from './table.js'

class HalfResolutionBloomPass extends UnrealBloomPass {
  setSize(width, height) {
    super.setSize(Math.max(1, Math.round(width / 2)), Math.max(1, Math.round(height / 2)))
  }
}

function glassStage(canvas, prints, gl, lightweight, touchStage, resourceBudget) {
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
  prints.touchStage = touchStage
  // Mobile GPUs pay heavily for anisotropic sampling across the many foil plates.
  // Four taps preserve crisp, readable card faces while avoiding the 16-tap path.
  prints.anisotropy = Math.min(touchStage.matches ? 4 : 16, maxAnisotropy)
  const cardBacks = createCardBacks(prints, prints.anisotropy)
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
  sun.position.set(...deskKeyPosition)
  sun.castShadow = !lightweight
  // Keep soft contact shadows on touch devices, with one quarter the map pixels.
  const shadowSize = touchStage.matches ? 1024 : 2048
  sun.shadow.mapSize.set(shadowSize, shadowSize)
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
  const ambient = new T.HemisphereLight(0xecf3fa, 0x4d5964, 0.77)
  scene.add(ambient)
  const center = new T.Group(),
    content = new T.Group(),
    fxRoot = new T.Group()
  scene.add(center)
  let fountain = null
  center.add(content, fxRoot)
  const fx = lightsAndFragments(fxRoot)
  const flipImpact = inspectionImpacts(center)
  let composer, bloom, output, scenePass
  // Bloom's extra multisampled targets and full-screen passes are disproportionately
  // expensive on phones. The printed foils retain their shader highlights without it.
  const reflections = !lightweight && !touchStage.matches && renderer.extensions.has('EXT_color_buffer_float')
  const sampleCounts = reflections
    ? [...gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES)].filter(n => n >= 2 && n <= 8)
    : []
  if (sampleCounts.length) {
    const target = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType })
    composer = new EffectComposer(renderer, target)
    scenePass = new RenderPass(scene, camera)
    composer.addPass(scenePass)
    bloom = new HalfResolutionBloomPass(new T.Vector2(1, 1), 0.21, 0.2, 1.03)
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
    // The pack mist is blended into a transparent linear target. Encode its
    // straight color, then premultiply for the browser's canvas compositor.
    // Encoding premultiplied RGB directly blows out the soft rays over paper.
    output.uniforms.packOutput = { value: false }
    output.material.fragmentShader = output.material.fragmentShader
      .replace('uniform sampler2D tDiffuse;', 'uniform sampler2D tDiffuse;\nuniform bool packOutput;')
      .replace('gl_FragColor = sRGBTransferOETF( gl_FragColor );', `
        float coverage = packOutput ? gl_FragColor.a : 1.0;
        gl_FragColor.rgb = coverage * sRGBTransferOETF(vec4(gl_FragColor.rgb / max(coverage, 1e-5), 1.0)).rgb;
      `)
    // RenderPass and bloom both use the read buffer; the final pass writes to the screen.
    output.needsSwap = false
    composer.addPass(output)
  }
  let w = 1,
    h = 1,
    frameH = 1,
    detailed = true,
    renderViewport = null,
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
    departingInspect = null,
    fan = [],
    arena = null,
    arenaMove = null,
    swayX = 0,
    swayY = 0,
    hoverIndex = -1,
    hoverAge = 9,
    pageMotion = null,
    inspectEntry = null,
    inspectionOrigin = null,
    exhibitKey = null,
    parkedExhibit = null,
    cachedShelf = null
  let page = 0,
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
  const programs = createProgramWarmup(renderer, camera, scene)
  const deskPreparation = createDeskPreparation(renderer, scene, camera, prints,
    () => composer && detailed ? composer.readBuffer : null)
  const arenaPreviews = createArenaPreviews(renderer, scene, camera, prints, resourceBudget,
    () => composer && detailed ? composer.readBuffer : null)
  let arenaPreviewKey = null
  const kick = vec()
  let revealCompact = false, arenaFocus = null
  let tiltX = 0, tiltY = 0, tiltTargetX = 0, tiltTargetY = 0
  function disposeModel(model) {
    if (model) {
      model.removeFromParent()
      clearGroup(model)
    }
  }
  function parkExhibit() {
    discardExhibit()
    if (pageMotion) disposeModel(pageMotion.outgoing)
    const root = new T.Group()
    root.add(...content.children)
    parkedExhibit = { mode, root, book, picks, key: exhibitKey }
  }
  function discardExhibit() {
    disposeModel(parkedExhibit?.root)
    parkedExhibit = null
  }
  function resumeExhibit(next, key) {
    if (parkedExhibit?.mode !== next || (next === 'carousel' && parkedExhibit.key !== key)) return null
    const parked = parkedExhibit
    parkedExhibit = null
    reset(next)
    content.add(...parked.root.children)
    book = parked.book
    picks = parked.picks
    return parked
  }
  const revealEffects = new Map(), turned = new Set()
  function clearRevealEffects() {
    for (const effect of revealEffects.values()) effect.dispose()
    revealEffects.clear()
  }
  function reset(next, keepImpact = false, keepArena = false) {
    programs.cancel()
    if (arenaPreviewKey && arena && keepArena) {
      arena.root.removeFromParent()
      arenaPreviews.retain(arenaPreviewKey, arena)
    }
    if (!keepArena) arenaPreviews.clear()
    arenaPreviewKey = null
    disposeModel(fountain)
    fountain = null
    deskPreparation.clear()
    if (!keepImpact) {
      flipImpact.stop()
      canvas.classList.remove('inspection-strike')
    }
    // Keep at most one detached exhibit and one shelf in this renderer.
    const keepBinder = mode === 'binder' && next !== 'binder' && next !== 'carousel'
    const keepCarousel = mode === 'carousel' && next === 'inspect'
    if (keepBinder || keepCarousel) parkExhibit()
    const switchingLayout = next === 'binder' || next === 'carousel'
    if (switchingLayout || (next !== 'inspect' && parkedExhibit?.mode === 'carousel')) discardExhibit()
    shelf?.root.removeFromParent()
    clearRevealEffects()
    turned.clear()
    clearGroup(content)
    departingInspect = null
    fx.reset()
    canvas.style.cursor = ''
    const foilPack = next === 'pack' || next === 'shop'
    const tabletop = next === 'binder'
    sun.color.set(tabletop ? 0xfff8ee : 0xf4f8ff)
    sun.intensity = tabletop ? 2.25 : foilPack ? 1.26 : 2.12
    cool.intensity = tabletop ? .38 : 1.0
    rim.intensity = tabletop ? .32 : 1.4
    ambient.intensity = tabletop ? .64 : .77
    scene.environmentIntensity = tabletop ? .78 : foilPack ? .82 : 1.05
    camera.position.set(0, 0, 14)
    camera.zoom = 1
    camera.lookAt(0, 0, 0)
    mode = next
    if (output) output.uniforms.packOutput.value = next === 'pack'
    age = 0
    appearance = 0
    book = pack = shelf = inspect = arena = arenaMove = pageMotion = inspectEntry = null
    fan = []
    picks = []
    kick.set(0, 0, 0)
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
    if (renderViewport) {
      const { left, top, width, height } = renderViewport
      camera.setViewOffset(w, frameH, -left, -top, width, height)
    } else camera.clearViewOffset()
  }
  function frameHeight() {
    return Math.max(fitH, (fitW * frameH) / w)
  }
  function resize(width, height, d, lightOutset = 0, viewport = null, fullDetail = true) {
    w = width
    frameH = height
    h = height + 2 * lightOutset
    renderViewport = viewport
    detailed = fullDetail
    pixel = d
    renderer.setDrawingBufferSize(viewport?.width ?? w, viewport?.height ?? h, pixel)
    if (composer && fullDetail) {
      renderer.getDrawingBufferSize(drawingSize)
      const { x: bufferWidth, y: bufferHeight } = drawingSize
      // Bound multisample storage on GPUs supporting more than one sample count.
      const sampleLimit = Math.min(4, Math.floor(9600000 / (bufferWidth * bufferHeight)))
      const samples = Math.max(Math.min(...sampleCounts), ...sampleCounts.filter(n => n <= sampleLimit))
      const target = composer.readBuffer
      if (target.samples !== samples) {
        target.dispose()
        target.samples = samples
      }
      composer.setSize(bufferWidth, bufferHeight)
    }
    if (mode === 'reveal') fanFrame()
    else if (mode === 'arena' && arenaFocus && arenaFocus.portrait !== arenaPortrait()) placeArenaPair()
    else projection()
  }
  function startExchange(outgoing, cards, compact) {
    const previous = outgoing.children.map(model => model.userData.card)
    const exitTracks = exhibitTracks(previous, compact ? 0 : Math.floor(previous.length / 2))
    const departing = outgoing.children.map((model, i) => ({
      model, position: model.position.clone(), roll: model.rotation.z, track: exitTracks[i],
    }))
    return { outgoing, departing, compact, elapsed: 0, tracks: exhibitTracks(cards, compact ? 0 : Math.floor(cards.length / 2)) }
  }
  function showBinder(cards, pageIndex = 0, key) {
    const wasOpen = mode === 'binder'
    const direction = wasOpen ? Math.sign(pageIndex - page) : 0
    const previousKey = wasOpen ? exhibitKey : resumeExhibit('binder', key)?.key
    if (!book) {
      reset('binder')
      book = DeskSpread3D(prints, cards.slice(0, 5))
      content.add(book.root)
    } else if (direction || previousKey !== key) {
      if (pageMotion) disposeModel(pageMotion.outgoing)
      const reusable = !direction && previousKey?.width === key.width
        ? key.slots.map(values => previousKey.slots.indexOf(values))
        : []
      const outgoing = book.refill(cards.slice(0, 5), reusable, deskPreparation.take(JSON.stringify(key)))
      if (direction) pageMotion = startExchange(outgoing, cards, false)
      else {
        disposeModel(outgoing)
        pageMotion = null
      }
    }
    exhibitKey = key
    page = pageIndex
    hoverIndex = -1
    picks = [...book.cards]
    const bounds = deskFrame(book.cards.length)
    frame(bounds.width, bounds.height)
  }
  function showCarousel(cards, index, direction = 0, key) {
    if (!resumeExhibit('carousel', key)) {
      if (direction && mode === 'carousel') {
        if (pageMotion) disposeModel(pageMotion.outgoing)
        const outgoing = new T.Group()
        content.add(outgoing)
        outgoing.add(...picks)
        pageMotion = startExchange(outgoing, cards, true)
      } else reset('carousel')
      picks = cards.map((card, index) => {
        const compact = touchStage.matches
        const model = HoloCard3D(prints, card, { printWidth: prints.tableWidth, fullBack: false,
          flatFront: compact, deferFront: compact, compactEffects: compact ? 'display' : undefined })
        model.userData.index = index
        content.add(model)
        return model
      })
    }
    exhibitKey = key
    carousel.open(index, 0)
    frame(carouselFrame.width, carouselFrame.height)
    // Register the visible fronts before boot calls ready(), not on the first draw.
    for (const [i, model] of picks.entries()) {
      if (carouselVisible(carousel.slot(i))) mountCarouselFront(model)
    }
  }
  function carouselVisible(slot) {
    return Boolean(pageMotion) || Math.abs(slot.x) < frameHeight() * w / frameH / 2 + 0.79
  }
  function mountCarouselFront(model) {
    if (!model.userData.mountFront) return
    model.userData.mountFront()
    delete model.userData.mountFront
  }
  function showPack(seriesId = 1, rearSeries = [], large = false) {
    reset('pack')
    dragX = dragY = 0
    const group = new T.Group(), background = new T.Group(),
      centerPack = BoosterPack3D(prints, seriesId, touchStage.matches)
    for (const [i, rearId] of rearSeries.entries()) {
      const second = BoosterPack3D(prints, rearId, touchStage.matches)
      const { x, y, yaw, roll } = rearPackPose(i)
      second.pack.rotation.set(-0.1, yaw, roll)
      second.pack.position.set(x, y, -0.35 - i * 0.08)
      background.add(second.pack)
    }
    group.position.z = 0.24
    background.position.z = -group.position.z
    const fades = [], originalMaterials = new Set()
    for (const [root, part] of [[centerPack.lower, 'body'], [centerPack.strip, 'strip'], [background, 'pile']]) {
      root.traverse(node => {
        if (!node.material) return
        originalMaterials.add(node.material)
        // Foil silver is shared by the body and seal; each needs independent opacity.
        node.material = node.material.clone()
        fades.push({ material: node.material, opacity: node.material.opacity, part })
      })
    }
    for (const material of originalMaterials) material.dispose()
    const radiance = createPackRadiance(touchStage.matches)
    const map = new T.CanvasTexture(radiance.canvas)
    map.colorSpace = T.SRGBColorSpace
    map.generateMipmaps = false
    map.minFilter = T.LinearFilter
    const mist = new T.Mesh(new T.PlaneGeometry(packWidth * fieldWidth, packWidth * (fieldAbove + fieldBelow)),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }))
    mist.visible = false
    // Place the emission between the foil faces so the curled strip occludes it.
    const bounce = new T.PointLight(0xffffff, 0, 1.25)
    const prismBounce = new T.PointLight(0xf32bff, 0, 1.25)
    mist.position.set(0, packMouthY + packWidth * (fieldAbove - fieldBelow) / 2, -0.09)
    centerPack.lower.add(mist, bounce, prismBounce)
    group.add(background, centerPack.pack)
    pack = { group, background, ...centerPack, fades, radiance, mist, bounce, prismBounce, deformSeal: animatePackSeal(centerPack.strip) }
    content.add(group)
    const width = rearSeries.length ? packFanWidth(rearSeries.length + 1) : large ? 2.9 : 3.96
    frame(width, large ? 4.0 : 4.22)
  }
  function posePack({ pitch, yaw, roll, bob, inspection, free }) {
    pack.group.rotation.set(pitch + dragY * free, yaw + dragX * free, roll, 'YXZ')
    pack.group.position.y = bob
    pack.pack.scale.setScalar(1 + inspection * 0.14)
  }
  function showShop(seriesId, editions, layout) {
    const key = JSON.stringify([layout.mobile, layout.short, editions.map(({ id, price, coverRevision }) => [id, price, coverRevision])])
    if (shelf?.key !== key) {
      reset('shop')
      if (cachedShelf?.key !== key) {
        disposeModel(cachedShelf?.root)
        const root = new T.Group()
        const display = displayShelf(root, editions, seriesId, layout)
        const items = editions.map(({ id }, i) => {
          const { pack: item } = BoosterPack3D(prints, id, layout.mobile)
          const { yaw, angle } = layout.slots[i]
          item.rotation.set(-.03, yaw, -angle)
          item.userData.index = i
          root.add(item)
          return item
        })
        cachedShelf = { key, root, items, ...display }
      }
      shelf = cachedShelf
      picks = shelf.items
      content.add(shelf.root)
      frame(layout.width, layout.height)
    }
    shelf.select(seriesId)
    shelf.placeItems(picks)
  }
  function packSeal() {
    if (mode !== 'pack' || !pack) return null
    const points = packSealPoints.map(point => {
      from.fromArray(point)
      return projectPackPoint(pack.pack, from)
    })
    return sealFrame(...points, points[1][2] / points[0][2])
  }
  function projectPackPoint(model, point) {
    model.localToWorld(point).applyMatrix4(camera.matrixWorldInverse)
    const depth = -point.z
    point.applyMatrix4(camera.projectionMatrix)
    return [(1 + point.x) * w / 2, (1 - point.y) * h / 2, depth]
  }
  function captureInspectionOrigin(id, slot) {
    const model = slot === undefined ? picks.find(item => item.userData.card?.id === id) : fan[slot]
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
  function showInspect(card, sweep = 1, compact = false, turning = false, frontSheet) {
    const same = mode === 'inspect' && card.id === previousId,
      wasPending = same && previousArtStatus === 'pending'
    const startsFoil = same && card.isFoil && !viewCards[0]?.isFoil && sweep === 0
    const origin = inspectionOrigin
    inspectionOrigin = null
    const previous = turning && mode === 'inspect' ? inspect : null
    previous?.removeFromParent()
    // An art refresh may rebuild the same model midway through the strike.
    reset('inspect', turning || (same && sweep !== 0))
    if (turning) flipImpact.select(card.mystery ? 0 : rarity(card))
    if (previous) {
      departingInspect = { model: previous, position: previous.position.clone(), yaw: previous.rotation.y,
        light: previous.userData.inspectionLight ?? 0 }
      content.add(previous)
      appearance = 1
    }
    if (!same || turning) {
      hoverYaw = hoverPitch = 0
      const angled = card.mystery || rarity(card) === 2
      dragX = angled ? -0.12 : 0
      dragY = angled ? -0.06 : 0
      rotY = turning ? dragX : -0.39
      rotX = turning ? dragY : -0.12
    }
    if (startsFoil) {
      dragX = rotY = Math.round(rotY / TAU) * TAU
      dragY = rotX = 0
    }
    previousId = card.id
    previousArtStatus = card.artStatus
    viewCards = [card]
    inspect = HoloCard3D(prints, card, { sweep, frontSheet })
    inspect.userData.index = 0
    content.add(inspect)
    picks = [inspect]
    if (card.sealed || card.sealBrokenAt != null) frame(fountainFrame.width,fountainFrame.height)
    else if (compact) frame(carouselFrame.width, carouselFrame.height)
    else frame(2.12, 2.79)
    if (origin) {
      const rect = canvas.parentElement.getBoundingClientRect()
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
    else if (fan.length > 3 && w / frameH < 1.12) frame(5.85, 5.47)
    else frame(Math.max(3.9, fan.length * 1.83), 3.58)
  }
  function fanSlot(index) {
    const narrow=w/frameH<1.12, cols=narrow ? 3 : 5
    const row=Math.floor(index/cols), rowCount=Math.min(cols,fan.length-row*cols)
    const column=index%cols-(rowCount-1)/2
    return {x:column*(narrow ? 1.63 : 1.64), y:narrow && fan.length > cols ? (.5-row)*2.38 : Math.cos(column*.68)*.21,
      z:.06+index*.014, roll:column*-.052}
  }
  function revealPack(cards, slots, sweeps = [], compact = false, index = slots.at(-1) ?? 0) {
    const maintain =
      mode === 'reveal' &&
      cards.length === viewCards.length &&
      cards.every((c, i) => c.id === viewCards[i]?.id)
    const oldRot = maintain ? fan.map((x) => x.rotation.y) : null
    reset('reveal')
    viewCards = cards
    for (const index of slots) turned.add(index)
    revealCompact = compact
    if (compact) carousel.open(index, 0)
    if (maintain) age = 1.1
    fan = cards.map((card, i) => {
      const model = HoloCard3D(prints, card.didLimitBreak ? { ...card, revealInk: true } : card, {
        printWidth: prints.tableWidth, backFacing: true, sweep: sweeps[i] ?? 1,
        deferFront: touchStage.matches && compact && i !== index && !turned.has(i),
        fullBack: !touchStage.matches,
        flatFront: touchStage.matches,
        compactEffects: touchStage.matches ? 'reveal' : undefined,
        foilCue: isFoilReveal(card) && card.foilRevealMode === 'direct',
        newBadge: isNewReveal(card),
      })
      model.userData.index = i
      model.rotation.y = oldRot?.[i] ?? (turned.has(i) ? 0 : Math.PI)
      model.userData.flipAngle = model.rotation.y
      content.add(model)
      return model
    })
    picks = fan
    fanFrame()
  }
  function turnSlot(index, snap, ordinary) {
    const model = fan[index]
    model?.userData.mountFront?.()
    if (model) delete model.userData.mountFront
    if (!snap && ordinary && !lastReduced && !turned.has(index)) {
      const rank=rarity(viewCards[index]), origin=fan[index].position
      if (rank > 1) fx.shock(origin, REVEAL_RANK_INK[rank], 2.29)
      fx.burst(origin, REVEAL_RANK_INK[rank], rank > 1 ? 47 : 18, rank > 1 ? 0.8 : 0.56)
    }
    turned.add(index)
    if (snap && fan[index]) fan[index].userData.flipAngle = 0
    if (revealCompact) carousel.select(index)
  }
  function revealFrame(index, f) {
    const card = mode === 'inspect' ? inspect : fan[index]
    if (!card) return
    const info = card.userData, surface = info.surface
    const effectKind = f?.phase === 'waiting' ? null : f?.phase
    if (!surface) return
    if (info.reveal?.phase !== f?.phase || !f) {
      const previous = revealEffects.get(index)
      previous?.dispose()
      revealEffects.delete(index)
      if (effectKind) {
        const effect = createRevealEffect(effectKind,info.card.isMaxBreakNow,rarity(info.card))
        fxRoot.add(effect.root)
        revealEffects.set(index,effect)
      }
    }
    info.reveal = f
    const impact = (f?.impact ?? 0)*(f?.multiCard ? .52 : 1)
    surface.flash.value = impact
    surface.uFusionFlash.value = impact**2
    const foil = f?.phase === 'foil' || f?.phase === 'double'
    const counter = f?.statRoll?.progress ?? 0
    surface.uStatPulse.value = Math.sin(Math.PI*counter)*(foil ? -1 : 1)
    surface.uAscendProgress.value = f?.ascend ?? 0
    surface.uNewPulse.value = f?.newPulse ?? 0
    surface.uFoilSweep.value = f?.sweep ?? 1
    info.paintFoil?.(surface.uFoilSweep.value,f)
  }
  function location(index) {
    const card = mode === 'inspect' ? inspect : fan[index]
    if (!card) return null
    const mid = card.getWorldPosition(from).project(camera)
    const right = card.localToWorld(to.set(.775,0,0)).project(camera)
    // Keep the plaque anchored to the resting slot while its card lifts or rocks.
    const slot = mode === 'reveal' && !revealCompact ? fanSlot(index) : {x:0,y:0,z:0}
    const unit = frameH/frameHeight()*camera.position.z/(camera.position.z-slot.z)
    const surfaceWidth = renderViewport?.width ?? w
    const surfaceHeight = renderViewport?.height ?? h
    return {x:(1+mid.x)*surfaceWidth/2 - (renderViewport?.left ?? 0),
      y:(1-mid.y)*surfaceHeight/2 - (renderViewport?.top ?? (h-frameH)/2),
      width:Math.max(1.1*frameH/frameHeight(),Math.abs(right.x-mid.x)*surfaceWidth),
      roll:-card.rotation.z, statAnchor:{x:w/2+slot.x*unit, bottom:frameH/2+(1.085-slot.y)*unit, width:1.55*unit}}
  }
  function setFoilSweep(index, progress) {
    const model = mode === 'inspect' ? inspect : fan[index]
    const surface = model?.userData.surface
    if (!surface?.uIsFoil.value) return
    if (!lastReduced && surface.uFoilSweep.value === 0 && progress > 0 && progress < 1) {
      if (mode === 'inspect') shake = Math.max(shake, .022)
      fx.burst(model.position, FOIL_SILVER, 19, .62, .46)
    }
    setCardFoilSweep(model, progress)
  }
  function showArena(fighters, options = {}) {
    const previewKey = options.preview ? arenaPreviews.key(fighters, options) : null
    if (previewKey && previewKey === arenaPreviewKey) return
    const prepared = previewKey ? arenaPreviews.take(previewKey) : null
    const previousGround = arena?.groundState
    reset('arena', false, !!previewKey)
    arena = prepared || ArenaMat3D(prints, fighters, options)
    arenaPreviewKey = previewKey
    arena.relay = options.relayFormation
    arena.seats = arena.slots
    content.add(arena.root)
    arenaFocus = options.compact ? {
      battle: !options.preview,
      pair: ['player', 'enemy'].map(side => fighters.find(f => f.side === side)?.key),
      portrait: null,
    } : null
    if (arenaFocus) placeArenaPair()
    else if (options.homePreview) {
      const bounds = homePreviewFrame(arena.slots.length, options.portraitPreview)
      frame(bounds.width, bounds.height)
    } else {
      frame(arenaFrame.width, arenaFrame.height)
      if (arena.relay) positionArenaSeats()
    }
    picks = [...arena.entries.values()].map((e) => e.card)
    if (!options.preview) {
      for (const fighter of openingArenaLineup(fighters, options.mode)) markFoilArrival(arena.entries.get(fighter.key))
    }
    arena.beginGroundTransition(previousGround)
  }
  function arenaPortrait() {
    return arenaFocus.battle ? matchMedia('(orientation: portrait)').matches : w / frameH < 0.86
  }
  function placeArenaPair() {
    arenaFocus.portrait = arenaPortrait()
    const bounds = compactArenaFrame(arena.slots.length, arenaFocus.portrait, arenaFocus.battle)
    frame(bounds.width, bounds.height)
    arena.seats = compactArenaSlots(arena.slots, arenaFocus.pair, arenaFocus.portrait, arenaFocus.battle)
    const ground = arena.seats[0]?.grounded
    if (arena.floor) arena.floor.visible = Boolean(ground)
    if (ground) {
      arena.floor.scale.x = ground.widthScale
      arena.floor.rotation.x = ground.pitch
      arena.floor.position.y = ground.y
    }
    positionArenaSeats()
  }
  function positionArenaSeats() {
    const seats = arena.relay?.seats(arena.seats) ?? arena.seats
    arena.relayProgress = arena.relay?.progress
    for (const { f, x, y, z, roll, scale, yaw, grounded } of seats) {
      const entry = arena.entries.get(f.key)
      entry.grounded = grounded
      entry.home.set(x, y, z)
      entry.scale = scale
      entry.angle = roll
      entry.yaw = yaw
      entry.card.position.copy(entry.home)
      entry.card.scale.setScalar(scale)
      entry.card.rotation.set(-0.018, yaw + (f.mystery ? Math.PI : 0), roll)
      if (arena.relay && entry.shadow && !arena.updateGroundShadows) {
        entry.shadow.position.set(x, -1.73 + z * .11, z)
        entry.shadow.scale.setScalar(scale / entry.slot.scale)
      }
    }
  }
  function markFoilArrival({ card, slot }) {
    if (slot.f.mystery || !slot.f.isFoil || card.userData.foilEntered) return
    card.userData.foilArrival = age
    card.userData.foilEntered = true
  }
  function applySnapshot(e) {
    for (const [key, hp, shield] of [[e.actor, e.actorHp, e.actorShield], [e.target, e.hp, e.shield]]) {
      const entry = arena.entries.get(key)
      if (!entry) continue
      entry.hp = hp ?? entry.hp
      entry.ward.visible = shield > 0
      entry.cracks.visible = entry.hp > 0 && entry.hp / entry.totalHp < .32
    }
    for (const key of e.shieldBreaks?.keys() ?? []) arena.entries.get(key).ward.visible = false
    if (e.ko) {
      const entry = arena.entries.get(e.target)
      entry.card.visible = false
      if (entry.shadow) entry.shadow.visible = false
    }
  }
  function showMatchup(pair) {
    if (arenaFocus && !arena.relay && pair.some(key => !arenaFocus.pair.includes(key))) {
      arenaFocus.pair = pair
      placeArenaPair()
    }
    arena.matchup?.(...pair.map(key => arena.entries.get(key).slot))
  }
  function attack(e, clock) {
    const a = arena.entries.get(e.actor), b = arena.entries.get(e.target)
    showMatchup(e.matchupPair)
    if (e.shieldBefore !== undefined) b.ward.visible = e.shieldBefore > 0
    for (const key of e.shieldBreaks?.keys() ?? []) arena.entries.get(key).ward.visible = true
    markFoilArrival(a)
    markFoilArrival(b)
    const burstMembers = (e.type === 'burst' ? e.members || [] : []).map(key => arena.entries.get(key))
      .filter(Boolean).map(entry => ({ entry, visible: entry.card.visible }))
    const casters = new Map()
    for (const cast of e.casts || []) {
      const entry = arena.entries.get(cast.actor)
      if (entry && !casters.has(entry)) casters.set(entry, cast)
    }
    const afflicted = new Set([a, b, ...casters.keys()])
    for (const effect of e.statusEffects || []) {
      const recipient = arena.entries.get(effect.target)
      if (recipient) afflicted.add(recipient)
    }
    arenaMove = { a, b, e, clock, burstMembers, casters, afflicted, moving: new Set([a, b, ...casters.keys()]) }
  }
  function animateArena(dt, reduced) {
    if (!arenaMove) return
    const { a, b, e, clock, burstMembers, casters, afflicted, moving } = arenaMove
    const frame = clock.frame, { t, after, recoil, recovery, flight } = frame
    const slot = entry => ({ ...entry.home, f: entry.slot.f, roll: entry.angle, scale: entry.scale, grounded: entry.grounded ?? entry.slot.grounded })
    const start = slot(a), end = slot(b)
    const bounds = arenaFlightBounds(w, frameH, frameH / frameHeight(), renderViewport)
    for (const entry of moving) {
      const cast = casters.get(entry)
      const pose = battlePose(entry === a ? start : entry === b ? end : slot(entry), start, end, e, frame, reduced, bounds, cast)
      if (cast) {
        const performance = castPose(frame, cast)
        const surface = entry.card.userData.surface
        surface.uSkillSweep.value = reduced ? 0 : performance.sweep
        surface.uSkillWeight.value = performance.weight
        if (surface.uUrCharge) {
          surface.uUrCharge.value = !reduced && surface.uSeparateSubject.value ? performance.portraitLift : 0
        }
      }
      entry.card.position.set(pose.x, pose.y, pose.z)
      entry.card.rotation.z = pose.roll
      entry.card.rotation.y = entry.yaw + pose.yaw
      entry.card.rotation.x = -.018 + pose.pitch
      if (entry === b && e.ko && entry.shadow && recovery > 0 && !reduced) entry.shadow.visible = false
      entry.card.scale.set(pose.scale * pose.width, pose.scale, pose.scale)
    }
    if (burstMembers.length && clock.elapsed >= 0) {
      const wave = reduced ? 0 : Math.sin(Math.PI * frame.motionTime)
      burstMembers.forEach(({ entry, visible }, i) => {
        const card = entry.card
        card.visible = !reduced && t < 1 || visible
        const spread = arenaFocus?.portrait ? .83 : 1.55
        const offset = (i - 1) * spread
        if (!moving.has(entry)) {
          card.position.copy(entry.home)
          card.scale.setScalar(entry.scale)
          card.rotation.z = entry.angle
        }
        card.position.set(lerp(card.position.x, offset, wave), lerp(card.position.y, .4, wave), card.position.z + wave * 1.1)
        card.scale.setScalar(lerp(card.scale.y, arenaFocus?.portrait ? .52 : .85, wave))
        card.rotation.z *= 1 - wave
        setCardFoilSweep(card, reduced ? 1 : t)
      })
    }
    arena.board.updateWorldMatrix(true, true)
    fxRoot.worldToLocal(a.card.getWorldPosition(from))
    fxRoot.worldToLocal(b.card.getWorldPosition(to))
    const dir = vec(end.x-start.x, end.y-start.y, 0).normalize()
    const dodge = e.type === 'dodge'
    const shieldRush = e.cue === 'melee' && e.actorClass === 'shielder'
    const worldPoint = point => fxRoot.worldToLocal(arena.board.localToWorld(vec(point.x, point.y, point.z)))
    const miss = dodge && worldPoint(dodgePoint(start, end, e))
    const contact = miss || to
    const targetHome = worldPoint(end)
    targetHome.scale = b.scale
    // Card depth enlarges near targets. Leave room above the rift in the camera plane.
    const skyTop = bounds.top * (camera.position.z - targetHome.z - .40) / camera.position.z - .06
    const front = e.quietDamage ? to : projectileOrigin(from, contact, a.scale, e.cue, targetHome, skyTop)
    const actionAngle = Math.atan2(contact.y-front.y, contact.x-front.x)
    let burstFocus = from
    if (!reduced) {
      for (const [entry, cast] of casters) {
        const pose = castPose(frame, cast)
        if (pose.lift > 0) castFocus(fx.inkAt(null, 1, 0, entry.card), pose,
          e.type === 'burst' ? 'burst' : entry.slot.f.rarity, cast, e.tint, entry.slot.f.classId)
      }
      if (!arenaMove.curseCharged && a.slot.f.classId === 'ex' && casters.has(a) && frame.castProgress >= .68) {
        arenaMove.curseCharged = true
        fx.shock(from, ELECTRIC_VIOLET, 1.65 * a.scale, 'diamond')
        fx.burst(from, ELECTRIC_VIOLET, 20, .95, 1.05)
        fx.burst(from, MAGENTA, 14, .82, .85)
      }
      if (burstMembers.length && clock.elapsed >= 0 && t < .70) {
        const points = burstMembers.map(({entry}) => fxRoot.worldToLocal(entry.card.getWorldPosition(vec())))
        burstFocus = points.reduce((sum, point) => sum.add(point), vec()).multiplyScalar(1/points.length)
        burstFocus.y += .28
        const glow = Math.sin(Math.PI * Math.min(1,t/.70))
        points.forEach((point,i) => {
          const scale = Math.max(.55, burstMembers[i].entry.card.scale.y)
          burstResonance(fx.inkAt(point, scale), (burstFocus.x-point.x)/scale,
            (burstFocus.y-point.y)/scale, t, glow, i)
        })
      }
      const charging = shieldRush ? 'shield' : e.type !== 'burst' && ['magic','phase','reflect'].includes(e.cue) && e.cue
      if (!e.quietDamage && charging && (t < impactAt || charging === 'phase' && after < .32)) {
        let alpha = 0
        if (charging === 'phase') {
          const preOpen = casters.has(a) && frame.castProgress >= .42
            ? Math.sin(Math.PI / 2 * Math.min(1, (frame.castProgress - .42) / .58)) * .72 : 0
          alpha = t < impactAt
            ? Math.max(preOpen, clamp((t - .02) / (launchAt - .02), 0, 1)) * (1 - flight * .32)
            : (1 - after / .32) * .68
        } else {
          alpha = (shieldRush ? clamp((t - launchAt) * 12, 0, 1)
            : .38 * frame.castProgress + .62 * frame.brace) * (1 - flight * .58)
        }
        const scale = e.cue === 'phase' ? Math.max(.62 * b.scale, Math.min(b.scale * 1.15, (skyTop - front.y) * 2.35)) : a.scale
        const roll = shieldRush ? -.18 * dir.x : e.cue === 'magic' ? actionAngle : 0
        if (alpha > .01) chargeInk(fx.inkAt(front, scale, roll), charging,
          Math.max(frame.castDrift, Math.min(1, t / launchAt)), alpha)
      }
      if (!e.quietDamage && e.type !== 'burst' && ['ranged','magic','phase','reflect'].includes(e.cue) && t <= impactAt) {
        fx.projectile(front, contact, e.cue, flight, e.heavy, e.cue === 'phase' ? b.scale : a.scale)
      }
      if (!e.quietDamage && !arenaMove.launched && t >= launchAt) {
        arenaMove.launched = true
        if (e.cue === 'ranged') fx.shock(front, ARROW_JADE, .75)
        if (e.cue === 'phase') {
          fx.afterimage(from, a.scale, a.angle, ELECTRIC_VIOLET, true)
          fx.shock(front, MAGENTA, 1.35 * b.scale, 'diamond')
          fx.burst(front, ELECTRIC_VIOLET, 16, .88, -.95)
        }
        if (e.cue === 'reflect') fx.shock(front, CHROME_YELLOW, 1.15, 'diamond')
      }
      if (dodge && !arenaMove.evaded && t >= .18) {
        arenaMove.evaded = true
        fx.afterimage(worldPoint(end), b.scale, b.angle, '#d4beff', true)
      }
    }
    if (clock.contact && (!e.quietDamage || e.ko && (e.dotType || e.echoSegment))) {
      const size = reduced ? .9 : e.ko ? 3.1 : e.heavy ? 2.55 : 1.8
      const origin = e.quiet && !e.quietDamage && !(e.type === 'assist' && e.ward) ? from : to
      const debuffHit = e.cue === 'status' && e.statusEffects?.some(effect => effect.kind === 'debuff')
      if (e.awakening) {
        fx.shock(from, e.tint, reduced ? 1.55 : 4.6)
        if (!reduced) {
          fx.shock(from, e.edgeTint, 3.2)
          fx.burst(from, e.tint, 40, 1.45, 1.25)
          if (e.shieldBroken) fx.shock(to, GLASS_ICE, 2.1, 'diamond')
        }
      } else if (e.quiet) {
        if (debuffHit) {
          fx.shock(to, ELECTRIC_VIOLET, 1.65 * b.scale, 'diamond')
          if (!reduced) {
            fx.burst(to, MAGENTA, 18, .92, 1.25)
            fx.burst(to, ELECTRIC_VIOLET, 18, 1.05, 1.45)
          }
        } else if (e.cue !== 'status' || !e.statusEffects?.length) fx.shock(origin, e.tint, size * .78)
        if (e.cue === 'heal') fx.burst(from, CHROME_YELLOW, reduced ? 5 : 20, .29, 1.65)
      } else if (dodge) {
        if (!reduced && e.cue === 'melee') {
          if (shieldRush) fx.shock(miss, FOIL_SILVER, .93, 'ground')
          else fx.slash(miss, Math.atan2(dir.y, dir.x) + .54, FOIL_SILVER, .72)
        }
        fx.sparks(miss, dir, FOIL_SILVER, reduced ? 3 : 9, .62)
      } else {
        if (!reduced && e.cue === 'melee' && !shieldRush) {
          fx.slash(to, Math.atan2(dir.y, dir.x) + .54, e.tint, e.heavy ? 1.34 : 1)
          if (e.heavy) fx.slash(to, Math.atan2(dir.y, dir.x) - .65, e.edgeTint, 1.12)
        }
        if (!reduced && e.type === 'burst') {
          fx.beam(burstFocus, to, ARCANE_GOLD, .69, .27)
          fx.burst(to, ARCANE_CYAN, 36, 1.6, .73)
        }
        fx.shock(to, e.tint, size * (e.cue === 'ranged' || e.cue === 'melee' && !shieldRush ? .74 : 1),
          shieldRush ? 'ground' : e.cue === 'phase' || e.cue === 'reflect' ? 'diamond' : 'ring')
        if (e.cue === 'phase') {
          fx.burst(to, ELECTRIC_VIOLET, reduced ? 5 : 22, 1.05, 1.25)
          fx.burst(to, MAGENTA, reduced ? 4 : 18, .95, 1.55)
        } else if (e.cue === 'dot' || shieldRush || e.cue === 'magic') {
          const burning = e.dotType === 'burn'
          fx.burst(to, e.tint, reduced ? 5 : shieldRush || e.dotType === 'mine' ? 42 : 27, shieldRush ? 1.35 : .86, burning ? 2.9 : .55)
        } else {
          const angle = Math.atan2(dir.y, dir.x) + (e.cue === 'melee' ? .48 : 0)
          const direction = { x: Math.cos(angle), y: Math.sin(angle), spread: e.cue === 'ranged' ? .30 : .75 }
          fx.sparks(to, direction, e.tint, reduced ? 5 : e.heavy ? 29 : 24, e.cue === 'ranged' || e.heavy ? 1.7 : 1.2)
          if (!reduced && e.heavy) fx.sparks(to, direction, e.edgeTint, 11, 1.82)
        }
      }
    }
    if (clock.impacted) {
      for (const effect of e.statusEffects || []) {
        const recipient = arena.entries.get(effect.target)
        if (recipient && effect.kind === 'buff') updateStatusInk(recipient.card, 'buff', after, reduced)
      }
      a.ward.visible = e.actorShield > 0
      b.ward.visible = e.shield > 0 || !reduced && e.shieldBroken && after < .11
      b.ward.material.opacity = e.shieldBroken && !e.shield ? .96 * Math.max(0, 1 - after / .11) :
        Math.max(wardOpacity(age, reduced), e.absorbed > 0 && !e.shieldBroken ? 1 - after * 3 : 0)
      b.cracks.visible = e.hp > 0 && e.hp / b.totalHp < .32
      for (const key of e.shieldBreaks?.keys() ?? []) {
        const entry = arena.entries.get(key)
        entry.ward.visible = !reduced && after < .11
        entry.ward.material.opacity = .96 * Math.max(0, 1 - after / .11)
        if (!reduced && after < 1) {
          const point = fxRoot.worldToLocal(entry.card.getWorldPosition(vec()))
          shieldBreakInk(fx.inkAt(point, .8 * entry.scale), after)
        }
      }
    }
    for (const entry of afflicted) {
      const cast = casters.get(entry)
      const pose = !reduced && cast && castPose(frame, cast)
      const exposure = e.ko && entry === b && clock.koReleased ? 0 : curseExposure(entry.slot.f, e, frame, pose, clock.impacted)
      if (exposure > 0 || entry.card.userData.statusInk?.curse) {
        updateStatusInk(entry.card, 'curse', after, reduced, exposure * (reduced ? .52 : 1), age)
        if (!reduced && exposure > 0) {
          curseWisps(fx.inkAt(null,1,0,entry.card), age, exposure)
        }
      }
    }
    const landed = clock.impacted && !e.quiet && !e.quietDamage && e.type !== 'dodge'
    const flash = landed ? (1 - after) ** 4 : 0
    b.card.userData.surface.flash.value = e.ko ? (reduced ? .08 : .45) * Math.max(0, 1 - after * 12) ** 2 * Number(landed)
      : flash * (reduced ? .10 : e.blocked ? .28 : .70)
    b.cracks.material.opacity = .4 + .59 * flash
    if (!reduced && landed && after < 1) {
      if (!e.ko || !clock.koReleased) impactInk(fx.inkAt(to, b.scale), e, after, actionAngle)
      if (e.absorbed > 0 && !e.shieldBroken && after < .27) shieldPulse(fx.inkAt(null,1,0,b.card), after)
      if (e.ko && recovery < .31) knockoutCracks(fx.inkAt(null, 1, 0, b.card), after, recovery)
      if (e.ko && clock.koReleased && !arenaMove.shattered) {
        arenaMove.shattered = true
        fx.shatter(to, b.slot.f)
        fx.shock(to, GLASS_ICE, 1.42)
      }
      if (e.ko && recovery > 0 && recovery < .70) {
        arenaMove.trail = (arenaMove.trail ?? .05) + dt
        if (arenaMove.trail >= .042) {
          arenaMove.trail %= .042
          fx.burst(to, GLASS_DUST, 4, .54, -.28)
        }
      }
    }
    const shakeOnImpact = !reduced && (landed || e.awakening && clock.impacted)
    const magnitude = shakeOnImpact ? recoil * (shieldRush || e.awakening ? .13 : e.heavy || e.ko ? .085 : .025) : 0
    kick.set(end.x-start.x, end.y-start.y, 0).normalize().multiplyScalar(magnitude)
    if (e.ko) {
      const pulse = frame.burst
      updateKnockoutFlash(arena, (start.x + end.x) / 2, (start.y + end.y) / 2, Math.max(start.z, end.z) + .4,
        pulse?.width || 0, pulse?.opacity || 0)
      if (pulse) { kick.x += pulse.kickX; kick.y += pulse.kickY }
    }
    zoom = shakeOnImpact && (e.heavy || e.ko || e.type === 'burst') ? .035 * (1-recovery) : 0
    if (t >= 1) {
      applySnapshot(e)
      arenaMove = null
    }
  }
  function advanceExchange(dt, reduced) {
    if (!pageMotion) return
    pageMotion.elapsed += dt
    if (reduced || pageMotion.elapsed >= (pageMotion.compact ? exchangeEnd : deskExchangeEnd)) {
      disposeModel(pageMotion.outgoing)
      pageMotion = null
      return
    }
    const { outgoing, elapsed } = pageMotion
    outgoing.visible = elapsed < (pageMotion.compact ? flightEnd : deskExitEnd)
    if (!outgoing.visible) return
    const height = frameHeight()
    for (const { model, position, roll, track } of pageMotion.departing) {
      if (!pageMotion.compact) {
        const pose = deskDeparture(elapsed, { ...position, roll }, model.userData.index)
        model.position.set(pose.x, pose.y, position.z)
        model.rotation.z = pose.roll
        updateDeskFinish(model, model.userData.deskShadow, 0)
        continue
      }
      const flight = flyOut(elapsed, track)
      model.position.set(position.x + flight.x * height, position.y + flight.y * height, position.z)
      model.rotation.z = roll + flight.roll
    }
  }
  function animateBook(dt, reduced) {
    hoverAge += dt
    // The tabletop stays still. Only the card being handled rises off the paper.
    camera.position.set(0, 0, 14)
    camera.lookAt(0, 0, 0)
    const motion = reduced ? null : pageMotion
    for (const model of book.cards) {
      const data = model.userData, slot = data.slot
      const pose = motion ? deskArrival(motion.elapsed, slot, data.index, book.cards.length) : slot
      model.visible = pose.visible ?? true
      const focus = data.index === hoverIndex && !motion ? 1 : 0
      data.focus = lerp(data.focus, focus, reduced ? 1 : 1 - Math.exp(-dt * 13))
      const f = reduced ? 0 : data.focus
      data.surface.flash.value = data.focus * .12
      const hoveredPose = deskHoverPose({ ...slot, ...pose }, f, hoverPitch, hoverYaw)
      model.position.set(hoveredPose.x, hoveredPose.y, hoveredPose.z)
      model.rotation.set(hoveredPose.pitch, hoveredPose.yaw, hoveredPose.roll)
      model.scale.setScalar(hoveredPose.scale)
      updateDeskFinish(model, data.deskShadow, f)
    }
  }
  function draw(width, height, dt, reduced, tear = null, turn = null) {
    if (mode === 'arena' && arenaMove) reduced = false
    time += dt
    age += dt
    lastReduced = reduced
    const tiltBlend = reduced ? 1 : 1 - Math.exp(-dt * 12)
    tiltX = lerp(tiltX, reduced ? 0 : tiltTargetX, tiltBlend)
    tiltY = lerp(tiltY, reduced ? 0 : tiltTargetY, tiltBlend)
    appearance = clamp(appearance + dt / 0.3, 0, 1)
    if (mode === 'pack' && pack) {
      pack.group.visible = tear?.exit !== 1
      const exit = packExitFrame(tear?.exit, reduced)
      pack.group.position.y -= exit.y * packHeight
      pack.group.scale.setScalar(exit.scale)
      for (const fade of pack.fades) {
        const alpha = fade.part === 'pile' ? exit.pileOpacity : exit.opacity * (fade.part === 'strip' ? 1 - exit.strip : 1)
        if (alpha < 1 && !fade.material.transparent) {
          fade.material.transparent = true
          fade.material.needsUpdate = true
        }
        fade.material.opacity = fade.opacity * alpha
      }
      const opacity = tear ? mouthLightOpacity(tear.exit) : 0
      pack.mist.visible = Boolean(tear?.strength && tear.progress && opacity)
      pack.bounce.intensity = 0
      pack.prismBounce.intensity = 0
      if (pack.mist.visible) {
        if (pack.radiance.paint(tear, time, reduced)) pack.mist.material.map.needsUpdate = true
        pack.mist.material.opacity = opacity
        const tier = packLightTier(tear.rank)
        pack.mist.scale.x = (tier.burst?.spread ?? fieldWidth) / fieldWidth
        const front = tear.direction * (tear.progress - 0.5)
        pack.bounce.position.set((front - tear.direction * Math.min(0.10, tear.progress / 2)) * packWidth,
          packMouthY + 0.05, 0.29)
        pack.bounce.color.set(tier.rim)
        pack.bounce.intensity = (0.42 + 1.7 * packFlashReflection(tear, reduced)) * tier.power
          * tear.strength * Math.min(1, tear.progress * 8) * opacity
        const reflection = prismReflection(tear, reduced)
        if (reflection) {
          const x = reflection.offset * packWidth, y = packMouthY - reflection.drop * packWidth
          pack.bounce.color.set(0x14dcff)
          pack.bounce.position.set(-x, y, 0.38)
          pack.prismBounce.position.set(x, y, 0.38)
          pack.bounce.intensity = pack.prismBounce.intensity = reflection.power * 3.2
        }
      }
      if (tear) {
        pack.deformSeal(tear)
        pack.strip.position.set(tear.direction * exit.strip * packWidth * 0.75, exit.strip * packWidth * 1.2, exit.strip * packWidth * 0.45)
        pack.strip.rotation.z = 0
        pack.lower.position.y = 0
        pack.lower.rotation.z = 0
        pack.background.position.y = 0
      } else {
        pack.deformSeal({ progress: 0, direction: 0, strength: 0 })
        pack.strip.position.set(0, 0, 0)
        pack.strip.rotation.z = 0
        pack.lower.position.set(0, 0, 0)
        pack.lower.rotation.z = 0
        pack.background.position.y = 0
      }
    }
    if (mode === 'inspect' && inspect) {
      const k = reduced ? 1 : 1 - Math.exp(-dt * 15)
      const foil = !viewCards[0]?.mystery && rarity(viewCards[0]) >= 3
      const breathe = foil && !reduced ? 1 : 0
      rotX = lerp(rotX, dragY + hoverPitch + tiltY + breathe * 0.021 * Math.sin(time * 0.54), k)
      rotY = lerp(rotY, dragX + hoverYaw + tiltX + breathe * 0.038 * Math.sin(time * 0.43), k)
      const settle = turn?.flip ?? 1
      const yaw = rotY * settle + (turn?.yaw ?? 0)
      inspect.rotation.set(rotX * settle, yaw, foil || rarity(viewCards[0]) < 2 || Math.cos(yaw) < 0 ? 0 : 0.015 * settle)
      if (!inspectEntry) inspect.scale.setScalar(1)
      const p = inspectEntry && !reduced ? ease(clamp(age / 0.32, 0, 1)) : 1
      const plainStock = rarity(viewCards[0]) === 0 || (rarity(viewCards[0]) === 1 && !viewCards[0]?.isFoil)
      const bob = reduced || plainStock || viewCards[0]?.rarity === 'SSR' || Math.cos(yaw) < 0 ? 0 : Math.sin(time * 0.8) * 0.013
      if (inspectEntry) {
        inspect.position.copy(inspectEntry.source).multiplyScalar(1 - p)
        inspect.position.y += bob
        inspect.scale.setScalar(lerp(inspectEntry.scale, 1, p))
        if (p === 1) inspectEntry = null
      } else inspect.position.set(0, bob * settle, 0)
      inspect.userData.inspectionLight = turn?.light ?? 0
      if (turn) {
        const approach = 1 - turn.travel
        inspect.position.x = turn.direction * 1.35 * approach
        inspect.position.z = -.72 * approach
        inspect.rotation.z += turn.direction * .065 * approach
      }
      const card = viewCards[0]
      const seal = inspectRuneProgress(card,reduced)
      updateRuneBands(inspect,seal,reduced ? 0 : time)
      if (seal < 1) {
        if (!fountain) {
          fountain = createFountain(prints.anisotropy)
          scene.add(fountain)
        }
        updateFountain(fountain,fountainTime(card,reduced),seal)
      } else if (fountain) {
        disposeModel(fountain)
        fountain = null
      }
      if (departingInspect) {
        const { model, position, yaw: startYaw, light } = departingInspect
        if (turn && turn.travel < 1) {
          const exit = turn.direction * turn.travel
          const edge = frameHeight() * w / frameH * .55 + 1.1
          model.position.copy(position)
          model.position.x -= exit * edge
          model.position.z -= turn.travel * .35
          model.rotation.y = startYaw + exit * .40
          model.userData.inspectionLight = light * (1 - turn.travel)
        } else {
          disposeModel(model)
          departingInspect = null
        }
      }
      canvas.classList.toggle('inspection-strike', !!flipImpact.draw(turn, dt, reduced, departingInspect?.model, inspect))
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
        model.visible = (drop?.visible ?? true) && carouselVisible(slot)
        if (model.visible) mountCarouselFront(model)
        model.rotation.set(tiltY + (drop?.pitch || 0), slot.yaw + tiltX + (drop?.yaw || 0), slot.roll + (drop?.roll || 0))
        if (model.userData.surface) model.userData.surface.flash.value = (drop?.flash || 0) * (index === 0 ? .48 : .20)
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
        const destination = turned.has(i) ? 0 : Math.PI
        card.userData.flipAngle = lerp(card.userData.flipAngle, destination, reduced ? 1 : 1 - Math.exp(-dt * 13))
        card.rotation.y = card.userData.flipAngle
        card.rotation.x = 0
        if (!revealCompact) card.scale.setScalar(1)
      })
    }
    if (mode === 'arena') {
      if (arena.relay && arena.relayProgress !== arena.relay.progress) positionArenaSeats()
      arena.floatPreview?.(age, reduced)
      for (const { card, ward } of arena.entries.values()) {
        if (ward.visible) ward.material.opacity = wardOpacity(age, reduced)
        const arrival = card.userData.foilArrival
        if (arrival == null) continue
        const p = reduced ? 1 : clamp((age - arrival) / .46, 0, 1)
        card.userData.surface.uKiraArrival.value = p
        if (p === 1) delete card.userData.foilArrival
      }
      animateArena(dt, reduced)
      arena.updateGroundTransition(age, reduced)
      arena.updateGroundShadows?.()
    }
    zoom *= Math.exp(-dt * 5)
    shake *= Math.exp(-dt * 9)
    let push = 0, focusX = 0, focusY = 0, revealShake = 0
    for (const [index,effect] of revealEffects) {
      const card = mode === 'inspect' ? inspect : fan[index]
      const beat = card.userData.reveal
      const {phase,t,compact,pillar} = beat
      const amplitude = mode === 'inspect' ? 1 : compact || fan.length > 1 ? .58 : .80
      effect.root.position.copy(card.position)
      const zoomIn = beat.multiCard ? 0 : beat.push*amplitude
      if (zoomIn > push) {
        push = zoomIn
        focusX = card.position.x; focusY = card.position.y
      }
      if (!beat.multiCard) revealShake = Math.max(revealShake,beat.shake*amplitude)
      card.position.y += beat.lift*card.scale.y
      card.position.z += beat.depth*amplitude
      card.rotation.y += beat.rock
      card.rotation.x -= .08*beat.charge + .12*beat.rock
      if (phase === 'foil' || phase === 'new') effect.root.position.copy(card.position)
      effect.root.scale.copy(card.scale)
      const sky = frameHeight() * h / frameH * .56
      const height = Math.max(3.8, 1.32 + (sky-effect.root.position.y)/card.scale.y)
      effect.draw(t,pillar,beat.multiCard ? 3.22 : height,compact || beat.multiCard)
    }
    if (mode === 'inspect' || mode === 'reveal') {
      camera.position.x = focusX*push/(1+push)
      camera.position.y = push ? focusY*push/(1+push) : focusY
    }
    camera.zoom = 1 + zoom + push
    camera.updateProjectionMatrix()
    center.position.x = mode === 'arena' ? kick.x : Math.sin(time * 74) * (shake+revealShake)
    center.position.y = mode === 'arena' ? kick.y : Math.cos(time * 69) * (shake+revealShake) * 0.52
    content.scale.setScalar(reduced ? 1 : 0.979 + 0.021 * ease(appearance))
    cardBacks.time.value = reduced ? 0 : time
    updateHolo(content, cardBacks.time.value, camera)
    const slowImpact = !reduced && arenaMove?.e.ko && arenaMove.clock.impacted
    const particleRate = slowImpact ? .35 + .65 * Math.min(1, arenaMove.clock.frame.recovery * 2) : 1
    fx.update(dt * particleRate, pixel)
    flipImpact.captureRefraction(renderer, scene, camera)
    renderer.shadowMap.enabled = !lightweight && detailed
    if (composer && detailed && mode !== 'shop') composer.render()
    else renderer.render(scene, camera)
  }
  function needsContinuousDraw(reduced) {
    // Only the shelf is provably static. Other modes retain foil clocks, flip
    // interpolation and battle afterglows, even between input events.
    if (appearance < 1) return true
    if (mode === 'shop') return Boolean(shelf?.isAnimating?.())
    return Boolean(mode)
  }
  function pick(x, y) {
    if (renderViewport) {
      const { left, top, width, height } = renderViewport
      pointer.set(((x + left) / width) * 2 - 1, 1 - ((y + top) / height) * 2)
    } else pointer.set((x / w) * 2 - 1, 1 - (y / h) * 2)
    caster.setFromCamera(pointer, camera)
    const hit = caster.intersectObjects(
      picks.filter((o) => o.visible),
      true,
    )[0]
    let obj = hit?.object
    while (obj && obj.userData.index == null) obj = obj.parent
    return obj?.userData.index ?? -1
  }
  function hoverInspect(x, y) {
    const card = viewCards[0]
    if (x === undefined || !card || card.mystery || (!card.isFoil && rarity(card) === 2 && Math.cos(rotY) >= 0)) {
      hoverYaw = hoverPitch = 0
      return
    }
    // The hover area extends farther above and to the right of the resting card (1.55 × 2.17 scene units).
    const unit = frameH / frameHeight()
    const dx = (x - w / 2) / unit
    const dy = (y - h / 2) / unit
    const yaw = dx / (dx < 0 ? 1.60 : 1.80)
    const pitch = dy / (dy < 0 ? 1.87 : 1.55)
    const inside = Math.abs(yaw) <= 1 && Math.abs(pitch) <= 1
    hoverYaw = inside ? yaw * 0.28 : 0
    hoverPitch = inside ? pitch * 0.20 : 0
  }
  function hover(x, y) {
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
    programs.cancel()
    disposeModel(fountain)
    deskPreparation.clear()
    arenaPreviews.clear()
    flipImpact.dispose()
    clearRevealEffects()
    discardExhibit()
    disposeModel(cachedShelf?.root)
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
      // Reused models can still be finishing artwork from a previous scene.
      for (const model of picks) prints.track(model.userData.printReady)
      tuneTextures(content, prints.anisotropy)
      const target = composer && detailed && mode !== 'shop' ? composer.readBuffer : null
      programs.compile(content, target, !lightweight && detailed, pack?.fades)
    }
  }
  return {
    get compiling() { return programs.pending },
    showPack: prepare(showPack),
    showShop: prepare(showShop),
    positionShelf(center) {
      camera.position.y = center
      camera.updateMatrixWorld()
    },
    packSeal, posePack,
    clear() {
      reset('')
      renderer.clear()
    },
    showBinder: prepare(showBinder),
    prepareBinder: (cards, key, immediate) => deskPreparation.prepare(cards, key, immediate),
    binderPrepared: key => deskPreparation.ready(key),
    cancelBinderPreparation: () => deskPreparation.clear(),
    cardFoot(key) {
      const entry = arena.entries.get(key)
      if (!entry?.card.visible) return null
      const distance = camera.position.z
      const unit = frameH / frameHeight() * distance / (distance - entry.home.z)
      return arenaSlotFoot(entry.home, entry.angle, entry.scale, unit, w, frameH)
    },
    healthAnchor(key) {
      if (arena.relay?.coversHealth(key)) return null
      const entry = arena.entries.get(key)
      const card = entry.card
      const viewport = renderViewport
      const matrix = card.matrixWorld
      const silhouette = card.visible ? arenaCardSilhouette(arenaCardCorners.map(([x, y]) => {
        const face = matrix.elements[10] < 0 ? -.05 : .05
        const point = from.set(x * .775, y * 1.085, face).applyMatrix4(matrix).project(camera)
        return [(1 + point.x) * (viewport?.width ?? w) / 2 - (viewport?.left ?? 0),
          (1 - point.y) * (viewport?.height ?? frameH) / 2 - (viewport?.top ?? 0)]
      }), matrix.elements[14]) : null
      const burstLineup = arenaMove?.e.compactPresentation && arenaMove.burstMembers.some(member => member.entry === entry)
      if (burstLineup || !card.visible || (arenaMove?.e.ko && arenaMove.b === entry && arenaMove.clock.frame.recovery > 0)) {
        const unit = frameH / frameHeight() * 14 / (14 - entry.home.z)
        return { ...arenaSlotFoot(entry.home, entry.angle, entry.scale, unit, w, frameH), width: 1.55 * unit * entry.scale,
          depth: entry.home.z, silhouette: burstLineup ? null : silhouette }
      }
      const { left, right, bottom, depth } = silhouette
      return { x: (left + right) / 2, y: bottom, width: right - left, depth, silhouette }
    },
    plinthPosition() {
      const point = book.root.localToWorld(from.set(deskShuffle.x, deskShuffle.y, deskShuffle.z)).project(camera)
      return [(1 + point.x) * w / 2, (1 - point.y) * h / 2]
    },
    showCarousel: prepare(showCarousel),
    selectCarousel: index => carousel.select(index),
    dragCarousel: offset => carousel.drag(offset),
    setTilt(x, y) { tiltTargetX = x; tiltTargetY = y },
    captureInspectionOrigin,
    showInspect: prepare(showInspect),
    revealPack: prepare(revealPack),
    turnSlot, revealFrame, location,
    setFoilSweep,
    showArena: prepare(showArena),
    prepareArenaPreview(fighters, options, required = false) {
      if (arenaPreviews.key(fighters, options) === arenaPreviewKey) {
        if (required) arenaPreviews.cancelRequest()
        return Promise.resolve(true)
      }
      return arenaPreviews.prepare(fighters, options, required)
    },
    attack, applySnapshot, showMatchup,
    resize,
    draw,
    pick,
    hover,
    hoverInspect,
    needsContinuousDraw,
    drag,
    dispose,
    flip() {
      dragX = Math.round(dragX / Math.PI) * Math.PI + Math.PI
      dragY = -0.04
      return Math.cos(dragX) < 0
    },
  }
}
export async function createStage(container, { onRendererError, onCard, onTear, canTear, onTearStart, onTearMotion, onFlip, onCase, onHoverCard, onPlinthPosition, onArenaFrame, onSwipe, onRevealSwipe, onRevealSlot, onRevealSweep,
  onSealOpen, onPackExit, onDeal,
  touchStage = matchMedia('(pointer: coarse), (max-width: 700px)'),
  embeddedInspection = false,
  shopScroller,
  resourceBudget,
} = {}) {
  const prints = createStagePrints({ imageBudget: (touchStage.matches ? 96 : 160) * 1024 * 1024, resourceBudget }),
    listeners = new AbortController()
  const inspectionFrames = new InspectionFrameBudget()
  const narrowShop = matchMedia('(max-width: 700px), (max-height: 520px) and (pointer: coarse)')
  const landscapeShop = matchMedia('(orientation: landscape)')
  let shopLayout
  let shelfRowStep = 0, lastShelfWheel = -Infinity, shelfWheelMotion = null
  let canvas,
    driver,
    packTear = null,
    packGlowRank = 0,
    inspectingPack = false,
    packInspection = 0,
    packFacing = 0,
    packIdlePaused = Boolean(container.closest('[inert]')),
    packTime = 0,
    mode = '',
    state = [],
    page = 0,
    carouselIndex = 0,
    inspectCompact = false,
    inspectTurn = null,
    revealCompact = false,
    dealPending = false,
    singleRevealAge = 0,
    series = 1,
    rearSeries = [],
    largePack = false,
    arenaOptions = {},
    disposed = false,
    visible = true,
    focus = !document.hidden,
    raf = 0,
    nextMobileFrame = 0,
    last = 0
  let width = 1,
    height = 1,
    lightOutset = 0,
    renderViewport = null,
    renderSize = null,
    needsDraw = true,
    catalogOpen = false,
    catalogClosing = false,
    exhibit = null,
    down = null,
    webgl = false,
    recovering = null,
    renderLimit = Infinity,
    detailLimit = 2048,
    lastEvents = [],
    battleClock = null,
    relayComplete = null,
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
      driver = glassStage(canvas, prints, gl, lightweight, touchStage, resourceBudget)
      renderLimit = Math.min(maxTexture, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
      detailLimit = Math.min(lightweight ? 2048 : 3072, Math.floor(maxTexture / 1.4))
      webgl = true
    }
  } catch (error) {
    console.warn('[闪卡对决] 三维舞台使用印刷模式', error.message)
  }
  if (!driver) {
    const { paperStage } = await import('./paperStage.js')
    element()
    driver = paperStage(canvas, prints, touchStage)
  }
  const liveSlots = new Set(), liveFrames = new Map()
  const exhibitPrintFields = ['id', 'name', 'characterName', 'formPrefix', 'rarity', 'seriesId',
    'number', 'classId', 'skillName', 'skillEffect', 'atk', 'hp', 'breaks', 'isFoil',
    'artLayout', 'artStatus', 'artProgress', 'artUrl', 'cutoutUrl', 'sceneSubjectUrl', 'fallbackPortrait', 'previewUrl', 'mystery', 'revealInk']
  function exhibitKey() {
    const slots = state.map(card => {
      const values = exhibitPrintFields.map(field => card[field])
      return exhibit?.slots.find(previous => values.every((value, i) => value === previous[i])) ?? values
    })
    if (exhibit?.width !== prints.tableWidth || slots.length !== exhibit.slots.length ||
        slots.some((slot, index) => slot !== exhibit.slots[index])) {
      exhibit = { width: prints.tableWidth, slots }
    }
    return exhibit
  }
  function preparedBinderKey(cards) {
    return JSON.stringify({ width: prints.tableWidth,
      slots: cards.map(card => exhibitPrintFields.map(field => card[field])) })
  }
  function record(method, direction = 0, frontSheet) {
    prints.beginScene()
    const args =
      method === 'showShop' ? [series, state, shopLayout] : method === 'showPack'
        ? [series, rearSeries, largePack]
        : method === 'showArena'
          ? [state, arenaOptions]
          : method === 'showInspect'
            ? [state[0], sweeps[0], inspectCompact, Boolean(direction && inspectTurn), frontSheet]
            : method === 'showCarousel'
              ? [state, carouselIndex, direction, exhibitKey()]
            : method === 'showBinder'
                ? [state, page, exhibitKey()]
              : method === 'revealPack'
                ? [state, [...liveSlots], sweeps, revealCompact, carouselIndex]
                : [state]
    driver[method](...args)
    needsDraw = true
    scheduleFrame()
    // An idle shelf must repaint when an asynchronously decoded cover arrives.
    if (method === 'showShop') {
      const repaint = () => {
        if (disposed || mode !== 'showShop') return
        needsDraw = true
        scheduleFrame()
      }
      void prints.ready().then(repaint, repaint)
    }
  }
  function restore() {
    if (!mode) return
    record(mode)
    if (mode === 'showPack') posePack(0)
    for (const [index,frame] of liveFrames) driver.revealFrame(index,frame)
    if (mode === 'showArena') {
      for (const e of lastEvents) driver.applySnapshot(e)
      if (battleClock) driver.attack(battleClock.e, battleClock)
      else if (lastEvents.length) driver.showMatchup(lastEvents.at(-1).matchupPair)
    }
  }
  function finishInspectionTurn(completed = false) {
    inspectTurn?.release()
    inspectTurn?.strike(completed)
    inspectTurn = null
  }
  function finishTear() {
    if (!packTear?.released) return
    packTear.done = true
    packTear.resolve?.()
    packTear.resolve = null
  }
  function clearTear() {
    finishTear()
    packTear = null
  }
  function suspendTear() {
    if (packTear?.released) finishTear()
    else if (mode === 'showPack') {
      cancelGesture()
      clearTear()
    }
  }
  function needsFullInspectionViewport() {
    // The strike stays visible during the afterglow, even after the card settles.
    return touchStage.matches || inspectTurn !== null || canvas.classList.contains('inspection-strike')
  }
  function syncShopScroll(revealSelection = false) {
    if (!shopLayout || !width || !height) return
    if (!shopScroller) {
      driver.positionShelf(0)
      return
    }
    const { unit, top, overflow } = scrollShelfFrame(shopLayout, width, height)
    const step = shopLayout.mobile ? 0 : shopLayout.pitch * unit
    const previousStep = shelfRowStep
    const previousScroll = shopScroller.scrollTop
    shelfRowStep = step
    const spacer = overflow + 'px'
    if (shopScroller.style.getPropertyValue('--shop-shelf-overflow') !== spacer)
      shopScroller.style.setProperty('--shop-shelf-overflow', spacer)
    if (step && previousStep && step !== previousStep && !shelfWheelMotion)
      shopScroller.scrollTop = previousScroll / previousStep * step
    if (revealSelection && overflow) {
      shelfWheelMotion = null
      const index = state.findIndex(item => item.id === series)
      if (index >= 0) {
        const row = Math.floor(index / shopLayout.columns)
        const rowCenter = ((shopLayout.rows - 1) / 2 - row) * shopLayout.pitch
        const midpoint = height / 2 + (top - rowCenter) * unit
        const half = unit * shopLayout.pitch / 2
        const scroll = shopScroller.scrollTop
        if (midpoint - half < scroll) shopScroller.scrollTop = midpoint - half
        else if (midpoint + half > scroll + height) shopScroller.scrollTop = midpoint + half - height
      }
    }
    driver.positionShelf(top - shopScroller.scrollTop / unit)
    needsDraw = true
    scheduleFrame()
  }
  function scrollShelfWithWheel(event) {
    if (!shelfRowStep || !shopLayout || shopLayout.mobile || shopLayout.rows < 2 || event.ctrlKey ||
        event.metaKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
    event.preventDefault()
    const now = performance.now()
    const newGesture = now - lastShelfWheel >= 150
    lastShelfWheel = now
    if (!newGesture || shelfWheelMotion) return
    const from = shopScroller.scrollTop / shelfRowStep, direction = Math.sign(event.deltaY)
    const nearest = Math.round(from)
    const next = Math.abs(from - nearest) * shelfRowStep < 1 ? nearest + direction
      : direction > 0 ? Math.ceil(from) : Math.floor(from)
    const to = clamp(next, 0, shopLayout.rows - 1)
    if (Math.abs(to - from) * shelfRowStep < 1) return
    if (true) {
      shopScroller.scrollTop = to * shelfRowStep
      syncShopScroll()
    } else {
      shelfWheelMotion = { from, to, started: now }
      scheduleFrame()
    }
  }
  function advanceShelfWheel(stamp) {
    if (!shelfWheelMotion) return
    const { from, to, started } = shelfWheelMotion
    const progress = clamp((stamp - started) / 800, 0, 1)
    // cubic-bezier(1/3, 1, 2/3, 1): the x axis is linear in time.
    const amount = 1 - (1 - progress) ** 3
    shopScroller.scrollTop = lerp(from, to, amount) * shelfRowStep
    if (progress === 1) shelfWheelMotion = null
    syncShopScroll()
  }
  // Keep the print textures stable. Only scale the display target after two
  // sustained slow windows, never for a single load, swipe or shader stall.
  let resolutionStep = 0, slowWindows = 0, sampleStart = 0, samples = 0, slow = 0
  function desktopFight() {
    return mode === 'showArena' && !arenaOptions.preview && !touchStage.matches
  }
  function resetPressure() {
    sampleStart = samples = slow = slowWindows = 0
  }
  function trackFrameTime(stamp) {
    if (!webgl || mode === 'showInspect' || mode === 'showShop' || resolutionStep >= 2) return
    const elapsed = stamp - last
    if (!last || elapsed >= 150 || catalogOpen || catalogClosing || down || packTear ||
        prints.loading || document.hidden) return resetPressure()
    if (!sampleStart) sampleStart = stamp
    samples++
    // Ignore isolated shader and impact spikes. Only sustained sub-30 fps
    // pressure should sacrifice the extra samples on a desktop battlefield.
    const battle = desktopFight()
    if (elapsed > (battle ? 1000 / 30 : 25)) slow++
    if (stamp - sampleStart < 1500 || samples < 24) return
    slowWindows = slow > samples * (battle ? .55 : .4) ? slowWindows + 1 : 0
    sampleStart = samples = slow = 0
    if (slowWindows >= (battle ? 3 : 2)) {
      resolutionStep++
      resetPressure()
      resize(false)
    }
  }
  function resize(restoreLargerPrint = true) {
    const mobileShop = Boolean(shopScroller && narrowShop.matches && mode === 'showShop')
    const shortShop = mobileShop && landscapeShop.matches
    const shelfLayoutChanged = Boolean(shopLayout?.mobile) !== mobileShop || Boolean(shopLayout?.short) !== shortShop
    shopLayout = mode === 'showShop' ? shelfLayout(state.length, mobileShop, shortShop) : null
    if (!shopLayout || mobileShop) {
      shelfRowStep = 0
      lastShelfWheel = -Infinity
      shelfWheelMotion = null
    }
    shopScroller?.classList.toggle('shop-shelf-scroll', mode === 'showShop')
    canvas.style.touchAction = mobileShop ? 'pan-y' : 'none'
    const rect = container.getBoundingClientRect()
    width = rect.width
    height = rect.height
    if (width <= 0 || height <= 0) {
      suspendTear()
      return
    }
    const useLightOutset = webgl && (mode === 'showPack' || mode === 'revealPack' && !revealCompact)
    const inspection = mode === 'showInspect' && (embeddedInspection || container.closest('#game')?.dataset.view === 'inspect')
    const fullInspection = webgl && inspection && !embeddedInspection && needsFullInspectionViewport()
    const fullBattle = mode === 'showArena' && !arenaOptions.preview
    if (fullBattle && !arenaOptions.compact) {
      const unit = Math.min(width / arenaFrame.width, height / arenaFrame.height)
      const podium = arenaOptions.mode === 'royale' && state.length === 5
      const y = podium ? 1.83 : state.length > 6 ? royalePlaqueY : .15
      const scale = podium ? .80 : state.length > 6 ? .67 : 1
      container.style.setProperty('--matchup-unit', Math.round(unit * scale) + 'px')
      container.style.setProperty('--matchup-y', Math.round(height / 2 - y * unit) + 'px')
    }
    if (fullInspection || fullBattle) {
      const game = (container.closest('#game') || document.documentElement).getBoundingClientRect()
      renderViewport = { left: rect.left - game.left, top: rect.top - game.top, width: game.width, height: game.height }
    } else renderViewport = null
    canvas.classList.toggle('battle-viewport', fullBattle)
    canvas.classList.toggle('inspection-viewport', fullInspection)
    for (const prop of ['left', 'top', 'width', 'height']) {
      if (renderViewport) {
        const value = renderViewport[prop] * (prop === 'left' || prop === 'top' ? -1 : 1)
        canvas.style.setProperty(prop, value + 'px')
      } else canvas.style.removeProperty(prop)
    }
    lightOutset = useLightOutset ? Math.round(clamp(height * 0.14, 56, 104)) : 0
    canvas.style.setProperty('--stage-light-outset', `${lightOutset}px`)
    const renderWidth = renderViewport?.width ?? width
    const renderHeight = renderViewport?.height ?? height + 2 * lightOutset
    // Supersample the projected edges and keep extra print samples for card tilts.
    const fullDetail = !touchStage.matches || inspection
    const largeTableCards = mode === 'showCarousel' || mode === 'revealPack' && revealCompact
    const exhibitDetail = largeTableCards || (mode === 'showArena' && arenaOptions.preview)
    const printDensity = Math.min(
      Math.max(1.6, (devicePixelRatio || 1) * 1.2),
      fullDetail ? (touchStage.matches ? 2.25 : 3.5) : exhibitDetail || fullBattle ? 2.25 : 1.5,
      Math.max(1, Math.sqrt(5000000 / (renderWidth * renderHeight))),
      renderLimit / Math.max(renderWidth, renderHeight),
    )
    // Desktop fights and inspection share the 5 MP print budget. Keep the
    // smaller budget for the lobby, collection and other non-battle scenes.
    const desktopCap = Math.min(Math.max(1.35, (devicePixelRatio || 1) * 1.2),
      Math.max(1, Math.sqrt(2400000 / (renderWidth * renderHeight))))
    const base = touchStage.matches || fullBattle ? printDensity : Math.min(printDensity, desktopCap)
    const density = !webgl || inspection ? printDensity
      : Math.min(base, Math.max(1, base * (1 - resolutionStep * .12)))
    const compactPixels = Math.min(width * 0.9, height * 0.66) * printDensity
    const detailPixels = inspectCompact ? compactPixels : Math.min(width * 0.8, height * 0.65) * printDensity
    const tablePixels = largeTableCards ? compactPixels : Math.min(width * 0.34, height * 0.42) * printDensity
    const detailWidth = fullDetail ? clamp(Math.ceil(detailPixels * 1.8 / 256) * 256, 1024, detailLimit) : 512
    const tableWidth = fullDetail
      ? clamp(Math.ceil(tablePixels * 1.5 / 128) * 128, 768, Math.min(1024, detailLimit))
      : exhibitDetail ? largeTableCards ? 1280 : 1024 : fullBattle ? 1024 : 384
    const largerPrint = mode === 'showInspect' ? detailWidth > prints.detailWidth : tableWidth > prints.tableWidth
    prints.detailWidth = detailWidth
    prints.tableWidth = tableWidth
    const size = [width, height, density, lightOutset, renderViewport?.left, renderViewport?.top,
      renderViewport?.width, renderViewport?.height, fullDetail]
    if (!renderSize || size.some((value, index) => value !== renderSize[index])) {
      inspectionFrames.reset()
      renderSize = size
      driver.resize(width, height, density, lightOutset, renderViewport, fullDetail)
      needsDraw = true
      scheduleFrame()
    }
    if (restoreLargerPrint) {
      if ((largerPrint || shelfLayoutChanged) && mode && mode !== 'showPack') restore()
      syncShopScroll(shelfLayoutChanged)
    }
  }
  function posePack(dt) {
    // Draw the first pose under the loading cover without spending its motion there.
    if (!packIdlePaused) packTime += dt
    const facing = Number(Boolean(packTear && packTear.returningAt === undefined))
    const step = (value, target) => clamp(value + (target ? 1 : -1) * dt / 0.3, 0, 1)
    packFacing = step(packFacing, facing)
    if (!packTear) packInspection = step(packInspection, Number(inspectingPack))
    const free = 1 - ease(packFacing), inspection = ease(packInspection)
    driver.posePack({
      ...packIdlePose(packTime, free * (1 - inspection)),
      inspection, free,
    })
  }
  function catalogStill() {
    return catalogOpen && !needsDraw && !packTear && mode !== 'revealPack' &&
      (mode !== 'showArena' || arenaOptions.preview)
  }
  function scheduleFrame() {
    if (disposed || raf || !focus || recovering) return
    if (!visible || width < 1 || height < 1 || !mode) return
    if (catalogStill() || needsDraw === false && driver.needsContinuousDraw?.(false) === false) return
    raf = requestAnimationFrame(loop)
  }
  function loop(stamp) {
    raf = 0
    if (disposed) return
    scheduleFrame()
    if (!focus || !visible || width < 1 || height < 1 || !mode || catalogStill() || driver.compiling) {
      last = 0
      return
    }
    // Keep motion at 60 fps on 90/120 Hz phones, including detailed inspection.
    if (touchStage.matches) {
      if (last && stamp + 1 < nextMobileFrame) return
      // Carry the deadline across frames: a 90 Hz display must not fall to
      // 45 fps just because each individual refresh is shorter than 16.7 ms.
      nextMobileFrame = last ? Math.max(nextMobileFrame + 1000 / 60, stamp) : stamp + 1000 / 60
    }
    trackFrameTime(stamp)
    const dt = last ? Math.min(0.2, (stamp - last) / 1000) : 0.016
    if (mode === 'showInspect') inspectionFrames.sample(stamp, Boolean(inspectTurn || down || catalogOpen || catalogClosing))
    last = stamp
    advanceShelfWheel(stamp)
    const tear = packTear
    const frameDt = tear?.released && !tear.done ? Math.min(dt, 0.055) : dt
    if (mode === 'showPack') {
      posePack(dt)
      // Keep the tear front at the pointer while the seal's projection changes.
      if (down && tear?.pose.direction)
        tear.pose = heldTear(tear.pose, tear.origin, down.lastX, down.lastY, driver.packSeal(width, height))
    }
    let tearFrame = tear?.pose ?? null
    if (tear?.released) {
      const unzip = !tear.unzipMs ? 1 : clamp((stamp - tear.releasedAt) / tear.unzipMs, 0, 1)
      const burst = packLightTier(tear.rank ?? packGlowRank).burst
      // Ignite once when the released seal finishes opening, even if the draw is still in flight.
      // Hold the wrapper in place through the peak; a late response never restarts the pulse.
      if (unzip === 1) {
        if (tear.burstAge === undefined && !tear.done) onSealOpen?.()
        tear.burstAge = (tear.burstAge ?? 0) + frameDt
      }
      const canExit = unzip === 1 && tear.confirmedAt !== undefined && (!burst || tear.burstAge >= burst.hold)
      if (canExit) {
        if (tear.exitAge === undefined && !tear.done) onPackExit?.()
        tear.exitAge = (tear.exitAge ?? 0) + frameDt
      }
      const exit = tear.done ? 1 : clamp((tear.exitAge ?? 0) / (packExitSeconds), 0, 1)
      tearFrame = { ...tear.pose, progress: lerp(tear.pose.progress, 1, ease(unzip)),
        strength: lerp(tear.pose.strength, 1, ease(unzip)), burstAge: tear.burstAge, exit }
    } else if (tear?.returningAt !== undefined) {
      const t = clamp((stamp - tear.returningAt) / 300, 0, 1)
      const spring = (1 - t) ** 3
      tearFrame = { ...tear.pose, progress: tear.pose.progress * spring, strength: tear.pose.strength * spring }
    } else if (tear?.sounding && stamp - tear.lastMotion > 70) {
      onTearMotion?.(0, tear.pose.progress)
      tear.sounding = false
    }
    const clock = battleClock
    if (relayComplete) {
      const formation = arenaOptions.relayFormation
      formation.progress = Math.min(1, formation.progress + frameDt / relayComplete.seconds)
    }
    if (clock) {
      const contactTime = clock.contactTime
      const elapsed = Math.min(clock.duration, clock.elapsed + frameDt * 1000)
      clock.contact = !clock.impacted && elapsed >= contactTime
      // Always present the contact pose once, even when a slow frame spans the entire strike.
      clock.elapsed = clock.contact ? contactTime : elapsed
      clock.frame = battleFrame(clock.elapsed, clock.duration, clock.stop, clock.timing, contactTime, clock.speed)
      if (clock.e.awakening && clock.elapsed >= clock.timing.leapTime && arenaOptions.relayFormation) {
        const formation = arenaOptions.relayFormation
        if (!clock.entered) {
          clock.entered = true
          if (clock.e.entryFrom) formation.retire(clock.e.entryFrom)
        }
        formation.progress = clock.frame.awakeningMotion
      }
      if (clock.e.ko && true) clock.frame.burst = knockoutBurst(clock.frame.recovery)
      // The visual clock includes the cut-in, portrait hold, awakening and hit stop.
      // Let the sound editor trim anticipation without predicting the contact frame.
      if (!clock.impacted && !clock.contact) clock.onWindup?.(contactTime - clock.elapsed)
      if (!clock.launched && clock.elapsed >= clock.launchTime) {
        clock.launched = true
        clock.onLaunch?.(contactTime - clock.elapsed)
      }
      if (clock.contact) {
        clock.impacted = true
        clock.onImpact()
      }
      if (clock.e.ko && !clock.koReleased && clock.frame.recovery > 0) {
        clock.koReleased = true
        clock.onKnockoutRelease?.()
      }
    }
    if (mode === 'showInspect' && renderViewport && !needsFullInspectionViewport()) resize(false)
    let turn = null
    if (inspectTurn) {
      turn = inspectionTurnFrame(inspectTurn, dt, false)
    }
    if (tearFrame) tearFrame = { ...tearFrame, rank: tear.rank ?? packGlowRank }
    driver.draw(width, height, frameDt, false, tearFrame, turn)
    if (dealPending && mode === 'revealPack') {
      dealPending = false
      onDeal?.(state.length, revealCompact)
    }
    if (turn?.travel === 1) inspectTurn.release()
    if (turn && impactStarted(turn.edgeAge)) inspectTurn.strike(true)
    if (turn?.flip === 1) finishInspectionTurn(true)
    needsDraw = false
    if (mode === 'showArena' && !arenaOptions.preview) onArenaFrame?.(driver.cardFoot, driver.healthAnchor, width, height)
    if (relayComplete && arenaOptions.relayFormation.progress === 1) {
      const { complete } = relayComplete
      relayComplete = null
      complete()
    }
    if (clock && clock === battleClock) {
      if (clock.e.awakening || clock.prelude && !clock.stripDone) {
        clock.onCastFrame?.(clock.frame, driver.cardFoot)
        clock.stripDone = clock.frame.castExit === 1
      }
      clock.contact = false
      if (clock.frame.t === 1) {
        lastEvents.push(clock.e)
        battleClock = null
        if (clock.e.ko && !clock.e.awakeningEntry && arenaOptions.relayFormation?.retire(clock.e.target)) {
          relayComplete = { complete: clock.onComplete, seconds: clock.relaySeconds }
          clock.onRelay?.()
        } else clock.onComplete()
      }
    }
    if (mode === 'showBinder' && onPlinthPosition) {
      const [x, y] = driver.plinthPosition(width, height)
      onPlinthPosition(Math.round(x), Math.round(y))
    }
    if (tearFrame?.exit === 1 && !tear.done) finishTear()
    else if (tear?.returningAt !== undefined && !tearFrame.strength) clearTear()
    if (mode === 'revealPack' && (state.length === 1 || revealCompact) && !liveSlots.size && onRevealSlot) {
      singleRevealAge += Math.min(dt, 0.055)
      if ( singleRevealAge >= 0.3) onRevealSlot(0)
    }
    needsDraw = Boolean(packTear || inspectTurn || battleClock || relayComplete || shelfWheelMotion ||
      catalogClosing || !catalogOpen && driver.needsContinuousDraw?.(false))
  }
  const signal = listeners.signal
  function pos(event) {
    const r = (mode === 'showInspect' && renderViewport ? container : canvas).getBoundingClientRect()
    return [event.clientX - r.left, event.clientY - r.top]
  }
  function hover(x, y) {
    if (mode === 'showPack') {
      const seal = !packTear && x >= 0 && y >= 0 ? driver.packSeal(width, height) : null
      if (canStartTear() && sealContact(seal, x, y)) canvas.style.cursor = 'grab'
      else canvas.style.cursor = bodyContact(seal, x, y) ? 'pointer' : ''
      return
    }
    if (mode === 'revealPack' || mode === 'showArena' && arenaOptions.preview) {
      canvas.style.cursor = x >= 0 && y >= 0 && driver.pick(x,y) >= 0 ? 'pointer' : ''
      return
    }
    const index = driver.hover?.(x, y) ?? -1
    if (driver.needsContinuousDraw?.(false)) {
      needsDraw = true
      scheduleFrame()
    }
    if (index === hovered) return
    hovered = index
    if ((mode === 'showBinder' || mode === 'showCarousel') && index >= 0) onHoverCard?.(index)
  }
  function canStartTear() {
    return onTear && (canTear?.() ?? true)
  }
  function trackTear(x, y) {
    if (!packTear && !canStartTear()) return
    const seal = driver.packSeal(width, height)
    if (!packTear) {
      const origin = sealContact(seal, x, y, down.lastX, down.lastY)
      if (!origin) return
      packTear = { origin, pose: { progress: 0, direction: 0, strength: 0, exit: 0 }, lastMotion: performance.now() }
      canvas.style.cursor = 'grabbing'
      onTearStart?.()
    }
    const previous = packTear.pose
    packTear.pose = heldTear(packTear.pose, packTear.origin, x, y, seal)
    const { progress } = packTear.pose
    const delta = previous.direction && packTear.pose.strength ? progress - previous.progress : 0
    const now = performance.now()
    const speed = delta * 260 / Math.max(8, now - packTear.lastMotion)
    onTearMotion?.(speed, progress)
    packTear.sounding = speed > 0.02
    packTear.lastMotion = now
  }
  async function releaseTear(tear) {
    onTearMotion?.(0, 1)
    tear.released = true
    tear.releasedAt = performance.now()
    tear.unzipMs = 340 * (1 - tear.pose.progress)
    tear.pose.direction ||= 1
    canvas.style.cursor = ''
    if (!visible || !focus) finishTear()
    try {
      await onTear(tear.unzipMs)
    } finally {
      if (packTear === tear) {
        if (!tear.done && !tear.confirmedAt) {
          const fraction = !tear.unzipMs ? 1 : ease(clamp((performance.now() - tear.releasedAt) / tear.unzipMs, 0, 1))
          tear.pose.progress = lerp(tear.pose.progress, 1, fraction)
          tear.pose.strength = lerp(tear.pose.strength, 1, fraction)
          tear.released = false
          returnTear()
        } else clearTear()
      }
    }
  }
  function releasePackGesture(x, y) {
    const { id, max } = down
    const { origin, pose } = packTear
    const tap = max <= 8 && !pose.direction && sealContact(origin.seal, x, y)
    down = null
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
    if (canStartTear() && (tap || (pose.strength > 0 && pose.progress === 1))) void releaseTear(packTear)
    else returnTear()
  }
  function returnTear() {
    // Resting a finger on the seam also reports zero motion and zero progress.
    onTearMotion?.(0, 0, true)
    canvas.style.cursor = ''
    if (!packTear?.pose.strength || !visible || !focus) clearTear()
    else packTear.returningAt = performance.now()
  }
  function cancelGesture() {
    const gesture = down
    if (!gesture) return
    down = null
    if (canvas.hasPointerCapture(gesture.id)) canvas.releasePointerCapture(gesture.id)
    if (gesture.sweeping) onRevealSweep?.(false)
    if (mode === 'showCarousel') driver.selectCarousel(carouselIndex)
    if (mode === 'showPack' && packTear && !packTear.released) returnTear()
  }
  function sweepCards(gesture, x, y) {
    const dx = x - gesture.lastX, dy = y - gesture.lastY
    // A fast drag can cross a whole card between two pointer events.
    const steps = Math.max(1, Math.ceil(Math.hypot(dx,dy) / Math.max(12,width / 30)))
    for (let step = 1; step <= steps; step++) {
      const px = gesture.lastX + dx * step / steps, py = gesture.lastY + dy * step / steps
      if (px < 0 || px >= width || py < lightOutset || py >= height + lightOutset) continue
      const index = driver.pick(px,py)
      if (index >= 0 && !liveSlots.has(index) && onRevealSlot?.(index)) gesture.flipped = true
    }
  }
  function pointerDown(event) {
    if (event.button !== 0 || down || packTear || inspectTurn) return
    const [x, y] = pos(event)
    if (y < lightOutset || y >= lightOutset + height) return
    down = { id: event.pointerId, x, y, lastX: x, lastY: y, max: 0 }
    if (mode === 'showInspect') down.onInspectCard = driver.pick(x, y) === 0
    canvas.setPointerCapture(event.pointerId)
    down.sweeping = mode === 'revealPack' && !revealCompact && event.pointerType === 'mouse'
    if (down.sweeping) {
      onRevealSweep?.(true)
      sweepCards(down,x,y)
    }
    if (mode === 'showPack') {
      trackTear(x, y)
      down.packBody = !packTear && bodyContact(driver.packSeal(width, height), x, y)
    }
  }
  // The full-game inspection surface paints over the controls but never receives
  // hit tests. The original stage starts the gesture; capture keeps drag/up on the canvas.
  container.addEventListener('pointerdown', event => {
    if (event.target === container && canvas.classList.contains('inspection-viewport')) pointerDown(event)
  }, { signal })
  function bindCanvas() {
    canvas.addEventListener('pointerdown', pointerDown, { signal })
    canvas.addEventListener(
      'pointermove',
      (event) => {
        if (!down && mode === 'showInspect') return
        const [x, y] = pos(event)
        if (!down) {
          hover(x, y)
          return
        }
        if (down.id !== event.pointerId) return
        down.max = Math.max(down.max, Math.hypot(x - down.x, y - down.y))
        if (down.sweeping) sweepCards(down,x,y)
        else if (mode === 'showPack') {
          if (x !== down.lastX || y !== down.lastY) trackTear(x, y)
          if (!packTear && down.packBody && down.max > 6) driver.drag(x - down.lastX, y - down.lastY)
        } else if (mode === 'showCarousel') {
          const dx = x - down.x
          if ( Math.abs(dx) > Math.abs(y - down.y)) {
            const edge = dx > 0 ? carouselIndex === 0 : carouselIndex === state.length - 1
            driver.dragCarousel(clamp(dx / (width * 0.42), -1, 1) * (edge ? 0.45 : 1))
          }
        } else if (!(mode === 'revealPack' && revealCompact)) driver.drag(x - down.lastX, y - down.lastY)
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
        if (mode === 'showPack' && (x !== gesture.lastX || y !== gesture.lastY)) trackTear(x, y)
        if (mode === 'showPack' && packTear) {
          gesture.max = Math.max(gesture.max, Math.hypot(x - gesture.x, y - gesture.y))
          releasePackGesture(x, y)
          return
        }
        if (gesture.sweeping) {
          sweepCards(gesture,x,y)
          onRevealSweep?.(false)
        }
        down = null
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId)
        if (mode === 'showPack') {
          if (gesture.packBody && Math.max(gesture.max, Math.hypot(x - gesture.x, y - gesture.y)) <= 8 &&
              bodyContact(driver.packSeal(width, height), x, y)) inspectingPack = !inspectingPack
          return
        }
        if (gesture.flipped) return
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
          onRevealSwipe?.(x < gesture.x ? 1 : -1)
          return
        }
        if (Math.max(gesture.max, Math.hypot(dx, dy)) <= 10) {
          if (mode === 'showInspect') {
            if (!inspectTurn && !liveFrames.size && gesture.onInspectCard && driver.pick(x, y) === 0)
              onFlip?.(driver.flip())
            return
          }
          const i = driver.pick(x, y)
          if (i >= 0) onCard?.(i)
          else if (i === -2 && mode === 'showBinder') onCase?.()
        }
      },
      { signal },
    )
    canvas.addEventListener('pointerleave', () => {
      if (!packTear) hover(-1, -1)
    }, { signal })
    const cancelPointer = (event) => {
      if (down?.id !== event.pointerId) return
      cancelGesture()
    }
    canvas.addEventListener(
      'lostpointercapture',
      cancelPointer,
      { signal },
    )
    canvas.addEventListener(
      'pointercancel',
      cancelPointer,
      { signal },
    )
    canvas.addEventListener(
      'webglcontextlost',
      async (event) => {
        if (disposed || !webgl) return
        event.preventDefault()
        if (recovering) return
        cancelGesture()
        finishTear()
        cancelAnimationFrame(raf)
        raf = last = 0
        let paperStage
        try {
          recovering = import('./paperStage.js')
          paperStage = (await recovering).paperStage
        } catch {
          if (!disposed) onRendererError?.('备用舞台加载失败，请检查连接后刷新页面。')
          return
        } finally {
          recovering = null
          scheduleFrame()
        }
        if (disposed) return
        webgl = false
        renderLimit = Infinity
        detailLimit = 2048
        driver.dispose()
        element()
        driver = paperStage(canvas, prints, touchStage)
        renderSize = null
        resize()
        restore()
        bindCanvas()
      },
      { signal },
    )
  }
  bindCanvas()
  shopScroller?.addEventListener('wheel', scrollShelfWithWheel, { signal, passive: false })
  shopScroller?.addEventListener('scroll', () => {
    if (shopLayout) syncShopScroll()
  }, { signal, passive: true })
  const hoverSurface = container.closest('#game') ?? container
  hoverSurface.addEventListener('pointermove', (event) => {
    if (mode !== 'showInspect' || !driver.hoverInspect || down || event.pointerType === 'touch') return
    if (event.buttons || event.target.closest('dialog[open]')) driver.hoverInspect()
    else driver.hoverInspect(...pos(event))
  }, { signal, passive: true })
  hoverSurface.addEventListener('pointerleave', () => {
    if (mode === 'showInspect') driver.hoverInspect?.()
  }, { signal })
  window.addEventListener('pointerup', (event) => {
    if (event.target === canvas || down?.id !== event.pointerId || !packTear) return
    const [x, y] = pos(event)
    if (x !== down.lastX || y !== down.lastY) trackTear(x, y)
    down.max = Math.max(down.max, Math.hypot(x - down.x, y - down.y))
    releasePackGesture(x, y)
  }, { signal, capture: true })
  const watcher = new ResizeObserver(() => resize())
  watcher.observe(container)
  // Rotating the notch to the opposite side can move the stage without resizing it.
  window.addEventListener('safeareachange', () => {
    if (renderViewport) resize(false)
  }, { signal })
  const visibility = new IntersectionObserver((records) => {
    visible = records.some((r) => r.isIntersecting)
    if (!visible) suspendTear()
    last = 0
    scheduleFrame()
  })
  visibility.observe(container)
  document.addEventListener(
    'visibilitychange',
    () => {
      focus = !document.hidden
      last = 0
      if (!focus) suspendTear()
      if (!focus) { cancelAnimationFrame(raf); raf = 0 }
      else scheduleFrame()
    },
    { signal },
  )
  resize()
  scheduleFrame()
  function show(method, cards, value, direction = 0, frontSheet) {
    if (disposed) return
    if (method !== 'revealPack') dealPending = false
    if (method !== mode || direction || state[0]?.id !== cards[0]?.id) inspectionFrames.reset()
    needsDraw = true
    const revealShelfSelection = method === 'showShop' && (mode === method ? series !== value : narrowShop.matches)
    if (mode !== method || state !== cards) singleRevealAge = 0
    if (method !== mode || mode === 'showPack' || (method === 'showInspect' && direction)) cancelGesture()
    clearTear()
    inspectingPack = false
    packInspection = packFacing = packTime = 0
    liveSlots.clear(); liveFrames.clear()
    // The arena preview and the actual match share a mode, not a quality history.
    if (method !== mode || (method === 'showArena' && !arenaOptions.preview)) {
      last = resolutionStep = 0
      resetPressure()
    }
    if (method !== 'showInspect' || method !== mode || direction || state[0]?.id !== cards[0]?.id || value === 0)
      finishInspectionTurn()
    if (method === 'showInspect') {
      sweeps = [value]
      if (direction && true) {
        let release, strike
        const centered = new Promise(resolve => { release = resolve })
        const impact = new Promise(resolve => { strike = resolve })
        inspectTurn = { direction, elapsed: null, centered, release, impact, strike }
      }
    } else if (method === 'revealPack') {
      const same = method === mode && state.length === cards.length && state.every((card, index) => card.id === cards[index]?.id)
      for (const index of value) liveSlots.add(index)
      if (!same) sweeps = cards.map((card, index) =>
        !liveSlots.has(index) && isFoilReveal(card) && card.foilRevealMode === 'reversal' ? 0 : 1)
    } else sweeps = []
    if (method !== mode) {
      hovered = -1
    }
    mode = method
    // Large mobile cards share the HD artwork source; each mode keeps its compact effects.
    state = touchStage.matches && ['showArena', 'showCarousel', 'revealPack'].includes(method)
      ? cards.map(card => ({ ...card, compactArtwork: 'display', previewUrl: undefined }))
      : cards
    if (method === 'showPack' || method === 'showShop') series = value
    if (method === 'showBinder') page = value
    if (method === 'showCarousel') carouselIndex = value
    battleClock = relayComplete = null
    if (method === 'showArena') lastEvents = []
    resize(false)
    record(method, direction, frontSheet)
    syncShopScroll(revealShelfSelection)
    if (method === 'showPack') posePack(0)
    if (!webgl && width > 0 && height > 0 && !inspectTurn) driver.draw(width, height, 0, false)
  }
  return {
    get renderer() {
      return webgl ? 'webgl' : 'canvas'
    },
    async ready() {
      if (recovering) await recovering
      // A refresh may replace the scene while its previous programs compile.
      do {
        while (driver.compiling) await driver.compiling
        await prints.ready()
      } while (driver.compiling)
    },
    get compiling() { return driver.compiling },
    startPackIdle() {
      packIdlePaused = false
      if (mode !== 'showPack') return
      last = 0
      needsDraw = true
      scheduleFrame()
    },
    setCatalogOverlay(open, closing = false) {
      catalogOpen = open
      catalogClosing = closing
      needsDraw = Boolean(open || closing)
      last = 0
      scheduleFrame()
    },
    thumbnail(card, width, stored) {
      // Keep the complete time-zero print, including desktop foil details.
      // A cache hit needs no print layers or live renderer.
      const cached = stored?.images.face
      let source = cached ? null : prints.makeSheet('front', card, width, undefined, undefined, { thumbnail: true })
      // The host decodes cached PNGs as ImageBitmaps; copy once before releasing them.
      const frame = cached || source.canvas
      const canvas = makeCanvas(frame.width, frame.height)
      const paint = () => canvas.getContext('2d', { alpha: false }).drawImage(source.canvas, 0, 0)
      canvas.getContext('2d', { alpha: false }).drawImage(frame, 0, 0)
      let complete = false, live = true
      const ready = Promise.resolve(source?.ready?.()).then(result => {
        if (!live) return
        complete = !result || result.every(Boolean)
        // The sheet has finished its artwork and foil registration at time zero.
        if (source) paint()
      }).finally(() => {
        source?.dispose()
        source = null
      })
      return { canvas, ready, surfaces: 1,
        async snapshot() {
          await ready
          return live && complete ? { images: { face: canvas } } : null
        },
        dispose() {
          live = false
          source?.dispose()
          source = null
          canvas.width = canvas.height = 1
        },
      }
    },
    captureInspectionOrigin(id, slot) { driver.captureInspectionOrigin(id, slot) },
    showBinder: (cards = [], pageIndex = 0) => show('showBinder', cards, pageIndex),
    prepareBinder(cards, immediate = false) {
      if (disposed || mode !== 'showBinder') return Promise.resolve(false)
      return driver.prepareBinder?.(cards, preparedBinderKey(cards), immediate) ?? Promise.resolve(true)
    },
    binderPrepared(cards) {
      return !disposed && (driver.binderPrepared?.(preparedBinderKey(cards)) ?? true)
    },
    cancelBinderPreparation() { driver.cancelBinderPreparation?.() },
    showCarousel: (cards, index, direction) => show('showCarousel', cards, index, direction),
    selectCarousel(index) {
      if (mode !== 'showCarousel') return
      carouselIndex = index
      driver.selectCarousel(index)
    },
    prefetchInspectionArtwork(cards) { prints.prefetchArtwork(cards) },
    inspectionWarmupStatus() {
      const status = inspectionFrames.status(performance.now())
      return { ...status, ready: status.ready && mode === 'showInspect' && focus && visible &&
        !prints.loading && !inspectTurn && !down && !catalogOpen && !catalogClosing }
    },
    get inspectionWidth() { return prints.detailWidth },
    prepareInspect(card, { speculative = false } = {}) {
      const renderer = webgl ? 'webgl' : 'canvas'
      const kind = webgl ? (rarity(card) >= 2 ? 'layers' : 'webgl-front') : 'inspect-front'
      const width = prints.detailWidth
      const estimatedBytes = prints.inspectionBytes(card, width)
      if (speculative && estimatedBytes > 96 * 1024 * 1024) return null
      const sheet = prints.makeSheet(kind, card, width)
      const ready = Promise.resolve(sheet.ready?.()).then(loaded => {
        if (speculative && loaded?.some(value => value === false)) throw new Error('预加载卡面未就绪')
        return loaded
      })
      return { renderer, width, estimatedBytes, sheet, ready,
        dispose() {
          sheet.dispose()
          // Only unused prepared sheets come here. Once adopted by the stage,
          // normal card ownership/disposal applies instead.
          for (const canvas of new Set([sheet.canvas, sheet.spotPlate, ...Object.values(sheet.layers || {})])) {
            if (canvas instanceof HTMLCanvasElement) canvas.width = canvas.height = 1
          }
        },
      }
    },
    inspectionCentered() {
      return inspectTurn?.centered
    },
    inspectionImpact() {
      return inspectTurn?.impact
    },
    showInspect(card, sweep = 1, compact = false, direction = 0, frontSheet) {
      inspectCompact = compact
      show('showInspect', [card], sweep, direction, frontSheet)
    },
    setTilt(x, y) { driver.setTilt(x, y) },
    showPack(seriesId = 1, copies = 1, rank = 0, large = false) {
      packGlowRank = rank
      largePack = large
      rearSeries = Array.isArray(copies)
        ? copies
            .map(Number)
            .filter((id) => Number.isInteger(id) && id >= 1)
            .slice(0, 4)
        : Array(clamp(Math.trunc(Number(copies) || 1), 1, 5) - 1).fill(seriesId)
      show('showPack', [], seriesId)
    },
    showShop: (seriesId, editions) => show('showShop', editions, seriesId),
    openSeal() {
      if (mode !== 'showPack' || down || packTear || !canStartTear()) return
      packTear = { pose: { progress: 0, direction: 1, strength: 0, exit: 0 } }
      onTearStart?.()
      return releaseTear(packTear)
    },
    tearPack(cards) {
      const tear = packTear
      if (!tear?.released || tear.done) return Promise.resolve()
      tear.rank = Math.max(0, ...cards.map(rarity))
      tear.confirmedAt = performance.now()
      return new Promise((resolve) => {
        tear.resolve = resolve
      })
    },
    clear() {
      finishInspectionTurn()
      if (disposed) return
      dealPending = false
      cancelGesture()
      clearTear()
      liveSlots.clear(); liveFrames.clear()
      mode = ''
      state = []
      lastEvents = []
      battleClock = null
      sweeps = []
      hovered = -1
      if (lightOutset || renderViewport || shopLayout) resize(false)
      prints.beginScene()
      driver.clear()
    },
    revealPack(cards, slots = [], compact = false, index = slots.at(-1) ?? 0, deal = false) {
      if (deal) dealPending = true
      revealCompact = compact
      carouselIndex = index ?? 0
      show('revealPack', cards, slots)
    },
    selectReveal(index) {
      if (mode !== 'revealPack' || !revealCompact || !liveSlots.has(index)) return
      carouselIndex = index
      driver.selectCarousel(index)
    },
    turnSlot(index, snap = false, ordinary = false) {
      liveSlots.add(index)
      if (revealCompact) carouselIndex = index
      driver.turnSlot(index, snap, ordinary)
    },
    location(index) { return driver.location(index) },
    revealFrame(index, frame) {
      if (frame) liveFrames.set(index,frame)
      else liveFrames.delete(index)
      sweeps[index] = frame?.sweep ?? 1
      driver.revealFrame(index, frame)
    },
    setFoilSweep(index, progress) {
      if (disposed || (mode !== 'showInspect' && mode !== 'revealPack') || !state[index]?.isFoil) return
      const sweep = clamp(progress, 0, 1)
      sweeps[index] = sweep
      driver.setFoilSweep(index, sweep)
    },
    flip() {
      if (!inspectTurn) {
        const flipped = driver.flip()
        onFlip?.(flipped)
      }
    },
    async prepareArenaMode(fighters, nextMode) {
      if (mode !== 'showArena' || !arenaOptions.preview || !driver.prepareArenaPreview) return true
      const cards = touchStage.matches
        ? fighters.map(card => ({ ...card, compactArtwork: 'display', previewUrl: undefined })) : fighters
      return driver.prepareArenaPreview(cards, { ...arenaOptions, mode: nextMode }, true)
    },
    preloadArenaModes(fighters) {
      const current = state, options = { ...arenaOptions }
      if (!driver.prepareArenaPreview) return
      void prints.ready().then(() => {
        if (disposed || mode !== 'showArena' || !arenaOptions.preview || state !== current) return
        for (const nextMode of ['duel', 'relay', 'royale']) {
          const cards = fighters.slice(0, nextMode === 'relay' ? 3 : 1).map(card => touchStage.matches
            ? { ...card, compactArtwork: 'display', previewUrl: undefined } : card)
          void driver.prepareArenaPreview(cards, { ...options, mode: nextMode })
        }
      }).catch(() => {})
    },
    showArena(fighters, options = {}) {
      arenaOptions = !options.preview && isTeamMode(options.mode)
        ? { ...options, relayFormation: createRelayFormation(fighters) } : options
      show('showArena', fighters)
    },
    setArenaCompact(compact) {
      if (mode !== 'showArena' || arenaOptions.compact === compact) return
      arenaOptions = { ...arenaOptions, compact }
      resize(false)
      restore()
    },
    attack(e, { duration, speed = 1, onCastFrame, onWindup, onLaunch, onImpact, onKnockoutRelease, onRelay, onComplete }) {
      if (arenaOptions.compact) {
        const rect = container.getBoundingClientRect()
        if (width !== rect.width || height !== rect.height) resize(false)
      }
      let stop = e.stop / speed
      const awakening = e.awakening && awakeningTiming(speed, false)
      duration = awakening?.duration ?? duration
      // Spend the extra KO time after contact. Skill strips and attack launches retain their cadence.
      const contactTime = awakening?.contactTime ?? (e.ko ? 310 / speed : duration * impactAt)
      const launchTime = awakening?.launchTime ?? contactTime * launchAt / impactAt
      const relaySeconds = e.type === 'assist' ? .3 / speed : .3
      if (e.type === 'assist') {
        // Fit the knockout flight and the reserve's advance into the same post-impact window.
        const recovery = duration - contactTime
        const relayMs = e.ko ? relaySeconds * 1000 : 0
        const shortenedRecovery = Math.min(recovery, e.readTime / speed - relayMs)
        stop *= shortenedRecovery / recovery
        duration = contactTime + shortenedRecovery
      }
      const timing = awakening || castTiming(e, speed)
      const prelude = awakening ? 0 : Math.max(0, timing.release - launchTime)
      if (!awakening) timing.prelude = prelude
      battleClock = { e, duration, stop, contactTime, launchTime, prelude, timing, speed, relaySeconds, elapsed: -prelude,
        frame: battleFrame(-prelude, duration, stop, timing, contactTime, speed), onCastFrame, onWindup, onLaunch,
        impacted: false, contact: false, koReleased: false, onImpact, onKnockoutRelease, onRelay, onComplete }
      driver.attack(e, battleClock)
    },
    dispose() {
      finishInspectionTurn()
      if (disposed) return
      disposed = true
      cancelGesture()
      clearTear()
      listeners.abort()
      cancelAnimationFrame(raf)
      watcher.disconnect()
      visibility.disconnect()
      driver.dispose()
      prints.dispose()
      canvas.remove()
    },
  }
}
