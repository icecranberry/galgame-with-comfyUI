<template>
  <section class="developer">
    <p>此处只列出启动时指定的本机工具。请先核对权限，避免输入密钥或私人资料。重启后需要重新启用。</p>
    <p v-if="error" class="warn" role="alert">{{ error }}</p>
    <article v-for="tool in tools" :key="tool.sha256" class="card tool">
      <header>
        <h3>{{ tool.name }} <small>v{{ tool.version }} · {{ tool.id }}</small></h3>
        <linshe-button v-if="tool.enabled" size="sm" @click="run(tool, 'stop')">{{ tool.busy ? '停止运行' : '停用工具' }}</linshe-button>
        <linshe-button v-else size="sm" variant="primary" :disabled="locked || !!pending[tool.id]" @click="run(tool, 'enable')">本次启用</linshe-button>
      </header>
      <div class="grant">
        <p>{{ tool.permissions.map(key => permissions[key]).join(' · ') || '只接收手动命令' }}</p>
        <details><summary>核对 SHA-256</summary><code>{{ tool.sha256 }}</code></details>
      </div>
      <p v-if="tool.error" class="warn" role="alert">工具已停用。{{ tool.error }}</p>
      <template v-if="tool.enabled">
        <div v-for="cmd in tool.commands" :key="cmd.id" class="controls">
          <linshe-input
            v-if="cmd.prompt" v-model="inputs[tool.id + '/' + cmd.id]" maxlength="256"
            :placeholder="cmd.prompt" :aria-label="cmd.prompt" @keyup.enter="run(tool, 'call', cmd)"
          />
          <linshe-button
            size="sm" :variant="cmd.prompt ? 'primary' : 'ghost'"
            :disabled="locked || tool.busy || !!pending[tool.id]" @click="run(tool, 'call', cmd)"
          >
            {{ cmd.label }}
          </linshe-button>
        </div>
        <div v-if="results[tool.id]" class="result" aria-live="polite">
          <p>{{ results[tool.id].message || '命令已完成' }}</p>
          <div v-if="results[tool.id].draft" class="controls">
            <span
              v-for="patch in palette(tool)" :key="patch.target + patch.field"
              class="chip" :style="{ backgroundColor: patch.value }" :title="patch.target + ' ' + patch.field + ' ' + patch.value"
            />
            <linshe-button size="sm" :disabled="locked" @click="$emit('preview', results[tool.id].draft)">预览安装</linshe-button>
            <linshe-button size="sm" variant="link" @click="api.downloadJson(tool.id + '.json', results[tool.id].draft)">下载内容包</linshe-button>
          </div>
        </div>
      </template>
      <div v-else-if="tool.hasStorage" class="controls">
        <template v-if="clearing === tool.id">
          清除该版本的本机记录？无法撤销。
          <linshe-button size="sm" @click="clearing = null">取消</linshe-button>
          <linshe-button size="sm" variant="danger" :disabled="locked" @click="run(tool, 'clear')">确认清除</linshe-button>
        </template>
        <linshe-button v-else size="sm" variant="link" @click="clearing = tool.id">清除工具记录</linshe-button>
      </div>
    </article>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import { onEvent } from '../../stores/unifiedStream.js'
import * as api from '../../api/mods.js'

const props = defineProps({ revision: { type: Number, required: true }, locked: Boolean })
defineEmits(['preview'])
const permissions = { storage: '保存工具私有记录', draft: '生成内容包草稿', 'loadout.changed': '接收生效包数和冲突数' }
const tools = ref([]), error = ref(''), clearing = ref(null)
const pending = ref({}), inputs = ref({}), results = ref({})
let generation = 0
function palette(tool) {
  return results.value[tool.id]?.draft?.patches?.filter(p => p.target.startsWith('theme.')).slice(0, 10) ?? []
}
async function refresh() {
  const current = ++generation
  try {
    const rows = await api.tools()
    if (current !== generation) return
    tools.value = rows
    for (const row of rows) {
      if (!row.enabled) {
        delete results.value[row.id]
        for (const cmd of row.commands) delete inputs.value[row.id + '/' + cmd.id]
      }
    }
  } catch (err) { if (current === generation) error.value = err.message }
}
async function run(tool, action, cmd) {
  const id = tool.id
  if (action !== 'stop' && (props.locked || pending.value[id] || tool.busy)) return
  const ticket = Symbol()
  pending.value[id] = ticket
  error.value = ''
  clearing.value = null
  try {
    const result = await api.runTool({ id, action, sha256: tool.sha256, revision: props.revision,
      command: cmd?.id, text: cmd?.prompt ? inputs.value[id + '/' + cmd.id] : undefined })
    if (ticket === pending.value[id] && action === 'call') results.value[id] = result
  } catch (err) {
    if (ticket === pending.value[id]) error.value = err.message
  } finally {
    if (pending.value[id] === ticket) {
      delete pending.value[id]
      await refresh()
    }
  }
}
const stop = onEvent('mods_tools_changed', refresh)
onMounted(refresh)
onBeforeUnmount(stop)
</script>

<style scoped>
.developer, .tool { display: grid; gap: 14px; min-width: 0; }
.developer { margin-top: 18px; font-size: var(--fs-md); line-height: 1.65; overflow-wrap: anywhere; }
.tool { padding: 20px; }
p, h3 { margin: 0; }
h3 { font-size: var(--fs-lg); color: var(--text-bright); }
small, summary, code { font-size: var(--fs-base); color: var(--text-secondary); font-weight: 500; }
summary { cursor: pointer; }
header, .controls, .grant { display: flex; gap: 8px 12px; flex-wrap: wrap; align-items: center; }
header, .grant { justify-content: space-between; }
.controls > :first-child:not(button):not(span) { flex: 1; min-width: min(220px,100%); }
.result { background: var(--bg-sunken); border-radius: var(--radius-md); padding: 12px; }
.result .controls { margin-top: 12px; }
.chip { width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--border); }
.warn { color: var(--danger); }
@media (max-width: 767px) {
  .developer { font-size: var(--fs-base); }
  .tool { padding: 14px; }
}
</style>
