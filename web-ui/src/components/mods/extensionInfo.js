export function extensionParts(row) {
  return [row.client && '前端脚本', row.server && '后端程序', row.css && '界面样式'].filter(Boolean).join('、')
}

// Describe registered hooks only. Never load a disabled program to inspect it.
const features = {
  settings: '设置', character: '角色', studio: '照相馆', moments: '朋友圈', workspace: 'Mod 面板',
  app: '全局界面', sidebar: '侧栏', 'chat.private': '私聊', 'chat.group': '群聊',
  'chat.restoreDraft': '聊天草稿', 'chat.timeOffset': '聊天时间', 'studio.frame': '照相馆画幅',
  'chat.prompt': '对话提示', 'chat.omit': '聊天上下文', 'chat.split': '消息分段', 'chat.saved': '聊天记录',
  'chat.draft': '回复草稿', 'chat.final': '回复终稿',
  'moments.recall': '朋友圈回忆', 'outfit.active': '角色穿搭', 'schedule.activity': '日程活动', 'scene.time': '场景时间',
  'standing.scenes': '场景立绘', 'standing.expression': '立绘表情', 'standing.saved': '立绘保存',
  'image.prompt': '生图提示词', 'image.workflow': '生图工作流', 'image.loras': '生图 LoRA',
  'image.prepared': '生图准备', 'image.done': '生图结果',
  'llm.request': '模型请求', 'llm.sampling': '采样参数', 'llm.reply': '模型回复', 'llm.delta': '流式回复',
  'llm.json': '结构化回复', 'llm.recovery': '模型重试', 'llm.done': '模型结果',
  'llm.error': '模型错误', 'llm.usage': '模型用量', stream: '实时事件', extension: 'Mod 联动',
}

export function extensionFeatures(row, client) {
  const labels = new Set()
  const describe = key => {
    if (key.includes('/')) labels.add('Mod 联动')
    else if (Object.hasOwn(features, key)) labels.add(features[key])
  }
  if (client) {
    client.views.forEach((_, slot) => describe(slot))
    client.filters.forEach((_, key) => describe(key))
    for (const page of client.pages) {
      labels.add(page.title)
      page.shortcuts.forEach(describe)
    }
    const api = client.interfaces
    if (api.providers.size || api.hooks.size || api.outlets.size || api.contributions.length) labels.add('Mod 联动')
  }
  row.filters.forEach(describe)
  row.events.forEach(describe)
  if (row.layers?.length) labels.add('角色附加层')
  if (row.provides?.length || row.hooks?.length) labels.add('Mod 联动')
  if (!labels.size) return extensionParts(row)
  if (row.css) labels.add('界面样式')
  return [...labels].join('、')
}

export function extensionPermissions(rows) {
  const client = rows.some(row => row.client)
  const server = rows.some(row => row.server)
  return [
    client && '页面数据读写', client && '本机接口调用',
    server && '本机程序权限（含文件、存档及密钥读写）', '网络访问',
  ].filter(Boolean).join('、')
}
