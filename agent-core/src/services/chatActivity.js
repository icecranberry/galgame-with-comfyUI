/**
 * 聊天流活跃度登记（跨模块轻量状态，无持久化）
 *
 * 用途：整理 daemon（consolidationScheduler）根据是否有回复在生成判断空闲。
 * 私聊按生成开始和结束登记，SSE 订阅者离开时仍保留活跃状态。
 * 计数器容错：结束调用多于开始调用时不会变成负数。
 */

let activeChatStreams = 0;

export function chatStreamStarted() {
  activeChatStreams++;
}

export function chatStreamEnded() {
  activeChatStreams = Math.max(0, activeChatStreams - 1);
}

export function hasActiveChatStream() {
  return activeChatStreams > 0;
}
