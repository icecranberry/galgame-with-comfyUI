import { createApp } from 'vue'
import App from './App.vue'
const app = createApp(App)
app.mount('#game')
window.addEventListener('pagehide', () => app.unmount(), { once: true })
