<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { playPrintedPour, printedSlot } from './printedPour.js'
import { RARITIES, TALENT_PICK_COUNT, talentBrief, talentEffects, talentOpeningChanges, talentRuleNote } from './engine.js'

const props = defineProps({
  talents: Array,
  selected: Array,
  printed: Boolean,
  dealing: Boolean,
  locked: Boolean
})
const emit = defineEmits(['pick', 'highlight', 'arrange', 'clack', 'landed'])
const surface = ref(null),
  cup = ref(null),
  reading = ref(null),
  inspected = ref(null)
const active = computed(() => props.talents.find((t) => t.id === inspected.value))
const register = computed(() => props.talents.map(t => ({
  id: t.id, name: t.name, rarity: t.rarity, changes: talentOpeningChanges(t), note: talentRuleNote(t)
})))
const targets = new Map(),
  registerTargets = new Map(),
  projections = new WeakMap()
let source = '',
  readingAnchor,
  drawFooter,
  touchPress,
  lastTouch,
  frame,
  previousPosition

function inspect(id, input = 'mouse', anchor = null) {
  if (props.locked || !id) {
    id = null
    input = ''
    anchor = null
  }
  if (inspected.value === id && source === input && readingAnchor === anchor) return
  source = input
  readingAnchor = anchor
  inspected.value = id
  emit('highlight', id)
}
function activate(id, input, anchor = null) {
  if (props.locked) return
  if (input === 'touch' && (source !== 'touch' || inspected.value !== id)) {
    inspect(id, 'touch', anchor)
    return
  }
  emit('pick', id)
  if (input !== 'keyboard') inspect(null)
}
function storeButton(id, el, buttons = targets) {
  if (el) buttons.set(id, el)
  else buttons.delete(id)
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
  const seated = props.selected.includes(id)
  const slot = printedSlot(index)
  return {
    '--slot-x': (seated ? 48.5 : slot.x * 100) + '%',
    '--slot-y': (seated ? 77.5 : slot.y * 100) + '%',
    '--turn': (seated ? 91.6 : slot.turn) + 'deg',
    '--slip-length': (seated ? 25.2 : slot.length * 100) + '%',
    '--letters': [...props.talents[index].name].length
  }
}
function trackReading() {
  const card = reading.value,
    btn = readingAnchor || targets.get(inspected.value),
    host = surface.value
  if (!card || !btn || !host) return
  const r = btn.getBoundingClientRect()
  if (readingAnchor) {
    const sheet = btn.closest('.register-sheet').getBoundingClientRect()
    if (r.bottom <= sheet.top || r.top >= sheet.bottom) {
      inspect(null)
      return
    }
  }
  const b = readingAnchor
    ? { left: 0, top: 0, width: document.documentElement.clientWidth, height: document.documentElement.clientHeight }
    : host.getBoundingClientRect()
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
  // A reading over the mat must leave the selection count and next action in reach.
  const footer = drawFooter?.getBoundingClientRect()
  if (footer && x + b.left < footer.right && x + b.left + w > footer.left &&
      y + b.top < footer.bottom && y + b.top + h > footer.top) {
    const above = footer.top - b.top - h - edge
    const below = footer.bottom - b.top + edge
    const belowFits = below + h <= b.height - edge
    if (above >= edge && (!belowFits || y - above < below - y)) y = above
    else if (belowFits) y = below
  }
  const transform = 'translate(' + (x + b.left) + 'px,' + (y + b.top) + 'px)'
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
    drawFooter = surface.value?.closest('.stage-column')?.querySelector('.draw-footer')
    if (inspected.value === id) trackReading()
  }
})
watch(
  () => props.locked,
  (locked) => {
    if (locked) inspect(null)
  }
)
function navigate(event, id, buttons = targets) {
  if (event.key === 'Escape') {
    inspect(null)
    return
  }
  const axes = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }
  const direction = axes[event.key]
  if (!direction) return
  event.preventDefault()
  const current = buttons.get(id).getBoundingClientRect()
  let nearest,
    best = Infinity
  for (const [other, el] of buttons) {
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
  nearest?.focus({ preventScroll: buttons === targets })
}
function press(event) {
  if (event.pointerType === 'touch' && event.isPrimary)
    touchPress = { id: event.pointerId, x: event.clientX, y: event.clientY }
}
function release(event, id, anchor = null) {
  if (touchPress?.id !== event.pointerId) return
  const distance = Math.hypot(event.clientX - touchPress.x, event.clientY - touchPress.y)
  touchPress = null
  if (distance > 12) return
  lastTouch = { id, time: performance.now() }
  activate(id, 'touch', anchor)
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
watch(() => props.dealing, async (dealing, previous, onCleanup) => {
  if (!dealing) return
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let active = true, stop
  const finish = () => { if (active && props.dealing) emit('landed') }
  const skip = () => { if (motion.matches) { stop?.(); finish() } }
  onCleanup(() => {
    active = false
    stop?.()
    motion.removeEventListener('change', skip)
  })
  await nextTick()
  if (!active) return
  const elements = props.talents.map(t => targets.get(t.id))
  if (motion.matches || !cup.value || !elements.length || elements.some(el => !el)) return finish()
  stop = playPrintedPour(cup.value, elements, () => emit('arrange'), () => emit('clack'), finish)
  motion.addEventListener('change', skip)
}, { immediate: true, flush: 'post' })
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
    :class="{ 'is-printed': printed, 'is-dealing': dealing, 'shaker-ready': printed && !talents.length }"
    role="group"
    :aria-label="talents.length ? '选择 ' + TALENT_PICK_COUNT + ' 项天赋' : '摇签'"
  >
    <div class="fortune-rack">
      <i v-if="printed" class="printed-cloth" aria-hidden="true"></i>
      <i v-if="printed && (dealing || !talents.length)" ref="cup" class="printed-cup" aria-hidden="true"></i>
      <slot />
      <button
        v-for="(t, i) in talents"
        :key="t.id"
        :ref="(el) => storeButton(t.id, el)"
        type="button"
        class="slip-target"
        :data-rarity="t.rarity"
        :style="printPosition(t.id, i)"
        :aria-pressed="selected.includes(t.id)"
        :disabled="locked"
        :aria-label="t.name"
        :aria-describedby="inspected === t.id ? 'fortune-reading' : undefined"
        @focus="$event.target.matches(':focus-visible') && inspect(t.id, 'keyboard')"
        @blur="blur(t.id)"
        @keydown="navigate($event, t.id)"
        @pointermove="$event.pointerType !== 'touch' && inspect(t.id)"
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
    <Teleport v-if="talents.length && !dealing" to="#fortune-register" defer>
      <div class="register-sheet">
        <header class="register-heading"><h2>天赋签谱</h2><span>出生属性</span></header>
        <ol class="register-entries">
          <li v-for="entry in register" :key="entry.id">
            <button type="button" class="register-entry" :ref="el => storeButton(entry.id, el, registerTargets)"
              :aria-pressed="selected.includes(entry.id)" :disabled="locked"
              :data-rarity="entry.rarity"
              :data-inspected="inspected === entry.id"
              :aria-describedby="inspected === entry.id ? 'fortune-reading' : undefined"
              @pointermove="$event.pointerType !== 'touch' && inspect(entry.id, 'mouse', $event.currentTarget)"
              @pointerleave="$event.pointerType !== 'touch' && source === 'mouse' && inspect(null)"
              @focus="$event.target.matches(':focus-visible') && inspect(entry.id, 'keyboard', $event.currentTarget)"
              @blur="blur(entry.id)" @keydown="navigate($event, entry.id, registerTargets)"
              @pointerdown="press" @pointerup="release($event, entry.id, $event.currentTarget)"
              @pointercancel="touchPress = null" @click="click($event, entry.id)">
              <span class="register-talent">
                <span class="register-rarity" role="img" :aria-label="RARITIES[entry.rarity]"></span>
                <strong>{{ entry.name }}</strong>
                <small v-if="entry.note">{{ entry.note }}</small>
              </span>
              <span class="register-changes">
                <span v-for="change in entry.changes" :key="change.label" class="register-stat">
                  {{ change.label }} <b :class="{ loss: change.value < 0 }">{{ change.value > 0 ? '+' : '' }}{{ change.value }}</b>
                </span>
                <span v-if="!entry.changes.length" class="register-neutral">无变化</span>
              </span>
            </button>
          </li>
        </ol>
      </div>
    </Teleport>
    <Teleport to="body">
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
          <h3>{{ active.name }}</h3>
          <p>{{ talentBrief(active) }}</p>
          <ul class="slip-effects">
            <li v-for="line in talentEffects(active)" :key="line">{{ line }}</li>
          </ul>
        </div>
      </div>
    </Transition>
    </Teleport>
  </div>
</template>
