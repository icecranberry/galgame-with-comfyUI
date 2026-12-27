<template>
  <div v-scan-foreground class="generation-scan-layer"><slot /></div>
</template>

<script setup>
import { vScanForeground } from '../composables/scanSnapshot.js'
</script>

<style scoped>
.generation-scan-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  container-type: size;
  pointer-events: none;
}
</style>
