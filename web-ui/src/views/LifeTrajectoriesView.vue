<template>
  <main class="life-view" aria-label="生活轨迹">
    <header class="life-header">
      <div class="life-toolbar">
        <linshe-button variant="icon" tone="surface" aria-label="返回酒馆" @click="back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg>
        </linshe-button>
        <h1 class="journal-title">生活轨迹</h1>
        <div class="actions">
          <linshe-button variant="ghost" aria-label="轨迹设置" title="轨迹设置" :disabled="!budget || saving" @click="settings = true">
            <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
              <path d="M3 5h3m4 0h11M3 12h11m4 0h3M3 19h5m4 0h9" />
              <circle cx="8" cy="5" r="2" /><circle cx="16" cy="12" r="2" /><circle cx="10" cy="19" r="2" />
            </svg>
            <span>{{ budget?.limit === 0 ? '已暂停' : '轨迹设置' }}</span>
          </linshe-button>
        </div>
      </div>
      <div class="life-people">
        <LifeJournalPeople :actors="roster" :selected="switchingTo ?? selected" @select="selectPerson" />
      </div>
    </header>
    <div ref="desk" class="desk" :aria-busy="loading" :style="{ '--open-at': openAt }">
      <Transition :name="transitionName" @before-leave="beginLeave"
        @after-leave="finishLeave" @leave-cancelled="finishLeave">
        <div v-if="failed" key="error" class="life-empty" role="alert">
          <p>{{ failed }}</p>
          <linshe-button size="sm" :loading="loading" @click="reload()">重试</linshe-button>
        </div>
        <LifeJournalCover v-else-if="data && person" :key="selected" :name="person.display_name" :page="data" v-model:calendar="calendar"
          :reading="reading" :character-id="selected" :empty-title="emptyTitle" :empty-hint="emptyHint"
          :can-peek="data.available && enabled(person) && person.schedule_enabled !== 0"
          :pending="pending.has(selected)" :preview-active="preview.visible"
          @preview="view" @read="read" @month="turnMonth" @flip="step => playSound('page', step)"
          @peek="takePhoto" />
        <section v-else-if="data && selected === 0" key="all" class="journal-scroll" tabindex="0" aria-label="大家的近况">
          <div class="journal-pages">
            <div v-if="!entries.length && !data.next" class="life-empty">
              <TavernEntryIcon name="trail" />
              <strong>{{ emptyTitle }}</strong>
              <p>{{ emptyHint }}</p>
            </div>
            <LifeJournalEntry v-for="({ item, prior }, index) in entries" :key="entryKey(item)"
              :item="item" :prior="prior" :order="index" :today="data.day"
              @select="selectPerson" @preview="view" />
            <div v-if="data.next" class="life-more">
              <linshe-button :loading="loading" variant="ghost" @click="load({ before: data.next })">更早的记录</linshe-button>
            </div>
            <div v-else-if="entries.length" class="tail" aria-hidden="true">
              <svg width="35" height="24" viewBox="0 0 35 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M17 21q0-13 11-16c0 8-3 11-10 11m-1 4Q16 8 6 9q1 9 10 9"/>
              </svg>
            </div>
          </div>
        </section>
      </Transition>
      <span v-if="loading && !data && !failed" class="waiting" role="status">正在翻阅…</span>
    </div>
    <LifeJournalSettings v-if="budget" v-model="settings" :budget="budget" :saving="saving" @save="saveSettings" />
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
import { getLifeTracks, markLifeTracksRead, peekSnapshot, setLifeTracksBudget } from '../api/index.js'
import { useChatStore } from '../stores/chat.js'
import { onEvent } from '../stores/unifiedStream.js'
import { sortCharactersByName } from '../utils/characterNameOrder.js'
import { useLifeJournalSounds } from '../composables/useLifeJournalSounds.js'
import LinsheButton from '../components/ui/LinsheButton.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import TavernEntryIcon from '../components/TavernEntryIcon.vue'
import LifeJournalCover from '../components/LifeJournalCover.vue'
import LifeJournalEntry from '../components/LifeJournalEntry.vue'
import LifeJournalPeople from '../components/LifeJournalPeople.vue'
import LifeJournalSettings from '../components/LifeJournalSettings.vue'

const router = useRouter()
const chat = useChatStore()
const toast = inject('toast', () => {})
const selected = ref(0)
const desk = ref(null)
const switchingTo = ref(null)
const openAt = ref(null)
const transitionName = ref('turn')
const { prepareSound, playSound } = useLifeJournalSounds()
const settings = ref(false)
const calendar = ref(false)
const data = ref(null)
const loading = ref(false)
const failed = ref('')
const saving = ref(false)
const preview = reactive({ visible: false, images: [], index: 0 })
const reading = ref('')
const budget = ref(null)
const roster = computed(() => sortCharactersByName(chat.characters))
const characters = computed(() => new Map(roster.value.map(c => [c.id, c])))
const person = computed(() => characters.value.get(selected.value))
const enabled = c => Boolean(c.life_tracks_enabled ?? true)
const enabledCount = computed(() => roster.value.filter(enabled).length)
const entryKey = (item, day = item.day) => item.characterId + ':' + day

// 接口按时间倒序。只有同角色、同一起日、服务端明确关联的前篇才随本篇展示。
const entries = computed(() => {
  if (selected.value || !data.value) return []
  const { items, previousItems = [] } = data.value
  const records = new Map([...previousItems, ...items].map(item => [entryKey(item), item]))
  const shown = new Set()
  const rows = []
  for (const item of items) {
    if (shown.has(entryKey(item))) continue
    const actor = characters.value.get(item.characterId)
    const name = actor?.display_name || actor?.name || '角色'
    const previous = item.previousDay && item.previousDay < item.day && records.get(entryKey(item, item.previousDay))
    const prior = previous?.phase === 'past' && (previous.since || previous.day) === item.since
      ? { ...previous, name } : null
    if (prior) shown.add(entryKey(prior))
    rows.push({ item: { ...item, person: actor, name }, prior })
  }
  return rows
})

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
  if (person.value && !enabled(person.value)) return '在角色详情里开启「生活轨迹」，下次安排日程时就会继续记录。'
  if (!enabledCount.value) return '在角色详情里开启「生活轨迹」后，就能继续记录。'
  if (person.value?.schedule_enabled === 0) return '恢复自动日程后才能安排新活动。'
  return '生活照拍好后，对应的轨迹就会出现在这里。'
})

let sequence = 0
let leaving, releaseLeave

// 连点时可以同时取下一本的数据，但桌面只容纳一进一出两本。
function beginLeave(el) {
  el.inert = true
  leaving = new Promise(resolve => { releaseLeave = resolve })
}
function finishLeave() {
  releaseLeave?.()
  leaving = releaseLeave = null
}

watch(characters, actors => {
  const id = switchingTo.value ?? selected.value
  if (id && !actors.has(id)) selectPerson(0)
})

function openingOrigin() {
  const trigger = document.activeElement?.closest('[role="button"]')
  if (!trigger || !desk.value) return '50% 0%'
  const source = (trigger.querySelector('.portrait') || trigger).getBoundingClientRect()
  const area = desk.value.getBoundingClientRect()
  const percent = fraction => Math.min(100, Math.max(0, fraction * 100)) + '%'
  return percent((source.left + source.width / 2 - area.left) / area.width)
    + ' ' + percent((source.top + source.height / 2 - area.top) / area.height)
}

function selectPerson(id, day = '') {
  if (switchingTo.value !== null && id === selected.value && !day) {
    ++sequence
    switchingTo.value = null
    loading.value = false
    return
  }
  if (selected.value === id && !day && !failed.value) return
  if (!day && id === switchingTo.value) return
  const month = day.slice(0, 7) || 'latest'
  // 先切换头像高亮，目标就绪后再交接，等待时保留整本手账及阅读位置。
  if (data.value && id !== selected.value && (!selected.value || person.value)) {
    prepareSound()
    let origin = null
    if (!selected.value) origin = openingOrigin()
    else if (!id) origin = openAt.value || openingOrigin()
    switchingTo.value = id
    load({ id, day, month, origin })
    return
  }
  switchingTo.value = null
  transitionName.value = 'turn'
  openAt.value = null
  selected.value = id
  reading.value = day
  data.value = null
  failed.value = ''
  load({ day, month })
}

function switchJournal(id, origin) {
  if (id && selected.value) {
    // 即使从「找角色」跳转也按头像栏的全量顺序决定左右。
    const position = actorId => roster.value.findIndex(actor => actor.id === actorId)
    const step = position(id) > position(selected.value) ? 1 : -1
    transitionName.value = step > 0 ? 'slide-next' : 'slide-prev'
    playSound('slide', step)
  } else {
    transitionName.value = 'journal'
    playSound(id ? 'open' : 'close')
  }
  openAt.value = origin
  selected.value = id
  if (!id) reading.value = ''
}

function read(day) {
  if (day === reading.value) return
  if (!day.startsWith(data.value.month)) return turnMonth(day.slice(0, 7), day)
  playSound('page', day > reading.value ? 1 : -1)
  reading.value = day
}

function turnMonth(month, day = '') {
  if (switchingTo.value !== null) return
  prepareSound()
  load({ month, day, pageTurn: true })
}

function back() {
  if (window.history.state?.back?.split('?')[0] === '/tavern') router.back()
  else router.replace('/tavern')
}

function escape(event) {
  if (event.key !== 'Escape' || event.repeat || event.defaultPrevented || settings.value || preview.visible) return
  if (router.currentRoute.value.path !== '/tavern/life') return
  if (document.querySelector('[role="dialog"], .ls-select-dropdown, .mobile-scrim')) return
  if (switchingTo.value !== null) selectPerson(selected.value)
  else if (selected.value && calendar.value) calendar.value = false
  else back()
}

async function load({ id = selected.value, origin, before, month = 'latest', day = '', quiet = false, pageTurn = false } = {}) {
  const token = ++sequence
  loading.value = true
  try {
    let page = await getLifeTracks(id, before, null, { month: id ? month : undefined })
    if (token === sequence && id === switchingTo.value && leaving) await leaving
    if (token !== sequence) return
    if (before) {
      // 跨页带回的前篇已完整展示。若整页都是这些前篇，继续取到第一条新记录。
      const shown = new Set(entries.value.filter(row => row.prior).map(row => entryKey(row.prior)))
      const items = [...data.value.items]
      const previousItems = [...(data.value.previousItems || [])]
      while (true) {
        items.push(...page.items)
        if (page.previousItems) previousItems.push(...page.previousItems)
        if (!page.next || page.items.some(item => !shown.has(entryKey(item)))) break
        page = await getLifeTracks(id, page.next)
        if (token !== sequence) return
      }
      Object.assign(page, { items, previousItems, paginated: true })
    } else if (quiet && !id && data.value?.paginated) {
      // 新照片可能属于较早的活动。刷新到原来的阅读边界，保留已展开的记录和首页已读时间。
      const oldest = data.value.next && data.value.items.at(-1)
      const items = [], previousItems = []
      let part = page
      while (true) {
        if (part.previousItems) previousItems.push(...part.previousItems)
        const end = oldest ? part.items.findIndex(item => entryKey(item) === entryKey(oldest)) : -1
        if (end >= 0 && end < part.items.length - 1) {
          // 游标外的记录仍可作为直接前篇展示。
          items.push(...part.items.slice(0, end + 1))
          previousItems.push(...part.items.slice(end + 1))
          page.next = data.value.next
          break
        }
        items.push(...part.items)
        page.next = part.next
        if (!part.next || end >= 0 || (oldest && part.items.at(-1)?.day < oldest.day)) break
        part = await getLifeTracks(id, part.next)
        if (token !== sequence) return
      }
      Object.assign(page, { items, previousItems, paginated: true })
    }
    budget.value = page.budget
    failed.value = ''
    const disabled = new Set(page.disabled)
    for (const actor of chat.characters) {
      actor.life_tracks_available = page.available
      actor.life_tracks_enabled = disabled.has(actor.id) ? 0 : 1
    }
    if (id === switchingTo.value) switchJournal(id, origin)
    else if (pageTurn && page.month !== data.value.month) playSound('page', page.month > data.value.month ? 1 : -1)
    if (id) {
      const target = quiet ? reading.value : day
      reading.value = page.items.find(item => item.day === target)?.day || page.items[0]?.day || ''
    }
    data.value = page
    if (!id && !before && page.unreadThrough && !document.hidden && router.currentRoute.value.path === '/tavern/life') {
      void markLifeTracksRead(page.unreadThrough).catch(() => { /* 下次刷新时重试，不影响阅读。 */ })
    }
  } catch (err) {
    if (token !== sequence) return
    if (!data.value) failed.value = err.message || '读取轨迹失败'
    else if (!quiet) toast(err.message || '读取轨迹失败', 'error')
  } finally {
    if (token === sequence) {
      loading.value = false
      switchingTo.value = null
    }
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

async function saveSettings(limit) {
  if (!await save(() => setLifeTracksBudget(limit))) return
  settings.value = false
  toast(!limit ? '已暂停记录，已有经历和照片会保留' : '已保存轨迹设置', 'success')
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

let photoChanged = false
function refresh() {
  if (document.hidden || loading.value || saving.value || preview.visible) return
  if (data.value?.paginated && !photoChanged) return
  photoChanged = false
  reload(true)
}

watch([loading, saving, () => preview.visible], () => {
  if (photoChanged) refresh()
})

const unsubscribe = [
  onEvent('life_tracks_changed', event => {
    if (event?.readThrough) return
    if (event?.character_id) photoChanged = true
    refresh()
  }),
  onEvent('schedule_changed', refresh),
  onEvent('schedule_peek_ready', event => {
    if (pending.has(event.character_id)) {
      clearPending(event.character_id)
      if (event.error) toast('这次没能拍到生活照', 'error')
    }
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
  finishLeave()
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
.actions { margin-left: auto; flex: none; }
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
  --j-script: KaiTi, STKaiti, 'Kaiti SC', 'Moon Stars Kai', serif;
  position: relative;
  min-height: 0;
  overflow: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable both-edges;
  background: radial-gradient(circle, color-mix(in srgb, var(--j-rule) 36%, transparent) .85px, transparent 1px) 0 0/16px 16px, var(--j-page);
  overscroll-behavior: contain;
  padding-inline: var(--gutter);
  scrollbar-color: var(--j-rule) transparent;
  scrollbar-width: thin;
}
.desk > .life-empty { background: var(--j-page); }
[data-theme="dark"] .journal-scroll { --j-ink: var(--tavern-ink); }
.journal-scroll:focus-visible { outline-offset: -3px; }
.journal-pages { min-height: 100%; max-width: 1120px; margin: auto; padding-block: 4px 12px; }
.life-more { padding: 20px 0 32px; text-align: center; }
.tail { display: flex; align-items: center; color: var(--j-teal); justify-content: center; gap: 12px; padding: 16px 0 32px; }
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
  .journal-scroll:is(.journal-leave-active, .journal-enter-active) {
    transform-origin: var(--open-at);
    animation: withdraw var(--dur-interaction) var(--ease-standard) both;
  }
  .journal-scroll.journal-enter-active {
    /* 窄屏月历可能撑高桌面，合册时让列表始终贴住可见区域。 */
    position: sticky;
    top: 0;
    animation-direction: reverse;
  }
  .journal-leave-active { pointer-events: none; }
  @keyframes withdraw {
    60%, 100% { opacity: 0; transform: scale(.945); }
  }
  /* 两本书一起平移，始终为外侧的翻页签留出间隙。 */
  .desk:has(> .slide-next-enter-active, > .slide-prev-enter-active) { overflow-x: hidden; }
  .slide-next-enter-active, .slide-prev-leave-active { --travel: calc(100% + 48px); }
  .slide-prev-enter-active, .slide-next-leave-active { --travel: calc(-100% - 48px); }
  .slide-next-enter-active, .slide-prev-enter-active {
    animation: slide-in var(--dur-interaction) var(--ease-standard) both;
  }
  .slide-next-leave-active, .slide-prev-leave-active {
    animation: slide-out var(--dur-interaction) var(--ease-standard) both;
  }
  @keyframes slide-in {
    from { transform: translateX(var(--travel)) scale(.96); opacity: 0; }
    42% { opacity: 1; }
    to { transform: translateX(0) scale(1); }
  }
  @keyframes slide-out {
    from { transform: translateX(0) scale(1); }
    58% { opacity: 1; }
    to { transform: translateX(var(--travel)) scale(.96); opacity: 0; }
  }
}

@container desk (max-width: 730px) {
  .journal-pages { max-width: 562px; }
  .journal-scroll { padding-inline: 14px; scrollbar-gutter: auto; }
}
@media (max-height: 800px), (max-width: 840px) {
  .life-people :deep(.people) { --face-size: 40px; padding-block: 0 5px; }
  .life-toolbar { padding-block: 6px 2px; }
}
@media (max-width: 650px) {
  .life-toolbar { gap: 6px; }
  .journal-title { font-size: 17px; }
}
@media (max-width: 420px) {
  .life-toolbar { gap: 2px; }
  .life-toolbar { margin-inline: 7px; }
  .journal-title { font-size: 15px; }
}
</style>
