<template>
  <linshe-modal
    title="投稿导出" full :model-value="mounted && visible" body-class="modal-workspace-body"
    panel-class="moment-export-modal" :close-disabled="busy"
    @update:model-value="$emit('close')" @after-leave="$emit('after-leave')"
  >
    <template #header-extra>
      <span class="modal-header-stat">已选 <b class="modal-header-stat-value is-active">{{ checked.length }}</b> / {{ entries.length }}</span>
    </template>
    <div class="workspace" :inert="busy" @scroll.passive="onWorkspaceScroll">
      <aside class="settings">
        <linshe-tabs v-model="scope" size="sm" :options="scopes" />
        <section>
          <div class="row">
            <h4>发布日期</h4>
            <div class="date-actions">
              <linshe-button v-if="days.size > 1" variant="link" size="sm" aria-haspopup="dialog" @click="openRange">
                选区间
              </linshe-button>
              <linshe-button variant="link" size="sm" :disabled="!days.size" @click="useRange()">全部日期</linshe-button>
            </div>
          </div>
          <moment-export-calendar v-if="days.size" :key="scope" ref="calendar" :selection="selectedDays" :days="days" @select="selectDays" />
        </section>
        <section>
          <h4>输出</h4>
          <div class="row">
            <span class="field-label">语言</span>
            <div class="choices">
              <linshe-button
                v-for="(_, key) in enabled" :key="key" size="sm" variant="chip"
                :active="enabled[key]" :aria-pressed="enabled[key]"
                @click="toggleLanguage(key)"
              >
                {{ languages[key] }}
              </linshe-button>
            </div>
          </div>
          <div class="row">
            <span class="field-label">压缩</span>
            <linshe-select
              :model-value="options.quality" aria-label="图片压缩" size="sm" :options="qualities"
              @update:model-value="setQuality"
            />
          </div>
        </section>
        <section>
          <div class="row">
            <h4>打码</h4>
            <linshe-button
              v-if="hasModel" size="sm" :disabled="!pending || loading"
              :title="detectionEnabled ? undefined : '请先选择检测部位'" @click="detect"
            >
              {{ detectionLabel }}
            </linshe-button>
            <linshe-button
              v-else size="sm" aria-haspopup="dialog" :loading="checkingModel && !modelSetupOpen"
              @click="modelSetupOpen = true"
            >
              配置自动检测
            </linshe-button>
          </div>
          <linshe-button
            class="mask-toggle" variant="link" tone="muted" size="sm" :aria-expanded="maskOptionsOpen"
            @click="maskOptionsOpen = !maskOptionsOpen"
          >
            高级选项
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </linshe-button>
          <collapse-transition :show="maskOptionsOpen">
            <div class="stack">
              <div class="row mask-scope">
                <linshe-tabs v-model="maskScope" size="sm" :options="maskScopes" aria-label="打码设置范围" />
                <linshe-button
                  v-if="maskScope === 'photo' && current?.customMask" size="sm" variant="link"
                  @click="current.customMask = null"
                >
                  恢复默认
                </linshe-button>
              </div>
              <span v-if="!canEditMask" class="field-label">请先预览一张配图</span>
              <div v-if="canEditMask && hasModel" class="row">
                <span class="field-label">部位</span>
                <div class="choices" role="group" aria-label="自动打码部位">
                  <linshe-button
                    v-for="(label, part) in partLabels" :key="part" variant="chip" size="sm"
                    :active="mask.parts[part]" :aria-pressed="mask.parts[part]" @click="togglePart(part)"
                  >
                    {{ label }}
                  </linshe-button>
                </div>
              </div>
              <collapse-transition :show="hasModel && maskScope === 'default'">
                <label class="row field-label" title="阈值越高，自动打码区域越少。对所有图片生效，手动框不受影响。">
                  检测阈值
                  <linshe-slider
                    v-model="detectionThreshold" :min="24" :max="95" aria-label="检测阈值"
                    :aria-valuetext="detectionThreshold + '%'" @change="rememberMask"
                  />
                  <span class="value">{{ detectionThreshold }}%</span>
                </label>
              </collapse-transition>
              <linshe-select v-if="canEditMask" :model-value="mask.style" size="sm" aria-label="打码样式" :options="styles" @update:model-value="setMask('style', $event)" />
              <collapse-transition :show="canEditMask && mask.style === 'sticker'">
                <div class="stack">
                  <div class="row">
                    <linshe-input ref="picker" type="file" accept="image/png" multiple hidden style="display:none" @change="upload" />
                    <linshe-button size="sm" :loading="importing" :disabled="switching" @click="picker.$el.click()">添加 PNG 贴纸</linshe-button>
                    <linshe-button v-if="maskScope === 'photo'" size="sm" variant="link" :disabled="!current?.regions.length" @click="current.seed++">重新排列</linshe-button>
                  </div>
                  <div v-if="stickers.length" ref="gallery" class="sticker-grid" role="group" aria-label="已保存的贴纸">
                    <linshe-button
                      v-for="entry in stickers" :key="entry.id" variant="chip" size="sm" :disabled="importing || switching"
                      :active="entry.id === activeSticker" :aria-pressed="entry.id === activeSticker"
                      :aria-label="entry.name" :title="entry.name" @click="selectSticker(entry)"
                    >
                      <img :src="entry.thumb" width="30" height="34" alt="" draggable="false" />
                    </linshe-button>
                  </div>
                  <label class="row field-label">大小 <linshe-slider :model-value="mask.size" :min="20" :max="200" @update:model-value="setMask('size', $event)" @change="rememberMask" /><span class="value">{{ mask.size }}%</span></label>
                  <label class="row field-label">密度 <linshe-slider :model-value="mask.density" :min="80" :max="280" @update:model-value="setMask('density', $event)" @change="rememberMask" /><span class="value">{{ mask.density }}%</span></label>
                  <label class="row field-label" title="0% 保留贴纸原色，100% 隐藏贴纸。透明处和贴纸间隙会露出原图">
                    贴纸透明度
                    <linshe-slider :model-value="mask.transparency" aria-label="贴纸透明度" :aria-valuetext="mask.transparency + '%'" @update:model-value="setMask('transparency', $event)" @change="rememberMask" />
                    <span class="value">{{ mask.transparency }}%</span>
                  </label>
                </div>
              </collapse-transition>
            </div>
          </collapse-transition>
        </section>
      </aside>

      <section class="list">
        <div class="row">
          <h4>动态</h4>
          <linshe-select
            v-if="!loading && !loadError && firstByDay.size > 1" size="sm" aria-label="跳转到已选日期"
            :model-value="momentDay(current.post.date)" :options="dayOptions" @update:model-value="jumpToDay"
          />
          <linshe-button variant="link" size="sm" :disabled="!entries.length" @click="setAll(checked.length !== entries.length)">
            {{ entries.length && checked.length === entries.length ? '取消全选' : '全选' }}
          </linshe-button>
        </div>
        <transition name="swap" mode="out-in">
          <div v-if="loading" class="empty-state">读取动态中…</div>
          <div v-else-if="loadError" class="empty-state">{{ loadError }} <linshe-button size="sm" @click="refresh">重试</linshe-button></div>
          <div v-else-if="days.size && !selectedDays.size" class="empty-state">请选择发布日期</div>
          <div v-else-if="!entries.length" class="empty-state">{{ scope === 'liked' ? '还没有赞过的动态' : '没有可导出的动态' }}</div>
          <div v-else ref="list" class="items">
            <div v-for="item in entries" :key="item.key" class="item" :class="{ active: current === item }">
              <div
                class="summary" role="button" tabindex="0" :aria-current="current === item ? 'true' : undefined"
                @click="previewItem(item)" @keydown.enter.prevent="previewItem(item)" @keydown.space.prevent="previewItem(item)"
              >
                <img v-if="item.url || item.post.avatar" :src="item.url || item.post.avatar" loading="lazy" decoding="async" draggable="false" alt="" />
                <span class="caption">
                  <b>{{ item.post.name }} <small v-if="item.post.images.length > 1">{{ item.index + 1 }}/{{ item.post.images.length }}</small></b>
                  <span>{{ item.post.text || '配图' }}</span>
                  <small :title="momentDay(item.post.date)">
                    {{ momentDay(item.post.date).slice(5) }}
                    <span v-if="item.mode !== 'card'" class="mode-label"> · {{ item.mode === 'photo' ? '仅插画' : '双份' }}</span>
                    <strong v-if="item.scanError">检测失败</strong>
                    <span v-else-if="item.regions.length" class="mask-count">打码 {{ item.regions.length }}</span>
                    <span v-else-if="item.scanned"> · {{ item.boxes.length ? '已过滤' : '未检出' }}</span>
                  </small>
                </span>
              </div>
              <span class="item-switch">
                <linshe-switch
                  v-model="item.selected" size="sm"
                  :aria-label="'选择' + item.post.name + '第' + (item.index + 1) + '张'"
                  @change="previewItem(item)" @keydown.enter.prevent="$event.target.click()"
                />
              </span>
            </div>
          </div>
        </transition>
      </section>

      <section v-if="current && !loading && !loadError" class="proof">
        <moment-export-preview
          :item="current" :disabled="busy" :copy-blocked="copyBlocked"
          @add-region="addRegion" @remove-region="removeRegion" @restore-region="restoreRegion"
          @start-selection="maskScope = 'photo'" @show-stickers="showStickers" @scroll-end="openComments"
          @locate="$emit('locate', current.post.id, current.index)"
        >
          <linshe-tabs
            v-if="current.url" :model-value="current.mode" class="output-mode" size="sm" :options="modes"
            aria-label="当前配图输出方式" @update:model-value="setOutputMode"
          />
        </moment-export-preview>
        <div v-if="hasComments" class="comments" @wheel.passive="onCommentsWheel">
          <div class="row">
            <h4>精选评论 <span>{{ current.commentIds.size }} / {{ current.post.comments.length }}</span></h4>
            <linshe-button variant="link" size="sm" :aria-expanded="commentsOpen" @click="commentsOpen = !commentsOpen">
              {{ commentsOpen ? '收起' : '选择评论' }}
            </linshe-button>
          </div>
          <collapse-transition :show="commentsOpen">
            <div class="comment-list">
              <div v-for="comment in current.post.comments" :key="comment.id" class="comment" :class="{ nested: comment.nested }">
                <div><b>{{ comment.name }}{{ comment.to ? ' → ' + comment.to : '' }}</b> {{ comment.text }}</div>
                <linshe-switch
                  :model-value="current.commentIds.has(comment.id)" size="sm"
                  :aria-label="'选中' + comment.name + '的评论'" @change="toggleComment(comment.id)"
                />
              </div>
            </div>
          </collapse-transition>
        </div>
      </section>
      <div v-else class="empty-state">
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.6" /><path d="m3 17 5-4 4 3 5-6 4 5" />
        </svg>原文预览
      </div>
    </div>

    <template #footer>
      <div class="bottom">
        <div v-if="busy" role="status" class="progress">{{ status }}</div>
        <template v-else>
          <linshe-button v-if="canPick" size="sm" :title="directory?.name" @click="pick">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z" />
            </svg>
            <span class="folder">{{ directory?.name || '选择文件夹' }}</span>
          </linshe-button>
          <span v-if="hasMaskedPhotos">{{ canPick ? '打码图的原图另存至「日期／无码」' : 'ZIP 含打码图的无码原图' }}</span>
          <template v-if="errors.length">
            <linshe-button variant="link" size="sm" tone="danger" :title="errors[0].reason" @click="showErrors = true">
              {{ errors.length }} 张失败
            </linshe-button>
            <linshe-button size="sm" :disabled="!!blocked" @click="save(true)">从头重试失败项</linshe-button>
          </template>
          <span v-if="blocked" class="warning">{{ blocked }}</span>
        </template>
        <linshe-button v-if="busy" @click="cancel">停止</linshe-button>
        <linshe-button v-else variant="primary" :disabled="!count || loading || !!loadError || !!blocked" @click="save()">导出 {{ count }} 张</linshe-button>
      </div>
    </template>
  </linshe-modal>
  <moment-censor-setup
    v-model="modelSetupOpen" :checking="checkingModel" :issue="modelIssue" @recheck="checkModel(true)"
  />
  <linshe-modal v-model="rangeOpen" title="选择日期区间">
    <div class="range">
      <label class="field-label">起始日期
        <linshe-input v-model="range[0]" type="date" :max="range[1] || undefined" aria-label="起始日期" />
      </label>
      <label class="field-label">结束日期
        <linshe-input v-model="range[1]" type="date" :min="range[0] || undefined" aria-label="结束日期" />
      </label>
    </div>
    <template #footer>
      <linshe-button variant="ghost" @click="rangeOpen = false">取消</linshe-button>
      <linshe-button variant="primary" :disabled="!range.some(Boolean) || !!(range[1] && range[0] > range[1])" @click="applyRange">选中区间</linshe-button>
    </template>
  </linshe-modal>
  <linshe-modal v-model="showErrors" title="未能导出的图片">
    <div v-for="({ item, lang, reason }, i) in errors" :key="i" class="issue">
      <b>{{ item.post.name }} · {{ momentDay(item.post.date) }} · {{ item.index + 1 }} · {{ languages[lang] }}</b>
      <span>{{ reason }}</span>
    </div>
  </linshe-modal>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, toRef, watch } from 'vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheTabs from './ui/LinsheTabs.vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheSelect from './ui/LinsheSelect.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheSwitch from './ui/LinsheSwitch.vue'
import LinsheSlider from './ui/LinsheSlider.vue'
import CollapseTransition from './CollapseTransition.vue'
import MomentCensorSetup from './MomentCensorSetup.vue'
import MomentExportCalendar from './MomentExportCalendar.vue'
import MomentExportPreview from './MomentExportPreview.vue'
import { useMomentExport } from '../composables/useMomentExport.js'
import { hasMask } from '../utils/momentExport/masks.js'
import { momentDay } from '../stores/moments.js'

const props = defineProps({ visible: Boolean })
defineEmits(['close', 'after-leave', 'locate'])
const {
  scope, days, selectedDays, selectDays, useRange, entries, firstByDay, current, previewItem, checked, enabled, toggleLanguage,
  options, setQuality, count, loading, loadError, refresh, pick, canPick, directory, toggleComment, rememberMask,
  stickers, importing, switching, upload, selectSticker,
  modelSetupOpen, checkingModel, modelIssue, checkModel, hasModel,
  languages, maskScope, mask, setMask, togglePart, detectionThreshold, detectionEnabled, detect, addRegion, removeRegion, restoreRegion,
  pending, blocked, copyBlocked, status, busy, errors, save, cancel, copyOptions,
} = useMomentExport(toRef(props, 'visible'))
defineExpose({ copyOptions })
const picker = ref(null), commentsOpen = ref(false), showErrors = ref(false)
const hasMaskedPhotos = computed(() => checked.value.some(item => item.url && hasMask(item)))
const detectionLabel = computed(() => {
  if (pending.value) return '自动检测 ' + pending.value + ' 张'
  if (!detectionEnabled.value || !checked.value.some(item => item.url)) return '自动检测'
  return checked.value.some(item => item.hasManual) ? '无需检测' : '已检测'
})
const hasComments = computed(() => !!current.value?.post.comments.length && current.value.mode !== 'photo')
function openComments() {
  if (hasComments.value && !busy.value) commentsOpen.value = true
}
function onCommentsWheel(event) {
  if (event.deltaY > 0 && !event.ctrlKey) openComments()
}
// On narrow screens the workspace scrolls as a whole.
let lastWorkspaceTop = 0
function onWorkspaceScroll({ currentTarget: el }) {
  if (el.scrollTop > lastWorkspaceTop && el.scrollHeight - el.clientHeight - el.scrollTop <= 1) openComments()
  lastWorkspaceTop = el.scrollTop
}
const maskOptionsOpen = ref(false)
watch(maskOptionsOpen, open => { if (open) maskScope.value = 'photo' })
const canEditMask = computed(() => maskScope.value === 'default' || !!current.value?.url)
const activeSticker = computed(() => mask.value.sticker?.id)
const gallery = ref(null)
watch([gallery, activeSticker], ([grid]) => {
  const active = grid?.querySelector('[aria-pressed="true"]')
  if (!active) return
  const top = active.offsetTop, bottom = top + active.offsetHeight
  if (top < grid.scrollTop) grid.scrollTop = top
  else if (bottom > grid.scrollTop + grid.clientHeight) grid.scrollTop = bottom - grid.clientHeight
}, { flush: 'post' })
// This dialog is lazy-mounted. Let the shared modal run its first enter transition.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const calendar = ref(null), rangeOpen = ref(false), range = ref(['', ''])
const list = ref(null)
const dayOptions = computed(() => Array.from(firstByDay.value.keys(), value => ({ value, label: value })))
function revealPreview() {
  const el = list.value
  const active = el?.querySelector('.item.active')
  if (active) el.scrollTop += active.getBoundingClientRect().top - el.getBoundingClientRect().top
}
// The list may mount after the loading transition has finished.
watch([list, entries], revealPreview, { flush: 'post' })
function jumpToDay(day) {
  previewItem(firstByDay.value.get(day))
  nextTick(revealPreview)
}
function openRange() {
  const picked = [...selectedDays.value].sort()
  range.value = [picked[0] || '', picked.at(-1) || '']
  rangeOpen.value = true
}
function applyRange() {
  const latest = useRange(...range.value)
  if (!latest) return
  calendar.value?.showDay(latest)
  rangeOpen.value = false
}
function setOutputMode(mode) {
  current.value.mode = mode
  if (mode === 'photo' || mode === 'both') current.value.selected = true
}
function showStickers() {
  maskScope.value = 'photo'
  setMask('transparency', 0)
}
function setAll(selected) { entries.value.forEach(item => { item.selected = selected }) }
const scopes = [{ label: '赞过的动态', value: 'liked' }, { label: '全部动态', value: 'all' }]
const maskScopes = [
  { label: '默认配置', value: 'default' },
  { label: '仅此图', value: 'photo' },
]
const partLabels = { genitals: '阴部', breast: '乳房' }
const modes = [{ label: '动态', value: 'card' }, { label: '仅插画', value: 'photo' }, { label: '双份', value: 'both' }]
const qualities = [{ label: '高清 JPG', value: 95 }, { label: '均衡 JPG', value: 88 }, { label: '无损 PNG', value: 0 }]
const styles = [{ label: '马赛克', value: 'mosaic' }, { label: '黑色遮挡', value: 'black' },
  { label: '白色遮挡', value: 'white' }, { label: 'PNG 贴纸拼贴', value: 'sticker' }]
</script>

<style scoped>
:global(.moment-export-modal) { --modal-full-width: min(1240px, 96vw); }
.workspace {
  display:grid; grid-template-columns: minmax(244px, 24%) minmax(220px, 27%) minmax(0, 1fr);
  flex:1; min-height:0; color:var(--text-primary); font-size:var(--fs-md);
}
.settings, .list, .proof { display:flex; flex-direction:column; gap:14px; min-height:0; min-width:0; padding:16px; }
.settings, .list { border-right:1px solid var(--border); }
.settings, .items, .comment-list { overflow:auto; scrollbar-width:thin; }
.settings section, .stack, .issue { display:flex; flex-direction:column; gap:10px; }
.settings section { padding-top:14px; border-top:1px solid var(--border); }
.mask-toggle { align-self:flex-start; }
.mask-scope { flex-wrap:wrap; }
.mask-scope > :first-child { flex:1 0 144px; }
.mask-toggle svg { transition:transform var(--dur-interaction) var(--ease-standard); }
.mask-toggle[aria-expanded="true"] svg { transform:rotate(180deg); }
.sticker-grid {
  position:relative; display:grid; grid-template-columns:repeat(auto-fill, minmax(54px, 1fr));
  gap:6px; max-height:142px; overflow:auto; scrollbar-width:thin; padding:2px 2px 4px;
}
.sticker-grid img { display:block; object-fit:contain; }
h4 { margin:0; font-size:var(--fs-md); font-weight:600; line-height:1.5; color:var(--text-bright); }
.field-label { font-size:var(--fs-base); font-weight:500; line-height:1.5; color:var(--text-secondary); }
.value { min-width:4ch; font-variant-numeric:tabular-nums; color:var(--text-primary); text-align:right; }
.choices, .date-actions { display:flex; align-items:center; gap:6px; }
.date-actions { gap:12px; }
.mode-label { color:var(--accent-hover); font-weight:600; }
h4 span, small, .caption > span { font-size:var(--fs-sm); font-weight:400; color:var(--text-secondary); }
.row, .bottom, .comment { display:flex; align-items:center; justify-content:space-between; gap:8px; }
.row { flex-shrink:0; white-space:nowrap; }
.row > :deep(.ls-select-wrapper) { width:58%; }
.range { display:grid; grid-template-columns:repeat(auto-fit, minmax(155px, 1fr)); gap:14px; }
.range label { display:grid; gap:6px; min-width:0; }
.list { gap:6px; padding:16px 10px; user-select:none; -webkit-user-select:none; }
.list > .row { padding:0 6px; }
.list > .row > :deep(.ls-select-wrapper) { flex:1; min-width:0; max-width:136px; }
.item { display:flex; align-items:center; position:relative; border-radius:var(--radius-md); transition:background-color var(--dur-interaction); }
.item-switch { position:absolute; right:8px; display:flex; }
.item:hover { background:var(--bg-hover); }
.item.active { background:rgba(var(--accent-rgb),.13); }
.summary { display:flex; align-items:center; gap:9px; flex:1; min-width:0; cursor:pointer; text-align:left; padding:10px 46px 10px 8px; }
.summary:focus-visible { outline:2px solid var(--accent); outline-offset:-2px; border-radius:var(--radius-md); }
.summary img { width:52px; height:56px; border-radius:var(--radius-sm); object-fit:cover; flex-shrink:0; }
.caption { min-width:0; display:grid; gap:3px; }
.caption > * { text-overflow:ellipsis; overflow:hidden; white-space:nowrap; }
.caption > small { display:flex; align-items:center; flex-wrap:wrap; gap:3px; }
.mask-count {
  padding:1px 6px; border-radius:var(--radius-full); font-weight:700;
  color:var(--accent-hover); background:rgba(var(--accent-rgb),.15); font-variant-numeric:tabular-nums;
}
.caption b { font-size:var(--fs-md); font-weight:600; }
.caption strong, .warning { color:var(--danger); }
.proof > :first-child { flex:1; }
.comments { min-height:0; flex-shrink:0; }
.comment-list { max-height:23vh; }
.comment { font-size:var(--fs-sm); line-height:1.6; padding:6px; overflow-wrap:anywhere; }
.comment.nested { margin-left:16px; }
.comment b { color:var(--accent-hover); }
.empty-state { margin:auto; display:flex; flex-direction:column; align-items:center; color:var(--text-secondary); gap:10px; font-size:var(--fs-md); }
.bottom { flex:1; flex-wrap:wrap; min-width:0; font-size:var(--fs-sm); color:var(--text-secondary); }
.folder { display:block; max-width:min(32vw, 280px); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.bottom > :last-child { margin-left:auto; }
.issue { font-size:var(--fs-md); line-height:1.6; padding:10px 0; color:var(--text-primary); overflow-wrap:anywhere; }
.issue span { color:var(--danger); }
.swap-enter-active, .swap-leave-active { transition:opacity var(--dur-interaction); }
.swap-enter-from, .swap-leave-to { opacity:0; }
@media (min-width:841px) and (max-height:880px) {
  .settings { gap:10px; padding-block:12px; }
  .settings section { padding-top:10px; gap:8px; }
}
@media (max-width: 1040px) {
  .output-mode { flex:1 0 100%; }
}
@media (max-width: 840px) {
  .workspace { display:flex; flex-direction:column; overflow:auto; }
  .settings, .list, .proof { flex:none; border:0; padding:12px; }
  .list { max-height:43dvh; border-block:1px solid var(--border); }
  .proof > :first-child { flex:auto; }
  .empty-state { padding:14px; }
}
</style>
