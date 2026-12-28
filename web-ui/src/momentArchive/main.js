import { createApp } from 'vue'
import '../styles/tokens.css'
import ArchivePacker from './ArchivePacker.vue'

const theme = window.matchMedia('(prefers-color-scheme: dark)')
function syncTheme() {
  document.documentElement.dataset.theme = theme.matches ? 'dark' : 'warm'
}
syncTheme()
theme.addEventListener('change', syncTheme)
createApp(ArchivePacker).mount('#app')
