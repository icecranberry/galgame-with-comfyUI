<template>
  <linshe-modal :visible="visible" variant="peek" :title="label" :transition-ms="300"
    :suspended="suspended" :z-index="zIndex" @close="emit('close')">
    <div class="peek-film" :style="{ '--peek-ratio': ratio }">
      <div class="pk-film-edge" aria-hidden="true"></div>
      <div class="pk-body" :aria-busy="loading">
        <div v-if="loading" class="pk-wait" role="status">
          <div class="pk-ring-container">
            <svg viewBox="0 0 80 80" class="pk-ring" fill="none" stroke-width="3" aria-hidden="true">
              <circle cx="40" cy="40" r="34" stroke="var(--pk-hint)" stroke-opacity=".28" />
              <circle cx="40" cy="40" r="34" stroke="var(--accent)" pathLength="100"
                stroke-linecap="round" stroke-dasharray="100" :stroke-dashoffset="100 - percent" class="pk-ring-progress" />
            </svg>
            <div class="pk-ring-pct">{{ percent }}%</div>
          </div>
          <div class="pk-wait-phrase">
            <Transition name="phrase" mode="out-in">
              <p :key="phraseIndex">{{ phrases[phraseIndex] }}</p>
            </Transition>
          </div>
        </div>
        <div v-else-if="empty || error || failed" class="pk-err" role="status">
          <p v-if="!empty">{{ failed ? '照片加载失败' : '生成失败' }}</p>
          <span v-if="empty || error">{{ empty || error }}</span>
          <linshe-button v-if="!empty" variant="secondary" @click="emit('retry')">重试</linshe-button>
        </div>
        <div v-else-if="image" class="pk-shutter-stage" :class="{ 'pk-shutter-fire': ready }"
          role="button" tabindex="0" aria-label="放大照片" @click="emit('open-image')"
          @keydown.enter.prevent="emit('open-image')" @keydown.space.prevent="emit('open-image')">
          <div class="pk-shutter-flash"></div>
          <div class="pk-shutter-curtain pk-curtain-top"></div>
          <div class="pk-shutter-curtain pk-curtain-bottom"></div>
          <img :src="image" :alt="[heading, subtitle].filter(Boolean).join(' · ')" class="pk-img"
            @load="ready = true" @error="failed = true" />
        </div>
      </div>
      <div class="pk-film-edge" aria-hidden="true"></div>
      <div class="pk-bar">
        <div class="pk-char">
          <div v-if="people.length" class="pk-avatars">
            <div v-for="(person, index) in people.slice(0, 3)" :key="index" class="pk-char-avatar"
              :role="avatarMenu ? 'button' : undefined" :tabindex="avatarMenu ? 0 : undefined"
              :aria-label="avatarMenu ? person.display_name + '的角色操作' : undefined"
              :aria-haspopup="avatarMenu ? 'dialog' : undefined" :title="person.display_name"
              @click.stop="avatarMenu && emit('avatar', $event)"
              @keydown.enter.stop.prevent="avatarMenu && emit('avatar', $event)"
              @keydown.space.stop.prevent="avatarMenu && emit('avatar', $event)">
              <img v-if="person.avatar_path" :src="person.avatar_path" class="pk-char-avatar-img" alt="" />
              <span v-else class="pk-char-avatar-text">{{ person.display_name?.charAt(0) }}</span>
            </div>
          </div>
          <div class="pk-caption">
            <b :title="heading">{{ heading }}</b>
            <span v-if="subtitle" :title="subtitle">{{ subtitle }}</span>
          </div>
        </div>
        <div class="pk-actions">
          <slot name="actions" />
          <linshe-button v-if="image && !loading && !failed" variant="secondary" size="sm"
            aria-label="再拍一张" title="再拍一张" :disabled="busy" @click="emit('retake')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23,4 23,10 17,10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            <span class="pk-retake-label">{{ busy ? '拍摄中...' : '再拍一张' }}</span>
          </linshe-button>
        </div>
      </div>
    </div>
  </linshe-modal>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import { useSettingsStore } from '../stores/settings.js'

const props = defineProps({
  visible: Boolean,
  label: { type: String, default: '瞄一眼' },
  heading: String,
  subtitle: String,
  people: { type: Array, default: () => [] },
  avatarMenu: Boolean,
  loading: Boolean,
  progress: { type: Number, default: 0 },
  error: String,
  empty: String,
  image: String,
  busy: Boolean,
  suspended: Boolean,
  zIndex: Number,
})
const emit = defineEmits(['close', 'retry', 'retake', 'open-image', 'avatar'])
const settings = useSettingsStore()
const ratio = computed(() => (settings.eventWidth || 1600) / (settings.eventHeight || 1200))
const ready = ref(false)
const failed = ref(false)
watch(() => props.image, () => { ready.value = false; failed.value = false })

const phrases = [
  '正在寻找拍摄角度……',
  '正在抓取表情……',
  '正在选择机位……',
  '正在寻找人在哪……',
  '正在翻找相机镜头……',
  '正在调整光圈参数……',
  '正在构图对焦……',
  '正在等待最佳光线……',
]
const phraseIndex = ref(0)
const simulated = ref(0)
const percent = computed(() => Math.max(Math.floor(simulated.value), props.progress))

// 沿用日程的预估进度，实际进度超过预估后由生图服务接管。关闭或卸载时停止计时。
watch(() => props.visible && props.loading, (active, _, onCleanup) => {
  if (!active) return
  phraseIndex.value = 0
  simulated.value = 0
  const phrasesTimer = setInterval(() => {
    phraseIndex.value = (phraseIndex.value + 1) % phrases.length
  }, 3000)
  let timer
  function tick() {
    if (props.progress > simulated.value || simulated.value >= 95) return
    simulated.value = Math.min(95, simulated.value + 1 + Math.random() * 3)
    timer = setTimeout(tick, 400 + Math.random() * 1200)
  }
  timer = setTimeout(tick, 400 + Math.random() * 1200)
  onCleanup(() => { clearInterval(phrasesTimer); clearTimeout(timer) })
}, { immediate: true })
</script>

<style scoped>
.peek-film {
  --film-width: calc(88vw - 48px);
  --film-height: calc(88dvh - 124px);
  width: min(var(--film-width), var(--film-height) * var(--peek-ratio));
  max-width: 100%;
}
/* ── 胶卷上下黑边 + 白色矩形齿孔 ── */
.pk-film-edge {
  height: 20px; flex-shrink: 0;
  background: #111;
  position: relative;
  overflow: hidden;
}
.pk-film-edge::before {
  content: '';
  position: absolute;
  top: 4px; bottom: 4px; left: 11px; right: 11px;
  /* 白色矩形齿孔：8px宽 间距14px */
  background: repeating-linear-gradient(
    90deg,
    rgba(255,255,255,0.88) 0px,
    rgba(255,255,255,0.88) 8px,
    transparent 8px,
    transparent 22px
  );
}
/* 信息栏 */
.pk-bar, .pk-char, .pk-actions, .pk-avatars { display: flex; align-items: center; }
.pk-bar {
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: var(--bg-secondary);
}
.pk-char { min-width: 0; gap: 10px; }
.pk-avatars, .pk-actions { flex-shrink: 0; }
.pk-char-avatar {
  width: 30px; height: 30px; border-radius: 50%; background: var(--accent);
  display: flex; align-items: center; justify-content: center; overflow: hidden; box-shadow: 0 0 0 2px var(--bg-secondary);
}
.pk-char-avatar + .pk-char-avatar { margin-left: -9px; }
.pk-char-avatar[role='button'] { cursor: pointer; }
.pk-char-avatar-img { width: 100%; height: 100%; object-fit: cover; }
.pk-char-avatar-text { color: var(--on-accent); font-size: 13px; font-weight: 600; line-height: 1; }
.pk-caption { min-width: 0; }
.pk-caption b, .pk-caption span { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pk-caption b { font-size: 0.85rem; color: var(--text-bright); }
.pk-caption span { font-size: 0.72rem; color: var(--text-secondary); }
.pk-body {
  aspect-ratio: var(--peek-ratio);
  display: grid; place-items: center;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  background: #111; overflow: hidden;
}
/* ═══ 相机快门动画 ═══ */
.pk-shutter-stage {
  position: relative; width: 100%; height: 100%;
  overflow: hidden;
}
/* ── 白色闪光（模拟闪光灯）── */
.pk-shutter-flash {
  position: absolute; inset: 0; z-index: 10;
  background: #fff;
  opacity: 0; pointer-events: none;
}
.pk-shutter-fire .pk-shutter-flash {
  animation: shutter-flash 0.35s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
@keyframes shutter-flash {
  0%   { opacity: 0.85; }
  45%  { opacity: 0.6; }
  100% { opacity: 0; }
}

/* ── 快门帘幕（双帘式焦平面快门）── */
.pk-shutter-curtain {
  position: absolute; left: 0; right: 0; z-index: 9;
  height: 51%; /* 略超 50% 防漏缝 */
  background: linear-gradient(180deg,
    #1a1a1a 0%,
    #2a2a2a 30%,
    #1a1a1a 100%
  );
  pointer-events: none;
}
.pk-curtain-top {
  top: 0;
  transform-origin: top center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.5);
}
.pk-curtain-bottom {
  bottom: 0;
  transform-origin: bottom center;
  box-shadow: 0 -2px 8px rgba(0,0,0,0.5);
}

.pk-shutter-fire .pk-shutter-curtain {
  animation: shutter-open 0.38s 0.04s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}

@keyframes shutter-open {
  0%   { transform: scaleY(1); }
  100% { transform: scaleY(0); }
}
.pk-wait { color: var(--pk-hint); text-align: center; }
.pk-wait-phrase { display: grid; place-items: center; min-height: 24px; }
.pk-wait-phrase p { margin: 10px 0 0; font-size: 0.88rem; line-height: 1.5; }
.phrase-enter-active, .phrase-leave-active { transition: opacity .3s, transform .3s var(--ease-standard); }
.phrase-leave-to { transform: translateY(-14px); opacity: 0; }
.phrase-enter-from { transform: translateY(14px); opacity: 0; }
.pk-ring-container { position: relative; width: 80px; height: 80px; margin: 0 auto 8px; }
.pk-ring { width: 80px; height: 80px; transform: rotate(-90deg); }
.pk-ring-progress { transition: stroke-dashoffset 0.4s ease; }
.pk-ring-pct {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  font-size: 16px; font-weight: 600; color: var(--accent);
}
.pk-err { max-height: 100%; padding: 14px; overflow: auto; overflow-wrap: anywhere; text-align: center; }
.pk-err p { color: var(--danger); margin: 0 0 4px; font-size: 0.9rem; line-height: 1.5; }
.pk-err span { display: block; font-size: 0.85rem; color: var(--pk-hint); line-height: 1.5; margin-bottom: 12px; }
.pk-img { width: 100%; height: 100%; object-fit: contain; display: block; cursor: zoom-in; }
@media (max-width: 767px) {
  .peek-film { --film-width: calc(100vw - 48px); --film-height: calc(92dvh - 124px); }
  .pk-retake-label { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .pk-shutter-curtain, .pk-shutter-flash { display: none; }
  .phrase-enter-active, .phrase-leave-active, .pk-ring-progress { transition: none; }
}
</style>
