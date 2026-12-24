<template>
  <linshe-button variant="primary" :size="isMobile ? 'sm' : 'md'" :disabled="disabled || busy" title="也可以把文件直接拖到管理页" @click="start(true)">
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></svg>
    导入 Mod
  </linshe-button>
  <linshe-modal v-model="open" :title="title" wide :close-disabled="busy && !reading" @after-leave="reset">
    <div class="transfer" @dragover.prevent @drop.stop.prevent="drop">
      <p v-if="local && !catalog && busy" role="status">正在核对本地文件…</p>
      <template v-else-if="repository">
        <p v-if="reading" role="status">正在核对 {{ repository.repo }} 的默认分支和文件摘要…</p>
        <template v-if="catalog">
          <div class="line">
            <strong>{{ catalog.name }}</strong>
            <mod-github-source :source="catalog.source" />
          </div>
          <p v-if="catalog.nsfw" class="warn">作者标记此仓库包含 NSFW 内容。</p>
          <p v-if="entries.length && entries.every(row => row.change === 'same' && !row.conflict)" role="status">已安装的内容与仓库一致。</p>
        </template>
      </template>
      <div v-else-if="incoming && !local" class="line">
        <linshe-button :disabled="busy" @click="choose">选择文件</linshe-button>
        <span>{{ files.length ? '已选 ' + files.length + ' 个文件' : '拖入内容包、扩展或组合 ZIP，可多选。' }}</span>
        <linshe-button v-if="!files.length" :disabled="busy" size="sm" variant="link" @click="legacy">逐项查看内容补丁</linshe-button>
      </div>
      <linshe-tabs v-else-if="!incoming && rows.length" v-model="mode" size="sm" :options="modes" aria-label="导出用途" :disabled="busy" />
      <form v-if="incoming && !files.length && !repository && !local" class="repository" @submit.prevent="readRepo">
        <linshe-input ref="repoInput" v-model.trim="repo" :disabled="busy" aria-label="GitHub 仓库地址" placeholder="GitHub 仓库链接或 owner/repo" autocomplete="off" :maxlength="240" />
        <linshe-button type="submit" :disabled="disabled || busy || !repo">读取仓库</linshe-button>
      </form>
      <template v-if="githubExport">
        <linshe-input v-model.trim="releaseName" :disabled="busy" :maxlength="80" aria-label="工坊名称" placeholder="工坊名称（选填，默认取自所选 Mod）" />
        <linshe-input v-model.trim="description" :disabled="busy" :maxlength="400" aria-label="工坊简介" placeholder="工坊简介（选填）" />
        <label class="line">
          <linshe-switch aria-label="包含 NSFW 内容" :disabled="busy" :model-value="nsfw" @change="nsfw = $event" />
          包含 NSFW 内容
        </label>
        <p class="hint">解压 ZIP 可得到 linshe-mod.json 和 mod.zip。仅生成文件，不会上传。</p>
      </template>
      <p v-else-if="!incoming" class="hint">
        {{ mode === 'private'
        ? '私人备份含世界观绑定、词条选择和作者声明的偏好。可能含个人信息，请勿公开。'
        : '分享包包含所选程序和内容、顺序、开关与字段来源。剔除本机授权和个人偏好，分享前仍需检查包内文字。' }}
      </p>
      <template v-if="rows.length">
        <template v-if="incoming && !local && !personal && upgrades.length && !repository?.target">
          <label class="line">
            <linshe-switch aria-label="仅更新已安装的 Mod" :model-value="updateOnly" :disabled="busy" @change="selectUpdates" />
            仅更新已安装、内容有变化的 Mod（{{ upgrades.length }}）
          </label>
          <p v-if="updateOnly" class="hint">保留原顺序、开关和仍可用的字段选择。也会列出同版本不同内容或较旧的包，请核对版本和摘要。</p>
          <p v-if="updateOnly && entries.length > upgrades.length" class="hint">关闭「仅更新」可查看同一包中的其余 {{ entries.length - upgrades.length }} 项。</p>
        </template>
        <p v-else-if="repository?.target && updateOnly" class="hint">仅更新此项，保留本机顺序、开关与字段选择。请核对版本和摘要。</p>
        <linshe-input
          v-if="rows.length > 5" v-model="search" aria-label="搜索待选 Mod" type="search"
          placeholder="搜索名称、功能、类型或 ID"
        />
        <div v-if="!local" class="line">
          <strong>已选 {{ selected.length }} / {{ rows.length }}</strong>
          <linshe-button variant="link" size="sm" :disabled="busy" @click="all(true)">全选</linshe-button>
          <linshe-button variant="link" size="sm" :disabled="busy" @click="all(false)">清空</linshe-button>
          <linshe-button v-if="!incoming" variant="link" size="sm" :disabled="busy" @click="running">仅运行中</linshe-button>
          <linshe-button v-if="search.trim()" variant="link" size="sm" :disabled="busy || !matched.length" @click="onlyMatches">只选匹配项（{{ matched.length }}）</linshe-button>
        </div>
        <div class="list">
          <p v-if="hidden" class="warn">
            已选中 {{ hidden }} 个搜索结果以外的 Mod。
            <linshe-button variant="link" size="sm" @click="search = ''">查看全部</linshe-button>
          </p>
          <p v-if="!matched.length" class="hint">没有匹配的 Mod。搜索不会清除已有选择。</p>
          <article v-for="row in matched" :key="key(row)" :class="{ dim: !selected.includes(key(row)) }">
            <div class="item-name">
              <b>{{ row.name }}</b>
              <small>v{{ row.version }} · {{ row.type === 'code' ? extensionParts(row) : '内容包' }}</small>
              <small v-if="incoming" :class="{ warn: row.change === 'replace' }">{{ change(row) }}</small>
              <small v-else>{{ row.active ? '运行中' : '未运行' }}</small>
              <small v-if="row.conflict" class="warn">{{ row.conflict }}</small>
            </div>
            <linshe-switch v-if="!local" :aria-label="'选择' + row.name" :disabled="busy || !selectable(row)" :model-value="selected.includes(key(row))" @change="pick(row, $event)" />
            <details>
              <summary>{{ row.id }}{{ required(row) }}</summary>
              <p v-if="row.description">{{ row.description }}</p>
              <code>SHA-256 {{ row.sha256 }}</code>
              <p v-if="personal && row.settings?.length">偏好键 {{ row.settings.join('、') }}</p>
            </details>
          </article>
        </div>
        <p v-if="missing.length" class="warn">未包含的前置 {{ missing.join('、') }}。依赖包需在目标端启用。</p>
        <template v-if="incoming">
          <label v-if="personal && picked.some(row => row.hasLore)" class="line">
            <linshe-switch aria-label="恢复世界观绑定和词条选择" :model-value="restoreWorld" :disabled="busy" @change="restoreWorld = $event" />
            恢复世界观绑定和词条选择，覆盖所选内容包的本机设置
          </label>
          <label v-if="hasSettings" class="line">
            <linshe-switch aria-label="恢复个人偏好" :model-value="restore" :disabled="busy" @change="restore = $event" />
            恢复个人偏好
          </label>
          <template v-if="hasSettings && restore">
            <linshe-tabs v-model="settingsMode" size="sm" :options="strategies" aria-label="扩展偏好合并方式" :disabled="busy" />
            <p :class="settingsMode === 'replace' ? 'warn' : 'hint'">{{ strategies.find(s => s.value === settingsMode).note }}</p>
          </template>
          <label v-if="!local && !updateOnly && selected.length" class="line">
            <linshe-switch aria-label="仅安装" :model-value="installOnly" :disabled="busy" @change="installOnly = $event" />
            仅安装，保持这些内容和新扩展停用
          </label>
          <label v-if="!local && !updateOnly && selected.some(id => id.startsWith('content:'))" class="line">
            <linshe-switch aria-label="停用未选中的内容包" :model-value="suspendOthers" :disabled="busy" @change="suspendOthers = $event" />
            停用本机其他内容包
          </label>
          <div v-if="plan" ref="previewBox" class="result" aria-live="polite" tabindex="-1">
            <strong v-if="!local">导入预览 · {{ plan.rows.length }} 项</strong>
            <p v-if="plan.rows.some(row => row.type === 'content')">
              所选内容包中 {{ plan.rows.filter(row => row.type === 'content' && plan.order.includes(row.id)).length }} 个会立即生效。
            </p>
            <template v-if="plan.stops.length">
              <p class="warn">更新或恢复设置前需停用 {{ plan.stops.join('、') }}。</p>
              <p v-if="plan.dependents.length">以下扩展依赖它们，也会暂停，开关保持不变。{{ plan.dependents.join('、') }}</p>
              <p>停用会立即生效。取消导入或仅恢复同版设置后，需手动重新开启。</p>
            </template>
            <template v-if="changedCode.length">
              <p v-for="row in changedCode" :key="row.id">
                {{ row.name }} · {{ extensionParts(row) }} · {{ !row.enabled ? '保持停用' : plan.codeOrder.includes(row.id) ? '安装后启动' : '暂时无法启动' }}
              </p>
              <p><strong>权限</strong> {{ extensionPermissions(changedCode) }}</p>
              <p v-if="!local" class="warn">安装即允许所选版本在启用时运行。</p>
            </template>
            <p v-if="local" class="hint">启用后，刷新会加载 mods/local/{{ local.source }} 中同一 ID 的改动。</p>
            <p v-if="plan.paused.length" class="warn">将暂停 {{ plan.paused.join('、') }}</p>
            <p v-for="[id, reason] in plan.blocked" :key="id" class="warn">{{ id }} {{ reason }}</p>
            <p v-if="plan.conflicts.length">组合内有 {{ plan.conflicts.length }} 个字段冲突。导入后可在「已安装」查看冲突并指定来源。</p>
            <template v-if="plan.preferences.length">
              <p :class="{ warn: totals.replaced || totals.removed }">偏好记录 · 新增 {{ totals.added }}，冲突保留 {{ totals.kept }}，覆盖 {{ totals.replaced }}，移除 {{ totals.removed }}</p>
              <details>
                <summary>查看 {{ plan.preferences.length }} 个扩展的偏好明细</summary>
                <p v-if="plan.settings.length">将写入 {{ plan.settings.map(s => s.id + ' · ' + s.keys.join('、')).join('，') }}</p>
                <p v-for="pref in plan.preferences" :key="pref.id" :class="{ warn: pref.replaced || pref.removed }">
                  {{ pref.id }} · 新增 {{ pref.added }}，冲突保留 {{ pref.kept }}，覆盖 {{ pref.replaced }}，移除 {{ pref.removed }}
                </p>
              </details>
            </template>
            <p v-if="plan.restoreWorld">将恢复所选内容包的世界观绑定和词条选择。</p>
            <p v-if="!changed">本机已有相同的版本和组合。</p>
            <p v-else-if="!plan.stops.length && !plan.codeChanged.length && !plan.paused.length && !plan.blocked.length">预览完成，可以导入。</p>
          </div>
        </template>
        <label v-else-if="!personal && !githubExport && selected.length === 1" class="line">
          <linshe-switch aria-label="导出独立包" :model-value="single" :disabled="busy" @change="single = $event" />
          导出独立 ZIP，不带当前组合开关与字段选择
        </label>
      </template>
      <p v-if="error" ref="errorBox" class="warn" role="alert">{{ error }}</p>
    </div>
    <template #footer>
      <linshe-button :disabled="busy && !reading" @click="open = false">{{ repository && !busy && !selected.length ? '关闭' : '取消' }}</linshe-button>
      <linshe-button v-if="!incoming" variant="primary" :disabled="busy || !selected.length" :loading="busy" @click="download">{{ githubExport ? '下载仓库文件' : '下载 ZIP' }}</linshe-button>
      <linshe-button v-else-if="!plan && (!repository || rows.some(selectable))" variant="primary" :disabled="busy || !selected.length" :loading="busy" @click="preview">预览导入</linshe-button>
      <linshe-button v-else-if="plan?.stops.length" variant="primary" :disabled="busy" :loading="busy" @click="pauseAndPreview">
        停用 {{ plan.stops.length }} 个并重新预览
      </linshe-button>
      <linshe-button v-else-if="plan" variant="primary" :disabled="busy || !changed" :loading="busy" @click="apply">
        {{ installLabel }}
      </linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheSwitch from '../ui/LinsheSwitch.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import { useModSearch } from './modSearch.js'
import { extensionPermissions, extensionParts } from './extensionInfo.js'
import ModGithubSource from './ModGithubSource.vue'
import * as api from '../../api/mods.js'
import { codeState } from '../../stores/modCode.js'
import { refreshMods } from '../../stores/mods.js'

const props = defineProps({ state: { type: Object, default: null }, disabled: Boolean })
const emit = defineEmits(['imported', 'legacy'])
const isMobile = inject('isMobile', false)
const toast = inject('toast')
const modes = [{ label: '分享 Mod', value: 'share' }, { label: 'GitHub 文件', value: 'github' }, { label: '私人备份', value: 'private' }]
const strategies = [
  { value: 'keep', label: '保留本机', note: '只补缺失的偏好和记录。支持分项合并的角色设置会逐人比对。' },
  { value: 'merge', label: '采用备份', note: '同一记录采用备份，保留本机独有的记录。未声明分项合并的偏好会整项覆盖。' },
  { value: 'replace', label: '整项替换', note: '替换备份中包含的偏好键。对应键下只在本机存在的记录也会被移除。' },
]
const settingsMode = ref('keep'), restoreWorld = ref(false)
const open = ref(false), busy = ref(false), error = ref(''), incoming = ref(false), mode = ref('share')
const catalog = shallowRef(null), files = shallowRef([]), plan = shallowRef(null), selected = ref([])
const repository = shallowRef(null), reading = shallowRef(null)
const local = shallowRef(null)
const repo = ref('')
const repoInput = ref(null)
const releaseName = ref(''), description = ref(''), nsfw = ref(false)
const githubExport = computed(() => !incoming.value && mode.value === 'github')
const title = computed(() => {
  if (local.value) return '启用本地 Mod'
  if (repository.value) return repository.value.target ? '检查更新' : '从 GitHub 安装'
  return incoming.value ? '导入 Mod' : '导出 Mod'
})
const previewBox = ref(null), errorBox = ref(null)
const totals = computed(() => Object.fromEntries(['added', 'kept', 'replaced', 'removed'].map(key =>
  [key, plan.value?.preferences.reduce((sum, row) => sum + row[key], 0) ?? 0])))
const changedCode = computed(() => plan.value?.rows.filter(row =>
  row.type === 'code' && plan.value.codeChanged.includes(row.id)) ?? [])
watch([plan, error], () => {
  const target = error.value ? errorBox.value : previewBox.value
  target?.scrollIntoView({ block: 'start' })
}, { flush: 'post' })
const restore = ref(false), installOnly = ref(false), suspendOthers = ref(false), single = ref(false)
const updateOnly = ref(false)
const available = computed(() => [
  ...(props.state?.mods ?? []).map(row => ({ ...row, type: 'content' })),
  ...codeState.value.entries.map(row => ({ ...row, type: 'code', active: !!row.token, settings: row.backupKeys })),
])
const key = row => row.type + ':' + row.id
const entries = computed(() => {
  const list = catalog.value?.entries ?? []
  return repository.value?.target ? list.filter(row => key(row) === repository.value.target) : list
})
const selectable = row => !row.conflict && !(repository.value && row.change === 'same')
const upgrades = computed(() => entries.value.filter(r => r.change === 'replace' && selectable(r)))
const rows = computed(() => updateOnly.value ? upgrades.value : entries.value)
const { search, matched } = useModSearch(rows)
const personal = computed(() => incoming.value ? catalog.value?.personal : mode.value === 'private')
const hidden = computed(() => selected.value.filter(id => !matched.value.some(row => key(row) === id)).length)
const deps = row => Object.keys(row.dependencies ?? {})
const required = row => deps(row).length ? ' 依赖 ' + deps(row).join('、') : ''
const change = row => ({ add: '新增', same: '同版', replace: '替换 v' + row.previous })[row.change]
const replaces = computed(() => plan.value?.rows.some(row => row.change === 'replace'))
const installLabel = computed(() => {
  if (local.value) return plan.value?.rows.some(row => row.previous) ? '切换并启用本地版' : '确认启用'
  if (plan.value?.preferences.some(p => p.removed || p.replaced)) return '确认覆盖偏好并安装'
  if (changedCode.value.length) {
    const action = replaces.value ? '替换' : '安装'
    return action + (changedCode.value.some(row => row.enabled) ? '并允许运行' : '并保持停用')
  }
  return replaces.value ? '确认替换并导入' : '确认导入'
})
const changed = computed(() => !!(plan.value?.contentChanged || plan.value?.codeChanged.length || plan.value?.settings.length))
const picked = computed(() => rows.value.filter(row => selected.value.includes(key(row))))
const hasSettings = computed(() => personal.value && picked.value.some(row => row.settings?.length))
const missing = computed(() => [...new Set(picked.value.flatMap(row => deps(row).filter(id =>
  !selected.value.includes(row.type + ':' + id) && !(incoming.value && available.value.some(m => m.id === id && m.type === row.type)))))])
watch([restore, restoreWorld, settingsMode, installOnly, suspendOthers, selected], () => { plan.value = null; error.value = '' }, { flush: 'sync' })
watch([restore, selected], () => { settingsMode.value = 'keep' }, { flush: 'sync' })
watch(mode, value => {
  error.value = ''
  if (value === 'github') { all(false); search.value = '' }
}, { flush: 'sync' })
function releaseSnapshot() {
  reading.value?.abort()
  if (catalog.value?.ticket) api.discardGithub(catalog.value.ticket).catch(() => {}) // Also expires on the host.
}
watch(open, value => { if (!value) releaseSnapshot() })
onBeforeUnmount(() => { if (open.value) releaseSnapshot() })

function reset() {
  search.value = ''
  repo.value = ''
  error.value = ''
  repository.value = null
  local.value = null
  releaseName.value = description.value = ''
  nsfw.value = false
  catalog.value = null; files.value = []; selected.value = []; mode.value = 'share'
  updateOnly.value = installOnly.value = suspendOthers.value = restore.value = single.value = false
  restoreWorld.value = false
}
function start(input) {
  if (busy.value || props.disabled) return
  reset()
  incoming.value = input
  if (!input) {
    catalog.value = { entries: available.value, revision: props.state.revision, codeRevision: codeState.value.revision }
    all(true)
  }
  open.value = true
}
function acceptFiles(list) {
  if (open.value || props.disabled || busy.value || !list?.length) return
  start(true)
  return receive(Array.from(list))
}
function acceptLocal(source) {
  if (open.value || props.disabled || busy.value) return
  start(true)
  local.value = source
  return perform(async () => {
    catalog.value = await api.inspectLocalTransfer(source)
    all(true)
    plan.value = await api.previewTransfer(command())
  })
}
function openGithubImport() {
  if (open.value || props.disabled || busy.value) return
  start(true)
  // 等弹窗完成初始焦点设置后再定位仓库输入框。
  requestAnimationFrame(() => {
    if (open.value) repoInput.value?.focus({ preventScroll: true })
  })
}
function acceptGithub(input, inspected) {
  const blocked = open.value || props.disabled || busy.value
  if (inspected && (blocked || inspected.revision !== props.state?.revision || inspected.codeRevision !== codeState.value.revision)) {
    api.discardGithub(inspected.ticket).catch(() => {})
    inspected = null
  }
  if (blocked) return
  start(true)
  return inspectGithub(input, inspected)
}
function readRepo() {
  if (repo.value && !props.disabled && !busy.value) inspectGithub({ repo: repo.value })
}
function inspectGithub(input, inspected) {
  repository.value = input
  return perform(async () => {
    const controller = new AbortController()
    reading.value = controller
    try {
      catalog.value = inspected ?? await api.inspectGithub(input, controller.signal)
      if (input.target && !entries.value.length) throw Error('此仓库已不包含所选 Mod，请核对作者的发布记录。')
      // Never add new siblings during a check for an installed package.
      if (upgrades.value.length) selectUpdates(true)
      else all(true)
      if (catalog.value.nsfw && !input.nsfw) all(false)
    } catch (err) {
      if (!controller.signal.aborted) {
        if (repo.value) repository.value = null
        throw err
      }
    } finally { reading.value = null }
  })
}
async function share(row) {
  if (!row || open.value || props.disabled || busy.value) return
  const { type, id, local } = row
  busy.value = true
  try {
    await api.downloadTransfer(local ? { local } : {
      single: true, revision: props.state.revision, codeRevision: codeState.value.revision,
      content: type === 'content' ? [id] : [], code: type === 'code' ? [id] : [],
    }, id + '.zip')
    toast?.('已导出「' + row.name + '」' + (deps(row).length ? '，请另附前置 Mod' : '，不含个人设置'), 'success')
  } catch (err) { toast?.(err.message, 'error') }
  finally { busy.value = false }
}
defineExpose({ share, acceptLocal, acceptFiles, acceptGithub, openGithubImport, exportMods: () => start(false) })
function all(flag) { selected.value = flag ? rows.value.filter(selectable).map(key) : [] }
function selectUpdates(value) {
  updateOnly.value = value
  installOnly.value = suspendOthers.value = false
  search.value = ''
  all(true)
}
function onlyMatches() {
  all(false)
  for (const row of matched.value) pick(row, true)
  search.value = ''
}
function running() { selected.value = rows.value.filter(row => row.active).map(key) }
function pick(row, flag) {
  const set = new Set(selected.value)
  function include(entry) {
    if (!entry || !selectable(entry) || set.has(key(entry))) return
    set.add(key(entry))
    for (const id of deps(entry)) include(rows.value.find(other => other.id === id && other.type === entry.type))
  }
  if (flag) include(row)
  else set.delete(key(row))
  selected.value = [...set]
}
async function perform(fn) {
  if (busy.value) return
  busy.value = true; error.value = ''
  try { await fn() } catch (err) { error.value = err.message }
  finally { busy.value = false }
}
function choose() { api.chooseFile('.zip,.json', receive, true) }
function legacy() { open.value = false; emit('legacy') }
function drop(event) { if (incoming.value && !repository.value && !local.value && !busy.value) receive(Array.from(event.dataTransfer.files)) }
function receive(list) {
  return perform(async () => {
    reset()
    files.value = await api.readTransfers(list)
    catalog.value = await api.inspectTransfer(files.value)
    search.value = ''
    all(true)
  })
}
function command() {
  const { revision, codeRevision } = catalog.value
  const input = local.value ? { local: local.value } : catalog.value.ticket ? { ticket: catalog.value.ticket } : { files: files.value }
  return { revision, codeRevision, ...input, selection: selected.value,
    restore: hasSettings.value && restore.value, settingsMode: settingsMode.value,
    restoreWorld: restoreWorld.value && picked.value.some(row => row.hasLore),
    updateOnly: updateOnly.value,
    resume: updateOnly.value ? picked.value.filter(row => row.type === 'code' && row.previouslyEnabled).map(row => row.id) : [],
    installOnly: installOnly.value, suspendOthers: suspendOthers.value }
}
function preview() {
  search.value = ''
  return perform(async () => { plan.value = await api.previewTransfer(command()) })
}
function pauseAndPreview() {
  return perform(async () => {
    const result = await api.editCode({
      action: 'switchMany', enabled: false, ids: plan.value.stops, revision: catalog.value.codeRevision,
    })
    plan.value = null
    catalog.value = { ...catalog.value, codeRevision: result.revision }
    await refreshMods()
    plan.value = await api.previewTransfer(command())
  })
}
function apply() {
  return perform(async () => {
    const result = await api.importTransfer({ ...command(), expect: plan.value.expect, allowCode: !!changedCode.value.length })
    catalog.value = { ...catalog.value, ticket: undefined }
    await refreshMods()
    open.value = false
    emit('imported', result)
    const blocked = changedCode.value.some(row => row.enabled && !result.code.order.includes(row.id))
    toast?.(blocked ? '已安装，部分扩展未启动，请查看详情' : '已安装所选 Mod', blocked ? 'warning' : 'success')
  })
}
function download() {
  return perform(async () => {
    const ids = type => picked.value.filter(row => row.type === type).map(row => row.id)
    const { revision, codeRevision } = catalog.value
    const individual = !personal.value && single.value && selected.value.length === 1
    const release = githubExport.value ? { github: true, name: releaseName.value, description: description.value, nsfw: nsfw.value } : {}
    const name = githubExport.value ? 'linshe-github' : individual ? picked.value[0].id : personal.value ? 'linshe-private-mods' : 'linshe-mods'
    await api.downloadTransfer({ ...release, personal: personal.value, single: individual, revision, codeRevision,
      content: ids('content'), code: ids('code') }, name + '.zip')
    open.value = false
    toast?.(githubExport.value ? '仓库文件已下载' : '已生成 ZIP', 'success')
  })
}
</script>

<style scoped>
.line, .repository { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
.repository > :first-child { flex: 1 1 200px; min-width: 0; }
.transfer { display: grid; gap: 14px; font-size: var(--fs-md); line-height: 1.65; overflow-wrap: anywhere; }
.transfer p { margin: 0; }
.transfer details code { user-select: all; }
.hint, small, summary { color: var(--text-secondary); font-size: var(--fs-base); }
.line strong { margin-right: auto; }
.list { max-height: 39dvh; overflow-y: auto; padding-right: 4px; }
.list article { display: grid; grid-template-columns: 1fr auto; gap: 2px 10px; padding: 10px 2px; border-bottom: 1px solid var(--border); transition: opacity .3s; }
.item-name { display: flex; align-items: baseline; flex-wrap: wrap; gap: 1px 10px; }
.item-name b { color: var(--text-bright); }
.dim .item-name { opacity: .66; }
.list details { grid-column: 1 / -1; min-width: 0; }
summary { cursor: pointer; }
.warn { color: var(--danger); }
.result { padding: 10px 12px; border-radius: var(--radius-md); background: var(--bg-sunken); }
@media (max-width: 767px) {
  .transfer { font-size: var(--fs-base); gap: 10px; }
}
</style>
