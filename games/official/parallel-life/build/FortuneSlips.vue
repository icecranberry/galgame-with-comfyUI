<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { RARITIES } from './engine.js'

const props = defineProps({
  talents: Array,
  selected: Array,
  slots: Array,
  printed: Boolean,
  locked: Boolean
})
const emit = defineEmits(['pick', 'highlight'])
const surface = ref(null),
  reading = ref(null),
  inspected = ref(null)
const active = computed(() => props.talents.find((t) => t.id === inspected.value))
const effectParts = computed(() => (active.value?.effect || '').split(/([+−-]?\d+)/))
const rarityName = (rarity) => RARITIES[rarity] || '命运签'
const targets = new Map(),
  projections = new WeakMap()
let source = '',
  touchPress,
  lastTouch,
  frame,
  previousPosition

function inspect(id, input = 'mouse') {
  if (props.locked || !id) {
    id = null
    input = ''
  }
  if (inspected.value === id && source === input) return
  source = input
  inspected.value = id
  emit('highlight', id)
}
function activate(id, input) {
  if (props.locked) return
  if (input === 'touch' && (source !== 'touch' || inspected.value !== id)) {
    inspect(id, 'touch')
    return
  }
  emit('pick', id)
  if (input !== 'keyboard') inspect(null)
}
function storeButton(id, el) {
  if (el) targets.set(id, el)
  else targets.delete(id)
}
function project(id, box) {
  const el = targets.get(id)
  if (!el || props.printed) return
  const prev = projections.get(el)
  if (
    prev &&
    prev.x === box.x &&
    prev.y === box.y &&
    prev.length === box.length &&
    prev.width === box.width &&
    prev.turn === box.turn
  )
    return
  if (prev) Object.assign(prev, box)
  else projections.set(el, { ...box })
  el.style.left = box.x.toFixed(1) + 'px'
  el.style.top = box.y.toFixed(1) + 'px'
  el.style.width = box.width.toFixed(1) + 'px'
  el.style.height = box.length.toFixed(1) + 'px'
  el.style.setProperty('--turn', box.turn.toFixed(3) + 'rad')
}
function printPosition(id, index) {
  if (!props.printed) return
  const slot = props.slots.indexOf(id),
    raised = props.selected.includes(id)
  // These are the three actual recesses in table-fortunes.webp (898 × 820).
  const x = slot < 0 ? 37 + (index % 5) * 11.9 : 21.4 + slot * 27.1
  const y = slot < 0 ? 38 + Math.floor(index / 5) * 21 - (raised ? 2.7 : 0) : 76.7 + slot * 0.8
  return {
    left: x + '%',
    top: y + '%',
    '--turn': (slot < 0 ? ((index % 3) - 1) * 2.3 : 91.6) + 'deg',
    '--slip-length': slot < 0 ? '20%' : '25.2%',
    '--seat-delay': Math.max(0, slot) * 65 + 'ms'
  }
}
function trackReading() {
  const card = reading.value,
    btn = targets.get(inspected.value),
    host = surface.value
  if (!card || !btn || !host) return
  const r = btn.getBoundingClientRect(),
    b = host.getBoundingClientRect()
  const w = card.offsetWidth,
    h = card.offsetHeight,
    gap = 12,
    edge = 8
  const cx = (r.left + r.right) / 2 - b.left,
    cy = (r.top + r.bottom) / 2 - b.top
  const right = r.right - b.left + gap,
    left = r.left - b.left - gap - w
  let x, y
  if (right + w <= b.width - edge || left >= edge) {
    x = right + w <= b.width - edge ? right : left
    y = cy - h * 0.48
  } else {
    x = cx - w / 2
    y = r.top - b.top - gap - h
    if (y < edge) y = r.bottom - b.top + gap
  }
  x = Math.round(Math.max(edge, Math.min(b.width - w - edge, x)))
  y = Math.round(Math.max(edge, Math.min(b.height - h - edge, y)))
  const transform = 'translate(' + x + 'px,' + y + 'px)'
  if (transform !== previousPosition) {
    card.style.transform = transform
    previousPosition = transform
  }
  frame = requestAnimationFrame(trackReading)
}
watch(inspected, async (id) => {
  cancelAnimationFrame(frame)
  previousPosition = null
  if (id) {
    await nextTick()
    if (inspected.value === id) trackReading()
  }
})
watch(
  () => props.locked,
  (locked) => {
    if (locked) inspect(null)
  }
)
function navigate(event, id) {
  if (event.key === 'Escape') {
    inspect(null)
    return
  }
  const axes = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }
  const direction = axes[event.key]
  if (!direction) return
  event.preventDefault()
  const current = targets.get(id).getBoundingClientRect()
  let nearest,
    best = Infinity
  for (const [other, el] of targets) {
    if (other === id) continue
    const b = el.getBoundingClientRect()
    const dx = (b.left + b.right - current.left - current.right) / 2,
      dy = (b.top + b.bottom - current.top - current.bottom) / 2
    const forward = dx * direction[0] + dy * direction[1],
      side = Math.abs(dx * direction[1] - dy * direction[0])
    const distance = forward + side * 3
    if (forward > 3 && side < forward * 1.7 && distance < best) {
      best = distance
      nearest = el
    }
  }
  nearest?.focus({ preventScroll: true })
}
function press(event) {
  if (event.pointerType === 'touch' && event.isPrimary)
    touchPress = { id: event.pointerId, x: event.clientX, y: event.clientY }
}
function release(event, id) {
  if (touchPress?.id !== event.pointerId) return
  const distance = Math.hypot(event.clientX - touchPress.x, event.clientY - touchPress.y)
  touchPress = null
  if (distance > 12) return
  lastTouch = { id, time: performance.now() }
  activate(id, 'touch')
}
function click(event, id) {
  if (
    event.detail &&
    lastTouch?.id === id &&
    performance.now() - lastTouch.time < 650 &&
    (event.pointerType !== 'mouse' || event.sourceCapabilities?.firesTouchEvents)
  )
    return
  activate(id, event.detail ? 'mouse' : 'keyboard')
}
function blur(id) {
  if (inspected.value === id && source === 'keyboard') inspect(null)
}
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  emit('highlight', null)
})
defineExpose({ inspect, activate, project })
</script>
<template>
  <div
    ref="surface"
    class="fortune-surface"
    :class="{ 'is-printed': printed }"
    role="group"
    aria-label="案上十签，选三根命运签"
  >
    <div class="fortune-rack">
      <button
        v-for="(t, i) in talents"
        :key="t.id"
        :ref="(el) => storeButton(t.id, el)"
        type="button"
        class="slip-target"
        :data-rarity="t.rarity"
        :data-seated="slots.includes(t.id)"
        :style="printPosition(t.id, i)"
        :aria-pressed="selected.includes(t.id)"
        :disabled="locked"
        :aria-label="t.name + '，' + rarityName(t.rarity)"
        :aria-describedby="inspected === t.id ? 'fortune-reading' : undefined"
        @focus="$event.target.matches(':focus-visible') && inspect(t.id, 'keyboard')"
        @blur="blur(t.id)"
        @keydown="navigate($event, t.id)"
        @pointerenter="$event.pointerType !== 'touch' && inspect(t.id)"
        @pointerleave="$event.pointerType !== 'touch' && source === 'mouse' && inspect(null)"
        @pointerdown="press"
        @pointerup="release($event, t.id)"
        @pointercancel="touchPress = null"
        @click="click($event, t.id)"
      >
        <span v-if="printed" class="printed-bamboo"
          ><span>{{ t.name }}</span></span
        >
      </button>
    </div>
    <Transition name="slip-reading">
      <div
        v-if="active"
        id="fortune-reading"
        ref="reading"
        class="fortune-reading"
        role="tooltip"
        :data-rarity="active.rarity"
      >
        <div class="fortune-paper">
          <div class="fortune-heading">
            <small>{{ (active.exclusive ? '专属 · ' : '') + rarityName(active.rarity).split(' · ')[0] }}</small>
            <h3>{{ active.name }}</h3>
          </div>
          <p class="fortune-verse">{{ active.description }}</p>
          <p class="fortune-effect">
            <span v-for="(part, i) in effectParts" :key="i" :class="{ 'fortune-number': i % 2 === 1 }">{{
              part
            }}</span>
          </p>
          <span class="fortune-seal" aria-hidden="true"></span>
        </div>
      </div>
    </Transition>
  </div>
</template>
