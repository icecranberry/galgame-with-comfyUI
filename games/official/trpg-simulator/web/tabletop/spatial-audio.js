// The original media element owns playback and volume. This optional audio
// graph only changes spatial color, so existing Sound controls keep working.
let context, impulse;
function roomImpulse(ctx) {
  if (impulse) return impulse;
  const length = Math.floor(ctx.sampleRate * 1.65);
  impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let i = 0; i < 2; i++) {
    const samples = impulse.getChannelData(i);
    for (let j = Math.round(ctx.sampleRate * .022); j < length; j++) {
      samples[j] = (Math.random() * 2 - 1) * (1 - j / length) ** 4;
    }
  }
  return impulse;
}

export function resumeSpatialAudio() {
  if (context?.state === 'suspended') context.resume().catch(() => {});
}

export function spatialize(sound, mix) {
  if (!window.AudioContext) return;
  let graph = sound.spatial;
  if (!graph) {
    try {
      const ctx = context ??= new AudioContext();
      resumeSpatialAudio();
      const pan = ctx.createStereoPanner();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.Q.value = -.7;
      const input = ctx.createMediaElementSource(sound.audio);
      input.connect(filter).connect(pan).connect(ctx.destination);
      graph = sound.spatial = { input, pan, filter, ctx };
    } catch {
      return;
    }
  }
  const { ctx, filter, pan } = graph;
  if (mix.reverb && !graph.wet) {
    graph.room = ctx.createConvolver();
    graph.room.buffer = roomImpulse(ctx);
    graph.wet = ctx.createGain();
    graph.wet.gain.value = 0;
    filter.connect(graph.room).connect(graph.wet).connect(ctx.destination);
  }
  function ramp(param, value) {
    if (!graph.previous) param.value = value;
    else param.setTargetAtTime(value, ctx.currentTime, .045);
  }
  if (graph.previous?.pan !== mix.pan) ramp(pan.pan, mix.pan);
  if (graph.previous?.frequency !== mix.frequency) ramp(filter.frequency, Math.min(mix.frequency, ctx.sampleRate * .49));
  if (graph.wet && graph.previous?.reverb !== mix.reverb) ramp(graph.wet.gain, mix.reverb);
  graph.previous = mix;
}

export function releaseSpatialAudio(sound) {
  if (!sound?.spatial) return;
  const { input, filter, pan, room, wet } = sound.spatial;
  for (const node of [input, filter, pan, room, wet]) node?.disconnect();
  sound.spatial = null;
}
