<script setup>
import { computed } from 'vue'
import { STATS } from './engine.js'

const props = defineProps({ life: Object })
const colors = { chr: '#924f61', int: '#365d83', str: '#38786c', mny: '#986827' }
const chart = computed(() => {
  const logs = props.life.logs
  const values = logs.flatMap((row) => Object.keys(STATS).map((k) => row.stats[k]))
  const low = Math.min(0, ...values)
  const high = Math.max(10, ...values)
  const y = (n) => (38 - (n - low) / (high - low) * 33).toFixed(1)
  const series = Object.keys(STATS).map((k) => ({
    key: k,
    points: logs.map((row) => (3 + 284 * row.age / Math.max(1, props.life.age)).toFixed(1) + ',' + y(row.stats[k])).join(' ')
  }))
  return { series, zero: y(0) }
})
</script>
<template>
  <section class="vitals" aria-label="人生属性与历年走势">
    <div class="vital-pair">
      <div :class="{ critical: life.stats.spr <= 3 }">
        <span>心态 <b>{{ life.stats.spr }}</b></span>
        <meter aria-label="心态" min="0" max="25" :value="life.stats.spr"></meter>
      </div>
      <div :class="{ critical: life.stats.lif - life.age <= 5 }">
        <span>寿元 <b>{{ life.stats.lif }} <small>岁</small></b></span>
        <meter aria-label="已走过的寿元" min="0" :max="Math.max(1, life.stats.lif, life.age)" :value="life.age"></meter>
      </div>
    </div>
    <svg viewBox="0 0 290 42" preserveAspectRatio="none" role="img" :aria-label="'出生至' + life.age + '岁四项属性走势'">
      <line x1="0" x2="290" :y1="chart.zero" :y2="chart.zero" stroke="currentColor" opacity=".3" stroke-dasharray="2 3" />
      <polyline v-for="s in chart.series" :key="s.key" :points="s.points" :stroke="colors[s.key]"
        fill="none" stroke-width="1.7" vector-effect="non-scaling-stroke" stroke-linejoin="round" />
    </svg>
    <div class="stats">
      <span v-for="(label, k) in STATS" :key="k" :style="{ '--series': colors[k] }">
        {{ label }} <b :class="{ debt: life.stats[k] < 0 }">{{ life.stats[k] }}</b>
      </span>
    </div>
    <div v-if="life.tags.length" class="status-tags">
      <span v-for="tag in life.tags.slice(-5)" :key="tag">{{ tag }}</span>
    </div>
  </section>
</template>
