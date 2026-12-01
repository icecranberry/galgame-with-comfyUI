const GROUP_SPAN_MS = 10 * 60 * 1000
const NEW_SEND_MIN_GAP_MS = 60 * 1000

function timeOf(msg) {
  const t = msg?.created_at ? new Date(msg.created_at).getTime() : NaN
  return Number.isFinite(t) ? t : null
}

// 角色连续两次独立发送（中间没有用户消息），只可能来自主动聊天或回复队列，各自单独显示时间
function isNewSend(cur, prev) {
  return cur.role === 'assistant' && prev.role === 'assistant' &&
    cur.raw_id != null && prev.raw_id != null && cur.raw_id !== prev.raw_id
}

/**
 * 返回需要在其前面显示时间分隔符的消息下标。
 * 间隔从当前时间段的第一条消息算起，所以持续不断的聊天也会每 10 分钟出现一次时间。
 */
export function timeDividerIndexes(messages, { splitNewSends = false } = {}) {
  const result = new Set()
  let groupStart = null
  messages.forEach((msg, idx) => {
    const t = timeOf(msg)
    if (idx === 0) {
      if (t != null) { result.add(0); groupStart = t }
      return
    }
    if (t == null) return
    const prevTime = timeOf(messages[idx - 1])
    const split = groupStart == null ||
      t - groupStart > GROUP_SPAN_MS ||
      (splitNewSends && prevTime != null && t - prevTime >= NEW_SEND_MIN_GAP_MS && isNewSend(msg, messages[idx - 1]))
    if (split) { result.add(idx); groupStart = t }
  })
  return result
}
