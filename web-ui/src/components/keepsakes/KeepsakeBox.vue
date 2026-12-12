<template>
  <linshe-modal
    v-model="visible" wide :title="character.display_name + ' · 纪念盒'"
    :suspended="!!photo" @after-leave="afterLeave"
  >
    <template #header-extra>
      <span class="modal-header-stat"><span class="modal-header-stat-value">{{ items.length }}</span> 件</span>
    </template>
    <section class="box">
      <linshe-tabs v-model="tab" :options="tabs" :disabled="busy || loading" />
      <Transition name="keepsake" mode="out-in">
        <div v-if="loading" key="loading" class="hint">正在打开纪念盒…</div>
        <div v-else-if="failure" key="failure" class="hint" role="alert">
          {{ failure }} <linshe-button size="sm" @click="refresh">重试</linshe-button>
        </div>
        <div v-else-if="tab === 'draw'" key="draw" class="flow">
          <RainWindow :editable="!busy" :stroke="stroke" :portrait="portrait" :avatar="character.avatar_path" @draw="draw" />
          <div class="row">
            <span class="speech">{{ stroke.length ? '把这条线留给' + character.display_name + '接着画。' : '在左边窗上，随手画一条线。' }}</span>
            <linshe-button variant="ghost" size="sm" :disabled="busy" @click="draw(stroke.length ? [] : defaultLine())">
              {{ stroke.length ? '重画' : '帮我画一笔' }}
            </linshe-button>
          </div>
        </div>
        <div v-else-if="tab === 'collect' && !source" key="collect">
          <div v-if="sources.length" class="objects">
            <div
              v-for="entry in sources" :key="entry.kind + entry.sourceId" class="tile" role="button" tabindex="0"
              @click="source = entry" @keydown.space.prevent="source = entry" @keydown.enter.prevent="source = entry"
            >
              <KeepsakePrint :entry="entry" />
              <strong>{{ entry.title }}</strong>
              <span>{{ entry.date }} · {{ entry.label }}</span>
            </div>
          </div>
          <div v-else class="hint">见面后的票根、已读回信和借相机揭晓的照片，都能从这里收进盒子。</div>
        </div>
        <div v-else-if="tab === 'box' && !active" key="box">
          <div v-if="items.length" class="objects">
            <div
              v-for="entry in sorted" :key="entry.id" class="tile" role="button" tabindex="0"
              @click="select(entry)" @keydown.enter.prevent="select(entry)" @keydown.space.prevent="select(entry)"
            >
              <KeepsakePrint :entry="entry" />
              <strong>{{ entry.title }}</strong>
              <span v-if="canOpen(entry) && !entry.opened" class="speech">可以拆回礼了</span>
              <span v-else>{{ entry.sourceDay }} · {{ entry.label }}</span>
            </div>
          </div>
          <div v-else class="hint">来画第一张雨窗合画吧。</div>
        </div>
        <article v-else-if="selected" :key="selected.kind + (selected.id || selected.sourceId)" class="flow">
          <div class="row">
            <linshe-button variant="link" size="sm" :disabled="busy" @click="backToList">‹ {{ active ? '全部纪念物' : '重新选择' }}</linshe-button>
            <span class="meta">{{ selected.sourceDay || selected.date }} · {{ selected.label }}</span>
          </div>
          <Transition name="keepsake" mode="out-in">
            <KeepsakeCup v-if="showGift && active?.stroke" key="cup" :item="active" :font="font" />
            <div v-else-if="showGift && active" key="card" class="paper" :style="{ fontFamily: font }">
              <div class="stamp" aria-hidden="true">{{ stamp[active.motif] }}</div>
              <p>{{ active.handwriting }}</p>
              <span>—— {{ character.display_name }}</span>
            </div>
            <RainWindow
              v-else-if="active?.stroke" key="window" :stroke="active.stroke" :motif="active.motif" :portrait="portrait"
              :avatar="character.avatar_path" :date="active.sourceDay"
            />
            <div v-else key="print" class="memory" :class="{ ticket: selected.kind === 'meetup' }">
              <div
                v-if="selected.imageUrl && !imageFailed" class="picture" role="button" tabindex="0" aria-label="放大查看照片"
                @click="photo = selected.imageUrl" @keydown.enter.prevent="photo = selected.imageUrl"
                @keydown.space.prevent="photo = selected.imageUrl"
              >
                <img :src="selected.imageUrl" alt="" @error="imageFailed = true" />
              </div>
              <div class="flow memory-copy">
                <strong>{{ selected.title }}</strong>
                <p v-if="selected.detail">{{ selected.kind === 'meetup' ? selected.detail.replace(selected.sourceDay || selected.date, '').trim() : selected.detail }}</p>
                <span v-if="imageFailed" class="meta">原图已不可用</span>
              </div>
              <div v-if="selected.kind === 'meetup'" class="stub">
                <span class="stamp">已见面</span>
                <span aria-hidden="true" class="barcode"></span>
              </div>
            </div>
          </Transition>
          <template v-if="active">
            <p v-if="active.inscription" class="inscription">{{ active.inscription }}</p>
            <p class="speech"><b>{{ character.display_name }}</b> {{ showGift && active.stroke ? '转过杯子，看看背面。' : active.reaction }}</p>
            <div class="row">
              <linshe-button v-if="canOpen(active)" size="sm" variant="primary" :loading="busy" @click="toggleGift">
                {{ showGift ? '看原件' : active.opened ? '看回礼' : '拆开回礼' }}
              </linshe-button>
              <span v-else class="meta">{{ active.dueDay }} 可拆回礼</span>
              <linshe-button size="sm" :disabled="busy" @click="discuss">聊聊这件事</linshe-button>
              <linshe-button size="sm" variant="link" tone="danger" :disabled="busy" @click="remove">移出</linshe-button>
            </div>
          </template>
        </article>
      </Transition>
      <div v-if="!failure && !loading && (tab === 'draw' || source)" class="flow">
        <linshe-input v-model="inscription" size="sm" maxlength="60" :disabled="busy" placeholder="给纪念物留一句话（选填）" aria-label="题字" />
        <div class="row">
          <span class="meta">拆回礼</span>
          <linshe-tabs v-model="days" :disabled="busy" size="sm" :options="dates" aria-label="拆回礼的日期" />
          <linshe-button class="save" variant="primary" :loading="busy" :disabled="tab === 'draw' && !stroke.length" @click="save">
            {{ busy ? '正在题字' : tab === 'draw' ? '请对方接画' : '收进纪念盒' }}
          </linshe-button>
        </div>
      </div>
    </section>
    <Teleport to="body">
      <div style="--vel-z-index: 14000">
        <ImageLightbox
          :visible="!!photo" :imgs="photo ? [photo] : []" :index="0"
          :prompt-editable="false" :show-regenerate="false" :show-upscale="false" :show-delete="false" @hide="photo = ''"
        />
      </div>
    </Teleport>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { request } from '../../api/index.js'
import { getFontFamily, loadFont } from '../../composables/useHandwritingFont.js'
import ImageLightbox from '../ImageLightbox.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import KeepsakePrint from './KeepsakePrint.vue'
import KeepsakeCup from './KeepsakeCup.vue'
import RainWindow from './RainWindow.vue'
import { defaultLine } from './rainInk.js'

const visible = defineModel({ type: Boolean })
const props = defineProps({ character: { type: Object, required: true }, target: Object, today: String })
const emit = defineEmits(['draft', 'changed'])
const toast = inject('toast')
const confirm = inject('confirm')
const base = '/keepsakes/' + props.character.id
const stamp = { cat: '猫', bird: '羽', star: '月' }
const dates = [{ label: '明天', value: 1 }, { label: '三天后', value: 3 }, { label: '一周后', value: 7 }]
const tabs = [{ label: '纪念物', value: 'box' }, { label: '雨窗合画', value: 'draw' }, { label: '收进来', value: 'collect' }]
const tab = ref('box')
const portrait = ref('')
const font = ref('')
const items = ref([])
const sources = ref([])
const active = ref(null)
const source = ref(null)
const selected = computed(() => active.value || source.value)
const canOpen = item => item.opened || item.ready || item.dueDay <= props.today
const sorted = computed(() => [...items.value].sort((a, b) => Number(canOpen(b) && !b.opened) - Number(canOpen(a) && !a.opened)))
const photo = ref('')
const imageFailed = ref(false)
const stroke = ref([])
const drawingText = ref('')
const sourceText = ref('')
const inscription = computed({
  get: () => source.value ? sourceText.value : drawingText.value,
  set: text => { if (source.value) sourceText.value = text; else drawingText.value = text },
})
watch(source, () => { sourceText.value = ''; imageFailed.value = false })
const days = ref(3)
const busy = ref(false)
const loading = ref(false)
const failure = ref('')
const showGift = ref(false)
let drawId, draft, disposed = false, revision = 0

function draw(points) {
  if (busy.value) return
  stroke.value = points
  drawId = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8, '0')).join('')
}
function backToList() {
  active.value = source.value = null
  showGift.value = imageFailed.value = false
}
function select(item) {
  active.value = item
  imageFailed.value = false
}
async function refresh() {
  if (busy.value) return
  const version = ++revision
  loading.value = true
  failure.value = ''
  try {
    const target = props.target
    const data = await request(base + (target ? '?' + new URLSearchParams(target) : ''), { cache: 'no-store' })
    if (version !== revision) return
    items.value = data.items
    sources.value = data.sources
    portrait.value = data.portrait
    loadFont(data.font)
    font.value = getFontFamily(data.font)
    backToList()
    tab.value = items.value.length ? 'box' : 'draw'
    if (target) {
      const matches = row => row.kind === target.kind && row.sourceId === target.sourceId
      const saved = items.value.find(matches)
      if (saved) select(saved)
      else {
        tab.value = 'collect'
        source.value = sources.value.find(matches) || null
        if (!source.value) toast?.('这件纪念物的来源已不可用', 'info')
      }
    }
    emit('changed')
  } catch (e) {
    if (version === revision) failure.value = e.message
  } finally {
    if (version === revision) loading.value = false
  }
}
async function perform(fn) {
  if (busy.value || disposed) return
  busy.value = true
  try { await fn() }
  catch (e) { if (!disposed) toast?.(e.message, 'error') }
  finally { busy.value = false }
}
function save() {
  const item = source.value
  const body = {
    kind: item?.kind || 'drawing', sourceId: item?.sourceId || drawId, stroke: item ? undefined : stroke.value,
    inscription: inscription.value, days: days.value,
  }
  perform(async () => {
    const data = await request(base, { method: 'POST', body })
    if (disposed) return
    items.value = [data.item, ...items.value.filter(i => i.id !== data.item.id)]
    if (item) sources.value = sources.value.filter(s => s !== item)
    else stroke.value = []
    inscription.value = ''
    tab.value = 'box'
    source.value = null
    select(data.item)
    if (data.fallback) toast?.('角色题字暂时不可用，已用预设短笺保存', 'info')
    else if (!visible.value) toast?.('已收进纪念盒', 'success')
    emit('changed')
  })
}
function toggleGift() {
  if (active.value.opened) {
    showGift.value = !showGift.value
    return
  }
  perform(async () => {
    const { item } = await request(base + '/' + active.value.id + '/open', { method: 'POST' })
    if (disposed) return
    items.value = items.value.map(i => i.id === item.id ? item : i)
    active.value = item
    showGift.value = true
    emit('changed')
  })
}
async function remove() {
  const item = active.value
  if (!await confirm({ title: '移出纪念盒', message: '移出后不再提醒，题字和回礼也会删除。要继续吗？', okText: '移出' })) return
  await perform(async () => {
    await request(base + '/' + item.id, { method: 'DELETE' })
    items.value = items.value.filter(i => i.id !== item.id)
    backToList()
    emit('changed')
  })
  if (!disposed && visible.value) refresh()
}
function discuss() {
  const item = active.value
  draft = '还记得' + item.sourceDay + '的' + item.label + '「' + item.title + '」吗？'
    + (showGift.value ? '你给我的回礼上写着「' + item.handwriting + '」' : '当时你说「' + item.reaction + '」')
  visible.value = false
}
function afterLeave() {
  if (draft) emit('draft', draft)
  draft = ''
}
watch(tab, v => {
  if (v !== 'collect') source.value = null
  if (v !== 'box') active.value = null
  showGift.value = imageFailed.value = false
})
watch(visible, open => { if (open) refresh() }, { immediate: true })
onBeforeUnmount(() => { disposed = true; revision++ })
</script>

<style scoped>
.box,.flow { display:flex; flex-direction:column; gap:14px; min-width:0 }
.flow { gap:10px }
.box { font-size:var(--fs-md); color:var(--text-primary); line-height:1.6 }
.box p { margin:0; font:inherit; line-height:1.7; overflow-wrap:anywhere }
.hint { text-align:center; padding:38px 16px; color:var(--text-secondary) }
.row { display:flex; flex-wrap:wrap; align-items:center; gap:8px }
.row .meta + .ls-tabs { margin-right:auto }
.row > .speech,.row > .meta:first-child:not(:has(+ .ls-tabs)),.row > .ls-btn:first-child:not(:last-child) { margin-right:auto }
.row .save { margin-left:auto }
.meta,.tile span { color:var(--text-secondary); font-size:var(--fs-sm) }
.objects { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(155px,100%),1fr)); gap:15px 12px; padding:4px }
.tile { display:flex; flex-direction:column; gap:4px; min-width:0; text-align:left; cursor:pointer; padding:8px; background:var(--bg-secondary); border:1px solid var(--border); border-radius:var(--radius-sm); box-shadow:var(--shadow-xs); transition:transform .3s,box-shadow .3s }
.tile strong { white-space:nowrap; text-overflow:ellipsis; overflow:hidden }
@media(hover:hover){.tile:hover { transform:translateY(-2px) rotate(-1deg); box-shadow:var(--shadow-sm) }}
.speech,.tile .speech { color:var(--dialogue-speech-ink) }
.speech b { margin-right:.5em }
.flow .inscription { color:var(--text-secondary); font-size:var(--fs-base); padding-left:12px; border-left:3px solid var(--dialogue-rule) }
.memory { display:flex; gap:18px; align-items:center; padding:16px; background:var(--dialogue-paper); border:1px solid var(--dialogue-inner); border-radius:var(--radius-md); color:var(--dialogue-ink); overflow-wrap:anywhere }
.memory-copy { min-width:0; flex:1 }
.memory-copy strong { font-size:var(--fs-lg) }
.ticket { padding:22px; min-height:156px; border-left:6px solid var(--dialogue-speech-ink); box-shadow:var(--shadow-xs) }
.stub { align-self:stretch; display:grid; justify-items:center; align-content:center; gap:18px; padding:12px 0 12px 22px; border-left:2px dashed var(--dialogue-rule) }
.stub .stamp { border-style:double; border-width:4px; padding:3px 8px; white-space:nowrap; letter-spacing:.08em; font-weight:bold; transform:rotate(-10deg) }
.barcode { width:100%; height:22px; opacity:.65; background:repeating-linear-gradient(to right,currentColor 0 2px, transparent 2px 5px, currentColor 5px 6px,transparent 6px 8px,currentColor 8px 12px,transparent 12px 14px) }
.picture { flex:0 0 40%; transform:rotate(-2deg); background:var(--dialogue-photo-paper); padding:6px 6px 14px; box-shadow:var(--dialogue-photo-shadow); cursor:zoom-in }
.picture img { display:block; width:100%; max-height:280px; object-fit:contain }
.paper { min-height:235px; padding:24px; display:flex; flex-direction:column; gap:20px; align-items:flex-end; justify-content:center; border-radius:var(--radius-sm); color:var(--dialogue-ink); background:repeating-linear-gradient(transparent 0 39px,var(--dialogue-inner) 39px 40px),var(--dialogue-paper); box-shadow:var(--shadow-sm); font-size:var(--fs-xl); border:1px solid var(--dialogue-inner) }
.paper p { align-self:center; font-size:var(--fs-2xl) }
.stamp { border:2px solid; color:var(--dialogue-speech-ink); transform:rotate(9deg); border-radius:var(--radius-sm); padding:0 5px }
.keepsake-enter-active,.keepsake-leave-active { transition:opacity .3s var(--ease-out) }
.keepsake-enter-from,.keepsake-leave-to { opacity:0 }
@media(max-width:550px){
  .objects { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
  .box,.flow { gap:10px }
  .memory { flex-direction:column; align-items:stretch }
  .ticket { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; padding:14px; gap:14px }
  .ticket .picture { grid-column:1/-1; justify-self:center }
  .stub { padding-left:12px }
  .stub .stamp { font-size:var(--fs-sm); padding:2px 5px }
  .picture { align-self:center; width:85% }
  .tile span { font-size:var(--fs-xs) }
}
</style>
