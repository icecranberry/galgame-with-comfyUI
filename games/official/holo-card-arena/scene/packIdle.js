export function packIdlePose(seconds, amount = 1) {
  const time = seconds * 0.75
  return {
    // Stagger the turns so the pack keeps floating as it changes direction.
    yaw: Math.sin(time * 0.85 - 0.55) * 0.28 * amount,
    pitch: (Math.cos(time * 0.6) * 0.045 - 0.015) * amount,
    roll: (0.0275 + Math.sin(time * 0.69) * 0.032) * amount,
    bob: Math.sin(time * 1.1) * 0.078 * amount,
  }
}
