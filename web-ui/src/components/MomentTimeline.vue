<template>
  <nav v-if="rows.length" class="moment-axis" aria-label="按日期查看朋友圈">
    <div class="axis-heading">
      <h3>
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
        </svg>
        时间轴
      </h3>
      <svg class="axis-calendar" width="26" height="26" viewBox="-4 -4 32 32"
        role="button" tabindex="0" aria-label="更多日期" aria-haspopup="dialog" :aria-expanded="open"
        @click="showCalendar" @keydown.enter.prevent="showCalendar" @keydown.space.prevent="showCalendar">
        <title>更多日期</title>
        <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 11h18m-13 4h2m4 0h2"/>
      </svg>
    </div>
    <div class="axis-days">
      <div v-for="day in recent" :key="day.key" class="axis-day" role="button"
        :tabindex="day.count ? 0 : -1" :aria-disabled="!day.count"
        :class="{ selected: day.key === active, 'is-disabled': !day.count }"
        :aria-current="day.key === active ? 'date' : undefined" :aria-label="day.description"
        @click="quickJump(day)" @keydown.enter.prevent="quickJump(day)" @keydown.space.prevent="quickJump(day)">
        <i aria-hidden="true"></i><span>{{ day.label }}</span><small>{{ day.count }}</small>
      </div>
    </div>
    <div class="axis-actions">
      <linshe-button variant="link" tone="muted" size="sm" @click="emit('jump', 0, true)">
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16M5 14l7-7 7 7m-7-6v13"/></svg>
        回到顶部
      </linshe-button>
    </div>
  </nav>

  <linshe-modal v-model="open" title="选择日期" panel-class="moment-date-panel">
    <template #header-extra>
      <span class="modal-header-stat">本月 <span class="modal-header-stat-value">{{ monthCount }}</span> 条动态</span>
    </template>
    <div class="moment-calendar">
      <div class="calendar-tools">
        <linshe-button variant="icon" aria-label="上个月" @click="shiftMonth(-1)">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
        </linshe-button>
        <linshe-select v-model="year" :options="yearOptions" aria-label="年份" />
        <linshe-select v-model="month" :options="monthOptions" aria-label="月份" />
        <linshe-button variant="icon" aria-label="下个月" @click="shiftMonth(1)">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
        </linshe-button>
      </div>
      <div class="weekdays" aria-hidden="true">
        <span v-for="label in '一二三四五六日'" :key="label">{{ label }}</span>
      </div>
      <div class="calendar-page">
        <Transition name="month">
          <div :key="year + '-' + month" class="calendar-days" role="group" :aria-label="year + ' 年 ' + month + ' 月'">
            <div v-for="day in cells" :key="day.key" class="calendar-day"
              :class="{ outside: day.outside, occupied: day.count, current: day.key === active, today: day.key === today }"
              role="button" tabindex="0" :title="day.description" :aria-label="day.description"
              :aria-current="day.key === active ? 'date' : undefined"
              @click="chooseDate(day.key)" @keydown.enter.prevent="chooseDate(day.key)" @keydown.space.prevent="chooseDate(day.key)">
              <span>{{ day.date }}</span>
              <small v-if="day.count && !day.outside">{{ day.count }} 条</small>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </linshe-modal>
</template>

<script setup>
import { computed, ref, inject, onBeforeUnmount } from 'vue'
import { momentDay } from '../stores/moments.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheSelect from './ui/LinsheSelect.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  active: { type: String, default: '' },
})
const emit = defineEmits(['jump'])
const toast = inject('toast', null)
const open = ref(false)
const year = ref(0)
const month = ref(0)
const today = ref('')
let midnight
function updateToday() {
  const now = new Date()
  today.value = momentDay(now)
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  midnight = setTimeout(updateToday, tomorrow - now)
}
updateToday()
onBeforeUnmount(() => clearTimeout(midnight))

// 只在目录或筛选变化时分组。点击日历沿用完整列表的下标，保留两个方向的滚动空间。
const days = computed(() => {
  const byDate = new Map()
  props.rows.forEach(({ day }, index) => {
    const entry = byDate.get(day)
    if (entry) entry.count++
    else byDate.set(day, { key: day, index, count: 1 })
  })
  return byDate
})

function describe(date) {
  const key = momentDay(date)
  const count = days.value.get(key)?.count ?? 0
  return { key, date: date.getDate(), count, description: key + '，' + count + ' 条动态' }
}

const recent = computed(() => {
  const [y, m, d] = today.value.split('-').map(Number)
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(y, m - 1, d - i)
    const label = ['今天', '昨天'][i] ?? (date.getMonth() + 1) + '月' + date.getDate() + '日'
    return { ...describe(date), label }
  })
})

function quickJump(day) {
  if (day.count) emit('jump', days.value.get(day.key).index)
}

function showCalendar() {
  const [y, m] = (props.active || today.value).split('-').map(Number)
  year.value = y
  month.value = m
  open.value = true
}

const yearOptions = computed(() => {
  const years = new Set([year.value + 1, year.value, year.value - 1, Number(today.value.slice(0, 4))])
  for (const key of days.value.keys()) years.add(Number(key.slice(0, 4)))
  return [...years].sort((a, b) => b - a).map(value => ({ value, label: value + ' 年' }))
})
const monthOptions = Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: i + 1 + ' 月' }))

function shiftMonth(delta) {
  const target = new Date(year.value, month.value - 1 + delta, 1)
  year.value = target.getFullYear()
  month.value = target.getMonth() + 1
}

const cells = computed(() => {
  const first = new Date(year.value, month.value - 1, 1)
  const leading = (first.getDay() + 6) % 7
  const last = new Date(year.value, month.value, 0).getDate()
  const weeks = Math.ceil((leading + last) / 7)
  return Array.from({ length: weeks * 7 }, (_, i) => {
    const date = new Date(year.value, month.value - 1, i + 1 - leading)
    return { ...describe(date), outside: date.getMonth() + 1 !== month.value }
  })
})
const monthCount = computed(() => cells.value.reduce((n, day) => day.outside ? n : n + day.count, 0))

function chooseDate(key) {
  const ordered = [...days.value.values()]
  const target = days.value.get(key) ?? ordered.find(day => day.key < key) ?? ordered.at(-1)
  if (!target) return
  open.value = false
  emit('jump', target.index)
  if (target.key !== key) toast?.(`${key} 没有符合条件的动态，已定位到 ${target.key}`, 'info')
}
</script>

<style scoped>
.moment-axis {
  position: absolute;
  top: 92px;
  left: 12px;
  max-height: calc(100% - 108px);
  width: min(150px, 50% - 334px);
  display: none;
  overflow-y: auto;
  scrollbar-width: none;
  color: var(--moment-muted);
  font-variant-numeric: tabular-nums;
}
@container moments (min-width: 904px) {
  .moment-axis { display: block; }
}
.moment-axis svg, .calendar-tools svg {
  fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
}
.axis-heading {
  display: flex; align-items: center; justify-content: space-between;
  margin: 4px 4px 10px 8px;
}
.moment-axis h3 {
  display: flex; align-items: center; gap: 8px;
  font-size: 15px; line-height: 24px;
  font-weight: 700; color: var(--text-primary);
}
.moment-axis h3 svg { color: var(--moment-accent-ink); }
.axis-calendar {
  cursor: pointer;
  transition: color var(--dur-interaction) var(--ease-standard);
}
.axis-calendar:hover, .axis-calendar:focus-visible { color: var(--moment-accent-ink); }
.axis-day {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 42px;
  gap: 10px;
  padding: 0 8px 0 11px;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  text-align: left;
  transition: color var(--dur-interaction) var(--ease-standard);
}
.axis-day::before {
  content: ''; position: absolute; top: 0; bottom: 0; left: 16px; width: 1px; background: var(--border-strong);
}
.axis-day:first-child::before { top: 50%; }
.axis-day:last-child::before { bottom: 50%; }
.axis-day i {
  position: relative; width: 11px; height: 11px; flex: none; border-radius: 50%;
  background: var(--bg-primary); border: 2px solid var(--border-strong);
  transition: background var(--dur-interaction) var(--ease-standard), box-shadow var(--dur-interaction) var(--ease-standard);
}
.axis-day small { font-size: 12px; margin-left: auto; }
.axis-day.is-disabled { cursor: default; color: var(--text-secondary); }
.axis-day.selected, .axis-day:not(.is-disabled):hover { color: var(--moment-accent-ink); }
.axis-day.selected { font-weight: 700; }
.axis-day.selected i { background: var(--accent); border-color: var(--bg-secondary); box-shadow: 0 0 0 2px var(--accent); }
.axis-calendar:focus-visible, .axis-day:focus-visible, .calendar-day:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; border-radius: var(--radius-sm); }
.axis-actions { padding: 12px 0 12px 8px; }
@container moments (max-width: 963px) {
  .axis-day { font-size: 13px; padding-right: 2px; gap: 6px; }
}
:global(.modal-panel.moment-date-panel) { width: min(484px, 94vw); }
.moment-calendar { font-variant-numeric: tabular-nums; }
.calendar-tools {
  display: grid; align-items: center; justify-content: space-between;
  grid-template-columns: 30px minmax(96px, 114px) minmax(84px, 100px) 30px;
  column-gap: 8px;
}
.weekdays, .calendar-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
.weekdays {
  margin: 17px 0 8px; padding-bottom: 10px; border-bottom: 1px solid var(--border);
  text-align: center; font-size: 12px; font-weight: 600; color: var(--text-secondary);
}
.weekdays span:nth-last-child(-n+2) { color: var(--accent-hover); }
.calendar-page { display: grid; height: clamp(268px, 35vh, 304px); }
.calendar-days { grid-area: 1 / 1; grid-auto-rows: 1fr; }
.calendar-day {
  display: grid; grid-template-rows: 17px 14px; place-content: center; gap: 3px;
  border-radius: var(--radius-md); color: var(--text-secondary);
  cursor: pointer; text-align: center; font-size: 14px; line-height: 1.2;
  transition: background var(--dur-interaction) var(--ease-standard), color var(--dur-interaction) var(--ease-standard);
}
.calendar-day small { color: var(--text-secondary); font-size: 11px; line-height: 14px; white-space: nowrap; }
.calendar-day.occupied { color: var(--text-primary); }
.calendar-day.occupied span { font-weight: 650; }
.calendar-day.outside { opacity: .52; }
.calendar-day.today { box-shadow: inset 0 0 0 1px rgba(var(--accent-rgb), .5); }
.calendar-day:hover { background: rgba(var(--accent-rgb), .1); }
.calendar-day.current {
  background: rgba(var(--accent-rgb), .16);
  box-shadow: inset 0 0 0 1px var(--accent);
  color: color-mix(in srgb, var(--accent-hover) 65%, var(--text-primary));
}
.calendar-day.current small { color: inherit; }
[data-theme="dark"] .calendar-day.current { color: var(--accent-light); }
.month-enter-active, .month-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.month-leave-active { pointer-events: none; }
.month-enter-from, .month-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .month-enter-active, .month-leave-active { transition: none; }
}
</style>
