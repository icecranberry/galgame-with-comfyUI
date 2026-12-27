<template>
  <linshe-modal :visible="recruit.show" :title="title" wide :close-on-backdrop="false"
    :transition-ms="300" :close-disabled="recruit.saving || recruit.moving" :before-close="beforeClose"
    panel-class="recruit-modal" @close="closeRecruit" @after-leave="emit('close')">
    <template #title>
      <div class="modal-heading-content">
        <h3 class="modal-title">{{ title }}</h3>
        <linshe-button v-if="recruit.step === 'input' || recruit.loading" size="sm" variant="secondary"
          :loading="recruit.moving" :disabled="recruit.saving || (!recruit.loading && !recruit.desc.trim())"
          @click="moveToBackground">后台处理</linshe-button>
      </div>
    </template>

    <Transition name="recruit-step">
      <div v-if="recruit.loading && recruit.task" class="recruit-search-status recruit-live-status" role="status" aria-live="polite">
        <span class="recruit-search-dot" :class="{ 'is-found': ['network', 'akasha'].includes(recruit.liveSource) }" aria-hidden="true"></span>
        <PersonaSourceStatus :source="recruit.liveSource" :pending="recruit.lookupHint" />
      </div>
    </Transition>
    <Transition name="recruit-step" mode="out-in">
      <!-- 步骤 0：输入描述 -->
      <div v-if="recruit.step === 'input'" key="input" class="modal-content-section" style="position:relative">
        <p id="recruit-hint" class="modal-hint">只需写下名字，酒馆便会替你发出招募帖。也可以说说你想遇见怎样的伙伴。</p>
        <linshe-input
          type="textarea"
          v-model="recruit.desc"
          data-modal-autofocus
          class="recruit-textarea"
          rows="4"
          aria-label="想招募的角色名字或描述"
          aria-describedby="recruit-hint"
          placeholder="例：安比·德玛拉（绝区零）/ 流萤，星穹铁道/ 御坂美琴《某科学的超电磁炮》/ 傲娇的猫娘女仆 / 金发双马尾大小姐，品学兼优，爱好摇滚，穿着涩谷辣妹风"
          :disabled="recruit.loading"
          @keydown.enter.exact.prevent="doGenerate()"
        />
        <div class="modal-actions recruit-actions">
          <div class="recruit-import">
            已有 SillyTavern 角色卡？
            <linshe-button
              variant="link" size="sm" touch-target :disabled="recruit.loading"
              title="导入 SillyTavern 角色卡（PNG / JSON）" aria-label="直接导入角色卡"
              @click="cardPicker?.querySelector('input')?.click()"
            >直接导入</linshe-button>
            <div ref="cardPicker" hidden>
              <linshe-input type="file" accept=".png,.json,image/png,application/json" :disabled="recruit.loading" @change="onCardSelected" />
            </div>
          </div>
          <div class="modal-actions-right">
            <linshe-button
              variant="primary"
              :disabled="!recruit.desc.trim() || recruit.loading"
              @click="doGenerate()"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.1 6.4L20.5 12l-6.4 2.6L12 21l-2.1-6.4L3.5 12l6.4-2.6z" /></svg>
              {{ recruit.loading ? '正在酒馆招募...' : '招募角色' }}
            </linshe-button>
          </div>
        </div>
        <div v-if="recruit.error" class="gen-error">{{ recruit.error }}</div>
        <RecruitScanOverlay v-if="recruit.loading" :text="loadingTip" />
      </div>

      <!-- 步骤 1：预览确认 -->
      <div v-else-if="recruit.step === 'preview'" key="preview" class="modal-content-section" style="position:relative">
        <div class="preview-card">
          <div class="preview-name-row">
            <linshe-input
              v-model="recruit.result.display_name" :disabled="recruit.loading || recruit.saving"
              class="preview-name-input"
              placeholder="角色名"
            />
            <linshe-input
              v-model="recruit.result.name" :disabled="recruit.loading || recruit.saving"
              class="preview-name-input"
              placeholder="英文名（英文/拼音，唯一）"
            />
          </div>
          <div class="recruit-search-status" role="status" aria-live="polite">
            <span class="recruit-search-dot" :class="{ 'is-found': recruit.searchContext.trim() }" aria-hidden="true"></span>
            <AkashaSourceCredit v-if="recruit.result.source === 'akasha'" />
            <template v-else>{{ recruit.searchContext.trim() ? '已从网络抓取到角色资料' : (recruit.result.source === 'card' ? '已使用导入的角色卡资料' : '未取得网络资料，已按设定与模型知识生成') }}</template>
          </div>
          <Transition name="recruit-step">
            <div v-if="recruit.referenceInfo?.page_url && !recruit.referenceImage" class="recruit-image-status" role="status" aria-live="polite">
              <span>{{ recruit.imageLoading ? '正在重新获取百科立绘…' : recruit.referenceInfo.message }}</span>
              <linshe-button
                variant="link" size="sm" :loading="recruit.imageLoading"
                :disabled="recruit.loading || recruit.saving || showRecruitRefine || recruit.imageRetrySeconds > 0"
                @click="retryRecruitImage"
              >
                {{ recruit.imageRetrySeconds > 0 ? `${recruit.imageRetrySeconds} 秒后重试` : '重试立绘' }}
              </linshe-button>
            </div>
          </Transition>
          <linshe-input type="textarea" v-model="recruit.result.base_prompt" :disabled="recruit.loading || recruit.saving" class="prompt-textarea" rows="12" />
        </div>
        <div class="modal-actions modal-actions-between">
          <div class="modal-actions-left">
            <linshe-button
              variant="secondary"
              :disabled="recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine"
              @click="doGenerate()"
            >
              {{ recruit.loading && recruit.task === 'search' ? '正在重新搜索...' : '重新搜索' }}
            </linshe-button>
            <linshe-button
              variant="secondary"
              title="不重新联网，使用上次搜索资料重新归纳角色卡"
              :disabled="!recruit.searchContext || recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine"
              @click="regenerateFromSearchResult"
            >
              {{ recruit.loading && recruit.task === 'regenerate' ? '正在重新归纳...' : '再次生成' }}
            </linshe-button>
            <linshe-button
              variant="secondary"
              title="提供参考图，邻舍分析后重写角色卡里的「## 你的外观」"
              :disabled="recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine"
              @click="openRecruitRefine(recruit.result.warning ? recruit.referenceImage : '')"
            >
              {{ showRecruitRefine && recruitRefineAuto ? '正在修正外观' : '修正外观' }}
            </linshe-button>
          </div>
          <div class="modal-actions-right">
            <linshe-button variant="secondary" :disabled="recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine" @click="recruit.step = 'input'; recruit.error = ''">返回修改</linshe-button>
            <linshe-button variant="primary" :disabled="!recruit.result.name.trim() || !recruit.result.base_prompt.trim() || recruit.saving || recruit.loading || recruit.imageLoading || showRecruitRefine" @click="confirmRecruit">
              {{ recruit.saving ? '招募中...' : '确认招募' }}
            </linshe-button>
          </div>
        </div>
        <div v-if="recruit.error" class="gen-error">{{ recruit.error }}</div>
        <!-- 扫描动画覆盖层 -->
        <RecruitScanOverlay v-if="recruit.loading" :text="loadingTip" />
        <div v-if="recruit.result" class="recruit-appearance-hint">
          检查外观描述，可以写的少但是更需要准确，可通过「修正外观」按钮用参考图修复，
          <a :href="`https://animadex.net/?mode=characters&q=${encodeURIComponent(recruit.result.name).replaceAll('_', '+')}`" target="_blank">animadex</a>直接补充tag
        </div>
      </div>
    </Transition>
  </linshe-modal>

  <!-- 这里只修改待确认的角色卡，不写入角色表。 -->
  <AppearanceRefineModal
    v-model="showRecruitRefine"
    recruitment
    :display-name="recruit.result?.display_name || ''"
    :base-prompt="recruit.result?.base_prompt || ''"
    :initial-image="recruitRefineImage"
    :auto-apply="recruitRefineAuto"
    apply-text="应用到角色卡"
    :apply-hint="recruitRefineAuto ? '完成后自动返回角色卡' : '应用后会回填到上方的待确认角色卡'"
    @applied="onRecruitAppearanceRefined"
  />
</template>

<script setup>
import { inject, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import * as api from '../api/index.js'
import { useImageEditTasksStore } from '../stores/imageEditTasks.js'
import { useChatStore } from '../stores/chat.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'
import RecruitScanOverlay from './RecruitScanOverlay.vue'
import PersonaSourceStatus from './PersonaSourceStatus.vue'
import AkashaSourceCredit from './AkashaSourceCredit.vue'
import AppearanceRefineModal from './AppearanceRefineModal.vue'

const title = '招募新角色'
const props = defineProps({ entry: { type: Object, default: null } })
const emit = defineEmits(['close'])
const chat = useChatStore()
const tasks = useImageEditTasksStore()
const toast = inject('toast', () => {})
const confirm = inject('confirm', async () => false)
const recruit = reactive({
  show: false, step: 'input', desc: '', loading: false, saving: false, moving: false,
  error: '', result: null, task: null, liveSource: '', lookupHint: '', searchContext: '',
  referenceImage: '', referenceInfo: null, imageLoading: false, imageRetrySeconds: 0,
})
const cardPicker = ref(null)
const showRecruitRefine = ref(false)
const recruitRefineImage = ref('')
const recruitRefineAuto = ref(false)
let current = null
let origin = null
let originalFields = ''
let originalImage = ''
let appearanceUpdated = false
let imageRetryController = null
let imageRetryTimer = null

// 从原招募窗口和后台任务共用一份预览。仅在用户确认后写入角色表。
function showDraft({ description, draft, revision, error }) {
  if (origin && revision != null) origin.revision = revision
  recruit.desc = description || draft?.display_name || ''
  recruit.error = error || draft?.warning || ''
  if (!draft) return
  recruit.result = { ...draft }
  recruit.step = 'preview'
  recruit.searchContext = draft.search_context || ''
  setRecruitReference(draft)
  originalImage = recruit.referenceImage
  originalFields = JSON.stringify(editedFields())
  appearanceUpdated = false
}

function editedFields() {
  const { name, display_name, base_prompt } = recruit.result
  return { name, display_name, base_prompt }
}

async function saveEdits() {
  if (!origin || !recruit.result) return true
  const fields = editedFields()
  if (!appearanceUpdated && JSON.stringify(fields) === originalFields && originalImage === recruit.referenceImage) return true
  recruit.saving = true
  try {
    const saved = await api.recruitmentAction(origin, 'save', {
      ...fields, appearanceUpdated, referenceImage: originalImage !== recruit.referenceImage ? recruit.referenceImage : undefined,
    })
    origin.revision = saved.revision
    originalFields = JSON.stringify(fields)
    originalImage = recruit.referenceImage
    appearanceUpdated = false
    return true
  } catch (error) {
    recruit.error = error.message
    toast(error.message, 'error')
    return false
  } finally { recruit.saving = false }
}

async function beforeClose() {
  if (await saveEdits()) return true
  return confirm({
    title: '未能保存修改', message: '关闭将丢弃这次尚未保存的修改。', okText: '放弃修改', danger: true,
  })
}

function closeRecruit() {
  recruit.show = false
  if (!current?.moving) current?.controller.abort()
  stopImageRetry()
  stopLoadingTips()
  showRecruitRefine.value = false
}

onMounted(() => {
  if (props.entry) {
    const { task } = props.entry
    origin = { id: task.id, token: task.token, revision: props.entry.revision }
    showDraft(props.entry)
  }
  recruit.show = true
})
onBeforeUnmount(closeRecruit)

function stopImageRetry() {
  imageRetryController?.abort()
  imageRetryController = null
  if (imageRetryTimer) clearInterval(imageRetryTimer)
  imageRetryTimer = null
  recruit.imageRetrySeconds = 0
  recruit.imageLoading = false
}

function setRecruitReference(result) {
  recruit.referenceImage = result.reference_image || ''
  recruit.referenceInfo = result.reference_image_info || null
  if (imageRetryTimer) clearInterval(imageRetryTimer)
  imageRetryTimer = null
  const retryAt = Number(recruit.referenceInfo?.retry_at) || Date.now() + (Number(recruit.referenceInfo?.retry_after) || 0) * 1000
  recruit.imageRetrySeconds = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000))
  if (recruit.imageRetrySeconds) {
    imageRetryTimer = setInterval(() => {
      recruit.imageRetrySeconds = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000))
      if (!recruit.imageRetrySeconds) { clearInterval(imageRetryTimer); imageRetryTimer = null }
    }, 1000)
  }
}

async function retryRecruitImage() {
  if (!recruit.show || !recruit.result || !recruit.referenceInfo?.page_url || recruit.imageRetrySeconds
    || recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine.value) return
  const controller = new AbortController()
  imageRetryController = controller
  recruit.imageLoading = true
  try {
    const { page_url, name, ip } = recruit.referenceInfo
    const result = await api.retryCharacterReferenceImage(page_url, { name, ip, signal: controller.signal })
    if (controller !== imageRetryController || !recruit.show) return
    setRecruitReference(result)
    if (recruit.referenceImage) openRecruitRefine(recruit.referenceImage)
  } catch (error) {
    if (controller !== imageRetryController || error.name === 'AbortError') return
    recruit.referenceInfo = { ...recruit.referenceInfo, status: 'service_error', message: error.message || '立绘获取失败，请重试' }
  } finally {
    if (controller === imageRetryController) { recruit.imageLoading = false; imageRetryController = null }
  }
}

// 招募加载提示语轮播
const LOADING_TIPS = [
  '正在酒馆发布公告…',
  '正在审核冒险者资格…',
  '正在翻阅冒险者公会档案…',
  '正在筛查简历…',
  '正在办理冒险者资格证…',
  '正在调取异世界档案…',
  '正在向公会会长请示…',
  '正在检查悬赏令真伪…',
  '正在鉴定勇者血统…',
  '正在占卜命运之线…',
  '正在校验冒险者等级徽章…',
  '正在清点药水库存…',
  '正在整理任务委托板…',
  '正在给壁炉添柴…',
]
const loadingTip = ref(LOADING_TIPS[0])
let _tipTimer = null

function startLoadingTips() {
  loadingTip.value = LOADING_TIPS[0]
  let idx = 0
  _tipTimer = setInterval(() => {
    idx = (idx + 1) % LOADING_TIPS.length
    loadingTip.value = LOADING_TIPS[idx]
  }, 2200)
}

function stopLoadingTips() {
  if (_tipTimer) { clearInterval(_tipTimer); _tipTimer = null }
}

function openRecruitRefine(image = '') {
  if (!recruit.show || !recruit.result) return
  recruitRefineImage.value = image
  recruitRefineAuto.value = !!image
  showRecruitRefine.value = true
}

function onRecruitAppearanceRefined({ basePrompt }) {
  if (!recruit.show || !recruit.result) return
  recruit.result.base_prompt = basePrompt
  appearanceUpdated = true
  delete recruit.result.warning
  recruit.error = ''
  toast('外观已应用到待确认的角色卡', 'success')
}

function backgrounded(job) {
  job.detached = true
  // 必须等服务端确认接手之后才能断开原来的前台订阅。
  job.controller.abort()
  void tasks.refresh()
  toast('招募已转入后台，完成后可从任务列表继续', 'info')
  if (current === job) closeRecruit()
}

function handOff(job) {
  if (!job.ticket || job.transfer || job.detached) return
  job.transfer = api.moveRecruitmentToBackground(job.ticket)
    .then(() => backgrounded(job))
    .catch(error => {
      job.moving = recruit.moving = false
      job.transfer = null
      if (!recruit.show) job.controller.abort()
      toast(error.message || '转入后台失败，正在继续当前招募', 'error')
    })
}

function moveToBackground() {
  if (!recruit.show || recruit.moving || recruit.saving) return
  if (!current) return doGenerate(true)
  current.moving = recruit.moving = true
  handOff(current)
}

function updateStage(job, data) {
  if (data.stage === 'accepted') {
    job.ticket = data.ticket
    if (job.moving) handOff(job)
    return
  }
  if (!recruit.show || current !== job) return
  if (data.label) recruit.lookupHint = data.label + '…'
  if (data.source) recruit.liveSource = data.source
}

function readCard(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve({ data: reader.result, mimetype: file.type, filename: file.name })
    reader.onerror = () => reject(new Error('读取文件失败'))
    reader.readAsDataURL(file)
  })
}

async function runRecruitment({ action = 'search', direct = false, file } = {}) {
  const description = recruit.desc.trim()
  if (!recruit.show || (!description && !file) || current || recruit.saving || recruit.imageLoading || showRecruitRefine.value) return
  const job = { controller: new AbortController(), moving: direct }
  current = job
  recruit.loading = true
  recruit.moving = direct
  recruit.task = action
  recruit.error = ''
  const reuse = action === 'regenerate'
  recruit.liveSource = reuse ? recruit.result?.source || 'network' : ''
  recruit.lookupHint = file ? '正在读取角色卡…' : reuse ? '正在读取本次资料…' : '正在查询角色资料…'
  startLoadingTips()
  try {
    if (origin && !await saveEdits()) return
    const input = { description, previous: origin || undefined }
    if (file) input.card = await readCard(file)
    if (reuse) Object.assign(input, {
      searchContext: recruit.searchContext, referenceImage: recruit.referenceImage, referenceInfo: recruit.referenceInfo,
    })
    if (job.controller.signal.aborted) return
    const background = job.moving
    const result = await api.startRecruitment(input, {
      background, signal: job.controller.signal, onStage: data => updateStage(job, data),
    })
    if (background) { backgrounded(job); return }
    // 点击交接时生成可能刚好结束。等待交接回执，避免同时弹出预览和后台结果。
    if (job.transfer) await job.transfer
    if (job.detached || !recruit.show || current !== job) return
    showDraft(result)
    if (reuse) toast('已根据原搜索资料重新整理角色卡', 'success')
    else if (file) toast('角色卡已整理完成，请检查后确认招募', 'success')
  } catch (error) {
    if (job.transfer) await job.transfer
    if (job.detached || error.name === 'AbortError') return
    if (recruit.show) recruit.error = error.message || '生成失败，请重试'
    else if (job.moving) toast(error.message || '后台招募提交失败', 'error')
  } finally {
    if (current === job) {
      current = null
      recruit.loading = recruit.moving = false
      recruit.task = null
      stopLoadingTips()
    }
  }
}

function doGenerate(direct = false) {
  return runRecruitment({ direct })
}

function regenerateFromSearchResult() {
  if (recruit.searchContext) return runRecruitment({ action: 'regenerate' })
}

function onCardSelected(e) {
  const file = e.target.files?.[0]
  if (!file) return
  e.target.value = ''
  if (file.size > 7 * 1024 * 1024) {
    recruit.error = '角色卡文件过大（>7MB），请使用更小的文件'
    return
  }
  return runRecruitment({ file, action: 'import' })
}

async function confirmRecruit() {
  if (!recruit.show || !recruit.result || recruit.saving || recruit.loading || recruit.imageLoading || showRecruitRefine.value) return
  recruit.saving = true
  recruit.error = ''
  try {
    await api.createCharacter({ ...editedFields(), emotion_baseline: recruit.result.emotion_baseline, recruitment: origin || undefined })
    if (origin) void tasks.refresh()
    closeRecruit()
    void chat.loadCharacters()
  } catch (error) {
    recruit.error = '入库失败：' + (error.message || '网络错误')
  } finally { recruit.saving = false }
}
</script>

<style scoped>
.recruit-step-enter-active, .recruit-step-leave-active { transition: opacity 0.3s var(--ease-out); }
.recruit-step-enter-from, .recruit-step-leave-to { opacity: 0; }
.recruit-image-status { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin: 0 0 10px; color: var(--text-secondary); font-size: var(--fs-xs); line-height: 1.6; }
.recruit-image-status > span { flex: 1 1 200px; }

.modal-hint { font-size: var(--fs-base); color: var(--text-secondary); margin: 0 0 14px; line-height: 1.5; }

.modal-actions {
  display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px;
}
.modal-actions-between {
  justify-content: space-between;
}
.modal-actions-left {
  display: flex;
  gap: 10px;
}
.modal-actions-right {
  display: flex;
  gap: 10px;
}

.recruit-textarea { width: 100%; min-height: 80px; }
.recruit-actions {
  align-items: center;
  flex-wrap: wrap;
}
.recruit-import {
  display: flex;
  align-items: center;
  margin-right: auto;
  color: var(--text-secondary);
  font-size: var(--fs-sm);
}

.gen-error { margin-top: 10px; padding: 8px 12px; border-radius: 8px; background: rgba(255,77,79,0.06); color: var(--danger); font-size: 13px; white-space: pre-wrap; line-height: 1.5; }

/* ── 预览姓名可编辑 ── */
.preview-name-row {
  display: flex; gap: 10px;
}
.preview-name-input {
  font-size: 20px; font-weight: 700;
  flex: 1; min-width: 0;
}

/* ── 预览卡片 ── */
.preview-card {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 14px; padding: 18px;
}

.recruit-search-status {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 0;
  font-size: var(--fs-sm);
  line-height: 1.5;
  color: var(--text-primary);
}
.recruit-search-dot {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  border-radius: var(--radius-full);
  background: var(--text-secondary);
  transition: background-color var(--dur-interaction) var(--ease-standard);
}
.recruit-search-dot.is-found { background: var(--success); }
.recruit-live-status {
  position: relative;
  z-index: 11; /* 状态行位于扫描遮罩之上，智慧宫链接也可点击。 */
  margin: 0 0 10px;
  overflow-wrap: anywhere;
}
.recruit-appearance-hint {
  margin-top: 10px;
  font-size: 11px;
  color: var(--text-muted, #999);
  line-height: 1.5;
  text-align: center;
}
.recruit-appearance-hint a {
  color: var(--text-muted, #999);
  text-decoration: underline;
}


.prompt-textarea { min-height: 500px; }
.modal-actions, .modal-actions-left, .modal-actions-right { flex-wrap: wrap; }
@media (max-width: 767px) {
  .modal-actions, .modal-actions-left, .modal-actions-right { gap: 8px; }
  .modal-actions-between { flex-direction: column; gap: 10px; }
  .modal-actions-right { justify-content: flex-end; }
  .preview-card { padding: 14px; }
  .preview-name-row { flex-direction: column; gap: 6px; }
  .preview-name-input { font-size: 18px; }
  .prompt-textarea { min-height: 350px; font-size: 16px; }
  .recruit-textarea { font-size: 16px; }
}
</style>
