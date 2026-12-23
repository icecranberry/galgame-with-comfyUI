<template>
  <section class="month" aria-label="手账月历">
    <div class="week"><span v-for="w in '一二三四五六日'" :key="w">{{ w }}</span></div>
    <Transition name="sheet">
      <div :key="page.month" class="dates" :style="{ '--rows': Math.ceil((first + length) / 7) }">
        <template v-for="(cell, i) in cells" :key="i">
          <div v-if="cell.item" role="button" tabindex="0" class="marked"
            :aria-current="cell.date === page.day ? 'date' : undefined"
            :aria-label="cell.date + ' ' + cell.item.title" :aria-pressed="cell.date === reading" :title="cell.item.title"
            @click="emit('read', cell.date)" @keydown.enter.prevent="emit('read', cell.date)" @keydown.space.prevent="emit('read', cell.date)">
            <div class="stamp" :style="{ '--tilt': ((cell.day * 13) % 17 - 8) + 'deg' }">
              <img v-if="cell.item.images.length && !broken.has(cell.item.images[0])" :src="cell.item.images[0]" alt=""
                loading="lazy" draggable="false" @error="broken.add(cell.item.images[0])" />
              <LifeJournalIllustration v-else :item="cell.item" mini />
              <b>{{ cell.day }}</b>
            </div>
          </div>
          <span v-else-if="cell.day" class="date" :class="{ today: cell.date === page.day, future: cell.date > page.day }">{{ cell.day }}</span>
          <span v-else aria-hidden="true" />
        </template>
      </div>
    </Transition>
    <footer>
      <nav v-if="canFlip" class="turns" aria-label="翻月">
        <div v-for="step in [-1, 1]" :key="step" class="flip" role="button" :tabindex="canTurn(step) ? 0 : -1"
          :aria-label="step < 0 ? '上个月' : '下个月'" :aria-disabled="!canTurn(step)" :class="{ 'is-disabled': !canTurn(step) }"
          @click="flip(step)" @keydown.enter.prevent="flip(step)" @keydown.space.prevent="flip(step)">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10 3 5 8l5 5" />
          </svg>
          {{ step < 0 ? '上月' : '下月' }}
        </div>
      </nav>
      <div class="caption">
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 20Q6 14 17 6M7 14C6 7 14 4 21 3c0 4-2 8-5 10l-4 1 2 1q-3 2-8 1M9 21q4-2 6-1t6-1"/>
      </svg>
        <div v-if="replay || item?.since" class="ink-link" role="button" tabindex="0"
          @click="toggleReplay" @keydown.enter.prevent="toggleReplay" @keydown.space.prevent="toggleReplay">
          {{ replay ? '全部经历' : '只看这件事' }}
        </div>
        <span v-else-if="!showLatest" :title="item?.title">{{ item?.title || (canFlip ? '这个月没有记录' : '留给接下来的日子') }}</span>
        <div v-if="showLatest" class="ink-link" role="button" tabindex="0" @click="emit('latest')"
          @keydown.enter.prevent="emit('latest')" @keydown.space.prevent="emit('latest')">回到最近</div>
      </div>
      <svg v-if="!canFlip" class="flourish" width="67" height="30" viewBox="0 0 67 30" stroke="currentColor" fill="none" stroke-width="1.2" stroke-linecap="round" aria-hidden="true">
        <path d="M2 22q25-8 36-19c-8-4-21 17-11 19S43 8 40 4q-4 1-4 10t13 5M5 27q20-6 45-3M12 3v8m-4-4h8m33 4v4m-2-2h4M59 6c-6-6-8 2 0 6 9-6 4-13 0-6Z"/>
      </svg>
    </footer>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import LifeJournalIllustration from './LifeJournalIllustration.vue'

const props = defineProps({ page: Object, reading: String, replay: Boolean })
const emit = defineEmits(['read', 'month', 'latest', 'replay'])
const broken = ref(new Set())
const number = computed(() => Number(props.page.month.slice(5)))
const year = computed(() => Number(props.page.month.slice(0, 4)))
const first = computed(() => (new Date(year.value, number.value - 1, 1).getDay() + 6) % 7)
const length = computed(() => new Date(year.value, number.value, 0).getDate())
const item = computed(() => props.page.items.find(entry => entry.day === props.reading))
const cells = computed(() => {
  const entries = new Map(props.page.items.map(entry => [entry.day, entry]))
  return Array.from({ length: length.value + first.value }, (_, i) => {
    if (i < first.value) return {}
    const day = i - first.value + 1
    const date = props.page.month + '-' + String(day).padStart(2, '0')
    return { day, date, item: entries.get(date) }
  })
})
const canFlip = computed(() => !!(props.page.earlier || props.page.later || props.page.month < props.page.day.slice(0, 7)))
const showLatest = computed(() => !!(props.page.later || (item.value && props.reading !== props.page.items[0]?.day)))
function toggleReplay() {
  emit('replay', props.replay ? '' : item.value.since)
}
function canTurn(step) {
  return step < 0 ? !!props.page.earlier : !!props.page.later || props.page.month < props.page.day.slice(0, 7)
}
function flip(step) {
  if (!canTurn(step)) return
  const d = new Date(year.value, number.value - 1 + step, 1)
  emit('month', d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'))
}
</script>

<style scoped>
.month {
  display: grid;
  container-type: size;
  grid-template: 11% minmax(0, 1fr) max(12%, 44px) / minmax(0, 1fr);
  min-height: 0;
  color: var(--j-ink);
  height: 100%;
}
.week, .dates { display: grid; grid-template-columns: repeat(7,minmax(0,1fr)); place-items: center; }
.week { border-bottom: 1px solid var(--j-rule); font: 500 clamp(13px,4cqw,20px) var(--j-script); }
.week span:nth-last-child(-n+2) { color: var(--j-red); }
.dates {
  grid-area: 2 / 1;
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  padding-block: 2cqh;
  font: 400 clamp(16px, 5cqw, 26px)/1 Georgia, serif;
  color: var(--j-muted);
}
.date { position: relative; }
.date.today { color: var(--j-red); font-weight: bold; }
.date.today::before { content: ''; position: absolute; inset: -.35em -.5em; border: 2px solid; border-radius: 57% 44% 51% 46%; transform: rotate(-10deg); }
.future { opacity: .46; }
.marked { width: 100%; height: 100%; display: grid; place-items: center; text-align: center; cursor: pointer; }
.stamp {
  width: min(12cqw, calc(64cqh / var(--rows)));
  aspect-ratio: 1;
  box-sizing: border-box;
  position: relative;
  background: var(--button-paper-bg);
  padding: 3px;
  border-radius: 3px;
  box-shadow: 0 2px 6px color-mix(in srgb,var(--town-paper-ink) 27%,transparent);
  transform: rotate(var(--tilt));
  transition: transform var(--dur-interaction), box-shadow var(--dur-interaction);
}
.stamp > :is(svg, img) { display: block; width: 100%; height: 100%; object-fit: cover; }
.stamp b {
  position: absolute;
  left: -4%;
  bottom: -7%;
  font: bold clamp(12px,.73em,20px)/1.45 Georgia, serif;
  color: var(--town-paper-ink);
  background: var(--button-paper-bg);
  border-radius: 50%;
  min-width: 1.52em;
  box-shadow: var(--shadow-hard-sm);
}
.marked[aria-current=date] .stamp::after {
  content: '';
  position: absolute;
  bottom: -2px;
  right: -3px;
  width: .36em;
  height: .36em;
  border-radius: 50%;
  background: var(--button-paper-hover);
  border: 1px solid var(--button-paper-bg);
}
.marked[aria-pressed=true] .stamp { outline: 2.5px solid var(--j-red); transform: rotate(3deg) scale(1.06); }
.marked[aria-pressed=true] b { color: var(--on-accent); background: var(--button-paper-hover); }
.marked:is(:hover, :focus-visible) .stamp { transform: rotate(0) translateY(-3px) scale(1.13); z-index: 1; }
footer, .caption, .flip, .ink-link { display: flex; align-items: center; }
footer {
  border-top: 1px dashed var(--j-rule);
  padding-top: 1cqh;
  color: var(--j-red);
  font: 500 clamp(15px,4.5cqw,22px)/1.3 var(--j-script);
  gap: 8px;
}
.turns { display: contents; }
.flip, .ink-link { cursor: pointer; text-align: center; justify-content: center; min-height: 40px; white-space: nowrap; }
.flip { gap: 3px; color: var(--j-muted); font-size: .92em; }
.flip:last-child { order: 2; flex-direction: row-reverse; }
.flip:last-child svg { transform: rotate(180deg); }
.flip.is-disabled { cursor: default; opacity: .4; }
.caption { flex: 1; min-width: 0; gap: 10px; }
.caption span { text-overflow: ellipsis; white-space: nowrap; overflow: hidden; }
.caption svg { flex: none; }
.turns + .caption { justify-content: center; }
.turns + .caption svg { display: none; }
.ink-link + .ink-link::before { content: ''; width: 2px; height: 2px; border-radius: 50%; background: currentColor; margin-right: 10px; }
.ink-link:is(:hover,:focus-visible), .flip:not(.is-disabled):is(:hover,:focus-visible) { color: var(--j-red); text-decoration: underline; text-underline-offset: .24em; }
.flourish { flex: none; }
.sheet-enter-active, .sheet-leave-active { transition: opacity var(--dur-interaction), transform var(--dur-interaction); }
.sheet-enter-from { opacity: 0; transform: translateX(8px); }
.sheet-leave-to { opacity: 0; transform: translateX(-8px); pointer-events: none; }
@container (max-width: 320px) {
  .caption, footer { gap: 4px; }
  .ink-link + .ink-link::before { margin-right: 4px; }
  .caption svg { display: none; }
  .flourish { width: 46px; }
  .stamp { padding: 2px; }
}
@media (prefers-reduced-motion: reduce) {
  .sheet-enter-active, .sheet-leave-active, .stamp { transition: none; }
}
</style>
