<template>
  <div v-if="mounted.length || links.length" class="mod-slot" :data-slot="name">
    <mod-shortcuts v-if="links.length" :key="name + '/' + (context.characterId || context.groupId || '')" :links="links" :context="context" :title="name === 'studio' ? '照相馆扩展' : '扩展'" />
    <mod-mount
      v-for="client in mounted" :key="client.token + '/' + name + '/' + (context.characterId || context.groupId || '')"
      :view="client.views.get(name)" :owner="client.id" :context="context"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { codeClients, codePages } from '../../stores/modCode.js'
import ModMount from './ModMount.vue'
import ModShortcuts from './ModShortcuts.vue'

const props = defineProps({
  name: { type: String, required: true },
  owner: { type: String, default: '' },
  context: { type: Object, default: () => ({}) },
})
const mounted = computed(() => codeClients.value.filter(client =>
  (!props.owner || props.owner === client.id) && client.views.has(props.name)))
// Orphaned and closed third-party sections must disappear from contextual
// shortcuts as well as the navbar and the management page.
const links = computed(() => codePages.value
  .filter(page => page.shortcuts.includes(props.name) && (!props.owner || props.owner === page.id))
  .map(page => {
    const client = codeClients.value.find(item => item.id === page.id)
    return { ...page, token: client.token, view: client.views.get('page.' + page.slug) }
  }))
</script>

<style scoped>
.mod-slot { min-width: 0; animation: mod-appear .3s ease; }
.mod-slot[data-slot^="chat."] {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 6px 16px;
  max-height: 23vh; overflow-y: auto; flex: none; position: relative;
}
.mod-slot[data-slot="character"], .mod-slot[data-slot="studio"] { display: grid; gap: 12px; margin: 10px 0; }
.mod-slot[data-slot="settings"] { display: grid; gap: 12px; grid-column: 1 / -1; }
@keyframes mod-appear { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .mod-slot { animation: none; } }
</style>
