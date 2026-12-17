<template>
  <linshe-button v-if="codeState.entries.some(r => r.library)" size="sm" :disabled="disabled" @click="start">扩展组合</linshe-button>
  <linshe-modal v-model="open" wide title="扩展组合" :close-disabled="busy" @after-leave="clear">
    <section class="layouts">
      <p class="muted">只调整本机库的顺序和开关。启动参数登记的扩展排在前面，依赖关系优先。</p>
      <div class="line">
        <linshe-select
          class="picker" :model-value="chosen" :options="options" size="sm" aria-label="选择扩展组合"
          :disabled="busy" @update:model-value="pick"
        />
        <linshe-button size="sm" :disabled="busy" @click="loadFile">从 ZIP 套用</linshe-button>
        <linshe-button v-if="chosen" size="sm" variant="link" :disabled="busy" @click="remove">
          {{ removing ? '确认删除组合' : '删除组合' }}
        </linshe-button>
      </div>
      <div v-if="!modified" class="line">
        <linshe-input v-model="name" class="picker" size="sm" maxlength="40" placeholder="为当前组合取名" aria-label="组合名称" :disabled="busy" />
        <linshe-button size="sm" :disabled="busy || !name.trim()" @click="save">保存当前组合</linshe-button>
      </div>
      <p v-if="notice" class="summary" role="status">{{ notice }}</p>
      <p v-if="modified" class="muted">应用后可保存新组合。用「导出 → 分享 Mod」将当前组合带到别处。</p>
      <div class="line">
        <strong>开启 {{ rows.filter(r => r.enabled && r.approved).length }} / {{ rows.length }}</strong>
        <linshe-button v-if="modified || notice" size="sm" variant="link" :disabled="busy" @click="pick('')">还原当前</linshe-button>
        <linshe-input v-if="rows.length > 5" v-model="search" class="picker" type="search" size="sm" aria-label="查找组合中的扩展" placeholder="查名称或 ID" />
      </div>
      <div ref="list" class="list">
        <p v-if="!matched.length && !busy" class="muted">没有匹配的扩展。</p>
        <article v-for="row in matched" :key="row.id" :class="{ touched: differs(row) }">
          <div class="line">
            <b>{{ rows.indexOf(row) + 1 }} · {{ row.name }}</b>
            <small v-if="!row.approved">待授权</small>
            <linshe-switch
              :aria-label="'组合启用' + row.name" :model-value="row.approved && row.enabled"
              :disabled="busy || !row.approved" @change="toggle(row, $event)"
            />
          </div>
          <div class="line">
            <small>{{ row.id }}</small>
            <linshe-button size="sm" variant="link" :aria-label="'置顶' + row.name" :disabled="busy || rows[0] === row" @click="move(row, 0)">置顶</linshe-button>
            <linshe-button size="sm" variant="link" :aria-label="'上移' + row.name" :disabled="busy || rows[0] === row" @click="move(row, rows.indexOf(row) - 1)">上移</linshe-button>
            <linshe-button size="sm" variant="link" :aria-label="'下移' + row.name" :disabled="busy || rows.at(-1) === row" @click="move(row, rows.indexOf(row) + 1)">下移</linshe-button>
          </div>
        </article>
      </div>
      <p v-if="search" class="muted">移动按完整列表的位置计算。预览会显示全部结果。</p>
      <div v-if="plan" ref="result" class="summary" aria-live="polite">
        <strong>预计运行 {{ plan.order.length }} 个扩展</strong>
        <p v-if="plan.starts.length">将启动 {{ titles(plan.starts) }}</p>
        <p v-if="plan.stops.length" class="alert">将暂停 {{ titles(plan.stops) }}</p>
        <p v-for="[id, why] in plan.blocked" :key="id" class="alert">{{ id }} · {{ why }}</p>
        <details v-if="plan.order.length">
          <summary>最终执行顺序</summary>
          <ol><li v-for="id in plan.order" :key="id">{{ titles([id]) }}</li></ol>
        </details>
      </div>
      <p v-if="error" ref="failure" role="alert" class="alert">{{ error }}</p>
    </section>
    <template #footer>
      <linshe-button :disabled="busy" @click="open = false">取消</linshe-button>
      <linshe-button v-if="stale" variant="primary" :disabled="busy" @click="start">重新载入</linshe-button>
      <linshe-button v-else-if="!plan" variant="primary" :disabled="busy || !modified" @click="preview">预览组合</linshe-button>
      <linshe-button v-else variant="primary" :disabled="busy || !plan.changed" @click="apply">应用组合</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, nextTick, ref, shallowRef, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheSwitch from '../ui/LinsheSwitch.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import { chooseFile, codeLayouts, editCode, inspectTransfer, readTransfers } from '../../api/mods.js'
import { codeState } from '../../stores/modCode.js'
import { refreshMods } from '../../stores/mods.js'
import { useModSearch } from './modSearch.js'

defineProps({ disabled: Boolean })
const toast = inject('toast')
const open = ref(false), busy = ref(false), removing = ref(false), chosen = ref(''), name = ref('')
const error = ref(''), notice = ref(''), list = ref(null), result = ref(null), failure = ref(null)
const plan = shallowRef(null), saved = shallowRef([]), snapshot = shallowRef(null), rows = shallowRef([])
const { search, matched } = useModSearch(rows)
const stale = computed(() => snapshot.value && snapshot.value.revision !== codeState.value.revision)
const original = computed(() => snapshot.value?.entries.filter(r => r.library) ?? [])
const differs = row => {
  const prior = original.value[rows.value.indexOf(row)]
  return prior?.id !== row.id || prior?.enabled !== row.enabled
}
const modified = computed(() => rows.value.some(differs))
const options = computed(() => [{ value: '', label: '当前组合' }, ...saved.value.map(s => ({ value: s.id, label: s.name }))])
const titles = ids => ids.map(id => snapshot.value.entries.find(r => r.id === id)?.name ?? id).join('、')
watch([error, plan], () => {
  const target = error.value ? failure.value : result.value
  target?.scrollIntoView({ block: 'nearest' })
}, { flush: 'post' })

function clear() {
  error.value = notice.value = chosen.value = name.value = search.value = ''
  removing.value = false
  plan.value = snapshot.value = null
  saved.value = rows.value = []
}
async function perform(fn) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try { await fn() } catch (err) { error.value = err.message }
  finally { busy.value = false }
}
function start() {
  return perform(async () => {
    clear()
    open.value = true
    snapshot.value = codeState.value
    rows.value = original.value
    saved.value = await codeLayouts()
  })
}
function edit(action, fields) {
  return editCode({ action, revision: snapshot.value.revision, ...fields })
}
function save() {
  return perform(async () => {
    saved.value = await edit('saveLayout', { name: name.value })
    chosen.value = saved.value.find(item => item.name === name.value.trim()).id
    name.value = ''
    removing.value = false
    notice.value = '已保存当前开关和顺序。组合不含程序、授权或个人设置。'
  })
}
function remove() {
  if (!removing.value) { removing.value = true; return }
  return perform(async () => {
    saved.value = await edit('removeLayout', { id: chosen.value })
    pick('')
    notice.value = '已删除保存的组合，本机开关保持不变。'
  })
}
function pick(id, source = null) {
  plan.value = null
  removing.value = false
  chosen.value = id
  notice.value = search.value = error.value = ''
  const entries = source ?? saved.value.find(set => set.id === id)?.entries
  if (!entries) { rows.value = original.value; return }
  const available = new Map(original.value.filter(r => r.approved).map(r => [r.id, r]))
  const ordered = []
  for (const item of entries) {
    const row = available.get(item.id)
    if (row && row.sha256 === item.sha256 && typeof item.enabled === 'boolean') {
      ordered.push({ ...row, enabled: item.enabled })
      available.delete(row.id)
    }
  }
  // Leave new, changed and unapproved programs in their original positions.
  const ids = new Set(ordered.map(r => r.id))
  let index = 0
  rows.value = original.value.map(row => ids.has(row.id) ? ordered[index++] : row)
  notice.value = '匹配 ' + ids.size + ' 个，跳过 ' + (entries.length - ids.size) + ' 个。仅套用本机已授权且摘要相同的扩展，不导入程序或偏好。'
  if (!modified.value) notice.value += ' 当前组合无需调整。'
}
function loadFile() {
  chooseFile('.zip', file => perform(async () => {
    const catalog = await inspectTransfer(await readTransfers([file]))
    const entries = catalog.entries.filter(r => r.type === 'code')
    if (!catalog.collection || !entries.length) throw Error('请选择含代码扩展的组合 ZIP。安装新扩展请使用「导入 Mod」。')
    pick('', entries)
  }))
}
function change(next) {
  rows.value = next
  plan.value = null
  removing.value = false
  chosen.value = notice.value = error.value = ''
}
function toggle(row, enabled) {
  change(rows.value.map(item => item === row ? { ...row, enabled } : item))
}
async function move(row, index) {
  const next = rows.value.slice()
  next.splice(next.indexOf(row), 1)
  next.splice(index, 0, row)
  change(next)
  await nextTick()
  list.value?.children[matched.value.indexOf(row)]?.scrollIntoView({ block: 'nearest' })
}
function entries() {
  return rows.value.map(({ id, sha256, enabled }) => ({ id, sha256, enabled }))
}
function preview() {
  return perform(async () => {
    search.value = ''
    plan.value = await edit('previewLayout', { entries: entries() })
  })
}
function apply() {
  return perform(async () => {
    const state = await edit('applyLayout', { entries: entries(), expect: plan.value.expect })
    const missing = plan.value.order.filter(id => !state.order.includes(id))
    await refreshMods()
    open.value = false
    if (missing.length) toast?.('部分扩展未启动，请在列表查看原因', 'error')
    else toast?.('已应用扩展组合', 'success')
  })
}
</script>

<style scoped>
.layouts { display: grid; gap: 12px; min-width: 0; font-size: var(--fs-md); line-height: 1.65; overflow-wrap: anywhere; }
.line { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.line b, .line small { margin-right: auto; }
.picker { flex: 1; min-width: 135px; }
.layouts p { margin: 0; }
.muted, small, summary { color: var(--text-secondary); font-size: var(--fs-base); }
.alert { color: var(--danger); }
.list { overflow-y: auto; max-height: 39dvh; padding-right: 4px; }
article { padding: 8px 6px; border-bottom: 1px solid var(--border); transition: background-color .3s; }
article.touched { background: color-mix(in srgb, var(--accent) 8%, transparent); }
.summary { padding: 10px 12px; background: var(--bg-sunken); border-radius: var(--radius-md); }
summary { cursor: pointer; }
ol { padding-left: 1.45em; }
@media (max-width: 767px) { .layouts { font-size: var(--fs-base); } }
</style>
