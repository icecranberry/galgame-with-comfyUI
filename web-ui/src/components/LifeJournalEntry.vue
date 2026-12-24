<template>
  <article class="life-entry" :class="{ second: order % 2, solo: !prior }" :data-day="item.day">
    <div class="body">
      <div
        class="signature" role="button" tabindex="0"
        :aria-label="'打开个人手账，' + item.name + '，' + dateLabel(item.day) + ' ' + item.start"
        @click="open(item)"
        @keydown.enter.prevent="open(item)"
        @keydown.space.prevent="open(item)"
      >
        <span class="identity">
          <span class="portrait">
            <img v-if="item.person?.avatar_path && item.person.avatar_path !== brokenAvatar" :src="item.person.avatar_path" alt="" loading="lazy" @error="brokenAvatar = item.person.avatar_path" />
            <span v-else>{{ Array.from(item.name)[0] }}</span>
            <svg viewBox="0 0 50 50" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M14 4C-5 13-1 42 19 47C39 53 56 29 44 12C38 3 25 0 14 5" stroke-width="1.3"/>
              <path d="M38 47Q45 43 48 34M3 11L7 7" stroke-linecap="round" stroke-width="2"/>
            </svg>
          </span>
          <strong>{{ item.name }}</strong>
          <svg class="chevron" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m5 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="thread" aria-hidden="true"></span>
        <span class="when">
          <time :datetime="item.day" :title="item.day">{{ dateLabel(item.day) }}</time>
          <span class="hour">{{ item.start }}<template v-if="item.end"> – {{ item.end }}</template></span>
        </span>
      </div>
      <div class="writing">
        <header class="headline">
          <h2>{{ item.title }}</h2>
          <span v-if="item.phase !== 'past'" class="phase">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="8" stroke-dasharray="35 2 2 2 2 2"/>
              <path d="M10 5v5l3 2"/>
            </svg>
            {{ phaseLabel }}
          </span>
          <span v-else-if="phaseLabel" class="effect">{{ phaseLabel }}</span>
        </header>
        <LifeJournalPassage :item="item"/>
      </div>
    </div>

    <div class="picture">
      <LifeJournalSnapshot :item="item" :eager="order < 2" @preview="preview"/>
    </div>

    <aside v-if="prior" class="earlier" :aria-label="item.name + '的前篇'">
      <div v-if="prior.images?.length" class="thumbnail">
        <LifeJournalSnapshot :item="prior" small @preview="preview"/>
      </div>
      <div class="earlier-text">
        <div
          class="backpage" role="button" tabindex="0"
          :aria-label="'打开' + prior.name + '的前篇 ' + dateLabel(prior.day) + ' ' + prior.title"
          @click="open(prior)" @keydown.enter.prevent="open(prior)" @keydown.space.prevent="open(prior)"
        >
          <span class="reference">
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
              <path d="m7 3-5 5 5 5M3 8h8q7 0 7 8"/>
            </svg>
            前篇 <time :datetime="prior.day" :title="prior.day">{{ dateLabel(prior.day) }}</time>
          </span>
          <strong>{{ prior.title }}<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="m5 3 5 5-5 5"/></svg></strong>
        </div>
        <LifeJournalPassage :item="prior" compact/>
      </div>
    </aside>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import LifeJournalSnapshot from './LifeJournalSnapshot.vue'
import LifeJournalPassage from './LifeJournalPassage.vue'

const props = defineProps({
  item: { type: Object, required: true },
  prior: Object,
  order: { type: Number, required: true },
  today: { type: String, required: true },
})
const emit = defineEmits(['select', 'preview'])
const brokenAvatar = ref('')
const open = entry => emit('select', entry.characterId, entry.day)
const preview = (images, index) => emit('preview', images, index)
const dateLabel = day => (day.slice(0, 4) === props.today.slice(0, 4) ? day.slice(5) : day).replaceAll('-', '.')
const phaseLabel = computed(() => {
  const { phase, effect } = props.item
  if (phase === 'past') return ({ progress: '有了进展', setback: '遇到困难', finished: '已完成', stopped: '已放下', attempt: '尝试过' })[effect]
  return ({ planned: '已安排', ongoing: '进行中', checking: '待确认' })[phase]
})
</script>

<style scoped>
.life-entry {
  --note: color-mix(in srgb, var(--j-muted) 78%, var(--j-ink));
  --pen: color-mix(in srgb, var(--j-red) 88%, var(--j-ink));
  --tape: var(--accent-light);
  --slant: 1.35deg;
  --column-gap: clamp(32px, 4.3vw, 64px);
  min-width: 0;
  color: var(--j-ink);
  overflow-wrap: anywhere;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0,1fr) 44%;
  grid-template-areas: 'body picture' 'prior picture';
  grid-template-rows: auto 1fr;
  align-items: start;
  gap: 16px var(--column-gap);
  padding-block: clamp(26px, 2.45vw, 38px);
}
.life-entry + .life-entry { border-top: 1px solid var(--j-rule); }
.life-entry + .life-entry::before {
  content: '';
  position: absolute;
  width: 6px;
  height: 6px;
  top: -4px;
  left: calc(50% - 3px);
  transform: rotate(45deg);
  background: var(--pen);
  box-shadow: 0 0 0 5px var(--j-page);
}
.body { grid-area: body; min-width: 0; }
.writing { margin-top: 12px; }
.headline {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 5px 13px;
}
h2 {
  margin: 0;
  font-size: clamp(23px, 2vw, 30px);
  line-height: 1.4;
  letter-spacing: .03em;
  text-wrap: pretty;
}
.headline + * { margin-top: 9px; }
.phase, .effect {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--fs-base);
  line-height: 1.6;
  color: var(--note);
}
.phase, .effect { white-space: nowrap; color: var(--j-teal); }
.phase { font-weight: 700; color: var(--j-red); font-size: var(--fs-md); }
.phase svg { flex: none; align-self: center; }
.body, .earlier-text { container: voice / inline-size; }
.life-entry.second {
  --pen: var(--j-teal);
  --tape: var(--accent-3);
  --slant: -1.45deg;
  grid-template-columns: 44% minmax(0,1fr);
  grid-template-areas: 'picture body' 'picture prior';
}
.picture { grid-area: picture; min-width: 0; align-self: center; margin: 9px 6px 8px 0; }
.second .picture { margin-inline: 6px 0; }
.solo .body { align-self: center; grid-row: 1 / 3; }
.earlier {
  grid-area: prior;
  display: flex;
  gap: 17px;
  border-top: 1px dashed var(--j-rule);
  padding-top: 10px;
  min-width: 0;
}
.thumbnail { flex: 0 0 19%; margin: 10px 1px 3px 3px; }
.earlier-text { flex: 1; min-width: 0; }
.backpage {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1px 12px;
  margin-bottom: 2px;
  min-height: 40px;
  text-align: left;
  cursor: pointer;
}
.reference {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  color: var(--pen);
  font-size: var(--fs-base);
  font-weight: 650;
}
.reference time { font: italic bold 17px/1.2 Georgia, serif; }
.backpage strong { font-size: 15px; line-height: 1.5; }
.backpage strong svg { margin-left: 4px; vertical-align: -.06em; color: var(--pen); }
@media (hover: hover) and (pointer: fine) {
  .backpage:hover strong { color: var(--pen); text-decoration: underline; text-underline-offset: 4px; }
}
@container desk (max-width: 1060px) {
  .life-entry { --column-gap: 34px; grid-template-columns: minmax(0, 1fr) 42%; }
  .life-entry.second { grid-template-columns: 42% minmax(0,1fr); }
  .thumbnail { flex-basis: 21%; }
}
@container desk (max-width: 880px) {
  .life-entry { --column-gap: 23px; grid-template-areas: 'body picture' 'prior prior'; }
  .life-entry.second { grid-template-areas: 'picture body' 'prior prior'; }
  .solo .body { grid-row: auto; }
  .life-entry.solo { grid-template-rows: auto; grid-template-areas: 'body picture'; }
  .life-entry.solo.second { grid-template-areas: 'picture body'; }
  .thumbnail { flex-basis: 105px; }
}
@container desk (max-width: 730px) {
  .life-entry { padding-block: 22px; }
  .life-entry, .life-entry.second {
    grid-template-columns: minmax(0,1fr);
    grid-template-areas: 'body' 'picture' 'prior';
    grid-template-rows: auto;
    row-gap: 14px;
  }
  .life-entry.solo, .life-entry.solo.second { grid-template-areas: 'body' 'picture'; }
  .picture, .second .picture { width: min(95%, 430px); margin: 7px auto 3px; }
  .writing { margin-top: 6px; }
  h2 { font-size: 22px; }
  .headline { gap: 4px 9px; }
  .headline + * { margin-top: 6px; }
  .earlier { display: block; padding-top: 8px; }
  .earlier::after { content: ''; display: block; clear: both; }
  .thumbnail { float: right; width: 24%; max-width: 100px; margin: 9px 3px 5px 13px; }
  .earlier-text { container-type: normal; }
  .backpage { column-gap: 9px; min-height: 44px; }
}
@container desk (max-width: 440px) {
  .life-entry { padding-block: 17px 21px; }
  .earlier-text { line-height: 1.65; }
}
@container desk (max-width: 365px) {
  .thumbnail { width: 26%; }
  h2 { font-size: 20px; }
}

.signature {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  min-height: 44px;
  min-width: 0;
  gap: 4px 9px;
  cursor: pointer;
  text-align: left;
  color: var(--pen);
}
.identity, .when { display: flex; align-items: center; gap: inherit; min-width: 0; }
.when { flex-wrap: wrap; margin-left: auto; justify-content: end; }
.portrait {
  position: relative;
  width: 44px;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 50%;
  background: var(--j-leaf);
  box-shadow: var(--shadow-xs);
}
.portrait img { position: absolute; width: 90%; height: 90%; border-radius: 50%; object-fit: cover; }
.portrait svg { position: absolute; inset: -3%; width: 106%; opacity: .8; }
.signature strong { min-width: 0; font-size: 19px; letter-spacing: .04em; line-height: 1.35; overflow-wrap: anywhere; }
.chevron { flex: none; margin-left: -6px; transition: transform var(--dur-interaction) var(--ease-out); }
.thread { flex: 1; height: 1px; background: var(--j-rule); margin-inline: 6px; }
.signature time {
  font: italic bold 23px/1 Georgia, serif;
  letter-spacing: -.03em;
  color: var(--j-red);
}
.hour { white-space: nowrap; color: var(--note); font-size: var(--fs-md); font-variant-numeric: tabular-nums; }
@media (hover: hover) and (pointer: fine) {
  .signature:hover strong { text-decoration: underline; text-underline-offset: 5px; }
  .signature:hover .chevron { transform: translateX(3px); }
}
@container voice (max-width: 425px) {
  .signature { column-gap: 7px; }
  .portrait { width: 37px; }
  .signature strong { font-size: 17px; }
  .signature time { font-size: 20px; }
  .hour { font-size: var(--fs-base); }
  .thread { margin-inline: 1px; }
}
@container voice (max-width: 326px) {
  .signature { column-gap: 5px; }
  .portrait { width: 32px; }
  .signature strong { font-size: var(--fs-md); }
  .signature time { font-size: 18px; }
  .hour { font-size: var(--fs-sm); }
}
@media (prefers-reduced-motion: reduce) {
  .signature:hover .chevron { transform: none; }
}
</style>
