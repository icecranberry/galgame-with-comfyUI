<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { ReLifeShrineScene } from './ReLifeShrineScene.js'
import { STATS } from './engine.js'
const props = defineProps({
  phase: String,
  offered: Array,
  selected: Array,
  allocation: Object,
  dealt: Boolean,
  speed: Number,
  frameKey: String,
  filmSrc: String,
  audio: Object
})
const emit = defineEmits(['pick', 'shake', 'weight', 'preview', 'landed'])
const host = ref(null),
  unavailable = ref(false)
let scene
let shakeStart
let slipPress
let lastTouchPick
function startSlipPress(event) {
  if (event.pointerType === 'touch' && event.isPrimary) {
    slipPress = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }
}
function endSlipPress(event, id) {
  if (slipPress?.id !== event.pointerId) return
  const distance = Math.hypot(event.clientX - slipPress.x, event.clientY - slipPress.y)
  slipPress = null
  if (distance > 12) return
  lastTouchPick = { id, time: performance.now() }
  emit('pick', id)
}
function clickSlip(event, id) {
  // Touch release remains responsive immediately after a drag. Ignore only its compatibility click.
  const afterTouch = lastTouchPick?.id === id && performance.now() - lastTouchPick.time < 650
  if (event.detail && afterTouch && (event.pointerType !== 'mouse' || event.sourceCapabilities?.firesTouchEvents))
    return
  emit('pick', id)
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
  unavailable.value = true
  scene?.dispose()
  scene = null
  if (props.dealt) emit('landed')
}
function syncDeal(instant = false) {
  if (!props.dealt) return
  if (!scene) {
    emit('landed')
    return
  }
  scene.deal(props.offered, instant)
  scene.select(props.selected)
}
onMounted(() => {
  try {
    scene = new ReLifeShrineScene(host.value, {
      audio: props.audio,
      onUnavailable: showPrintedTable,
      onPick: (k) => emit('pick', k),
      onShake: () => emit('shake'),
      onWeight: (k) => emit('weight', k),
      onPreview: () => emit('preview'),
      onLanded: () => {
        emit('landed')
        scene?.select(props.selected)
      }
    })
    scene.setPhase(props.phase)
    syncDeal(true)
    scene.setWeights(props.allocation)
    scene.setSpeed(props.speed)
    if (props.frameKey) scene.film(props.frameKey, props.filmSrc)
  } catch {
    showPrintedTable()
  }
})
watch(
  () => props.dealt,
  () => syncDeal()
)
watch(
  () => props.phase,
  (p) => scene?.setPhase(p)
)
watch(
  () => props.selected,
  (ids) => scene?.select(ids),
  { deep: true }
)
watch(
  () => props.allocation,
  (a) => scene?.setWeights(a),
  { deep: true }
)
watch(
  () => props.speed,
  (n) => scene?.setSpeed(n)
)
watch(
  () => [props.frameKey, props.filmSrc],
  ([key, src]) => scene?.film(key, src)
)
onBeforeUnmount(() => scene?.dispose())
</script>
<template>
  <div
    ref="host"
    class="shrine"
    :class="{ 'flat-stage': unavailable }"
    :data-phase="phase"
    :data-dealt="dealt"
    role="group"
    :aria-label="phase === 'draw' ? '御神签筒与定命木签' : phase === 'weights' ? '四象配重盘' : '胶片卷轴台'"
  >
    <div v-if="unavailable && phase === 'weights'" class="flat-trays">
      <button
        v-for="(n, k) in allocation"
        :key="k"
        :aria-label="'在托盘放入一枚' + STATS[k] + '砝码'"
        @click="emit('weight', k)"
      >
        <b>{{ n }}</b
        ><small>{{ STATS[k] }}</small>
      </button>
    </div>
    <div v-else-if="unavailable && phase === 'draw' && dealt" class="flat-sticks">
      <button
        v-for="t in offered"
        :key="t.id"
        :aria-pressed="selected.includes(t.id)"
        @pointerdown="startSlipPress"
        @pointerup="endSlipPress($event, t.id)"
        @pointercancel="slipPress = null"
        @click="clickSlip($event, t.id)"
      >
        {{ t.name }}
      </button>
    </div>
    <button
      v-else-if="unavailable && phase === 'draw'"
      class="flat-shaker"
      aria-label="摇动御神签筒"
      @pointerdown="startPrintedShake"
      @pointermove="movePrintedShake"
      @pointerup="finishPrintedShake"
      @pointercancel="shakeStart = null"
      @click="emit('shake')"
    ></button>
    <button v-else-if="unavailable && phase === 'film' && filmSrc" class="flat-film" @click="emit('preview')">
      <img :src="filmSrc" alt="人生定格" />
    </button>
  </div>
</template>
