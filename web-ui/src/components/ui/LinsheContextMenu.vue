<template>
  <Teleport to="body">
    <TransitionGroup name="lcm">
      <div
        v-for="(panel, level) in panels"
        :key="panel.key"
        :ref="el => (panelEls[level] = el)"
        class="lcm-panel"
        :style="{ left: panel.x + 'px', top: panel.y + 'px' }"
        role="menu"
        tabindex="-1"
        @contextmenu="close()"
      >
        <template v-for="(item, index) in panel.items" :key="index">
          <div v-if="item.divider" class="lcm-divider" role="separator"></div>
          <div
            v-else
            class="lcm-item"
            :class="{ active: panel.active === index, 'is-disabled': !item.enabled, danger: item.danger }"
            :role="item.checked === undefined ? 'menuitem' : 'menuitemcheckbox'"
            :aria-checked="item.checked"
            :aria-disabled="item.enabled ? undefined : 'true'"
            :aria-haspopup="item.children ? 'menu' : undefined"
            :aria-expanded="item.children ? panels[level + 1]?.parentIndex === index : undefined"
            @mouseenter="hover(level, index, $event.currentTarget)"
            @click="activate(level, index, $event.currentTarget)"
          >
            <svg v-if="item.checked === true" class="lcm-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span v-else-if="panel.hasChecks" class="lcm-check" aria-hidden="true"></span>
            <span class="lcm-label">{{ item.label }}</span>
            <svg v-if="item.children" class="lcm-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>
          </div>
        </template>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick, inject, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { contextMenu, closeContextMenu, runMenuItem, yieldNextContextMenu } from '../../composables/useContextMenu.js'

const EDGE = 8
const toast = inject('toast', null)
const env = { router: useRouter(), toast, confirm: inject('confirm', null) }
const panels = ref([])
const panelEls = []
let panelSeq = 0

function place(level, anchor) {
  const panel = panels.value[level]
  const el = panelEls[level]
  if (!panel || !el) return
  const { width, height } = el.getBoundingClientRect()
  let { x, y } = panel
  if (anchor) {
    x = anchor.right - 4
    if (x + width > innerWidth - EDGE) x = anchor.left - width + 4
    y = anchor.top - 4
  }
  panel.x = Math.max(EDGE, Math.min(x, innerWidth - width - EDGE))
  panel.y = Math.max(EDGE, Math.min(y, innerHeight - height - EDGE))
}

watch(contextMenu, async (menu) => {
  removeGlobalListeners()
  if (!menu) {
    panels.value = []
    return
  }
  panels.value = [{ key: ++panelSeq, items: menu.items, hasChecks: hasChecks(menu.items), x: menu.x, y: menu.y, active: -1, parentIndex: -1 }]
  await nextTick()
  place(0)
  panelEls[0]?.focus({ preventScroll: true })
  addGlobalListeners()
})

async function openSub(level, index, anchorEl, selectFirst = false) {
  const item = panels.value[level].items[index]
  if (panels.value[level + 1]?.parentIndex === index) return
  panels.value.splice(level + 1)
  if (!item.children || !item.enabled) return
  panels.value.push({
    key: ++panelSeq,
    items: item.children,
    hasChecks: hasChecks(item.children),
    x: 0,
    y: 0,
    active: selectFirst ? firstEnabled(item.children, 1, -1) : -1,
    parentIndex: index,
  })
  await nextTick()
  place(level + 1, anchorEl.getBoundingClientRect())
}

function hover(level, index, el) {
  panels.value[level].active = index
  openSub(level, index, el)
}

async function activate(level, index, el) {
  const item = panels.value[level].items[index]
  if (!item.enabled) return
  if (item.children) {
    openSub(level, index, el, true)
    return
  }
  const { context } = contextMenu.value
  close()
  try {
    await runMenuItem(item, context, env)
  } catch (error) {
    toast?.(error?.message || '操作失败', 'error')
  }
}

function close(restoreFocus = false) {
  const trigger = contextMenu.value?.trigger
  closeContextMenu()
  if (restoreFocus && trigger?.tabIndex >= 0) trigger.focus({ preventScroll: true })
}

function hasChecks(items) {
  return items.some(item => item.checked !== undefined)
}

function firstEnabled(items, step, from) {
  const count = items.length
  if (from < 0) from = step > 0 ? -1 : count
  for (let i = 1; i <= count; i++) {
    const index = (((from + step * i) % count) + count) % count
    if (!items[index].divider && items[index].enabled) return index
  }
  return -1
}

function itemEl(level, index) {
  return panelEls[level]?.querySelectorAll('.lcm-item, .lcm-divider')[index]
}

function onKeydown(event) {
  const level = panels.value.length - 1
  const panel = panels.value[level]
  if (!panel) return
  const key = event.key
  if (key === 'Escape' || key === 'Tab') {
    event.preventDefault()
    close(true)
  } else if (key === 'ArrowDown' || key === 'ArrowUp') {
    event.preventDefault()
    panel.active = firstEnabled(panel.items, key === 'ArrowDown' ? 1 : -1, panel.active)
  } else if (key === 'ArrowRight' && panel.active >= 0 && panel.items[panel.active].children) {
    event.preventDefault()
    openSub(level, panel.active, itemEl(level, panel.active), true)
  } else if (key === 'ArrowLeft' && level > 0) {
    event.preventDefault()
    panels.value.splice(level)
  } else if ((key === 'Enter' || key === ' ') && panel.active >= 0) {
    event.preventDefault()
    activate(level, panel.active, itemEl(level, panel.active))
  }
}

function isInside(target) {
  return panelEls.some(el => el?.contains(target))
}

function onPointerDown(event) {
  if (isInside(event.target)) return
  if (event.button === 2) yieldNextContextMenu()
  close()
}

function onScroll(event) {
  if (!isInside(event.target)) close()
}

function onViewportChange() {
  close()
}

function addGlobalListeners() {
  document.addEventListener('pointerdown', onPointerDown, true)
  document.addEventListener('keydown', onKeydown, true)
  document.addEventListener('scroll', onScroll, true)
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('blur', onViewportChange)
}

function removeGlobalListeners() {
  document.removeEventListener('pointerdown', onPointerDown, true)
  document.removeEventListener('keydown', onKeydown, true)
  document.removeEventListener('scroll', onScroll, true)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('blur', onViewportChange)
}

onUnmounted(removeGlobalListeners)
</script>

<style scoped>
.lcm-panel {
  position: fixed;
  z-index: var(--z-popover, 11000);
  min-width: 168px;
  max-width: min(280px, calc(100vw - 16px));
  max-height: calc(100dvh - 16px);
  overflow-y: auto;
  padding: 4px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06);
  outline: none;
  user-select: none;
  transform-origin: top left;
}

.lcm-item {
  display: flex; align-items: center; gap: 8px;
  padding: 9px 10px;
  border-radius: 6px;
  font-size: 13px;
  color: var(--text-bright);
  cursor: pointer;
  text-align: left;
  transition: background var(--dur-fast, 0.15s) ease, color var(--dur-fast, 0.15s) ease;
}
.lcm-item.active { background: rgba(var(--accent-rgb), 0.08); color: var(--accent); }
.lcm-item.danger { color: var(--danger); }
.lcm-item.danger.active { background: rgba(255, 77, 79, 0.1); color: var(--danger); }
.lcm-item.is-disabled { opacity: 0.45; cursor: default; }
.lcm-item.is-disabled.active { background: transparent; color: var(--text-bright); }

.lcm-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lcm-check { flex-shrink: 0; width: 14px; color: var(--accent); }
.lcm-chevron { flex-shrink: 0; margin-left: 8px; opacity: 0.6; }

.lcm-divider { height: 1px; margin: 4px 6px; background: var(--border); }

@media (pointer: coarse) {
  .lcm-item { padding: 11px 12px; font-size: 14px; }
}

.lcm-enter-active { transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lcm-leave-active { transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1); pointer-events: none; }
.lcm-enter-from,
.lcm-leave-to { opacity: 0; transform: scale(0.96); }

@media (prefers-reduced-motion: reduce) {
  .lcm-item { transition: none; }
}
</style>
