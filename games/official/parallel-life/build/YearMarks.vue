<script setup>
import { computed } from 'vue'
import { LIFE_STATS } from './engine.js'
const props = defineProps({ row: Object })
const changes = computed(() => Object.entries(props.row?.deltas || {}).filter(([, n]) => n))
</script>
<template>
  <span v-if="changes.length || row?.tagsAdded?.length || row?.tagsRemoved?.length" class="year-marks">
    <small v-for="[key, n] in changes" :key="key" :class="n > 0 ? 'gain' : 'loss'">
      {{ LIFE_STATS[key] }} {{ n > 0 ? '+' : '' }}{{ n }}
    </small>
    <small v-for="tag in row.tagsAdded" :key="'+' + tag">获得 · {{ tag }}</small>
    <small v-for="tag in row.tagsRemoved" :key="'-' + tag">告别 · {{ tag }}</small>
  </span>
</template>
