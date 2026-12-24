import * as T from 'three'

const animations = new WeakMap()
const bakedAnimations = new WeakMap()

// Only the merged meshes are stationary. Joint mounts, steam and crowns
// stay on the live layer even when the building itself is cached.
export const SCENERY_LAYER = 1

export function setSceneryLayer(group, fixed) {
  for (const child of group.children) {
    if (child.isMesh) child.layers.set(fixed ? SCENERY_LAYER : 0)
  }
}

// A pivot is placed at the actual hinge, spindle or suspension point of the model.
export function movingPart(parent, x, y, z, pose) {
  const joint = new T.Group()
  joint.position.set(x, y, z)
  parent.add(joint)
  animations.set(joint, pose)
  return joint
}

// Merge static pieces by material across the board. Only the small moving assemblies
// retain an independent transform; their own paint/glass meshes are also merged.
export function bakeMiniatures(a, group) {
  group.updateWorldMatrix(true, true)
  const inverse = group.matrixWorld.clone().invert()
  const joints = []
  group.traverse((node) => {
    if (animations.has(node)) joints.push(node)
  })
  const rigs = joints.map((joint) => {
    const mount = new T.Group()
    mount.matrix.multiplyMatrices(inverse, joint.parent.matrixWorld)
    mount.matrixAutoUpdate = false
    const pose = animations.get(joint)
    a.bake(joint)
    mount.add(joint)
    return { joint, mount, pose }
  })
  a.bake(group)
  setSceneryLayer(group, true)
  for (const rig of rigs) group.add(rig.mount)
  bakedAnimations.set(group, rigs)
  updateMiniatures(group, 0)
}

export function updateMiniatures(group, timeMs) {
  const rigs = bakedAnimations.get(group)
  if (!rigs) return
  for (const { joint, pose } of rigs) pose(joint, timeMs * 0.001)
}
