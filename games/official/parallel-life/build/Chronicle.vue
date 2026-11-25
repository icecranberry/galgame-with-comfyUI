<script setup>
import { computed, ref } from 'vue'
import { routeLabel, RANKS } from './engine.js'
import header from '../web/assets/ui/life-scroll-header.png?inline'
import frame from '../web/assets/ui/film-strip-frame.png?inline'
import paperTexture from '../web/assets/ui/kozo-paper.webp?inline'
const props = defineProps({ run: Object, films: Object })
const emit = defineEmits(['preview'])
const paper = ref(null)
defineExpose({ paper })
const entries = computed(() => {
  const life = props.run.life,
    milestones = [0, life.youthAge, life.primeAge, life.age]
  const extras = life.logs.filter((l) => l.highlight && !milestones.includes(l.age))
  for (let i = 0; i < Math.min(3, extras.length); i++)
    milestones.push(extras[Math.floor((i * extras.length) / 3)].age)
  return life.logs.filter((l) => milestones.includes(l.age))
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
        <h3>{{ run.reactions.final.finalVerdictTitle }}</h3>
        <p>{{ RANKS[run.life.result.rank] }} · {{ run.life.result.score }} 分</p>
      </div>
      <b class="rank-seal">{{ run.life.result.rank }}</b>
    </section>
    <div class="chronicle-talents">
      <span v-for="t in run.talents" :key="t.id">{{ t.name }}</span>
    </div>
    <p class="summary">{{ run.reactions.final.finalChronicleSummary }}</p>
    <div class="contact-sheet">
      <figure v-for="key in ['prime', 'final']" :key="key">
        <div
          class="film-print"
          :class="{ pending: run.media[key]?.status === 'pending' }"
          :role="run.media[key]?.url || run.media[key]?.portrait ? 'button' : undefined"
          :tabindex="run.media[key]?.url || run.media[key]?.portrait ? 0 : undefined"
          @click="emit('preview', key)"
          @keydown.enter="emit('preview', key)"
          @keydown.space.prevent="emit('preview', key)"
        >
          <img v-if="films[key]" class="film-subject" :src="films[key]" :alt="run.media[key]?.caption" /><strong
            v-else
            class="postal"
            >{{ run.media[key]?.status === 'pending' ? '显影中' : run.characterName.slice(0, 3) }}</strong
          >
          <img :src="frame" class="film-edge" alt="" />
        </div>
        <figcaption>
          {{ run.media[key]?.caption }}<small v-if="run.media[key]?.status === 'fallback'">本体纪念邮戳</small>
        </figcaption>
      </figure>
    </div>
    <ol class="chronicle-years">
      <li v-for="l in entries" :key="l.age">
        <b>{{ l.age }} 岁</b><span>{{ l.text }}</span>
      </li>
    </ol>
    <blockquote>
      “{{ run.reactions.final.watchPartyReaction }}”<cite>—— {{ run.characterName }}</cite>
    </blockquote>
  </article>
</template>
