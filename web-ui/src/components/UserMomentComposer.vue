<template>
  <div class="user-composer" @paste.capture="onPaste">
    <div class="composer-row">
      <div
        class="composer-avatar is-user"
        :class="{ 'is-filter-active': moments.filterUser }"
        :style="avatarStyle"
        role="button"
        tabindex="0"
        aria-label="只看我的朋友圈"
        :aria-pressed="moments.filterUser ? 'true' : 'false'"
        title="只看我的朋友圈"
        @click="moments.toggleFilterUser()"
        @keydown.enter.prevent="moments.toggleFilterUser()"
        @keydown.space.prevent="moments.toggleFilterUser()"
      >
        <img v-if="showAvatar" :src="userAvatar" alt="" @error="avatarFailed = true" />
        <span v-else>我</span>
      </div>
      <linshe-input
        ref="composerInput"
        :model-value="text"
        class="composer-input"
        type="textarea"
        :rows="2"
        :maxlength="MAX_TEXT_LENGTH"
        placeholder="分享这一刻..."
        aria-autocomplete="list"
        :aria-controls="mentionOpen ? mentionListId : undefined"
        :aria-activedescendant="activeMentionId"
        :disabled="sending"
        @update:model-value="updateText"
        @click="syncMentionAtCursor"
        @keydown="onMentionKeydown"
        @blur="mention.close()"
      />
    </div>

    <!-- 图片预览条：最多 3 张，可移除 -->
    <div v-if="images.length" class="composer-previews">
      <div v-for="(img, i) in images" :key="i" class="composer-thumb">
        <img :src="img" alt="" />
        <div
          class="thumb-remove"
          role="button"
          tabindex="0"
          aria-label="移除图片"
          @click="removeImage(i)"
          @keydown.enter.prevent="removeImage(i)"
          @keydown.space.prevent="removeImage(i)"
        >
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </div>
      </div>
      <div
        v-if="images.length < MAX_IMAGES"
        class="composer-add"
        role="button"
        tabindex="0"
        aria-label="添加图片"
        title="上传图片"
        @click="fileInput?.click()"
        @keydown.enter.prevent="fileInput?.click()"
        @keydown.space.prevent="fileInput?.click()"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
      </div>
    </div>

    <div class="composer-actions">
      <div class="composer-hint">今天~有什么想要分享？</div>
      <div class="composer-btns">
        <linshe-button
          variant="icon"
          size="sm"
          aria-label="点名角色"
          title="点名角色"
          :aria-expanded="mentionOpen"
          :aria-controls="mentionOpen ? mentionListId : undefined"
          :disabled="sending"
          @mousedown.prevent
          @click="onMentionButton"
        >
          @
        </linshe-button>
        <linshe-button
          variant="chip"
          size="sm"
          :active="hasAutoImagePrompt"
          :disabled="sending || images.length >= MAX_IMAGES"
          title="发布时自动生成配图"
          @click="showAutoImageModal = true"
        >
自动配图
        </linshe-button>
        <div
          v-if="images.length < MAX_IMAGES"
          class="composer-attach"
          role="button"
          tabindex="0"
          aria-label="上传图片"
          title="上传图片（也可直接粘贴）"
          @click="fileInput?.click()"
          @keydown.enter.prevent="fileInput?.click()"
          @keydown.space.prevent="fileInput?.click()"
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
        </div>
        <linshe-button
          variant="primary"
          size="sm"
          :disabled="!canSend"
          :loading="sending"
          @click="send"
        >
发布
</linshe-button>
      </div>
    </div>

    <MomentMentionList
      :id="mentionListId"
      :open="mentionOpen"
      :options="mention.options.value"
      v-model:active-index="mention.index.value"
      below
      @select="applyMentionOption"
    />

    <linshe-modal v-model="showAutoImageModal" title="自动配图">
      <label class="auto-image-label" for="auto-image-prompt">图片需求</label>
      <linshe-input
        id="auto-image-prompt"
        v-model="autoImagePrompt"
        type="textarea"
        rows="6"
        maxlength="2000"
        placeholder="描述想要生成的画面..."
        :disabled="sending"
      />
      <template #footer>
        <linshe-button
          variant="ghost"
          tone="danger"
          :disabled="!hasAutoImagePrompt || sending"
          @click="clearAutoImagePrompt"
        >
          清除
        </linshe-button>
        <linshe-button variant="primary" @click="showAutoImageModal = false">完成</linshe-button>
      </template>
    </linshe-modal>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      :multiple="allowMultiple"
      class="composer-file-input"
      @change="onFiles"
    />
  </div>
</template>

<script setup>
import { ref, computed, inject, nextTick, onMounted, onUnmounted, useId } from 'vue'
import { useChatStore } from '../stores/chat.js'
import { useMomentsStore } from '../stores/moments.js'
import { onEvent } from '../stores/unifiedStream.js'
import { applyMention, MENTION_QUERY_RE, useMentionPicker } from '../composables/useMentionPicker.js'
import { userAvatar } from '../userConfig.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'
import MomentMentionList from './MomentMentionList.vue'
import { testStyle } from '../api/index.js'
import { appendMomentImageRequest } from '../utils/momentImageRequest.js'
import { canSelectMultipleImages, isImageFile, normalizeImage } from '../utils/imageUpload.js'

const MAX_IMAGES = 3
const MAX_TEXT_LENGTH = 2000

const chat = useChatStore()
const moments = useMomentsStore()
const toastFn = inject('toast', null)
const isMobile = inject('isMobile', null)

const text = ref('')
const composerInput = ref(null)
const images = ref([])
const sending = ref(false)
const fileInput = ref(null)
const allowMultiple = computed(() => canSelectMultipleImages(isMobile?.value))
const avatarFailed = ref(false)
const autoImagePrompt = ref('')
const showAutoImageModal = ref(false)
const mentionCandidates = computed(() => chat.characters.filter(character => !character.moments_disabled))
const mention = useMentionPicker(() => mentionCandidates.value, { includeAll: false })
const mentionListId = useId()
const mentionOpen = computed(() => mention.open.value)
const activeMentionId = computed(() => mention.current.value ? `${mentionListId}-${mention.current.value.key}` : undefined)
let unsubscribeVisionError = null

onMounted(() => {
  unsubscribeVisionError = onEvent('user_moment_vision_error', (data) => {
    if (!data?.message) return
    toastFn?.(data.message, 'error', 6000, data.description)
  })
})

onUnmounted(() => {
  unsubscribeVisionError?.()
})

const canSend = computed(() => !sending.value && (text.value.trim() || images.value.length > 0 || hasAutoImagePrompt.value))
const hasAutoImagePrompt = computed(() => autoImagePrompt.value.trim().length > 0)
const showAvatar = computed(() => !!userAvatar.value && !avatarFailed.value)
const avatarStyle = computed(() => (
  showAvatar.value
    ? { backgroundImage: `url(${userAvatar.value})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {}
))

function syncMentionAtCursor() {
  const [start, end] = composerInput.value.getSelectionRange()
  if (start === end) mention.sync(text.value.slice(0, start))
  else mention.close()
}

function updateText(value) {
  text.value = value
  syncMentionAtCursor()
}

function setMentionText(before, after) {
  if (before.length + after.length > MAX_TEXT_LENGTH) {
    toastFn?.(`正文最多 ${MAX_TEXT_LENGTH} 字`, 'error')
    return false
  }
  text.value = before + after
  composerInput.value.focus({ preventScroll: true })
  nextTick(() => composerInput.value?.setSelectionRange(before.length, before.length))
  return true
}

function onMentionButton() {
  const [start, end] = composerInput.value.getSelectionRange()
  const prefix = text.value.slice(0, start)
  const before = MENTION_QUERY_RE.test(prefix)
    ? prefix
    : `${prefix}${prefix && !/\s$/.test(prefix) ? ' ' : ''}@`
  if (setMentionText(before, text.value.slice(end))) mention.sync(before)
}

function applyMentionOption(option) {
  const [start, end] = composerInput.value.getSelectionRange()
  const prefix = text.value.slice(0, start)
  if (!mentionOpen.value || !MENTION_QUERY_RE.test(prefix)) return
  if (setMentionText(applyMention(prefix, option.display_name), text.value.slice(end))) mention.close()
}

function onMentionKeydown(event) {
  if (!mentionOpen.value || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

  switch (event.key) {
    case 'ArrowUp':
    case 'ArrowDown':
      if (mention.move(event.key === 'ArrowUp' ? -1 : 1)) event.preventDefault()
      break
    case 'Enter':
      if (!mention.current.value) break
      event.preventDefault()
      applyMentionOption(mention.current.value)
      break
    case 'Escape':
      event.preventDefault()
      event.stopPropagation()
      mention.close()
      break
    case 'ArrowLeft':
    case 'ArrowRight':
    case 'Home':
    case 'End':
      mention.close()
      break
  }
}

function removeImage(i) {
  images.value.splice(i, 1)
}

function clearAutoImagePrompt() {
  autoImagePrompt.value = ''
  showAutoImageModal.value = false
}

function addFiles(list) {
  const all = Array.from(list || [])
  const files = all.filter(isImageFile)
  if (!files.length) {
    if (all.length) toastFn?.('没有读取到图片，请重新选择', 'error')
    return
  }
  for (const file of files) {
    if (images.value.length >= MAX_IMAGES) {
      toastFn?.(`最多配 ${MAX_IMAGES} 张图片`, 'error')
      break
    }
    normalizeImage(file).then(dataUrl => {
      if (images.value.length < MAX_IMAGES) images.value.push(dataUrl)
    }).catch(err => {
      console.error('[UserMomentComposer] read image failed:', err)
      toastFn?.('图片读取失败', 'error')
    })
  }
}

function onFiles(e) {
  addFiles(e.target.files)
  e.target.value = ''
}

function onPaste(e) {
  const files = e.clipboardData?.files
  if (files && files.length) {
    const hasImage = Array.from(files).some(isImageFile)
    if (hasImage) {
      e.preventDefault()
      addFiles(files)
    }
  }
}

async function generateAutoImage() {
  const desc = autoImagePrompt.value.trim()
  if (!desc) return null
  if (images.value.length >= MAX_IMAGES) throw new Error(`最多配 ${MAX_IMAGES} 张图片，无法自动配图`)

  // 与图片实验室的自由画面描述链路保持一致，使用当前朋友圈画师串与分辨率配置。
  const result = await testStyle({ mode: 'moments', sceneDesc: desc })
  if (!result?.success || !result.images?.length) {
    throw new Error(result?.error || '自动配图生成失败')
  }
  const dataUrl = result.images[0]?.base64
  if (!dataUrl) throw new Error('自动配图生成失败')
  return dataUrl
}

async function send() {
  const content = text.value.trim()
  if (!canSend.value) return
  mention.close()
  sending.value = true
  try {
    const autoImage = await generateAutoImage()
    const payloadImages = [...images.value]
    if (autoImage) payloadImages.push(autoImage)

    const storedContent = appendMomentImageRequest(content, autoImagePrompt.value.trim())
    await moments.createUserPost({ content: storedContent, images: payloadImages })
    text.value = ''
    images.value = []
    autoImagePrompt.value = ''
  } catch (err) {
    console.error('[UserMomentComposer] publish error:', err)
    toastFn?.(err.message || '发布失败', 'error')
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.user-composer {
  position: relative;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 16px 16px;
  box-shadow: var(--glass-shadow);
}
.user-composer:has(.moment-mention-list) { z-index: 1; }
@media (max-width: 767px) {
  .user-composer { padding: 12px 15px; }
}

@media (max-width: 480px) {
  .composer-actions { flex-wrap: wrap; }
  .composer-hint { flex-basis: 100%; }
}

.composer-row {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.composer-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  flex-shrink: 0;
  background: var(--accent);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 16px; font-weight: 700;
  overflow: hidden;
  user-select: none;
  box-shadow: 0 0 0 1.5px rgba(var(--accent-rgb), 0.35);
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
}
.composer-avatar:hover { transform: scale(1.06); filter: brightness(1.06); }
.composer-avatar:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.composer-avatar.is-filter-active {
  transform: scale(1.06);
  box-shadow: 0 0 0 2.5px var(--accent), 0 0 0 6px rgba(var(--accent-rgb), 0.22);
}
.composer-avatar.is-filter-active:hover { transform: scale(1.1); }
.composer-avatar img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
}
.composer-input {
  flex: 1;
  min-width: 0;
}

.composer-previews {
  display: flex;
  gap: 8px;
  margin: 10px 0 0 52px;
  flex-wrap: wrap;
}
.composer-thumb {
  position: relative;
  width: 72px; height: 72px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--glass-border);
}
.composer-thumb img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
}
.thumb-remove {
  position: absolute;
  top: 3px; right: 3px;
  width: 18px; height: 18px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: background var(--dur-fast) var(--ease-standard);
}
.thumb-remove:hover { background: rgba(0, 0, 0, 0.75); }

.composer-add {
  width: 72px; height: 72px;
  border-radius: 10px;
  border: 1.5px dashed var(--border-strong);
  color: var(--text-secondary);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-standard);
  user-select: none;
}
.composer-add:hover { color: var(--accent); border-color: var(--accent); }

.composer-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 10px;
}
.composer-hint {
  font-size: 12px;
  color: var(--text-secondary);
  opacity: 0.8;
}
.composer-btns {
  display: flex;
  align-items: center;
  gap: 10px;
}
.composer-attach {
  width: 30px; height: 30px;
  border-radius: 8px;
  color: var(--text-secondary);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-standard);
  user-select: none;
}
.composer-attach:hover { color: var(--accent); background: rgba(var(--accent-rgb), 0.08); }

.auto-image-label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.composer-file-input { display: none; }
</style>
