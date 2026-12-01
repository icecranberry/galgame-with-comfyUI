<template>
  <Teleport to="body">
    <Transition name="avatar-pop" @enter="onEnter" @after-leave="finishAction">
      <div v-if="visible" class="avatar-pop-layer" :style="{ zIndex: layer }" @click.self="choose(null)">
        <div ref="card" class="avatar-pop-card" :style="position" role="dialog" aria-modal="true" :aria-label="character?.display_name || '角色操作'" tabindex="-1">
          <div class="avatar-pop-head">
            <div class="avatar-pop-avatar" aria-hidden="true">
              <img v-if="character?.avatar_path && !avatarFailed" :src="character.avatar_path" alt="" @error="avatarFailed = true" />
              <span v-else class="avatar-pop-fallback">{{ character?.display_name?.charAt(0) || '?' }}</span>
            </div>
            <div class="avatar-pop-info">
              <h3 class="avatar-pop-name">{{ character?.display_name }}</h3>
              <div v-if="subtitle" class="avatar-pop-sub">{{ subtitle }}</div>
            </div>
          </div>

          <div class="avatar-pop-actions">
            <div class="avatar-pop-btn" role="button" tabindex="0" @click="choose('chat')" @keydown.enter.prevent="choose('chat')" @keydown.space.prevent="choose('chat')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              <span>私聊</span>
            </div>
            <div class="avatar-pop-btn" role="button" tabindex="0" @click="choose('moments')" @keydown.enter.prevent="choose('moments')" @keydown.space.prevent="choose('moments')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
              <span>查看ta的朋友圈</span>
            </div>
            <div class="avatar-pop-btn" role="button" tabindex="0" @click="choose('profile')" @keydown.enter.prevent="choose('profile')" @keydown.space.prevent="choose('profile')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4" /><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" /></svg>
              <span>查看ta的资料</span>
            </div>
            <div class="avatar-pop-btn" role="button" tabindex="0" @click="choose('schedule')" @keydown.enter.prevent="choose('schedule')" @keydown.space.prevent="choose('schedule')">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4m8-4v4M3 10h18m-13 5h4" /></svg>
              <span>查看ta的日程</span>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMomentsStore } from '../stores/moments.js'
import { nextModalLayer, registerModal } from './ui/modalStack.js'

const props = defineProps({
  subtitle: { type: String, default: '' },
  openSchedule: { type: Function, default: null },
})

const router = useRouter()
const moments = useMomentsStore()
const character = ref(null)
const visible = ref(false)
const avatarFailed = ref(false)
const card = ref(null)
const position = ref({})
const layer = ref(1200)
let origin
let trigger
let unregister
let action = null

function open(target, event) {
  if (!target?.id || character.value) return
  trigger = event?.currentTarget || document.activeElement
  const rect = trigger?.getBoundingClientRect()
  origin = event?.detail > 0
    ? { x: event.clientX, y: event.clientY }
    : { x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2, y: rect ? rect.bottom : window.innerHeight / 2 }
  layer.value = nextModalLayer(document, 1200)
  avatarFailed.value = false
  character.value = target
  visible.value = true
}

function positionCard() {
  if (!card.value) return
  const { offsetWidth: width, offsetHeight: height } = card.value
  const { innerWidth, innerHeight } = window
  const gap = 12
  const maxLeft = innerWidth - width - gap
  const maxTop = innerHeight - height - gap
  const top = origin.y + gap <= maxTop ? origin.y + gap : origin.y - height - gap
  position.value = {
    left: `${Math.max(gap, Math.min(origin.x + gap, maxLeft))}px`,
    top: `${Math.max(gap, Math.min(top, maxTop))}px`,
  }
}

function onEnter() {
  if (!card.value) return
  positionCard()
  unregister = registerModal({
    panel: card.value,
    layer: () => layer.value,
    suspended: () => false,
    escape: () => choose(null),
  })
  window.addEventListener('resize', positionCard)
  card.value.focus({ preventScroll: true })
}

function releaseCard() {
  unregister?.()
  unregister = null
  window.removeEventListener('resize', positionCard)
}

function choose(nextAction) {
  if (!visible.value) return
  action = nextAction
  visible.value = false
}

function finishAction() {
  releaseCard()
  if (trigger?.isConnected && document.activeElement === document.body) trigger.focus({ preventScroll: true })
  trigger = null
  const id = character.value?.id
  const selectedAction = action
  character.value = null
  action = null
  if (!id) return

  switch (selectedAction) {
    case 'chat':
      router.push(`/chat/${id}`)
      break
    case 'moments':
      moments.resetFilters()
      moments.setFilter(id)
      router.push({ path: '/moments', query: { character_id: id } })
      break
    case 'profile':
      router.push({ path: `/chat/${id}`, query: { profile: '1' } })
      break
    case 'schedule':
      if (props.openSchedule) props.openSchedule(id)
      else router.push({ path: '/schedule', query: { character_id: id } })
      break
  }
}

onBeforeUnmount(releaseCard)
defineExpose({ open })
</script>

<style scoped>
.avatar-pop-layer {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}
.avatar-pop-card {
  position: fixed;
  width: 320px;
  max-width: calc(100vw - 24px);
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: 14px;
  background: var(--popover-bg);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  box-shadow: var(--shadow-lg);
  outline: none;
}
.avatar-pop-head { display: flex; align-items: center; gap: 12px; min-width: 0; }
.avatar-pop-avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
}
.avatar-pop-avatar img { width: 100%; height: 100%; object-fit: cover; }
.avatar-pop-fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: var(--accent);
  color: var(--on-accent);
  font-size: 17px;
  font-weight: 700;
  user-select: none;
}
.avatar-pop-info { min-width: 0; }
.avatar-pop-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-bright);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.avatar-pop-sub { margin-top: 3px; color: var(--text-secondary); font-size: 11px; }
.avatar-pop-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
.avatar-pop-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 44px;
  padding: 8px 4px;
  border: 1px solid rgba(var(--accent-rgb), 0.26);
  border-radius: 12px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  user-select: none;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}
.avatar-pop-btn:hover { background: var(--bg-tertiary); border-color: var(--accent); color: var(--accent); }
.avatar-pop-btn:active { transform: scale(0.97); }
.avatar-pop-btn svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.avatar-pop-enter-active, .avatar-pop-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.avatar-pop-enter-active .avatar-pop-card, .avatar-pop-leave-active .avatar-pop-card { transition: transform var(--dur-interaction) var(--ease-standard); }
.avatar-pop-enter-from, .avatar-pop-leave-to { opacity: 0; }
.avatar-pop-enter-from .avatar-pop-card, .avatar-pop-leave-to .avatar-pop-card { transform: translateY(-4px) scale(0.97); }
</style>
