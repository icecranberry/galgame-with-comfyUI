<template>
  <main class="extension-page" :class="{ 'is-module': root }">
    <header class="page-header">
      <linshe-button v-if="isMobile" size="sm" variant="icon" aria-label="打开侧栏" @click="toggleSidebar">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </linshe-button>
      <nav-icon v-if="root" :item="root" />
      <h2>{{ root?.title || page?.title || (loading ? '扩展加载中…' : '扩展页面未加载') }}</h2>
      <linshe-button variant="link" size="sm" @click="router.push('/settings/mods')">Mod 管理</linshe-button>
    </header>
    <div v-if="tabs.length" ref="tabWrap" class="section-strip">
      <linshe-tabs
        class="sections" :model-value="page.path" :options="tabs" :aria-label="root.title + '子页'"
        @update:model-value="path => router.push(path)"
      />
    </div>
    <mod-slot v-if="page" :key="page.key" :owner="page.id" :name="'page.' + page.slug" :context="{ query: route.query }" />
  </main>
</template>

<script setup>
import { computed, inject, ref, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ModSlot from '../components/mods/ModSlot.vue'
import NavIcon from '../components/NavIcon.vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheTabs from '../components/ui/LinsheTabs.vue'
import { codePages, codeReady, codeSyncing } from '../stores/modCode.js'
import { canManageMods } from '../stores/mods.js'
import { navGroups, navRoots } from '../stores/modNavigation.js'

const route = useRoute(), router = useRouter()
const isMobile = inject('isMobile', false), toggleSidebar = inject('toggleMobileSidebar', null)
const toast = inject('toast', null)
const tabWrap = ref(null)
const loading = computed(() => !codeReady.value || codeSyncing.value)
const page = computed(() => codePages.value.find(item => item.id === route.params.extension && item.slug === route.params.page))
const root = computed(() => {
  if (!page.value?.nav) return null
  return navRoots.value.find(item => item.key === (page.value.nav.parent || page.value.key))
})
const tabs = computed(() => {
  const parent = root.value, entries = parent && navGroups.value[parent.key]
  if (!entries?.length) return []
  const options = [parent, ...entries].map(item => ({
    label: item.key === parent.key ? parent.nav.homeTitle : item.title,
    value: item.path, title: item.title + ' · ' + item.key,
  }))
  return options.map(option => options.some(other => other !== option && other.label === option.label)
    ? { ...option, label: option.label + ' · ' + option.value.slice('/extensions/'.length) } : option)
})
watch([tabs, page], async () => {
  await nextTick()
  const wrap = tabWrap.value, selected = wrap?.querySelector('[aria-selected="true"]')
  if (!selected) return
  const box = wrap.getBoundingClientRect(), child = selected.getBoundingClientRect()
  if (child.right > box.right) wrap.scrollLeft += child.right - box.right + 4
  else if (child.left < box.left) wrap.scrollLeft += child.left - box.left - 4
}, { immediate: true })

// A page can disappear while it is open in another window. Wait for the
// entire client refresh (including replacement imports) before falling back.
let lastPage
watch([page, loading], ([current, busy]) => {
  if (current) { lastPage = current; return }
  if (busy || !route.params.extension) return
  const key = route.params.extension + '/' + route.params.page
  const parent = lastPage?.key === key && navRoots.value.find(p => p.key === lastPage.nav?.parent)
  toast?.('扩展页面已停用或未加载')
  router.replace(parent?.path || (canManageMods.value ? '/settings/mods' : '/chat'))
}, { immediate: true, flush: 'post' })
</script>

<style scoped>
.extension-page { padding: 20px; height: 100%; min-height: 0; overflow: auto; }
.page-header { display: flex; gap: 12px; align-items: center; max-width: 860px; margin: 0 auto 20px; }
.page-header h2 { margin: 0; flex: 1; min-width: 0; font-size: var(--fs-xl); overflow-wrap: anywhere; }
.page-header > svg { color: var(--accent); flex: none; }
.is-module .page-header, .is-module .mod-slot, .section-strip { max-width: 1080px; margin-inline: auto; }
.section-strip { overflow-x: auto; padding-bottom: 4px; margin-bottom: 14px; }
.sections { grid-auto-columns: max-content; width: max-content; min-width: min(100%, 320px); }
@media (max-width: 560px) {
  .extension-page { padding: 12px; }
  .page-header { gap: 7px; margin-bottom: 14px; }
  .page-header h2 { font-size: var(--fs-lg); }
  .page-header > svg { display: none; }
}
</style>
