<template>
  <main class="life-view" aria-label="生活轨迹">
    <header class="life-header">
      <div class="life-toolbar">
        <linshe-button variant="icon" tone="surface" aria-label="返回酒馆" @click="back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg>
        </linshe-button>
        <h1 class="journal-title">生活轨迹</h1>
        <linshe-button v-if="person" variant="link" size="sm" aria-label="查看日程" @click="goSchedule(person.id)">
          <span><span class="extra">查看</span>日程 ↗</span>
        </linshe-button>
        <div class="actions">
          <linshe-switch v-if="person" size="sm" :model-value="enabled(person)" :disabled="saving || !data"
            :on-text="person.schedule_enabled === 0 || person.life_tracks_available === false ? '已暂停' : '记录中'" off-text="已关闭"
            :aria-label="'记录' + person.display_name + '的生活轨迹'" @change="toggle" />
          <linshe-button variant="icon" tone="surface" size="lg" touch-target aria-label="刷新记录" title="刷新记录" :disabled="loading || saving" @click="reload()">
            <svg class="refresh" :class="{ spinning: loading && !silent }" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7" />
            </svg>
          </linshe-button>
          <linshe-button variant="ghost" aria-label="轨迹设置" title="轨迹设置" :disabled="!budget || saving" @click="settings = true">
            <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
              <path d="M3 5h3m4 0h11M3 12h11m4 0h3M3 19h5m4 0h9" />
              <circle cx="8" cy="5" r="2" /><circle cx="16" cy="12" r="2" /><circle cx="10" cy="19" r="2" />
            </svg>
            <span class="settings-label">{{ budget?.limit === 0 ? '已暂停' : '轨迹设置' }}</span>
          </linshe-button>
        </div>
      </div>
      <div class="life-people">
        <LifeJournalPeople :actors="orderedRoster" :selected="selected" @select="selectPerson" />
      </div>
    </header>
    <div class="desk" :aria-busy="loading">
      <Transition name="turn">
        <div v-if="failed" key="error" class="life-empty" role="alert">
          <p>{{ failed }}</p>
          <linshe-button size="sm" :loading="loading" @click="reload()">重试</linshe-button>
        </div>
        <LifeJournalCover v-else-if="data && person" :key="selected" :name="person.display_name" :page="data" v-model:calendar="calendar"
          :reading="reading" :since="since" :character-id="selected" :empty-title="emptyTitle" :empty-hint="emptyHint"
          :can-peek="data.available && enabled(person) && person.schedule_enabled !== 0"
          :pending="pending.has(selected)" :preview-active="preview.visible"
          @preview="view" @read="read" @month="month => load({ month })" @replay="replay"
          @peek="takePhoto" @latest="load()" />
        <section v-else-if="data && selected === 0" key="all" class="journal-scroll" tabindex="0" aria-label="大家的近况">
          <div class="journal-pages">
            <div v-if="!groups.length" class="life-empty">
              <TavernEntryIcon name="trail" />
              <strong>{{ emptyTitle }}</strong>
              <p>{{ emptyHint }}</p>
            </div>
            <section v-for="group in groups" :key="group.day" :data-day="group.day" class="life-day">
              <header class="day-heading">
                <h2><time :datetime="group.day">{{ group.day.slice(5).replace('-', '.') }}</time></h2>
                <div class="day-caption">
                  <strong>{{ group.day === data.day ? '今天' : group.day.slice(0, 4) + ' 年' }}</strong>
                  <span>{{ weekday(group.day) }}</span>
                </div>
                <span class="rule"></span>
                <svg class="postmark" width="126" height="76" viewBox="0 0 126 76" stroke="currentColor" fill="none" stroke-width="1.4" aria-hidden="true">
                  <path v-for="i in 4" :key="i" :d="'M2 ' + (16 + 7*i) + 'q9-5 17 0t17 0 17 0'" />
                  <g transform="rotate(12 86 38)">
                    <circle cx="86" cy="38" r="34"/><circle cx="86" cy="38" r="30" stroke-dasharray="1.5 2" />
                    <path d="M62 39l11-11 6 6 11-13 19 18ZM84 28l5 2 3-3 6 3M62 43h48M68 55h36" stroke-linejoin="round" />
                    <circle cx="76" cy="20" r="4"/>
                    <path d="M76 12v2m-8 6h2m12 0h2m-14-6 2 2m8 0 2-2M80 59h12" />
                    <text x="86" y="52" text-anchor="middle" fill="currentColor" stroke="none" font-family="Georgia, serif" font-size="8.5" font-weight="bold">{{ group.day.replaceAll('-', '.') }}</text>
                  </g>
                </svg>
              </header>
              <LifeJournalEntry
                v-for="(item, index) in group.items" :key="item.characterId" :item="item" :order="index"
                :replay="!!item.since" :schedule="item.day === data.day"
                @select="(id, first) => selectPerson(id, first, item.day)" @schedule="goSchedule" @preview="view"
              />
            </section>
            <div v-if="data?.next" class="life-more">
              <linshe-button :loading="loading" variant="ghost" @click="load({ before: data.next })">更早的记录</linshe-button>
            </div>
            <div v-else-if="groups.length" class="tail" aria-hidden="true">
              <svg width="35" height="24" viewBox="0 0 35 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M17 21q0-13 11-16c0 8-3 11-10 11m-1 4Q16 8 6 9q1 9 10 9"/>
              </svg>
            </div>
          </div>
        </section>
      </Transition>
      <span v-if="loading && !data && !failed" class="waiting" role="status">正在翻阅…</span>
    </div>
    <LifeJournalSettings v-if="budget" v-model="settings" :budget="budget" :enabled-count="enabledCount" :saving="saving" @save="setLimit" />
    <Teleport to="body">
      <div v-if="preview.visible" style="--vel-z-index: 14000">
        <ImageLightbox :visible="preview.visible" :imgs="preview.images" :index="preview.index"
          :show-delete="false" :show-regenerate="false" :show-upscale="false" @hide="preview.visible = false" />
      </div>
    </Teleport>
  </main>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getLifeTracks, peekSnapshot, setLifeTracksBudget, setLifeTracksEnabled } from '../api/index.js'
import { useChatStore } from '../stores/chat.js'
import { onEvent } from '../stores/unifiedStream.js'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import TavernEntryIcon from '../components/TavernEntryIcon.vue'
import LifeJournalCover from '../components/LifeJournalCover.vue'
import LifeJournalEntry from '../components/LifeJournalEntry.vue'
import LifeJournalPeople from '../components/LifeJournalPeople.vue'
import LifeJournalSettings from '../components/LifeJournalSettings.vue'

const router = useRouter()
const chat = useChatStore()
const toast = inject('toast', () => {})
const selected = ref(null)
const since = ref('')
const settings = ref(false)
const calendar = ref(false)
const data = ref(null)
const loading = ref(false)
const silent = ref(false)
const failed = ref('')
const saving = ref(false)
const preview = reactive({ visible: false, images: [], index: 0 })
const reading = ref('')
const budget = ref(null)
const roster = computed(() => [...chat.characters].sort((a, b) =>
  Number(!!b.pinned) - Number(!!a.pinned) || (a.display_name || '').localeCompare(b.display_name || '', 'zh-CN')
))
const characters = computed(() => new Map(roster.value.map(c => [c.id, c])))
const person = computed(() => characters.value.get(selected.value))
const enabled = c => Boolean(c.life_tracks_enabled ?? true)
const enabledCount = computed(() => roster.value.filter(enabled).length)
// 沿用大家手账的阅读顺序，切到个人时头像不重排，剩余角色按置顶、姓名排列。
const recentActors = ref([])
const orderedRoster = computed(() => {
  const rest = new Map(characters.value)
  const recent = []
  for (const id of recentActors.value) {
    if (rest.has(id)) recent.push(rest.get(id))
    rest.delete(id)
  }
  return [...recent, ...rest.values()]
})
const groups = computed(() => {
  const dates = new Map()
  for (const item of data.value?.items || []) {
    const actor = characters.value.get(item.characterId)
    if (!dates.has(item.day)) dates.set(item.day, { day: item.day, items: [] })
    dates.get(item.day).items.push({ ...item, person: actor, name: actor?.display_name || '角色' })
  }
  return [...dates.values()]
})
const weekday = day => '星期' + '日一二三四五六'[new Date(day + 'T12:00:00').getDay()]

const emptyTitle = computed(() => {
  if (!roster.value.length) return '还没有角色'
  if (!data.value?.available) return '生活轨迹已暂停'
  if (person.value && !enabled(person.value)) return '这位角色已关闭生活轨迹'
  if (person.value?.schedule_enabled === 0) return '这位角色已暂停生成日程'
  if (!enabledCount.value) return '所有角色都已关闭生活轨迹'
  return '还没有留下足迹'
})
const emptyHint = computed(() => {
  if (!roster.value.length) return '在酒馆招募角色后，就可以在这里翻阅他们的经历。'
  if (!data.value?.budget.limit) return '在轨迹设置里打开「记录大家的生活」，就能继续记录。'
  if (!data.value.available) return '请检查全局日程与生活轨迹开关。'
  if (person.value && !enabled(person.value)) return '打开右上角的开关，下次安排日程时就会继续记录。'
  if (!enabledCount.value) return '点选头像，就能单独开启这位角色的生活轨迹。'
  if (person.value?.schedule_enabled === 0) return '恢复自动日程后才能安排新活动。'
  return '生成日程时，角色会考虑接下来几天想做的事。'
})

const lastReaderKey = 'life-journal.last-character'
let sequence = 0
let awaitingRoster = false

function openJournal(page) {
  awaitingRoster = !characters.value.size
  recentActors.value = [...new Set(page.items.map(item => item.characterId))]
  let last
  try { last = Number(localStorage.getItem(lastReaderKey)) } catch { /* 隐私模式 */ }
  const id = characters.value.has(last) ? last : orderedRoster.value[0]?.id
  if (id) selectPerson(id)
  else {
    selected.value = 0
    data.value = page
  }
}

// 首次进入时角色列表和手账可能以任一顺序到达。
watch(characters, (actors, prev) => {
  if (!prev.size && actors.size && awaitingRoster && selected.value === 0 && data.value) openJournal(data.value)
  else if (selected.value && !actors.has(selected.value)) selectPerson(0)
})

function selectPerson(id, firstDay = '', day = '') {
  if (selected.value === id && !firstDay && !since.value && !day && !failed.value) return
  awaitingRoster = false
  if (id) {
    try { localStorage.setItem(lastReaderKey, String(id)) } catch { /* 隐私模式 */ }
  }
  selected.value = id
  since.value = firstDay
  reading.value = day
  data.value = null
  failed.value = ''
  load({ day, month: day.slice(0, 7) || 'latest' })
}

function read(day) {
  if (day.startsWith(data.value.month)) reading.value = day
  else load({ day, month: day.slice(0, 7) })
}

function replay(firstDay, day = reading.value) {
  load({ day, month: day.slice(0, 7) || data.value.month, track: firstDay })
}

function back() {
  if (window.history.state?.back?.split('?')[0] === '/tavern') router.back()
  else router.replace('/tavern')
}

function goSchedule(id) {
  router.push({ path: '/schedule', query: { character_id: id } })
}

function escape(event) {
  if (event.key !== 'Escape' || event.repeat || event.defaultPrevented || settings.value || preview.visible) return
  if (router.currentRoute.value.path !== '/tavern/life') return
  if (document.querySelector('[role="dialog"], .ls-select-dropdown, .mobile-scrim')) return
  if (selected.value && calendar.value) calendar.value = false
  else if (since.value) replay('')
  else back()
}

async function load({ before, month = 'latest', day = '', track = since.value, quiet = false } = {}) {
  const id = selected.value
  const token = ++sequence
  loading.value = true
  silent.value = quiet
  try {
    const page = await getLifeTracks(id, before, track, { month: id ? month : undefined })
    if (token !== sequence) return
    budget.value = page.budget
    failed.value = ''
    const disabled = new Set(page.disabled)
    for (const actor of chat.characters) {
      actor.life_tracks_available = page.available
      actor.life_tracks_enabled = disabled.has(actor.id) ? 0 : 1
    }
    if (id === null) return openJournal(page)
    if (before) page.items = [...data.value.items, ...page.items]
    if (id) {
      since.value = track
      const target = quiet ? reading.value : day
      reading.value = page.items.find(item => item.day === target)?.day || page.items[0]?.day || ''
    } else if (!before) {
      recentActors.value = [...new Set(page.items.map(item => item.characterId))]
    }
    data.value = page
  } catch (err) {
    if (token !== sequence) return
    if (!data.value) failed.value = err.message || '读取轨迹失败'
    else if (!quiet) toast(err.message || '读取轨迹失败', 'error')
  } finally {
    if (token === sequence) loading.value = false
  }
}

function reload(quiet = false) {
  return load({ month: data.value?.month, day: reading.value, quiet })
}

async function save(request) {
  if (saving.value) return
  saving.value = true
  try {
    await request()
    await reload()
    return true
  } catch (err) {
    toast(err.message || '保存失败', 'error')
    await reload()
  } finally { saving.value = false }
}

function toggle(value) {
  const actor = person.value
  if (!actor) return
  actor.life_tracks_enabled = Number(value)
  save(async () => {
    try { await setLifeTracksEnabled(actor.id, value) }
    catch (err) { actor.life_tracks_enabled = Number(!value); throw err }
  })
}

async function setLimit(limit, autoPhotos) {
  if (limit === budget.value.limit && autoPhotos === budget.value.photos?.enabled) return
  if (await save(() => setLifeTracksBudget(limit, autoPhotos))) {
    settings.value = false
    toast(limit ? '已保存轨迹设置' : '已暂停记录，已有经历和照片会保留', 'success')
  }
}

function view(images, index) {
  Object.assign(preview, { images, index, visible: true })
}

const pending = reactive(new Map())
function clearPending(id) {
  clearTimeout(pending.get(id))
  pending.delete(id)
}

async function takePhoto(item) {
  const id = item.characterId
  if (pending.has(id)) return
  pending.set(id, setTimeout(() => clearPending(id), 300000))
  try {
    await peekSnapshot(id, true, {
      lifeOnly: true, scheduleDate: item.day, startTime: item.start, endTime: item.end,
      activity: item.title, location: item.location, description: item.description,
    })
    if (pending.has(id)) toast('正在准备生活照，拍好后会贴进手账')
  } catch (err) {
    clearPending(id)
    toast(err.message || '暂时没能拍照', 'error')
  }
}

function refresh() {
  if (document.hidden || loading.value || saving.value || preview.visible || (!selected.value && data.value?.items.length > 30)) return
  reload(true)
}

const unsubscribe = [
  onEvent('life_tracks_changed', refresh),
  onEvent('schedule_changed', refresh),
  onEvent('schedule_peek_ready', event => {
    if (pending.has(event.character_id)) {
      clearPending(event.character_id)
      if (event.error) toast('这次没能拍到生活照', 'error')
    }
    if (!selected.value || selected.value === event.character_id) refresh()
  }),
]
let timer
onMounted(() => {
  load()
  timer = setInterval(refresh, 60000)
  window.addEventListener('keydown', escape, true)
  document.addEventListener('visibilitychange', refresh)
})
onBeforeUnmount(() => {
  ++sequence
  clearInterval(timer)
  pending.forEach(handle => clearTimeout(handle))
  window.removeEventListener('keydown', escape, true)
  document.removeEventListener('visibilitychange', refresh)
  unsubscribe.forEach(stop => stop())
})
</script>

<style scoped>
.life-view {
  --j-page: color-mix(in srgb, var(--tavern-surface) 74%, var(--bg-secondary));
  --j-ink: color-mix(in srgb, var(--tavern-ink) 82%, var(--sky-track));
  --j-muted: color-mix(in srgb, var(--tavern-muted) 77%, var(--j-ink));
  --j-red: color-mix(in srgb, var(--button-paper-hover) 85%, var(--accent-hover));
  --j-teal: color-mix(in srgb, var(--fun-teal) 40%, var(--j-ink));
  --j-night: color-mix(in srgb, var(--fun-blue) 50%, var(--j-ink));
  --j-sun: color-mix(in srgb, var(--fun-gold) 69%, var(--j-ink));
  --j-rule: color-mix(in srgb, var(--j-muted) 30%, transparent);
  --j-desk: color-mix(in srgb, var(--tavern-paper-line) 80%, var(--tavern-paper-center));
  --j-leaf: color-mix(in srgb, var(--tavern-surface) 46%, var(--tavern-paper-highlight));
  --j-script: 'Moon Stars Kai', KaiTi, STKaiti, serif;
  --gutter: clamp(14px, 3vw, 48px);
  position: absolute;
  inset: 0;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--j-ink);
  background: var(--j-page);
}
.life-view.page-enter-active, .life-view.page-leave-active { transition-duration: var(--dur-interaction); }
[data-theme="dark"] .life-view {
  --j-red: var(--tavern-coral);
  --j-desk: color-mix(in srgb, var(--tavern-paper-edge) 82%, var(--town-paper-ink));
  --j-leaf: var(--tavern-surface);
  --j-teal: color-mix(in srgb, var(--accent-3-light) 60%, var(--tavern-ink));
  --j-night: var(--sky-relation);
}

.life-header { position: relative; z-index: 2; box-shadow: 0 2px 7px var(--tavern-paper-shadow); }
.life-toolbar, .life-people { margin-inline: max(var(--gutter), (100% - 1160px) / 2); }
.life-toolbar { padding: 9px 0 4px; display: flex; align-items: center; gap: 12px; }

.journal-title { margin: 0; min-width: 0; white-space: nowrap; color: var(--j-ink); font-size: clamp(18px, 1.55vw, 23px); font-weight: 750; }
.actions { display: flex; align-items: center; gap: 12px; margin-left: auto; flex: none; }
.desk {
  flex: 1;
  min-height: 0;
  position: relative;
  container: desk / size;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: auto;
  background-color: var(--j-desk);
  background-image:
    repeating-linear-gradient(0deg, transparent 0 3px, color-mix(in srgb, var(--tavern-paper-highlight) 27%,transparent) 3px 4px),
    repeating-linear-gradient(90deg, transparent 0 3px, color-mix(in srgb, var(--tavern-paper-highlight) 24%,transparent) 3px 4px),
    radial-gradient(ellipse at top, color-mix(in srgb, var(--tavern-paper-center) 44%, transparent), transparent 80%);
}
.desk > * { grid-area: 1 / 1; }
.waiting { place-self: center; font: 500 22px var(--j-script); animation: reveal var(--dur-interaction) .25s backwards; }
@keyframes reveal { from { opacity: 0; } }
.journal-scroll {
  position: relative;
  min-height: 0;
  overflow: auto;
  background: radial-gradient(circle, color-mix(in srgb, var(--j-rule) 36%, transparent) .85px, transparent 1px) 0 0/16px 16px, var(--j-page);
  overscroll-behavior: contain;
  padding-inline: var(--gutter);
  scrollbar-color: var(--j-rule) transparent;
  scrollbar-width: thin;
}
.desk > .life-empty { background: var(--j-page); }
.journal-scroll:focus-visible { outline-offset: -3px; }
.journal-pages { min-height: 100%; max-width: 1060px; margin: auto; }
.day-heading, .day-caption, .tail { display: flex; align-items: center; }
.day-heading { gap: 16px; padding: 24px 0 8px; }
.day-heading h2 { font: italic bold clamp(40px, 3.7vw, 65px)/1 Georgia, serif; letter-spacing: -.05em; color: var(--j-red); }
.day-caption { flex-direction: column; align-items: flex-start; gap: 3px; font-size: var(--fs-sm); color: var(--j-muted); }
.day-caption strong { color: var(--j-ink); font-size: 16px; }
.rule { flex: 1; border-top: 1px solid var(--j-rule); position: relative; margin: 0 5px 0 8px; }
.rule::before, .rule::after { content: ''; position: absolute; width: 5px; height: 5px; background: var(--j-muted); top: -3px; transform: rotate(45deg); }
.rule::after { right: 0; }
.postmark { color: var(--j-red); opacity: .8; }
.life-more { padding: 20px 0 32px; text-align: center; }
.tail { color: var(--j-teal); justify-content: center; gap: 12px; padding: 16px 0 32px; }
.tail::before, .tail::after { content:''; width: 60px; border-top: 1px solid var(--j-rule); }
.life-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 30px 0; min-height: 100%; color: var(--j-muted); text-align: center; }
.life-empty svg { width: 60px; height: 60px; color: var(--j-teal); }
.life-empty strong { color: var(--j-ink); font-size: 21px; }
.life-empty p { margin: 0; font-size: var(--fs-md); line-height: 1.8; }
@media (prefers-reduced-motion: no-preference) {
  .journal-scroll { scroll-behavior: smooth; }
  .turn-enter-active, .turn-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard), transform var(--dur-interaction) var(--ease-out); }
  .turn-leave-active { pointer-events: none; }
  .turn-enter-from { opacity: 0; transform: translateX(12px); }
  .turn-leave-to { opacity: 0; transform: translateX(-8px); }
  .postmark { animation: post var(--dur-slow) var(--ease-out) .16s backwards; transform-origin: 68% 50%; }
  .refresh.spinning { animation: cel-spin .8s linear infinite; }
  @keyframes post { from { transform: scale(1.45) rotate(-10deg); opacity: 0; } 55% { opacity: 1; transform: scale(.95); } }
}

@media (max-height: 800px), (max-width: 840px) {
  .life-people :deep(.people) { --face-size: 40px; padding-block: 0 5px; }
  .life-toolbar { padding-block: 6px 2px; }
}
@media (max-width: 650px) {
  .actions, .life-toolbar { gap: 6px; }
  .extra, .settings-label { display:none; }
  .journal-title { font-size: 17px; }
  .postmark { width: 80px; }
}
@media (max-width: 420px) {
  .actions, .life-toolbar { gap: 2px; }
  .life-toolbar { margin-inline: 7px; }
  .journal-title { font-size: 15px; }
}
@media (max-width: 345px) {
  .actions :deep(.ls-switch__text) { display: none; }
}
</style>
