<template>
  <article class="life-entry" :class="[period, { live: item.phase === 'ongoing' }]" :style="{ '--i': Math.min(order, 5) }">
    <div class="times">
      <time :datetime="item.day + 'T' + item.start">{{ item.start }}</time>
      <time>{{ item.end }}</time>
    </div>
    <div class="rail" aria-hidden="true">
      <span class="orb">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
          <template v-if="period === 'night'">
            <path d="M10 3a9.1 9.1 0 1 0 11 11A8.5 8.5 0 0 1 10 3Z"/>
            <path d="M17 2v7m-3.5-3.5h7M21 9v2m-1-1h2"/>
          </template>
          <template v-else-if="period === 'dusk'">
            <path d="M3 16h18M6 20h12M6 16a6 6 0 0 1 12 0M12 4v3M4 8l1.8 1.8M20 8l-1.8 1.8"/>
          </template>
          <template v-else>
            <circle cx="12" cy="12" r="5"/>
            <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>
          </template>
        </svg>
      </span>
    </div>
    <div class="note">
      <div class="byline">
        <div class="author" role="button" tabindex="0" :aria-label="'查看' + item.name + '的全部经历'"
          @click="select" @keydown.enter.prevent="select" @keydown.space.prevent="select">
          <div class="portrait">
            <img v-if="item.person?.avatar_path" :src="item.person.avatar_path" alt="" loading="lazy" />
            <span v-else>{{ item.name[0] }}</span>
          </div>
          <span class="name">{{ item.name }}</span>
        </div>
        <span class="phase" :class="item.phase">{{ phaseLabel }}</span>
        <span class="compact-time">{{ item.start }} – {{ item.end }}</span>
        <div v-if="schedule || replay" class="links">
          <linshe-button v-if="replay" size="sm" variant="link" @click="$emit('select', item.characterId, item.since)">回看这件事</linshe-button>
          <linshe-button v-if="schedule" size="sm" variant="link" @click="$emit('schedule', item.characterId)">
            查看日程
            <svg class="arrow" width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>
          </linshe-button>
        </div>
      </div>
      <div class="subject">
        <h3>{{ item.title }}</h3>
        <span v-if="item.location" class="location">
          <svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>
          </svg>
          {{ item.location }}
        </span>
      </div>
      <p class="description">{{ item.description }}</p>
      <p v-if="item.result" class="result">{{ item.result }}</p>
      <div v-if="item.images.length" class="pictures">
        <div v-for="(url, i) in item.images" :key="url" class="photo" role="button" tabindex="0" :aria-label="'放大' + item.name + '的第' + (i + 1) + '张照片'"
          @click="$emit('preview', item.images, i)" @keydown.enter.prevent="$emit('preview', item.images, i)" @keydown.space.prevent="$emit('preview', item.images, i)">
          <img :src="url" :alt="item.title" loading="lazy" />
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'

const props = defineProps({
  item: { type: Object, required: true },
  order: { type: Number, required: true },
  schedule: Boolean,
  replay: Boolean,
})
const emit = defineEmits(['select', 'schedule', 'preview'])
const select = () => emit('select', props.item.characterId)
const period = computed(() => {
  const hour = Number(props.item.start.split(':')[0])
  return hour < 6 || hour >= 19 ? 'night' : hour >= 16 ? 'dusk' : 'day'
})
const phaseLabel = computed(() => {
  const { phase, effect } = props.item
  if (phase === 'past') return ({ progress: '有了进展', setback: '遇到困难', finished: '已完成', stopped: '已放下' })[effect] || '尝试过'
  return ({ planned: '已安排', ongoing: '进行中', checking: '待确认' })[phase]
})
</script>

<style scoped>
.life-entry {
  --tone: var(--j-sun);
  --slant: -4deg;
  --photo-size: 56px;
  --space: 21px;
  display: grid;
  grid-template-columns: 64px 32px 1fr;
  column-gap: var(--space);
  min-width: 0;
  color: var(--j-ink);
}
.life-entry:nth-child(odd) { --slant: 3deg; }
.life-entry.night { --tone: var(--j-night); }
.life-entry.dusk { --tone: var(--j-red); }
.times {
  display: flex;
  align-items: flex-end;
  flex-direction: column;
  gap: 4px;
  color: var(--j-muted);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  padding-top: 27px;
}
.times time:first-child { font: 700 21px/1.2 Georgia, serif; color: var(--j-ink); }
.rail { position: relative; display: flex; justify-content: center; padding-top: 23px; }
.rail::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  border-left: 2px dotted var(--j-rule);
}
.life-entry:first-of-type .rail::before { top: 34px; }
.life-entry:last-of-type .rail::before { bottom: auto; height: 34px; }
.life-entry:only-of-type .rail::before { display: none; }
.orb {
  position: relative;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--j-page);
  color: var(--tone);
  box-shadow: 0 0 0 4px var(--j-page);
}
.orb::before { content:''; position:absolute; inset:0; border-radius:inherit; background: currentColor; opacity:.1; }
.note {
  position: relative;
  padding: 23px 0 24px calc(var(--photo-size) + var(--space));
  min-width: 0;
  border-bottom: 1px dashed var(--j-rule);
  overflow-wrap: anywhere;
}
.life-entry:last-child .note { border-bottom: 0; }
.byline, .author, .links, .subject, .location, .pictures { display: flex; align-items: center; }
.byline { min-height: 32px; flex-wrap: wrap; gap: 6px 13px; }
.author { min-width: 0; gap: 10px; cursor: pointer; font-size: var(--fs-md); font-weight: 700; color: var(--j-teal); }
.portrait, .photo {
  padding: 4px;
  background: var(--button-paper-bg);
  border: 1px solid color-mix(in srgb, var(--tavern-paper-line) 45%, transparent);
  box-shadow: 0 2px 5px var(--tavern-paper-shadow), 0 1px 2px var(--tavern-paper-shadow);
  border-radius: 3px;
  transform: rotate(var(--slant));
}
.portrait {
  position: absolute;
  left: 0;
  top: 28px;
  width: var(--photo-size);
  height: calc(var(--photo-size) + 3px);
  padding-bottom: 7px;
  display: grid;
  place-items: center;
  font-size: 22px;
  color: var(--button-paper-ink);
}
.portrait::after {
  content: '';
  position: absolute;
  width: 57%;
  height: 10px;
  top: -5px;
  transform: rotate(-5deg);
  background: repeating-linear-gradient(110deg, transparent 0 4px, var(--button-paper-bg) 4px 6px), color-mix(in srgb, var(--tone) 60%, var(--button-paper-bg));
  opacity: .78;
}
.portrait img, .photo img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.phase {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--j-muted);
  font-size: var(--fs-sm);
  white-space: nowrap;
}
.phase::before { content:''; width: 7px; height: 7px; border-radius: 50%; border: 1.5px solid currentColor; }
.phase.planned { color: var(--j-night); }
.phase.ongoing { color: var(--j-red); font-weight: bold; }
.phase.past { color: var(--j-teal); }
.phase.past::before, .phase.ongoing::before { background: currentColor; }
.compact-time { display: none; }
.links { gap: 11px; margin-left: auto; }
.subject { gap: 4px 13px; flex-wrap: wrap; margin: 3px 0 7px; align-items: baseline; }
h3 {
  font: bold clamp(18px, 1.38vw, 23px)/1.5 'HarmonyOS Sans SC', sans-serif;
  letter-spacing: .02em;
  position: relative;
  isolation: isolate;
}
h3::before {
  content:'';
  position: absolute;
  inset: 62% -3px 6%;
  transform-origin: left center;
  transform: scaleX(0) rotate(-1deg);
  z-index: -1;
  background: color-mix(in srgb, var(--tone) 17%, transparent);
  border-radius: 18% 3% 24% 4%;
}
.location { font-size: 13px; gap: 4px; color: var(--j-muted); }
.location svg { flex-shrink: 0; }
p { font-size: 15px; line-height: 1.85; margin: 0; }
.description { color: color-mix(in srgb, var(--j-ink) 87%, var(--j-muted)); text-wrap: pretty; }
.result { margin: 10px 0 0; padding: 2px 0 2px 12px; color: var(--j-teal); border-left: 2px solid currentColor; }
.pictures { margin: 17px 0 6px; gap: 15px; flex-wrap: wrap; }
.photo { --slant: -2deg; width: min(220px, 44%); aspect-ratio: 4 / 3; padding: 6px 6px 14px; cursor: zoom-in; }
.photo:nth-child(even) { --slant: 2deg; }
@media (prefers-reduced-motion: no-preference) {
  .life-entry { animation: unfold var(--dur-interaction) var(--ease-out) calc(var(--i) * 45ms) backwards; }
  .portrait, .photo, .arrow, .orb svg, h3::before { transition: transform var(--dur-base) var(--ease-out); }
  .live .phase::before { animation: pulse 2.4s ease-in-out; }
  .life-entry:focus-within h3::before { transform: scaleX(1) rotate(-1deg); }
  .photo:focus-visible { transform: translateY(-3px) rotate(0deg); }
  @keyframes unfold { from { opacity: 0; transform: translateY(10px); } }
  @keyframes pulse { 50% { box-shadow: 0 0 0 4px color-mix(in srgb,currentColor 14%,transparent); } }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .life-entry:hover .portrait { transform: translateY(-2px) rotate(0deg); }
  .life-entry:hover h3::before { transform: scaleX(1) rotate(-1deg); }
  .life-entry:hover .orb svg { transform: rotate(18deg) scale(1.12); }
  .author:hover .portrait, .photo:hover { transform: translateY(-4px) rotate(0deg) scale(1.055); z-index: 1; }
  .links :hover .arrow { transform: translateX(2px); }
}
@media (max-width: 1250px) {
  .life-entry { --space: 13px; --photo-size: 48px; grid-template-columns: 56px 32px minmax(0,1fr); }
}
@media (max-width: 640px) {
  .life-entry { --space: 12px; --photo-size: 43px; grid-template-columns: 26px minmax(0,1fr); }
  .times { display: none; }
  .compact-time { display: inline; font-size: 12px; font-variant-numeric: tabular-nums; color: var(--j-muted); }
  .orb { width: 26px; height: 26px; }
  .orb svg { width: 18px; height: 18px; }
  .rail { padding-top: 17px; }
  .note { padding: 18px 0; display: flex; flex-direction: column; }
  .portrait { top: 19px; padding: 3px 3px 6px; }
  .byline { min-height: 48px; padding-left: 54px; gap: 3px 10px; align-content: center; }
  .subject { margin-top: 11px; }
  .links { width: 100%; justify-content: flex-end; }
  .description, .result { font-size: 14px; }
  .photo { width: calc(50% - 8px); padding: 4px 4px 9px; }
  .photo:only-child { width: min(85%, 230px); }
}
</style>
