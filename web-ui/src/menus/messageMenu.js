import { defineMenu } from '../composables/useContextMenu.js'

// ctx: { mine, newest, laterCount, busy, cutFrom, regenerate }
const cutItem = (label, when) => ({
  label,
  when: ctx => ctx.mine && when(ctx),
  enabled: ({ busy }) => !busy,
  confirm: ({ laterCount }) => ({
    title: label,
    message: `这条消息和之后的 ${laterCount} 条消息会被删除，相关的图片和记忆也会一起清理。`,
    okText: '删除',
    danger: true,
  }),
  run: ({ cutFrom }) => cutFrom(),
})

export const messageMenu = defineMenu([
  {
    label: '重新生成',
    when: ({ regenerate }) => !!regenerate,
    enabled: ({ busy }) => !busy,
    run: ({ regenerate }) => regenerate(),
  },
  cutItem('撤回', ({ newest }) => newest),
  cutItem('回到这里', ({ newest }) => !newest),
])
