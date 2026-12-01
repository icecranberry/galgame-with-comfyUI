<script setup>
import { nextTick, onBeforeUnmount, shallowRef, watch } from 'vue'

const props = defineProps({ count: Number, label: String, locked: Boolean })
const emit = defineEmits(['take'])
const coins = shallowRef([])
const tapped = new Set(), flights = new Set()
let nextId = 0

function place(slot) {
  // Two rings leave the centre of the pan available for adding even at the full 16 points.
  const index = (slot * 7) % 16
  const outer = index < 10
  const angle = outer ? index * Math.PI / 5 - .22 : (index - 10) * Math.PI / 3 + .35
  return {
    left: (50 + (outer ? 37 : 18) * Math.cos(angle)) + '%',
    top: (48 + (outer ? 36 : 18) * Math.sin(angle)) + '%'
  }
}
watch(() => props.count, count => {
  const next = coins.value.slice()
  for (const coin of tapped) {
    if (next.length <= count) break
    const i = next.indexOf(coin)
    if (i >= 0) next.splice(i, 1)
  }
  if (next.length > count) next.length = count
  const used = new Set(next.map(coin => coin.slot))
  let slot = 0
  while (next.length < count) {
    while (used.has(slot)) slot++
    next.push({ id: ++nextId, slot, style: place(slot) })
    used.add(slot)
  }
  coins.value = next
  tapped.clear()
}, { immediate: true })

function take(coin) {
  if (props.locked || tapped.has(coin)) return
  tapped.add(coin)
  emit('take')
  // A parent can decline an input while switching screens.
  nextTick(() => tapped.delete(coin))
}
function flyOut(el, done) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done()
  const stage = el.closest('.shrine')?.getBoundingClientRect()
  if (!stage || !stage.width) return done()
  const start = el.getBoundingClientRect()
  const left = start.left + start.width / 2 < stage.left + stage.width / 2
  const dx = left ? stage.left - start.right - start.width : stage.right - start.left + start.width
  const rise = Math.min(115, stage.height * .22, Math.abs(dx) * .52)
  const turn = left ? -1 : 1
  const frames = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10
    const y = rise * (4 * t * (t - 1) + .25 * t * t)
    return { transform: `translate(${dx * t}px,${y}px) rotate(${turn * 40 * t}deg) rotateX(${turn * 320 * t}deg)` }
  })
  el.classList.add('in-flight')
  el.disabled = true
  const flight = el.animate(frames, { duration: 510, easing: 'cubic-bezier(.23,.10,.70,1)', fill: 'forwards' })
  flights.add(flight)
  flight.onfinish = flight.oncancel = () => {
    flights.delete(flight)
    done()
  }
}
onBeforeUnmount(() => {
  for (const flight of flights) flight.cancel()
})
</script>
<template>
  <TransitionGroup :css="false" @leave="flyOut">
    <button v-for="coin in coins" :key="coin.id" class="printed-coin" type="button"
      :style="coin.style" :disabled="locked" :tabindex="coin === coins.at(-1) ? 0 : -1"
      :aria-label="'从' + label + '秤盘取回一枚砝码'" title="取回一点" @click.stop="take(coin)" />
  </TransitionGroup>
</template>
