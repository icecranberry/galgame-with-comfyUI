<template>
  <!-- 角色立绘：桌面端是主面板左侧的悬浮窗（默认），手机端内联在详情卡正文末尾（inline） -->
  <div class="detail-standing" :class="{ 'is-inline': inline }" :style="{ '--standing-slide-offset': `${slideDirection * 36}px` }">
    <div class="standing-panel">
      <div
        class="standing-panel-header"
        role="button"
        tabindex="0"
        :title="ctl.funcOpen ? '收起立绘操作' : '展开立绘操作'"
        @click="ctl.toggleFunc"
        @keydown.enter.prevent="ctl.toggleFunc"
        @keydown.space.prevent="ctl.toggleFunc"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
        </svg>
        角色形象
        <svg class="standing-chevron" :class="{ open: ctl.funcOpen }" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      <!-- 四套形象（工装/私服/居家/睡衣）左右切换 -->
      <div v-if="ctl.hasScenes" class="standing-switch" @wheel="onSceneWheel">
        <linshe-button
variant="icon" size="sm"
          :disabled="switchLocked || sceneSwitching || (ctl.scenes?.length || 0) <= 1"
          title="上一个形象" aria-label="上一个形象" @click.stop="switchScene(-1)"
>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        </linshe-button>
        <div class="standing-switch-label">
          <Transition name="standing-slide">
            <span :key="sceneKey" class="standing-label-text">{{ ctl.sceneLabel || '形象' }}</span>
          </Transition>
        </div>
        <linshe-button
variant="icon" size="sm"
          :disabled="switchLocked || sceneSwitching || (ctl.scenes?.length || 0) <= 1"
          title="下一个形象" aria-label="下一个形象" @click.stop="switchScene(1)"
>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </linshe-button>
      </div>
      <div
        class="standing-stage"
        role="button"
        tabindex="0"
        :title="ctl.funcOpen ? (ctl.displayUrl ? '点击查看大图' : '尚未生成形象') : '点击展开立绘操作'"
        @click="ctl.onStageClick"
        @keydown.enter.prevent="ctl.onStageClick"
        @keydown.space.prevent="ctl.onStageClick"
        @wheel="onSceneWheel"
      >
        <Transition name="standing-slide" @after-enter="sceneSwitching = false" @enter-cancelled="sceneSwitching = false">
          <div :key="sceneKey" class="standing-frame">
        <img v-if="ctl.displayUrl" :src="ctl.displayUrl" class="standing-img" alt="" />
        <div v-else-if="!ctl.busyForChar" class="standing-empty">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
          </svg>
          <p class="standing-empty-title">尚未生成{{ ctl.sceneLabel }}形象</p>
          <p class="standing-empty-hint">点下方「生成形象」让邻舍按这套服装画一张</p>
        </div>
          </div>
        </Transition>
        <!-- 生成中：扫描线 + 轮播趣语（与角色招募同款） -->
        <div v-if="ctl.busyForChar" class="standing-loading">
          <GenerationScanLayer class="standing-scan-content">
            <div class="standing-scan-line"></div>
            <div class="standing-spinner"></div>
            <span class="standing-loading-text">{{ ctl.loadingText }}</span>
            <span class="standing-loading-tip">{{ ctl.tip }}</span>
          </GenerationScanLayer>
        </div>
      </div>
      <Transition name="standing-func">
        <div v-if="ctl.funcOpen" class="standing-func">
          <div class="standing-func-input-row">
            <div
              v-if="ctl.toggleMode"
              class="standing-mode-badge"
              role="button"
              tabindex="0"
              :class="[ctl.mode, { 'is-disabled': ctl.busy }]"
              :aria-disabled="ctl.busy || undefined"
              title="切换立绘姿势风格（全局设置）"
              @click="ctl.toggleMode"
              @keydown.enter.prevent="ctl.toggleMode"
              @keydown.space.prevent="ctl.toggleMode"
            >
{{ ctl.mode === 'dynamic' ? '张力！' : '普通' }}
</div>
            <linshe-input
              v-model="ctl.requirement"
              :size="controlSize"
              placeholder="额外形象需求"
              @keyup.enter="ctl.generate"
            />
          </div>
          <div class="standing-func-btns">
            <template v-if="ctl.hasPrompt">
              <linshe-button variant="secondary" :size="controlSize" :loading="ctl.generating" :disabled="ctl.busy" @click="ctl.generate">重新生成提示词</linshe-button>
              <linshe-button variant="primary" :size="controlSize" :loading="ctl.generating" :disabled="ctl.busy" @click="ctl.regenerate">再次Roll图</linshe-button>
            </template>
            <template v-else>
              <linshe-button variant="primary" :size="controlSize" :loading="ctl.generating" :disabled="ctl.busy" @click="ctl.generate">生成「{{ ctl.sceneLabel }}」形象</linshe-button>
            </template>
          </div>
          <div class="standing-manage-btns">
            <linshe-button variant="secondary" :size="controlSize" :disabled="switchLocked" @click="pickFile">上传形象</linshe-button>
            <linshe-button v-if="ctl.displayUrl" variant="ghost" :size="controlSize" :disabled="ctl.busy" @click="ctl.remove">删除形象</linshe-button>
          </div>
        </div>
      </Transition>
      <input ref="fileInput" type="file" accept="image/png,image/jpeg,image/webp" hidden @change="onFileChange" />
    </div>
  </div>
</template>
<script setup>
import GenerationScanLayer from './GenerationScanLayer.vue'
// 角色立绘面板：桌面端是主面板左侧的悬浮窗（默认），手机端内联在详情卡正文末尾（inline）。
// 面板自身不持有状态与请求逻辑 —— 全部由父组件通过 ctl 传入（见 CharacterDetailModal 的
// 立绘接口）：详情弹窗会因打开 LoRA / 外观设置而整体重建，状态留在弹窗里才不会丢。
import { computed, ref, watch } from 'vue'

import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'

const props = defineProps({
  character: { type: Object, default: null },
  /** 父组件的立绘接口：{ funcOpen, requirement, hasPrompt, generating, busy, busyForChar, uploading, tip, displayUrl, mode, scenes, sceneLabel, prevScene, nextScene, ...动作 } */
  ctl: { type: Object, required: true },
  /** true = 内联在正文里（手机端）；false = 悬浮在主面板左侧（桌面端） */
  inline: { type: Boolean, default: false },
})

// 只保存过渡与轮播计时状态；角色与形象数据仍由父组件管理。
const slideDirection = ref(1)
const sceneSwitching = ref(false)
// 只在本地提交或上传期间锁定目标。独立场景的后台绘制允许切换和手动上传。
const switchLocked = computed(() => props.ctl.uploading || (props.ctl.switchLocked ?? props.ctl.busy))
const autoplayStoppedByWheel = ref(false)
watch(() => props.character?.id, () => {
  autoplayStoppedByWheel.value = false
})
const sceneKey = computed(() => `${props.character?.id ?? ''}:${props.ctl.sceneIndex ?? props.ctl.sceneLabel ?? ''}`)
function switchScene(direction) {
  if (switchLocked.value || sceneSwitching.value || (props.ctl.scenes?.length || 0) <= 1) return
  slideDirection.value = direction
  sceneSwitching.value = true
  if (direction < 0) props.ctl.prevScene()
  else props.ctl.nextScene()
}

// 滚轮只作用于形象与切换条；每次切换留出 0.3 秒，避免连续滚动跳过多套形象。
let lastWheelSwitchAt = -Infinity
function onSceneWheel(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
  autoplayStoppedByWheel.value = true
  if (switchLocked.value || (props.ctl.scenes?.length || 0) <= 1) return
  event.preventDefault()
  event.stopPropagation()
  if (sceneSwitching.value || event.timeStamp - lastWheelSwitchAt < 300) return
  lastWheelSwitchAt = event.timeStamp
  switchScene(event.deltaY > 0 ? 1 : -1)
}

// 收起操作时每两秒轮播已有图片；滚轮浏览后停止本角色的自动轮播，切换角色后恢复。
watch(() => [
  autoplayStoppedByWheel.value,
  props.ctl.autoplayEnabled,
  props.ctl.funcOpen,
  props.ctl.busy,
  props.ctl.uploading,
  sceneKey.value,
  ...(props.ctl.scenes?.map(scene => scene.image_url) || []),
], (_, __, onCleanup) => {
  if (autoplayStoppedByWheel.value || !props.ctl.autoplayEnabled || props.ctl.funcOpen || props.ctl.busy || props.ctl.uploading) return
  if ((props.ctl.scenes?.filter(scene => scene.image_url).length || 0) <= 1) return
  const timer = setTimeout(() => {
    if (autoplayStoppedByWheel.value) return
    slideDirection.value = 1
    sceneSwitching.value = true
    props.ctl.nextExistingScene()
  }, 2000)
  onCleanup(() => clearTimeout(timer))
}, { immediate: true })

// 提前缓存已生成的场景图，减少切换时等图片下载造成的空白。
watch(() => props.ctl.scenes?.map(scene => scene.image_url).filter(Boolean) || [], urls => {
  for (const url of new Set(urls)) {
    const image = new Image()
    image.src = url
  }
}, { immediate: true })

// 手机端内联时控件用 md（点按更稳），桌面端悬浮窗保持 sm
const controlSize = computed(() => (props.inline ? 'md' : 'sm'))

// 隐藏的 file input 是面板唯一的自有 DOM：选到文件后交给 ctl.uploadFile 校验 / 上传
const fileInput = ref(null)
function pickFile() {
  if (switchLocked.value) return
  fileInput.value?.click()
}
function onFileChange(e) {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (file) props.ctl.uploadFile(file)
}
</script>

<style scoped>
/* ═══ 立绘面板 ═══
   默认（桌面端）：主面板左侧的悬浮窗，与右侧 float 面板镜像；
   .is-inline（手机端）：收进详情卡正文末尾，换成与正文卡片同款的玻璃卡。 */
.detail-standing {
  position: absolute;
  right: calc(50% + min(450px, 48.5vw) + 16px);
  top: 2.5vh;
  width: 300px;
  z-index: 0;
}
.standing-panel {
  display: flex; flex-direction: column;
  padding: 12px;
  border-radius: 18px;
  background: var(--side-panel-bg);
  border: var(--side-panel-border);
  box-shadow: var(--side-panel-shadow);
  /* 主面板入场结束后先向左弹出，再由右侧 float-emerge 跟进；
     初始多藏 60px，避免面板 0.92 缩放阶段露出左缘 */
  animation: standing-emerge 0.5s cubic-bezier(0.3, 1.35, 0.55, 1) 0.32s both;
}
@keyframes standing-emerge {
  0%   { transform: translateX(calc(100% + 60px)); }
  100% { transform: translateX(0); }
}
.standing-panel-header {
  display: flex; align-items: center; gap: 5px;
  font-size: 11px; font-weight: 700; letter-spacing: 1px;
  color: var(--text-secondary);
  margin: 2px 2px 10px;
  cursor: pointer; user-select: none;
  border-radius: 8px; padding: 2px 4px;
  transition: color 0.15s, background 0.15s;
}
.standing-panel-header:hover { color: var(--accent); background: rgba(var(--accent-rgb), 0.06); }
.standing-chevron { margin-left: auto; transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
.standing-chevron.open { transform: rotate(180deg); }
/* 四套形象左右切换条 */
.standing-switch {
  display: flex; align-items: center; justify-content: space-between;
  gap: 8px;
  margin: 0 2px 8px;
}
.standing-switch-label {
  position: relative; height: 24px; line-height: 24px;
  flex: 1; min-width: 0;
  text-align: center;
  font-size: 12px; font-weight: 600; color: var(--accent);
  letter-spacing: 0.5px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.standing-label-text { position: absolute; inset: 0; overflow: hidden; text-overflow: ellipsis; }
.standing-frame { position: absolute; inset: 0; }
.standing-slide-enter-active, .standing-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
  pointer-events: none;
  will-change: transform, opacity;
}
.standing-slide-enter-from { opacity: 0; transform: translate3d(var(--standing-slide-offset), 0, 0); }
.standing-slide-leave-to { opacity: 0; transform: translate3d(calc(-1 * var(--standing-slide-offset)), 0, 0); }
@media (prefers-reduced-motion: reduce) {
  .standing-slide-enter-active, .standing-slide-leave-active { transition: none; }
  .standing-slide-enter-from, .standing-slide-leave-to { transform: none; }
}
.standing-stage {
  position: relative;
  aspect-ratio: 1 / 2;
  max-height: calc(95vh - 250px);
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--glass-border);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.standing-stage:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.standing-img { width: 100%; height: 100%; object-fit: contain; display: block; }
.standing-empty {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 8px; padding: 16px 14px; text-align: center;
  color: var(--text-secondary);
}
.standing-empty svg { opacity: 0.3; color: var(--text-secondary); flex-shrink: 0; }
.standing-empty-title { font-size: 12px; font-weight: 600; color: var(--text-secondary); margin: 0; }
.standing-empty-hint { font-size: 11px; line-height: 1.6; color: var(--text-secondary); margin: 0; }
/* 生成中遮罩：扫描线 + 轮播趣语（与角色招募同款） */
.standing-loading {
  position: absolute; inset: 0; z-index: 1;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center;
  background: var(--glass-bg);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  overflow: hidden;
}
.standing-scan-content { flex-direction: column; gap: 10px; padding-inline: 16px; }
.standing-scan-line {
  position: absolute; top: 10%; left: 10%; right: 10%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  animation: standing-scan-sweep 2s ease-in-out infinite;
  box-shadow: 0 0 24px rgba(var(--accent-rgb), 0.6), 0 0 8px rgba(var(--accent-rgb), 0.3);
}
@keyframes standing-scan-sweep {
  0%   { transform: translateY(0); opacity: 0.2; }
  25%  { transform: translateY(80cqh); opacity: 1; }
  50%  { transform: translateY(80cqh); opacity: 0.2; }
  75%  { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(0); opacity: 0.2; }
}
.standing-spinner {
  width: 22px; height: 22px;
  border: 2.5px solid rgba(var(--accent-rgb), 0.2);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: standing-spin 0.7s linear infinite;
}
@keyframes standing-spin { to { transform: rotate(360deg); } }
.standing-loading-text {
  font-size: 13px; font-weight: 700; color: var(--accent);
  animation: standing-tip-pulse 1.2s ease-in-out infinite;
  text-shadow: 0 0 12px rgba(var(--accent-rgb), 0.3);
}
.standing-loading-tip {
  font-size: 11px; line-height: 1.6; color: var(--text-secondary);
  animation: standing-tip-pulse 1.2s ease-in-out infinite;
}
@keyframes standing-tip-pulse {
  0%, 100% { opacity: 0.4; transform: scale(0.97); }
  50%      { opacity: 1;   transform: scale(1); }
}
.standing-func { display: flex; flex-direction: column; gap: 8px; padding-top: 10px; }
.standing-func-input-row { display: flex; align-items: center; gap: 8px; }
.standing-func-input-row .ls-input { flex: 1; width: auto; min-width: 0; }
/* 姿势风格切换徽标：与表情包管理 emoji-mode-badge 同款双色胶囊 */
.standing-mode-badge {
  flex-shrink: 0;
  cursor: pointer;
  border: none;
  font-family: inherit;
  transition: opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  text-align: center;
  -webkit-tap-highlight-color: transparent;
}
.standing-mode-badge.normal { background: color-mix(in srgb, var(--fun-teal) 12%, transparent); color: var(--fun-teal); }
.standing-mode-badge.dynamic { background: color-mix(in srgb, var(--accent) 10%, transparent); color: var(--accent); }
.standing-mode-badge:hover:not(.is-disabled) { transform: translateY(-1px); box-shadow: var(--shadow-sm); }
.standing-mode-badge:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.standing-mode-badge.is-disabled { opacity: 0.5; cursor: default; }
.standing-func-btns { display: flex; align-items: center; gap: 8px; }
.standing-func-btns > :first-child { flex: 1; }
/* 上传 / 删除立绘并排各占一半 */
.standing-manage-btns { display: flex; align-items: center; gap: 8px; }
.standing-manage-btns > * { flex: 1; min-width: 0; }
.standing-func-enter-active { transition: all 0.3s cubic-bezier(0.3, 1.35, 0.55, 1); overflow: hidden; }
.standing-func-leave-active { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); overflow: hidden; }
.standing-func-enter-from, .standing-func-leave-to { opacity: 0; max-height: 0; transform: translateY(-8px); }
.standing-func-enter-to, .standing-func-leave-from { opacity: 1; max-height: 150px; transform: translateY(0); }

/* ── 内联变体（手机端）：正文里的普通卡片，不做悬浮入场 ── */
.detail-standing.is-inline {
  position: static;
  width: auto;
  margin-top: 14px;
}
.detail-standing.is-inline .standing-panel {
  padding: 10px;
  border-radius: 14px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  box-shadow: none;
  animation: none;
}
.detail-standing.is-inline .standing-panel-header {
  margin: 2px 4px 10px;
  padding: 6px 4px;
  font-size: 12px;
}
/* 手机端按 2:3 竖图展示，并给一张图设上限，避免立绘吃掉整屏 */
.detail-standing.is-inline .standing-stage {
  aspect-ratio: 2 / 3;
  max-height: 58vh;
}
</style>
