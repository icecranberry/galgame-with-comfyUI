<script setup>
import { computed, ref } from 'vue'
import { lifeSummary, lineLabels, loveLabel, RANKS, TRACKS } from './engine.js'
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
const result = computed(() => props.run.life.result)
const summary = computed(() => lifeSummary(props.run.life))
const roles = computed(() => {
  const life = props.run.life
  const careers = Object.entries(life.best).sort((a, b) => b[1] - a[1]).slice(0, 2)
    .map(([id, rank]) => TRACKS[id].name + '·' + TRACKS[id].ranks[rank - 1])
  return [...careers, ...lineLabels(life), loveLabel(life) + (life.kids.length ? ' · ' + life.kids.length + ' 个孩子' : '')]
})
const tags = computed(() => (props.run.life.tags || []).slice(-6))
// Keep the turning points: choices, talents, identity changes and legends, plus birth and the last word.
const entries = computed(() => {
  const logs = props.run.life.logs
  const turning = logs.map((row, index) => ({ ...row, index })).filter((row, n) =>
    n === 0 || row.kind === 'outcome' || row.kind === 'talent' || row.kind === 'death' ||
    row.mood === 'legend' || row.notes?.length)
  if (turning.length <= 18) return turning
  return [...turning.slice(0, 1), ...turning.slice(1, -1).filter((_, n, list) => n % Math.ceil(list.length / 16) === 0), turning.at(-1)]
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
        <small>{{ result.endingName }} · {{ run.life.age }} 岁收卷</small>
        <h3>{{ verdict.finalVerdictTitle || result.title }}</h3>
        <p>{{ RANKS[result.rank] }} · {{ result.score }} 分</p>
      </div>
      <b class="rank-seal">{{ result.rank }}</b>
    </section>
    <div class="chronicle-talents">
      <span v-for="t in run.talents" :key="t.id">{{ t.name }}</span>
    </div>
    <p v-if="verdict.finalChronicleSummary" class="summary">{{ verdict.finalChronicleSummary }}</p>
    <dl class="life-summary chronicle-summary">
      <div v-for="row in summary" :key="row.key" :class="'grade-' + row.level">
        <dt>{{ row.label }} <b>{{ row.value }}</b></dt>
        <dd><strong>{{ row.grade }}</strong>{{ row.text }}</dd>
      </div>
    </dl>
    <div class="scroll-overview">
      <div class="status-tags">
        <span v-for="role in roles" :key="role" class="role">{{ role }}</span>
        <span v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>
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
        </figcaption>
      </figure>
    </div>
    <ol class="chronicle-years">
      <li v-for="l in entries" :key="l.index">
        <b>{{ Math.max(0, l.age) }} 岁</b><span>{{ l.kind === 'outcome' ? l.label + ' → ' : '' }}{{ l.text }}</span>
      </li>
    </ol>
    <blockquote v-if="verdict.watchPartyReaction">
      “{{ verdict.watchPartyReaction }}”<cite>—— {{ run.characterName }}</cite>
    </blockquote>
  </article>
</template>
