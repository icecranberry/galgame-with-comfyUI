<template>
  <div class="export-calendar">
    <div class="calendar-tools">
      <linshe-button variant="icon" size="sm" aria-label="上个月" :disabled="page >= months.length - 1" @click="month = months[page + 1]">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
      </linshe-button>
      <linshe-select v-model="month" :options="monthOptions" :title="month" size="sm" aria-label="跳转月份" />
      <linshe-button variant="icon" size="sm" aria-label="下个月" :disabled="page <= 0" @click="month = months[page - 1]">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </linshe-button>
    </div>
    <div class="weekdays" aria-hidden="true">
      <span v-for="label in '一二三四五六日'" :key="label">{{ label }}</span>
    </div>
    <div class="calendar-page">
      <transition name="month">
        <div
          :key="month" class="days" role="group" :aria-label="month" :class="{ dragging: drag }"
          @pointermove="move" @pointerup="finish" @lostpointercapture="cancel"
        >
          <div
            v-for="day in cells" :key="day.key" class="day" role="button" :data-date="day.key"
            :style="{ gridColumn: day.column, '--column': day.column }"
            :class="{ 'is-disabled': !day.counts, selected: preview.has(day.key), monday: day.column === 1 }"
            :tabindex="day.counts ? 0 : -1" :aria-disabled="!day.counts" :aria-pressed="preview.has(day.key)"
            :aria-label="day.key + '，' + (day.counts || '无动态')"
            @pointerdown="start($event, day.key)" @click="pick(day.key, $event)"
            @keydown.enter.prevent="pick(day.key, $event)" @keydown.space.prevent="pick(day.key, $event)"
          >
            <span class="number">{{ day.number }}</span>
            <span v-if="day.counts" class="day-tip" aria-hidden="true">{{ day.key }} · {{ day.counts }}</span>
          </div>
        </div>
      </transition>
    </div>
    <div class="summary-row">
      <span>已选 <b>{{ preview.size }}</b> 天</span>
      <linshe-button size="sm" variant="link" tone="muted" :disabled="!selection.size" @click="emit('select', new Set())">清空</linshe-button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheSelect from './ui/LinsheSelect.vue'

const props = defineProps({ days: { type: Map, required: true }, selection: { type: Set, required: true } })
const emit = defineEmits(['select'])
const months = computed(() => [...new Set(Array.from(props.days.keys(), key => key.slice(0, 7)))].sort().reverse())
const firstSelected = [...props.days.keys()].find(day => props.selection.has(day))
const month = ref(firstSelected?.slice(0, 7) || months.value[0])
const page = computed(() => months.value.indexOf(month.value))
const monthOptions = computed(() => months.value.map(value => ({
  value,
  label: (value.slice(0, 4) === month.value.slice(0, 4) ? '' : value.slice(0, 4) + ' 年 ') + Number(value.slice(5)) + ' 月',
})))
const cells = computed(() => {
  const [year, m] = month.value.split('-').map(Number)
  const offset = (new Date(year, m - 1, 1).getDay() + 6) % 7
  return Array.from({ length: new Date(year, m, 0).getDate() }, (_, index) => {
    const number = index + 1
    const key = month.value + '-' + String(number).padStart(2, '0')
    const stats = props.days.get(key)
    const counts = stats && stats.posts + ' 条动态' + (stats.photos == null ? '' : ' · ' + stats.photos + ' 张配图')
    return { key, number, column: (index + offset) % 7 + 1, counts }
  })
})
function showDay(key) {
  anchor = ''
  month.value = key.slice(0, 7)
}
defineExpose({ showDay })

// Preview on the calendar only. Updating the committed Set loads the selected posts.
const drag = ref(null)
let anchor = ''
watch(() => props.selection, next => { if (!next.size) anchor = '' })
function gesture(key, shift) {
  const extend = shift && anchor
  return { from: extend || key, to: key, remove: !extend && props.selection.has(key) }
}
function changed(from, to, remove) {
  const next = new Set(props.selection)
  const [first, last] = from < to ? [from, to] : [to, from]
  for (const key of props.days.keys()) {
    if (key < first || key > last) continue
    if (remove) next.delete(key)
    else next.add(key)
  }
  return next
}
const preview = computed(() => {
  const d = drag.value
  return d ? changed(d.from, d.to, d.remove) : props.selection
})

function start(event, key) {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !props.days.has(key)) return
  // Capture on the grid so release outside the starting cell still ends the gesture.
  event.currentTarget.parentElement.setPointerCapture(event.pointerId)
  drag.value = { id: event.pointerId, ...gesture(key, event.shiftKey) }
}
function move(event) {
  if (drag.value?.id !== event.pointerId) return
  const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-date]')
  if (cell && event.currentTarget.contains(cell)) drag.value.to = cell.dataset.date
}
function finish(event) {
  if (drag.value?.id !== event.pointerId) return
  move(event)
  anchor = drag.value.to
  emit('select', preview.value, anchor)
  drag.value = null
}
function cancel(event) {
  if (drag.value?.id === event.pointerId) drag.value = null
}
function pick(key, event) {
  // Mouse clicks are committed on pointerup. Keep touch scrolling and keyboard clicks native.
  if (!props.days.has(key) || (event.pointerType === 'mouse' && event.detail)) return
  const { from, to, remove } = gesture(key, event.shiftKey)
  emit('select', changed(from, to, remove), to)
  anchor = key
}
</script>

<style scoped>
.export-calendar { font-variant-numeric:tabular-nums; user-select:none; }
.calendar-tools { display:grid; grid-template-columns:auto minmax(0, 116px) auto; justify-content:space-between; align-items:center; gap:6px; }
.calendar-tools svg { fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
.weekdays, .days { display:grid; grid-template-columns:repeat(7, minmax(0, 1fr)); text-align:center; }
.weekdays { margin:9px 0 4px; font-size:var(--fs-sm); font-weight:600; color:var(--text-secondary); }
.weekdays span:nth-last-child(-n+2) { color:var(--accent-hover); }
.calendar-page { display:grid; height:168px; }
.days { grid-area:1 / 1; grid-auto-rows:1fr; }
.day {
  display:grid; place-items:center; position:relative; cursor:pointer; color:var(--text-primary);
  font-size:var(--fs-base); font-weight:600; line-height:1.2; border-radius:var(--radius-sm);
}
.day.is-disabled { cursor:default; color:color-mix(in srgb, var(--text-secondary) 46%, transparent); font-weight:400; }
.day:focus-visible { outline:2px solid var(--accent); outline-offset:-2px; }
.number {
  position:relative; display:grid; place-items:center; width:calc(100% - 2px); max-width:32px;
  height:26px; border-radius:var(--radius-sm); padding-bottom:3px;
  transition:background-color var(--dur-fast), color var(--dur-fast);
}
.day:not(.is-disabled) .number::after {
  content:''; position:absolute; bottom:2px; width:4px; height:4px; border-radius:50%; background:var(--accent);
}
.selected + .selected:not(.monday)::before {
  content:''; position:absolute; left:-50%; width:100%; height:20px; background:rgba(var(--accent-rgb),.2);
}
.day.selected .number { background:var(--accent); color:var(--on-accent); z-index:1; }
.day.selected .number::after { background:currentColor; }
.day-tip {
  display:none; pointer-events:none; position:absolute; bottom:100%; z-index:2;
  left:calc((4 - var(--column)) * 100% + 50%); transform:translateX(-50%);
  width:max-content; max-width:700%; padding:5px 8px; border-radius:var(--radius-sm);
  background:var(--bg-secondary); color:var(--text-primary); border:1px solid var(--border);
  box-shadow:var(--shadow-md); font-size:var(--fs-sm); line-height:1.5; font-weight:500;
}
.days:not(.dragging):not(:hover) .day:focus-visible .day-tip { display:block; }
@media (hover:hover) {
  .day:not(.is-disabled,.selected):hover .number { background:rgba(var(--accent-rgb),.12); }
  .days:not(.dragging) .day:hover .day-tip { display:block; }
}
.summary-row { display:flex; justify-content:space-between; align-items:center; margin-top:4px; color:var(--text-secondary); font-size:var(--fs-sm); }
.summary-row b { color:var(--accent-hover); }
.month-enter-active, .month-leave-active { transition:opacity var(--dur-interaction) var(--ease-standard); }
.month-leave-active { pointer-events:none; }
.month-enter-from, .month-leave-to { opacity:0; }
@media (max-width:840px) {
  .calendar-page { height:216px; }
  .number { height:32px; }
}
@media (prefers-reduced-motion:reduce) {
  .month-enter-active, .month-leave-active, .number { transition:none; }
}
</style>
