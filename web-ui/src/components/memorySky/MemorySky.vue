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
    <div class="observatory">
      <section class="viewport" aria-label="记忆星图">
        <div class="map">
          <canvas ref="canvas" aria-label="拖动旋转，滚轮或双指缩放。可在目录中选择相同的星星。" />
          <div class="bearing">
            <span class="eyebrow">{{ owner ? '记忆轨道' : '全部星系' }}</span>
            <strong>{{ owner?.name || '相遇的轨迹' }}</strong>
            <span v-if="data">{{ countText }}</span>
          </div>
          <div class="lens">
            <linshe-button variant="icon" aria-label="放大星图" @click="scene?.magnify(1.23)">
              <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
            </linshe-button>
            <linshe-button variant="icon" aria-label="缩小星图" @click="scene?.magnify(0.81)">
              <svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>
            </linshe-button>
            <linshe-button variant="icon" aria-label="复位星图" @click="scene?.reset()">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="7" />
                <path d="M12 2v5m0 10v5M2 12h5m10 0h5" />
              </svg>
            </linshe-button>
          </div>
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
            <linshe-button v-else-if="data?.items.length" size="sm" @click="clear">显示全部时间和类型</linshe-button>
          </div>
          <div v-else class="map-key">
            <template v-if="!owner">
              <span>
                <i class="line"></i>
                角色关系
              </span>
              <span>
                <i class="line dotted"></i>
                群成员
              </span>
            </template>
            <template v-else>
              <span v-for="t in types" :key="t.label">
                <i :style="{ '--dot': t.color }"></i>
                {{ t.label }}
              </span>
              <span v-if="rows.filter((m) => m.promise).length > 1">
                <i class="line gold"></i>
                约定线索
              </span>
            </template>
          </div>
        </div>
        <div v-if="data?.items.length" class="timeline">
          <linshe-button size="sm" variant="chip" :disabled="!last" @click="play">
            {{ playing ? '暂停' : '回放' }}
          </linshe-button>
          <span>{{ day.replaceAll('-', '.') }}</span>
          <linshe-slider
            variant="fine"
            aria-label="显示截至这一天的记忆"
            :model-value="index"
            :min="0"
            :max="last"
            :disabled="!last"
            @update:model-value="scrub($event)"
          />
          <linshe-button variant="ghost" size="sm" :disabled="allTime" @click="scrub(last)">最新</linshe-button>
        </div>
      </section>
      <aside class="records">
        <div class="tools">
          <div v-if="owner" class="crumb">
            <linshe-button size="sm" variant="ghost" @click="choose(current ? owner.cid : '')">
              ‹ {{ current ? '全部记录' : '全部星系' }}
            </linshe-button>
            <strong>{{ owner.name }}</strong>
          </div>
          <div v-else class="intro">
            <strong>星图目录</strong>
            <span>点一颗主星，看看一起经历过的事。</span>
          </div>
          <div v-if="!current" class="filters">
            <linshe-input
              v-model="query"
              size="sm"
              type="search"
              :placeholder="owner ? '搜摘要、标签' : '搜角色、摘要、标签'"
              aria-label="搜索星图"
            />
            <linshe-select v-model="kind" size="sm" :options="options" aria-label="记忆类型" />
          </div>
          <span v-if="failure && data" class="hint">刷新失败，正在显示上次的记录。</span>
        </div>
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
            <article v-else>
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
                  detail.messages?.length ? '这个时段内的聊天图片，可能涉及其他话题。' : '这个时段没有可查看的图片。'
                }}
              </p>
              <p v-else-if="!detail.messages?.length" class="hint">没有可追溯的聊天原文。</p>
              <p v-else-if="detail.range" class="hint">这个时段共有 {{ detail.total }} 条消息，可能包含其他话题。</p>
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
        <div v-else :key="owner?.cid || 'all'" class="scroll">
          <div v-if="related.length" class="connected">
            <small>关联星系</small>
            <linshe-button v-for="o in related" :key="o.id" size="sm" variant="chip" @click="choose(o.id)">
              {{ o.name }}
            </linshe-button>
          </div>
          <linshe-button v-for="n in rows" :key="n.id" class="entry" variant="ghost" @click="choose(n.id)">
            <template v-if="!owner">
              <span v-if="!n.avatar" class="initial" :class="{ group: n.group }">{{ Array.from(n.name)[0] }}</span>
              <img v-else class="initial" :class="{ group: n.group }" :src="n.avatar" loading="lazy" alt="" />
              <span class="copy">
                <strong>{{ n.name }}</strong>
                <small>{{ n.group ? '群聊' : '角色' }} · {{ n.latest.day }}</small>
              </span>
              <span class="total">{{ n.total }} 颗</span>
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
          </linshe-button>
          <p v-if="!rows.length && data" class="hint">没有符合条件的记录。</p>
        </div>
        <div v-if="!current" class="footnote">
          {{
            owner
              ? '亮度随时间减弱，再次召回时点亮。约定线索按关键词标出。'
              : '拖动旋转，滚轮或双指缩放。回放按现存记忆和信件的创建日展开。'
          }}
        </div>
      </aside>
    </div>
  </linshe-modal>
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
</template>
<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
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
const countText = computed(() =>
  owner.value
    ? rows.value.length + ' 条记录'
    : rows.value.length + ' 颗主星 · ' + rows.value.reduce((sum, n) => sum + n.total, 0) + ' 条记录',
)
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
onMounted(() => {
  scene = planetarium(canvas.value, choose)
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
  background: #080f22;
  color: #e4edff;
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
}
canvas:active {
  cursor: grabbing;
}
.bearing,
.lens,
.map-key,
.void {
  position: absolute;
  display: flex;
  align-items: center;
}
.bearing,
.map-key,
.void {
  pointer-events: none;
  text-shadow: 0 2px 6px #050920;
}
.bearing {
  top: 21px;
  left: 24px;
  align-items: flex-start;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  color: #c2d4ed;
  max-width: 65%;
}
.bearing strong {
  font-size: clamp(17px, 1.6vw, 25px);
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #ffedd0;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  max-width: 100%;
}
.eyebrow {
  letter-spacing: 0.36em;
  color: #bedef9;
}
.lens {
  top: 16px;
  right: 15px;
  gap: 3px;
  border: 1px solid #cee3ff25;
  border-radius: var(--radius-full);
  background: #091934a8;
  padding: 3px;
}
.lens svg {
  width: 17px;
  height: 17px;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.7;
  fill: none;
}
.lens :deep(.ls-btn),
.timeline :deep(.ls-btn) {
  color: #e6eeff;
  border-color: transparent;
  background: transparent;
}
.lens :deep(.ls-btn:hover),
.timeline :deep(.ls-btn:hover),
.timeline :deep(.ls-btn--chip) {
  background: #abcfff26;
}
.void {
  inset: 0;
  justify-content: center;
  gap: 16px;
  flex-direction: column;
  text-align: center;
  padding: 22px;
}
.void :deep(.ls-btn) {
  pointer-events: auto;
}
.map-key {
  bottom: 14px;
  left: 20px;
  gap: 14px;
  color: #d4e3f8;
  flex-wrap: wrap;
  font-size: 12px;
}
.map-key span,
.caption {
  display: flex;
  gap: 7px;
  align-items: center;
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
  border-top: 1px solid #98deff;
}
.dotted {
  border-top: 1px dashed #bea4fc;
}
.gold {
  border-color: #ffe3a6;
}
.timeline {
  display: flex;
  align-items: center;
  gap: 15px;
  border-top: 1px solid #afcfff25;
  padding: 11px 16px;
  background: #0e1a34;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.timeline :deep(.ls-slider) {
  flex: 1;
  min-width: 42px;
  --accent: #ffc98f;
  --border: #91afd8;
  --bg-sunken: #41516d;
}
.timeline :deep(.ls-btn) {
  flex: none;
}
.tools,
.footnote {
  padding: 17px 18px;
  border-bottom: 1px solid var(--border);
}
.filters,
.crumb,
.intro,
.connected,
.tags {
  display: flex;
  gap: 8px;
  align-items: center;
}
.filters {
  margin-top: 14px;
}
.filters :deep(.ls-select-wrapper) {
  width: 109px;
  flex: none;
}
.filters :deep(.ls-input) {
  min-width: 0;
  flex: 1;
}
.crumb strong,
.copy strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.crumb :deep(.ls-btn) {
  flex: none;
}
.intro {
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
.hint,
.intro span,
.footnote,
.total,
small,
.caption {
  font-size: var(--fs-sm);
  color: var(--text-secondary);
  font-weight: 400;
  line-height: 1.55;
}
.scroll {
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px 12px 14px;
  flex: 1;
}
.footnote {
  border-top: 1px solid var(--border);
  border-bottom: 0;
  padding: 11px 18px;
}
.entry.ls-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: auto;
  gap: 12px;
  padding: 13px 9px;
  white-space: normal;
  text-align: left;
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: var(--fs-base);
  font-weight: 400;
}
.scroll .entry.ls-btn {
  border: 0;
  box-shadow: none;
  background: transparent;
}
.scroll .entry.ls-btn:is(:hover, :focus-visible) {
  background: var(--bg-sunken);
}
.scroll .entry + .entry {
  border-top: 1px solid var(--border);
}
.initial {
  object-fit: cover;
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  flex: none;
  background: color-mix(in srgb, var(--accent) 12%, var(--bg-secondary));
  color: var(--accent);
  font-weight: 700;
}
.initial.group {
  border-radius: var(--radius-md);
}
.copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 4px;
  flex: 1;
}
.summary {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 1.55;
  overflow-wrap: anywhere;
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
@media (max-width: 820px) {
  .observatory {
    grid-template-columns: 1fr;
    grid-template-rows: minmax(0, 1.14fr) minmax(0, 1fr);
  }
  .bearing {
    top: 12px;
    left: 13px;
    gap: 2px;
  }
  .eyebrow,
  .intro,
  .footnote {
    display: none;
  }
  .lens {
    top: 9px;
    right: 10px;
    padding: 0;
    gap: 0;
  }
  .lens :deep(.ls-btn) {
    width: 29px;
    height: 29px;
  }
  .timeline {
    gap: 8px;
    padding: 6px 8px;
    font-size: 12px;
  }
  .tools {
    padding: 8px 12px;
  }
  .filters {
    margin-top: 0;
  }
  .crumb + .filters {
    margin-top: 6px;
  }
  .map-key {
    gap: 8px;
    bottom: 7px;
    left: 10px;
    font-size: 11px;
  }
  .map-key span {
    gap: 4px;
  }
  .entry.ls-btn {
    padding: 9px 6px;
  }
}
</style>
