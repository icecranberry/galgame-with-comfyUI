import { getWorldIntegrationRule } from '../builtinRules.js';
import { config } from '../config.js';
import { getDb, getSystemRules, getWorldSetting } from '../db/index.js';
import { captureLlmRoute } from '../llm/llm-client.js';
import { buildConversationLorebookContext } from './lorebook/conversationContext.js';
import { chatSync } from './lorebook/runtime.js';
import { stripTags } from './privateChatNarration.js';
import { privateChatDate, readPrivateReplyGuesses, savePrivateReplyGuesses } from './privateChatState.js';
import { broadcast } from './unifiedStreamBus.js';

const pendingGuesses = new Map();
const rules = `你是对话预测助手。预测用户（user）会怎样回复角色（assistant）刚发的消息，使用用户的口吻。
给出两个不同方向的选择，可以接着聊具体细节，也可以表达另一种态度。贴近当前互动，像网友聊天一样自然。
只返回一个合法的 JSON 对象，顶层为 {}，严格使用示例的结构。a、b 都是必填字符串，各为 5 至 25 个字的完整回复，两项意思不同。
例如角色说“我们出门吃晚饭？”，可输出：
{"a":"好呀，我想去吃火锅！","b":"今天想宅着，要不点外卖？"}
禁止代码围栏、解释、额外字段或任何 JSON 以外的文字。`;

async function predictReplies(db, conversationId, character, sourceRawId) {
  const userName = config.user.nickname || '用户';
  const world = getWorldSetting();
  const stage = [getSystemRules({ roleplay: false }), world].filter(Boolean).join('\n\n');
  const worldRule = world && getWorldIntegrationRule('interaction');
  const staticTexts = [stage, worldRule, rules].filter(Boolean);
  const persona = character.short_prompt || '';
  const task = [worldRule, rules, persona && `对话中角色的背景资料，仅用于理解对方，不模仿角色的语气：\n${persona}`]
    .filter(Boolean).join('\n\n');
  const messages = [stage, task].filter(Boolean).map(content => ({ role: 'system', content }));
  const cacheEnd = messages.length - 1;
  const history = db.prepare(`SELECT role,content FROM raw_messages WHERE conversation_id=? AND id<=?
    AND role IN ('assistant','user') ORDER BY id DESC LIMIT 2`).all(conversationId, sourceRawId).reverse();
  const historyStart = messages.length;
  for (const msg of history) messages.push({ role: msg.role, content: msg.role === 'assistant' ? stripTags(msg.content) : msg.content });
  const historyEnd = messages.length;
  messages.push({ role: 'user', content: [world && '请遵循 <world_setting> 中的世界观设定。',
    '请预测用户回应最后一条角色消息的两种说法，只输出约定的 JSON 对象。'].filter(Boolean).join('\n') });

  // low：预测两句口语回复需要自然、及时，不需要多步推理。辅助请求只读私聊的世界书状态。
  const result = await chatSync(messages, {
    ...captureLlmRoute('private.suggest'), temperature: 0.7, thinkingEffort: 'low',
    response_format: { type: 'json_object' }, label: '预测',
    lorebook: {
      ...buildConversationLorebookContext(db, { conversationId, character, kind: 'reply_guesses', userName, throughId: sourceRawId }),
      dryRun: true, staticTexts, personaTexts: persona ? [persona] : [],
      cacheBoundary: { index: cacheEnd, offset: messages[cacheEnd].content.length },
      historyStart, historyEnd, maxOutputTokens: 256,
    },
  });
  const parsed = JSON.parse(result.trim());
  if (!parsed || typeof parsed !== 'object' || Object.keys(parsed).length !== 2
      || typeof parsed.a !== 'string' || typeof parsed.b !== 'string') return null;
  const a = parsed.a.trim(), b = parsed.b.trim();
  const valid = text => [...text].length >= 5 && [...text].length <= 25;
  return a !== b && valid(a) && valid(b) ? { a, b } : null;
}

export async function generateReplyGuesses(conversationId, character, sourceRawId) {
  if (!config.features.replyGuesses) return null;
  const db = getDb();
  const latest = db.prepare('SELECT id,role FROM raw_messages WHERE conversation_id=? ORDER BY id DESC LIMIT 1').get(conversationId);
  if (latest?.role !== 'assistant' || (sourceRawId != null && latest.id !== sourceRawId)) return null;
  const localDate = privateChatDate();
  const saved = readPrivateReplyGuesses(db, character.id, localDate);
  if (saved) return saved;
  const key = `${latest.id}:${localDate}`;
  if (!pendingGuesses.has(key)) {
    pendingGuesses.set(key, predictReplies(db, conversationId, character, latest.id)
      .then(result => result && config.features.replyGuesses
        ? savePrivateReplyGuesses(db, character.id, latest.id, localDate, result) : null)
      .catch(error => { console.error('[chat] 回复猜想生成失败', error.message); return null; })
      .finally(() => pendingGuesses.delete(key)));
  }
  return pendingGuesses.get(key);
}

export function queueProactiveGuesses(character, sourceRawId) {
  if (!config.features.replyGuesses) return;
  setImmediate(async () => {
    try {
      const guesses = await generateReplyGuesses(`char_${character.id}`, character, sourceRawId);
      if (guesses) broadcast('private_chat_aux', { event: 'guesses', characterId: character.id, ...guesses });
    } catch (error) {
      console.error('[proactive] 回复猜想未送达', error.message);
    }
  });
}
