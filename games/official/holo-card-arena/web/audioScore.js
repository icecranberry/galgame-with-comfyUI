/* Sixteenth-note score. All stems share the same 112 BPM, 16-bar transport. */
window.HoloScore = (() => {
  // Bass and Rhodes voicings: Fm9, DbMaj7, Bbm9, C7alt.
  const chords = [
    [41, 56, 60, 63, 67],
    [37, 53, 56, 60, 65],
    [34, 49, 53, 56, 60],
    [36, 52, 58, 61, 68],
  ]
  const progression = [0, 0, 1, 1, 2, 2, 3, 3, 0, 1, 2, 3, 1, 2, 3, 3]
  const frequency = (midi) => 440 * 2 ** ((midi - 69) / 12)
  const beat = 60 / 112
  function step(index, t, { note, air }, layers) {
    const pos = index % 16,
      bar = Math.floor(index / 16) % 16
    const [root, ...keys] = chords[progression[bar]]
    const swing = pos % 2 ? 0.014 : 0
    if ([0, 7, 10].includes(pos)) {
      keys.forEach((key, i) => {
        const hz = frequency(key)
        note(hz, t + i * 0.009, pos === 0 ? 0.85 : 0.44, 0.07, 'triangle', hz, layers.base, 1750)
        note(hz * 2.002, t + i * 0.009, 0.15, 0.021, 'sine', hz * 2, layers.base)
      })
    }
    if (pos === 0 || pos === 8) {
      note(frequency(root), t, 0.56, 0.22, 'sine', frequency(root), layers.base)
      if (!pos)
        for (const key of keys.slice(1)) {
          note(
            frequency(key + 12),
            t,
            beat * 3.7,
            0.024,
            'sine',
            frequency(key + 12) * 1.002,
            layers.base,
            2300,
            0.23,
          )
        }
    }
    if (pos % 4 === 2) air(t, 0.062, 7300, 0.056, 0.71, 'highpass', layers.base)
    if (layers.pack && (pos % 4 !== 0 || bar >= 8)) {
      const hz = frequency(keys[[0, 2, 1, 3, 2, 0, 3, 1][pos % 8]] + (pos % 4 === 3 ? 12 : 0))
      note(hz, t + swing, 0.145, 0.073, 'sine', hz, layers.pack)
      note(hz * 2.005, t + swing, 0.045, 0.021, 'triangle', hz * 2, layers.pack)
    }
    if (layers.arena) {
      if ([0, 6, 8, 11].includes(pos)) {
        note(127, t, 0.16, 0.4, 'sine', 43, layers.arena)
        air(t, 0.016, 1450, 0.16, 0.32, 'lowpass', layers.arena)
      }
      if (pos === 4 || pos === 12) {
        air(t, 0.13, 3100, 0.25, 0.54, 'bandpass', layers.arena)
        note(192, t, 0.085, 0.13, 'triangle', 110, layers.arena)
      }
      if (pos % 2 === 0 || pos === 15)
        air(t + swing, pos === 14 ? 0.11 : 0.035, 7900, 0.095, 0.7, 'highpass', layers.arena)
      if ([0, 3, 6, 9, 11, 14].includes(pos)) {
        const hz = frequency(root + (pos === 11 ? 7 : pos === 14 ? 12 : 0))
        note(hz, t + swing, 0.19, 0.22, 'triangle', hz, layers.arena, 1200)
      }
      if ([2, 5, 9, 14].includes(pos)) {
        const hz = frequency(keys[(bar + (pos >> 2)) % 4] + 12)
        note(hz, t + swing, 0.3, 0.075, 'triangle', hz, layers.arena, 2700)
      }
    }
    if (layers.tension && pos % 4 !== 0) {
      const hz = frequency(keys[pos % 4] + 12)
      note(hz, t + swing, 0.065, 0.085, 'triangle', hz * 0.99, layers.tension, 3300)
    }
  }
  return { step, interval: beat / 4 }
})()
