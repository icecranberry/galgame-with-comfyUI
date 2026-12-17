<template>
  <div class="mod-shortcuts">
    <linshe-button size="sm" @click="open = true">{{ links.length === 1 ? links[0].title : title + ' · ' + links.length }}</linshe-button>
    <linshe-modal v-model="open" :title="links.length === 1 ? links[0].title : title" wide :z-index="11500">
      <linshe-select v-if="links.length > 1" v-model="path" class="mod-picker" aria-label="选择扩展" :options="options" />
      <transition name="mod-switch" mode="out-in">
        <mod-mount
          v-if="selected" :key="selected.token + selected.path"
          :view="selected.view" :owner="selected.id" :context="context"
        />
      </transition>
    </linshe-modal>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import ModMount from './ModMount.vue'

const props = defineProps({
  title: { type: String, default: '扩展' },
  links: { type: Array, required: true },
  context: { type: Object, required: true },
})
const open = ref(false)
const path = ref(props.links[0].path)
const selected = computed(() => props.links.find(link => link.path === path.value))
const options = computed(() => props.links.map(link => ({
  label: props.links.some(other => other !== link && other.title === link.title) ? link.title + ' · ' + link.id : link.title,
  value: link.path,
})))
watch(selected, next => {
  if (!next) {
    open.value = false
    path.value = props.links[0]?.path
  }
})
</script>

<style scoped>
.mod-shortcuts { min-width: 0; }
.mod-picker { margin-bottom: 16px; }
.mod-switch-enter-active, .mod-switch-leave-active { transition: opacity .3s ease; }
.mod-switch-enter-from, .mod-switch-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .mod-switch-enter-active, .mod-switch-leave-active { transition: none; }
}
</style>
