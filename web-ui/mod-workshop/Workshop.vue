<template>
  <div class="workshop-banner">
    <div>
      <strong>邻舍.EXE · 本机试装台</strong>
      <span>试装数据在退出进程时清空，与正式存档隔离。</span>
    </div>
    <linshe-button size="sm" @click="swapTheme">切换到{{ dark ? '暖色' : '暗夜' }}</linshe-button>
  </div>
  <nav v-if="modules.length" class="module-preview" aria-label="一级导航预览">
    <router-link to="/settings/mods" class="module-manage">Mod 管理</router-link>
    <div class="items">
      <router-link
        v-for="item in modules" :key="item.key" :to="item.path" :title="item.key"
        :aria-current="activeKey === item.key ? 'page' : undefined"
      >
        <nav-icon :item="item" :size="18" />
        {{ item.title }}
      </router-link>
    </div>
  </nav>
  <router-view v-slot="{ Component, route }">
    <component :is="Component" :key="route.params.extension ? route.path : 'management'" />
  </router-view>
  <Transition name="feedback">
    <div v-if="message" class="feedback" role="status">{{ message }}</div>
  </Transition>
</template>

<script setup>
import { computed, provide, ref, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { codePages } from '../src/stores/modCode.js'
import { navbarItems } from '../src/stores/modNavigation.js'
import { activeNavKey } from '../src/utils/modNavigation.js'
import NavIcon from '../src/components/NavIcon.vue'
import { getSavedTheme, applyThemeMode } from '../src/theme.js'
import LinsheButton from '../src/components/ui/LinsheButton.vue'

const dark = ref(getSavedTheme() === 'dark')
const route = useRoute()
const modules = computed(() => navbarItems.value.filter(row => !row.builtin))
const activeKey = computed(() => activeNavKey(route, codePages.value))
function swapTheme() {
  dark.value = !dark.value
  applyThemeMode(dark.value ? 'dark' : 'warm')
}
const message = ref('')
let timer
provide('toast', text => {
  message.value = text
  clearTimeout(timer)
  timer = setTimeout(() => { message.value = '' }, 2500)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped>
.module-preview, .items, .module-preview a { display: flex; align-items: center; gap: 8px; }
.module-preview {
  flex: none; min-width: 0; padding: 6px max(12px, calc((100vw - 1080px) / 2));
  border-bottom: 1px solid var(--border); background: var(--bg-secondary);
}
.items { min-width: 0; overflow-x: auto; padding-block: 2px; }
.module-preview a {
  flex: none; color: var(--text-primary); text-decoration: none; padding: 8px 10px;
  border-radius: var(--radius-md); font-size: var(--fs-base); transition: background-color .3s ease;
}
.module-preview a[aria-current="page"] { color: var(--accent); background: rgba(var(--accent-rgb), .11); }
.module-preview a:hover { background-color: var(--bg-hover); }
.module-preview .module-manage { color: var(--text-secondary); font-weight: 600; }
.workshop-banner { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex: none;
  background: var(--bg-secondary); padding: 14px max(16px, calc((100vw - 1080px) / 2));
  border-bottom: 1px solid var(--border); color: var(--text-secondary); font-size: var(--fs-base); line-height: 1.6; }
.workshop-banner strong { color: var(--text-bright); margin-right: 14px; }
.feedback { position: fixed; left: 50%; bottom: 24px; z-index: 20; transform: translateX(-50%); padding: 12px 18px;
  pointer-events: none; background: var(--text-bright); color: var(--bg-primary); border-radius: var(--radius-lg); font-size: var(--fs-md); }
.feedback-enter-active, .feedback-leave-active { transition: opacity .3s var(--ease-out); }
.feedback-enter-from, .feedback-leave-to { opacity: 0; }
@media (max-width: 640px) { .workshop-banner strong { display: block; } }
</style>
