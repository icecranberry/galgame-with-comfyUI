<template>
  <Transition name="meetup" mode="out-in">
    <section v-if="first" :key="first.id" class="meetup-strip" :class="{ 'on-schedule': schedule }" aria-label="赴约">
      <svg class="pin" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" />
      </svg>
      <div class="summary" aria-live="polite">
        <strong>{{ label(first) }} · {{ schedule ? first.characterName + ' · ' : '' }}{{ first.title }}</strong>
        <span>{{ when(first) }}{{ place(first) }}</span>
      </div>
      <linshe-button v-if="first.actions.includes('arrive')" size="sm" :disabled="busy" @click="act(first, 'arrive')">我到了</linshe-button>
      <linshe-button size="sm" variant="ghost" @click="open = true">赴约卡{{ cards.length > 1 ? ' ' + cards.length : '' }}</linshe-button>
    </section>
  </Transition>

  <linshe-modal v-model="open" @after-leave="afterLeave" :title="schedule ? '我的约定' : '和' + (characterName || first?.characterName || '角色') + '的约定'">
    <p v-if="!cards.length" class="hint">暂无约定</p>
    <TransitionGroup name="meetup" tag="div">
      <article v-for="card in cards" :key="card.id" class="meetup-detail">
        <header>
          <strong>{{ schedule ? card.characterName + ' · ' : '' }}{{ card.title }}</strong>
          <span>{{ label(card) }}</span>
        </header>
        <p class="hint">{{ when(card) }}{{ place(card) }}</p>
        <p v-if="card.note" class="note">{{ card.note }}</p>
        <p v-if="card.phase === 'met' && card.share === 'undecided' && !card.actions.includes('share')" class="hint">朋友圈已关闭</p>
        <Transition name="meetup" mode="out-in">
          <div v-if="draft?.id === card.id && card.actions.includes(draft.action)" key="confirm">
            <div v-if="draft.action === 'reschedule'" class="time-fields">
              <label>日期<linshe-input v-model="draft.date" type="date" :min="data.today" :max="data.lastDate" /></label>
              <label>开始时间<linshe-input v-model="draft.start" type="time" /></label>
            </div>
            <p v-else class="hint">{{ draft.action === 'cancel' ? '取消这次约定？' : '生成一张合照，由' + card.characterName + '发到朋友圈？' }}</p>
            <div class="choices">
              <linshe-button size="sm" variant="ghost" :disabled="busy" @click="draft = null">返回</linshe-button>
              <linshe-button size="sm" :variant="draft.action === 'cancel' ? 'danger' : 'primary'" :loading="busy" @click="act(card, draft.action)">
                {{ draft.action === 'reschedule' ? '确认改期' : draft.action === 'cancel' ? '确认取消' : '同框并发布' }}
              </linshe-button>
            </div>
          </div>
          <div v-else :key="card.phase + card.share" class="choices">
            <linshe-button
              v-for="action in card.actions" :key="action" size="sm" :disabled="busy"
              :variant="['cancel','reschedule'].includes(action) ? 'ghost' : 'secondary'" @click="choose(card, action)"
            >
              {{ action === 'private' && card.share === 'generating' ? '停止分享' : buttons[action] }}
            </linshe-button>
            <linshe-button
              v-if="card.phase === 'met'" size="sm" :disabled="busy"
              @click="go({ path: '/chat/' + card.characterId, query: { keepsake: 'meetup.' + card.id } })"
            >
              纪念票根
            </linshe-button>
            <linshe-button v-if="card.phase === 'met'" size="sm" :disabled="busy" @click="photo(card)">合照存相册</linshe-button>
            <linshe-button v-if="card.eventId" size="sm" @click="go('/events?event=' + card.eventId)">继续奇遇</linshe-button>
            <linshe-button v-if="schedule" size="sm" variant="link" @click="go('/chat/' + card.characterId)">去私聊</linshe-button>
          </div>
        </Transition>
      </article>
    </TransitionGroup>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { request } from '../../api/index.js'
import { onEvent } from '../../stores/unifiedStream.js'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheModal from '../ui/LinsheModal.vue'

const props = defineProps({ characterId: [String, Number], characterName: String, schedule: Boolean })
const toast = inject('toast')
const router = useRouter()
const data = ref({ cards: [] })
const open = ref(false)
const draft = ref(null)
const busy = ref(false)
async function photo(card) {
  if (busy.value) return
  busy.value = true
  try {
    toast?.('正在生成赴约合照', 'info')
    await request('/meetups/' + card.id + '/photo', { method: 'POST', body: { characterId: card.characterId } })
    toast?.('合照已存入相册，仅自己可见', 'success')
  } catch (error) { toast?.(error.message, 'error') }
  finally { busy.value = false }
}
const phases = { tentative: '暂定', planned: '已约好', waiting: '正在等你', traveling: '在路上', met: '已见面', missed: '未见面', cancelled: '已取消' }
const sharing = { generating: '合照生成中', posted: '同框已发布', failed: '分享未成功', private: '已见面 · 未公开' }
const buttons = { arrive: '我到了', travel: '我在路上', reschedule: '改期', cancel: '取消约定', share: '同框发朋友圈', retry: '重新分享', private: '不公开' }
const label = card => sharing[card.share] || phases[card.phase]
const when = card => (card.date === data.value.today ? '今天' : card.date.slice(5)) + ' ' + card.start + '–' + card.end
const place = card => card.location && card.location !== '未知' ? ' · ' + card.location : ''
function rank(card) {
  if (['waiting', 'traveling'].includes(card.phase)) return 0
  if (card.phase === 'met' && card.actions.length) return 1
  if (['planned', 'tentative'].includes(card.phase)) return 2
  return 3
}
const cards = computed(() => [...data.value.cards].sort((a, b) => rank(a) - rank(b)))
const first = computed(() => cards.value[0])

let destination
function go(path) {
  destination = path
  open.value = false
}
function afterLeave() {
  draft.value = null
  if (destination) router.push(destination)
  destination = null
}
function choose(card, action) {
  if (['cancel', 'reschedule', 'share', 'retry'].includes(action)) {
    draft.value = { id: card.id, action, start: card.start, date: card.date < data.value.today ? data.value.today : card.date }
  } else act(card, action)
}
async function act(card, action) {
  if (busy.value) return
  busy.value = true
  const { start, date } = draft.value || {}
  try {
    await request('/meetups/' + encodeURIComponent(card.id), {
      method: 'POST', body: { action, characterId: card.characterId, ...(action === 'reschedule' ? { start, date } : {}) },
    })
    if (draft.value?.id === card.id) draft.value = null
    if (action === 'arrive' && (props.schedule || Number(props.characterId) === card.characterId)) open.value = true
    if (action === 'reschedule') toast?.('已更新约定时间', 'success')
  } catch (error) {
    toast?.(error.message || '更新约定失败', 'error')
  } finally {
    busy.value = false
    refresh()
  }
}

let controller, timer, disposed = false
const unsubscribe = []
async function refresh() {
  if (disposed || document.hidden || (!props.schedule && !props.characterId)) return
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller
  const query = props.schedule ? '' : '?characterId=' + encodeURIComponent(props.characterId)
  try {
    const result = await request('/meetups' + query, { signal, cache: 'no-store' })
    if (!signal.aborted) data.value = result
  } catch (error) {
    if (!signal.aborted && open.value) toast?.(error.message, 'error')
  }
}
watch(() => props.characterId, () => {
  controller?.abort()
  open.value = false
  draft.value = null
  data.value = { cards: [] }
  refresh()
})
watch(open, visible => { if (visible) refresh() })
onMounted(() => {
  refresh()
  for (const type of ['schedule_changed', 'schedule_state_change', 'proactive_message', 'new_event']) {
    unsubscribe.push(onEvent(type, event => {
      if (props.schedule || Number(event.character_id) === Number(props.characterId)) refresh()
    }))
  }
  timer = setInterval(refresh, 30000)
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  disposed = true
  controller?.abort()
  clearInterval(timer)
  unsubscribe.forEach(off => off())
  document.removeEventListener('visibilitychange', refresh)
})
</script>

<style scoped>
.meetup-strip {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  flex: none;
  min-width: 0;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  border-bottom: 1px solid var(--glass-border);
  color: var(--text-primary);
}
.on-schedule { grid-column: 1 / -1; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
.pin, .meetup-detail header span { color: var(--accent); flex: none; }
.summary { flex: 1; min-width: 0; display: grid; gap: 2px; font-size: var(--fs-sm); }
.summary > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.summary span { color: var(--text-secondary); font-size: var(--fs-xs); font-variant-numeric: tabular-nums; }
.meetup-detail { padding: 12px 0; overflow-wrap: anywhere; color: var(--text-primary); }
.meetup-detail + .meetup-detail { border-top: 1px solid var(--border); }
.meetup-detail header, .choices, .time-fields { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.meetup-detail header { justify-content: space-between; font-size: var(--fs-md); }
.meetup-detail header span { font-weight: 700; font-size: var(--fs-sm); }
.hint, .note, .time-fields { color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.6; margin: 6px 0 0; }
.note { color: var(--text-primary); background: var(--bg-sunken); padding: 8px 12px; border-radius: var(--radius-md); }
.choices:not(:empty) { margin-top: 12px; }
.time-fields label { display: grid; gap: 4px; flex: 1 1 134px; min-width: 0; }
.meetup-enter-active, .meetup-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.meetup-enter-from, .meetup-leave-to { opacity: 0; }
@media (max-width: 420px) {
  .meetup-strip { gap: 4px; padding-inline: 10px; }
  .pin { display: none; }
}
</style>
