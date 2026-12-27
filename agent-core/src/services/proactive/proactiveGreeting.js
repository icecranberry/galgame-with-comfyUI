import { config } from '../../config.js';
import { captureLlmRoute } from '../../llm/llm-client.js';
import { stateToPrompt } from '../emotionEngine.js';
import { parseEmojiText } from '../emojiService.js';
import { recallPrivateMemoryContext } from '../privateChatContextBuilder.js';
import { generatePrivateOpeningText } from '../privateChatOpeningText.js';
import { createPrivateChatPrompt } from '../privateChatPrompt.js';
import { stripTags, privateReplyText, splitPrivateReply } from '../privateChatNarration.js';

function timeSince(timestamp, now) {
  if (!timestamp) return '尚无记录';
  // SQLite CURRENT_TIMESTAMP 使用 UTC，不带时区后缀。
  const utc = timestamp.includes('T') ? timestamp : timestamp.replace(' ', 'T') + 'Z';
  const minutes = Math.max(0, Math.floor((now - Date.parse(utc)) / 60_000));
  if (!Number.isFinite(minutes)) return '时间未知';
  if (minutes < 60) return minutes < 1 ? '刚刚' : `${minutes} 分钟前`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} 小时前`;
  return `${Math.floor(minutes / 1440)} 天前`;
}

function shortenLongLine(text, limit) {
  if (text.length <= limit) return text;
  const ends = [...text.matchAll(/[。！？!?…]+[”’」』）)]*/gu)];
  const end = ends.findLast(match => match.index + match[0].length <= limit) || ends[0];
  return end ? text.slice(0, end.index + end[0].length) : text;
}

function parseGreeting(output, narration, characterName, emojiMap) {
  let greeting = privateReplyText(stripTags(output || ''), narration, characterName);
  if (greeting.length > 220) {
    // 三段式保留每一行的说话人和台词，超长的段落只在句末收束。
    greeting = narration
      ? greeting.split('\n').map(line => shortenLongLine(line, 100)).join('\n')
      : shortenLongLine(greeting, 220);
  }
  const segments = [];
  for (const { text, speaker } of splitPrivateReply(greeting, narration, characterName)) {
    const parsed = parseEmojiText(text, emojiMap);
    if (parsed.content || parsed.images.length) segments.push({ text: parsed.content, speaker, images: parsed.images });
  }
  return { greeting, segments };
}

export async function generateGreeting(db, character, { affinity, emotion, motive, bridgeHint, lastUserAt, lastAssistantAt, meetupTask, turn }) {
  const now = new Date();
  const characterId = character.id;
  const conversationId = `char_${characterId}`;
  const prompt = createPrivateChatPrompt(db, {
    character, conversationId, affinity, now,
    emotionPrompt: config.features.emotion && emotion ? stateToPrompt(emotion) : '',
  });
  const { userName, characterName, narration, emojiMap } = prompt;
  const query = [prompt.summary || stripTags(prompt.history.at(-1)?.content || ''), motive.name, motive.desc]
    .filter(Boolean).join('\n');
  const { block: memories } = await recallPrivateMemoryContext(db, { characterId, conversationId, query });
  const openingContext = [
    '<proactive_prompt_context>',
    !meetupTask && `对方上次发言：${timeSince(lastUserAt, now)}；你上次发言：${timeSince(lastAssistantAt, now)}。`,
    `动机是「${motive.name}」：${motive.desc}`,
    bridgeHint,
    '</proactive_prompt_context>',
  ].filter(Boolean).join('\n');
  const task = [
    meetupTask || `此刻由你主动给${userName}发消息。像是忽然想到某件具体的小事，顺手说给对方听。关系疏远时保持分寸，按当前好感和性格决定口吻。避开“你说”“你知道吗”“在干嘛”等套话开头。`,
    narration ? '上下两段旁白各写一至两句，台词长度遵循本轮长度提示。' : '只写可以直接说出口的台词，省略括号动作、星号表演和旁白。',
    '对方这次没有发来新消息。按上述动机主动挑起话题，只输出角色发给对方的消息正文，本轮不用预约、生图或回想工具。',
    meetupTask && prompt.worldSetting && '请遵循 <world_setting> 中的世界观设定。',
  ].filter(Boolean).join('\n');
  const built = prompt.build({ task, turnBlocks: [memories], requiredBlocks: [openingContext] });
  const lorebookTurn = await prompt.prepare(built);

  // low：单轮口语开场追求低延迟，空正文只重试同一份快照一次。
  const options = { ...captureLlmRoute('private.greeting'), modContext: turn ?? { characterId, conversationId }, temperature: 0.72, thinkingEffort: 'low', label: '主动聊天' };
  for (let attempt = 0; attempt < 2; attempt++) {
    const text = await generatePrivateOpeningText(lorebookTurn.messages, options);
    const reply = parseGreeting(text, narration, characterName, emojiMap);
    if (reply.segments.length) return { ...reply, draft: text, lorebookTurn };
  }
  throw new Error('主动聊天连续两次没有可展示的正文');
}
