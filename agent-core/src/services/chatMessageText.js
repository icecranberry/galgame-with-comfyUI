// The user can type literal context tags. When the builder knows the task,
// accept only the closing tag at its actual serialized boundary.
export function findDynamicContextEnd(content, task) {
  if (typeof content !== 'string') return -1;
  const close = '</dynamic_context>';
  if (typeof task !== 'string') return content.lastIndexOf(close);
  const suffix = `${close}\n\n${task}`;
  return content.endsWith(suffix) ? content.length - suffix.length : -1;
}

export function prependToLastUserMessage(messages, text) {
  const merged = messages.map(m => ({ ...m }));
  const reverseIdx = [...merged].reverse().findIndex(m => m.role === 'user');
  if (reverseIdx < 0) {
    merged.push({ role: 'user', content: text });
    return merged;
  }
  const idx = merged.length - 1 - reverseIdx;
  merged[idx] = { ...merged[idx], content: `${text}\n\n${merged[idx].content}` };
  return merged;
}

/**
 * 把文本追加到最后一条 user 消息的末尾（同样不新增独立消息）。
 * 与 prependToLastUserMessage 配对使用：规则块放消息头部，触发提醒贴着生成点（消息尾部），
 * 避免长动态块稀释格式要求。
 */
export function appendToLastUserMessage(messages, text) {
  const merged = messages.map(m => ({ ...m }));
  const reverseIdx = [...merged].reverse().findIndex(m => m.role === 'user');
  if (reverseIdx < 0) {
    merged.push({ role: 'user', content: text });
    return merged;
  }
  const idx = merged.length - 1 - reverseIdx;
  merged[idx] = { ...merged[idx], content: `${merged[idx].content}\n\n${text}` };
  return merged;
}
