<template>
  <div v-if="failed" role="alert" class="code-failed">{{ owner }} 的面板暂时不可用</div>
  <component :is="view" v-else :context="boundContext" />
</template>

<script setup>
import { computed, ref, onBeforeUnmount, onErrorCaptured, onActivated, onDeactivated } from 'vue'
const props = defineProps({
  owner: { type: String, required: true },
  view: { type: [Object, Function], required: true },
  context: { type: Object, required: true },
})
const failed = ref(false)
// RPC work can finish after the user has changed chats. The underlying
// editor is reused. Never let the old panel write through to its successor.
const generation = ref(0)
let active = true
function detach() { active = false; generation.value++ }
onBeforeUnmount(detach)
onDeactivated(detach)
onActivated(() => { active = true })
const boundContext = computed(() => {
  const context = props.context
  const issued = generation.value
  const current = () => active && !failed.value && issued === generation.value
  if (typeof context.applyOutfit === 'function' || typeof context.applyFrame === 'function') {
    const bound = { ...context }
    for (const action of ['applyOutfit', 'applyFrame']) {
      if (typeof context[action] === 'function') {
        bound[action] = value => current() && context === props.context && context[action](value)
      }
    }
    return bound
  }
  if (typeof context.appendDraft !== 'function') return context
  return { ...context, appendDraft(text) {
    if (!current() || typeof text !== 'string'
        || context.characterId !== props.context.characterId || context.groupId !== props.context.groupId) return false
    return context.appendDraft(text) !== false
  } }
})
onErrorCaptured(error => {
  failed.value = true
  console.warn('[mods]', props.owner, error)
  return false
})
</script>

<style scoped>
.code-failed { font-size: var(--fs-base); color: var(--danger); }
</style>
