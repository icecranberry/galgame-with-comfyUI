import '../src/styles/tokens.css'
import '../src/styles/base.css'
import '../src/styles/components.css'
import '../src/styles/animations.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import { initTheme } from '../src/theme.js'
import { observeMods } from '../src/stores/mods.js'
import { startUnifiedStream } from '../src/stores/unifiedStream.js'
import ModsView from '../src/views/ModsView.vue'
import Workshop from './Workshop.vue'

initTheme()
const app = createApp(Workshop)
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/extensions/:extension/:page', component: () => import('../src/views/ModPage.vue') },
    { path: '/:pathMatch(.*)*', component: ModsView, props: { sandbox: true } },
  ],
})
app.use(createPinia())
app.use(router)
app.mount('#app')
observeMods(router)
startUnifiedStream()
