<script setup>
import { computed } from 'vue'
import { lineLabels, loveLabel, STATS, trackLabel } from './engine.js'

const props = defineProps({ life: Object })
const colors = { chr: '#924f61', int: '#365d83', str: '#38786c', mny: '#986827', spr: '#b0473a' }
const order = ['chr', 'int', 'str', 'mny', 'spr']
const chart = computed(() => {
  const rows = props.life.trail || []
  const values = rows.flatMap(row => row.slice(1))
  const low = Math.min(0, ...values)
  const high = Math.max(10, ...values)
  const y = (n) => (38 - (n - low) / (high - low) * 33).toFixed(1)
  const span = Math.max(1, rows.length - 1)
  const series = order.map((k, i) => ({
    key: k,
    points: rows.map((row, n) => (3 + 284 * n / span).toFixed(1) + ',' + y(row[i + 1])).join(' ')
  }))
  return { series, zero: y(0) }
})
const left = computed(() => Math.max(0, props.life.lifespan - props.life.age))
const roles = computed(() => [trackLabel(props.life), ...lineLabels(props.life)])
</script>
<template>
  <section class="vitals" aria-label="人生属性与历年走势">
    <div class="vital-pair">
      <div :class="{ critical: life.stats.spr <= 1 }">
        <span>快乐 <b>{{ life.stats.spr }}</b></span>
        <meter aria-label="快乐" min="0" max="20" :value="life.stats.spr"></meter>
      </div>
      <div :class="{ critical: left <= 5 }">
        <span>寿命 <b>{{ life.lifespan }} <small>岁</small></b></span>
        <meter aria-label="已走过的寿命" min="0" :max="Math.max(1, life.lifespan, life.age)" :value="life.age"></meter>
      </div>
    </div>
    <svg viewBox="0 0 290 42" preserveAspectRatio="none" role="img" :aria-label="'出生至' + life.age + '岁五项属性走势'">
      <line x1="0" x2="290" :y1="chart.zero" :y2="chart.zero" stroke="currentColor" opacity=".3" stroke-dasharray="2 3" />
      <polyline v-for="s in chart.series" :key="s.key" :points="s.points" :stroke="colors[s.key]"
        fill="none" stroke-width="1.7" vector-effect="non-scaling-stroke" stroke-linejoin="round" />
    </svg>
    <div class="stats">
      <span v-for="(label, k) in STATS" :key="k" :style="{ '--series': colors[k] }">
        {{ label }} <b :class="{ debt: life.stats[k] < 0 }">{{ life.stats[k] }}</b>
      </span>
    </div>
    <div class="status-tags">
      <span v-for="role in roles" :key="role" class="role">{{ role }}</span>
      <span class="role">{{ loveLabel(life) }}<template v-if="life.kids.length"> · {{ life.kids.length }} 个孩子</template></span>
      <span v-for="tag in life.tags.slice(-5)" :key="tag">{{ tag }}</span>
    </div>
  </section>
</template>
