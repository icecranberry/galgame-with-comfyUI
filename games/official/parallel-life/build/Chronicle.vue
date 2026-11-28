<script setup>
import { computed, ref } from 'vue'
import { routeLabel, RANKS, STATS } from './engine.js'
import { listFilmEntries } from './useFilmReel.js'
import header from '../web/assets/ui/life-scroll-header.png?inline'
import frame from '../web/assets/ui/film-strip-frame.png?inline'
import paperTexture from '../web/assets/ui/kozo-paper.webp?inline'
const props = defineProps({ run: Object, films: Object })
const emit = defineEmits(['preview'])
const paper = ref(null)
defineExpose({ paper })
const frames = computed(() => listFilmEntries(props.run))
const verdict = computed(() => props.run.reactions?.final || {})
const peak = computed(() => {
  const records = Object.entries(STATS).map(([k, label]) => ({
    label, value: Math.max(...props.run.life.logs.map((l) => l.stats[k]))
  }))
  return records.sort((a, b) => b.value - a.value)[0]
})
const tags = computed(() => [...new Set(props.run.life.logs.flatMap((l) => l.tagsAdded || [])
  .concat(props.run.life.tags || []))].slice(-6))
const entries = computed(() => {
  const life = props.run.life
  const milestones = new Set([0, ...(life.history || []).map((h) => h.age), life.age])
  const followups = new Set(Object.values(life.choices || {}).map((choice) => 'echo-' + choice.id))
  for (const row of life.logs) {
    if (row.events?.some((event) => followups.has(event))) milestones.add(row.age)
  }
  const extras = life.logs.filter((l) => l.highlight && !milestones.has(l.age))
  for (let i = 0; i < Math.min(3, extras.length); i++)
    milestones.add(extras[Math.floor((i * extras.length) / 3)].age)
  return life.logs.filter((l) => milestones.has(l.age))
})
</script>
<template>
  <article ref="paper" class="chronicle" :style="{ backgroundImage: 'url(' + paperTexture + ')' }">
    <header class="chronicle-head">
      <img :src="header" alt="" />
      <div>
        <span>{{ run.characterName }} 的平行世界</span>
        <h2>平行人生长卷</h2>
      </div>
    </header>
    <section class="chronicle-verdict">
      <div>
        <small>{{ routeLabel(run.life.route) }} · {{ run.life.age }} 岁收卷</small>
        <h3>{{ verdict.finalVerdictTitle || run.life.result.type }}</h3>
        <p>{{ RANKS[run.life.result.rank] }} · {{ run.life.result.score }} 分</p>
      </div>
      <b class="rank-seal">{{ run.life.result.rank }}</b>
    </section>
    <div class="chronicle-talents">
      <span v-for="t in run.talents" :key="t.id">{{ t.name }}</span>
    </div>
    <p v-if="verdict.finalChronicleSummary" class="summary">{{ verdict.finalChronicleSummary }}</p>
    <div class="scroll-overview">
      <span>在世 <b>{{ run.life.age }} 年</b></span>
      <span>四维峰值 <b>{{ peak.label }} {{ peak.value }}</b></span>
      <div v-if="tags.length" class="status-tags"><span v-for="tag in tags" :key="tag">{{ tag }}</span></div>
    </div>
    <div v-if="frames.length" class="contact-sheet">
      <figure v-for="shot in frames" :key="shot.key">
        <div
          class="film-print"
          :class="{ pending: shot.status === 'pending' }"
          :role="shot.status === 'ready' ? 'button' : undefined"
          :tabindex="shot.status === 'ready' ? 0 : undefined"
          :aria-label="shot.status === 'ready' ? '查看原图 · ' + shot.label : undefined"
          @click="shot.status === 'ready' && emit('preview', shot.key)"
          @keydown.enter="shot.status === 'ready' && emit('preview', shot.key)"
          @keydown.space.prevent="shot.status === 'ready' && emit('preview', shot.key)"
        >
          <img v-if="shot.status === 'ready' && (films[shot.key] || shot.url)" class="film-subject"
            :src="films[shot.key] || shot.url" :alt="shot.caption || shot.label" />
          <span v-else-if="shot.proofStyle" class="scene-proof" :style="shot.proofStyle" aria-hidden="true"></span>
          <strong v-else class="postal">{{ shot.status === 'pending' ? '显影中' : '人生底片' }}</strong>
          <img :src="frame" class="film-edge" alt="" />
        </div>
        <figcaption>
          <span v-if="shot.age != null">{{ shot.age }} 岁 · </span>{{ shot.label }}
          <small v-if="shot.caption && shot.caption !== shot.label && !shot.caption.includes(shot.label)">{{ shot.caption }}</small>
        </figcaption>
      </figure>
    </div>
    <ol class="chronicle-years">
      <li v-for="l in entries" :key="l.age">
        <b>{{ l.age }} 岁</b><span>{{ l.text }}</span>
      </li>
    </ol>
    <blockquote v-if="verdict.watchPartyReaction">
      “{{ verdict.watchPartyReaction }}”<cite>—— {{ run.characterName }}</cite>
    </blockquote>
  </article>
</template>
