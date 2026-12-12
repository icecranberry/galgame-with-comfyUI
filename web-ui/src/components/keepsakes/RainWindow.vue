<template>
  <div class="rain-window" :class="{ drawing: editable }">
    <img
      v-if="actor && !missing" class="rain-actor" :class="{ portrait: !portrait }" :src="actor"
      alt="" draggable="false" @error="missing = true"
    />
    <canvas
      ref="pane" width="1216" height="768" :aria-label="editable ? '在左侧玻璃上画一条线，也可以选择帮我画一笔' : '你们一起画的雨窗图案'"
      role="img" @pointerdown="start" @pointermove="sample" @pointerup="finish"
      @pointercancel="finish" @lostpointercapture="finish"
    />
    <span v-if="date" class="rain-date">{{ date }}</span>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { paintPane } from './rainInk.js'

const props = defineProps({
  editable: Boolean,
  portrait: String,
  avatar: String,
  stroke: { type: Array, default: () => [] },
  motif: String,
  date: String,
})
const emit = defineEmits(['draw'])
const actor = computed(() => props.portrait || props.avatar)
const pane = ref(null)
const missing = ref(false)
let pointer = null, trace = [], frame

function paint(points = props.stroke, progress = 1) {
  if (pane.value) paintPane(pane.value.getContext('2d'), points, props.motif, progress)
}
function start(e) {
  if (!props.editable || e.button !== 0 || pointer !== null) return
  const box = pane.value.getBoundingClientRect()
  if (e.clientX - box.left > box.width * .48) return
  pointer = e.pointerId
  pane.value.setPointerCapture(pointer)
  trace = []
  sample(e)
}
function sample(e) {
  if (pointer !== e.pointerId) return
  const box = pane.value.getBoundingClientRect()
  const x = Math.round(Math.max(24, Math.min(518, (e.clientX - box.left) / box.width * 1216)))
  const y = Math.round(Math.max(126, Math.min(526, (e.clientY - box.top) / box.height * 768)))
  const prev = trace.at(-1)
  if (prev && Math.hypot(x - prev[0], y - prev[1]) < 3) return
  if (trace.length >= 1000) trace = trace.filter((_, i) => i % 2 === 0)
  trace.push([x, y])
  paint(trace)
}
function finish(e) {
  if (pointer !== e.pointerId) return
  pointer = null
  // A tap or a short vertical line still needs space for two contact points.
  const xs = trace.map(p => p[0])
  if (Math.max(...xs) - Math.min(...xs) < 142) {
    const center = Math.max(132, Math.min(396, xs[0]))
    trace = [[center - 94, trace[0][1] - 16], ...trace, [center + 102, trace.at(-1)[1] - 10]]
  }
  emit('draw', trace)
}
watch(() => props.stroke, () => paint())
onMounted(() => {
  if (!props.motif || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    paint()
    return
  }
  const start = performance.now()
  function bounce(now) {
    const t = Math.max(0, Math.min(1, (now - start) / 790))
    paint(props.stroke, t)
    if (t < 1) frame = requestAnimationFrame(bounce)
  }
  frame = requestAnimationFrame(bounce)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<style scoped>
.rain-window {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: var(--radius-md);
  aspect-ratio: 1216 / 768;
  background: url('./rain.webp') center / cover;
  user-select: none;
}
.rain-actor { position:absolute; bottom: 12%; left: 54%; width: 41%; height: 87%; object-fit: contain; object-position: center bottom; pointer-events:none }
.rain-actor.portrait {
  bottom: 23%; left: 59%; width: 31%; height: 60%; transform: rotate(5deg);
  object-fit: cover; border: 5px solid var(--dialogue-photo-paper); border-bottom-width: 16px; box-shadow:var(--dialogue-photo-shadow)
}
canvas { display: block; position:absolute; inset:0; width:100%; height:100%; pointer-events:none }
.drawing canvas { cursor:crosshair; touch-action:none; pointer-events:auto }
.rain-date {
  position:absolute; left: 3%; top: 4%; font-size:var(--fs-sm); padding: 2px 8px;
  background:var(--dialogue-paper); color:var(--dialogue-ink); border-radius:var(--radius-full);
}
</style>
