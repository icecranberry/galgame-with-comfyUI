<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ src: String, name: String, variant: { type: String, default: 'study' } })
const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  }
)
</script>
<template>
  <span class="portrait-mount" :class="'mount-' + variant">
    <span class="portrait-matte">
      <Transition name="portrait-switch">
        <img v-if="src && !failed" :key="src" :src="src" :alt="name" @error="failed = true" />
        <span v-else :key="name" class="portrait-monogram" :aria-label="name">{{ name?.slice(0, 1) }}</span>
      </Transition>
    </span>
  </span>
</template>
