import { onBeforeUnmount, ref, watch } from 'vue'

// 开合为真书录音，换本与翻页沿用原混音。每段 400ms，来源见 life-journal.LICENSE.txt。
const url = new URL('../assets/sounds/life-journal.wav', import.meta.url).href
const offsets = { open: 0, close: 0.4, slide: 0.8, page: 1.2 }
const preference = 'linshe_life_journal_sound'

export function useLifeJournalSounds() {
  const soundEnabled = ref(true)
  try { soundEnabled.value = localStorage.getItem(preference) !== 'off' } catch { /* 仅在本页保留 */ }
  let context, recording, playing
  let request = 0

  // 在头像或翻月手势内解锁，等相应数据到达才播放。
  function prepareSound() {
    if (!soundEnabled.value || document.hidden) return
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      context ??= new AudioContext()
      if (context.state !== 'running') context.resume().catch(() => {})
      recording ??= fetch(url)
        .then(response => response.arrayBuffer())
        .then(bytes => context.decodeAudioData(bytes))
        .catch(() => { recording = null })
    } catch { /* 设备不支持音频时仍可正常阅读。 */ }
  }

  function stopSound() {
    if (!playing) return
    const now = context.currentTime
    playing.gain.gain.setTargetAtTime(0, now, 0.004)
    playing.source.stop(now + 0.02)
    playing = null
  }

  async function playSound(action, direction = 0) {
    if (!soundEnabled.value || document.hidden) return
    const token = ++request
    const started = performance.now()
    prepareSound()
    try {
      const buffer = await recording
      if (!buffer || token !== request || document.hidden || context.state !== 'running') return
      // 不补播已经错过动作的声音，快速换本时淡出上一声。
      if (performance.now() - started > 120) return
      stopSound()
      const start = context.currentTime
      const source = context.createBufferSource()
      source.buffer = buffer
      const gain = context.createGain()
      gain.gain.value = 0.3
      source.connect(gain)
      if (direction && context.createStereoPanner) {
        const pan = context.createStereoPanner()
        const width = action === 'slide' ? 0.46 : 0.16
        pan.pan.setValueAtTime(direction * width, start)
        pan.pan.linearRampToValueAtTime(-direction * width, start + 0.23)
        gain.connect(pan).connect(context.destination)
      } else gain.connect(context.destination)
      source.onended = () => {
        if (playing?.source === source) playing = null
      }
      source.start(start, offsets[action], 0.4)
      playing = { source, gain }
    } catch { /* 音效播放失败不影响手账切换。 */ }
  }

  watch(soundEnabled, enabled => {
    if (!enabled) {
      ++request
      stopSound()
    }
    try { localStorage.setItem(preference, enabled ? 'on' : 'off') } catch { /* 存储受限 */ }
  })
  onBeforeUnmount(() => {
    ++request
    context?.close().catch(() => {})
  })
  return { soundEnabled, prepareSound, playSound }
}
