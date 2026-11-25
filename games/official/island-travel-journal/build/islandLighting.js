import * as THREE from 'three'

// The room is only ever seen in reflections. Two tall cool panes, a sea band
// below the sill and a warmer opposite window give polished edges a readable
// light/dark/light sequence even where they occupy only a few screen pixels.
function bakeCoastalWindow(renderer) {
  const room = new THREE.Scene()
  room.background = new THREE.Color('#9a9d93')
  const sheet = new THREE.PlaneGeometry(1, 1)
  const cards = []
  function panel(at, width, height, tint, radiance) {
    const paint = new THREE.MeshBasicMaterial({
      color: new THREE.Color(tint).multiplyScalar(radiance), side: THREE.DoubleSide
    })
    const mesh = new THREE.Mesh(sheet, paint)
    mesh.position.set(...at)
    mesh.lookAt(0, 0, 0)
    mesh.scale.set(width, height, 1)
    cards.push(paint)
    room.add(mesh)
  }

  const pmrem = new THREE.PMREMGenerator(renderer)
  try {
    panel([-3.4, 1.65, -1.55], 1.42, 3.2, '#e8f7ff', 4.5)
    panel([-3.4, 1.65, 0.18], 1.14, 3.2, '#ffefd0', 3.6)
    // The back casement lies in the low-slope water's reflection cone.
    // Its separated panes travel across the swells under the same room probe.
    panel([-1.65, 2.55, -3.10], 1.02, 2.05, '#e8f5f7', 3.2)
    panel([-.46, 2.55, -3.10], .85, 2.05, '#fff1d7', 2.9)
    panel([-3.5, -0.53, -0.78], 3.7, 0.83, '#83c9c6', 1.65)
    panel([0.7, 3.5, -1.35], 4.5, 1.65, '#fffae6', 2.5)
    panel([2.65, 1.15, 1.75], 0.76, 2.65, '#ffd19a', 3.4)
    panel([2.6, -0.1, -1.6], 2.4, 2.0, '#4b6570', 0.58)
    panel([0.15, -2.75, 0.9], 6.7, 5.2, '#c99363', 0.73)
    return pmrem.fromScene(room, 0.014, 0.1, 20, { size: 128 })
  } finally {
    room.clear()
    sheet.dispose()
    cards.forEach(material => material.dispose())
    pmrem.dispose()
  }
}

// Morning across the sill, open midday sky, amber side light, cool night rim.
// Phase 4 continues smoothly to morning for callers that animate over midnight.
const lightLevels = [0.62, 0.80, 0.53, 0.32, 0.62]
const windowYaw = [-0.40, 0.05, 1.12, -1.16, -0.40]
const windowTilt = [0.08, 0.18, -0.12, 0.03, 0.08]

/** Pair one controller with a scene. Call update(phase) for live and capture cameras. */
export function createIslandLighting(renderer, scene) {
  const oldEnvironment = scene.environment
  const oldIntensity = scene.environmentIntensity
  const oldRotation = scene.environmentRotation.clone()
  const oldScale = renderer.transmissionResolutionScale
  const transmissionScale = Math.min(oldScale, 0.5)
  const target = bakeCoastalWindow(renderer)
  target.texture.name = '工坊 · 海岸窗光 PMREM'
  scene.environment = target.texture
  renderer.transmissionResolutionScale = transmissionScale
  let lastPhase = -1, disposed = false

  function update(phase = 0) {
    if (disposed) return
    const p = Number.isFinite(phase) ? THREE.MathUtils.euclideanModulo(phase, 4) : 0
    if (p === lastPhase) return
    lastPhase = p
    const i = Math.floor(p), blend = THREE.MathUtils.smoothstep(p - i, 0, 1)
    const mix = values => THREE.MathUtils.lerp(values[i], values[i + 1], blend)
    scene.environmentIntensity = mix(lightLevels)
    scene.environmentRotation.set(mix(windowTilt), mix(windowYaw), 0)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    if (scene.environment === target.texture) {
      scene.environment = oldEnvironment
      scene.environmentIntensity = oldIntensity
      scene.environmentRotation.copy(oldRotation)
    }
    if (renderer.transmissionResolutionScale === transmissionScale) renderer.transmissionResolutionScale = oldScale
    target.dispose()
  }
  update(0)
  return { update, dispose }
}
