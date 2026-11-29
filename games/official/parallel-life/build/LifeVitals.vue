<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { LIFE_STATS, lineLabels, loveLabel, talentEffects } from './engine.js'

const props = defineProps({ life: Object, talents: Array })
const order = ['chr', 'int', 'str', 'mny', 'spr']
const left = computed(() => Math.max(0, props.life.lifespan - props.life.age))
const roles = computed(() => lineLabels(props.life))
// The last change of each attribute floats beside its value for a moment, so a year's effect reads at a glance.
const moved = ref({})
let clearTimer
watch(() => [props.life.seed, props.life.loop, ...order.map(key => props.life.stats[key]), props.life.lifespan], (now, before) => {
  if (!before || now[0] !== before[0] || now[1] !== before[1]) return
  const next = {}
  ;[...order, 'lif'].forEach((key, index) => {
    const delta = now[index + 2] - before[index + 2]
    if (delta) next[key] = delta
  })
  if (!Object.keys(next).length) return
  moved.value = next
  clearTimeout(clearTimer)
  clearTimer = setTimeout(() => { moved.value = {} }, 1600)
})
onBeforeUnmount(() => clearTimeout(clearTimer))
const open = ref('')
const opened = computed(() => props.talents?.find(t => t.id === open.value))
const signed = n => (n > 0 ? '+' : '') + n
</script>
<template>
  <section class="vitals" aria-label="人生属性">
    <ul class="stat-row">
      <li v-for="key in order" :key="key" :class="['stat-' + key, { critical: (key === 'spr' || key === 'str') && life.stats[key] <= 1, debt: life.stats[key] < 0 }]">
        <small>{{ LIFE_STATS[key] }}</small><b>{{ life.stats[key] }}</b>
        <Transition name="stat-move"><i v-if="moved[key]" :key="moved[key]" :class="moved[key] > 0 ? 'gain' : 'loss'">{{ signed(moved[key]) }}</i></Transition>
      </li>
      <li class="stat-lif" :class="{ critical: left <= 5 }">
        <small>寿命</small><b>{{ life.lifespan }}</b>
        <Transition name="stat-move"><i v-if="moved.lif" :key="moved.lif" :class="moved.lif > 0 ? 'gain' : 'loss'">{{ signed(moved.lif) }}</i></Transition>
      </li>
    </ul>
    <div class="status-tags">
      <span v-for="role in roles" :key="role" class="role">{{ role }}</span>
      <span class="role">{{ loveLabel(life) }}<template v-if="life.kids.length"> · {{ life.kids.length }} 个孩子</template></span>
      <span v-for="tag in life.tags.slice(-5)" :key="tag">{{ tag }}</span>
    </div>
    <div v-if="talents?.length" class="talent-row" role="group" aria-label="本局天赋">
      <button v-for="t in talents" :key="t.id" type="button" class="talent-chip" :data-rarity="t.rarity"
        :aria-expanded="open === t.id" @click="open = open === t.id ? '' : t.id">{{ t.name }}</button>
    </div>
    <Transition name="page">
      <ul v-if="opened" :key="opened.id" class="talent-effects">
        <li v-for="line in talentEffects(opened)" :key="line">{{ line }}</li>
      </ul>
    </Transition>
  </section>
</template>
