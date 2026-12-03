import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import {
  D,
  EDGE_STEP,
  TILE_COUNT,
  W,
  lotPlace,
  lotTop,
  parcels,
  place,
  roundedRectShape,
  seats,
  trackTop,
} from './atelier.js'
import { landmark, wheelStand } from './toyArchitecture.js'
import { park, plot, scenery, shoreGardens } from './toyLandscape.js'
import { carnivalIsland } from './gardenIsland.js'
import { bakeMiniatures, updateMiniatures } from './miniatureMotion.js'

export function lighting(renderer, scene) {
  const studio = new RoomEnvironment()
  studio.traverse((o) => {
    if (o.isPointLight) o.intensity *= 0.52
    if (o.material?.isMeshBasicMaterial) o.material.color.multiplyScalar(0.38)
  })
  for (const [x, z, color, power] of [
    [-5, 3, '#fff0cc', 2.4],
    [4, -4, '#bce6f7', 1.9],
    [0, 5, '#ffdce8', 1.3],
  ]) {
    const strip = new T.Mesh(
      new T.PlaneGeometry(4, 6),
      new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(power) }),
    )
    strip.position.set(x, 4, z)
    strip.lookAt(0, 0, 0)
    studio.add(strip)
  }
  const pmrem = new T.PMREMGenerator(renderer),
    environment = pmrem.fromScene(studio, 0.025)
  pmrem.dispose()
  studio.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.25

  // Sky hemisphere fill
  scene.add(new T.HemisphereLight('#d4eaff', '#bcb5ce', 0.47))

  // Warm sunny key light
  const key = new T.DirectionalLight('#fff3e0', 2.75)
  key.position.set(-8.6, 8.3, 5.4)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -15, right: 15, top: 13.5, bottom: -13.5, near: 0.2, far: 42 })
  key.shadow.bias = -0.00025
  key.shadow.normalBias = 0.007
  key.shadow.radius = 2.15
  scene.add(key)

  // Cream-pink contour rim light for stylized clay/toy highlights
  const pinkRim = new T.DirectionalLight('#ffe2d0', 0.68)
  pinkRim.position.set(6.5, 7.2, -7.8)
  scene.add(pinkRim)

  // Gentle sky-aqua side fill
  const skyFill = new T.DirectionalLight('#bccdf8', 0.22)
  skyFill.position.set(8.0, 5.0, 5.5)
  scene.add(skyFill)

  return { environment, key }
}

function stoneCurbRing(a, frame) {
  const outerW = W * 8 + 0.16,
    outerD = D * 8 + 0.16
  const innerW = W * 6 - 0.14,
    innerD = D * 6 - 0.14
  const makeRing = (wOut, dOut, wIn, dIn, h, bevel, mat, y) => {
    const outer = roundedRectShape(wOut - bevel * 2, dOut - bevel * 2, 0.36)
    const hole = roundedRectShape(wIn + bevel * 2, dIn + bevel * 2, 0.22)
    outer.holes.push(hole)
    const g = new T.ExtrudeGeometry(outer, {
      depth: Math.max(0.01, h - bevel * 2),
      bevelEnabled: true,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: 4,
      curveSegments: 12,
    })
    g.rotateX(-Math.PI / 2)
    g.computeBoundingBox()
    const midY = (g.boundingBox.min.y + g.boundingBox.max.y) * 0.5
    g.translate(0, -midY, 0)
    a.object(frame, g, mat, 0, y, 0)
  }
  makeRing(outerW, outerD, innerW, innerD, 0.14, 0.032, a.clay, 0.145)
  makeRing(outerW - 0.04, outerD - 0.04, innerW + 0.04, innerD + 0.04, 0.13, 0.038, a.warmStone, 0.235)
}

export function stage(a, scene) {
  const frame = new T.Group()
  scene.add(frame)
  carnivalIsland(a, frame)
  shoreGardens(a, frame)
  park(a, frame)
  stoneCurbRing(a, frame)

  for (let i = 0; i < TILE_COUNT; i++) {
    const [x, z] = place(i),
      road = new T.Group()
    road.position.set(x, 0, z)
    frame.add(road)
    a.contact(frame, x, .071, z, W*1.39, D*1.46, .83)
    const [lx,lz] = lotPlace(i)
    a.contact(frame, lx, lotTop + .006, lz, 1.64, 1.18, .93)
    // Lower caramel plinth + thick extruded rounded porcelain/lacquer block with subtle micro-gap
    a.bevelBlock(road, W - 0.065, D - 0.065, 0.095, 0.145, 0.025, a.clay, 0, 0.265, 0, 4)
    a.bevelBlock(
      road,
      W - 0.072,
      D - 0.072,
      0.165,
      0.145,
      0.042,
      i % EDGE_STEP ? a.porcelain : a.cornerPorcelain,
      0,
      trackTop - 0.08,
      0,
      4,
    )
    plot(a, frame, i)
  }
  bakeMiniatures(a, frame)

  const fixtures = new T.Group()
  scene.add(fixtures)
  let tallLayout = null
  frame.userData.faceCamera = (tall) => {
    if (tallLayout === tall) return
    tallLayout = tall
    a.clearBaked(fixtures)
    for (let i = 0; i < TILE_COUNT; i++) {
      if (parcels.has(i)) continue
      const [lx, lz] = lotPlace(i),
        prop = new T.Group()
      prop.position.set(lx, lotTop, lz)
      prop.rotation.y = tall ? Math.PI / 2 : 0
      fixtures.add(prop)
      if (i === 14) wheelStand(a, prop)
      else landmark(a, prop, i)
    }
    bakeMiniatures(a, fixtures)
  }
  frame.userData.faceCamera(false)

  const surround = new T.Group()
  scene.add(surround)
  scenery(a, surround)
  bakeMiniatures(a, surround)
  frame.userData.updateMiniatures = (time) => {
    updateMiniatures(frame, time)
    updateMiniatures(fixtures, time)
    updateMiniatures(surround, time)
  }
  return frame
}

export function pawn(a, i) {
  const p = new T.Group(),
    main = new T.Group()
  p.add(main)
  const jewel = a.glaze(seats[i], { roughness: 0.22, clearcoat: 0.78 })
  a.lathe(
    main,
    [
      [0, 0],
      [0.215, 0],
      [0.238, 0.024],
      [0.246, 0.05],
      [0.238, 0.088],
      [0.21, 0.105],
      [0.195, 0.118],
      [0.148, 0.132],
      [0.115, 0.136],
    ],
    jewel,
  )
  a.ring(main, 0.226, 0.014, a.ivory, 0, 0.092, 0)
  a.ring(main, 0.194, 0.009, a.gold, 0, 0.114, 0)
  a.box(main, 0.096, 0.16, 0.082, a.porcelain, 0, 0.19, 0, 0.032, 4)
  a.bake(main)

  const badge = new T.Group()
  badge.position.y = 0.455
  p.add(badge)
  const disk = a.cylinder(badge, 0.258, 0.258, 0.078, a.porcelain, 0, 0, 0, 48)
  disk.rotation.x = Math.PI / 2
  for (const sign of [-1, 1]) {
    const field = a.cylinder(badge, 0.214, 0.214, 0.012, jewel, 0, 0, sign * 0.044, 42)
    field.rotation.x = Math.PI / 2
    a.ring(badge, 0.242, 0.013, jewel, 0, 0, sign * 0.038, false)
    a.ring(badge, 0.216, 0.007, a.gold, 0, 0, sign * 0.047, false)
    const star = a.gem(badge, 0.078, a.ivory, 0, 0, sign * 0.053)
    star.scale.set(0.79, 1.07, 0.17)
  }
  a.bake(badge)

  const gems = []
  for (let j = 0; j < 4; j++) {
    const phi = (j - 1.5) * 0.62
    const stone = a.gem(p, 0.032, a.ivory, Math.sin(phi) * 0.205, 0.116, Math.cos(phi) * 0.205)
    stone.scale.y = 0.65
    gems.push(stone)
  }
  return {
    group: p,
    main,
    badge,
    gems,
    jewel,
    portraitCenter: new T.Vector3(0, 0.455, 0.052),
    portraitDiameter: 0.415,
  }
}
