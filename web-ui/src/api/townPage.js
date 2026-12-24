// 一个前台会话对应一个许可。离开世界或切后台就撤销，恢复后需新的主动请求。
let townPage = ''
let townPulse
function townVisibility(visible) {
  if (!townPage) return
  fetch('/api/town/ai/page', {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page: townPage, visible }),
  }).catch(() => {})
}
export function leaveTownPage() {
  clearInterval(townPulse)
  townVisibility(false)
  townPage = ''
}
export function townPageHeader() {
  if (typeof document === 'undefined' || document.hidden) return {}
  if (!townPage) {
    townPage = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now()
    townPulse = setInterval(() => townVisibility(true), 20000)
  }
  return { 'X-Town-Page': townPage }
}
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) leaveTownPage()
  })
  window.addEventListener('pagehide', leaveTownPage)
}
