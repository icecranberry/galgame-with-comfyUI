// Pose Studio v2. Coordinates are metres, angles are degrees relative to the preset.
export const HINGES = ['leftKnee', 'rightKnee', 'leftElbow', 'rightElbow'];
export const PELVIS_LIMITS = [[-0.6, 0.6], [0.32, 1.04], [-0.6, 0.6]];
export const TORSO_LIMITS = [[-40, 65], [-75, 75], [-40, 40]];

function matchesKeys(value, keys) {
  return value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
}

function withinLimits(value, limits) {
  return Array.isArray(value) && value.length === limits.length && limits.every(([min, max], i) =>
    Number.isFinite(value[i]) && value[i] >= min && value[i] <= max);
}

export function isPhotoStudioRig(rig) {
  return matchesKeys(rig, ['pelvis', 'torso', 'swivel'])
    && withinLimits(rig.pelvis, PELVIS_LIMITS) && withinLimits(rig.torso, TORSO_LIMITS)
    && matchesKeys(rig.swivel, HINGES)
    && HINGES.every(key => Number.isFinite(rig.swivel[key]) && Math.abs(rig.swivel[key]) <= 180);
}
