<script setup>
import { computed } from 'vue'
import { ACHIEVEMENTS, LIFE_STATS } from './engine.js'
const props = defineProps({ row: Object })
const achievementName = new Map(ACHIEVEMENTS.map(item => [item.id, item.name]))
const changes = computed(() => Object.entries(props.row?.deltas || {}).filter(([, n]) => n))
const gained = computed(() => props.row?.gained || props.row?.tags || [])
const lost = computed(() => props.row?.lost || [])
const notes = computed(() => props.row?.notes || [])
const trophies = computed(() => (props.row?.achievements || []).map(id => achievementName.get(id)).filter(Boolean))
</script>
<template>
  <span v-if="changes.length || gained.length || lost.length || notes.length || trophies.length" class="year-marks">
    <small v-for="name in trophies" :key="'*' + name" class="trophy">成就 · {{ name }}</small>
    <small v-for="note in notes" :key="'!' + note" class="note">{{ note }}</small>
    <small v-for="[key, n] in changes" :key="key" :class="n > 0 ? 'gain' : 'loss'">
      {{ LIFE_STATS[key] }} {{ n > 0 ? '+' : '' }}{{ n }}
    </small>
    <small v-for="tag in gained" :key="'+' + tag">获得 · {{ tag }}</small>
    <small v-for="tag in lost" :key="'-' + tag">告别 · {{ tag }}</small>
  </span>
</template>
