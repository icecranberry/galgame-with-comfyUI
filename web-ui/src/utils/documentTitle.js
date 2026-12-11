import { computed, onScopeDispose, ref, shallowReactive, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useChatStore } from '../stores/chat.js'
import { useGroupsStore } from '../stores/groups.js'
import { useProactiveStore } from '../stores/notifications.js'

export const APP_NAME = '邻舍'

export function formatTitle({ unread = 0, subject = '' } = {}) {
  const badge = unread > 0 ? `(${unread > 99 ? '99+' : unread}) ` : ''
  return `${badge}${subject ? `${subject} | ` : ''}${APP_NAME}`
}

const claims = shallowReactive([])

// The newest live claim wins, so a page can name itself without saving and restoring someone else's title.
export function claimTitle(subject) {
  const claim = { subject }
  claims.push(claim)
  onScopeDispose(() => {
    const index = claims.indexOf(claim)
    if (index >= 0) claims.splice(index, 1)
  })
}

export function useDocumentTitle() {
  const route = useRoute()
  const chat = useChatStore()
  const groups = useGroupsStore()
  const proactive = useProactiveStore()
  const hidden = ref(document.hidden)
  const onVisibility = () => { hidden.value = document.hidden }
  document.addEventListener('visibilitychange', onVisibility)
  onScopeDispose(() => document.removeEventListener('visibilitychange', onVisibility))

  const unread = computed(() => proactive.unreadCount + groups.groups.filter(g => g.unread > 0).length)

  const subject = computed(() => {
    for (let i = claims.length - 1; i >= 0; i--) {
      const claimed = claims[i].subject()
      if (claimed) return claimed
    }
    if (route.path.startsWith('/chat/')) {
      const name = chat.activeChar?.display_name || chat.activeChar?.name
      if (name && hidden.value && chat.streaming) return `${name} 正在输入…`
      if (name) return name
    }
    if (route.path.startsWith('/group/') && groups.activeGroup?.name) return groups.activeGroup.name
    return route.meta.title || ''
  })

  watchEffect(() => { document.title = formatTitle({ unread: unread.value, subject: subject.value }) })
}
