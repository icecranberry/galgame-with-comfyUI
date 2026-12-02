import { config } from '../config.js';
import { chatAgentStream, chatSync } from '../llm/llm-client.js';
import { PRIVATE_APPOINTMENT_TOOL } from './privateChatAppointments.js';
import { streamPrivateChatTools } from './privateChatImageTools.js';

// 与同设置的私聊共用模型请求和工具定义。后台开场只生成正文，配图仍由主动聊天调度器处理。
export async function generatePrivateOpeningText(messages, options) {
  const stream = streamPrivateChatTools(messages, {
    ...options,
    imageMode: config.features.imageGenMode,
    appointment: config.features.schedule !== false ? { tool: PRIVATE_APPOINTMENT_TOOL } : null,
    textOnly: true,
    nativeStream: chatAgentStream,
    async *textStream(input, opts) { yield await chatSync(input, opts); },
  });
  let content = '';
  for await (const text of stream) content += text;
  return content;
}
