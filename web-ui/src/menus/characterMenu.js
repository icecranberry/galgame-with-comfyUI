import { defineMenu } from '../composables/useContextMenu.js'
import { useChatStore } from '../stores/chat.js'
import { useProactiveStore } from '../stores/notifications.js'
import { useCharacterFoldersStore } from '../stores/characterFolders.js'

// ctx: { character, openDetail?, openFolderManager? }
// 宿主页面提供的能力通过 ctx 传入，没提供的条目自动隐藏或退回默认行为。

async function moveToFolder(character, folderId) {
  const previous = character.folder_id ?? null
  if (previous === folderId) return
  character.folder_id = folderId
  try {
    await useCharacterFoldersStore().moveCharacter(character.id, folderId)
  } catch (error) {
    character.folder_id = previous
    throw error
  }
}

const flag = (field, label) => ({
  label,
  checked: ({ character }) => !!character[field],
  run: ({ character }) => useChatStore().setCharacterFlag(character, field, !character[field]),
})

export const characterMenu = defineMenu([
  {
    label: '标为已读',
    enabled: ({ character }) => useProactiveStore().hasUnread(character.id),
    run: ({ character }) => useProactiveStore().markRead(character.id),
  },
  {
    label: ({ character }) => (character.pinned ? '取消置顶' : '置顶'),
    run: ({ character }) => useChatStore().togglePin(character),
  },
  {
    label: '移到文件夹',
    when: () => useCharacterFoldersStore().ready,
    children: ({ character }) => [
      ...useCharacterFoldersStore().folders.map(folder => ({
        label: folder.name,
        checked: character.folder_id === folder.id,
        run: () => moveToFolder(character, folder.id),
      })),
      { divider: true },
      {
        label: '移出文件夹',
        when: () => useCharacterFoldersStore().folders.length > 0,
        enabled: !!character.folder_id,
        run: () => moveToFolder(character, null),
      },
      {
        label: '新建文件夹…',
        when: ctx => !!ctx.openFolderManager,
        run: ctx => ctx.openFolderManager({ create: true }),
      },
    ],
  },
  { divider: true },
  flag('proactive_disabled', '不主动聊天'),
  flag('moments_disabled', '不看ta的朋友圈'),
  flag('events_disabled', '不发生奇遇'),
  {
    label: '不生成日程',
    checked: ({ character }) => character.schedule_enabled === 0,
    run: ({ character }) => useChatStore().setScheduleEnabled(character, character.schedule_enabled === 0),
  },
  { divider: true },
  {
    label: '角色详情…',
    run: ({ character, openDetail }, { router }) => (
      openDetail ? openDetail(character) : router.push({ path: '/tavern', query: { char: character.id } })
    ),
  },
])
