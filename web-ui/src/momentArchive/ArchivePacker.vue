<template>
  <main @dragover.prevent @drop.prevent="dropFolder">
    <header>
      <div class="brand">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M2 10Q2 9 3 8L10 2Q12 .4 14 2L21 8Q22 9 22 10V19Q22 22 19 22H5Q2 22 2 19Z"/>
          <path d="M8 12v2m8-2v2m-6 2q2 2 4 0" fill="none" stroke="var(--on-accent)" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        邻舍.EXE
      </div>
      <span class="local">
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M4 6l8-3 8 3v6q0 6-8 10-8-4-8-10z"/><path d="m8.5 12 2.5 2.5 5-5"/>
        </svg>
        仅在本机处理
      </span>
    </header>
    <section class="sheet" :aria-busy="busy">
      <div class="top">
        <h1>图片打包</h1>
        <div v-if="rows.length" class="actions">
          <linshe-button v-if="folder" variant="link" size="sm" :loading="scanning" :disabled="busy" @click="openFolder(folder)">刷新</linshe-button>
          <linshe-button size="sm" :disabled="busy" @click="pick">{{ indexed && !folder ? '扫描根目录' : '更换文件夹' }}</linshe-button>
        </div>
      </div>
      <linshe-input ref="picker" type="file" webkitdirectory multiple hidden style="display:none" @change="selectFiles" />
      <transition name="swap" mode="out-in">
        <div v-if="!rows.length" class="welcome" :class="{ hover: dragging }"
          @dragenter.prevent="dragging = true" @dragleave.self="dragging = false">
          <svg class="illustration" viewBox="0 0 204 138" aria-hidden="true">
            <ellipse cx="101" cy="122" rx="75" ry="8" fill="var(--tint-subtle)"/>
            <g stroke-linejoin="round" stroke-linecap="round">
              <path d="M38 106V42Q38 34 46 34H78L91 47H157Q165 47 165 55V106Z" fill="var(--accent-hover)" stroke="var(--accent-hover)" stroke-width="4"/>
              <g transform="rotate(-10 83 61)">
                <rect x="51" y="19" width="70" height="82" rx="5" fill="var(--button-paper-bg)" stroke="var(--border-strong)" stroke-width="1.6"/>
                <rect x="57" y="25" width="58" height="54" rx="3" fill="var(--accent-3-light)"/>
                <path d="M57 65 78 43 105 78H57Z" fill="var(--accent-3)"/>
              </g>
              <g transform="rotate(9 129 65)">
                <rect x="85" y="14" width="70" height="82" rx="5" fill="var(--button-paper-bg)" stroke="var(--border-strong)" stroke-width="1.6"/>
                <rect x="91" y="20" width="58" height="54" rx="3" fill="var(--accent-2-light)"/>
                <circle cx="130" cy="34" r="7" fill="var(--button-paper-bg)"/>
                <path d="m91 63 19-23 14 15 10-8 15 16v11H91Z" fill="var(--accent-2)"/>
              </g>
              <path d="M32 68Q30 60 40 60H164Q174 60 172 68L164 113Q163 120 155 120H49Q41 120 40 113Z" fill="var(--accent-light)" stroke="var(--accent-hover)" stroke-width="2"/>
              <path d="M38 64H166" stroke="var(--glass-bg)" stroke-width="3"/>
              <path d="M97 62h10v8H97zm0 16h10v8H97zm0 16h10v8H97z" fill="var(--accent-hover)"/>
              <rect x="95" y="95" width="14" height="16" rx="5" fill="var(--button-paper-bg)" stroke="var(--accent-hover)" stroke-width="2"/>
              <path d="M21 37v14m-7-7h14M178 21v16m-8-8h16" fill="none" stroke="var(--accent-2)" stroke-width="3.5"/>
              <circle cx="183" cy="86" r="3" fill="var(--accent-3)"/>
            </g>
          </svg>
          <h2>{{ scanning ? '正在读取图片…' : '选择导出文件夹' }}</h2>
          <p>选择「邻舍.EXE」或单个日期文件夹。</p>
          <div class="actions">
            <linshe-button v-if="folder" variant="primary" size="lg" :loading="scanning" @click="openFolder(folder)">
              打开 {{ folder.name }}
            </linshe-button>
            <linshe-button :variant="folder ? 'ghost' : 'primary'" size="lg" :disabled="busy" @click="pick">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 18V6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v2M3 19l2-8h17l-2 8z"/>
              </svg>
              {{ folder ? '更换文件夹' : '选择文件夹' }}
            </linshe-button>
          </div>
          <span v-if="canDrop && !folder" class="hint">也可以把文件夹拖到这里</span>
        </div>
        <div v-else class="library">
          <div class="toolbar modes">
            <linshe-tabs size="sm" :model-value="mode" :options="modes" :disabled="busy" @update:model-value="changeMode" />
            <span class="hint">{{ mode === '无码' ? '有同名无码图时替换，其余使用投稿图' : '全部使用投稿图' }}</span>
          </div>
          <div class="toolbar">
            <h2>
              {{ indexed ? '已收录日期' : '日期文件夹' }}
              <small>{{ selected.size }} / {{ rows.length }}</small>
            </h2>
            <div class="actions">
              <linshe-button variant="link" size="sm" :disabled="busy" @click="selectAll">
                {{ selected.size === rows.length ? '取消全选' : '全选' }}
              </linshe-button>
              <linshe-button v-if="selected.size && selected.size !== rows.length" variant="link" tone="muted" size="sm" :disabled="busy" @click="clear">清空</linshe-button>
            </div>
          </div>
          <div class="grid headings" role="group" aria-label="打包语言与插画">
            <span>选择版本</span>
            <linshe-button
              v-for="kind in kinds" :key="kind" variant="chip" size="sm"
              :active="enabled.has(kind)" :aria-pressed="enabled.has(kind)" :disabled="busy"
              @click="toggleKind(kind)"
            >{{ kind }}</linshe-button>
          </div>
          <div class="dates" :inert="busy">
            <div
              v-for="(row, i) in rows" :key="row.day" class="grid date-row" title="按住 Shift 连续选择日期"
              :class="{ selected: selected.has(row.day) }" @click="toggleRow(i, $event.shiftKey)"
            >
              <div class="day">
                <span @click.stop>
                  <linshe-switch
                    :aria-label="row.day" :model-value="selected.has(row.day)" size="sm"
                    @click="toggleRow(i, $event.shiftKey)"
                  />
                </span>
                {{ row.day }}
              </div>
              <span v-for="kind in kinds" :key="kind" :class="{ muted: !enabled.has(kind) || !row.counts[kind] }">
                {{ row.counts[kind] || '–' }}
              </span>
            </div>
          </div>
          <footer>
            <div v-if="packing" class="summary" role="status">
              <b>正在打包 {{ done }} / {{ items.length }}</b>
              <progress :value="done" :max="items.length" />
            </div>
            <div v-else class="summary" aria-live="polite">
              <b>{{ total }} 张</b>
              <span v-if="total">{{ indexed ? '打包时选择「邻舍.EXE」或日期文件夹' : size }} · {{ activeKinds.join('、') }}</span>
              <span v-if="total && !indexed && mode === '无码'">替换 {{ replacements }} 张</span>
              <span v-if="!total">{{ !selected.size ? '请勾选日期' : !enabled.size ? '请选择语言或插画' : '所选日期没有这些版本' }}</span>
            </div>
            <linshe-button v-if="packing" size="lg" @click="controller.abort()">取消打包</linshe-button>
            <linshe-button v-else variant="primary" size="lg" :disabled="!total || busy" @click="pack()">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>
              </svg>
              打包 ZIP
            </linshe-button>
          </footer>
        </div>
      </transition>
      <div v-if="message" role="status" class="notice" :class="{ issue }">
        {{ message }}
        <linshe-button v-if="issue === 'folder' && canPick" size="sm" variant="link" :disabled="busy" @click="openInput()">使用普通文件夹选择器</linshe-button>
        <linshe-button v-if="issue === 'save'" size="sm" variant="link" :disabled="busy" @click="pack(true)">改用浏览器下载</linshe-button>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheInput from '../components/ui/LinsheInput.vue'
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
import LinsheTabs from '../components/ui/LinsheTabs.vue'
import { dayPattern, languages } from '../utils/momentExport/layout.js'
import { preference } from '../utils/momentExport/preferences.js'
import { scanArchive, packageSize, saveZip } from './archive.js'

const canPick = !!window.showDirectoryPicker
const canDrop = !!window.DataTransferItem?.prototype.getAsFileSystemHandle
const embedded = document.getElementById('archive-index')
const index = JSON.parse(embedded?.textContent || '[]')
const rootKey = 'packerRoot:' + location.pathname
const parentName = decodeURIComponent(location.pathname.split('/').at(-2) || '')
const picker = ref(null), folder = shallowRef(null), rows = shallowRef(index)
const indexed = ref(index.length > 0)
const mode = ref('普通')
const modes = ['普通', '无码'].map(value => ({ value, label: value }))
let lastSource
const scanning = ref(false), dragging = ref(false), packing = ref(false)
const busy = computed(() => scanning.value || packing.value)
const message = ref(''), issue = ref(''), done = ref(0)
const controller = shallowRef(null)
const kinds = Object.values(languages)
const enabled = ref(new Set(kinds)), selected = ref(new Set())
let anchor = -1
const chosen = computed(() => rows.value.filter(row => selected.value.has(row.day)))
const items = computed(() => chosen.value.flatMap(row => row.files?.filter(entry => enabled.value.has(entry.kind)) || []))
const replacements = computed(() => items.value.filter(item => item.replaced).length)
const activeKinds = computed(() => kinds.filter(kind => enabled.value.has(kind) && chosen.value.some(row => row.counts[kind])))
const selection = computed(() => chosen.value.flatMap(row => activeKinds.value
  .filter(kind => row.counts[kind]).map(kind => [row.day, kind, row.counts[kind]])))
const total = computed(() => selection.value.reduce((sum, entry) => sum + entry[2], 0))
const size = computed(() => {
  const bytes = packageSize(items.value)
  if (bytes < 1024 ** 2) return Math.ceil(bytes / 1024) + ' KB'
  return bytes < 1024 ** 3 ? (bytes / 1024 ** 2).toFixed(1) + ' MB' : (bytes / 1024 ** 3).toFixed(2) + ' GB'
})

function notify(text = '', problem = '') {
  issue.value = problem
  message.value = text
}
function toggleKind(kind) {
  notify()
  if (enabled.value.has(kind)) enabled.value.delete(kind)
  else enabled.value.add(kind)
  if (enabled.value.size) preference('packerKinds', [...enabled.value]).catch(() => {})
}
function clear() {
  notify()
  anchor = -1
  selected.value.clear()
}
function selectAll() {
  if (selected.value.size === rows.value.length) return clear()
  notify()
  anchor = -1
  selected.value = new Set(rows.value.map(row => row.day))
}
function toggleRow(index, extend) {
  notify()
  const first = extend && anchor !== -1 ? anchor : index
  const select = !selected.value.has(rows.value[index].day)
  for (let i = Math.min(first, index); i <= Math.max(first, index); i++) {
    if (select) selected.value.add(rows.value[i].day)
    else selected.value.delete(rows.value[i].day)
  }
  anchor = index
}
async function changeMode(next) {
  if (busy.value || next === mode.value) return
  notify()
  if (indexed.value) {
    mode.value = next
    return
  }
  scanning.value = true
  try { await read(lastSource, next) }
  catch (error) { notify('切换失败，请重新选择文件夹。' + error.message, 'folder') }
  finally { scanning.value = false }
}
async function read(source, next = mode.value) {
  const result = await scanArchive(source, next === '无码')
  const keep = indexed.value || source === lastSource ? selected.value : new Set()
  const autoSelect = source !== lastSource && !keep.size && result.length === 1
  lastSource = source
  mode.value = next
  indexed.value = false
  rows.value = result
  anchor = -1
  selected.value = new Set(result.filter(row => keep.has(row.day) || autoSelect).map(row => row.day))
  folder.value = source.kind === 'directory' ? source : null
  // A single day is a temporary view. Only remember the page's own root.
  const rootName = folder.value?.name ?? source[0]?.webkitRelativePath.split('/')[0]
  if (rootName === parentName && !dayPattern.test(rootName)) {
    preference(rootKey, {
      handle: folder.value,
      publicIndex: true,
      scannedAt: Date.now(),
      rows: result.map(({ day, counts }) => ({ day, counts })),
    }).catch(() => {})
  }
  if (!result.length) notify('未找到投稿图，请选择导出根目录或日期文件夹。', 'empty')
}

async function openFolder(handle) {
  if (busy.value) return
  scanning.value = true
  notify()
  try {
    const source = handle || await window.showDirectoryPicker({ id: 'moment-archive', mode: 'read' })
    if (await source.requestPermission({ mode: 'read' }) !== 'granted') {
      throw new Error('请允许读取文件夹，或重新选择。')
    }
    await read(source)
    return true
  } catch (error) {
    if (error.name !== 'AbortError') notify('无法打开文件夹，请重新选择。' + error.message, 'folder')
  } finally { scanning.value = false }
}
let pendingSelection
function openInput(expected) {
  pendingSelection = expected
  const input = picker.value.$el
  input.value = ''
  input.click()
}
function pick() {
  if (canPick) openFolder()
  else openInput()
}
async function selectFiles(event) {
  const files = event.target.files
  if (!files.length || busy.value) return
  scanning.value = true
  notify()
  try { await read([...files]) }
  catch (error) { notify('读取图片失败。' + error.message, 'read') }
  finally { scanning.value = false }
  if (pendingSelection && !indexed.value) resumePack(pendingSelection)
  pendingSelection = null
}
async function dropFolder(event) {
  dragging.value = false
  if (!canDrop || busy.value) return
  const entries = [...event.dataTransfer.items].filter(item => item.kind === 'file')
  if (entries.length !== 1) return notify('请拖入一个根目录，再从列表中多选日期。', 'folder')
  try {
    const handle = await entries[0].getAsFileSystemHandle()
    if (handle?.kind !== 'directory') return notify('请拖入「邻舍.EXE」或日期文件夹。', 'folder')
    await openFolder(handle)
  } catch (error) { notify('拖入失败。' + error.message, 'folder') }
}
onMounted(async () => {
  scanning.value = true
  const [cached, saved, legacy] = await Promise.all([rootKey, 'packerKinds', 'packerFolder'].map(key => preference(key).catch(() => null)))
  if (Array.isArray(saved) && kinds.some(k => saved.includes(k))) {
    enabled.value = new Set(kinds.filter(k => saved.includes(k)))
  }
  try {
    if (cached?.publicIndex && cached.scannedAt > Number(embedded?.dataset.created || 0)) {
      rows.value = cached.rows
      indexed.value = cached.rows.length > 0
    }
    const previous = cached ? cached.handle : legacy
    if (canPick && previous?.name === parentName && !dayPattern.test(previous.name)) {
      folder.value = previous
      if (await previous.queryPermission({ mode: 'read' }) === 'granted') await read(previous)
    }
  } catch { notify('上次的文件夹已不可用，请重新选择。', 'folder') }
  finally { scanning.value = false }
})

function resumePack(expected) {
  if (!rows.value.length) return
  if (expected !== JSON.stringify(selection.value)) {
    notify('投稿图数量已变化，请核对更新后的选择再打包。')
    return
  }
  // The folder dialog consumed the user gesture needed by the save picker.
  return pack(true)
}
async function pack(download = !window.showSaveFilePicker) {
  if (busy.value || !total.value) return
  if (indexed.value) {
    const expected = JSON.stringify(selection.value)
    if (!canPick) return openInput(expected)
    if (await openFolder(folder.value)) return resumePack(expected)
    return
  }
  packing.value = true
  done.value = 0
  notify()
  controller.value = new AbortController()
  const days = [...new Set(items.value.map(item => item.day))].reverse()
  const range = days.length === 1 ? days[0] : days[0] + '至' + days.at(-1)
  const filename = '邻舍_' + mode.value + '_' + range + '_' + activeKinds.value.join('-') + '.zip'
  try {
    await saveZip(items.value, filename, controller.value.signal, n => { done.value = n }, download)
    notify((download ? '已生成 ZIP，' : '已保存 ZIP，') + '共 ' + done.value + ' 张。')
  } catch (error) {
    if (error.name === 'AbortError') notify('已取消打包。')
    else notify('打包失败。' + error.message, !download && error instanceof DOMException ? 'save' : 'pack')
  } finally {
    packing.value = false
    controller.value = null
  }
}
</script>

<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--geo-1-bg) fixed, var(--geo-5-bg) fixed, var(--bg-primary);
  color: var(--text-primary);
  font: var(--fs-md)/1.6 "HarmonyOS Sans SC", "Microsoft YaHei", system-ui, sans-serif;
}
#app {
  min-height: 100dvh;
  display: grid;
  align-items: center;
  padding: 40px 20px;
  background: radial-gradient(circle, var(--dot-color) 1px, transparent 1.25px) 0 0 / 20px 20px;
}
main { width: min(100%, 840px); min-width: 0; margin: 0 auto; }
header, .top, .toolbar, footer, .brand, .actions, .local, .day, .summary, .notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
header { margin: 0 8px 16px; }
.brand { font-weight: 800; font-size: var(--fs-lg); color: var(--text-bright); gap: 7px; }
.brand svg { color: var(--accent); }
.local, .hint, small, .headings, .summary span { font-size: var(--fs-base); color: var(--text-secondary); }
.local { gap: 6px; color: var(--text-warm-body); }
.sheet {
  padding: 0 22px 22px;
  border-radius: var(--modal-radius);
  background: var(--modal-bg);
  border: var(--modal-border);
  box-shadow: var(--modal-shadow);
}
.top { min-height: 78px; padding: 16px 6px; flex-wrap: wrap; }
h1, h2, p { margin: 0; }
h1 { font-size: var(--fs-2xl); letter-spacing: .015em; color: var(--text-bright); }
h2 { font-size: var(--fs-lg); color: var(--text-bright); }
small { font-weight: 500; margin-left: 8px; font-variant-numeric: tabular-nums; }
.welcome, .library {
  background: var(--modal-lining-bg);
  border: var(--modal-lining-border);
  border-radius: var(--modal-lining-radius);
  overflow: hidden;
}
.welcome {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; padding: 44px 18px 48px;
  transition: box-shadow var(--dur-interaction), background var(--dur-interaction);
}
.welcome.hover { box-shadow: inset 0 0 0 2px var(--accent); background: rgba(var(--accent-rgb), .07); }
.welcome > :not(.actions) { pointer-events: none; }
.illustration { width: 180px; margin-bottom: 18px; }
.welcome h2 { font-size: var(--fs-xl); }
.welcome p { color: var(--text-warm-body); margin: 6px 0 24px; line-height: 1.75; }
.welcome .actions { flex-wrap: wrap; justify-content: center; }
.hint { margin-top: 16px; }
.toolbar { padding: 14px 22px 10px; }
.modes { justify-content: flex-start; flex-wrap: wrap; gap: 6px 14px; }
.grid {
  display: grid; align-items: center; justify-items: center; grid-template-columns: minmax(170px, 1.6fr) repeat(4, 1fr);
  padding: 0 22px; gap: 6px;
}
.grid > :first-child { justify-self: start; }
.headings { padding-block: 8px 14px; border-bottom: 1px solid var(--border); }
.dates { max-height: min(50dvh, 490px); overflow-y: auto; scrollbar-width: thin; }
.date-row {
  min-height: 52px; cursor: pointer; user-select: none; font-variant-numeric: tabular-nums;
  border-bottom: 1px solid var(--border); transition: background var(--dur-interaction), color var(--dur-interaction);
}
.date-row:last-child { border-bottom: none; }
.date-row.selected { background: rgba(var(--accent-rgb), .1); }
.date-row.selected .day { color: var(--accent-hover); }
.date-row:hover { box-shadow: inset 0 0 0 100px var(--tint-subtle); }
.day { gap: 14px; font-weight: 600; }
.day span { display: flex; }
.muted { color: var(--text-secondary); opacity: .6; }
footer { padding: 18px 22px 20px; border-top: 1px solid var(--border); gap: 16px; }
.summary { justify-content: flex-start; flex-wrap: wrap; gap: 4px 12px; }
.summary b { font-size: var(--fs-lg); color: var(--text-bright); }
progress { width: min(180px, 38vw); accent-color: var(--accent); height: 8px; }
.notice { flex-wrap: wrap; margin: 16px 6px 0; font-size: var(--fs-base); overflow-wrap: anywhere; }
.issue { color: var(--accent-hover); }
.swap-enter-active, .swap-leave-active { transition: opacity var(--dur-interaction); }
.swap-enter-from, .swap-leave-to { opacity: 0; }
@media (max-width: 620px) {
  #app { padding: 18px 8px; }
  header { margin: 0 6px 12px; }
  .sheet { padding: 0 8px 8px; }
  h1 { font-size: var(--fs-xl); }
  .top { min-height: 60px; gap: 6px; padding: 12px 5px; }
  .toolbar, footer { padding: 12px 10px 14px; }
  .grid { padding-inline: 8px; gap: 2px; grid-template-columns: minmax(120px, 1.65fr) repeat(4, 1fr); }
  .day { gap: 6px; font-size: var(--fs-sm); }
  .summary { flex-direction: column; align-items: flex-start; }
  .summary span, .notice { font-size: var(--fs-sm); }
  .welcome { padding: 32px 12px; }
  .actions { gap: 6px; }
}
@media (max-width: 374px) {
  .grid { grid-template-columns: minmax(80px, 1.5fr) repeat(4, 1fr); padding-inline: 2px; gap: 0; }
  .day { flex-direction: column; gap: 1px; }
  .grid > :first-child { justify-self: center; }
  .date-row { padding-block: 6px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
}
</style>
