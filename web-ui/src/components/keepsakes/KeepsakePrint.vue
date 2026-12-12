<template>
  <div class="print" :class="{ rain: entry.stroke }" aria-hidden="true">
    <canvas v-if="entry.stroke" ref="thumb" width="305" height="204" />
    <img v-else-if="entry.imageUrl && !missing" loading="lazy" :src="entry.imageUrl" alt="" @error="missing = true" />
    <div v-else-if="entry.kind === 'meetup'" class="ticket">
      <strong>{{ (entry.sourceDay || entry.date).slice(5).replace('-', ' / ') }}</strong>
      <span>赴约留念</span>
    </div>
    <span v-else class="letter">{{ entry.label }}</span>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { geometry, paintDrawing } from './rainInk.js'

const props = defineProps({ entry: { type: Object, required: true } })
const thumb = ref(null)
const missing = ref(false)
onMounted(() => {
  if (!thumb.value) return
  const ctx = thumb.value.getContext('2d')
  const sketch = geometry(props.entry.stroke)
  const size = Math.min(270 / sketch.w, 182 / sketch.h)
  ctx.translate(152, 102)
  ctx.scale(size, size)
  ctx.translate(-sketch.cx, -sketch.cy)
  paintDrawing(ctx, props.entry.stroke, sketch, props.entry.motif, true)
})
</script>

<style scoped>
.print { display:grid; place-items:center; overflow:hidden; border-radius:var(--radius-sm); aspect-ratio:3 / 2; margin-bottom:5px; background:var(--bg-primary); color:var(--dialogue-speech-ink) }
.rain { background:url('./rain.webp') left center / 210% auto }
img,canvas { width:100%; height:100%; object-fit:cover; min-height:0 }
.ticket,.letter { display:grid; place-items:center; gap:3px; background:var(--dialogue-paper); border:1px dashed var(--dialogue-outline); padding:5% 13%; transform:rotate(-4deg); box-shadow:var(--shadow-xs) }
.letter { border-style:solid; border-top:5px double var(--dialogue-speech-muted); font-family:'Moon Stars Kai',serif; font-size:var(--fs-lg) }
.ticket span { color:var(--dialogue-muted); font-size:var(--fs-xs) }
</style>
