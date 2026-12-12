<template>
  <linshe-modal
    v-model="visible" title="借你一天相机" wide variant="film" :transition-ms="300"
    :suspended="preview" :close-disabled="!!busy" @after-leave="afterLeave"
  >
    <template #close="{ close, disabled }">
      <studio-button variant="icon-plain" aria-label="关闭相机" :disabled="disabled" @click="close()">×</studio-button>
    </template>
    <section class="camera">
      <linshe-tabs v-model="tab" variant="film" :options="tabs" :disabled="!!busy" aria-label="相机与胶卷" />
      <div v-if="error" role="alert" class="line warning">
        {{ error }}
        <studio-button size="sm" :disabled="!!busy" @click="refresh()">刷新</studio-button>
      </div>
      <Transition name="develop" mode="out-in">
        <div v-if="loading" key="loading" class="note">正在取回胶卷…</div>
        <div v-else-if="!ready" key="unavailable" />
        <div v-else-if="tab === 'archive' && !film" key="archive" class="archive">
          <div v-if="!archive.length" class="note">相机归还后，胶卷会留在这里。</div>
          <div
            v-for="item in archive" :key="item.id" class="record" role="button" tabindex="0"
            @click="openRoll(item.id)" @keydown.enter.prevent="openRoll(item.id)" @keydown.space.prevent="openRoll(item.id)"
          >
            <div class="cover">
              <img v-if="cover(item)" :src="cover(item)" loading="lazy" alt="" />
              <span v-else>—</span>
            </div>
            <div><strong>{{ item.theme }}</strong><small>{{ item.characterName }} · {{ stamp(item.borrowedAt) }}</small></div>
            <b>{{ statusLabels[item.status] }} ›</b>
          </div>
          <studio-button v-if="more" :loading="busy === 'more'" @click="loadMore">更早的胶卷</studio-button>
        </div>
        <div v-else-if="!film" key="borrow" class="loan">
          <div class="line">
            <strong>把相机借给谁？</strong>
            <span class="serial">24 H &nbsp; / &nbsp; 03 FRAMES</span>
          </div>
          <studio-input v-if="people.length > 10" v-model="search" type="search" aria-label="搜索角色" placeholder="搜索角色" />
          <div class="people">
            <div
              v-for="person in filtered" :key="person.id" class="person" role="button" tabindex="0"
              :class="{ chosen: who === person.id }" :aria-pressed="who === person.id" :title="person.display_name || person.name"
              @click="selectPerson(person)" @keydown.enter.prevent="selectPerson(person)" @keydown.space.prevent="selectPerson(person)"
            >
              <img v-if="person.avatar_path || person.standing_url" :src="person.avatar_path || person.standing_url" loading="lazy" alt="" />
              <i v-else>{{ (person.display_name || person.name).slice(0, 1) }}</i>
              <span>{{ person.display_name || person.name }}</span>
            </div>
          </div>
          <div v-if="!filtered.length" class="note">{{ people.length ? '没有匹配的角色' : '还没有可借相机的角色' }}</div>
          <label class="topic">拍摄主题
            <studio-input v-model="theme" :disabled="!!busy" maxlength="80" placeholder="今天帮我找三个红色的东西" />
          </label>
          <div class="line suggestions">
            <studio-button
              v-for="idea in ideas" :key="idea" variant="chip" size="xs" :active="theme === idea"
              :disabled="!!busy" @click="theme = idea"
            >
              {{ idea }}
            </studio-button>
          </div>
          <p class="note">借出 24 小时，按日程在后台最多拍三次。留白和失败也会用掉一格。归还后，各自选一张再揭晓。</p>
          <div class="actions">
            <studio-button
              variant="primary" :disabled="!selected || !theme.trim()" :loading="busy === 'borrow'"
              @click="submit('borrow')"
            >
              借给{{ selected?.display_name || selected?.name || '角色' }}
            </studio-button>
          </div>
        </div>
        <article v-else :key="film.id + ':' + film.status" class="roll">
          <div class="line">
            <studio-button v-if="tab === 'archive'" variant="link" size="compact" :disabled="!!busy" @click="openRoll(null)">‹ 往期胶卷</studio-button>
            <span>{{ film.characterName }} · {{ stamp(film.borrowedAt) }}</span>
            <span class="serial">{{ statusLabels[film.status] }} &nbsp; {{ photos.length }} / 3 张</span>
          </div>
          <h3>{{ film.theme }}</h3>
          <div class="strip">
            <section v-for="(shot, i) in slots" :key="i" class="frame">
              <div class="line"><b>0{{ i + 1 }}</b><time v-if="shot">{{ time(shot.takenAt) }}</time></div>
              <div
                v-if="shot?.imageUrl" class="image" role="button" tabindex="0" :aria-label="'放大第' + (i + 1) + '张'"
                @click="zoom(shot)" @keydown.enter.prevent="zoom(shot)" @keydown.space.prevent="zoom(shot)"
              >
                <img :src="shot.imageUrl" :alt="'第 ' + (i + 1) + ' 张'" />
              </div>
              <div v-else class="image placeholder" role="status">{{ placeholder(shot) }}</div>
              <studio-button
                v-if="film.status === 'blind' && shot?.imageUrl" block size="compact" :disabled="!!busy"
                :aria-pressed="pick === shot.id" @click="pick = shot.id"
              >
                {{ pick === shot.id ? '✓ 我选这张' : '选这张' }}
              </studio-button>
              <strong v-if="shot && film.status === 'revealed' && [film.userPick, film.characterPick].includes(shot.id)" class="mark">
                {{ film.userPick === film.characterPick ? '都选了这张' : film.userPick === shot.id ? '我选的' : film.characterName + '选的' }}
              </strong>
            </section>
          </div>
          <template v-if="film.status === 'active'">
            <div class="line">
              <span class="note">{{ film.hint || '立即拍摄会用掉一格底片。' }}</span>
              <span class="note">{{ stamp(film.dueAt) }} 归还</span>
            </div>
            <div v-if="confirmReturn" class="actions">
              <span class="note">归还后不能继续拍摄{{ photos.length || developing ? '。' : '，这卷会留空。' }}</span>
              <studio-button :disabled="!!busy" @click="confirmReturn = false">再等等</studio-button>
              <studio-button variant="primary" :loading="busy === 'return'" @click="submit('return')">确认归还</studio-button>
            </div>
            <div v-else class="actions">
              <studio-button :disabled="!!busy" @click="confirmReturn = true">提前归还</studio-button>
              <studio-button
                v-if="film.shots.length < 3" variant="primary" :loading="busy === 'shoot'"
                :disabled="!film.canShoot" @click="submit('shoot')"
              >
                立即拍摄
              </studio-button>
            </div>
          </template>
          <p v-else-if="film.status === 'returning'" class="note">相机已归还，最后一格还在冲印。</p>
          <div v-else-if="film.status === 'blind'" class="actions">
            <span class="note">{{ film.characterName }} 已选好，选定后不能更改。</span>
            <studio-button v-if="tab === 'camera'" :disabled="!!busy" @click="newRoll">先借下一卷</studio-button>
            <studio-button variant="primary" :loading="busy === 'pick'" :disabled="!pick" @click="submit('pick')">选定并揭晓</studio-button>
          </div>
          <template v-else>
            <blockquote v-if="film.status === 'revealed'">
              <strong>{{ film.userPick === film.characterPick ? '选中了同一张' : '各有所爱' }}</strong>
              <p>{{ film.characterName }}「{{ film.reason }}」</p>
            </blockquote>
            <p v-else class="note">这一卷没有成片，留白也没关系。</p>
            <div v-for="s in film.shots.filter(s => s.caption)" :key="s.id" class="caption">
              <b>0{{ s.frame }}</b> {{ s.caption }}
            </div>
            <div class="actions">
              <studio-button v-if="tab === 'camera'" :disabled="!!busy" @click="newRoll">再借一次</studio-button>
              <studio-button v-if="film.status === 'revealed'" :disabled="!!busy" @click="collectPhoto">我的选片 · 纪念盒</studio-button>
              <studio-button
                v-if="film.status === 'revealed'" variant="primary" :loading="busy === 'discuss'"
                @click="submit('discuss')"
              >
                去私聊聊这卷
              </studio-button>
            </div>
          </template>
        </article>
      </Transition>
    </section>
  </linshe-modal>
  <Teleport to="body">
    <div style="--vel-z-index: 14000">
      <ImageLightbox
        :visible="preview" :imgs="images" :index="previewIndex" :prompt-editable="false"
        :show-regenerate="false" :show-upscale="false" :show-delete="false" @hide="preview = false"
      />
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { borrowCamera, cameraAction, getCameraFilms } from '../../api/borrowedCamera.js'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import ImageLightbox from '../ImageLightbox.vue'
import StudioButton from './StudioButton.vue'
import StudioInput from './StudioInput.vue'

const props = defineProps({ characters: Array, initialCharacter: [String, Number] })
const visible = defineModel({ type: Boolean })
const router = useRouter()
const tabs = [{ label: '相机', value: 'camera' }, { label: '往期胶卷', value: 'archive' }]
const ideas = ['三个红色的东西', '今天的光', '被遗忘的角落']
const statusLabels = { active: '借出中', returning: '冲印中', blind: '待盲选', empty: '留白', revealed: '已揭晓' }
const tab = ref('camera'), archivedId = ref(null)
const who = ref(null), search = ref(''), theme = ref('')
const people = computed(() => (props.characters || []).filter(p => Number.isSafeInteger(p.id) && p.id > 0))
const filtered = computed(() => people.value.filter(p =>
  (p.display_name || p.name).toLowerCase().includes(search.value.trim().toLowerCase())))
const selected = computed(() => people.value.find(p => p.id === who.value))
const ready = ref(false), loading = ref(false), busy = ref(''), error = ref('')
const rolls = ref([]), more = ref(false), pick = ref(null), confirmReturn = ref(false)
const active = computed(() => rolls.value.find(f => ['active', 'returning'].includes(f.status)))
const archive = computed(() => rolls.value.filter(f => f.id !== active.value?.id))
const resultId = ref(null)
const film = computed(() => tab.value === 'archive' ? archive.value.find(f => f.id === archivedId.value)
  : active.value || rolls.value.find(f => f.id === resultId.value))
const photos = computed(() => film.value?.shots.filter(s => s.imageUrl) || [])
const slots = computed(() => [0, 1, 2].map(i => film.value?.shots[i]))
const developing = computed(() => film.value?.shots.some(s => ['queued', 'rendering'].includes(s.status)))
const images = computed(() => photos.value.map(s => s.imageUrl))
const preview = ref(false), previewIndex = ref(0)
const time = ms => new Date(ms).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
const stamp = ms => new Date(ms).toLocaleDateString('zh-CN') + ' ' + time(ms)
let timer, revision = 0, destination

function cover(item) {
  return item.shots.find(s => s.id === item.characterPick)?.imageUrl || item.shots.find(s => s.imageUrl)?.imageUrl
}
function placeholder(shot) {
  if (!shot) return film.value?.status === 'active' ? '待取景' : '留白'
  return shot.error || ({ queued: '已排队', rendering: '冲印中', blank: '留白' })[shot.status]
}
function zoom(shot) {
  previewIndex.value = photos.value.findIndex(s => s.id === shot.id)
  preview.value = true
}
function selectPerson(person) {
  if (!busy.value) who.value = person.id
}
function openRoll(id) {
  if (!busy.value) archivedId.value = id
}
function newRoll() {
  resultId.value = null
  theme.value = ''
  search.value = ''
}
watch(tab, () => { archivedId.value = null })
watch(() => film.value?.id, () => { pick.value = null; confirmReturn.value = false })

function scheduleRefresh() {
  clearTimeout(timer)
  if (!visible.value || !active.value || busy.value) return
  timer = setTimeout(refresh, active.value.shots.some(s => ['queued', 'rendering'].includes(s.status)) ? 3000 : 20000)
}

async function refresh() {
  if (!visible.value || busy.value) return
  const token = ++revision
  loading.value = !ready.value
  try {
    const page = await getCameraFilms()
    if (token !== revision) return
    const previous = active.value?.id
    const older = page.more ? rolls.value.filter(item => item.id < page.films.at(-1).id) : []
    if (!older.length) more.value = page.more
    rolls.value = [...page.films, ...older]
    if (!ready.value && ['blind', 'empty'].includes(page.films[0]?.status)) resultId.value = page.films[0].id
    if (previous && !active.value) resultId.value = previous
    ready.value = true
    error.value = ''
  } catch (e) {
    if (token === revision) error.value = e.message
  } finally {
    if (token === revision) {
      loading.value = false
      scheduleRefresh()
    }
  }
}

async function loadMore() {
  if (busy.value) return
  busy.value = 'more'
  const token = ++revision
  try {
    const page = await getCameraFilms(rolls.value.at(-1).id)
    if (token !== revision) return
    rolls.value.push(...page.films)
    more.value = page.more
    error.value = ''
  } catch (e) {
    if (token === revision) error.value = e.message
  } finally {
    busy.value = ''
    scheduleRefresh()
  }
}

async function submit(action) {
  if (busy.value) return
  const token = ++revision
  busy.value = action
  error.value = ''
  try {
    const updated = action === 'borrow'
      ? await borrowCamera(who.value, theme.value.trim())
      : await cameraAction(film.value.id, action, pick.value)
    if (token !== revision) return
    if (action === 'discuss') {
      destination = '/chat/' + updated.characterId
      visible.value = false
      return
    }
    if (action === 'borrow') {
      rolls.value.unshift(updated)
      theme.value = ''
    } else {
      const index = rolls.value.findIndex(f => f.id === updated.id)
      rolls.value[index] = updated
    }
    if (tab.value === 'camera') resultId.value = updated.id
    confirmReturn.value = false
  } catch (e) {
    if (token === revision) error.value = e.message
  } finally {
    busy.value = ''
    scheduleRefresh()
  }
}

function stop() {
  ++revision
  clearTimeout(timer)
}
watch(visible, open => {
  stop()
  if (!open) return
  tab.value = 'camera'
  ready.value = false
  rolls.value = []
  archivedId.value = resultId.value = pick.value = null
  confirmReturn.value = false
  error.value = search.value = ''
  who.value = Number(props.initialCharacter) || null
  refresh()
})
onBeforeUnmount(stop)
function collectPhoto() {
  destination = { path: '/chat/' + film.value.characterId, query: { keepsake: 'photo.' + film.value.userPick } }
  visible.value = false
}
function afterLeave() {
  if (destination) router.push(destination)
  destination = null
}
</script>

<style scoped>
.camera, .loan, .roll, .archive, .topic { display:grid; min-width:0; grid-template-columns:minmax(0,1fr); gap:14px; }
.camera { color:var(--studio-ink); font-size:var(--fs-sm); line-height:1.6; overflow-wrap:anywhere; }
.line, .actions { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px 12px; }
.actions { justify-content:flex-end; }
.actions .note { margin-right:auto; flex:1 1 180px; }
.actions > * { min-width:0; max-width:100%; }
.suggestions { justify-content:flex-start; }
.line strong, .topic, .roll h3 { font-weight:900; font-size:var(--fs-md); }
.serial, .warning, .caption b, .record b { color:var(--studio-tag); font-weight:850; }
.serial { font-family:monospace; letter-spacing:.04em; }
.topic { gap:6px; }
.note, .record small, .caption, blockquote p { margin:0; font-size:var(--fs-sm); line-height:1.7; color:var(--studio-muted); }
.people { display:grid; grid-template-columns:repeat(auto-fill,minmax(80px,1fr)); gap:6px; padding:6px; max-height:26dvh; overflow-y:auto; }
.person, .image[role], .record { cursor:pointer; text-align:center; }
.person { display:grid; justify-items:center; gap:5px; min-width:0; padding:7px; background:var(--studio-film); color:var(--studio-film-text); position:relative; }
.person img, .person i { width:100%; aspect-ratio:1; border-radius:50%; object-fit:cover; background:var(--studio-film-edge); display:grid; place-items:center; font-size:var(--fs-xl); }
.person span { width:100%; font-size:var(--fs-xs); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.person::after { content:''; position:absolute; inset:-2px; transform:rotate(-3deg); border:2px solid var(--studio-shutter); border-radius:38% 12% 35% 8%; opacity:0; transition:opacity .3s; }
.person.chosen::after { opacity:1; }
.camera [role="button"]:focus-visible { outline:2px solid var(--studio-tag); outline-offset:2px; }
.roll h3 { margin:0; font-size:var(--fs-xl); }
.strip { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:clamp(6px,2vw,16px); padding:21px 12px; position:relative; background:var(--studio-film); color:var(--studio-film-text); }
.strip::before, .strip::after { content:''; height:6px; position:absolute; inset:6px 12px auto; background:repeating-linear-gradient(90deg,var(--studio-perforation) 0 10px,transparent 10px 20px); }
.strip::after { top:auto; bottom:6px; }
.frame { min-width:0; display:flex; flex-direction:column; gap:7px; }
.frame .line { font:700 var(--fs-xs)/1.5 monospace; color:var(--studio-film-muted); gap:3px; }
.frame b, .mark { color:var(--studio-shutter); }
.image { aspect-ratio:4/3; width:100%; display:grid; place-items:center; background:var(--studio-film-edge); }
.image, .cover { grid-template: minmax(0,1fr) / minmax(0,1fr); }
.image[role] { cursor:zoom-in; }
.image img, .cover img { display:block; width:100%; height:100%; object-fit:contain; min-height:0; }
.image img { animation:expose .3s ease both; }
.placeholder, .mark { font-size:var(--fs-xs); text-align:center; padding:4px; line-height:1.45; }
blockquote { margin:0; border-left:4px solid var(--studio-tag); padding:4px 14px; }
blockquote p { color:var(--studio-ink); margin-top:4px; }
.caption { display:flex; gap:10px; }
.record { display:grid; grid-template-columns:80px minmax(0,1fr) auto; align-items:center; gap:12px; text-align:left; border-bottom:1px dashed var(--studio-line); padding:0 0 12px; }
.record small { display:block; font-size:var(--fs-xs); }
.cover { aspect-ratio:4/3; background:var(--studio-film); color:var(--studio-film-muted); display:grid; place-items:center; }
.develop-enter-active, .develop-leave-active { transition:opacity .3s ease; }
.develop-enter-from, .develop-leave-to { opacity:0; }
@keyframes expose { from { opacity:0; } to { opacity:1; } }
@media(max-width:520px) {
  .strip { padding-inline:6px; }
  .people { grid-template-columns:repeat(auto-fill,minmax(68px,1fr)); }
  .frame .line { font-size:11px; }
  .record { grid-template-columns:52px minmax(0,1fr) auto; gap:8px; }
  .actions .note { flex-basis:100%; }
  .suggestions { gap:6px; }
}
</style>
