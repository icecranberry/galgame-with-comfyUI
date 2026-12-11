<template>
  <div ref="lightboxHost" class="lightbox-host">
  <VueEasyLightbox
    :key="lightboxKey"
    :visible="visible"
    :imgs="cachedImgs"
    :index="index"
    :max-zoom="maxZoom"
    :min-zoom="minZoom"
    :zoom-scale="zoomScale"
    :loop="loop"
    :scroll-disabled="scrollDisabled"
    :esc-disabled="escDisabled || !!promptUrl"
    :move-disabled="moveDisabled"
    :rotate-disabled="rotateDisabled"
    :zoom-disabled="zoomDisabled"
    :pinch-disabled="pinchDisabled"
    :mask-closable="maskClosable"
    :dblclick-disabled="dblclickDisabled"
    :swipe-tolerance="swipeTolerance"
    :rtl="rtl"
    :z-index="zIndex"
    @hide="onHide"
    @on-prev="(old, n) => $emit('on-prev', old, n)"
    @on-next="(old, n) => $emit('on-next', old, n)"
    @on-index-change="(old, n) => { activeIndex = n; $emit('on-index-change', old, n) }"
    @on-error="(e) => $emit('on-error', e)"
    @on-rotate="(deg) => $emit('on-rotate', deg)"
  />
  </div>
  <LinsheModal
    :model-value="promptOpen"
    title="查看提示词"
    wide
    :z-index="promptLayer"
    :close-disabled="regenerating"
    @update:model-value="open => { if (!open) closePrompt() }"
    @after-leave="promptUrl = ''"
  >
    <div class="lightbox-prompt-editor" @keydown.left.stop @keydown.right.stop>
      <template v-if="promptDetails">
        <label>
          画面提示词
          <LinsheInput v-model="promptDraft" type="textarea" :rows="7"
            :readonly="!canEditPrompt" :disabled="regenerating" />
        </label>
        <details v-if="promptDetails.fullPrompt">
          <summary>生成时的完整正向提示词</summary>
          <pre>{{ promptDetails.fullPrompt }}</pre>
        </details>
        <label v-if="promptDetails.negativePrompt !== null">
          负面提示词
          <LinsheInput v-model="negativeDraft" type="textarea" :rows="3"
            :readonly="!canEditNegativePrompt" :disabled="regenerating" />
        </label>
        <p v-if="!canEditPrompt">这张图仅支持查看提示词。</p>
        <p v-else-if="promptDetails.fromRecord">提示词来自保存的生成记录，重新生成时会恢复可用参数。</p>
        <p v-else-if="!previewPrompt">生成后可先预览新图，确认后才替换原图。</p>
      </template>
      <p v-if="promptError" class="lightbox-prompt-error" role="alert">{{ promptError }}</p>
    </div>
    <template #footer>
      <LinsheButton :disabled="regenerating" @click="closePrompt">关闭</LinsheButton>
      <LinsheButton v-if="canEditPrompt" variant="primary" :loading="regenerating"
        :disabled="!canSubmitPrompt" @click="regenerateWithPrompt">按修改重新生成</LinsheButton>
    </template>
  </LinsheModal>
  <LinsheModal
    :model-value="historyOpen"
    title="历史版本"
    wide
    :z-index="promptLayer"
    :close-disabled="restoring"
    @update:model-value="open => { if (!open) historyOpen = false }"
  >
    <div class="lightbox-history" @keydown.left.stop @keydown.right.stop>
      <div class="lightbox-history-stage">
        <Transition name="lightbox-history-fade" mode="out-in">
          <img v-if="selectedRevision" :key="selectedRevision.id" :src="selectedRevision.url" alt="">
        </Transition>
      </div>
      <div class="lightbox-history-strip">
        <div v-for="rev in revisions" :key="rev.id" role="button" tabindex="0"
          class="lightbox-history-thumb" :class="{ 'is-active': rev.id === selectedRevisionId }"
          :title="formatRevisionTime(rev.createdAt)" :aria-pressed="rev.id === selectedRevisionId"
          @click="selectedRevisionId = rev.id" @keydown.enter.space.prevent="selectedRevisionId = rev.id">
          <img :src="rev.url" alt="" loading="lazy">
        </div>
      </div>
    </div>
    <template #footer>
      <LinsheButton :disabled="restoring" @click="historyOpen = false">关闭</LinsheButton>
      <LinsheButton variant="primary" :loading="restoring" :disabled="!selectedRevision"
        @click="restoreSelectedRevision">恢复此版本</LinsheButton>
    </template>
  </LinsheModal>
</template>

<script>
// 覆盖登记表统一收口到 utils/imageUrlRefresh.js（模块级，跨灯箱实例 / 弹窗开合存活）。
// 任务确认（imageEditTasks.apply）会先登记，灯箱重开哪怕组件已重建、父组件数据仍是旧 URL
// 也能借 sharedOverwriteBusts 拿到带 ?_t= 的新地址；本组件自身在事件中再登记一次仅作兜底。
import { recordOverwriteBust, bustUrlIfOverwritten, overwriteBustTick } from '../utils/imageUrlRefresh.js'
</script>

<script setup>
import { ref, computed, watch, nextTick, inject, onMounted, onUnmounted } from 'vue'
import VueEasyLightbox from 'vue-easy-lightbox'
import 'vue-easy-lightbox/dist/external-css/vue-easy-lightbox.css'
import { deleteImage, getImagePrompt, listImageRevisions } from '../api/index.js'
import { useImageEditTasksStore } from '../stores/imageEditTasks.js'
import { useSettingsStore } from '../stores/settings.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  imgs: { type: [String, Array, Object], default: '' },
  index: { type: Number, default: 0 },

  showRegenerate: { type: Boolean, default: true },
  promptEditable: { type: Boolean, default: true },
  previewPrompt: { type: String, default: '' },
  regeneratePreview: { type: Function, default: null },
  regenerateHandler: { type: Function, default: null },
  regenerateBusy: { type: Boolean, default: false },
  showUpscale: { type: Boolean, default: true },
  showDelete: { type: Boolean, default: true },
  showDownload: { type: Boolean, default: true },
  maxZoom: { type: Number, default: 6 },
  minZoom: { type: Number, default: 0.1 },
  zoomScale: { type: Number, default: 0.12 },
  loop: { type: Boolean, default: false },
  scrollDisabled: { type: Boolean, default: true },
  escDisabled: { type: Boolean, default: false },
  moveDisabled: { type: Boolean, default: false },
  rotateDisabled: { type: Boolean, default: false },
  zoomDisabled: { type: Boolean, default: false },
  pinchDisabled: { type: Boolean, default: false },
  maskClosable: { type: Boolean, default: true },
  dblclickDisabled: { type: Boolean, default: false },
  swipeTolerance: { type: Number, default: 50 },
  rtl: { type: Boolean, default: false },
  zIndex: { type: Number, default: null },
})

const emit = defineEmits(['hide', 'update:visible', 'regenerated', 'upscaled', 'deleted', 'on-index-change'])
const toastFn = inject('toast', null)
const confirmFn = inject('confirm', null)
const imageEditTasks = useImageEditTasksStore()
const settingsStore = useSettingsStore()
const showUpscaleAction = computed(() => props.showUpscale && settingsStore.imageProvider !== 'novelai')
const lightboxHost = ref(null)

// 灯箱 key：覆盖登记后自增，重挂载强制按新登记重算 cachedImgs（登记表本身非响应式）
const lightboxKey = ref(0)
const regenerating = ref(false)
const upscaling = ref(false)
const deleting = ref(false)
const downloading = ref(false)
const promptOpen = ref(false)
const promptLayer = ref(10000)
const promptUrl = ref('')
const promptDetails = ref(null)
const promptDraft = ref('')
const negativeDraft = ref('')
const promptError = ref('')
const historyOpen = ref(false)
const revisions = ref([])
const selectedRevisionId = ref(null)
const restoring = ref(false)
const selectedRevision = computed(() => revisions.value.find(r => r.id === selectedRevisionId.value) || null)
// vel 内部翻页后 props.index 不会回传，用影子索引记录当前展示的图（下载/删除等操作以此为准）
const activeIndex = ref(props.index)
watch(() => props.index, (v) => { activeIndex.value = v })
function savedPromptImageUrl(url) {
  if (!url) return ''
  try {
    const target = new URL(url, window.location.href)
    if (target.origin === window.location.origin && /^\/(?:images\/(?!\.pending\/)[^/]+(?:\/[^/]+)?|game-media\/trpg-simulator\/[^/]+\/[^/]+)$/.test(target.pathname)) {
      return target.pathname + target.search
    }
  } catch { /* 暂存或外部图片没有可查询的本地文件。 */ }
  return ''
}
const currentImageUrl = computed(() => props.visible ? getCurrentUrl() : '')
const promptImageUrl = computed(() => {
  overwriteBustTick.value
  return bustUrlIfOverwritten(savedPromptImageUrl(currentImageUrl.value))
})
const savedPromptDetails = ref(null)
const availablePrompt = computed(() => {
  if (promptImageUrl.value) return savedPromptDetails.value
  if (currentImageUrl.value && props.previewPrompt.trim()) {
    return { prompt: props.previewPrompt, canEdit: Boolean(props.regeneratePreview), negativePrompt: null }
  }
  return null
})
const showPromptAction = computed(() => Boolean(availablePrompt.value))
const showHistoryAction = computed(() => props.showRegenerate && revisions.value.length > 0)
const canEditPrompt = computed(() => Boolean(promptDetails.value?.canEdit && props.promptEditable
  && (savedPromptImageUrl(promptUrl.value) ? props.showRegenerate : props.regeneratePreview)))
const canEditNegativePrompt = computed(() => canEditPrompt.value && Boolean(promptDetails.value?.canEditNegative))
const canSubmitPrompt = computed(() => canEditPrompt.value && !regenerating.value && !props.regenerateBusy
  && !!promptDraft.value.trim() && (promptDraft.value !== promptDetails.value.prompt
    || (canEditNegativePrompt.value && negativeDraft.value !== promptDetails.value.negativePrompt)))

// 响应式布局：手机端 = 底部居中一行圆形按钮；电脑端 = 遮罩右侧竖排操作栏
const isMobile = ref(false)
let _mql = null
const _onMqlChange = (e) => {
  isMobile.value = e.matches
  if (props.visible) {
    removeActionBar()
    nextTick().then(() => setTimeout(injectActionBar, 80))
  }
}

onMounted(() => {
  _mql = window.matchMedia('(max-width: 767px)')
  isMobile.value = _mql.matches
  _mql.addEventListener('change', _onMqlChange)
  window.addEventListener('image-overwritten', _onImageOverwritten)
})

// ── 操作按钮：注入到 .vel-modal 内部（与 vel-toolbar 同层级策略）──
// 作为遮罩的子元素天然高于遮罩背景；插入在 .vel-img-wrapper 之前且不带 z-index，
// 因此层级低于图片——放大/拖动图片时按钮会被图片盖住，符合 vel-toolbar 的层叠关系。
let _actionBar = null

const BTN_SVGS = {
  delete: '<svg class="vel-del-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',
  regen: '<svg class="vel-reg-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>',
  prompt: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 12h8M8 16h8"/></svg>',
  history: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/><polyline points="12 7 12 12 15 14"/></svg>',
  ups: '<svg class="vel-ups-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  dl: '<svg class="vel-dl-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
}

function removeActionBar() {
  _actionBar?.remove()
  _actionBar = null
}

function injectActionBar() {
  if (_actionBar || !props.visible) return
  if (!props.showDelete && !props.showRegenerate && !showUpscaleAction.value && !props.showDownload && !showPromptAction.value && !showHistoryAction.value) return
  const modal = lightboxHost.value?.querySelector('.vel-modal')
  if (!modal) return

  const bar = document.createElement('div')
  const mobile = isMobile.value
  bar.className = mobile ? 'vel-action-row' : 'vel-action-rail'

  const mkBtn = (key, cls, attrs, label, onClick) => {
    const btn = document.createElement('div')
    btn.setAttribute('role', 'button')
    btn.setAttribute('tabindex', '0')
    for (const [k, v] of Object.entries(attrs)) btn.setAttribute(k, v)
    if (cls) btn.className = cls
    btn.innerHTML = BTN_SVGS[key] + (label != null ? `<span>${label}</span>` : '')
    btn.addEventListener('click', (e) => { e.stopPropagation(); onClick() })
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onClick() }
    })
    return btn
  }

  if (mobile) {
    if (props.showDownload) bar.appendChild(mkBtn('dl', '', { 'data-vel-download': '', title: '下载图片' }, null, onDownload))
    if (props.showDelete) bar.appendChild(mkBtn('delete', '', { 'data-vel-delete': '', title: '删除图片' }, null, onDelete))
    if (showPromptAction.value) bar.appendChild(mkBtn('prompt', '', { 'data-vel-prompt': '', title: '查看提示词', 'aria-label': '查看提示词', 'aria-haspopup': 'dialog' }, null, openPrompt))
    if (props.showRegenerate) bar.appendChild(mkBtn('regen', '', { 'data-vel-regenerate': '', title: '重新生成' }, null, onRegenerate))
    if (showUpscaleAction.value) bar.appendChild(mkBtn('ups', '', { 'data-vel-upscale': '', title: '放大细化（高清放大重绘）' }, null, onUpscale))
    if (showHistoryAction.value) bar.appendChild(mkBtn('history', '', { 'data-vel-history': '', title: '历史版本', 'aria-label': '历史版本', 'aria-haspopup': 'dialog' }, null, openHistory))
  } else {
    if (props.showDownload) bar.appendChild(mkBtn('dl', 'vel-rail-btn dl', {}, '下载', onDownload))
    if (props.showDelete) bar.appendChild(mkBtn('delete', 'vel-rail-btn danger', {}, '删除', onDelete))
    if (showPromptAction.value) bar.appendChild(mkBtn('prompt', 'vel-rail-btn', { 'aria-haspopup': 'dialog' }, '查看提示词', openPrompt))
    if (props.showRegenerate) bar.appendChild(mkBtn('regen', 'vel-rail-btn regen', {}, '重新生成', onRegenerate))
    if (showUpscaleAction.value) bar.appendChild(mkBtn('ups', 'vel-rail-btn accent', {}, '放大细化', onUpscale))
    if (showHistoryAction.value) bar.appendChild(mkBtn('history', 'vel-rail-btn', { 'aria-haspopup': 'dialog' }, '历史版本', openHistory))
  }

  // 插入在图片节点之前 → 层级低于图片；容器本身不带 z-index
  const imgWrap = modal.querySelector('.vel-img-wrapper')
  modal.insertBefore(bar, imgWrap || null)
  _actionBar = bar
  syncActionBar()
}

/** 按状态刷新按钮（禁用/动画/文字/提示） */
function syncActionBar() {
  if (!_actionBar) return
  const mobile = isMobile.value
  const set = (selector, busy, busyTitle, idleTitle, busyLabel, idleLabel) => {
    const btn = _actionBar.querySelector(selector)
    if (!btn) return
    btn.classList.toggle('is-disabled', busy)
    btn.setAttribute('aria-disabled', busy ? 'true' : 'false')
    btn.title = busy ? busyTitle : idleTitle
    const svg = btn.querySelector('svg')
    if (svg) {
      if (svg.classList.contains('vel-del-svg')) svg.classList.toggle('vel-del-spinning', busy)
      else if (svg.classList.contains('vel-reg-svg')) svg.classList.toggle('vel-reg-spinning', busy)
      else if (svg.classList.contains('vel-ups-svg')) svg.classList.toggle('vel-ups-pulsing', busy)
    }
    const label = btn.querySelector('span')
    if (label && !mobile) label.textContent = busy ? busyLabel : idleLabel
  }
  set('[data-vel-delete], .vel-rail-btn.danger', deleting.value, '删除中...', '删除图片', '删除中…', '删除')
  set('[data-vel-regenerate], .vel-rail-btn.regen', regenerating.value || props.regenerateBusy, '正在生成，请稍候', '重新生成', '生成中…', '重新生成')
  set('[data-vel-upscale], .vel-rail-btn.accent', upscaling.value, '放大细化中（高清重绘，可能需要几分钟）...', '放大细化（高清放大重绘）', '细化中…', '放大细化')
  const dlBtn = _actionBar.querySelector('[data-vel-download], .vel-rail-btn.dl')
  if (dlBtn) {
    dlBtn.classList.toggle('is-disabled', downloading.value)
    dlBtn.setAttribute('aria-disabled', downloading.value ? 'true' : 'false')
    dlBtn.title = downloading.value ? '下载中...' : '下载图片'
    dlBtn.querySelector('svg')?.classList.toggle('vel-dl-bounce', downloading.value)
  }
}

watch(() => props.visible, async (v) => {
  if (v) {
    await nextTick()
    setTimeout(injectActionBar, 80)
  } else {
    removeActionBar()
  }
})

watch([() => settingsStore.imageProvider, () => props.showRegenerate, showPromptAction, showHistoryAction, lightboxKey], async () => {
  removeActionBar()
  if (!props.visible) return
  await nextTick()
  injectActionBar()
})

watch([regenerating, upscaling, deleting, downloading], syncActionBar)
watch(() => props.regenerateBusy, syncActionBar)

onUnmounted(() => {
  removeActionBar()
  _mql?.removeEventListener('change', _onMqlChange)
  window.removeEventListener('image-overwritten', _onImageOverwritten)
})

// 命中共享覆盖登记表的 URL 追加 cache-bust 时间戳（依赖登记表 tick 保证响应式：
// 实例重建后同样按表内记录 bust，避免「任务确认时光箱已销毁、重开后仍显示旧图」）
function bumpUrl(url) {
  return bustUrlIfOverwritten(url)
}

const cachedImgs = computed(() => {
  overwriteBustTick.value
  const v = props.imgs
  if (typeof v === 'string') return bumpUrl(v)
  if (Array.isArray(v)) {
    return v.map(i => (typeof i === 'string' ? bumpUrl(i) : i?.src ? { ...i, src: bumpUrl(i.src) } : i))
  }
  if (v && typeof v === 'object' && v.src) {
    return { ...v, src: bumpUrl(v.src) }
  }
  return v
})

function getCurrentUrl() {
  const v = props.imgs
  if (typeof v === 'string') return v
  if (Array.isArray(v) && v.length > 0) {
    const item = v[Math.min(activeIndex.value, v.length - 1)]
    return typeof item === 'string' ? item : item?.src || ''
  }
  if (v && typeof v === 'object' && v.src) return v.src
  return ''
}

watch([currentImageUrl, promptImageUrl], async ([, url], _previous, onCleanup) => {
  if (promptOpen.value) closePrompt()
  savedPromptDetails.value = null
  if (!url) return
  const request = new AbortController()
  onCleanup(() => request.abort())
  try {
    const data = await getImagePrompt(url, request.signal)
    if (!request.signal.aborted && data.prompt?.trim()) savedPromptDetails.value = data
  } catch {
    // 没有可读取的提示词时，保持灯箱的其他操作可用。
  }
}, { immediate: true })

const historyImageUrl = computed(() => savedPromptImageUrl(currentImageUrl.value).replace(/\?.*$/, ''))

watch([historyImageUrl, overwriteBustTick], async ([url], _previous, onCleanup) => {
  if (!url) { revisions.value = []; return }
  const request = new AbortController()
  onCleanup(() => request.abort())
  try {
    const data = await listImageRevisions(url, request.signal)
    if (!request.signal.aborted) revisions.value = data.revisions || []
  } catch {
    if (!request.signal.aborted) revisions.value = []
  }
}, { immediate: true })

function formatRevisionTime(createdAt) {
  const d = new Date(String(createdAt).replace(' ', 'T') + 'Z')
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString()
}

function openHistory() {
  if (!revisions.value.length || historyOpen.value) return
  const modal = lightboxHost.value?.querySelector('.vel-modal')
  const layer = modal && Number.parseInt(getComputedStyle(modal).zIndex, 10)
  promptLayer.value = Math.max(10000, (layer || 0) + 1)
  selectedRevisionId.value = revisions.value[0].id
  historyOpen.value = true
}

async function restoreSelectedRevision() {
  const rev = selectedRevision.value
  if (!rev || restoring.value) return
  restoring.value = true
  try {
    await imageEditTasks.restoreRevision(rev.id, historyImageUrl.value)
    historyOpen.value = false
    toastFn?.('已恢复', 'success')
  } catch (err) {
    toastFn?.('恢复失败: ' + err.message, 'error')
  } finally {
    restoring.value = false
  }
}

function openPrompt() {
  const data = availablePrompt.value
  if (!data || promptOpen.value || regenerating.value) return
  const modal = lightboxHost.value?.querySelector('.vel-modal')
  const layer = modal && Number.parseInt(getComputedStyle(modal).zIndex, 10)
  promptLayer.value = Math.max(10000, (layer || 0) + 1)
  promptUrl.value = currentImageUrl.value
  promptDetails.value = data
  promptDraft.value = data.prompt
  negativeDraft.value = data.negativePrompt ?? ''
  promptError.value = ''
  promptOpen.value = true
}

function closePrompt() {
  promptOpen.value = false
}

async function regenerateWithPrompt() {
  if (!canSubmitPrompt.value) return
  const url = savedPromptImageUrl(promptUrl.value)
  const details = promptDetails.value
  const edits = {}
  if (promptDraft.value !== details.prompt) edits.prompt = promptDraft.value
  if (canEditNegativePrompt.value && negativeDraft.value !== details.negativePrompt) edits.negativePrompt = negativeDraft.value
  regenerating.value = true
  promptError.value = ''
  try {
    if (!url && props.regeneratePreview) {
      closePrompt()
      onHide()
      await props.regeneratePreview(edits.prompt)
    } else {
      await imageEditTasks.start('regenerate', url, edits)
      closePrompt()
      toastFn?.('已转入后台执行，完成后在右下角确认', 'info')
      onHide()
    }
  } catch (err) {
    promptError.value = err.message || '重新生成失败'
  } finally {
    regenerating.value = false
  }
}


// ── 下载 ──
// 浏览器：fetch → blob → <a download>；Android 壳内 WebView 不处理下载，
// 检测到注入的 AndroidBridge 时改为 base64 交给原生存相册（见 android-shell MainActivity）。

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.readAsDataURL(blob)
  })
}

function deriveFilename(url, blob) {
  let name = ''
  if (!String(url).startsWith('data:')) {
    try { name = decodeURIComponent(new URL(url, location.href).pathname.split('/').pop() || '') } catch { /* 解析失败用默认名 */ }
  }
  if (!/\.[a-z0-9]{2,5}$/i.test(name)) {
    const extMap = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' }
    const ext = extMap[blob?.type] || String(url).match(/\.([a-z0-9]+)(?:\?|$)/i)?.[1]?.toLowerCase() || 'png'
    name = (name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 60) || 'image') + '.' + ext
  }
  return name
}

async function fetchImageBlob(url) {
  const res = await fetch(bumpUrl(url))
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const blob = await res.blob()
  if (!blob.size) throw new Error('图片数据为空')
  return blob
}

async function onDownload() {
  if (downloading.value) return
  const url = getCurrentUrl()
  if (!url) return
  downloading.value = true
  try {
    const blob = await fetchImageBlob(url)
    const filename = deriveFilename(url, blob)
    const bridge = window.AndroidBridge
    if (bridge && typeof bridge.saveImage === 'function') {
      const res = bridge.saveImage(filename, await blobToDataURL(blob))
      if (res === 'ok') {
        toastFn?.('已保存到相册「邻舍」', 'success')
      } else if (res === 'permission_pending') {
        // 权限待授权不算完成，也不发 saved
        toastFn?.('已请求相册权限，授权后将自动保存到「邻舍」', 'info')
      } else {
        toastFn?.('保存失败: ' + (res || '未知错误'), 'error')
      }
    } else {
      const objUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = objUrl
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(objUrl), 4000)
      toastFn?.('已开始下载', 'success')
    }
  } catch (err) {
    console.error('[ImageLightbox] download failed:', err.message)
    // 拉取失败（多为跨域图片）：退化为直链，支持则直接下载，否则新标签打开手动保存。
    // 这条路径不产生角色反馈——请求失败不发（§2.2 / §2.6）
    const a = document.createElement('a')
    a.href = url
    a.download = deriveFilename(url, null)
    a.target = '_blank'
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
  } finally {
    downloading.value = false
  }
}

/** 扫描页面上所有 img / background-image，把旧图 URL 替换为带 cache-bust 的新 URL */
function refreshAllThumbnails(oldUrl) {
  const base = oldUrl.replace(/\?.*$/, '')
  const busted = bustUrlIfOverwritten(base)
  if (busted === base) return

  // 1. <img> 元素
  document.querySelectorAll('img').forEach(img => {
    const src = img.getAttribute('src') || ''
    if (src.replace(/\?.*$/, '') === base) {
      img.setAttribute('src', busted)
    }
  })

  // 2. background-image 元素（画廊缩略图）
  document.querySelectorAll('*').forEach(el => {
    const bg = el.style.backgroundImage
    if (bg && bg.includes(base)) {
      el.style.backgroundImage = bg
        .replace(new RegExp(base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\?[^)\'"]*)?', 'g'), busted)
    }
  })
}

/** 后台任务确认覆盖后：登记 cache-bust，按需刷新当前大图，并通知父组件更新数据源 */
function _onImageOverwritten(e) {
  const { url, base, action } = e.detail || {}
  if (!url || !base) return
  recordOverwriteBust(base, Date.now())
  // 灯箱正展示这张图 → 重挂载立即换新图，并刷新页面上的缩略图
  if (_hasUrlInImgs(base)) {
    lightboxKey.value++
    refreshAllThumbnails(base)
  }
  // 灯箱此刻多半已关闭（提交任务时即自动关闭），父组件依赖本事件把旧 URL 换成新地址
  emit(action === 'upscale' ? 'upscaled' : 'regenerated', url)
}

function _hasUrlInImgs(base) {
  const v = props.imgs
  if (typeof v === 'string') return v.replace(/\?.*$/, '') === base
  if (Array.isArray(v)) {
    return v.some(item => {
      const u = typeof item === 'string' ? item : item?.src
      return !!u && u.replace(/\?.*$/, '') === base
    })
  }
  if (v && typeof v === 'object' && v.src) return v.src.replace(/\?.*$/, '') === base
  return false
}


function onHide() {
  emit('hide')
  emit('update:visible', false)
}

async function onRegenerate() {
  if (regenerating.value || props.regenerateBusy) return
  const url = getCurrentUrl()
  if (!url) return
  regenerating.value = true
  try {
    if (props.regenerateHandler) {
      await props.regenerateHandler(url)
      return
    }
    await imageEditTasks.start('regenerate', url)
    toastFn?.('已转入后台执行，完成后在右下角确认', 'info')
    emit('hide')
    emit('update:visible', false)
  } catch (err) {
    console.error('[ImageLightbox] regenerate failed:', err.message)
    toastFn?.('重新生成失败: ' + err.message, 'error')
  } finally {
    regenerating.value = false
  }
}

async function onUpscale() {
  if (upscaling.value) return
  const url = getCurrentUrl()
  if (!url) return
  upscaling.value = true
  try {
    await imageEditTasks.start('upscale', url)
    toastFn?.('已转入后台执行，完成后在右下角确认', 'info')
    emit('hide')
    emit('update:visible', false)
  } catch (err) {
    console.error('[ImageLightbox] upscale failed:', err.message)
    toastFn?.('放大细化失败: ' + err.message, 'error')
  } finally {
    upscaling.value = false
  }
}

async function onDelete() {
  if (deleting.value) return
  const url = getCurrentUrl()
  if (!url) return
  const ok = confirmFn
    ? await confirmFn({ message: '确定要删除这张图片吗？', okText: '删除', danger: true })
    : window.confirm('确定要删除这张图片吗？')
  if (!ok) return
  deleting.value = true
  try {
    await deleteImage(url)
    emit('deleted', url)
    emit('hide')
    emit('update:visible', false)
  } catch (err) {
    console.error('[ImageLightbox] delete failed:', err.message)
    toastFn?.('删除失败: ' + err.message, 'error')
  } finally {
    deleting.value = false
  }
}
</script>

<style>
/* 图片与加载状态直接切换；保留外层灯箱开合与图片缩放、旋转过渡。 */
.vel-modal > .vel-fade-enter-active,
.vel-modal > .vel-fade-leave-active {
  transition: none;
}
.vel-modal > .vel-fade-enter-from,
.vel-modal > .vel-fade-leave-to {
  opacity: 1;
}

/* ── 电脑端：遮罩右侧竖排操作栏（z-index 由内联样式动态设定，高于遮罩） ── */
.vel-action-rail {
  position: fixed;
  right: 42px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.vel-rail-btn {
  display: flex; align-items: center; gap: 9px;
  padding: 11px 18px 11px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.16);
  background: rgba(28,28,30,0.82);
  color: #d6d6d6; font-size: 13px; font-weight: 500;
  cursor: pointer; white-space: nowrap;
  user-select: none;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s;
}
.vel-rail-btn:hover:not(.is-disabled) {
  background: rgba(48,48,52,0.92);
  color: #fff;
  transform: translateX(-2px);
}
.vel-rail-btn.is-disabled { opacity: 0.6; cursor: not-allowed; }
.vel-rail-btn.accent { color: #8db6f9; border-color: rgba(96,165,250,0.32); }
.vel-rail-btn.accent:hover:not(.is-disabled) { color: #b3d0fc; }
.vel-rail-btn.danger { color: #f87a7a; border-color: rgba(239,68,68,0.3); }
.vel-rail-btn.danger:hover:not(.is-disabled) { color: #fda4a4; }
.vel-rail-btn svg { width: 17px; height: 17px; flex-shrink: 0; }

/* ── 手机端：底部居中一行圆形按钮（bottom:70px，z-index 由内联样式动态设定） ── */
.vel-action-row {
  position: fixed;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 16px;
}
.vel-action-row [data-vel-delete],
.vel-action-row [data-vel-regenerate],
.vel-action-row [data-vel-download],
.vel-action-row [data-vel-prompt],
.vel-action-row [data-vel-history],
.vel-action-row [data-vel-upscale] {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.2); background: rgba(45,45,45,0.88);
  color: #ccc; cursor: pointer; padding: 8px;
  user-select: none;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  transition: background 0.2s, color 0.2s, opacity 0.2s;
}
.vel-action-row [data-vel-upscale] { color: #60a5fa; border-color: rgba(96,165,250,0.3); }
.vel-action-row [data-vel-delete] { color: #ef4444; border-color: rgba(239,68,68,0.3); }
.vel-action-row [data-vel-download]:hover:not(.is-disabled),
.vel-action-row [data-vel-prompt]:hover,
.vel-action-row [data-vel-history]:hover,
.vel-action-row [data-vel-delete]:hover:not(.is-disabled),
.vel-action-row [data-vel-regenerate]:hover:not(.is-disabled),
.vel-action-row [data-vel-upscale]:hover:not(.is-disabled) { background: rgba(60,60,60,0.92); color: #fff; }
.vel-action-row [data-vel-upscale]:hover:not(.is-disabled) { color: #93c5fd; }
.vel-action-row [data-vel-delete]:hover:not(.is-disabled) { color: #f87171; }
.vel-action-row [data-vel-download].is-disabled,
.vel-action-row [data-vel-delete].is-disabled,
.vel-action-row [data-vel-regenerate].is-disabled,
.vel-action-row [data-vel-upscale].is-disabled { cursor: not-allowed; opacity: 0.7; }
.vel-action-row svg { width: 24px; height: 24px; }

.lightbox-prompt-editor { display: grid; gap: 12px; }
.lightbox-host { display: contents; }
.lightbox-prompt-editor label { display: grid; gap: 6px; font-size: var(--fs-sm); }
.lightbox-prompt-editor p, .lightbox-prompt-editor details {
  margin: 0; color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.6;
}
.lightbox-prompt-editor summary { cursor: pointer; }
.lightbox-prompt-editor pre { margin: 6px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; font: inherit; }
.lightbox-prompt-editor .lightbox-prompt-error { color: var(--danger); }

.lightbox-history { display: grid; gap: 12px; }
.lightbox-history-stage {
  display: flex; align-items: center; justify-content: center;
  height: min(56vh, 520px);
  border-radius: var(--radius-md);
  background: var(--bg-sunken);
  overflow: hidden;
}
.lightbox-history-stage img { max-width: 100%; max-height: 100%; object-fit: contain; }
.lightbox-history-strip { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 2px; }
.lightbox-history-thumb {
  flex: 0 0 auto; width: 64px; height: 64px;
  border-radius: var(--radius-sm);
  border: 2px solid transparent;
  overflow: hidden; cursor: pointer;
  transition: border-color var(--dur-base) var(--ease-standard);
}
.lightbox-history-thumb.is-active { border-color: var(--accent); }
.lightbox-history-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lightbox-history-fade-enter-active,
.lightbox-history-fade-leave-active { transition: opacity 0.3s var(--ease-standard); }
.lightbox-history-fade-enter-from,
.lightbox-history-fade-leave-to { opacity: 0; }

[data-vel-regenerate] {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.2); background: #2d2d2d;
  color: #ccc; cursor: pointer;
  padding: 10px;
  user-select: none;
  transition: background 0.2s, color 0.2s;
}
[data-vel-regenerate]:hover:not(.is-disabled) { background: rgba(45,45,45,0.7); color: #fff; }
[data-vel-regenerate].is-disabled { cursor: not-allowed; }

[data-vel-download] {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.2); background: #2d2d2d;
  color: #ccc; cursor: pointer;
  padding: 10px;
  user-select: none;
  transition: background 0.2s, color 0.2s;
}
[data-vel-download]:hover:not(.is-disabled) { background: rgba(45,45,45,0.7); color: #fff; }
[data-vel-download].is-disabled { cursor: not-allowed; }

.vel-dl-bounce {
  animation: vel-dl-bounce 0.9s ease-in-out infinite;
}
@keyframes vel-dl-bounce {
  0%, 100% { transform: translateY(-1.5px); }
  50% { transform: translateY(2px); }
}

.vel-reg-spinning {
  animation: vel-reg-spin 1s linear infinite;
  transform-origin: center;
}
@keyframes vel-reg-spin { to { transform: rotate(360deg); } }

[data-vel-upscale] {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid rgba(96,165,250,0.3); background: #2d2d2d;
  color: #60a5fa; cursor: pointer;
  padding: 10px;
  user-select: none;
  transition: background 0.2s, color 0.2s;
}
[data-vel-upscale]:hover:not(.is-disabled) { background: rgba(45,45,45,0.7); color: #93c5fd; }
[data-vel-upscale].is-disabled { cursor: not-allowed; }

.vel-ups-pulsing {
  animation: vel-ups-pulse 1.2s ease-in-out infinite;
  transform-origin: center;
}
@keyframes vel-ups-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.82); opacity: 0.55; }
}

[data-vel-delete] {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid rgba(239,68,68,0.3); background: #2d2d2d;
  color: #ef4444; cursor: pointer;
  padding: 10px;
  user-select: none;
  transition: background 0.2s, color 0.2s;
}
[data-vel-delete]:hover:not(.is-disabled) { background: rgba(45,45,45,0.7); color: #f87171; }
[data-vel-delete].is-disabled { cursor: not-allowed; }

.vel-del-spinning {
  animation: vel-del-spin 1s linear infinite;
  transform-origin: center;
}
@keyframes vel-del-spin { to { transform: rotate(360deg); } }

/* ── 层级接管 ──
   当前 vel 版本不消费 zIndex prop（css 默认 9998），层级完全由 CSS 决定；
   这里统一由 --vel-z-index 提供并 !important 兜底（默认 9998：高于普通页面浮层，
   低于 LinsheModal 的 10000；需要盖住弹窗的场景在外层传 --vel-z-index 覆盖，
   如 NewspaperModal 用 11000）。EventCard / ScheduleView 里的同名 !important
   页面级覆盖已删除，由本规则统一接管。 */
.vel-modal {
  z-index: var(--vel-z-index, 9998) !important;
}
</style>
