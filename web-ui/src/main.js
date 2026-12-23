// 全局样式体系：字体 → token → 基础 → 组件类 → 动效
// HarmonyOS Sans 由 Vite 打包（src/assets/fonts），与旧版字体加载方式一致
import './assets/fonts/fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/animations.css'
import { initTheme } from './theme.js'

// 挂载前同步应用本地主题，避免首帧闪烁
initTheme()

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './AppRoot.vue'
import { vContextMenu } from './composables/useContextMenu.js'
import StandingDisplayView from './views/StandingDisplayView.vue'
import ChatView from './views/ChatView.vue'
import MomentsView from './views/MomentsView.vue'
import EventsView from './views/EventsView.vue'
import ScheduleView from './views/ScheduleView.vue'
import GalleryView from './views/GalleryView.vue'
import MediaView from './views/MediaView.vue'
import TavernView from './views/TavernView.vue'
import MailboxView from './views/MailboxView.vue'
import BackpackView from './views/BackpackView.vue'
import SettingsView from './views/SettingsView.vue'
import MemorySettingsView from './views/MemorySettingsView.vue'
import MaibotBridgeView from './views/MaibotBridgeView.vue'
import GroupChatView from './views/GroupChatView.vue'
import TownView from './views/TownView.vue'
import GodSaysView from './views/GodSaysView.vue'
import PhotoStudioView from './views/PhotoStudioView.vue'

const routes = [
  { path: '/standing-display', component: StandingDisplayView, meta: { standingDisplay: true } },
  { path: '/games', component: () => import('./views/GameCenter.vue') },
  { path: '/games/:gameId', component: () => import('./views/GamePlayer.vue'), meta: { gamePlayer: true } },
  { path: '/', redirect: '/chat' },
  { path: '/chat', component: ChatView },
  { path: '/god-says', component: GodSaysView },
  { path: '/chat/:id', component: ChatView },
  { path: '/group/:id', component: GroupChatView },
  { path: '/moments', component: MomentsView },
  { path: '/events', component: EventsView },
  { path: '/town', component: TownView, props: route => ({ initialPanel: route.query.panel === 'life' ? 'life' : '' }) },
  { path: '/schedule', component: ScheduleView },
  { path: '/gallery', component: GalleryView },
  { path: '/media', component: MediaView },
  { path: '/tavern', component: TavernView, beforeEnter: to => to.query.life === '1' ? '/tavern/life' : true },
  { path: '/tavern/life', component: () => import('./views/LifeTrajectoriesView.vue'), meta: { fullPage: true } },
  { path: '/photo-studio', component: PhotoStudioView },
  { path: '/mailbox', component: MailboxView },
  { path: '/backpack', component: BackpackView },
  { path: '/settings', component: SettingsView },
  { path: '/extensions/:extension/:page', component: () => import('./views/ModPage.vue') },
  { path: '/settings/mods', component: () => import('./views/ModsView.vue') },
  { path: '/settings/memory', component: MemorySettingsView },
  { path: '/settings/maibot', component: MaibotBridgeView },
]

const router = createRouter({ history: createWebHashHistory(), routes })
const pinia = createPinia()

const app = createApp(App).use(router).use(pinia)
app.directive('context-menu', vContextMenu)
router.isReady().then(() => app.mount('#app'))
