<template>
  <linshe-button variant="link" size="sm" class="presence-trigger" :aria-label="`设置聊天方式（当前${summary}）`"
    aria-haspopup="dialog" @click="openEditor">
    {{ summary }}
  </linshe-button>
  <linshe-modal v-model="open" title="聊天方式" :transition-ms="300" :close-disabled="saving">
    <div v-if="mode" class="presence-fields">
      <linshe-tabs v-model="mode" :options="modes" size="sm" aria-label="聊天方式" :disabled="saving" />
      <p class="presence-help">{{ mode === 'remote' ? '你们各自在不同地方，用文字消息交流。' : '你和当前角色在同一个现场。' }}</p>
    </div>
    <p v-else-if="!error" role="status">正在读取聊天方式…</p>
    <p v-if="error" class="presence-error" role="alert">{{ error }}</p>
    <template #footer>
      <linshe-button variant="secondary" :disabled="saving" @click="open = false">取消</linshe-button>
      <linshe-button v-if="mode" variant="primary" :disabled="mode === currentMode || saving" :loading="saving" @click="save">保存</linshe-button>
      <linshe-button v-else-if="error" variant="primary" @click="openEditor">重试</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, onMounted, onScopeDispose, ref } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import { getPrivateChatPresence, updatePrivateChatPresence } from '../../api/index.js'
import { onEvent } from '../../stores/unifiedStream.js'

const props = defineProps({ characterId: { type: Number, required: true } })
const modes = [{ value: 'remote', label: '远程聊天' }, { value: 'face', label: '面对面' }]
const presence = ref(null), mode = ref(null), open = ref(false), saving = ref(false), error = ref('')
const currentMode = computed(() => presence.value?.meetingCharacterId === props.characterId ? 'face' : 'remote')
const summary = computed(() => currentMode.value === 'face' ? '面对面' : '远程聊天')

function accept(update) {
  if (!presence.value || update.revision >= presence.value.revision) presence.value = update
}
async function refresh() {
  accept(await getPrivateChatPresence())
}
function refreshSilently() { void refresh().catch(() => {}) }
onMounted(refreshSilently)
onScopeDispose(onEvent('private_chat_presence', accept))
onScopeDispose(onEvent('connected', refreshSilently))

async function openEditor() {
  open.value = true
  error.value = ''
  mode.value = null
  try {
    await refresh()
    if (!open.value) return
    mode.value = currentMode.value
  } catch (err) { error.value = err.message }
}

async function save() {
  if (!mode.value || mode.value === currentMode.value || saving.value) return
  saving.value = true
  error.value = ''
  try {
    accept(await updatePrivateChatPresence(props.characterId, { mode: mode.value }))
    open.value = false
  } catch (err) { error.value = err.message }
  finally { saving.value = false }
}
</script>

<style scoped>
.presence-trigger { align-self: flex-start; max-width: 100%; min-width: 0; padding-inline: 0; }
.presence-fields { display: grid; gap: 15px; }
.presence-help { margin: 0; color: var(--text-secondary); font-size: var(--fs-sm); }
.presence-error { color: var(--danger); }
</style>
