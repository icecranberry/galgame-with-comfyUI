import { watch } from 'vue'

const storageKey = key => `linshe:chat-draft:${key}`

function readDraft(key) {
  try { return globalThis.localStorage?.getItem(storageKey(key)) || '' } catch { return '' }
}

function writeDraft(key, text) {
  try {
    if (text.trim()) globalThis.localStorage?.setItem(storageKey(key), text)
    else globalThis.localStorage?.removeItem(storageKey(key))
  } catch { /* 存储不可用时输入框照常使用，只是不留草稿。 */ }
}

// 输入框按会话保存草稿：切换会话时换成目标会话的草稿，发送清空输入框即删除草稿。
export function useChatDraft(getKey, text, { onRestore } = {}) {
  let key = null
  watch(getKey, next => {
    key = next || null
    text.value = key ? readDraft(key) : ''
    onRestore?.()
  }, { immediate: true, flush: 'sync' })
  watch(text, value => { if (key) writeDraft(key, value) }, { flush: 'sync' })
}
