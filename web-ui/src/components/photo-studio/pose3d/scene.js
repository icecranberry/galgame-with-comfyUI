import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { POSE_PRESETS, VIEW_PRESETS } from './presets.js'
import { dragHinge, endpointForFlexion, flexion, pinnedSwivel, presetRig, reachLimits, solveLimb } from './rig.js'
import { isPhotoStudioRig, PELVIS_LIMITS, TORSO_LIMITS } from '../../../../../agent-core/src/shared/photoStudioRig.js'

const FRONT = new THREE.Vector3(0, 0, 1)
const SIDE = new THREE.Vector3(1, 0, 0)
const CAMERA_CENTER = new THREE.Vector3(0, 0.92, 0)
const MIN_ELEVATION = THREE.MathUtils.degToRad(-68)
const MAX_ELEVATION = THREE.MathUtils.degToRad(80)
const MIN_ZOOM = 0.45
const MAX_ZOOM = 4
const MIN_ANKLE_Y = 0.08
const YAW_LIMIT = 1.25
const PITCH_LIMIT = 0.76
const WORLD_LIMIT = 3
const clamp = THREE.MathUtils.clamp

// Sections along Y: [height, half-width, half-depth, optional Z offset].
const BODY = [
  [-0.106, 0.033, 0.035], [-0.085, 0.091, 0.068], [-0.038, 0.144, 0.102, -0.014],
  [0.043, 0.156, 0.106, -0.012], [0.113, 0.133, 0.093], [0.178, 0.117, 0.080],
  [0.240, 0.128, 0.085], [0.318, 0.157, 0.107, 0.008], [0.391, 0.177, 0.103, 0.012],
  [0.435, 0.171, 0.080, 0.003], [0.473, 0.121, 0.065, -0.004], [0.507, 0.053, 0.049],
  [0.558, 0.046, 0.045], [0.59, 0.033, 0.033],
]
const HEAD = [
  [0.035, 0.026, 0.028, 0.032], [0.050, 0.053, 0.058, 0.020], [0.084, 0.074, 0.075, 0.013],
  [0.130, 0.089, 0.085, 0.004], [0.183, 0.090, 0.088, -0.005], [0.222, 0.080, 0.078, -0.009],
  [0.252, 0.057, 0.057, -0.010], [0.269, 0.026, 0.030, -0.011], [0.274, 0, 0, -0.011],
]
const FOOT = [
  [-0.080, 0.031, 0.092, 0.046], [-0.069, 0.044, 0.113, 0.048], [-0.047, 0.047, 0.113, 0.048],
  [-0.025, 0.045, 0.103, 0.041], [-0.003, 0.039, 0.066, 0.018], [0.032, 0.030, 0.037],
]

function loft(sections, segments = 28) {
  const positions = []
  const indices = []
  for (const [y, xRadius, zRadius, z = 0] of sections) {
    for (let i = 0; i < segments; i++) {
      const angle = i * 2 * Math.PI / segments
      positions.push(xRadius * Math.cos(angle), y, z + zRadius * Math.sin(angle))
    }
  }
  for (let row = 0; row < sections.length - 1; row++) {
    for (let i = 0; i < segments; i++) {
      const a = row * segments + i
      const b = row * segments + (i + 1) % segments
      indices.push(a, a + segments, b, b, a + segments, b + segments)
    }
  }
  for (let i = 1; i < segments - 1; i++) {
    const last = (sections.length - 1) * segments
    indices.push(0, i, i + 1, last, last + i + 1, last + i)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function createFigure(scene) {
  const group = new THREE.Group()
  const root = new THREE.Group()
  const hips = new THREE.Group()
  const head = new THREE.Group()
  const sphere = new THREE.SphereGeometry(1, 24, 16)
  const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.66 })
  const bodyMaterial = material(0x548cbd)
  const headMaterial = material(0xe4ac60)
  const limbMaterials = [material(0x46b9ac), material(0x8e81d8)]
  const armUpper = loft([[0, 0.061, 0.065], [0.18, 0.063, 0.061], [0.50, 0.052, 0.050], [0.82, 0.042, 0.041], [1, 0.037, 0.037]])
  const armLower = loft([[0, 0.037, 0.037], [0.22, 0.042, 0.042], [0.55, 0.035, 0.035], [0.85, 0.027, 0.026], [1, 0.024, 0.022]])
  const legUpper = loft([[0, 0.079, 0.084], [0.22, 0.082, 0.082], [0.50, 0.068, 0.069], [0.81, 0.054, 0.058], [1, 0.046, 0.049]])
  const legLower = loft([[0, 0.046, 0.049], [0.25, 0.052, 0.056, -0.013], [0.48, 0.046, 0.051, -0.012], [0.79, 0.033, 0.037], [1, 0.028, 0.032]])
  const foot = loft(FOOT)

  function mesh(parent, geometry, mat) {
    const object = new THREE.Mesh(geometry, mat)
    parent.add(object)
    return object
  }

  function oval(parent, mat, position, scale) {
    const object = mesh(parent, sphere, mat)
    object.position.fromArray(position)
    object.scale.fromArray(scale)
    return object
  }

  scene.add(group)
  group.add(root, hips)
  mesh(root, loft(BODY), bodyMaterial)
  root.add(head)
  head.position.set(0, 0.514, 0)
  mesh(head, loft(HEAD), headMaterial)
  oval(head, headMaterial, [0, 0.127, 0.081], [0.017, 0.024, 0.024]).rotation.x = 0.34

  const limbs = [1, -1].flatMap((side, i) => {
    const name = side === 1 ? 'left' : 'right'
    const mat = limbMaterials[i]
    const hand = new THREE.Group()
    group.add(hand)
    oval(hand, mat, [0, 0.040, 0], [0.039, 0.052, 0.019])
    for (const [x, length, spread] of [[-0.029, 0.041, 0.18], [-0.012, 0.059, 0.1], [0.006, 0.063, -0.03], [0.024, 0.055, -0.11]]) {
      oval(hand, mat, [x, 0.064 + length / 2, 0.003], [0.0094, length / 2 + 0.012, 0.010]).rotation.z = spread
    }
    oval(hand, mat, [0.034, 0.056, 0.006], [0.013, 0.034, 0.013]).rotation.z = -0.51

    return [
      {
        key: `${name}Wrist`, joint: `${name}Elbow`, side, arm: true, floor: 0, base: new THREE.Vector3(side * 0.176, 0.432, 0),
        lengths: [0.279, 0.251], pole: [side * 0.65, -0.16, -0.63],
        top: oval(root, mat, [side * 0.176, 0.429, 0], [0.067, 0.075, 0.067]),
        upper: mesh(group, armUpper, mat), lower: mesh(group, armLower, mat),
        hinge: oval(group, mat, [0, 0, 0], [0.037, 0.038, 0.037]), end: hand,
      },
      {
        key: `${name}Ankle`, joint: `${name}Knee`, side, arm: false, floor: MIN_ANKLE_Y, base: new THREE.Vector3(side * 0.097, -0.018, -0.005),
        lengths: [0.425, 0.414], pole: [side * 0.20, 0.15, 1],
        top: oval(hips, bodyMaterial, [side * 0.097, -0.020, -0.005], [0.083, 0.101, 0.087]),
        upper: mesh(group, legUpper, mat), lower: mesh(group, legLower, mat),
        hinge: oval(group, mat, [0, 0, 0], [0.046, 0.052, 0.050]), end: mesh(group, foot, mat),
      },
    ]
  })
  return { group, root, hips, head, limbs }
}

const axis = new THREE.Vector3()
const across = new THREE.Vector3()
const depth = new THREE.Vector3()
const basis = new THREE.Matrix4()

function placeBone(mesh, start, end, forward) {
  mesh.position.copy(start)
  axis.subVectors(end, start)
  mesh.scale.y = axis.length()
  axis.normalize()
  across.crossVectors(axis, forward)
  if (across.lengthSq() < 1e-6) across.crossVectors(axis, SIDE)
  across.normalize()
  depth.crossVectors(across, axis)
  mesh.quaternion.setFromRotationMatrix(basis.makeBasis(across, axis, depth))
}

function positionTorso(root, preset, rig) {
  root.position.fromArray(rig.pelvis)
  root.rotation.set(...preset.rotation.map((value, i) => value + THREE.MathUtils.degToRad(rig.torso[i])), 'YXZ')
  root.updateMatrix()
}

function updateFigure(figure, preset, joints, headAngles, rig) {
  const { root, hips, head, limbs } = figure
  positionTorso(root, preset, rig)
  hips.position.copy(root.position)
  hips.rotation.set(...preset.rotation, 'YXZ')
  hips.updateMatrix()
  head.rotation.set(headAngles[1], headAngles[0], 0, 'YXZ')
  const start = new THREE.Vector3()
  const target = new THREE.Vector3()
  for (const limb of limbs) {
    const { key, arm, side, hinge, end } = limb
    const parent = arm ? root : hips
    const forward = FRONT.clone().applyQuaternion(parent.quaternion)
    start.copy(limb.base).applyMatrix4(parent.matrix)
    target.fromArray(joints[key])
    limb.poleWorld = new THREE.Vector3().fromArray(preset.poles?.[key] ?? limb.pole).applyQuaternion(parent.quaternion)
    limb.solved = solveLimb(limb, start, target, rig.swivel[limb.joint])
    hinge.position.copy(limb.solved.hinge)
    end.position.copy(limb.solved.end)
    placeBone(limb.upper, start, hinge.position, forward)
    placeBone(limb.lower, hinge.position, end.position, forward)

    if (arm) {
      // Orient the palm along the forearm, with the thumb forward or inward as the arm rises.
      axis.subVectors(end.position, hinge.position).normalize()
      across.copy(forward).multiplyScalar(1 - Math.max(0, axis.y)).addScaledVector(SIDE, -side * Math.max(0, axis.y))
      across.addScaledVector(axis, -across.dot(axis))
      if (across.lengthSq() < 1e-6) across.copy(SIDE).addScaledVector(axis, -axis.x)
      across.normalize()
      depth.crossVectors(across, axis)
      end.quaternion.setFromRotationMatrix(basis.makeBasis(across, axis, depth))
    } else {
      const pitch = preset.footPitch?.[key] ?? 0
      end.rotation.set(Math.min(pitch, (end.position.y - MIN_ANKLE_Y) * 8), preset.rotation[1] + side * 0.105, 0, 'YXZ')
    }
  }
}

function createEditorHelpers(scene, limbs) {
  const group = new THREE.Group()
  const grid = new THREE.GridHelper(6, 24, 0x6d757f, 0x3b4754)
  grid.position.y = -0.008
  group.add(grid)
  scene.add(group)

  const shadow = new THREE.CircleGeometry(1, 40)
  const colors = new Float32Array(shadow.attributes.position.count * 4)
  colors[3] = 0.48
  shadow.setAttribute('color', new THREE.BufferAttribute(colors, 4))
  const contact = new THREE.Mesh(shadow, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }))
  contact.rotation.x = -Math.PI / 2
  contact.position.y = -0.006
  contact.scale.set(0.56, 0.38, 1)
  group.add(contact)

  const ring = new THREE.RingGeometry(0.72, 1, 32)
  const fill = new THREE.CircleGeometry(0.73, 32)
  const diamond = new THREE.RingGeometry(0.67, 1, 4)
  const diamondFill = new THREE.CircleGeometry(0.68, 4)
  const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xfff4df, depthTest: false, depthWrite: false })
  const handle = (key, color, joint = false) => {
    const object = new THREE.Group()
    const outline = new THREE.Mesh(joint ? diamond : ring, ringMaterial)
    const center = new THREE.Mesh(joint ? diamondFill : fill, new THREE.MeshBasicMaterial({ color, depthTest: false, depthWrite: false }))
    outline.renderOrder = 11
    center.renderOrder = 10
    object.add(center, outline)
    group.add(object)
    return { key, object, center, color, joint }
  }
  const handles = limbs.flatMap(({ key, joint, side }) => {
    const color = side === 1 ? 0x087e75 : 0x6453a5
    return [handle(key, color), handle(joint, color, true)]
  })
  handles.push(handle('pelvis', 0x244879, true), handle('torso', 0x244879, true), handle('head', 0x995b22))
  return { group, handles, contact }
}

function isTuple(value, length, min, max) {
  if (!Array.isArray(value) || value.length !== length) return false
  for (const component of value) {
    if (!Number.isFinite(component) || component < min || component > max) return false
  }
  return true
}

/**
 * Mount on a canvas with a WebGL2 context. Width/height are the PNG dimensions in pixels.
 * Keep the canvas at its intrinsic aspect ratio when styling it. A null-free JSON snapshot
 * is emitted via onChange after pose/camera changes, at most once per animation frame.
 * Invalid IDs, dimensions or snapshots return false and leave the current state intact.
 */
export function createPoseStudio(canvas, { width = 720, height = 1280, onChange, onSelect } = {}) {
  const win = canvas?.ownerDocument?.defaultView
  if (!win || typeof canvas.toDataURL !== 'function') throw new TypeError('Pose Studio requires an HTML canvas.')
  const validDimension = (value) => Number.isInteger(value) && value > 0 && value <= 4096
  if (!validDimension(width) || !validDimension(height)) throw new RangeError('Invalid Pose Studio image dimensions.')

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
  } catch (cause) {
    throw new Error('Pose Studio could not initialize WebGL2 on this canvas.', { cause })
  }
  const gl = renderer.getContext()
  const [maxWidth, maxHeight] = gl.getParameter(gl.MAX_VIEWPORT_DIMS)
  const validSize = (w, h) => validDimension(w) && validDimension(h) && w <= maxWidth && h <= maxHeight
  if (!validSize(width, height)) {
    renderer.dispose()
    throw new RangeError('Pose Studio image dimensions exceed the WebGL viewport limits.')
  }

  const scene = new THREE.Scene()
  const editorBackground = new THREE.Color(0x242b34)
  const exportBackground = new THREE.Color(0)
  scene.background = editorBackground
  scene.add(new THREE.HemisphereLight(0xf0f4ff, 0x50526b, 1.6))
  const keyLight = new THREE.DirectionalLight(0xffebd6, 2.35)
  keyLight.position.set(-2, 4, 3)
  const rimLight = new THREE.DirectionalLight(0xc4dcff, 1.65)
  rimLight.position.set(2, 2, -3)
  scene.add(keyLight, rimLight)

  const figure = createFigure(scene)
  const controlMaterial = new THREE.MeshStandardMaterial({ color: 0x68a8bb, roughness: 0.66 })
  const figureSurfaces = []
  figure.group.traverse((object) => {
    if (object.isMesh) figureSurfaces.push([object, object.material])
  })
  const editor = createEditorHelpers(scene, figure.limbs)
  const handles = Object.fromEntries(editor.handles.map(handle => [handle.key, handle]))
  const hinges = Object.fromEntries(figure.limbs.map(limb => [limb.joint, limb]))
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.02, 30)
  const originalTouchAction = canvas.style.touchAction
  const originalCursor = canvas.style.cursor
  const controlsRoot = canvas.getRootNode()
  const controls = new OrbitControls(camera, canvas)
  controls.cursor.copy(CAMERA_CENTER)
  controls.maxTargetRadius = 3
  controls.minPolarAngle = Math.PI / 2 - MAX_ELEVATION
  controls.maxPolarAngle = Math.PI / 2 - MIN_ELEVATION
  controls.minZoom = MIN_ZOOM
  controls.maxZoom = MAX_ZOOM

  let poseId = 'relaxed'
  let viewId = 'front'
  let joints
  let headAngles
  let rig
  let activeJoint = 'leftKnee'
  let pinEnds = false
  let frame = null
  let notify = false
  let disposed = false
  let contextLost = false
  let drag = null
  const orbitCaptures = new Set()

  function getState() {
    return {
      version: 2, poseId, viewId,
      rig: { pelvis: [...rig.pelvis], torso: [...rig.torso], swivel: { ...rig.swivel } },
      camera: { position: camera.position.toArray(), target: controls.target.toArray(), zoom: camera.zoom },
      joints: Object.fromEntries(Object.entries(joints).map(([key, value]) => [key, [...value]])),
      head: [...headAngles], // [yaw, pitch] in radians relative to the torso
    }
  }

  function renderEditor() {
    const worldPerPixel = (camera.top - camera.bottom) / (camera.zoom * (canvas.clientHeight || height))
    for (const { object, center, color, key, joint } of editor.handles) {
      const selected = activeJoint === key
      object.scale.setScalar((selected ? 12 : joint ? 9.5 : 8) * worldPerPixel)
      center.material.color.setHex(selected ? 0xff842c : color)
      center.renderOrder = selected ? 12 : 10
      object.children[1].renderOrder = selected ? 13 : 11
      object.quaternion.copy(camera.quaternion)
    }
    renderer.render(scene, camera)
  }

  function scheduleRender(changed = false) {
    notify ||= changed
    if (frame !== null || disposed) return
    frame = win.requestAnimationFrame(() => {
      frame = null
      if (!contextLost) renderEditor()
      if (notify) {
        notify = false
        if (typeof onChange === 'function') onChange(getState())
      }
    })
  }

  function applyFigure() {
    const preset = POSE_PRESETS[poseId]
    updateFigure(figure, preset, joints, headAngles, rig)
    for (const limb of figure.limbs) {
      handles[limb.key].object.position.copy(limb.end.position)
      handles[limb.joint].object.position.copy(limb.hinge.position)
    }
    handles.pelvis.object.position.copy(figure.root.position)
    figure.root.localToWorld(handles.torso.object.position.set(0, 0.36, 0))
    figure.head.localToWorld(handles.head.object.position.set(0, 0.15, 0))
    editor.contact.position.x = rig.pelvis[0]
    editor.contact.position.z = rig.pelvis[2]
  }

  function applyCamera(position, target, zoom) {
    camera.position.copy(position)
    controls.target.copy(target)
    camera.zoom = zoom
    camera.updateProjectionMatrix()
    controls.update()
    camera.updateMatrixWorld()
  }

  function applyView(id) {
    const [azimuth, elevation] = VIEW_PRESETS[id].map(THREE.MathUtils.degToRad)
    const seated = poseId === 'seated'
    const target = new THREE.Vector3(0, seated ? 0.684 : poseId === 'arms-up' ? 1.015 : 0.912, seated ? 0.13 : 0)
    const position = new THREE.Vector3().setFromSphericalCoords(4.5, Math.PI / 2 - elevation, azimuth).add(target)
    applyCamera(position, target, seated ? 1.16 : 1)
    viewId = id
  }

  function applySize() {
    const aspect = width / height
    const halfHeight = Math.max(1.065, 0.58 / aspect)
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.right = halfHeight * aspect
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
  }

  function setPose(id) {
    if (disposed || typeof id !== 'string' || !Object.hasOwn(POSE_PRESETS, id)) return false
    finishDrag()
    poseId = id
    const preset = POSE_PRESETS[id]
    rig = presetRig(preset)
    joints = Object.fromEntries(Object.entries(preset.joints).map(([key, value]) => [key, [...value]]))
    headAngles = [...preset.head]
    applyFigure()
    if (viewId !== 'custom') applyView(viewId)
    scheduleRender(true)
    return true
  }

  function setView(id) {
    if (disposed || typeof id !== 'string' || !Object.hasOwn(VIEW_PRESETS, id)) return false
    finishDrag()
    applyView(id)
    scheduleRender(true)
    return true
  }

  function setSize(w, h) {
    if (disposed || !validSize(w, h)) return false
    if (w === width && h === height) return true
    finishDrag()
    width = w
    height = h
    applySize()
    scheduleRender()
    return true
  }

  function setState(state) {
    if (disposed || ![1, 2].includes(state?.version)) return false
    if (state.version === 2 && !isPhotoStudioRig(state.rig)) return false
    const { poseId: id, viewId: view, camera: savedCamera, joints: savedJoints, head } = state
    if (typeof id !== 'string' || !Object.hasOwn(POSE_PRESETS, id)) return false
    if (typeof view !== 'string' || (view !== 'custom' && !Object.hasOwn(VIEW_PRESETS, view))) return false
    if (!isTuple(head, 2, -YAW_LIMIT, YAW_LIMIT) || Math.abs(head[1]) > PITCH_LIMIT) return false
    if (!isTuple(savedCamera?.position, 3, -12, 12) || !isTuple(savedCamera.target, 3, -5, 5)) return false
    const { zoom } = savedCamera
    if (!Number.isFinite(zoom) || zoom < MIN_ZOOM || zoom > MAX_ZOOM) return false
    const position = new THREE.Vector3().fromArray(savedCamera.position)
    const target = new THREE.Vector3().fromArray(savedCamera.target)
    const offset = position.clone().sub(target)
    const distance = offset.length()
    if (distance < 0.4 || distance > 8 || target.distanceTo(CAMERA_CENTER) > 3.000001) return false
    const elevation = Math.asin(offset.y / distance)
    if (elevation < MIN_ELEVATION - 1e-6 || elevation > MAX_ELEVATION + 1e-6) return false

    const restoredJoints = {}
    for (const { key, arm } of figure.limbs) {
      const value = savedJoints?.[key]
      if (!isTuple(value, 3, -WORLD_LIMIT, WORLD_LIMIT) || value[1] < (arm ? 0 : MIN_ANKLE_Y)) return false
      restoredJoints[key] = [...value]
    }
    finishDrag()
    poseId = id
    joints = restoredJoints
    rig = state.version === 1 ? presetRig(POSE_PRESETS[id])
      : { pelvis: [...state.rig.pelvis], torso: [...state.rig.torso], swivel: { ...state.rig.swivel } }
    headAngles = [...head]
    applyFigure()
    applyCamera(position, target, zoom)
    viewId = view
    scheduleRender(true)
    return true
  }

  function selectJoint(key) {
    if (disposed || !handles[key]?.joint) return
    activeJoint = key
    scheduleRender()
    onSelect?.(key)
  }

  function setPinned(value) {
    finishDrag()
    pinEnds = !!value
  }

  // Hips carry the upper body. Hands follow the torso, while the feet keep
  // their floor targets as far as the two leg lengths allow.
  function moveBody(pelvis, torso) {
    const fromWorld = figure.root.matrix.clone().invert()
    rig.pelvis = pelvis.map((value, i) => clamp(value, ...PELVIS_LIMITS[i]))
    rig.torso = torso.map((value, i) => clamp(value, ...TORSO_LIMITS[i]))
    positionTorso(figure.root, POSE_PRESETS[poseId], rig)
    const change = figure.root.matrix.clone().multiply(fromWorld)
    for (const { key, arm } of figure.limbs) {
      if (!arm) continue
      const target = new THREE.Vector3().fromArray(joints[key]).applyMatrix4(change)
      target.clampScalar(-WORLD_LIMIT, WORLD_LIMIT)
      target.y = Math.max(0, target.y)
      joints[key] = target.toArray()
    }
  }

  function getAdjustments() {
    const limb = hinges[activeJoint]
    if (limb) {
      const [near, far] = reachLimits(limb)
      return [
        { label: '弯曲', min: Math.round(flexion(limb, far)), max: Math.round(flexion(limb, near)),
          value: Math.round(flexion(limb, limb.solved.reach)), unit: '°', disabled: pinEnds },
        { label: '转向', min: -180, max: 180, value: Math.round(rig.swivel[activeJoint]), unit: '°' },
      ]
    }
    const pelvis = activeJoint === 'pelvis'
    const labels = pelvis ? ['左右', '高度', '前后'] : ['前倾', '转身', '侧倾']
    const factor = pelvis ? 100 : 1
    return (pelvis ? PELVIS_LIMITS : TORSO_LIMITS).map(([min, max], i) => ({
      label: labels[i], min: min * factor, max: max * factor,
      value: Math.round(rig[activeJoint][i] * factor), unit: pelvis ? ' cm' : '°',
    }))
  }

  function adjustJoint(index, value) {
    if (disposed || !Number.isFinite(value)) return
    const field = getAdjustments()[index]
    if (!field || field.disabled) return
    finishDrag()
    value = clamp(value, field.min, field.max)
    const limb = hinges[activeJoint]
    if (limb) {
      if (index === 0) {
        const end = endpointForFlexion(limb, value)
        end.y = Math.max(limb.floor, end.y)
        joints[limb.key] = end.toArray()
      } else rig.swivel[activeJoint] = value
    } else {
      const next = [...rig[activeJoint]]
      next[index] = activeJoint === 'pelvis' ? value / 100 : value
      if (activeJoint === 'pelvis') moveBody(next, rig.torso)
      else moveBody(rig.pelvis, next)
    }
    applyFigure()
    scheduleRender(true)
  }

  function exportControlImage() {
    if (disposed) throw new Error('Pose Studio has been disposed.')
    if (contextLost || gl.isContextLost()) throw new Error('Pose Studio cannot export while its WebGL context is lost.')
    if (gl.drawingBufferWidth !== width || gl.drawingBufferHeight !== height) {
      throw new Error('Pose Studio could not allocate the requested PNG dimensions.')
    }
    try {
      editor.group.visible = false
      scene.background = exportBackground
      for (const [mesh] of figureSurfaces) mesh.material = controlMaterial
      renderer.render(scene, camera)
      const png = canvas.toDataURL('image/png')
      if (gl.isContextLost() || !png.startsWith('data:image/png;base64,')) throw new Error('Pose Studio could not encode the control image.')
      return png
    } finally {
      for (const [mesh, material] of figureSurfaces) mesh.material = material
      scene.background = editorBackground
      editor.group.visible = true
      scheduleRender()
    }
  }

  function isCustomPose() {
    const preset = POSE_PRESETS[poseId]
    return rig.torso.some(Boolean) || rig.pelvis.some((value, i) => value !== preset.root[i]) ||
      figure.limbs.some(({ key, joint }) => rig.swivel[joint] !== 0 ||
        joints[key].some((value, i) => Math.abs(value - preset.joints[key][i]) > 1e-5))
  }

  function getPosePrompt() {
    const preset = POSE_PRESETS[poseId]
    const offset = camera.position.clone().sub(controls.target)
    const angle = Math.abs(Math.atan2(offset.x, offset.z)) * 180 / Math.PI
    const angleText = angle < 20 ? 'front view' : angle < 70 ? 'three-quarter front view' : angle < 110 ? 'side view' : angle < 160 ? 'three-quarter rear view' : 'back view'
    const elevation = Math.asin(offset.y / offset.length()) * 180 / Math.PI
    const view = elevation > 23 ? `high angle, ${angleText}` : elevation < -11 ? `low angle, ${angleText}` : angleText
    const [yaw, pitch] = headAngles
    const gaze = [Math.abs(yaw) > 0.2 && `head turned ${yaw > 0 ? 'left' : 'right'}`,
      Math.abs(pitch) > 0.15 && `head tilted ${pitch > 0 ? 'down' : 'up'}`].filter(Boolean)
    let pose = preset.prompt
    if (isCustomPose()) {
      const positions = figure.limbs.map(limb => {
        const { side, arm, base, end, solved } = limb
        const name = side === 1 ? 'left' : 'right'
        const point = end.position.clone()
        const frame = arm ? figure.root : figure.hips
        frame.worldToLocal(point)
        const bend = flexion(limb, solved.reach)
        const joint = arm ? 'elbow' : 'knee'
        const hinge = frame.worldToLocal(solved.hinge.clone())
        const description = bend > 30 ? `, ${name} ${joint} ${bend > 105 ? 'deeply ' : ''}bent` : ''
        const lifted = !arm && hinge.y > base.y - 0.10 && end.position.y > 0.22
        if (arm) {
          const height = point.y > base.y + 0.13 ? 'raised' : point.y > base.y - 0.16 ? 'near shoulder level' : 'lowered'
          const reach = point.z > 0.15 ? ' forward' : point.z < -0.14 ? ' back' : ''
          return `${name} hand ${height}${reach}${description}`
        }
        const reach = point.z > 0.16 ? ' forward' : point.z < -0.15 ? ' back' : ''
        return `${name} foot ${end.position.y > 0.16 ? 'lifted' : 'near the ground'}${reach}${description}${lifted ? ', ' + name + ' knee raised' : ''}`
      })
      const [lean, turn, tilt] = rig.torso
      const posture = poseId === 'seated' ? 'sitting on a simple stool' : rig.pelvis[1] < 0.75 ? 'squatting' : 'standing'
      pose = [posture, Math.abs(lean) > 10 && (lean > 0 ? 'leaning forward' : 'leaning back'),
        Math.abs(turn) > 15 && 'torso twisted', Math.abs(tilt) > 10 && 'leaning sideways', ...positions].filter(Boolean).join(', ')
    }
    return [pose, ...gaze, view].join(', ')
  }

  const pointer = new THREE.Vector2()
  const projected = new THREE.Vector3()
  const raycaster = new THREE.Raycaster()
  const intersection = new THREE.Vector3()

  function setPointer(event, rect) {
    if (!rect.width || !rect.height) return false
    pointer.set((event.clientX - rect.left) * 2 / rect.width - 1, 1 - (event.clientY - rect.top) * 2 / rect.height)
    return true
  }

  function pickHandle(rect, radius) {
    let closest = null
    let best = radius ** 2
    for (const handle of editor.handles) {
      projected.copy(handle.object.position).project(camera)
      if (Math.abs(projected.z) > 1) continue
      const distance = ((pointer.x - projected.x) * rect.width / 2) ** 2 + ((pointer.y - projected.y) * rect.height / 2) ** 2
      // From the side both knees may project onto the same pixel. The chip
      // selection takes precedence only inside the highlighted handle.
      if (handle.key === activeJoint && distance <= 10 ** 2) return handle
      if (distance < best || (distance === best && closest && projected.z < closest.depth)) {
        closest = { ...handle, depth: projected.z }
        best = distance
      }
    }
    return closest
  }

  function pointerDown(event) {
    if (drag || orbitCaptures.size || !event.isPrimary || event.button !== 0 || !controls.enabled || contextLost) return
    const rect = canvas.getBoundingClientRect()
    if (!setPointer(event, rect)) return
    const handle = pickHandle(rect, event.pointerType === 'touch' ? 24 : 16)
    if (!handle) return
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()), handle.object.position)
    raycaster.setFromCamera(pointer, camera)
    if (!raycaster.ray.intersectPlane(plane, intersection)) return
    if (handle.joint) selectJoint(handle.key)
    canvas.setPointerCapture(event.pointerId)
    drag = {
      id: event.pointerId, key: handle.key, plane, offset: handle.object.position.clone().sub(intersection),
      initial: hinges[handle.key]?.solved, torso: [...rig.torso],
      x: event.clientX, y: event.clientY, yaw: headAngles[0], pitch: headAngles[1],
    }
    controls.enabled = false
    canvas.style.cursor = 'grabbing'
    event.preventDefault()
    event.stopImmediatePropagation()
  }

  function trackOrbitCapture(event) {
    if (canvas.hasPointerCapture(event.pointerId)) orbitCaptures.add(event.pointerId)
  }

  function pointerMove(event) {
    const rect = canvas.getBoundingClientRect()
    if (!setPointer(event, rect)) return
    if (!drag) {
      if (event.pointerType === 'mouse') canvas.style.cursor = pickHandle(rect, 16) ? 'grab' : originalCursor
      return
    }
    if (event.pointerId !== drag.id) return
    if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 2) return
    drag.moved = true
    if (drag.key === 'head') {
      const speed = Math.PI / Math.max(180, rect.height)
      headAngles[0] = clamp(drag.yaw + (event.clientX - drag.x) * speed, -YAW_LIMIT, YAW_LIMIT)
      headAngles[1] = clamp(drag.pitch + (event.clientY - drag.y) * speed, -PITCH_LIMIT, PITCH_LIMIT)
    } else if (drag.key === 'torso') {
      const speed = 200 / Math.max(200, rect.height)
      const [pitch, yaw, roll] = drag.torso
      moveBody(rig.pelvis, [pitch + (event.clientY - drag.y) * speed, yaw + (event.clientX - drag.x) * speed, roll])
    } else {
      raycaster.setFromCamera(pointer, camera)
      if (!raycaster.ray.intersectPlane(drag.plane, intersection)) return
      intersection.add(drag.offset).clampScalar(-WORLD_LIMIT, WORLD_LIMIT)
      if (drag.key === 'pelvis') {
        moveBody(intersection.toArray(), rig.torso)
      } else if (drag.initial) {
        if (pinEnds) {
          rig.swivel[drag.key] = pinnedSwivel(drag.initial, intersection, drag.plane.normal)
        } else {
          const limb = hinges[drag.key]
          const { end, swivel } = dragHinge(limb, drag.initial, intersection, drag.plane.normal)
          joints[limb.key] = end.toArray()
          rig.swivel[drag.key] = swivel
        }
      } else {
        intersection.y = Math.max(intersection.y, drag.key.endsWith('Ankle') ? MIN_ANKLE_Y : 0)
        joints[drag.key] = intersection.toArray()
      }
    }
    applyFigure()
    scheduleRender(true)
  }

  function finishDrag() {
    if (!drag) return
    const { id } = drag
    drag = null
    controls.enabled = true
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
    canvas.style.cursor = originalCursor
  }

  function pointerEnd(event) {
    orbitCaptures.delete(event.pointerId)
    if (event.pointerId !== drag?.id) return
    if (event.type === 'pointercancel') event.stopImmediatePropagation()
    finishDrag()
  }

  function orbitChanged() {
    camera.updateMatrixWorld()
    viewId = 'custom'
    scheduleRender(true)
  }

  function loseContext(event) {
    event.preventDefault()
    contextLost = true
    finishDrag()
  }

  function restoreContext() {
    contextLost = false
    scheduleRender()
  }

  const listeners = [
    ['pointerdown', pointerDown, true], ['pointerdown', trackOrbitCapture], ['pointermove', pointerMove],
    ['pointerup', pointerEnd], ['pointercancel', pointerEnd, true], ['lostpointercapture', pointerEnd],
    ['webglcontextlost', loseContext], ['webglcontextrestored', restoreContext],
  ]
  const observer = typeof win.ResizeObserver === 'function' ? new win.ResizeObserver(() => scheduleRender()) : null

  function dispose() {
    if (disposed) return
    disposed = true
    finishDrag()
    if (frame !== null) win.cancelAnimationFrame(frame)
    observer?.disconnect()
    for (const [event, listener, capture] of listeners) canvas.removeEventListener(event, listener, capture)
    controls.removeEventListener('change', orbitChanged)
    controls.dispose()
    // Three r185 disconnects from the canvas's current root and leaves any pending Ctrl keyup listener.
    controlsRoot.removeEventListener('keydown', controls._interceptControlDown, true)
    controlsRoot.removeEventListener('keyup', controls._interceptControlUp, true)
    for (const id of orbitCaptures) {
      if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
    }
    orbitCaptures.clear()
    canvas.style.touchAction = originalTouchAction
    canvas.style.cursor = originalCursor
    const resources = new Set()
    scene.traverse(({ geometry, material }) => {
      if (geometry) resources.add(geometry)
      if (material) resources.add(material)
    })
    for (const resource of resources) resource.dispose()
    controlMaterial.dispose()
    renderer.dispose()
  }

  try {
    applySize()
    setPose(poseId)
    notify = false
    renderEditor()
    for (const [event, listener, capture] of listeners) canvas.addEventListener(event, listener, capture)
    controls.addEventListener('change', orbitChanged)
    observer?.observe(canvas)
  } catch (cause) {
    dispose()
    throw new Error('Pose Studio failed to render its initial frame.', { cause })
  }

  return { setPose, setView, setSize, getState, setState, exportControlImage, dispose, getPosePrompt,
    selectJoint, setPinned, getAdjustments, adjustJoint, isCustomPose }
}
