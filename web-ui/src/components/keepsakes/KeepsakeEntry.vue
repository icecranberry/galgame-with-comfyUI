<template>
  <div class="keepsake-entry">
    <linshe-button variant="ghost" size="sm" :title="label" :aria-label="label" @click="open()">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10h18v10H3zM2 10l2-6h16l2 6zM7 7h10" />
        <path d="M12 18c-6-3.5-2.6-7.6 0-5 2.6-2.6 6 1.5 0 5Z" fill="currentColor" stroke-width="1" />
      </svg>
      <span class="entry-label">{{ ready ? '拆回礼' : '纪念盒' }}</span>
    </linshe-button>
    <span v-if="ready" class="ready" aria-hidden="true"></span>
    <KeepsakeBox
      v-if="loaded" v-model="visible" :character="character" :target="target" :today="today"
      @changed="refresh" @draft="emit('draft', $event)"
    />
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { request } from '../../api/index.js'
import LinsheButton from '../ui/LinsheButton.vue'
const KeepsakeBox = defineAsyncComponent(() => import('./KeepsakeBox.vue'))
const props = defineProps({ character: { type: Object, required: true } })
const emit = defineEmits(['draft'])
const visible = ref(false)
const loaded = ref(false)
const ready = ref(false)
const today = ref('')
const target = ref(null)
const route = useRoute()
const router = useRouter()
const label = computed(() => ready.value ? '纪念盒里有回礼可以拆开' : '纪念盒')
let timer, revision = 0

function open(item = null) {
  target.value = item
  loaded.value = visible.value = true
}
watch(() => route.query.keepsake, value => {
  if (Number(route.params.id) !== props.character.id || typeof value !== 'string') return
  const match = /^(meetup|photo)\.([\w-]{1,160})$/.exec(value)
  if (!match) return
  open({ kind: match[1], sourceId: match[2] })
  const query = { ...route.query }
  delete query.keepsake
  router.replace({ query })
}, { immediate: true })

async function refresh() {
  clearTimeout(timer)
  const version = ++revision
  if (document.hidden) return
  try {
    const status = await request('/keepsakes/' + props.character.id + '/status', { cache: 'no-store' })
    if (version !== revision) return
    ready.value = status.ready
    today.value = status.today
    if (status.waiting) {
      timer = setTimeout(refresh, Math.max(1000, Math.min(status.untilMidnight || 3600000, 3600000)))
    }
  } catch {
    if (version === revision) timer = setTimeout(refresh, 300000)
  }
}
onMounted(() => {
  refresh()
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  revision++
  clearTimeout(timer)
  document.removeEventListener('visibilitychange', refresh)
})
</script>

<style scoped>
.keepsake-entry { position:relative; flex:none; width:fit-content }
.ready { position:absolute; width:9px; height:9px; border-radius:50%; top:2px; right:2px; background:var(--accent); box-shadow:0 0 0 2px var(--bg-secondary); pointer-events:none }
@media(max-width:900px) { .entry-label { display:none } }
</style>
