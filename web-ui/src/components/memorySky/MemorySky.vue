<template>
  <linshe-modal
    v-model="open"
    full
    full-height
    title="记忆星空"
    body-class="modal-workspace-body"
    :transition-ms="300"
    :suspended="photos.length > 0"
    @after-leave="emit('update:modelValue', false)"
  >
    <template #title-icon>
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-linejoin="round">
        <path d="m10 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 2v6m-3-3h6m-3 12v4m-2-2h4" />
      </svg>
    </template>
    <template #header-extra>
      <span v-if="data && !owner" class="modal-header-stat">
        <span class="modal-header-stat-value">{{ rows.length }}</span>颗主星
      </span>
      <span v-if="data" class="modal-header-stat">
        <span class="modal-header-stat-value">{{ recordCount }}</span>条记录
      </span>
    </template>
    <div class="observatory">
      <section class="viewport" aria-label="记忆星图">
        <div class="map">
          <canvas
            ref="canvas"
            aria-label="点头像或名字进入星系，点中心头像返回。拖动旋转，放大后拖动平移，滚轮或双指缩放。也可在目录中选择。"
          />
          <Transition name="sky-fade">
            <div v-if="!data || !rows.length" class="void">
              <span>
                {{
                  !data
                    ? failure
                      ? '暂时无法读取记忆'
                      : '正在展开星图…'
                    : !data.items.length
                      ? '有了聊天记忆或可读信件，星星就会在这里亮起。'
                      : '这个范围内还没有记录'
                }}
              </span>
              <linshe-button v-if="failure" size="sm" @click="refresh">重试</linshe-button>
              <linshe-button v-else-if="owner && !query && !kind && allTime" size="sm" @click="choose('')">
                查看全部星系
              </linshe-button>
              <linshe-button v-else-if="data?.items.length" size="sm" @click="clear">清除筛选</linshe-button>
            </div>
          </Transition>
        </div>
        <div v-if="data?.items.length" class="map-bar">
          <div class="key-stack">
            <Transition name="sky-fade">
              <div :key="owner ? 'orbit' : 'sky'" class="map-key">
                <template v-if="!owner">
                  <span><i class="line"></i>角色关系</span>
                  <span><i class="line dotted"></i>群成员</span>
                </template>
                <template v-else>
                  <span v-for="t in visibleTypes" :key="t.label">
                    <i :style="{ '--dot': t.color }"></i>{{ t.label }}
                  </span>
                  <span v-if="hasPromiseLine"><i class="line gold"></i>约定线索</span>
                </template>
              </div>
            </Transition>
          </div>
          <div class="lens">
            <linshe-button
              variant="icon"
              touch-target
              :hover-motion="false"
              aria-label="放大星图"
              @click="scene?.magnify(1.23)"
            >
              <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
            </linshe-button>
            <linshe-button
              variant="icon"
              touch-target
              :hover-motion="false"
              aria-label="缩小星图"
              @click="scene?.magnify(0.81)"
            >
              <svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>
            </linshe-button>
            <linshe-button
              variant="icon"
              touch-target
              :hover-motion="false"
              aria-label="复位星图"
              @click="scene?.reset()"
            >
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="7" />
                <path d="M12 2v5m0 10v5M2 12h5m10 0h5" />
              </svg>
            </linshe-button>
          </div>
        </div>
        <div v-if="data?.items.length" class="timeline">
          <linshe-button
            size="sm"
            variant="link"
            touch-target
            :disabled="!last"
            :aria-pressed="playing"
            :hover-motion="false"
            @click="play"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path :d="playing ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M3 2v12l11-6z'" />
            </svg>
            {{ playing ? '暂停' : '回放' }}
          </linshe-button>
          <span>{{ day.replaceAll('-', '.') }}</span>
          <linshe-slider
            variant="fine"
            aria-label="显示截至这一天的记忆"
            :aria-valuetext="day"
            :model-value="index"
            :min="0"
            :max="last"
            :disabled="!last"
            @update:model-value="scrub($event)"
          />
          <linshe-button variant="link" size="sm" touch-target :disabled="allTime" @click="scrub(last)">
            最新
          </linshe-button>
        </div>
      </section>
      <aside class="records" :class="{ returning }">
        <div class="tools">
          <Transition name="sky-tool">
            <div v-if="owner" class="tool-slot">
              <div class="crumb">
                <linshe-button size="sm" variant="link" touch-target @click="choose(current ? owner.cid : '')">
                  ‹ {{ current ? '全部记录' : '全部星系' }}
                </linshe-button>
                <strong>{{ owner.name }}</strong>
              </div>
            </div>
          </Transition>
          <Transition name="sky-tool">
            <div v-if="!current" class="tool-slot">
              <div class="filters">
                <linshe-input
                  v-model="query"
                  type="search"
                  :placeholder="owner ? '搜摘要、标签' : '搜角色或记忆'"
                  aria-label="搜索星图"
                />
                <linshe-select v-model="kind" :options="options" aria-label="记忆类型" />
              </div>
            </div>
          </Transition>
          <span v-if="failure && data" class="hint">刷新失败，正在显示上次的记录。</span>
        </div>
        <div class="content">
          <Transition name="sky-page">
            <div v-if="current" :key="current.id" class="scroll story">
              <div class="caption">
                <i :style="{ '--dot': current.color }"></i>
                {{ types[current.kind]?.label }} · {{ dateTime(current.at) }}
              </div>
              <template v-if="detail">
                <article v-if="current.kind === 'letter'">
                  <h3>{{ detail.title || '一封信' }}</h3>
                  <span class="hint">{{ detail.direction === 'user_to_char' ? '我寄出的信' : '收到的信' }}</span>
                  <p>{{ detail.content }}</p>
                  <img
                    v-if="detail.illustration"
                    :src="detail.illustration"
                    alt="信件插画"
                    class="letter-art"
                    role="button"
                    tabindex="0"
                    @click="showPhotos([detail.illustration], 0)"
                    @keydown.enter="showPhotos([detail.illustration], 0)"
                  />
                  <template v-if="detail.reply">
                    <h4>回信</h4>
                    <p>{{ detail.reply }}</p>
                  </template>
                </article>
                <article v-else :key="detail.view">
                  <h3>{{ detail.content }}</h3>
                  <div class="tags">
                    <span v-for="(tag, i) in current.tags" :key="i">{{ tag }}</span>
                  </div>
                  <p v-if="allTime && current.hits" class="hint">
                    近 90 天召回 {{ current.hits }} 次 · 最近 {{ dateTime(current.recalled) }}
                  </p>
                  <h4>{{ detail.range ? '来源时段的对话' : '来源消息' }}</h4>
                  <linshe-tabs
                    v-if="detail.range && detail.total"
                    size="sm"
                    :options="sourceViews"
                    aria-label="查看记忆来源"
                    :model-value="detail.view"
                    :disabled="loading"
                    @update:model-value="openPage(0, $event)"
                  />
                  <p v-if="detail.view === 'matches' && !detail.messages.length" class="hint">
                    没有找到匹配的字词，可以查看完整时段。
                  </p>
                  <p v-else-if="detail.view === 'matches'" class="hint">
                    从 {{ detail.total }} 条消息里按摘要和标签匹配，片段之间可能不连续。
                  </p>
                  <p v-else-if="detail.view === 'photos'" class="hint">
                    {{
                      detail.messages?.length
                        ? '这个时段内的聊天图片，可能涉及其他话题。'
                        : '这个时段没有可查看的图片。'
                    }}
                  </p>
                  <p v-else-if="!detail.messages?.length" class="hint">没有可追溯的聊天原文。</p>
                  <p v-else-if="detail.range" class="hint">
                    这个时段共有 {{ detail.total }} 条消息，可能包含其他话题。
                  </p>
                  <section v-for="m in detail.messages" :key="m.id" class="message">
                    <small>{{ m.role === 'user' ? '我' : m.speaker || owner.name }} · {{ dateTime(m.at) }}</small>
                    <small v-if="m.match">· 匹配「{{ m.match }}」</small>
                    <p>{{ m.content }}</p>
                    <img
                      v-for="(src, i) in m.images"
                      :key="i"
                      :src="src"
                      alt="聊天图片"
                      loading="lazy"
                      role="button"
                      tabindex="0"
                      @click="showPhotos(m.images, i)"
                      @keydown.enter="showPhotos(m.images, i)"
                    />
                  </section>
                </article>
              </template>
              <p v-if="loading" class="hint">正在读取来源…</p>
              <p v-if="error" class="hint">{{ error }}</p>
              <linshe-button
                v-if="!loading && (detail?.more || error)"
                size="sm"
                @click="openPage(detail?.messages?.at(-1)?.id || 0)"
              >
                {{ error ? '重试' : '继续阅读' }}
              </linshe-button>
            </div>
            <div v-else :key="owner?.cid || 'all'" ref="directory" class="scroll">
              <div v-if="related.length" class="connected">
                <small>关联星系</small>
                <linshe-button v-for="o in related" :key="o.id" size="sm" variant="chip" @click="choose(o.id)">
                  {{ o.name }}
                </linshe-button>
              </div>
              <div :key="kind" class="entries" :class="{ roster: !owner }">
                <div
                  v-for="n in rows"
                  :key="n.id"
                  class="entry"
                  role="button"
                  tabindex="0"
                  :class="{ 'is-active': hovered === n.id }"
                  @pointermove="preview($event, n.id)"
                  @pointerleave="leave(n.id)"
                  @focus="preview($event, n.id)"
                  @blur="leave(n.id)"
                  @click="choose(n.id)"
                  @keydown.enter.prevent="choose(n.id)"
                  @keydown.space.prevent="choose(n.id)"
                >
                  <template v-if="!owner">
                    <span class="initial" :class="{ group: n.group }" aria-hidden="true">
                      <img
                        v-if="n.avatar && !failedAvatars.has(n.avatar)"
                        :src="n.avatar"
                        loading="lazy"
                        alt=""
                        @error="failedAvatars.add(n.avatar)"
                      />
                      <template v-else>{{ Array.from(n.name)[0] }}</template>
                    </span>
                    <span class="copy">
                      <strong>
                        {{ n.name }}
                        <svg v-if="n.group" viewBox="0 0 24 24" role="img" aria-label="群聊">
                          <circle cx="9" cy="8" r="4" />
                          <path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6" />
                        </svg>
                      </strong>
                      <small>{{ n.latest.name }}</small>
                    </span>
                    <span class="total">{{ n.total }} 条</span>
                  </template>
                  <template v-else>
                    <i :style="{ '--dot': n.color }"></i>
                    <span class="copy">
                      <small>
                        {{ n.day }} · {{ types[n.kind]?.label }}{{ n.promise ? ' · 约定线索' : ''
                        }}{{ n.recent ? ' · 刚被召回' : '' }}
                      </small>
                      <span class="summary">{{ n.name }}</span>
                    </span>
                  </template>
                </div>
              </div>
              <p v-if="!rows.length && data" class="hint">没有符合条件的记录。</p>
            </div>
          </Transition>
        </div>
      </aside>
    </div>
  </linshe-modal>
  <Teleport to="body">
    <div style="--vel-z-index: 14000">
      <ImageLightbox
        v-if="photos.length"
        visible
        :imgs="photos"
        :index="photoIndex"
        :show-regenerate="false"
        :show-upscale="false"
        :show-delete="false"
        :prompt-editable="false"
        @hide="photos = []"
      />
    </div>
  </Teleport>
</template>
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import LinsheSlider from '../ui/LinsheSlider.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import ImageLightbox from '../ImageLightbox.vue'
import { types, options, useMemorySky } from './useMemorySky.js'
import { planetarium } from './planetarium.js'

const props = defineProps({ modelValue: Boolean, initial: Object })
const emit = defineEmits(['update:modelValue'])
const open = ref(props.modelValue)
const {
  data,
  failure,
  query,
  kind,
  detail,
  error,
  loading,
  playing,
  owner,
  last,
  index,
  day,
  allTime,
  related,
  chart,
  rows,
  current,
  pause,
  seek,
  play,
  choose,
  clear,
  refresh,
  openPage,
} = useMemorySky(props.initial)
const recordCount = computed(() => (owner.value ? rows.value.length : rows.value.reduce((sum, n) => sum + n.total, 0)))
const visibleTypes = computed(() =>
  Object.entries(types)
    .filter(([key]) => rows.value.some((n) => n.kind === key))
    .map(([, t]) => t),
)
const hasPromiseLine = computed(() => rows.value.filter((n) => n.promise).length > 1)
const failedAvatars = reactive(new Set())
const hovered = ref('')
const directory = ref(null)
const scrollPositions = new Map()
const sourceViews = computed(() => [
  ...(detail.value?.total > 20 ? [{ label: '匹配片段', value: 'matches' }] : []),
  { label: '完整时段', value: 'all' },
  { label: '图片', value: 'photos' },
])
const canvas = ref(null),
  photos = ref([]),
  photoIndex = ref(0)
const format = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})
const dateTime = (at) => (at ? format.format(new Date(at)) : '')
let scene
function scrub(i) {
  pause()
  seek(i)
}
function showPhotos(images, index) {
  photos.value = images
  photoIndex.value = index
}
function preview(event, id) {
  if (
    event.pointerType === 'touch' ||
    event.buttons ||
    (event.type === 'focus' && !event.target.matches(':focus-visible'))
  )
    return
  scene?.preview(id)
}
function leave(id) {
  if (hovered.value === id) scene?.preview('')
}
const returning = ref(false)
const depth = computed(() => (current.value ? 2 : owner.value ? 1 : 0))
watch(depth, (next, prev) => {
  returning.value = next < prev
})
const section = computed(() => current.value?.id || owner.value?.cid || 'all')
watch(section, async (_, previous) => {
  if (directory.value) scrollPositions.set(previous, directory.value.scrollTop)
  await nextTick()
  if (directory.value) directory.value.scrollTop = scrollPositions.get(section.value) || 0
})
onMounted(() => {
  scene = planetarium(canvas.value, choose, (id) => {
    hovered.value = id
  })
  scene.update(chart.value)
})
watch(chart, (state) => scene?.update(state))
onBeforeUnmount(() => scene?.dispose())
</script>
<style scoped>
.observatory {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(310px, 27vw, 406px);
  color: var(--text-primary);
}
.viewport,
.records {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}
.viewport {
  color: var(--sky-text);
  background: var(--sky-bg);
  user-select: none;
}
.map {
  position: relative;
  flex: 1;
  min-height: 0;
  isolation: isolate;
}
canvas {
  display: block;
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  touch-action: none;
  cursor: grab;
  mask-image: linear-gradient(to bottom, black calc(100% - 10px), transparent);
}
canvas:active {
  cursor: grabbing;
}
.lens,
.map-key,
.map-bar,
.timeline,
.void,
.map-key span,
.caption,
.crumb,
.filters,
.connected,
.tags,
.entry {
  display: flex;
  align-items: center;
}
.map-bar {
  flex: none;
  justify-content: space-between;
  padding: 0 8px 0 18px;
  gap: 8px;
}
.lens {
  --bg-tertiary: transparent;
  --text-secondary: var(--sky-text);
  --accent: var(--sky-gold);
}
.lens svg,
.copy svg {
  width: 17px;
  height: 17px;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.7;
  fill: none;
}
.void {
  position: absolute;
  inset: 0;
  justify-content: center;
  gap: 16px;
  flex-direction: column;
  text-align: center;
  padding: 12px;
  background: color-mix(in srgb, var(--sky-bg) 68%, transparent);
}
.key-stack {
  min-width: 0;
  display: grid;
}
.map-key {
  grid-area: 1 / 1;
  gap: 8px 16px;
  flex-wrap: wrap;
  color: var(--sky-muted);
  font-size: var(--fs-sm);
}
.map-key span,
.caption {
  gap: 7px;
}
i {
  display: inline-block;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 100%;
  background: var(--dot);
  box-shadow: 0 0 8px color-mix(in srgb, var(--dot) 50%, transparent);
}
.line {
  border-radius: 0;
  width: 22px;
  height: 0;
  border-top: 1px solid var(--sky-relation);
}
.dotted {
  border-top: 1px dashed var(--sky-member);
}
.gold {
  border-color: var(--sky-gold);
}
.timeline {
  --accent: var(--sky-gold);
  --accent-hover: var(--sky-gold);
  --border-strong: var(--sky-track);
  --bg-secondary: var(--sky-text);
  flex: none;
  gap: 15px;
  border-top: 1px solid color-mix(in srgb, var(--sky-muted) 15%, transparent);
  padding: 1px 16px;
  background: var(--sky-bar);
  font-size: var(--fs-sm);
  font-variant-numeric: tabular-nums;
}
.timeline svg {
  width: 13px;
  height: 13px;
  fill: currentColor;
}
.timeline :deep(.ls-slider) {
  flex: 1;
  min-width: 32px;
  height: 44px;
}
.timeline :deep(.ls-btn) {
  flex: none;
}
.records {
  background: var(--bg-secondary);
}
.tools {
  padding: 14px 16px 7px;
}
.filters,
.crumb,
.connected,
.tags {
  gap: 8px;
}
.filters :deep(.ls-select-wrapper) {
  width: 110px;
  flex: none;
}
.filters :deep(.ls-input) {
  min-width: 0;
  flex: 1;
}
.tool-slot {
  display: grid;
  grid-template-rows: minmax(0, 1fr);
}
.tool-slot > div {
  min-height: 0;
}
.sky-tool-enter-active,
.sky-tool-leave-active {
  transition:
    grid-template-rows var(--dur-interaction) var(--ease-standard),
    opacity var(--dur-interaction) var(--ease-standard),
    transform var(--dur-interaction) var(--ease-standard);
  overflow: hidden;
}
.sky-tool-enter-from,
.sky-tool-leave-to {
  opacity: 0;
  grid-template-rows: minmax(0, 0fr);
  transform: translateY(-5px);
}
.sky-tool-leave-active {
  pointer-events: none;
}
.crumb strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.crumb :deep(.ls-btn) {
  flex: none;
}
.hint,
.total,
small,
.caption {
  font-size: var(--fs-sm);
  color: color-mix(in srgb, var(--text-secondary) 80%, var(--text-primary));
  font-weight: 400;
  line-height: 1.55;
}
.hint {
  margin: 8px 0;
}
.content {
  flex: 1;
  min-height: 0;
  position: relative;
}
.scroll {
  position: absolute;
  inset: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 0 12px 14px;
  scrollbar-width: thin;
}
.sky-fade-enter-active,
.sky-fade-leave-active,
.sky-page-enter-active,
.sky-page-leave-active {
  transition:
    opacity var(--dur-interaction) var(--ease-standard),
    transform var(--dur-interaction) var(--ease-out);
}
.sky-fade-enter-from,
.sky-fade-leave-to,
.sky-page-enter-from,
.sky-page-leave-to {
  opacity: 0;
}
.sky-fade-leave-active,
.sky-page-leave-active {
  pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .records {
    --sky-slide: 18px;
  }
  .records.returning {
    --sky-slide: -18px;
  }
  .sky-page-enter-from {
    transform: translateX(var(--sky-slide));
  }
  .sky-page-leave-to {
    transform: translateX(calc(var(--sky-slide) * -1));
  }
  .map-key.sky-fade-enter-from {
    transform: translateY(6px);
  }
  .story article,
  .entries > .entry:nth-child(-n + 6) {
    animation: sky-rise var(--dur-interaction) var(--ease-out) backwards;
  }
  .entries > .entry:nth-child(3),
  .entries > .entry:nth-child(4) {
    animation-delay: 35ms;
  }
  .entries > .entry:nth-child(5),
  .entries > .entry:nth-child(6) {
    animation-delay: 70ms;
  }
}
@keyframes sky-rise {
  from {
    opacity: 0;
    transform: translateY(7px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.entry {
  position: relative;
  gap: 12px;
  padding: 13px 9px;
  min-height: 48px;
  min-width: 0;
  border-radius: var(--radius-md);
  cursor: pointer;
  text-align: left;
  font-size: var(--fs-base);
  transition: background-color var(--dur-interaction) var(--ease-standard);
}
.entry.is-active,
.entry:focus-visible {
  background: color-mix(in srgb, var(--accent) 12%, var(--bg-secondary));
}
.entry + .entry::before {
  content: '';
  position: absolute;
  inset: 0 9px auto 29px;
  border-top: 1px solid var(--border);
}
.roster .entry::before {
  left: 59px;
}
.initial {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  flex: none;
  background: color-mix(in srgb, var(--accent) 12%, var(--bg-secondary));
  color: var(--accent);
  font-weight: 700;
}
.initial img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.initial.group {
  background: color-mix(in srgb, var(--fun-purple) 14%, var(--bg-secondary));
  color: var(--fun-purple);
}
.copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 4px;
  flex: 1;
  overflow-wrap: anywhere;
}
.copy svg {
  width: 15px;
  height: 15px;
  vertical-align: middle;
  color: var(--text-secondary);
}
.roster small {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.total {
  flex: none;
  font-variant-numeric: tabular-nums;
}
.summary {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 1.55;
}
.connected {
  overflow-x: auto;
  padding: 8px 2px;
  white-space: nowrap;
}
.connected :deep(.ls-btn) {
  flex: none;
}
.tags {
  flex-wrap: wrap;
}
.tags span {
  font-size: var(--fs-sm);
  padding: 3px 7px;
  background: var(--bg-sunken);
  border-radius: var(--radius-md);
}
.story {
  padding: 18px;
  overflow-wrap: anywhere;
  line-height: 1.75;
  font-size: var(--fs-base);
}
.story h3 {
  font-size: var(--fs-md);
  margin: 10px 0;
}
.story h4 {
  margin: 21px 0 5px;
}
.story p {
  white-space: pre-wrap;
  margin: 7px 0 15px;
}
.story img {
  max-width: 45%;
  border-radius: var(--radius-md);
  cursor: zoom-in;
}
.story .letter-art {
  max-width: 100%;
}
.message {
  margin-top: 14px;
  border-top: 1px solid var(--border);
  padding-top: 12px;
}
@media (max-width: 820px) and (orientation: portrait), (max-width: 560px) {
  .observatory {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1.65fr) minmax(0, 1fr);
  }
  .roster {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2px 6px;
  }
  .roster .entry {
    gap: 8px;
    padding: 8px 4px;
  }
  .roster .entry::before,
  .total {
    display: none;
  }
  .initial {
    width: 32px;
    height: 32px;
  }
  .copy {
    gap: 2px;
  }
  .scroll {
    padding-inline: 8px;
  }
  .story {
    padding: 10px 14px;
  }
}
@media (max-width: 820px), (max-height: 520px) {
  .timeline {
    gap: 8px;
    padding: 0 8px;
  }
  .tools {
    padding: 9px 10px 5px;
  }
  .map-bar {
    padding: 0 2px 0 10px;
    gap: 2px;
  }
  .map-key {
    gap: 4px 9px;
    font-size: var(--fs-xs);
  }
  .map-key span {
    gap: 4px;
  }
  .line {
    width: 13px;
  }
  .entry {
    padding: 9px 6px;
  }
}
@media (max-width: 820px) and (min-width: 561px) and (orientation: landscape) {
  .observatory {
    grid-template-columns: minmax(0, 1fr) minmax(245px, 39%);
  }
}
@media (max-width: 560px) and (max-height: 680px) {
  .observatory {
    grid-template-rows: minmax(0, 1.55fr) minmax(0, 1fr);
  }
}
@media (max-height: 480px) {
  .records {
    overflow-y: auto;
  }
  .content {
    min-height: 120px;
  }
}
</style>
