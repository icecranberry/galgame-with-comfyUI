<template>
  <div class="cup">
    <canvas
      ref="canvas" width="1216" height="768" role="img"
      :aria-label="back ? '背面题字：' + item.handwriting : '印着你们雨窗合画的杯子，拖动可旋转'"
      @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @lostpointercapture="up"
    />
    <linshe-button class="turn" size="sm" @click="turnOver">{{ back ? '转回正面' : '转到背面' }}</linshe-button>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import { createCupPainter } from './cupPainter.js'
const props = defineProps({ item: { type: Object, required: true }, font: String })
const canvas = ref(null)
const back = ref(false)
let drag, frame, paint, angle = 0
function rotate(target) {
  cancelAnimationFrame(frame)
  back.value = Math.abs(Math.round(target / Math.PI)) % 2 === 1
  const start = performance.now(), initial = angle
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 620
  function step(now) {
    const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1
    angle = initial + (target - initial) * (.5 - .5 * Math.cos(t * Math.PI))
    paint(angle)
    if (t < 1) frame = requestAnimationFrame(step)
  }
  step(start)
}
function turnOver() {
  if (drag) return
  rotate((Math.round(angle / Math.PI) + 1) * Math.PI)
}
function down(e) {
  if (drag || e.button !== 0) return
  cancelAnimationFrame(frame)
  drag = { x: e.clientX, id: e.pointerId, angle }
  canvas.value.setPointerCapture(e.pointerId)
}
function move(e) {
  if (drag?.id !== e.pointerId) return
  angle = drag.angle + (e.clientX - drag.x) / canvas.value.clientWidth * 9
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => paint(angle))
}
function up(e) {
  if (drag?.id !== e.pointerId) return
  const tap = e.type === 'pointerup' && Math.abs(e.clientX - drag.x) < 4
  drag = null
  if (tap) turnOver()
  else rotate(Math.round(angle / Math.PI) * Math.PI)
}
onMounted(() => {
  paint = createCupPainter(canvas.value, props.item, props.font)
  paint(angle)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<style scoped>
.cup { position:relative; overflow:hidden; border-radius:var(--radius-md); background:url('./seaside.webp') center / cover }
canvas { display:block; width:100%; height:auto; cursor:grab; touch-action:pan-y }
canvas:active { cursor:grabbing }
.turn { position:absolute; right:2%; bottom:4% }
</style>
