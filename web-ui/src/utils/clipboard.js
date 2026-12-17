// 本地 HTTP 或剪贴板权限受限时，尝试浏览器仍支持的复制命令。
export async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch {
      // 部分浏览器允许用户点击触发的传统复制。
    }
  }
  const previous = document.activeElement
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.readOnly = true
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  try {
    textarea.select()
    if (!document.execCommand('copy')) throw new Error('浏览器未允许复制')
  } finally {
    textarea.remove()
    previous?.focus?.({ preventScroll: true })
  }
}
