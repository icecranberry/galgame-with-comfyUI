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
  { path: '/standing-display', component: StandingDisplayView, meta: { standingDisplay: true, title: '形象展示' } },
  { path: '/games', component: () => import('./views/GameCenter.vue'), meta: { title: '游戏' } },
  { path: '/games/:gameId', component: () => import('./views/GamePlayer.vue'), meta: { gamePlayer: true, title: '游戏' } },
  { path: '/', redirect: '/chat' },
  { path: '/chat', component: ChatView, meta: { title: '聊天' } },
  { path: '/god-says', component: GodSaysView, meta: { title: '神说' } },
  { path: '/chat/:id', component: ChatView, meta: { title: '聊天' } },
  { path: '/group/:id', component: GroupChatView, meta: { title: '群聊' } },
  { path: '/moments', component: MomentsView, meta: { title: '朋友圈' } },
  { path: '/events', component: EventsView, meta: { title: '奇遇' } },
  { path: '/town', component: TownView, meta: { title: '世界' }, props: route => ({ initialPanel: route.query.panel === 'life' ? 'life' : '' }) },
  { path: '/schedule', component: ScheduleView, meta: { title: '日程' } },
  { path: '/gallery', component: GalleryView, meta: { title: '相册' } },
  { path: '/media', component: MediaView, meta: { title: '媒体' } },
  { path: '/tavern', component: TavernView, meta: { title: '酒馆' } },
  { path: '/photo-studio', component: PhotoStudioView, meta: { title: '照相馆' } },
  { path: '/mailbox', component: MailboxView, meta: { title: '信箱' } },
  { path: '/backpack', component: BackpackView, meta: { title: '背包' } },
  { path: '/settings', component: SettingsView, meta: { title: '设置' } },
  { path: '/settings/memory', component: MemorySettingsView, meta: { title: '聊天记忆' } },
  { path: '/settings/maibot', component: MaibotBridgeView, meta: { title: 'MaiBot 桥接' } },
]

const router = createRouter({ history: createWebHashHistory(), routes })
const pinia = createPinia()

const app = createApp(App).use(router).use(pinia)
app.directive('context-menu', vContextMenu)
router.isReady().then(() => app.mount('#app'))
