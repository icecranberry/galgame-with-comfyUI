export function packIdlePose(seconds, amount = 1) {
  const time = seconds * 0.75, idle = 0.5 * amount
  return {
    yaw: Math.sin(time * 0.85) * 0.56 * idle,
    pitch: (Math.cos(time * 0.6) * 0.09 - 0.03) * idle,
    roll: (0.055 + Math.sin(time * 0.69) * 0.035) * idle,
    bob: Math.sin(time * 0.81) * 0.045 * idle,
  }
}
