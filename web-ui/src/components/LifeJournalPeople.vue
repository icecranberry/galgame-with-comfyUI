<template>
  <nav class="people" aria-label="按角色翻阅手账" @wheel="pagePeopleOnWheel">
    <LifeJournalAvatar :active="!selected" @choose="choose" />
    <div class="lane">
      <div ref="strip" class="strip" :style="{ '--visible': visibleCount }" @scroll.passive="edges" @keydown="navigate">
        <LifeJournalAvatar v-for="(actor, index) in actors" :key="actor.id" :actor="actor"
          :active="selected === actor.id" :tabindex="index === tabStop ? 0 : -1"
          @choose="choose" />
      </div>
      <div v-if="hasPrevious" class="flip previous">
        <linshe-button variant="icon" size="sm" tone="surface" aria-label="上一组角色" @click="slide(-1)">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </linshe-button>
      </div>
      <div v-if="hasNext" class="flip next">
        <linshe-button variant="icon" size="sm" tone="surface" aria-label="下一组角色" @click="slide(1)">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>
        </linshe-button>
      </div>
    </div>
    <div class="find" role="button" tabindex="0" aria-label="找角色" aria-haspopup="dialog"
      @click="open = true" @keydown.enter.prevent="open = true" @keydown.space.prevent="open = true">
      <span class="grid-mark">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" />
          <rect x="14" y="14" width="7" height="7" rx="2" /><path d="M17.5 2 22 6.5 17.5 11 13 6.5Z" />
        </svg>
      </span>
      找角色
    </div>
  </nav>
  <linshe-modal v-model="open" title="选择角色" wide :transition-ms="300" @after-leave="query = ''">
    <template #header-extra>
      <span class="modal-header-stat">共 <b class="modal-header-stat-value">{{ matches.length }}</b> 位</span>
    </template>
    <template #body-header>
      <div class="search">
        <linshe-input v-model="query" placeholder="搜索角色名字" aria-label="搜索角色名字" @keydown.enter="pickFirst" />
        <linshe-button v-if="query" size="sm" variant="link" @click="query = ''">清空</linshe-button>
      </div>
    </template>
    <div ref="directory" class="directory">
      <LifeJournalAvatar v-if="!keyword" :active="!selected" @choose="choose" />
      <LifeJournalAvatar v-for="actor in matches" :key="actor.id" :actor="actor" :active="selected === actor.id" @choose="choose" />
      <p v-if="keyword && !matches.length" class="no-match" role="status">没找到这位角色，换个名字试试。</p>
    </div>
  </linshe-modal>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { pageOnWheel } from '../utils/horizontalScroll.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LifeJournalAvatar from './LifeJournalAvatar.vue'

const props = defineProps({ actors: { type: Array, required: true }, selected: Number })
const emit = defineEmits(['select'])
const open = ref(false)
const query = ref('')
const strip = ref(null)
const directory = ref(null)
const hasNext = ref(false)
const hasPrevious = ref(false)
const visibleCount = ref(7)
const keyword = computed(() => query.value.trim().toLocaleLowerCase())
const matches = computed(() => keyword.value ? props.actors.filter(actor =>
  [actor.display_name, actor.name].some(name => name?.toLocaleLowerCase().includes(keyword.value))
) : props.actors)
const tabStop = computed(() => Math.max(0, props.actors.findIndex(actor => actor.id === props.selected)))

function choose(id) {
  open.value = false
  emit('select', id)
  if (props.selected === id) reveal()
}
function pickFirst(event) {
  if (!event.isComposing && keyword.value && matches.value.length) choose(matches.value[0].id)
}
function edges() {
  const el = strip.value
  if (!el) return
  hasPrevious.value = el.scrollLeft > 2
  hasNext.value = el.scrollWidth - el.clientWidth - el.scrollLeft > 2
}
function slide(direction) {
  strip.value.scrollBy({ left: strip.value.clientWidth * direction })
}
const pagePeopleOnWheel = pageOnWheel(slide)

function navigate(event) {
  const el = strip.value
  const index = Array.prototype.indexOf.call(el.children, event.target)
  const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: el.childElementCount - 1 }[event.key]
  if (next == null) return
  event.preventDefault()
  el.children[next]?.focus()
}
function reveal() {
  const el = strip.value
  if (!el) return
  if (!props.selected) el.scrollTo({ left: 0 })
  else el.children[tabStop.value]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  edges()
}
watch([() => props.selected, tabStop], reveal, { flush: 'post' })
watch(keyword, () => directory.value?.parentElement?.scrollTo({ top: 0 }))
watch(open, async visible => {
  if (!visible) return
  await nextTick()
  directory.value?.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest' })
})
let observer
onMounted(() => {
  // 按可用宽度排满整组头像，翻组后两端都不会只露出半张脸。
  observer = new ResizeObserver(([entry]) => {
    const face = parseFloat(getComputedStyle(strip.value).getPropertyValue('--face-size'))
    visibleCount.value = Math.max(1, Math.floor(entry.contentRect.width / (face + 23)))
    nextTick(reveal)
  })
  observer.observe(strip.value)
  edges()
})
watch(() => props.actors.length, edges, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.people {
  --face-size: 46px;
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr) 58px;
  gap: 20px;
  align-items: center;
  padding-block: 3px 12px;
  border-bottom: 1px solid var(--j-rule);
}
.lane { position: relative; min-width: 0; }
.strip {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(100% / var(--visible));
  padding-block: 4px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.strip::-webkit-scrollbar { display: none; }
.strip > * { scroll-snap-align: start; }
.strip > *:focus-visible { outline-offset: -2px; }
.flip { position: absolute; top: calc(var(--face-size) / 2 + 9px); z-index: 1; }
.previous { left: 0; transform: translate(-68%, -50%); }
.next { right: 0; transform: translate(68%, -50%); }
.find {
  display: grid;
  justify-items: center;
  gap: 7px;
  padding: 5px 0 2px;
  cursor: pointer;
  text-align: center;
  color: var(--j-muted);
  font-size: var(--fs-sm);
  font-weight: 550;
  line-height: 1.5;
}
.grid-mark {
  display: grid;
  place-items: center;
  width: var(--face-size);
  height: var(--face-size);
  border: 1.5px dashed currentColor;
  border-radius: 50%;
  color: var(--j-teal);
  transition: transform var(--dur-interaction) var(--ease-spring);
}
.find:hover .grid-mark { transform: rotate(7deg); }
.find:active .grid-mark { transform: scale(.94); }
.search { display: flex; gap: 12px; align-items: center; padding: 14px 18px 0; }
.directory {
  --face-size: 60px;
  display: grid;
  gap: 16px 8px;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  align-content: start;
  /* 筛到一位角色时也保留同样的翻阅空间，搜索框不会跟着弹窗上下跳动。 */
  min-height: max(150px, 90dvh - 170px);
}
.no-match { margin: 0; padding-block: 3em; text-align: center; grid-column: 1/-1; color: var(--text-secondary); font-size: var(--fs-md); line-height: 1.7; }
@media (max-width: 640px), (max-height: 510px) {
  .people { --face-size: 40px; grid-template-columns: 46px minmax(0, 1fr) 46px; padding-block: 0 5px; }
  .directory { --face-size: 50px; grid-template-columns: repeat(auto-fill, minmax(68px, 1fr)); gap: 10px 4px; }
  .search { padding: 12px 12px 0; }
}
@media (max-width: 767px) {
  .directory { min-height: max(150px, 100dvh - 170px); }
}
@media (pointer: coarse) {
  .people { gap: 4px; }
  .flip { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .strip { scroll-behavior: smooth; }
}
</style>
