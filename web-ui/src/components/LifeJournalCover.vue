<template>
  <article class="book" :class="{ 'show-month': calendar }" :aria-label="name + '的生活轨迹'">
    <section class="leaf left">
      <LifeJournalHeading v-model:calendar="calendar" :name="name" :month="page.month" />
      <Transition name="turn">
        <KeepAlive include="LifeJournalTimeline" :max="1">
          <LifeJournalMonth v-if="calendar" :page="page" :reading="reading"
            @read="selectDay" @month="emit('month', $event)" />
          <LifeJournalTimeline v-else :character-id="characterId" :page="page" :reading="reading" @read="selectDay" />
        </KeepAlive>
      </Transition>
    </section>
    <div class="spine" aria-hidden="true"><i v-for="n in 7" :key="n" /></div>
    <section class="leaf right" aria-label="翻阅手账正文" tabindex="0"
      @wheel="wheel" @touchstart.passive="touchStart" @touchend.passive="touchEnd" @touchcancel="touch = null">
      <div class="entries" aria-live="polite">
        <Transition :name="backward ? 'backward' : 'forward'" @before-leave="sheet => sheet.inert = true"
          @before-enter="turning = true" @after-enter="finishTurn" @enter-cancelled="cancelTurn">
          <div v-if="item" :key="reading + ':' + turn" class="sheet">
            <div ref="entry" class="entry">
              <div v-if="!index" class="picture">
                <div v-if="images.length" class="snapshot" role="button" tabindex="0" aria-label="放大生活照"
                  @click="emit('preview', images, 0)" @keydown.enter.prevent="emit('preview', images, 0)" @keydown.space.prevent="emit('preview', images, 0)">
                  <img :src="images[0]" :alt="item.title" draggable="false" @error="broken.add($event.target.getAttribute('src'))" />
                  <div class="expand">
                    <span v-if="images.length > 1">{{ images.length }} 张</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/></svg>
                  </div>
                </div>
                <template v-else>
                  <LifeJournalIllustration :item="item" />
                  <div v-if="offerPhoto" class="shoot">
                    <linshe-button size="sm" :loading="pending" @click="emit('peek', item)">{{ pending ? '拍摄中' : '拍一张生活照' }}</linshe-button>
                  </div>
                </template>
              </div>
              <div class="meta">
                <time :datetime="reading">{{ reading.slice(5).replace('-', '.') }}</time>
                <span :title="item.start + ' – ' + item.end">{{ item.start }}</span>
                <span v-if="item.location" class="location" :title="item.location">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
                  {{ item.location }}
                </span>
                <span class="status" :class="item.phase">{{ phase }}</span>
              </div>
              <h3>「{{ item.title }}」</h3>
              <p class="prose">{{ fragment.body }}<span class="result">{{ fragment.result }}</span></p>
              <div class="prose probe" aria-hidden="true"></div>
            </div>
            <span v-if="pages.length > 1" class="folio" :aria-label="'第' + (index + 1) + '页，共' + pages.length + '页'">
              {{ index + 1 }} / {{ pages.length }}
            </span>
          </div>
          <div v-else key="empty" class="sheet empty">
            <LifeJournalSketch />
            <strong>{{ hasNeighbors ? '这个月没留下记录' : emptyTitle }}</strong>
            <p v-if="!hasNeighbors">{{ emptyHint }}</p>
          </div>
        </Transition>
      </div>
      <nav v-if="canFlip(-1) || canFlip(1)" class="page-tabs" aria-label="手账翻页">
        <div v-for="step in [-1, 1]" :key="step" class="page-tab" role="button"
          :class="{ 'is-disabled': !canFlip(step) }" :aria-disabled="!canFlip(step)" :tabindex="canFlip(step) ? 0 : -1"
          :aria-label="step < 0 ? '上一页' : '下一页'"
          @click="flip(step)" @keydown.enter.prevent="flip(step)" @keydown.space.prevent="flip(step)">
          <span class="ribbon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
              <path :d="step < 0 ? 'M20 12H4m7-7-7 7 7 7' : 'M4 12h16m-7-7 7 7-7 7'" />
            </svg>
            <span>{{ step < 0 ? '上一页' : '下一页' }}</span>
          </span>
        </div>
      </nav>
    </section>
  </article>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import { dialogueCharacters } from '../utils/galgameDialogue.js'
import { pageOnWheel } from '../utils/horizontalScroll.js'
import LifeJournalHeading from './LifeJournalHeading.vue'
import LifeJournalMonth from './LifeJournalMonth.vue'
import LifeJournalTimeline from './LifeJournalTimeline.vue'
import LifeJournalIllustration from './LifeJournalIllustration.vue'
import LifeJournalSketch from './LifeJournalSketch.vue'

const props = defineProps({
  name: String, page: Object, reading: String,
  characterId: Number, emptyTitle: String, emptyHint: String,
  canPeek: Boolean, pending: Boolean, previewActive: Boolean,
})
const emit = defineEmits(['read', 'month', 'flip', 'preview', 'peek'])
const calendar = defineModel('calendar', { type: Boolean, required: true })
const broken = ref(new Set())
const at = computed(() => props.page.items.findIndex(entry => entry.day === props.reading))
const item = computed(() => props.page.items[at.value])
const images = computed(() => item.value?.images.filter(url => !broken.value.has(url)) || [])
const previous = computed(() => props.page.items[at.value + 1]?.day || props.page.earlier)
const next = computed(() => props.page.items[at.value - 1]?.day || props.page.later)
const hasNeighbors = computed(() => !!(props.page.earlier || props.page.later))
const offerPhoto = computed(() => props.canPeek && !images.value.length && item.value?.day === props.page.day && item.value.phase !== 'planned')
const phase = computed(() => {
  const { phase, effect } = item.value
  if (phase === 'past') return ({ progress: '有了进展', setback: '遇到困难', finished: '已完成', stopped: '已放下' })[effect] || '尝试过'
  return ({ planned: '已安排', ongoing: '进行中', checking: '待确认' })[phase]
})

// 同一天的正文和公开结果连续排版。页码因重排改变时不播放翻页动画。
const entry = ref(null)
const pages = ref([''])
const index = ref(0)
const backward = ref(false)
const turn = ref(0)
const body = computed(() => item.value?.description || '')
const text = computed(() => [body.value, item.value?.result].filter(Boolean).join('\n'))
const fragment = computed(() => {
  const current = pages.value[index.value]
  const start = pages.value.slice(0, index.value).join('').length
  const split = Math.max(0, body.value.length - start)
  return { body: current.slice(0, split), result: current.slice(split) }
})

// 在末行内优先按句读断页，避免把标点、半个表情或引号留在下一页开头。
function pageBreak(chars, limit) {
  const closing = /[，。！？；：、…）」』”’》】,.!?;:)]/
  const earliest = Math.max(1, limit - 12)
  while (limit > 1 && (closing.test(chars[limit]) || /[（「『“‘《【(]/.test(chars[limit - 1]))) limit--
  for (let i = limit; i > earliest; i--) {
    if (chars[i - 1] === '\n' || (closing.test(chars[i - 1]) && !closing.test(chars[i]))) return i
  }
  return limit
}

let lastPageOf = ''
let layout
function paginate() {
  const el = entry.value
  if (!el?.clientHeight || !el.clientWidth) return
  const prose = el.querySelector('.prose')
  const probe = el.querySelector('.probe')
  const available = el.clientHeight - (prose.offsetTop - el.querySelector('.meta').offsetTop) - 1
  // 首页给照片和胶带留出空间，续页只排文字。用实际字体和浏览器断行规则测量。
  const line = parseFloat(getComputedStyle(prose).lineHeight)
  // 同一篇续页仅替换纸张。复用测量结果，避免每一翻和首轮 ResizeObserver 都重新二分断行。
  const size = [el.clientWidth, el.clientHeight, available, line, text.value]
  if (layout && size.every((value, i) => value === layout[i])) return
  layout = size
  const first = Math.max(Math.min(available, line * 3 + 1), available - el.clientHeight * .46)
  const offset = pages.value.slice(0, index.value).join('').length
  const rest = dialogueCharacters(text.value)
  const parts = []
  while (rest.length) {
    const height = parts.length ? available : first
    probe.textContent = rest.join('')
    if (probe.scrollHeight <= height) {
      parts.push(probe.textContent)
      break
    }
    let low = 1, high = rest.length - 1
    while (low < high) {
      const mid = Math.ceil((low + high) / 2)
      probe.textContent = rest.slice(0, mid).join('')
      if (probe.scrollHeight <= height) low = mid
      else high = mid - 1
    }
    parts.push(rest.splice(0, pageBreak(rest, low)).join(''))
  }
  probe.textContent = ''
  pages.value = parts.length ? parts : ['']
  let remaining = offset
  let page = 0
  while (page < pages.value.length - 1 && remaining >= pages.value[page].length) {
    remaining -= pages.value[page++].length
  }
  if (lastPageOf === props.reading) {
    page = pages.value.length - 1
    lastPageOf = ''
  }
  index.value = page
}

watch(() => props.reading, (day, old) => {
  layout = null
  backward.value = day < old
  index.value = 0
  pages.value = ['']
})
watch(entry, (el, _, cleanup) => {
  if (!el) return
  const observer = new ResizeObserver(paginate)
  observer.observe(el)
  observer.observe(el.querySelector('h3'))
  cleanup(() => observer.disconnect())
}, { flush: 'post' })
watch([entry, text, () => item.value?.title], paginate, { flush: 'post' })

function canFlip(step) {
  return step < 0 ? index.value > 0 || !!previous.value : index.value + 1 < pages.value.length || !!next.value
}
function selectDay(day) {
  lastPageOf = ''
  queuedStep = 0
  if (day !== props.reading) emit('read', day)
  else if (index.value) flip(-index.value)
}
// 快速连续操作最多保留一次后续翻页，避免多张半翻的纸叠在一起。
let turning = false
let queuedStep = 0
function cancelTurn() {
  turning = false
  queuedStep = 0
}
function finishTurn() {
  const step = queuedStep
  cancelTurn()
  if (step) flip(step)
}
function flip(step) {
  if (!canFlip(step)) return
  if (turning) {
    queuedStep = step
    return
  }
  const target = index.value + step
  if (target >= 0 && target < pages.value.length) {
    backward.value = step < 0
    index.value = target
    turn.value++
    emit('flip', Math.sign(step))
    return
  }
  // 向前回翻落在前一天的末页。直接从时间轴或月历选日期则从首页开始。
  lastPageOf = step < 0 ? previous.value : ''
  emit('read', step < 0 ? previous.value : next.value)
}
const pageWheel = pageOnWheel(flip)
function wheel(event) {
  if (canFlip(Math.sign(event.deltaY))) pageWheel(event)
}
let touch
function touchStart(event) {
  touch = event.touches.length === 1 ? event.touches[0] : null
}
function touchEnd(event) {
  if (!touch) return
  const dx = event.changedTouches[0].clientX - touch.clientX
  const dy = event.changedTouches[0].clientY - touch.clientY
  touch = null
  if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) flip(dx < 0 ? 1 : -1)
}
function keyFlip(event) {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || props.previewActive) return
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (!step || !canFlip(step) || document.querySelector('[role="dialog"]') ||
      event.target.closest?.('input, textarea, [contenteditable], .life-people')) return
  event.preventDefault()
  if (!event.repeat) flip(step)
}
function fontsLoaded() {
  layout = null
  paginate()
}
onMounted(() => {
  document.fonts?.addEventListener('loadingdone', fontsLoaded)
  window.addEventListener('keydown', keyFlip)
})
onBeforeUnmount(() => {
  document.fonts?.removeEventListener('loadingdone', fontsLoaded)
  window.removeEventListener('keydown', keyFlip)
})
</script>

<style scoped>
.book {
  --brass: color-mix(in srgb, var(--town-paper-line) 74%, var(--town-paper-accent));
  --leather: color-mix(in srgb, var(--button-paper-hover) 53%, var(--town-paper-ink));
  --shade: color-mix(in srgb, var(--town-paper-ink) 34%, transparent);
  --cover-shadow: 0 0 0 2px var(--town-paper-accent), 0 4px 1px var(--leather), 0 10px 20px var(--shade);
  --grid: color-mix(in srgb, var(--tavern-paper-line) 29%, transparent);
  align-self: center;
  justify-self: center;
  width: min(100cqw - 88px, max(790px, 164cqh - 68px), 1200px);
  margin-inline-end: 36px;
  height: clamp(472px, min(100cqh - 48px, 57cqw), 740px);
  box-sizing: border-box;
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: minmax(0, 1fr);
  padding: 7px 7px 11px;
  border-radius: 22px;
  background: var(--leather);
  box-shadow: var(--cover-shadow);
}
.leaf {
  position: relative;
  box-shadow: 0 2px 0 var(--tavern-paper-line), 0 4px 0 var(--tavern-paper-edge), 0 5px 1px var(--shade);
  min-width: 0;
  background-color: var(--j-leaf);
}
.left {
  display: grid;
  grid-template: auto minmax(0,1fr) / minmax(0,1fr);
  container-type: size;
  padding: 0 8% clamp(16px, 3cqh, 28px) 6.8%;
  border-radius: 16px 5px 5px 16px;
  background-image: linear-gradient(to left, var(--tavern-paper-shadow), transparent 9%);
}
.left > :is(.history, .month) { grid-area: 2 / 1; }
.spine {
  z-index: 2;
  position: absolute;
  inset: 9% auto 9% 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
}
.spine i {
  display: block;
  position: relative;
  width: clamp(42px, 7.9cqh, 60px);
  height: 14px;
  background: radial-gradient(circle at 7px, var(--town-paper-ink) 5px, var(--brass) 6px, transparent 7px),
    radial-gradient(circle at calc(100% - 7px), var(--town-paper-ink) 5px, var(--brass) 6px, transparent 7px);
  filter: drop-shadow(0 2px 1px var(--shade));
  transform: rotate(-5deg);
}
.spine i::after {
  content: '';
  position: absolute;
  inset: 2px 3px;
  border-radius: 9px;
  background: linear-gradient(var(--town-paper-ink), var(--brass) 25%, var(--button-paper-bg) 40%, var(--brass) 55%, var(--town-paper-ink) 85%);
  box-shadow: inset 0 0 3px var(--town-paper-ink);
}
.right {
  border-radius: 5px 16px 16px 5px;
  min-height: 0;
  touch-action: pan-y pinch-zoom;
}
.entries {
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  height: 100%;
  container-type: size;
  border-radius: inherit;
  isolation: isolate;
  /* 透视放大的纸边不能撑开外层桌面的滚动范围。 */
  overflow: clip;
  overflow-clip-margin: 6px;
}
.sheet {
  grid-area: 1 / 1;
  position: relative;
  min-width: 0;
  min-height: 0;
  padding: clamp(30px, 6.5cqh, 48px) 6.5% clamp(16px, 4cqh, 30px) 8%;
  border-radius: inherit;
  background-color: var(--j-leaf);
  background-image:
    linear-gradient(to right, var(--tavern-paper-shadow), transparent 9%),
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(to right, var(--grid) 1px, transparent 1px);
  background-size: auto, 26px 26px, 26px 26px;
  transform-origin: left center;
  backface-visibility: hidden;
}
.entry, .empty {
  display: flex;
  flex-direction: column;
}
.entry {
  height: 100%;
  position: relative;
  container-type: size;
}
.picture {
  position: relative;
  flex: 1;
  min-height: 0;
  max-height: 65cqh;
  margin: 0 0 clamp(10px,3.8cqh,23px);
  padding: 2.7% 2.7% 4.5%;
  box-sizing: border-box;
  background: var(--button-paper-bg);
  box-shadow: 0 1px 2px var(--shade), 0 5px 12px color-mix(in srgb, var(--shade) 58%, transparent);
  transform: rotate(-2deg);
}
.picture::before {
  content: '';
  position: absolute;
  z-index: 1;
  width: 34%;
  height: clamp(20px, 8cqw, 38px);
  left: 33%;
  top: 0;
  transform: translateY(-45%) rotate(5deg);
  background: repeating-linear-gradient(45deg, var(--accent) 0 6px, color-mix(in srgb,var(--accent) 50%,var(--button-paper-bg)) 6px 12px);
  opacity: .9;
  clip-path: polygon(0 0,100% 0,98% 17%,100% 35%,98% 57%,100% 79%,99% 100%,0 100%,1% 79%,0 64%,1% 48%,0 30%,2% 14%);
  pointer-events: none;
}
.snapshot, .snapshot img { display: block; width: 100%; height: 100%; }
.snapshot { position: relative; cursor: zoom-in; text-align: left; overflow: hidden; }
.snapshot img { object-fit: cover; object-position: center 35%; transition: transform var(--dur-interaction); }
.snapshot:hover img { transform: scale(1.025); }
.expand {
  display: flex;
  gap: 5px;
  align-items: center;
  position: absolute;
  bottom: 10px;
  right: 10px;
  padding: 8px;
  background: color-mix(in srgb,var(--cel-outline) 60%, transparent);
  color: var(--button-paper-bg);
  border-radius: 2em;
  font-size: var(--fs-sm);
  border: 1px solid color-mix(in srgb,var(--button-paper-bg) 70%, transparent);
}
.meta {
  display: flex;
  align-items: center;
  gap: clamp(8px,3cqw,17px);
  font-size: clamp(13px,3.6cqw,17px);
  color: var(--j-muted);
}
.meta time { color: var(--j-red); font: italic bold clamp(26px,8cqw,43px)/1 Georgia, serif; letter-spacing: -.03em; }
.location { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.location svg { vertical-align: -3px; }
.status { margin-left: auto; white-space: nowrap; color: var(--j-teal); font-size: var(--fs-sm); }
.status.planned { color: var(--j-night); }
.status.ongoing { color: var(--j-red); }
.status::before { display: inline-block; content: ''; margin-right: 5px; width: .58em; height: .58em; border-radius: 50%; border: 1.6px solid; }
.status.ongoing::before { background: currentColor; }
.entry h3 {
  font: 600 clamp(19px, 5.8cqw, 30px)/1.35 var(--j-script);
  margin: clamp(7px,2.7cqh,16px) 0 0 -.3em;
  overflow-wrap: anywhere;
}
.prose {
  flex: none;
  font-size: clamp(14px, 4cqw, 18px);
  line-height: 1.72;
  margin: clamp(5px, 1.5cqh, 9px) 0 0;
  color: var(--j-muted);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.probe { position: absolute; inset: 0 0 auto; height: 0; overflow: hidden; visibility: hidden; }
.result { color: var(--j-teal); }
.shoot { position: absolute; bottom: 11%; right: 6%; }
.folio {
  position: absolute;
  top: 7px;
  right: 6.5%;
  font: italic 14px Georgia, serif;
  letter-spacing: .06em;
  color: var(--j-muted);
}
/* 书签露出书封，命中区域固定，悬停只抽动织带。 */
.page-tabs {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: calc(100% - 6px);
  transform: translateY(-50%);
  display: grid;
  gap: 12px;
}
.page-tab {
  position: relative;
  width: 48px;
  height: 96px;
  cursor: pointer;
  text-align: center;
  border-radius: 3px 12px 12px 3px;
}
.ribbon {
  --cloth: color-mix(in srgb, var(--button-paper-hover) 72%, var(--accent));
  --hem: var(--leather);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid var(--hem);
  color: var(--button-paper-bg);
  background:
    linear-gradient(to right, var(--shade), transparent 23%),
    linear-gradient(to bottom, color-mix(in srgb, currentColor 14%, transparent), transparent 45%),
    var(--cloth);
  box-shadow: 0 3px 0 var(--hem), 2px 5px 6px var(--shade);
  transform-origin: left center;
  transition: transform var(--dur-base) var(--ease-out);
}
.ribbon::before {
  content: '';
  position: absolute;
  inset: 4px 4px 4px 0;
  border: 1px dashed currentColor;
  border-left: 0;
  border-radius: 0 8px 8px 0;
  opacity: .58;
}
.ribbon span {
  writing-mode: vertical-rl;
  font: 650 15px/1.15 var(--j-script);
  letter-spacing: .1em;
}
.page-tab.is-disabled { cursor: default; }
.is-disabled .ribbon {
  --cloth: color-mix(in srgb, var(--tavern-paper-line) 52%, var(--j-leaf));
  --hem: var(--tavern-paper-line);
  color: var(--j-muted);
}
.page-tab:focus-visible { outline: 2px solid var(--j-ink); outline-offset: 5px; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .page-tab:not(.is-disabled):is(:hover,:focus-visible) .ribbon { transform: scaleX(1.09); }
  .page-tab:not(.is-disabled):active .ribbon { transform: translateY(2px) scaleX(.98); }
}
.empty { justify-content: center; align-items: center; text-align: center; gap: 10px; }
.empty svg { width: 80%; max-height: 59%; }
.empty strong { font: 600 clamp(20px,5.7cqw,30px) var(--j-script); }
.empty p { margin: 0; color: var(--j-muted); font-size: var(--fs-md); line-height: 1.7; }
@media (prefers-reduced-motion: no-preference) {
  .book { --swing: cubic-bezier(.28, .16, .42, 1); }
  /* 开册时封皮先展开，合册时纸页先抬起，封皮随后收拢。 */
  .book:is(.journal-enter-active, .journal-leave-active) {
    --closed: scaleX(.42);
    z-index: 1;
    background: transparent;
    box-shadow: none;
    transform-origin: var(--open-at);
    animation: arrive var(--dur-interaction) var(--swing) both;
  }
  .book:is(.journal-enter-active, .journal-leave-active)::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: var(--leather);
    box-shadow: var(--cover-shadow);
    animation: unfold var(--dur-interaction) var(--ease-out) both;
  }
  :is(.journal-enter-active, .journal-leave-active) > .left {
    --fold: rotateY(67deg);
    --light: to left;
    transform-origin: right center;
  }
  :is(.journal-enter-active, .journal-leave-active) > .right {
    --fold: rotateY(-74deg);
    --light: to right;
    transform-origin: left center;
  }
  :is(.journal-enter-active, .journal-leave-active) > .leaf {
    animation: open-page var(--dur-interaction) var(--swing) both;
  }
  :is(.journal-enter-active, .journal-leave-active) > .leaf::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    background: linear-gradient(var(--light), var(--shade), transparent 45%, var(--tavern-paper-highlight) 78%, var(--shade));
    animation: shade var(--dur-interaction) var(--swing) both;
  }
  .book.journal-leave-active,
  .book.journal-leave-active::before,
  .journal-leave-active > .leaf,
  .journal-leave-active > .leaf::after {
    animation-direction: reverse;
  }
  @keyframes arrive {
    from { opacity: 0; transform: scale(.78) rotate(-1.6deg); }
    36% { opacity: 1; }
    to { transform: scale(1) rotate(0deg); }
  }
  @keyframes unfold { from { transform: var(--closed); } }
  @keyframes open-page { from { transform: perspective(3400px) var(--fold); } }
  @container desk (max-width: 825px) {
    .book:is(.journal-enter-active, .journal-leave-active) { --closed: scaleY(.64); }
    .book:is(.journal-enter-active, .journal-leave-active)::before { transform-origin: center calc(7px + var(--binding)); }
    :is(.journal-enter-active, .journal-leave-active) > .left {
      --fold: rotateX(-50deg);
      --light: to top;
      transform-origin: center bottom;
    }
    :is(.journal-enter-active, .journal-leave-active) > .right {
      --fold: rotateX(59deg);
      --light: to bottom;
      transform-origin: center top;
    }
  }

  /* 同一条曲线走完起纸、转动和落页，回翻沿原路径反向播放。 */
  .forward-leave-active, .backward-enter-active {
    z-index: 1;
    animation: lift var(--dur-interaction) var(--swing) both;
    box-shadow: 9px 0 22px var(--shade);
    will-change: transform;
  }
  .forward-enter-active, .backward-leave-active {
    animation: settle var(--dur-interaction) var(--swing) both;
  }
  .sheet:is(.forward-enter-active, .backward-leave-active, .forward-leave-active, .backward-enter-active)::after {
    content: '';
    position: absolute;
    pointer-events: none;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--shade), transparent);
    animation: shade var(--dur-interaction) var(--swing) both;
  }
  .sheet:is(.forward-leave-active, .backward-enter-active)::after {
    background: linear-gradient(90deg, var(--shade), transparent 42%, color-mix(in srgb,var(--button-paper-bg) 28%,transparent) 82%, var(--shade));
  }
  .backward-enter-active, .backward-leave-active,
  .sheet.backward-leave-active::after, .sheet.forward-leave-active::after { animation-direction: reverse; }
  @keyframes lift {
    from { transform: perspective(3400px) rotateY(0deg) skewY(0deg) scaleX(1); }
    to { transform: perspective(3400px) rotateY(-90deg) skewY(-1.4deg) scaleX(.72); }
  }
  @keyframes settle {
    from { transform: translateX(1.6%); }
    to { transform: translateX(0); }
  }
  @keyframes shade { from { opacity: .9; } to { opacity: 0; } }
}
.turn-enter-active, .turn-leave-active { transition: opacity var(--dur-interaction), transform var(--dur-interaction) var(--ease-out); }
.turn-enter-from { opacity: 0; transform: translateY(8px) rotate(1deg); }
.turn-leave-to { opacity: 0; transform: translateY(-6px); pointer-events: none; }
@container desk (max-height: 522px) {
  .book { align-self: start; margin-block: 16px 28px; }
}
@container desk (max-width: 825px) {
  .book {
    --binding: clamp(202px,29cqh,260px);
    grid-template-columns: minmax(0,1fr);
    grid-template-rows: var(--binding) minmax(0,1fr);
    width: min(100cqw - 88px, max(360px,66cqh), 535px);
    height: clamp(628px,100cqh - 32px,890px);
    align-self: start;
    margin-block: 16px;
  }
  .book.show-month {
    --calendar-height: clamp(344px,85cqw,440px);
    --binding: var(--calendar-height);
    height: max(100cqh - 32px, var(--calendar-height) + 430px);
    max-height: 990px;
    align-self: start;
    margin-block: 16px;
  }
  .spine { display: none; }
  .left { border-radius: 15px 15px 0 0; padding: 0 4% 8px; background-image: none; }
  .right { border-top: 1px dashed var(--j-rule); border-radius: 0 0 15px 15px; }
  .picture { max-height: 62cqh; }
  .sheet { padding: 32px 6% 14px; }
}
@container desk (max-width: 620px) {
  .book { margin-inline-end: 0; width: min(100% - 26px, max(360px,66cqh), 535px); }
  .sheet { padding-inline: max(6%, 21px); }
  .page-tabs {
    inset-inline: -16px;
    display: flex;
    justify-content: space-between;
    pointer-events: none;
  }
  .page-tab { width: 44px; height: 52px; pointer-events: auto; }
  .page-tab:focus-visible { outline: none; }
  .page-tab:focus-visible .ribbon { outline: 2px solid currentColor; outline-offset: -3px; }
  .page-tab:first-child { border-radius: 10px 3px 3px 10px; }
  .page-tab:first-child .ribbon { right: 14px; transform-origin: right center; }
  .page-tab:first-child .ribbon::before {
    inset-inline: 4px 0;
    border: 1px dashed currentColor;
    border-right: 0;
    border-radius: 6px 0 0 6px;
  }
  .page-tab:last-child .ribbon { left: 14px; }
  .ribbon span { display: none; }
  .ribbon svg { width: 18px; }
}
@container desk (max-width: 825px) and (min-height: 660px) {
  .book { align-self: center; margin-block: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .turn-enter-active, .turn-leave-active, .snapshot img { transition: none; }
}
</style>
