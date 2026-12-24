<template>
  <section class="workshop" aria-label="Mod 市场">
    <div v-if="hidden || page?.skipped" class="line status">
      <span v-if="hidden">已隐藏 {{ hidden }} 个 NSFW 仓库</span>
      <span v-if="page?.skipped">已跳过 {{ page.skipped }} 个无效仓库</span>
    </div>
    <div v-if="loading || warning" class="line status" :class="{ 'is-standalone': !visible.length }" role="status">
      <span v-if="loading">正在获取社区 Mod…</span>
      <span v-else class="warn">{{ warning }}</span>
      <linshe-button v-if="!loading && search.trim() && !visible.length" variant="link" @click="search = ''">清除搜索</linshe-button>
    </div>
    <mod-empty-state v-else-if="!visible.length && search.trim()" title="本页没有匹配的 Mod" filtered>
      <linshe-button variant="link" @click="search = ''">清除搜索</linshe-button>
    </mod-empty-state>
    <mod-empty-state v-else-if="page && !visible.length" title="本页暂无可展示的 Mod">
      <div v-if="!locked" class="import-hint">
        把 Mod 文件拖到这里，或<linshe-button variant="link" @click="emit('import-github')">从 GitHub 导入</linshe-button>
      </div>
    </mod-empty-state>
    <div v-if="visible.length" class="results" :aria-busy="loading">
      <mod-card
        v-for="item in visible" :key="item.repoId" :mod="item" :code="item.codeOnly" :fallback="item.kind"
        interactive @inspect="details.show(item)"
      >
        <template #status>
          <span v-if="item.packages.length === 1">v{{ item.packages[0].version }}</span>
          <span v-if="item.nsfw" class="warn">NSFW</span>
          <span v-if="item.note" :class="{ warn: item.conflict }">{{ item.note }}</span>
        </template>
        <a :href="'https://github.com/' + item.repo" target="_blank" rel="noopener noreferrer">
          {{ item.repo }} ↗ <span v-if="item.stars">★ {{ item.stars }}</span>
        </a>
        <span v-if="item.description">{{ item.kind }}</span>
        <linshe-button variant="link" size="sm" @click="details.show(item)">详情</linshe-button>
        <linshe-button v-if="item.action" size="sm" :disabled="locked || loading" @click="emit('inspect', item)">{{ item.action }}</linshe-button>
      </mod-card>
    </div>
    <div v-if="page && (page.page > 1 || page.hasNext)" class="line pages">
      <linshe-button size="sm" :disabled="loading || page.page === 1" @click="load(page.page - 1)">上一页</linshe-button>
      第 {{ page.page }} 页
      <linshe-button size="sm" :disabled="loading || !page.hasNext" @click="load(page.page + 1)">下一页</linshe-button>
    </div>
    <mod-workshop-detail ref="details" :locked="locked || loading" @inspect="(item, catalog) => emit('inspect', item, catalog)" />
  </section>
</template>

<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import ModEmptyState from './ModEmptyState.vue'
import ModCard from './ModCard.vue'
import ModWorkshopDetail from './ModWorkshopDetail.vue'
import { discoverGithub } from '../../api/mods.js'
import { codeState } from '../../stores/modCode.js'

const props = defineProps({ state: { type: Object, required: true }, locked: Boolean, showNsfw: Boolean, development: { type: Array, default: () => [] } })
const emit = defineEmits(['inspect', 'import-github'])
const search = defineModel('search', { type: String, required: true })
const page = shallowRef(null), loading = ref(false), error = ref('')
const details = ref(null)
const hidden = computed(() => props.showNsfw ? 0 : page.value?.items.filter(row => row.nsfw).length ?? 0)
const warning = computed(() => {
  if (error.value) return error.value + (page.value ? ' 仍显示上次的结果。' : '')
  if (page.value?.stale) return page.value.warning + '。当前显示上次的结果。'
  if (page.value?.incomplete || page.value?.unreadable) return '部分仓库暂时无法读取，请稍后刷新。'
  return ''
})
const installed = computed(() => new Map([
  ...props.state.mods.map(row => ['content:' + row.id, row]),
  ...codeState.value.entries.map(row => ['code:' + row.id, row]),
]))
function status(item) {
  const packages = item.packages.map(pack => {
    const key = pack.type + ':' + pack.id
    const previous = installed.value.get(key)
    const project = props.development.find(row => row.type === pack.type && row.id === pack.id)
    if (project?.published?.repoId === item.repoId && (!previous || previous.localSource === project.local.source)) {
      return { ...pack, local: true }
    }
    if (!previous) return pack
    const source = pack.type === 'code' ? previous.origin : props.state.origins?.[key]
    const conflict = source?.repoId !== item.repoId
    const changed = !conflict && (previous.version !== pack.version || (pack.sha256 && pack.sha256 !== previous.sha256))
    return { ...pack, previous: previous.version, conflict, changed }
  })
  const size = packages.length
  const code = packages.filter(p => p.type === 'code').length
  const conflict = packages.filter(p => p.conflict).length
  const count = packages.filter(p => p.previous && !p.conflict).length
  const changed = packages.filter(p => p.changed).length
  const kind = [size > code && (size - code) + ' 个内容包', code && code + ' 个代码扩展'].filter(Boolean).join(' · ')
  const listing = { ...item, packages, kind, codeOnly: code === size }
  if (packages.every(p => p.local)) return { ...listing, note: '本地开发', action: '' }
  const note = conflict ? '同 ID 来源冲突' : changed ? changed + ' 个有变化' : count === size ? '已安装' : count ? '已安装 ' + count + ' 个' : ''
  const action = conflict === size ? '查看冲突' : count === size ? '检查更新' : '预览安装'
  return { ...listing, note, conflict, action }
}
const terms = computed(() => search.value.trim().toLowerCase().split(/\s+/).filter(Boolean))
function matches(item) {
  const text = [item.name, item.repo, item.description, ...item.packages.map(p => p.id)].join(' ').toLowerCase()
  return terms.value.every(word => text.includes(word))
}
const visible = computed(() => (page.value?.items ?? [])
  .filter(item => (!item.nsfw || props.showNsfw) && matches(item)).map(status))
async function load(number, refresh = false) {
  if (loading.value) return
  loading.value = true
  error.value = ''
  try {
    const result = await discoverGithub(number, refresh)
    if (page.value && page.value.page !== number) search.value = ''
    page.value = result
  } catch (err) { error.value = err.message }
  finally { loading.value = false }
}
onMounted(() => load(1))
defineExpose({ loading, error, refresh: () => load(page.value?.page ?? 1, true) })
</script>

<style scoped>
.workshop { min-width: 0; font-size: var(--fs-md); line-height: 1.6; overflow-wrap: anywhere; }
.line { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
.status { padding: var(--mods-inset) var(--mods-inset) 0; font-size: var(--fs-base); color: var(--text-secondary); }
.status.is-standalone { min-height: var(--mods-empty-height); padding: var(--mods-inset); justify-content: center; text-align: center; }
.import-hint { line-height: 1.6; }
.results { display: grid; gap: var(--mods-gap); grid-template-columns: var(--mods-columns); padding: var(--mods-inset); }
.workshop a { position: relative; color: var(--text-secondary); text-decoration: none; margin-right: auto; }
.workshop a:hover { color: var(--accent-hover); text-decoration: underline; }
.warn { color: color-mix(in srgb, var(--danger) 70%, var(--text-bright)); }
.pages { justify-content: center; padding: 0 var(--mods-inset) var(--mods-inset); }
</style>
