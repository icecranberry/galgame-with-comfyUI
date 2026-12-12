// Metres in world space, with +Y up and +Z forward. Left is the figure's left (+X).
export const POSE_PRESETS = {
  relaxed: {
    root: [0, 0.924, 0], rotation: [0, 0, 0], head: [0, 0],
    joints: {
      leftWrist: [0.245, 0.858, 0.025], rightWrist: [-0.245, 0.858, 0.025],
      leftAnkle: [0.112, 0.08, 0.016], rightAnkle: [-0.112, 0.08, 0.016],
    },
    prompt: 'standing upright with both arms relaxed at the sides and feet slightly apart',
  },
  wave: {
    root: [0.018, 0.921, 0], rotation: [0, -0.06, -0.045], head: [-0.13, -0.04],
    joints: {
      leftWrist: [0.264, 0.875, 0.045], rightWrist: [-0.395, 1.584, 0.107],
      leftAnkle: [0.132, 0.08, 0.04], rightAnkle: [-0.101, 0.08, -0.025],
    },
    poles: { rightWrist: [-0.86, -0.67, -0.12] },
    prompt: 'standing and waving with the right hand raised beside the head, left arm relaxed at the side',
  },
  seated: {
    root: [0, 0.535, -0.08], rotation: [0.13, 0, 0], head: [0.1, 0.07],
    joints: {
      leftWrist: [0.158, 0.555, 0.27], rightWrist: [-0.156, 0.55, 0.263],
      leftAnkle: [0.151, 0.08, 0.353], rightAnkle: [-0.148, 0.08, 0.321],
    },
    prompt: 'sitting upright on a simple stool, both knees bent forward and both feet planted, hands resting on the thighs',
  },
  'arms-up': {
    root: [0, 0.925, 0], rotation: [-0.05, 0, 0.015], head: [0.03, -0.13],
    joints: {
      leftWrist: [0.263, 1.845, 0.015], rightWrist: [-0.258, 1.843, 0.055],
      leftAnkle: [0.144, 0.08, 0.025], rightAnkle: [-0.131, 0.08, 0.005],
    },
    poles: { leftWrist: [1, 0, -0.25], rightWrist: [-1, 0, -0.25] },
    prompt: 'standing with both arms extended overhead in a narrow V and feet apart',
  },
  step: {
    root: [0.014, 0.891, 0.02], rotation: [0.075, -0.13, 0.036], head: [0.12, -0.025],
    joints: {
      leftWrist: [0.272, 0.846, -0.12], rightWrist: [-0.221, 0.916, 0.224],
      leftAnkle: [0.122, 0.08, 0.286], rightAnkle: [-0.115, 0.114, -0.282],
    },
    footPitch: { rightAnkle: 0.24 },
    prompt: 'mid-step with the left foot forward and the right heel lifted, right arm swinging forward',
  },
}

// Azimuth and elevation in degrees, with azimuth zero on +Z.
export const VIEW_PRESETS = {
  front: [0, 0],
  'three-quarter': [38, 8],
  side: [90, 0],
  back: [180, 0],
  high: [24, 38],
  low: [24, -17],
}
