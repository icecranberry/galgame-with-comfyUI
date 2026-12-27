<template>
  <article v-if="row" class="extension">
    <header class="code-heading">
      <h3>{{ row.name }} <small>v{{ row.version }}</small></h3>
      <span v-if="row.token" class="live">运行中</span>
      <span v-else>{{ !row.approved ? '未授权' : row.enabled ? '已暂停' : '已停用' }}</span>
    </header>
    <p v-if="row.description">{{ row.description }}</p>
    <mod-github-source :source="project?.published" publication />
    <dl class="access">
      <dt>功能</dt><dd>{{ extensionFeatures(row, client) }}</dd>
      <dt>权限</dt><dd>{{ extensionPermissions([row]) }}</dd>
      <template v-if="dependencies">
        <dt>前置</dt><dd>{{ dependencies }}</dd>
      </template>
    </dl>
    <p v-if="row.approved && (row.blocked || codeErrors[row.id])" class="problem">{{ row.blocked || codeErrors[row.id] }}</p>
    <p v-if="row.errors" class="problem">运行出错 {{ row.errors }} 次，最近一次在 {{ row.lastError }}。</p>
    <div v-if="row.token && pages.length" class="links">
      <linshe-button v-for="page in pages" :key="page.slug" size="sm" @click="$emit('navigate', page.path)">打开{{ page.title }}</linshe-button>
    </div>
    <mod-slot v-if="row.token" name="workspace" :owner="row.id" :context="{ sandbox }" />
    <mod-services v-if="row.server && !sandbox" :key="row.sha256" :row="row" :disabled="busy || locked" />
    <details>
      <summary>来源与接口</summary>
      <mod-github-source :source="row.origin" />
      <p>{{ row.id }} · {{ row.author || '未署名' }} · {{ extensionParts(row) }}</p>
      <code>SHA-256 {{ row.sha256 }}</code>
      <p v-if="row.backupKeys?.length">可备份的设置 {{ row.backupKeys.join('、') }}</p>
      <p v-if="row.filters.length">处理点 {{ row.filters.join('、') }}</p>
      <p v-if="row.events.length">监听 {{ row.events.join('、') }}</p>
      <p v-if="row.methods.length">操作 {{ row.methods.join('、') }}</p>
      <p v-if="row.provides?.length">供其他扩展查询 {{ row.provides.join('、') }}</p>
      <p v-if="row.hooks?.length">后端开放处理点 {{ row.hooks.join('、') }}</p>
      <p v-for="line in clientInfo" :key="line">{{ line }}</p>
      <details :key="row.sha256" @toggle="readSources($event, row)">
        <summary>查看代码</summary>
        <p v-if="sourceError" class="problem" role="alert">{{ sourceError }}</p>
        <p v-else-if="!sources">正在读取…</p>
        <details v-for="source in sources" :key="source.name">
          <summary>{{ source.name }} · {{ source.size }} 字节</summary>
          <pre tabindex="0" dir="ltr">{{ source.text }}</pre>
        </details>
      </details>
      <div class="links">
        <nav-order v-if="client?.pages.some(page => page.nav)" />
        <code-layouts v-if="row.library && state.entries.filter(item => item.library).length > 1" :disabled="locked || busy" />
        <linshe-button v-if="row.library && row.approved" variant="link" size="sm" :disabled="locked || busy" @click="confirm('revoke')">撤销授权</linshe-button>
        <linshe-button v-if="!row.enabled" variant="link" size="sm" :disabled="locked || busy" @click="confirm('clear')">清除存储</linshe-button>
      </div>
    </details>
    <div class="links">
      <linshe-button v-if="row.origin" size="sm" variant="link" :disabled="busy || locked" @click="$emit('repository', { ...row.origin, target: 'code:' + row.id })">检查更新</linshe-button>
      <linshe-button size="sm" variant="link" :disabled="busy || locked" :aria-label="'导出 ' + row.name + ' ZIP'" @click="$emit('share', row.id)">导出 ZIP</linshe-button>
      <linshe-button v-if="project" size="sm" variant="link" :disabled="busy" @click="$emit('publish', project)">{{ project.published ? '发布更新' : '发布 Mod' }}</linshe-button>
      <linshe-button v-if="row.library && !row.approved" variant="primary" size="sm" :disabled="busy || locked" @click="confirm('approve')">允许运行</linshe-button>
      <linshe-button v-if="row.library" variant="danger" size="sm" class="uninstall" :disabled="busy || locked" @click="confirm('remove')">卸载</linshe-button>
    </div>
  </article>
  <p v-else class="message">此 Mod 已移除。</p>
  <linshe-modal v-model="confirming" :title="pending?.title" :close-disabled="busy" @after-leave="finish">
    <template v-if="pending">
      <p class="message">「{{ pending.name }}」{{ pending.message }}</p>
      <p v-if="error" role="alert" class="message problem">{{ error }}</p>
    </template>
    <template #footer>
      <linshe-button :disabled="busy" @click="confirming = false">取消</linshe-button>
      <linshe-button :variant="pending?.action === 'approve' ? 'primary' : 'danger'" :disabled="locked" :loading="busy" @click="submit">{{ pending?.title }}</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, ref, shallowRef, watch } from 'vue'
import { editCode, reviewCode } from '../../api/mods.js'
import { codeState as state, codeClients, codePages, codeErrors } from '../../stores/modCode.js'
import { refreshMods } from '../../stores/mods.js'
import { extensionFeatures, extensionPermissions, extensionParts } from './extensionInfo.js'
import ModSlot from './ModSlot.vue'
import ModServices from './ModServices.vue'
import ModGithubSource from './ModGithubSource.vue'
import NavOrder from './NavOrder.vue'
import CodeLayouts from './CodeLayouts.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'

const props = defineProps({ sandbox: Boolean, locked: Boolean, selectedId: { type: String, required: true }, project: Object })
const emit = defineEmits(['share', 'publish', 'repository', 'navigate', 'removed'])
const toast = inject('toast')
const row = computed(() => state.value.entries.find(entry => entry.id === props.selectedId))
const client = computed(() => codeClients.value.find(item => item.id === props.selectedId && item.token === row.value?.token))
const pages = computed(() => codePages.value.filter(page => page.id === props.selectedId))
const dependencies = computed(() => Object.entries(row.value?.dependencies ?? {}).map(([id, version]) => id + ' ' + version).join('、'))
const clientInfo = computed(() => {
  if (!client.value) return []
  const points = new Map()
  const roots = new Map(codePages.value.filter(page => page.nav && !page.nav.parent).map(page => [page.key, page]))
  for (const { id, interfaces } of codeClients.value) {
    for (const [name, version] of interfaces.outlets) points.set(id + '/' + name, version)
  }
  const { id, interfaces, filters, views, pages } = client.value
  const lines = []
  function list(label, values) {
    const names = [...values]
    if (names.length) lines.push(label + ' ' + names.join('、'))
  }
  list('前端入口', [...views.keys()].filter(key => !key.startsWith('page.')))
  list('一级导航', pages.filter(page => roots.has(page.key)).map(page =>
    page.key + (page.nav.allowSections ? '（允许其他扩展添加子页）' : '')))
  list('子页', pages.filter(page => page.nav?.parent).map(page => {
    const parent = roots.get(page.nav.parent)
    const status = !parent ? '（等待主模块）' : parent.id === id || parent.nav.allowSections ? '' : '（未开放）'
    return page.key + ' → ' + page.nav.parent + status
  }))
  list('前端查询', interfaces.providers.keys())
  list('前端开放处理点', interfaces.hooks)
  list('前端处理器', filters.keys())
  list('开放插槽', [...interfaces.outlets].map(([name, version]) => name + ' v' + version))
  list('插入组件', interfaces.contributions.map(({ target, version }) =>
    target + ' v' + version + (points.get(target) === version ? '' : points.has(target) ? '（版本不符）' : '（等待提供方）')))
  return lines
})

const sources = shallowRef(null), sourceError = ref('')
watch(() => row.value?.sha256, () => {
  sources.value = null
  sourceError.value = ''
})
async function readSources(event, mod) {
  if (!event.target.open || sources.value) return
  sourceError.value = ''
  try {
    const data = await reviewCode(mod.id)
    if (data.sha256 !== mod.sha256) throw Error('版本已变更，请重新打开')
    if (row.value?.sha256 === mod.sha256) sources.value = data.sources
  } catch (err) {
    if (row.value?.sha256 === mod.sha256) sourceError.value = err.message
  }
}

const confirming = ref(false), busy = ref(false), error = ref(''), pending = shallowRef(null)
function confirm(action) {
  const { id, name, enabled, token } = row.value
  const [title, message] = {
    remove: ['确认卸载', '将被移除，保留已保存的设置。依赖它的 Mod 会暂停。'],
    revoke: ['撤销授权', '将停止运行，依赖它的 Mod 也会暂停。'],
    approve: ['允许运行', (enabled ? '将在满足依赖后启动。' : '将保持停用。') + '权限包括' + extensionPermissions([row.value]) + '。'],
    clear: ['清除存储', '的标准存储将被清空，无法撤销。自建表和文件会保留。'],
  }[action]
  pending.value = { id, name, token, action, title, message, revision: state.value.revision }
  confirming.value = true
}
async function submit() {
  if (!pending.value || busy.value || props.locked) return
  busy.value = true
  error.value = ''
  const { id, token, action, revision } = pending.value
  try {
    const command = { action, revision, ...(action === 'clear' ? { id } : { ids: [id] }) }
    if (action === 'remove' && token) {
      const stopped = await editCode({ action: 'enable', id, enabled: false, revision })
      command.revision = stopped.revision
    }
    await editCode(command)
    pending.value.removed = action === 'remove'
    confirming.value = false
    toast?.(action === 'remove' ? '已卸载 Mod' : '已更新 Mod', 'success')
  } catch (err) { error.value = err.message }
  finally { await refreshMods(); busy.value = false }
}
function finish() {
  if (pending.value?.removed) emit('removed')
  pending.value = null
  error.value = ''
}
</script>

<style scoped>
.extension { display: grid; gap: 12px; font-size: var(--fs-md); line-height: 1.6; overflow-wrap: anywhere; min-width: 0; }
.code-heading, .links { display: flex; gap: 8px 12px; align-items: center; flex-wrap: wrap; }
.extension p, .extension h3, .access, .access dd { margin: 0; }
.access { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 14px; padding: 12px 14px; background: var(--bg-sunken); border-radius: var(--radius-md); }
.access dt { font-size: var(--fs-base); color: var(--text-secondary); font-weight: 600; align-self: baseline; }
.access dd { align-self: baseline; }
.code-heading h3 { margin-right: auto; font-size: var(--fs-lg); color: var(--text-bright); }
.code-heading > span, .code-heading small, summary { font-size: var(--fs-base); color: var(--text-secondary); font-weight: 500; }
.code-heading .live { color: color-mix(in srgb, var(--fun-teal) 65%, var(--text-primary)); font-weight: 700; }
.message { margin: 0; font-size: var(--fs-md); line-height: 1.7; overflow-wrap: anywhere; }
.message + .problem { margin-top: 10px; }
.problem { color: var(--danger); }
.extension code, .extension pre { display: block; white-space: pre-wrap; font-size: var(--fs-base); padding: 8px; background: var(--bg-sunken); border-radius: var(--radius-sm); }
.extension pre { max-height: 35dvh; overflow: auto; }
.extension details > * + * { margin-top: 9px; }
.extension summary { cursor: pointer; }
.uninstall { margin-left: auto; }
.links:empty { display: none; }
@media (max-width: 767px) {
  .extension { font-size: var(--fs-base); }
}
</style>
