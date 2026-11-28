<script setup>
import { onMounted, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { ReLifeShrineScene } from './ReLifeShrineScene.js'
import FortuneSlips from './FortuneSlips.vue'
import { STATS } from './engine.js'
const props = defineProps({
  phase: String,
  projectorOnly: Boolean,
  offered: Array,
  selected: Array,
  allocation: Object,
  dealt: Boolean,
  locked: Boolean,
  speed: Number,
  curtain: Boolean,
  frameKey: String,
  filmStatus: String,
  filmSrc: String,
  audio: Object
})
const emit = defineEmits(['pick', 'shake', 'weight', 'preview', 'landed'])
const host = ref(null),
  unavailable = ref(false)
const landed = ref(false),
  slips = ref(null),
  rackTalents = shallowRef(null),
  slots = ref([null, null, null])
let scene, shakeStart
defineExpose({ kickReel: () => scene?.kickReel() })
function revealSlips(ordered) {
  rackTalents.value = ordered || rackTalents.value || props.offered
  landed.value = true
  emit('landed')
  syncSelection()
}
function syncSelection() {
  const ids = props.selected
  const next = slots.value.map((id) => (ids.includes(id) ? id : null))
  if (ids.length === 3) {
    for (const id of ids) if (!next.includes(id)) next[next.indexOf(null)] = id
  }
  slots.value = next
  scene?.select(ids, next)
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
  unavailable.value = true
  scene?.dispose()
  scene = null
  if (props.dealt) revealSlips()
}
function syncDeal(instant = false) {
  if (!props.dealt) return
  if (!scene) {
    if (!instant) props.audio.play('shaker')
    revealSlips()
    return
  }
  scene.deal(props.offered, instant)
  syncSelection()
}
onMounted(() => {
  try {
    scene = new ReLifeShrineScene(host.value, {
      audio: props.audio,
      projectorOnly: props.projectorOnly,
      onUnavailable: showPrintedTable,
      onPick: (id, input) => slips.value?.activate(id, input),
      onInspect: (id) => slips.value?.inspect(id),
      onSlipLayout: (id, box) => slips.value?.project(id, box),
      onShake: () => emit('shake'),
      onWeight: (k) => emit('weight', k),
      onPreview: () => emit('preview'),
      onLanded: revealSlips
    })
    scene.setPhase(props.phase)
    syncDeal(props.phase !== 'draw')
    scene.setWeights(props.allocation)
    scene.setSpeed(props.speed)
    scene.setCurtain(props.curtain)
    if (props.frameKey) scene.film(props.frameKey, props.filmSrc, props.filmStatus)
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
watch(
  () => props.curtain,
  (ended) => scene?.setCurtain(ended)
)
watch(
  () => [props.frameKey, props.filmSrc, props.filmStatus],
  ([key, src, status]) => scene?.film(key, src, status)
)
onBeforeUnmount(() => {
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
    :data-dealt="dealt"
    role="group"
    @pointerdown.self="unavailable && slips?.inspect(null)"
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
    <FortuneSlips
      v-else-if="phase === 'draw' && landed"
      :key="unavailable ? 'printed-slips' : 'projected-slips'"
      ref="slips"
      :talents="rackTalents"
      :selected="selected"
      :slots="slots"
      :printed="unavailable"
      :locked="locked"
      @pick="(id) => emit('pick', id)"
      @highlight="inspectSlip"
    />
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
