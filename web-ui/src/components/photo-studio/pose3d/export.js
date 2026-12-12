import { createPoseStudio } from './scene.js'

export function capturePose3D(studio, width, height) {
  const state = studio.getState()
  const controlImage = studio.exportControlImage()
  const posePrompt = studio.getPosePrompt()
  return { state, controlImage, posePrompt, width, height, strength: 1 }
}

export async function renderPose3D(state, width, height) {
  const canvas = document.createElement('canvas')
  const studio = createPoseStudio(canvas, { width, height })
  try {
    if (!studio.setState(state)) throw new Error('无法恢复 3D 姿势，姿势数据无效。')
    return capturePose3D(studio, width, height)
  } finally {
    studio.dispose()
  }
}
