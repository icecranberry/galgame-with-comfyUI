<template>
  <linshe-modal
    :model-value="modelValue"
    title="3D 摄影棚"
    variant="film"
    full
    full-height
    :transition-ms="300"
    body-class="modal-workspace-body"
    @update:model-value="emit('update:modelValue', $event)"
    @after-leave="afterLeave"
  >
    <template #close="{ close }">
      <studio-button variant="icon" aria-label="关闭 3D 姿势" @click="close()">×</studio-button>
    </template>

    <div class="pose-layout">
      <figure class="pose-preview">
        <div class="pose-viewport" :style="renderedSize && { '--pose-aspect': renderedSize.width / renderedSize.height }">
          <canvas
            :key="canvasKey"
            ref="canvas"
            class="pose-canvas"
            :class="{ 'is-ready': previewReady }"
            aria-label="单人 3D 姿势预览"
            @webglcontextlost="onContextLost"
            @webglcontextrestored="onContextRestored"
          />
          <div v-if="rendererError" class="pose-preview-error">
            <p class="pose-note" role="alert">{{ rendererError }}</p>
            <studio-button :disabled="!modelValue" @click="retryRenderer">重试预览</studio-button>
          </div>
        </div>
        <figcaption class="pose-caption pose-note">
          <span>拖动圆点调整头和手脚，菱形调整关节。拖空白处转动机位，滚轮或双指缩放。</span>
          <span v-if="renderedSize" class="pose-dimensions">{{ renderedSize.width }} × {{ renderedSize.height }}</span>
        </figcaption>
      </figure>

      <div class="pose-tools">
        <section v-if="!capabilityAvailable" class="pose-section">
          <h4>ComfyUI 姿势控制不可用</h4>
          <p class="pose-note" role="status">{{ capabilityReason }}</p>
          <div class="pose-options">
            <a v-if="modelHref" class="pose-download" :href="modelHref" target="_blank" rel="noopener noreferrer">下载模型</a>
            <studio-button :disabled="!modelValue" :loading="checking" @click="emit('refresh-capability')">重新检测模型</studio-button>
          </div>
          <p v-if="capability?.modelDirectory" class="pose-note">
            将模型放入 <code>{{ capability.modelDirectory }}</code>，再点「重新检测模型」。
          </p>
        </section>

        <p v-if="restoreNotice" class="pose-note pose-error" role="status">{{ restoreNotice }}</p>

        <section class="pose-section">
          <h4>姿势预设</h4>
          <div class="pose-options" role="group" aria-label="姿势预设">
            <studio-button
              v-for="(label, id) in poseLabels"
              :key="id"
              variant="chip"
              :active="snapshot?.poseId === id"
              :aria-pressed="snapshot?.poseId === id"
              :disabled="!canEdit"
              @click="studio?.setPose(id)"
            >
              {{ label }}
            </studio-button>
          </div>
        </section>

        <section class="pose-section">
          <div class="joint-heading">
            <h4>关节微调</h4>
            <studio-button
              v-if="isHinge" variant="chip" size="xs" :active="pinned" :aria-pressed="pinned"
              :disabled="!canEdit" @click="togglePin"
            >
              固定手脚
            </studio-button>
          </div>
          <div class="joint-choices" role="group" aria-label="选择关节">
            <studio-button
              v-for="(name, key) in jointNames" :key="key" variant="chip" size="compact"
              :active="activeJoint === key" :aria-pressed="activeJoint === key" :disabled="!canEdit"
              @click="studio?.selectJoint(key)"
            >
              {{ name }}
            </studio-button>
          </div>
          <div class="joint-controls" :aria-label="jointNames[activeJoint]" role="group">
            <label v-for="(field, index) in adjustments" :key="field.label" class="joint-field">
              <span>{{ field.label }}</span>
              <linshe-slider
                variant="film" :aria-label="jointNames[activeJoint] + field.label"
                :model-value="field.value" :min="field.min" :max="field.max" :step="1"
                :disabled="!canEdit || field.disabled" @update:model-value="studio?.adjustJoint(index, $event)"
              />
              <span class="joint-value">{{ field.value }}{{ field.unit }}</span>
            </label>
          </div>
          <p class="pose-note">{{ jointHint }}</p>
        </section>

        <section class="pose-section">
          <h4>机位</h4>
          <div class="pose-options" role="group" aria-label="机位">
            <studio-button
              v-for="(label, id) in viewLabels"
              :key="id"
              variant="chip"
              :active="snapshot?.viewId === id"
              :aria-pressed="snapshot?.viewId === id"
              :disabled="!canEdit"
              @click="studio?.setView(id)"
            >
              {{ label }}
            </studio-button>
          </div>
        </section>

        <section v-if="hasFrameChoice" class="pose-section">
          <h4>复用画幅</h4>
          <div class="pose-options" role="group" aria-label="复用画幅">
            <studio-button variant="chip" :active="useOriginalFrame" :aria-pressed="useOriginalFrame" :disabled="!canEdit" @click="useOriginalFrame = true">原片画幅</studio-button>
            <studio-button variant="chip" :active="!useOriginalFrame" :aria-pressed="!useOriginalFrame" :disabled="!canEdit" @click="useOriginalFrame = false">当前画幅</studio-button>
          </div>
        </section>

        <section class="pose-section">
          <h4 class="pose-saved-heading">
            保存的机位 <span>{{ savedViews.length }} / {{ MAX_SAVED_VIEWS }}</span>
          </h4>
          <form class="pose-save-form" @submit.prevent="saveView">
            <studio-input
              v-model="savedName"
              aria-label="机位名称"
              placeholder="机位名称"
              :maxlength="40"
              :disabled="!canEdit || savedViews.length >= MAX_SAVED_VIEWS"
            />
            <studio-button :disabled="!canSave" @click="saveView">保存机位</studio-button>
          </form>
          <p v-if="savedViews.length >= MAX_SAVED_VIEWS" class="pose-note">删除一个已保存机位后即可继续保存。</p>
          <p v-if="savedError" class="pose-note pose-error" role="alert">{{ savedError }}</p>
          <ul v-if="savedViews.length" class="pose-saved-list">
            <li v-for="entry in savedViews" :key="entry.id" class="pose-saved-row">
              <studio-button
                class="pose-saved-name"
                :title="entry.name"
                :aria-label="`恢复机位 ${entry.name}`"
                :disabled="!canEdit"
                @click="restoreView(entry)"
              >
                {{ entry.name }}
              </studio-button>
              <studio-button
                variant="link"
                :aria-label="`删除机位 ${entry.name}`"
                :disabled="!modelValue"
                @click="deleteView(entry.id)"
              >
                删除
              </studio-button>
            </li>
          </ul>
        </section>
        <div v-if="capabilityAvailable" class="pose-options">
          <studio-button variant="link" size="compact" :disabled="!modelValue" :loading="checking" @click="emit('refresh-capability')">重新检测模型</studio-button>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="pose-actions">
        <p v-if="sizeError || exportError" class="pose-note pose-error" role="alert">{{ sizeError || exportError }}</p>
        <studio-button :disabled="!modelValue" @click="emit('update:modelValue', false)">取消</studio-button>
        <studio-button variant="primary" :disabled="!canApply" @click="apply">用于本次拍摄</studio-button>
      </div>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { capturePose3D } from '../photo-studio/pose3d/export.js'
import { createPoseStudio } from '../photo-studio/pose3d/scene.js'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheSlider from '../ui/LinsheSlider.vue'
import StudioButton from './StudioButton.vue'
import StudioInput from './StudioInput.vue'

const props = defineProps({
  modelValue: Boolean,
  width: { type: Number, default: 720 },
  height: { type: Number, default: 1280 },
  fromHistory: Boolean,
  initialValue: { type: Object, default: null },
  capability: { type: Object, default: null },
  checking: Boolean,
})
const emit = defineEmits(['update:modelValue', 'apply', 'refresh-capability'])

const poseLabels = { relaxed: '放松站立', wave: '挥手', seated: '坐姿', 'arms-up': '举起双手', step: '迈步' }
const jointNames = { leftKnee: '左膝', rightKnee: '右膝', leftElbow: '左肘', rightElbow: '右肘', pelvis: '骨盆', torso: '上身' }
const viewLabels = { front: '正面', 'three-quarter': '四分之三侧面', side: '侧面', back: '背面', high: '俯拍', low: '仰拍' }
const MAX_SAVED_VIEWS = 8
const STORAGE_KEY = 'photo-studio-pose3d-saved-views'

const canvas = ref(null)
const canvasKey = ref(0)
const snapshot = shallowRef(null)
const activeJoint = ref('leftKnee')
const pinned = ref(false)
const adjustments = shallowRef([])
const isHinge = computed(() => /Knee$|Elbow$/.test(activeJoint.value))
const jointHint = computed(() => {
  if (activeJoint.value === 'pelvis') return '向下拖骨盆可屈膝下蹲，脚踝尽量留在原位。'
  if (activeJoint.value === 'torso') return '横拖胸口转身，竖拖调整前倾，滑杆可微调侧倾。'
  if (pinned.value) return '拖膝肘只改变朝向。腿伸直时，先把骨盆往下拖。'
  return '拖膝肘时手脚会跟随。左右重叠时，可在上方选中一侧。'
})
const useOriginalFrame = ref(true)
const hasFrameChoice = computed(() => props.fromHistory &&
  Number.isInteger(props.initialValue?.width) && Number.isInteger(props.initialValue?.height) &&
  (props.initialValue.width !== props.width || props.initialValue.height !== props.height))
const frameSize = computed(() => hasFrameChoice.value && useOriginalFrame.value ? props.initialValue : props)
const renderedSize = shallowRef(null)
const rendererError = ref('')
const restoreNotice = ref('')
const sizeError = ref('')
const exportError = ref('')
const savedViews = shallowRef([])
const savedName = ref('')
const savedError = ref('')
let studio = null
let retryState = null

const previewReady = computed(() => !!snapshot.value && !rendererError.value)
const canEdit = computed(() => props.modelValue && previewReady.value)
const canSave = computed(() => canEdit.value && !!savedName.value.trim() && savedViews.value.length < MAX_SAVED_VIEWS)
const capabilityAvailable = computed(() => props.capability?.available === true)
const canApply = computed(() => canEdit.value && capabilityAvailable.value && !props.checking &&
  renderedSize.value?.width === frameSize.value.width && renderedSize.value?.height === frameSize.value.height)

const capabilityReason = computed(() => {
  const { reason, error } = props.capability ?? {}
  const messages = [reason, error?.message ?? error].filter(message => typeof message === 'string' && message.trim())
  return [...new Set(messages)].join('。') || '尚未检测到本地 ComfyUI 姿势控制能力。'
})
const modelHref = computed(() => {
  if (!props.capability?.modelUrl) return ''
  try {
    const url = new URL(props.capability.modelUrl, globalThis.document?.baseURI)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
})

function disposeStudio() {
  studio?.dispose()
  studio = null
}

function afterLeave() {
  if (!props.modelValue) disposeStudio()
}

function togglePin() {
  if (!canEdit.value || !studio) return
  pinned.value = !pinned.value
  studio.setPinned(pinned.value)
  adjustments.value = studio.getAdjustments()
}

function mountStudio(element) {
  disposeStudio()
  const { width, height } = frameSize.value
  snapshot.value = null
  renderedSize.value = null
  rendererError.value = ''
  sizeError.value = ''
  exportError.value = ''

  try {
    studio = createPoseStudio(element, {
      width,
      height,
      onSelect(key) {
        activeJoint.value = key
        adjustments.value = studio.getAdjustments()
      },
      onChange(state) {
        if (!props.modelValue || canvas.value !== element || !studio) return
        snapshot.value = state
        adjustments.value = studio.getAdjustments()
      },
    })
    const initialValue = retryState ?? props.initialValue
    if (initialValue !== null) {
      const state = Object.hasOwn(initialValue, 'state') ? initialValue.state : initialValue
      if (!studio.setState(state)) {
        restoreNotice.value = '上次的 3D 姿势无法恢复，已使用默认姿势和机位。'
      }
    }
    retryState = null
    studio.setPinned(pinned.value)
    studio.selectJoint(activeJoint.value)
    renderedSize.value = { width, height }
    snapshot.value = studio.getState()
  } catch (error) {
    disposeStudio()
    rendererError.value = error instanceof RangeError
      ? '当前画幅超出 3D 预览的可用范围。'
      : '无法启动 WebGL 2 预览，请重试。'
  }
}

function retryRenderer() {
  if (!props.modelValue) return
  if (studio) retryState = studio.getState()
  canvasKey.value++
}

function onContextLost(event) {
  if (!studio || event.currentTarget !== canvas.value) return
  rendererError.value = 'WebGL 连接已中断，请重试预览。'
}

function onContextRestored(event) {
  if (!studio || event.currentTarget !== canvas.value) return
  rendererError.value = ''
  exportError.value = ''
}

watch(() => props.modelValue, open => {
  if (!open) return
  activeJoint.value = 'leftKnee'
  pinned.value = false
  useOriginalFrame.value = true
  retryState = null
  restoreNotice.value = ''
  savedName.value = ''
  loadSavedViews()
}, { immediate: true })

watch([() => props.modelValue, canvas], ([open, element]) => {
  if (open && element) mountStudio(element)
}, { flush: 'post' })

watch([() => frameSize.value.width, () => frameSize.value.height], ([width, height]) => {
  if (!props.modelValue || !canvas.value) return
  if (!studio) {
    if (rendererError.value) retryRenderer()
    return
  }
  exportError.value = ''
  if (!studio.setSize(width, height)) {
    sizeError.value = '当前画幅超出 3D 预览的可用范围。'
    return
  }
  renderedSize.value = { width, height }
  sizeError.value = ''
})

onBeforeUnmount(disposeStudio)

function loadSavedViews() {
  savedError.value = ''
  try {
    const entries = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(entries)) throw new Error('Invalid saved views')
    savedViews.value = entries.filter(entry =>
      Number.isSafeInteger(entry?.id) && typeof entry.name === 'string' && entry.name.trim() && entry.state
    ).slice(0, MAX_SAVED_VIEWS)
  } catch {
    savedViews.value = []
    savedError.value = '无法读取保存的机位。'
  }
}

function writeSavedViews(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    savedViews.value = entries
    savedError.value = ''
    return true
  } catch {
    savedError.value = '无法更新本地机位，请重试。'
    return false
  }
}

function saveView() {
  if (!canSave.value || !studio) return
  const id = Math.max(0, ...savedViews.value.map(entry => entry.id)) + 1
  const entry = { id, name: savedName.value.trim(), state: studio.getState() }
  if (writeSavedViews([entry, ...savedViews.value])) savedName.value = ''
}

function restoreView(entry) {
  if (!canEdit.value || !studio) return
  if (!studio.setState(entry.state)) {
    savedError.value = '此机位的数据无法恢复。'
    return
  }
  snapshot.value = studio.getState()
  savedError.value = ''
  restoreNotice.value = ''
  exportError.value = ''
}

function deleteView(id) {
  if (props.modelValue) writeSavedViews(savedViews.value.filter(entry => entry.id !== id))
}

function apply() {
  if (!canApply.value || !studio) return
  const { width, height } = frameSize.value
  let result
  try {
    result = capturePose3D(studio, width, height)
  } catch {
    exportError.value = '无法导出 3D 姿势控制图，请重试。'
    return
  }
  emit('apply', { ...result, name: `3D · ${studio.isCustomPose() ? '自定义姿势' : poseLabels[result.state.poseId]}` })
  emit('update:modelValue', false)
}
</script>

<style scoped>
.pose-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(310px, 390px);
  flex: 1;
  min-height: 0;
  color: var(--studio-ink);
}

.pose-preview {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 10px;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 16px;
}

.pose-viewport {
  container-type: size;
  display: grid;
  place-items: center;
  min-width: 0;
  min-height: 0;
  background: var(--studio-film);
}

.pose-canvas,
.pose-preview-error { grid-area: 1 / 1; }
.pose-canvas {
  display: block;
  width: min(100cqw, calc(100cqh * var(--pose-aspect, 1)));
  height: auto;
  visibility: hidden;
}
.pose-canvas.is-ready { visibility: visible; }
.pose-preview-error {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 16px;
  text-align: center;
}
.pose-preview-error .pose-note { color: var(--studio-film-text); }

.pose-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2px 12px;
}
.pose-dimensions { white-space: nowrap; font-variant-numeric: tabular-nums; }
.pose-tools {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  min-height: 0;
  padding: 16px;
  overflow-y: auto;
  border-inline-start: 1px solid var(--studio-line);
  background: var(--studio-bg);
}
.pose-section { display: grid; gap: 8px; }
.pose-section + .pose-section {
  padding-top: 12px;
  border-top: 1px dashed var(--studio-line);
}
.pose-section h4 { margin: 0; font-size: 15px; line-height: 1.4; font-weight: 850; }
.pose-note { margin: 0; color: var(--studio-muted); font-size: 13px; line-height: 1.55; overflow-wrap: anywhere; }
.pose-error { color: var(--studio-accent); }
.pose-options { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.joint-heading { display: flex; align-items: center; justify-content: space-between; min-height: 28px; }
.joint-choices { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; }
.joint-field { display: grid; grid-template-columns: auto minmax(0, 1fr) 55px; gap: 12px; align-items: center; font-size: 13px; }
.joint-value { text-align: right; font-variant-numeric: tabular-nums; }
.pose-download {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: 4px;
  color: var(--studio-accent);
  font-size: 14px;
  text-decoration: underline;
}
.pose-download:focus-visible { outline: 2px solid var(--studio-tag); }
.pose-saved-heading { display: flex; align-items: baseline; gap: 8px; }
.pose-saved-heading span { color: var(--studio-muted); font-size: 12px; font-variant-numeric: tabular-nums; }
.pose-save-form,
.pose-saved-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 8px; }
.pose-saved-list { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
.pose-saved-name { min-width: 0; }
.pose-saved-name :deep(.studio-button__content) { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pose-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; width: 100%; }
.pose-actions .pose-error { margin-inline-end: auto; }

@media (max-width: 767px) {
  .pose-layout { grid-template-columns: minmax(0, 1fr); grid-template-rows: min(50dvh, 460px, 60%) minmax(0, 1fr); }
  .pose-preview { padding: 10px; gap: 5px; }
  .pose-tools { border-inline-start: 0; border-top: 1px solid var(--studio-line); padding: 12px; }
}
@media (max-width: 350px) { .joint-choices { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
