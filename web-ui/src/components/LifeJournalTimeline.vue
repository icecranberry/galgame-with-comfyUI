<template>
  <section class="history" aria-label="个人时间轴">
    <div ref="scroll" class="scroll" :style="{ '--lanes': lanes }" tabindex="0" aria-label="连续翻阅经历" @scroll.passive="onScroll">
      <div v-if="newer" class="more">
        <linshe-button variant="link" size="sm" :loading="loading === 'newer'" @click="extend('newer')">更近的记录 ↑</linshe-button>
      </div>
      <div v-if="!rows.length" class="blank">{{ older || newer ? '这个月没有记录' : '等第一件小事写进来' }}</div>
      <div v-for="(entry,index) in rows" :key="entry.day" class="row">
        <div v-if="(index || entry.month !== page.month) && entry.month !== rows[index - 1]?.month" class="divider">
          {{ entry.month.slice(0,4) }} 年 {{ Number(entry.month.slice(5)) }} 月
        </div>
        <i v-for="line in entry.lines" :key="line.day" class="thread" aria-hidden="true"
          :style="{ '--lane': line.lane }" :class="{ start: index === line.start, end: index === line.end, related: line.day === active }" />
        <div role="button" tabindex="0" class="moment" :data-date="entry.day" :style="{ '--lane': entry.track.lane }"
          :class="{ linked: entry.track.start !== entry.track.end, related: entry.track.day === active }"
          :aria-label="entry.day + ' ' + entry.title" :aria-pressed="entry.day === reading"
          @click="emit('read', entry.day)" @keydown.space.prevent="emit('read', entry.day)" @keydown.enter.prevent="emit('read', entry.day)">
          <time :datetime="entry.day"><b>{{ entry.day.slice(8) }}</b><small>{{ entry.day === page.day ? '今天' : entry.weekday }}</small></time>
          <i class="node" aria-hidden="true" />
          <div class="snippet">
            <div>
              <h3>{{ entry.title }}</h3>
              <p>{{ entry.result || entry.description }}</p>
            </div>
            <img v-if="entry.images.length" :src="entry.images[0]" alt="" loading="lazy" draggable="false" />
          </div>
        </div>
      </div>
      <div v-if="older" class="more">
        <linshe-button variant="link" size="sm" :loading="loading === 'older'" @click="extend('older')">{{ failed ? '重试' : '更早的记录 ↓' }}</linshe-button>
      </div>
    </div>
    <svg v-if="rows.length <= 2 && !older" class="doodle" viewBox="0 0 370 123" fill="none" stroke="currentColor"
      stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 77C51 3 130 114 142 57S62 56 136 81 215 31 270 39" stroke-dasharray="3 6"/>
      <g transform="rotate(-12 301 39)">
        <path d="m264 29 86-11-47 48-10-23Z" fill="var(--j-leaf)"/>
        <path d="m293 43 57-25-43 31-14 12Z" fill="var(--tavern-paper-line)"/>
        <path d="m307 49-11-4m2 10 5-4"/>
      </g>
      <path d="M28 37v14m-6-7h12m140 45v10m-5-5h10M229 18v14m-6-7h12M329 80v12m-5-6h10"/>
      <path d="M90 39Q63 21 81 17q9-1 9 9 5-14 13-7t-13 20Z" fill="var(--tavern-paper-line)"/>
    </svg>
  </section>
</template>

<script setup>
import { computed, nextTick, onActivated, onBeforeUnmount, onDeactivated, ref, shallowRef, watch } from 'vue'
import { getLifeTracks } from '../api/index.js'
import LinsheButton from './ui/LinsheButton.vue'

const props = defineProps({ page: Object, reading: String, characterId: Number })
const emit = defineEmits(['read'])
const scroll = ref(null)
let position
const pages = shallowRef([])
// 每人每天最多一条经历。同一件事以首次确认日为标识，跨月加载后统一连接。
const timeline = computed(() => {
  const tracks = new Map()
  const rows = []
  for (const page of pages.value) {
    for (const item of page.items) {
      const day = item.since || item.day
      if (!tracks.has(day)) tracks.set(day, { day, start: rows.length })
      const track = tracks.get(day)
      track.end = rows.length
      rows.push({ ...item, month: page.month, track, lines: [],
        weekday: '周' + '日一二三四五六'[new Date(item.day + 'T12:00:00').getDay()] })
    }
  }
  // 从首个节点到末个节点独占一列，穿过其他经历时让对方的圆点落在旁边。
  const ends = []
  for (const track of tracks.values()) {
    const free = ends.findIndex(end => end < track.start)
    track.lane = free < 0 ? ends.length : free
    ends[track.lane] = track.end
    if (track.start === track.end) continue
    for (let i = track.start; i <= track.end; i++) rows[i].lines.push(track)
  }
  return { rows, lanes: Math.max(1, ends.length) }
})
const rows = computed(() => timeline.value.rows)
const lanes = computed(() => timeline.value.lanes)
const active = computed(() => rows.value.find(row => row.day === props.reading)?.track.day)
const older = computed(() => pages.value.at(-1)?.earlier)
const newer = computed(() => pages.value[0]?.later)
const loading = ref('')
const failed = ref(false)
let revision = 0

// 同一本手账按需拼接相邻的有效月份。跨月点选时保留已经展开的日期和滚动位置。
async function extend(direction) {
  const day = direction === 'older' ? older.value : newer.value
  if (!day || loading.value) return
  const token = revision
  loading.value = direction
  failed.value = false
  try {
    const next = await getLifeTracks(props.characterId, null, null, { month: day.slice(0, 7) })
    if (token !== revision || pages.value.some(p => p.month === next.month)) return
    const el = scroll.value
    const height = el.scrollHeight
    pages.value = direction === 'older' ? [...pages.value, next] : [next, ...pages.value]
    await nextTick()
    if (direction === 'newer' && el.isConnected) el.scrollTop += el.scrollHeight - height
  } catch {
    if (token === revision) failed.value = true
  } finally {
    if (token === revision) loading.value = ''
  }
}
function onScroll() {
  const el = scroll.value
  if (!el?.isConnected) return
  position = { day: props.reading, top: el.scrollTop, height: el.clientHeight }
  if (!failed.value && el.scrollTop > 0 && el.scrollTop + el.clientHeight > el.scrollHeight - 64) extend('older')
}
function focusDate() {
  const el = scroll.value
  const row = el?.querySelector('[aria-pressed="true"]')
  if (!row || !el.isConnected) return
  // 开册时纸页有透视变换，按未变换的排版位置对齐日期。
  const top = row.offsetTop
  const bottom = top + row.offsetHeight
  if (top < el.scrollTop) el.scrollTop = top
  else if (bottom > el.scrollTop + el.clientHeight) el.scrollTop = bottom - el.clientHeight
}
watch(() => props.page, async page => {
  const index = pages.value.findIndex(p => p.month === page.month)
  const previous = pages.value[index]
  const reset = !previous || previous.earlier !== page.earlier || previous.later !== page.later
  if (reset) {
    ++revision
    loading.value = ''
    failed.value = false
    pages.value = [page]
  } else {
    pages.value = pages.value.map(p => p.month === page.month ? page : p)
  }
  if (reset) {
    await nextTick()
    if (scroll.value) scroll.value.scrollTop = 0
    focusDate()
    if (page.items.length > 0 && page.items.length < 6) extend('older')
  }
}, { immediate: true })
watch(() => props.reading, focusDate, { flush: 'post' })
// 保留翻阅到的位置。只有选了另一天、或可用空间改变时，才需要重新对齐选中项。
let resize
onActivated(() => {
  const el = scroll.value
  let height = el.clientHeight
  if (position?.day === props.reading && position.height === height) el.scrollTop = position.top
  else focusDate()
  resize = new ResizeObserver(() => {
    if (height !== el.clientHeight) focusDate()
    height = el.clientHeight
  })
  resize.observe(el)
})
onDeactivated(() => resize?.disconnect())
onBeforeUnmount(() => {
  resize?.disconnect()
  ++revision
})
</script>

<style scoped>
.history { height: 100%; min-height: 0; display: flex; flex-direction: column; container-type: size; }
.scroll {
  position: relative;
  --date-width: 40px;
  --inset: 15px;
  --pitch: min(18px, 26cqw / var(--lanes));
  --rail: calc(2 * var(--inset) + (var(--lanes) - 1) * var(--pitch));
  margin-top: clamp(8px, 3cqh, 18px);
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--j-rule) transparent;
  min-height: 0;
  overscroll-behavior: contain;
}
.scroll:focus-visible, .moment:focus-visible { outline-offset: -2px; }
/* 首行容纳月份分隔，其余两行平分经历高度，连线端点始终落在圆心。 */
.row { display: grid; grid-template: auto 1fr 1fr / minmax(0,1fr); }
.thread, .moment { --axis: calc(var(--inset) + var(--lane) * var(--pitch)); --ink: var(--j-teal); }
.related { --ink: var(--j-red); }
.thread {
  grid-area: 1 / 1 / 4;
  margin-left: calc(var(--date-width) + var(--axis) - 1px);
  width: 2px;
  background: var(--ink);
  opacity: .65;
  pointer-events: none;
  transition: opacity var(--dur-interaction);
}
.thread.start { grid-row-start: 3; }
.thread.end { grid-row-end: 3; }
.thread.related { opacity: 1; }
.moment { grid-area: 2 / 1 / 4; position: relative; display: grid; align-items: center; grid-template-columns: var(--date-width) var(--rail) minmax(0,1fr); min-height: clamp(76px,15cqh,104px); padding-block: 3px; text-align: left; cursor: pointer; }
time { text-align: center; color: var(--j-muted); display: grid; gap: 3px; }
time b { font: bold italic clamp(21px,6.3cqw,30px)/1 Georgia, serif; }
time small { font-size: var(--fs-sm); }
.node { justify-self: start; margin-left: calc(var(--axis) - 6px); width: 12px; height: 12px; background: var(--j-leaf); border: 1.6px solid var(--j-muted); border-radius: 50%; }
.linked .node { border: 2px solid var(--ink); }
.linked.related .node { background: var(--j-red); box-shadow: inset 0 0 0 2px var(--j-leaf); }
.moment[aria-pressed=true] .node { background: var(--j-red); border-color: var(--j-red); box-shadow: 0 0 0 2px var(--j-leaf), 0 0 0 3px var(--j-red); }
.snippet {
  margin-left: 4px;
  display: flex;
  gap: 8px;
  align-items: center;
  border-radius: 5px 12px 8px 6px;
  padding: 10px 12px;
  transition: background-color var(--dur-interaction);
}
.snippet div { min-width: 0; flex: 1; }
.snippet img { width: clamp(40px,12cqw,60px); aspect-ratio: 1; object-fit: cover; padding: 3px; background: var(--button-paper-bg); transform: rotate(4deg); box-shadow: var(--shadow-hard-sm); }
.row:nth-child(even) img { transform: rotate(-4deg); }
.snippet h3 { margin: 0; font: 600 clamp(17px,5.1cqw,24px)/1.3 var(--j-script); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.snippet p { font-size: clamp(13px,3.6cqw,16px); line-height: 1.55; margin: 4px 0 0; color: var(--j-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.moment:hover .snippet { background: color-mix(in srgb,var(--accent) 7%,transparent); }
.moment[aria-pressed=true] .snippet { background: color-mix(in srgb,var(--accent) 14%,transparent); }
.moment[aria-pressed=true] :is(h3,time) { color: var(--j-red); }
.divider, .more { margin-left: calc(var(--date-width) + var(--rail)); padding: 10px; font-size: var(--fs-sm); color: var(--j-muted); }
.divider { grid-area: 1 / 1; display: flex; gap: 10px; align-items: center; font-weight: 600; }
.divider::after { content:''; flex: 1; border-top: 1px solid var(--j-rule); }
.blank { color: var(--j-muted); padding: 2.5em 0; text-align: center; font: 400 20px/1.6 var(--j-script); }
.doodle { flex-shrink: 1; margin: auto 7% 4%; min-height: 0; max-height: 29cqh; color: var(--j-red); opacity: .62; pointer-events: none; }
@container desk (max-width:825px) {
  .doodle { display: none; }
  .scroll { --date-width: 31px; --inset: 11px; margin-top: 4px; }
  .moment { min-height: 52px; padding-block: 2px; }
  time { gap: 1px; }
  time b { font-size: 18px; }
  time small { font-size: 11px; }
  .snippet { padding: 5px 8px; }
  .snippet h3 { font-size: 16px; }
  .snippet p { margin: 0; font-size: var(--fs-sm); }
  .snippet img { width: 36px; }
  .blank { padding: 12px 0; font-size: 17px; }
}
</style>
