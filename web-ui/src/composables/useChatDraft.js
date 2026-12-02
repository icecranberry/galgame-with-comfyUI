import { reactive, watch } from 'vue'

const PREFIX = 'linshe:chat-draft:'

function loadDrafts() {
  const found = {}
  try {
    const storage = globalThis.localStorage
    for (let i = 0; i < (storage?.length || 0); i++) {
      const name = storage.key(i)
      if (name?.startsWith(PREFIX)) found[name.slice(PREFIX.length)] = storage.getItem(name)
    }
  } catch { /* 存储不可用时输入框照常使用，只是不留草稿。 */ }
  return found
}

const drafts = reactive(loadDrafts())

export function chatDraft(key) {
  return drafts[key] || ''
}

function writeDraft(key, text) {
  const keep = !!text.trim()
  if (keep) drafts[key] = text
  else delete drafts[key]
  try {
    if (keep) globalThis.localStorage?.setItem(PREFIX + key, text)
    else globalThis.localStorage?.removeItem(PREFIX + key)
  } catch { /* 同上，草稿只留在当前页面。 */ }
}

// 输入框按会话保存草稿：切换会话时换成目标会话的草稿，发送清空输入框即删除草稿。
export function useChatDraft(getKey, text, { onRestore } = {}) {
  let key = null
  watch(getKey, next => {
    key = next || null
    text.value = key ? chatDraft(key) : ''
    onRestore?.()
  }, { immediate: true, flush: 'sync' })
  watch(text, value => { if (key) writeDraft(key, value) }, { flush: 'sync' })
}
