<template>
  <linshe-modal v-model="open" title="Mod 详情" wide full-height :suspended="zooming" @after-leave="finish">
    <template v-if="item?.stars" #header-extra>
      <span class="modal-header-stat" aria-label="GitHub 星标数">★ <b class="modal-header-stat-value">{{ item.stars }}</b></span>
    </template>
    <template #body-header>
      <header v-if="item" class="detail overview" @drop.stop.prevent>
        <mod-art :code="item.codeOnly" />
        <div class="heading">
          <div class="line">
            <h3>{{ item.name }}</h3>
            <span v-if="item.packages.length === 1">v{{ item.packages[0].version }}</span>
            <strong v-if="item.nsfw" class="warn">NSFW</strong>
            <span v-if="item.note && item.packages.length > 1" :class="{ warn: item.conflict }">{{ item.note }}</span>
          </div>
          <div class="line source">
            <a :href="'https://github.com/' + item.repo" target="_blank" rel="noopener noreferrer">{{ item.repo }} ↗</a>
            <time v-if="updated" :datetime="item.updatedAt">{{ updated }} 更新</time>
          </div>
        </div>
        <linshe-tabs v-model="tab" class="views" :options="tabs" size="sm" aria-label="详情内容" />
      </header>
    </template>
    <div v-if="item" @drop.stop.prevent>
      <mod-readme v-show="tab === 'readme'" v-model:zooming="zooming" :item="item" class="pane" />
      <article v-show="tab === 'packages'" class="detail pane">
        <p v-if="item.description" class="description">{{ item.description }}</p>
        <section aria-label="包含内容">
          <div class="line section-title">
            <h4>包含内容</h4>
            <span v-if="item.packages.length > 1">{{ item.kind }}</span>
            <mod-github-source v-if="catalog" :source="catalog.source">提交 {{ catalog.source.commit.slice(0, 8) }}</mod-github-source>
            <linshe-button
              v-else variant="link" size="sm" :disabled="locked" :loading="!!reading" @click="read"
            >{{ error ? '重新读取' : hasCode ? '查看依赖与权限' : '查看包信息' }}</linshe-button>
          </div>
          <p v-if="reading" role="status" class="notice">正在核对仓库和文件摘要…</p>
          <p v-else-if="error" role="alert" class="notice warn">{{ error }}</p>
          <ul class="packages">
            <li v-for="pack in packages" :key="pack.type + ':' + pack.id">
              <div class="line">
                <strong>{{ pack.label || pack.id }}</strong>
                <span v-if="packages.length > 1">v{{ pack.version }}</span>
                <span>{{ pack.type === 'code' ? '代码扩展' : '内容包' }}</span>
                <span class="state" :class="{ warn: pack.conflict || pack.changed }">{{ stateOf(pack) }}</span>
              </div>
              <div v-if="catalog" class="verified">
                <p v-if="pack.extraDescription" class="description">{{ pack.extraDescription }}</p>
                <p v-if="pack.conflict && !pack.local" class="warn">{{ pack.conflict }}</p>
                <dl>
                  <template v-if="pack.label"><dt>包 ID</dt><dd>{{ pack.id }}</dd></template>
                  <template v-if="pack.author"><dt>作者</dt><dd>{{ pack.author }}</dd></template>
                  <template v-if="pack.type === 'code'">
                    <dt>程序</dt><dd>{{ extensionParts(pack) }}</dd>
                    <dt>权限</dt><dd>{{ extensionPermissions([pack]) }}</dd>
                  </template>
                  <dt>前置</dt><dd>{{ dependencies(pack) || '未声明' }}</dd>
                </dl>
              </div>
            </li>
          </ul>
        </section>
        <p v-if="hasCode" class="notice">启用代码扩展会在本机运行作者提供的程序。请先确认来源可信。</p>
      </article>
    </div>
    <template #footer>
      <linshe-button @click="open = false">返回市场</linshe-button>
      <linshe-button v-if="item?.action" variant="primary" :disabled="locked || !!reading" @click="proceed">{{ item.action }}</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import ModReadme from './ModReadme.vue'
import ModArt from './ModArt.vue'
import ModGithubSource from './ModGithubSource.vue'
import { extensionParts, extensionPermissions } from './extensionInfo.js'
import { inspectGithub, discardGithub } from '../../api/mods.js'

const props = defineProps({ locked: Boolean })
const emit = defineEmits(['inspect'])
const open = ref(false), item = shallowRef(null), catalog = shallowRef(null)
const reading = shallowRef(null), error = ref('')
const tabs = [{ label: '介绍', value: 'readme' }, { label: '包信息', value: 'packages' }]
const tab = ref('readme'), zooming = ref(false)
let continuing = false
const updated = computed(() => {
  const date = new Date(item.value.updatedAt)
  return Number.isFinite(date.getTime()) ? date.toLocaleDateString('zh-CN') : ''
})
const hasCode = computed(() => item.value.packages.some(p => p.type === 'code'))
const packages = computed(() => {
  const listing = item.value
  if (!catalog.value) return listing.packages
  const local = new Set(listing.packages.filter(p => p.local).map(p => p.type + ':' + p.id))
  const multiple = listing.packages.length > 1
  return catalog.value.entries.map(row => {
    const label = multiple || row.name !== listing.name ? row.name : ''
    const extraDescription = (multiple || !listing.description) && row.description !== listing.description ? row.description : ''
    return { ...row, label, extraDescription, local: local.has(row.type + ':' + row.id), changed: row.change === 'replace' }
  })
})
function stateOf(pack) {
  if (pack.local) return '本地开发'
  if (pack.conflict) return '来源冲突'
  if (!pack.previous) return '未安装'
  if (pack.changed) return '本机 v' + pack.previous + ' · 有变化'
  return '已安装'
}
function dependencies(pack) {
  return Object.entries(pack.dependencies ?? {}).map(([id, range]) => id + ' ' + range).join('、')
}

function show(listing) {
  if (item.value) return
  tab.value = 'readme'
  zooming.value = false
  item.value = listing
  open.value = true
}
defineExpose({ show })

async function read() {
  if (!open.value || props.locked || reading.value || catalog.value) return
  const controller = new AbortController()
  reading.value = controller
  error.value = ''
  try {
    const result = await inspectGithub(item.value, controller.signal)
    if (controller.signal.aborted) discard(result)
    else catalog.value = result
  } catch (err) {
    if (!controller.signal.aborted) error.value = err.message
  } finally {
    if (reading.value === controller) reading.value = null
  }
}

function proceed() {
  if (!open.value || props.locked || reading.value || !item.value.action) return
  continuing = true
  open.value = false
}
function discard(result) {
  if (result?.ticket) discardGithub(result.ticket).catch(() => {})
}
// The transfer dialog takes ownership only after the detail dialog has faded out.
function finish() {
  if (continuing && !props.locked) emit('inspect', item.value, catalog.value)
  else discard(catalog.value)
  continuing = false
  item.value = catalog.value = reading.value = null
  error.value = ''
}
watch(open, value => { if (!value) reading.value?.abort() })
onBeforeUnmount(() => {
  reading.value?.abort()
  discard(catalog.value)
})
</script>

<style scoped>
.detail { display: grid; gap: 18px; min-width: 0; font-size: var(--fs-md); line-height: 1.7; overflow-wrap: anywhere; }
.overview { display: flex; align-items: center; gap: 16px; padding: var(--modal-lining-pad); border-bottom: 1px solid var(--border); }
.views { margin-left: auto; flex: none; }
.heading { min-width: 0; }
.line { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; color: var(--text-secondary); font-size: var(--fs-base); }
.detail h3, .detail h4, .detail p, .packages, .detail dl, .detail dd { margin: 0; }
.detail h3, .detail h4, .packages strong { color: var(--text-bright); }
.detail h3 { font-size: var(--fs-xl); line-height: 1.45; }
.source { margin-top: 4px; }
.source a { color: var(--accent-hover); text-decoration: none; }
.source a:hover, .source a:focus-visible { text-decoration: underline; }
.description { white-space: pre-wrap; }
.section-title { border-top: 1px solid var(--border); padding-top: 12px; margin-bottom: 10px; }
.section-title > :last-child, .state { margin-left: auto; }
.detail h4, .packages strong { font-size: var(--fs-md); }
.packages { list-style: none; padding: 0 16px; border-radius: var(--radius-md); background: var(--bg-sunken); font-size: var(--fs-base); }
.packages li { padding: 13px 0; }
.packages li + li { border-top: 1px solid var(--border); }
.verified { display: grid; gap: 6px; margin-top: 6px; }
@media (prefers-reduced-motion: no-preference) {
  .pane, .verified { animation: reveal .3s ease; }
}
@keyframes reveal { from { opacity: 0; } to { opacity: 1; } }
.detail dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 3px 14px; }
.detail dt, .notice { color: var(--text-secondary); }
.detail .notice { font-size: var(--fs-base); line-height: 1.6; }
.section-title + .notice { margin-bottom: 10px; }
.detail .warn { color: color-mix(in srgb, var(--danger) 70%, var(--text-bright)); }
@media (max-width: 600px) {
  .detail { gap: 14px; font-size: var(--fs-base); }
  .overview { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px 12px; padding: 14px; }
  .views { grid-column: 1 / -1; margin-left: 0; justify-self: start; }
  .detail h3 { font-size: var(--fs-lg); }
  .packages { padding: 0 12px; }
}
</style>
