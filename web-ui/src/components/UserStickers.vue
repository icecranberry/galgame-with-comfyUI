<template>
  <linshe-button size="sm" variant="ghost" :disabled="disabled" title="我的表情包" aria-label="我的表情包" @click="show">
    <span v-if="manage">我的表情包</span>
    <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><path stroke-linecap="round" d="M8 14q4 5 8 0M9 9v1m6-1v1"/>
    </svg>
  </linshe-button>
  <linshe-modal v-model="open" title="我的表情包" :close-disabled="busy" :z-index="12000">
    <div class="make">
      <linshe-input v-model="label" placeholder="想做什么表情？" maxlength="40" :disabled="busy" @keyup.enter="create" />
      <linshe-button variant="primary" :loading="busy" :disabled="!label.trim()" @click="create">制作</linshe-button>
    </div>
    <div v-if="error" class="hint" role="alert">{{ error }}</div>
    <div class="stickers">
      <article v-for="item in items" :key="item.id">
        <img :src="item.url" :alt="item.label" loading="lazy" />
        <span>{{ item.label }}</span>
        <linshe-button v-if="!manage" size="sm" :disabled="disabled || busy" @click="send(item)">发送</linshe-button>
        <linshe-button v-else size="sm" variant="ghost" :disabled="busy" @click="remove(item)">移出表情包</linshe-button>
      </article>
    </div>
  </linshe-modal>
</template>
<script setup>
import { ref } from 'vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheButton from './ui/LinsheButton.vue'
import { request } from '../api/index.js'
const props = defineProps({ manage: Boolean, disabled: Boolean })
const emit = defineEmits(['send'])
const open = ref(false), items = ref([]), label = ref(''), busy = ref(false), error = ref('')
const path = '/characters/user/stickers'
async function run(task) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try { await task() } catch (e) { error.value = e.message } finally { busy.value = false }
}
function show() {
  open.value = true
  run(async () => { items.value = await request(path) })
}
function create() {
  if (!label.value.trim()) return
  run(async () => {
    const item = await request(path, { method: 'POST', body: { label: label.value.trim() } })
    items.value.unshift(item)
    label.value = ''
  })
}
function remove(item) {
  run(async () => {
    await request(path + '/' + item.id, { method: 'DELETE' })
    items.value = items.value.filter(s => s.id !== item.id)
  })
}
function send(item) {
  if (props.manage || props.disabled || busy.value) return
  emit('send', `[表情包：${item.label}]`, item)
  open.value = false
}
</script>
<style scoped>
.make { display:flex; align-items:center; gap:10px; }
.make > :first-child { flex:1; min-width:0; }
.stickers { display:grid; grid-template-columns:repeat(auto-fill,minmax(112px,1fr)); gap:12px; margin-top:16px; }
article { display:grid; align-content:start; justify-items:center; gap:6px; overflow-wrap:anywhere; font-size:var(--fs-sm); color:var(--text-primary); }
img { width:100%; aspect-ratio:1; object-fit:contain; border-radius:12px; }
.hint { margin-top:12px; color:var(--text-secondary); font-size:var(--fs-sm); }
</style>
