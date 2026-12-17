<template>
  <linshe-button size="sm" @click="start">导航排序</linshe-button>
  <linshe-modal v-model="open" title="导航排序" wide @after-leave="clear">
    <section class="nav-editor">
      <p v-if="stale" role="alert" class="problem">导航已变化，请重新载入后调整。</p>
      <p v-else-if="error" role="alert" class="problem">{{ error }}</p>
      <p v-else role="status">{{ notice || '拖动或用箭头调整顺序。只影响此浏览器的导航，不改变扩展执行顺序。' }}</p>
      <div class="actions">
        <linshe-select
          v-if="options.length > 1" class="group" v-model="group" :options="options"
          size="sm" aria-label="选择导航分组" @update:model-value="resetDrag"
        />
        <linshe-button size="sm" variant="link" @click="loadFile">导入布局</linshe-button>
        <linshe-button size="sm" variant="link" @click="exportFile">导出布局</linshe-button>
      </div>
      <div ref="list" class="list">
        <Transition name="nav-switch" mode="out-in">
          <TransitionGroup :key="group" tag="ol" name="nav-row" :aria-label="group === 'main' ? '一级导航' : '子页顺序'">
            <li
              v-for="(item, index) in rows" :key="item.key" :data-key="item.key"
              :class="{ above: over === index && dragging > index, below: over === index && dragging < index }"
              :draggable="!stale" @dragstart="drag($event, index)" @dragend="resetDrag"
              @dragover="enter($event, index)" @drop="drop($event, index)"
              @keydown.alt.up.prevent="move(index, index - 1)" @keydown.alt.down.prevent="move(index, index + 1)"
            >
              <span class="index">{{ index + 1 }}</span>
              <nav-icon :item="item" :size="21" />
              <div class="name">
                <strong>{{ item.title }}</strong>
                <small v-if="!item.builtin">{{ item.key }}</small>
              </div>
              <linshe-button size="sm" variant="link" :disabled="stale || !index" :aria-label="'置顶' + item.title" @click="move(index, 0)">置顶</linshe-button>
              <linshe-button size="sm" variant="icon" touch-target :disabled="stale || !index" :aria-label="'上移' + item.title" @click="move(index, index - 1)">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v14" /></svg>
              </linshe-button>
              <linshe-button size="sm" variant="icon" touch-target :disabled="stale || index === rows.length - 1" :aria-label="'下移' + item.title" @click="move(index, index + 1)">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7 7 7-7M12 5v14" /></svg>
              </linshe-button>
            </li>
          </TransitionGroup>
        </Transition>
      </div>
    </section>
    <template #footer>
      <linshe-button size="sm" variant="link" :disabled="stale || !Object.keys(draft).length" @click="reset">恢复全部默认</linshe-button>
      <linshe-button @click="open = false">取消</linshe-button>
      <linshe-button v-if="stale" variant="primary" @click="start">重新载入</linshe-button>
      <linshe-button v-else variant="primary" :disabled="!changed" @click="save">保存顺序</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, nextTick, ref, shallowRef } from 'vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import NavIcon from '../NavIcon.vue'
import { chooseFile, downloadJson } from '../../api/mods.js'
import {
  navGroups, navPreference, navigationGroups, moved, withOrder, saveLayout,
  parseLayout, importLayout, layoutFile, layoutLimit,
} from '../../stores/modNavigation.js'

const toast = inject('toast', null)
const open = ref(false), group = ref('main'), list = ref(null), draft = shallowRef({})
const notice = ref(''), error = ref(''), initial = ref(''), dragging = ref(-1), over = ref(-1)
const signature = computed(() => JSON.stringify([navPreference.value, layoutFile(navGroups.value)]))
const stale = computed(() => open.value && initial.value !== signature.value)
const changed = computed(() => JSON.stringify(draft.value) !== JSON.stringify(navPreference.value))
const groups = computed(() => navigationGroups(draft.value))
const rows = computed(() => groups.value[group.value] ?? [])
const options = computed(() => [{ value: 'main', label: '一级导航' },
  ...groups.value.main.filter(item => groups.value[item.key]).map(item =>
    ({ value: item.key, label: item.title + ' · 子页', title: item.key }))])
let session = 0
function clear() {
  session++
  error.value = notice.value = ''
  resetDrag()
}
function start() {
  clear()
  initial.value = signature.value
  group.value = 'main'
  draft.value = navPreference.value
  open.value = true
}
function reset() {
  draft.value = {}
  error.value = ''
  notice.value = '全部导航和子页已按默认顺序预览，保存后生效。'
}
function move(from, to) {
  if (stale.value) return
  const order = moved(rows.value, from, to)
  if (!order) return
  const label = rows.value[from].title
  draft.value = withOrder(draft.value, group.value, order)
  error.value = ''
  notice.value = label + ' 已移至第 ' + (to + 1) + ' 位，保存后生效。'
  nextTick(() => list.value?.querySelectorAll('li')[to]?.scrollIntoView({ block: 'nearest' }))
}
function save() {
  if (stale.value || !changed.value) return
  try {
    saveLayout(draft.value)
    open.value = false
    toast?.('导航顺序已保存')
  } catch (e) { error.value = e.message }
}
function resetDrag() { dragging.value = over.value = -1 }
function drag(event, index) {
  dragging.value = index
  event.dataTransfer.effectAllowed = 'move'
  event.dataTransfer.setData('text/plain', rows.value[index].key)
}
function enter(event, index) {
  if (dragging.value < 0) return
  event.preventDefault()
  over.value = index
}
function drop(event, index) {
  if (dragging.value < 0) return
  event.preventDefault()
  event.stopPropagation()
  move(dragging.value, index)
  resetDrag()
}
function exportFile() {
  downloadJson('linshe-navbar.json', layoutFile(groups.value))
}
function loadFile() {
  const token = ++session
  chooseFile('.json', async file => {
    try {
      if (file.size > layoutLimit) throw Error('布局文件过大')
      const source = parseLayout(await file.text())
      if (session !== token || !open.value || stale.value) return
      const { next, matches } = importLayout(draft.value, source)
      draft.value = next
      error.value = ''
      notice.value = '已匹配 ' + matches + ' 个入口。只排列当前已有的项目，保存后生效。'
    } catch (e) {
      if (session === token) error.value = e instanceof SyntaxError ? '请选择有效的布局 JSON' : e.message
    }
  })
}
</script>

<style scoped>
.nav-editor { display: grid; gap: 10px; min-width: 0; color: var(--text-secondary); font-size: var(--fs-base); line-height: 1.55; }
.nav-editor p { margin: 0; }
.problem { color: var(--danger); }
.actions { display: flex; gap: 4px 10px; align-items: center; flex-wrap: wrap; }
.group { flex: 1 1 160px; min-width: 0; max-width: 100%; }
.list { min-width: 0; }
.list ol { list-style: none; margin: 0; padding: 0; }
.list li {
  display: flex; gap: 8px; align-items: center; border-bottom: 1px solid var(--border);
  min-width: 0; padding: 6px 2px; cursor: grab; color: var(--text-primary);
}
.list li.above { box-shadow: inset 0 2px var(--accent); }
.list li.below { box-shadow: inset 0 -2px var(--accent); }
.list li > svg { flex: none; color: var(--accent); }
.index { width: 2ch; text-align: right; color: var(--text-secondary); font-variant-numeric: tabular-nums; }
.name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.name small { display: block; color: var(--text-secondary); font-size: var(--fs-xs); }
.nav-row-move { transition: transform .3s var(--ease-out); }
.nav-switch-enter-active, .nav-switch-leave-active { transition: opacity .3s ease; }
.nav-switch-enter-from, .nav-switch-leave-to { opacity: 0; }
@media (max-width: 480px) {
  .list li { gap: 3px; }
  .name small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
}
</style>
