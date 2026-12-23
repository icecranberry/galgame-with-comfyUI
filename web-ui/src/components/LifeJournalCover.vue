<template>
  <article class="book" :class="{ 'show-month': calendar }" :aria-label="name + '的生活轨迹'">
    <section class="leaf left">
      <LifeJournalHeading v-model:calendar="calendar" :name="name" :month="page.month" />
      <Transition name="turn">
        <KeepAlive include="LifeJournalTimeline" :max="1">
          <LifeJournalMonth v-if="calendar" :page="page" :reading="reading" :replay="replay"
            @read="emit('read', $event)" @month="emit('month', $event)"
            @latest="emit('latest')" @replay="emit('replay', $event)" />
          <LifeJournalTimeline v-else :key="since" :character-id="characterId" :page="page" :reading="reading" :since="since"
            @read="emit('read', $event)" @latest="emit('latest')" @replay="emit('replay', $event)" />
        </KeepAlive>
      </Transition>
    </section>
    <div class="spine" aria-hidden="true"><i v-for="n in 7" :key="n" /></div>
    <section class="leaf right">
      <div class="entries" aria-live="polite">
        <Transition name="turn">
          <div v-if="item" :key="reading" class="entry">
            <div class="picture">
              <div v-if="images.length" class="snapshot" role="button" tabindex="0" aria-label="放大生活照"
                @click="enlarge()" @keydown.enter.prevent="enlarge()" @keydown.space.prevent="enlarge()">
                <img :src="images[0]" :alt="item.title" @error="broken.add($event.target.getAttribute('src'))" />
                <div class="expand">
                  <span v-if="images.length > 1">{{ images.length }} 张</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/></svg>
                </div>
              </div>
              <LifeJournalIllustration v-else :item="item" />
            </div>
            <div class="meta">
              <time :datetime="reading">{{ reading.slice(5).replace('-', '.') }}</time>
              <span>{{ item.start }}</span>
              <span v-if="item.location" class="location" :title="item.location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
                {{ item.location }}
              </span>
              <span class="status" :class="item.phase">{{ phase }}</span>
            </div>
            <h3 :title="item.title">「{{ item.title }}」</h3>
            <p class="excerpt">{{ item.description || item.result }}</p>
          </div>
          <div v-else key="empty" class="empty">
            <LifeJournalSketch />
            <strong>{{ hasNeighbors ? '这个月没留下记录' : emptyTitle }}</strong>
            <p v-if="!hasNeighbors">{{ emptyHint }}</p>
            <linshe-button v-else variant="link" @click="emit('latest')">回到最近的经历 →</linshe-button>
          </div>
        </Transition>
      </div>
      <footer v-if="item || hasNeighbors || replay">
        <linshe-button v-if="item" variant="link" size="lg" @click="detail = true">
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14"/>
          </svg>
          <strong>看当天详情 →</strong>
        </linshe-button>
        <linshe-button v-if="item?.previousDay" size="sm" variant="link" @click="emit('replay', item.since, item.previousDay)">↶ 上一次</linshe-button>
        <div class="paging">
          <linshe-button v-for="(day,i) in [previous, next]" :key="i" variant="icon" tone="surface" size="lg" touch-target
            :aria-label="i ? '下一条经历' : '上一条经历'" :title="day || ''" :disabled="!day" @click="emit('read', day)">
            <svg width="17" height="17" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
              <path :d="i ? 'm6 3 5 5-5 5' : 'm10 3-5 5 5 5'" />
            </svg>
          </linshe-button>
        </div>
      </footer>
    </section>

    <linshe-modal v-model="detail" :title="name + '的这一天'" :transition-ms="300" anchor=".life-view" :suspended="previewActive">
      <div v-if="item" class="detail">
        <div class="when">
          <strong>{{ reading.replaceAll('-', '.') }}</strong>
          <span>{{ item.start }} – {{ item.end }}</span>
          <span class="status" :class="item.phase">{{ phase }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <span v-if="item.location">{{ item.location }}</span>
        <p>{{ item.description }}</p>
        <p v-if="item.result" class="result">{{ item.result }}</p>
        <div v-if="images.length" class="photos">
          <div v-for="(url,i) in images" :key="url" role="button" tabindex="0" :aria-label="'放大第' + (i+1) + '张照片'"
            @click="enlarge(i)" @keydown.enter.prevent="enlarge(i)" @keydown.space.prevent="enlarge(i)">
            <img :src="url" alt="" loading="lazy" />
          </div>
        </div>
      </div>
      <template v-if="item && (item.since && !replay || offerPhoto)" #footer>
        <linshe-button v-if="item.since && !replay" variant="ghost" @click="detail = false; emit('replay', item.since)">回看这件事</linshe-button>
        <linshe-button v-if="offerPhoto" variant="primary" :loading="pending" title="用「瞄一眼」为这段经历生成一张生活照"
          @click="emit('peek', item)">{{ pending ? '拍摄中' : '拍一张生活照' }}</linshe-button>
      </template>
    </linshe-modal>
  </article>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LifeJournalHeading from './LifeJournalHeading.vue'
import LifeJournalMonth from './LifeJournalMonth.vue'
import LifeJournalTimeline from './LifeJournalTimeline.vue'
import LifeJournalIllustration from './LifeJournalIllustration.vue'
import LifeJournalSketch from './LifeJournalSketch.vue'

const props = defineProps({
  name: String, page: Object, reading: String,
  since: String, characterId: Number, emptyTitle: String, emptyHint: String,
  canPeek: Boolean, pending: Boolean, previewActive: Boolean,
})
const emit = defineEmits(['read', 'month', 'latest', 'replay', 'preview', 'peek'])
const replay = computed(() => Boolean(props.since))
const calendar = defineModel('calendar', { type: Boolean, required: true })
const detail = ref(false)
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
function enlarge(index = 0) {
  emit('preview', images.value, index)
}
watch(() => props.reading, () => { detail.value = false })
</script>

<style scoped>
.book {
  --brass: color-mix(in srgb, var(--town-paper-line) 74%, var(--town-paper-accent));
  --leather: color-mix(in srgb, var(--button-paper-hover) 53%, var(--town-paper-ink));
  --shade: color-mix(in srgb, var(--town-paper-ink) 34%, transparent);
  --grid: color-mix(in srgb, var(--tavern-paper-line) 29%, transparent);
  align-self: center;
  justify-self: center;
  width: min(95cqw, max(790px, 164cqh - 68px), 1200px);
  height: clamp(472px, min(100cqh - 48px, 57cqw), 740px);
  box-sizing: border-box;
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: minmax(0, 1fr);
  padding: 7px 7px 11px;
  border-radius: 22px;
  background: var(--leather);
  box-shadow: 0 0 0 2px var(--town-paper-accent), 0 4px 1px var(--leather), 0 10px 20px var(--shade);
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
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 5.8cqh, 56px) 6.5% clamp(16px, 3.7cqh, 38px) 8%;
  border-radius: 5px 16px 16px 5px;
  background-image:
    linear-gradient(to right, var(--tavern-paper-shadow), transparent 9%),
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(to right, var(--grid) 1px, transparent 1px);
  background-size: auto, 26px 26px, 26px 26px;
}
.entries {
  display: grid;
  flex: 1;
  min-height: 0;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  container-type: size;
}
.entry, .empty {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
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
.meta, .when {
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
.entry h3, .excerpt { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.entry h3 {
  font: 600 clamp(19px, 5.8cqw, 30px)/1.35 var(--j-script);
  margin: clamp(7px,2.7cqh,16px) 0 0 -.3em;
  -webkit-line-clamp: 1;
}
.excerpt {
  font-size: clamp(14px, 4cqw, 18px);
  line-height: 1.72;
  margin: clamp(5px, 1.5cqh, 9px) 0 0;
  min-height: 3.44em;
  color: var(--j-muted);
  -webkit-line-clamp: 2;
}
footer, .paging { display: flex; align-items: center; gap: 10px; }
footer { padding-top: clamp(8px, 1.9cqh, 21px); }
.paging { margin-left: auto; }
.empty { justify-content: center; align-items: center; text-align: center; gap: 10px; }
.empty svg { width: 80%; max-height: 59%; }
.empty strong { font: 600 clamp(20px,5.7cqw,30px) var(--j-script); }
.empty p { margin: 0; color: var(--j-muted); font-size: var(--fs-md); line-height: 1.7; }
.detail { display: grid; gap: 10px; font-size: var(--fs-md); color: var(--j-muted); }
.detail .when { gap: 8px; font-size: var(--fs-sm); flex-wrap: wrap; }
.detail strong { color: var(--j-red); font: italic bold 21px Georgia, serif; }
.detail h3 { margin: 4px 0 0; font: 600 24px/1.35 var(--j-script); color: var(--j-ink); }
.detail p { font-size: var(--fs-md); line-height: 1.8; color: var(--j-ink); margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.detail .result { padding-top: 10px; border-top: 1px dashed var(--j-rule); color: var(--j-teal); }
.photos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(115px,100%),1fr)); gap: 8px; }
.photos div { cursor: zoom-in; text-align: left; }
.photos img { width: 100%; aspect-ratio: 4/3; display: block; object-fit: cover; border-radius: 6px; }
.turn-enter-active, .turn-leave-active { transition: opacity var(--dur-interaction), transform var(--dur-interaction) var(--ease-out); }
.turn-enter-from { opacity: 0; transform: translateY(8px) rotate(1deg); }
.turn-leave-to { opacity: 0; transform: translateY(-6px); pointer-events: none; }
@container desk (max-height: 522px) {
  .book { align-self: start; margin-block: 16px 28px; }
}
@container desk (max-width: 825px) {
  .book {
    grid-template-columns: minmax(0,1fr);
    grid-template-rows: clamp(202px,29cqh,260px) minmax(0,1fr);
    width: min(94cqw, max(360px,66cqh), 535px);
    height: clamp(628px,100cqh - 32px,890px);
    align-self: start;
    margin-block: 16px;
  }
  .book.show-month {
    --calendar-height: clamp(344px,85cqw,440px);
    grid-template-rows: var(--calendar-height) minmax(0,1fr);
    height: max(100cqh - 32px, var(--calendar-height) + 430px);
    max-height: 990px;
    align-self: start;
    margin-block: 16px;
  }
  .spine { display: none; }
  .left { border-radius: 15px 15px 0 0; padding: 0 4% 8px; background-image: none; }
  .right { border-top: 1px dashed var(--j-rule); border-radius: 0 0 15px 15px; padding: 32px 5.5% 14px; }
  .picture { max-height: 62cqh; }
  footer { flex-wrap: wrap; }
  .entry h3 { -webkit-line-clamp: 1; }
  .paging, footer { gap: 6px; }
}
@container (min-height: 385px) {
  .excerpt { -webkit-line-clamp: 3; }
}
@container (min-height: 505px) {
  .excerpt { -webkit-line-clamp: 4; }
}
@container desk (max-width: 825px) and (min-height: 660px) {
  .book { align-self: center; margin-block: 0; }
}
@container desk (max-width: 360px) {
  .right { padding-inline: 4%; }
  .paging, footer { gap: 2px; flex-wrap: wrap; }
}
@media (prefers-reduced-motion: reduce) {
  .turn-enter-active, .turn-leave-active, .snapshot img { transition: none; }
}
</style>
