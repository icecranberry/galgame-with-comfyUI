<script setup>
import { onMounted, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { ReLifeShrineScene } from './ReLifeShrineScene.js'
import FortuneSlips from './FortuneSlips.vue'
import PrintedTrayWeights from './PrintedTrayWeights.vue'
import { STATS } from './engine.js'
const props = defineProps({
  phase: String,
  projectorOnly: Boolean,
  offered: Array,
  selected: Array,
  allocation: Object,
  pointsLeft: Number,
  dealt: Boolean,
  locked: Boolean,
  speed: Number,
  playbackSpeed: Number,
  playbackLocked: Boolean,
  curtain: Boolean,
  frameKey: String,
  filmStatus: String,
  filmSrc: String,
  audio: Object
})
const emit = defineEmits(['ready', 'pick', 'shake', 'weight', 'preview', 'arrange', 'landed', 'playback'])
const host = ref(null),
  unavailable = ref(false)
const landed = ref(false),
  slips = ref(null),
  rackTalents = shallowRef(null)
let scene, shakeStart, startupFrame
const trayLabels = {}
const playbackActions = ['pause', 'speed']
const playbackKeys = {}
function placePlaybackKey(action, box) {
  const key = playbackKeys[action]
  if (!key) return
  const style = box
    ? `--key-x:${box.x}px; --key-y:${box.y}px; --key-width:${box.width}px; --key-height:${box.height}px; --key-visibility:visible;`
    : ''
  if (key.getAttribute('style') !== style) key.setAttribute('style', style)
}
function pressPlayback(action) {
  if (props.playbackLocked) return
  if (scene) scene.pressPlayback(action)
  else emit('playback', action)
}
function placeTrayLabel(key, x, y, visible) {
  const label = trayLabels[key]
  if (!label) return
  const visibility = visible ? 'visible' : 'hidden'
  if (label.style.getPropertyValue('--tray-visibility') !== visibility) label.style.setProperty('--tray-visibility', visibility)
  if (!visible) return
  if (label.style.getPropertyValue('--tray-x') !== x + 'px') label.style.setProperty('--tray-x', x + 'px')
  if (label.style.getPropertyValue('--tray-y') !== y + 'px') label.style.setProperty('--tray-y', y + 'px')
}
function adjustTray(key, delta) {
  if (props.locked || props.phase !== 'weights') return
  if (delta === 1 ? props.pointsLeft <= 0 : !props.allocation[key]) return
  emit('weight', key, delta)
}
function revealSlips(ordered) {
  if (landed.value) return
  rackTalents.value = ordered || rackTalents.value || props.offered
  landed.value = true
  emit('landed')
  syncSelection()
}
function syncSelection() {
  scene?.select(props.selected?.[0])
}
function inspectSlip(id) {
  scene?.highlightSlip(id)
  if (id) props.audio.play('paper_flip')
}
function startPrintedShake(event) {
  if (!event.isPrimary || event.button !== 0) return
  shakeStart = { id: event.pointerId, y: event.clientY, moved: false }
  event.currentTarget.setPointerCapture(event.pointerId)
}
function movePrintedShake(event) {
  if (shakeStart?.id === event.pointerId && Math.abs(event.clientY - shakeStart.y) > 18) {
    shakeStart.moved = true
  }
}
function finishPrintedShake(event) {
  if (shakeStart?.id !== event.pointerId) return
  const moved = shakeStart.moved
  shakeStart = null
  // Keep the shaker under the finger through release so the gesture cannot select a newly dealt slip.
  if (moved) emit('shake')
}
function showPrintedTable() {
  const interrupted = !!scene && props.dealt
  unavailable.value = true
  scene?.dispose()
  scene = null
  if (interrupted && props.offered?.length) revealSlips()
  else syncDeal(props.phase !== 'draw')
  emit('ready')
}
function syncDeal(instant = false) {
  if (!props.dealt) {
    rackTalents.value = null
    landed.value = false
    return scene?.cancelShake()
  }
  if (!props.offered?.length) return scene?.beginShake()
  if (!scene) {
    rackTalents.value = props.offered
    if (instant) revealSlips()
    return
  }
  scene.deal(props.offered, instant)
  syncSelection()
}
function mountScene() {
  try {
    scene = new ReLifeShrineScene(host.value, {
      audio: props.audio,
      projectorOnly: props.projectorOnly,
      onFirstFrame: () => emit('ready'),
      onUnavailable: showPrintedTable,
      onPick: (id, input) => slips.value?.activate(id, input),
      onInspect: (id) => slips.value?.inspect(id),
      onSlipLayout: (id, box) => slips.value?.project(id, box),
      onShake: () => emit('shake'),
      onWeight: adjustTray,
      onPlayback: (action) => emit('playback', action),
      onPlaybackLayout: placePlaybackKey,
      onTrayLayout: placeTrayLabel,
      onPreview: () => emit('preview'),
      onArrange: () => emit('arrange'),
      onLanded: revealSlips
    })
    scene.setPhase(props.phase)
    syncDeal(props.phase !== 'draw')
    scene.setWeights(props.allocation)
    scene.setSpeed(props.speed)
    if (props.phase === 'film') scene.setPlayback(props.playbackSpeed, props.playbackLocked)
    scene.setCurtain(props.curtain)
    if (props.frameKey) scene.film(props.frameKey, props.filmSrc, props.filmStatus)
  } catch {
    showPrintedTable()
  }
}
onMounted(() => {
  // Paint the loading status before synchronous WebGL setup can block the next frame.
  startupFrame = requestAnimationFrame(() => {
    startupFrame = requestAnimationFrame(mountScene)
  })
})
watch([() => props.dealt, () => props.offered?.length], () => syncDeal())
watch(
  () => props.phase,
  (p) => scene?.setPhase(p)
)
watch(() => props.selected, syncSelection, { deep: true })
watch(
  () => props.allocation,
  (a) => scene ? scene.setWeights(a) : props.audio.play('weight_drop'),
  { deep: true }
)
watch(
  () => props.speed,
  (n) => scene?.setSpeed(n)
)
watch([() => props.playbackSpeed, () => props.playbackLocked], ([speed, locked]) => {
  if (props.phase === 'film') scene?.setPlayback(speed, locked)
})
watch(
  () => props.curtain,
  (ended) => scene?.setCurtain(ended)
)
watch(
  () => [props.frameKey, props.filmSrc, props.filmStatus],
  ([key, src, status]) => scene?.film(key, src, status)
)
onBeforeUnmount(() => {
  cancelAnimationFrame(startupFrame)
  scene?.dispose()
  scene = null
})
</script>
<template>
  <div
    ref="host"
    class="shrine"
    :class="{ 'flat-stage': unavailable }"
    :data-phase="phase"
    :data-shaking="dealt && !landed"
    role="group"
    @pointerdown.self="unavailable && slips?.inspect(null)"
    :aria-label="phase === 'draw' ? '御神签筒与定命木签' : phase === 'weights' ? '四象配重盘' : '胶片卷轴台'"
  >
    <div v-if="phase === 'weights'" :class="unavailable ? 'flat-trays' : 'tray-readings'">
      <div
        v-for="(n, k) in allocation"
        :key="k"
        class="tray-station"
        :data-stat="k"
        :ref="el => { trayLabels[k] = el }"
        role="group"
        :aria-label="STATS[k] + '秤盘'"
      >
        <template v-if="unavailable">
          <button class="printed-pan" type="button" tabindex="-1" aria-hidden="true"
            :disabled="locked || !pointsLeft" @click="adjustTray(k, 1)" />
          <PrintedTrayWeights :count="n" :label="STATS[k]" :locked="locked" @take="adjustTray(k, -1)" />
        </template>
        <span class="tray-total">{{ n }}</span>
      </div>
    </div>
    <FortuneSlips
      v-else-if="phase === 'draw' && (landed || unavailable)"
      :key="unavailable ? 'printed-slips' : 'projected-slips'"
      ref="slips"
      :talents="rackTalents || []"
      :selected="selected"
      :printed="unavailable"
      :dealing="unavailable && !!rackTalents && !landed"
      :locked="locked || !landed"
      @clack="audio.play('wood_clack')"
      @arrange="emit('arrange')"
      @landed="revealSlips()"
      @pick="(id) => emit('pick', id)"
      @highlight="inspectSlip"
    >
      <button v-if="unavailable && !dealt" class="flat-shaker" aria-label="摇动御神签筒"
        @pointerdown="startPrintedShake" @pointermove="movePrintedShake"
        @pointerup="finishPrintedShake" @pointercancel="shakeStart = null" @click="emit('shake')" />
    </FortuneSlips>
    <button v-else-if="unavailable && phase === 'film' && filmSrc" class="flat-film" @click="emit('preview')">
      <img :src="filmSrc" alt="人生定格" />
    </button>
    <div v-if="phase === 'film'" class="film-playback" :class="unavailable ? 'is-printed' : 'is-projected'"
      role="group" aria-label="推演控制">
      <button v-for="action in playbackActions" :key="action" :ref="el => { playbackKeys[action] = el }"
        type="button" class="film-playback-key" :data-action="action" :disabled="playbackLocked"
        :data-active="action === 'pause' && playbackSpeed === 0"
        :aria-label="action === 'speed' ? '倍速' : undefined"
        :aria-pressed="action === 'speed' ? playbackSpeed === 3 : undefined" @click="pressPlayback(action)">
        {{ action === 'pause' ? (playbackSpeed ? '暂停' : '继续') : (playbackSpeed === 3 ? '常速' : '倍速') }}
      </button>
    </div>
  </div>
</template>
