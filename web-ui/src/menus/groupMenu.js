import { defineMenu } from '../composables/useContextMenu.js'
import { useGroupsStore } from '../stores/groups.js'

// ctx: { group }
export const groupMenu = defineMenu([
  {
    label: '标为已读',
    enabled: ({ group }) => group.unread > 0,
    run: ({ group }) => useGroupsStore().markGroupRead(group.id),
  },
])
