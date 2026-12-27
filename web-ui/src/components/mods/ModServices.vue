<template>
  <div>
    <linshe-button size="sm" :disabled="disabled" @click="open">模型与写回</linshe-button>
  </div>
  <linshe-modal v-model="visible" wide :title="row.name + ' · 模型与写回'" :close-disabled="busy" @after-leave="reset">
    <div class="services">
      <div class="toolbar">
        <linshe-tabs v-if="data" v-model="tab" size="sm" :options="tabs" />
        <linshe-button variant="link" size="sm" :loading="busy" @click="load()">刷新</linshe-button>
      </div>
      <p v-if="error" role="alert" class="error">{{ error }}</p>
      <Transition name="service" mode="out-in">
        <div v-if="data && tab === 'settings'" key="settings" class="settings">
          <div class="field">
            <span>模型配置</span>
            <linshe-select v-model="form.profileId" aria-label="模型配置" :options="profiles" :disabled="busy" />
          </div>
          <label class="field">
            <span>每日调用上限 <small>今日已用 {{ data.used }} 次 · 0 关闭</small></span>
            <linshe-input v-model.number="form.dailyLimit" type="number" min="0" max="1000" :disabled="busy" />
          </label>
          <label class="field">
            <span>每轮附加层预算 <small>0–1024 token · 0 关闭</small></span>
            <linshe-input v-model.number="form.contextTokens" type="number" min="0" max="1024" :disabled="busy" />
          </label>
          <div class="field">
            <span>允许请求主动聊天</span>
            <linshe-switch v-model="form.proactive" aria-label="允许请求主动聊天" :disabled="busy" />
          </div>
          <p class="hint">模型调用可能产生费用。主动聊天沿用原生频率和冷却，单独使用宿主模型。以上设置仅约束当前版本通过 SDK 发起的请求。</p>
        </div>
        <section v-else-if="data" :key="tab" class="changes">
          <p v-if="!data[tab].length" class="hint">{{ tab === 'pending' ? '暂无待确认的变更' : '暂无可回退的记录' }}</p>
          <details v-for="item in data[tab]" :key="item.ticket" class="item">
            <summary>{{ item.name }} · {{ item.kind === 'persona' ? '角色人设' : '长期记忆' }} <small>{{ new Date(item.time).toLocaleString() }}</small></summary>
            <div class="preview">
              <p>{{ item.reason }}</p>
              <template v-for="key in ['before', 'after']" :key="key">
                <strong>{{ key === 'before' ? '变更前' : '变更后' }}</strong>
                <pre tabindex="0">{{ describe(item[key]) }}</pre>
              </template>
              <p v-if="item.kind === 'persona'" class="hint">修改人设可能使日程重新生成并暂停生活轨迹。回退只还原人设。</p>
              <div class="actions">
                <template v-if="tab === 'pending'">
                  <linshe-button size="sm" :disabled="busy" @click="load('reject', item)">拒绝</linshe-button>
                  <linshe-button size="sm" variant="danger" :disabled="busy" @click="load('approve', item)">确认写入</linshe-button>
                </template>
                <linshe-button v-else size="sm" variant="danger" :disabled="busy" @click="load('rollback', item)">确认回退至变更前</linshe-button>
              </div>
            </div>
          </details>
        </section>
      </Transition>
    </div>
    <template v-if="data && tab === 'settings'" #footer>
      <linshe-button variant="primary" :loading="busy" @click="load('settings')">保存设置</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, ref } from 'vue'
import { modServices } from '../../api/mods.js'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import LinsheSwitch from '../ui/LinsheSwitch.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'

const props = defineProps({ row: { type: Object, required: true }, disabled: Boolean })
const toast = inject('toast')
const data = ref(null)
const form = ref({})
const tab = ref('settings')
const visible = ref(false)
const busy = ref(false)
const error = ref('')
const tabs = computed(() => [
  { value: 'settings', label: '设置' },
  { value: 'pending', label: '待确认 ' + data.value.pending.length },
  { value: 'history', label: '回退' },
])
const profiles = computed(() => [
  { label: '跟随宿主', value: '' },
  ...data.value.profiles.map(p => ({ label: p.name, value: p.id })),
  ...(form.value.profileId && !data.value.profiles.some(p => p.id === form.value.profileId)
    ? [{ label: '配置已删除', value: form.value.profileId, disabled: true }] : []),
])
function describe(value) {
  if (!value) return '无'
  if ('basePrompt' in value) return value.basePrompt + '\n\n简短人设\n' + (value.shortPrompt || '无')
  return value.text + '\n\n' + [value.type, value.subject, '重要度 ' + value.importance, ...value.tags].join(' · ')
}
function reset() {
  data.value = null
  form.value = {}
  tab.value = 'settings'
  error.value = ''
}
function open() {
  visible.value = true
  load()
}
async function load(action, item) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    const result = await modServices(props.row.id, action && {
      action, sha256: props.row.sha256, version: data.value.version,
      ...(item ? { ticket: item.ticket } : { settings: form.value }),
    })
    if (result.sha256 !== props.row.sha256) throw Error('扩展已变更，请重新打开详情')
    if (!data.value && result.pending.length) tab.value = 'pending'
    data.value = result
    if (!action || action === 'settings') form.value = { ...result.settings }
    if (action) toast?.(({ approve: '已写入', reject: '已拒绝', rollback: '已回退', settings: '设置已保存' })[action], 'success')
  } catch (err) { error.value = err.message }
  finally { busy.value = false }
}
</script>

<style scoped>
.services, .settings, .changes, .preview { display: grid; gap: 14px; min-width: 0; font-size: var(--fs-md); color: var(--text-primary); line-height: 1.6; }
.services p { margin: 0; font-size: var(--fs-md); line-height: 1.6; overflow-wrap: anywhere; }
.services .hint, small { display: block; color: var(--text-secondary); font-size: var(--fs-base); }
.services .error { color: var(--danger); }
.toolbar, .actions, .field { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; justify-content: space-between; }
.actions { justify-content: flex-end; }
.field > span { flex: 1 0 155px; }
.field > :last-child:not(.ls-switch) { flex: 1 1 165px; min-width: 0; }
.item { min-width: 0; border-top: 1px solid var(--border-strong); padding-top: 10px; }
summary { cursor: pointer; overflow-wrap: anywhere; }
.preview { padding-top: 12px; gap: 8px; }
.preview pre { margin: 0; max-height: 32vh; overflow: auto; padding: 10px; white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; border-radius: var(--radius-sm); background: var(--bg-sunken); }
.service-enter-active, .service-leave-active { transition: opacity .3s; }
.service-enter-from, .service-leave-to { opacity: 0; }
</style>
