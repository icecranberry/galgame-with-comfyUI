import { chatModBlock } from '../mods/prompts.js';
import { historyMask, sceneTime } from '../mods/codeBindings.js';
import { config } from '../config.js';
import { getSystemRules, getWorldSetting } from '../db/index.js';
import { DEFAULT_PRIVATE_CHAT_PERSONA, getPrivateChatRules, getWorldIntegrationRule, withPrivateChatSpeaker } from '../builtinRules.js';
import { applyContextBudget, buildChatContext, estimateTokens, getSplitHistory } from './contextAssembler.js';
import { getGodWorldContext } from './godSays/worldContext.js';
import { buildConversationLorebookContext } from './lorebook/conversationContext.js';
import { getActiveSearchConfig, getContextBudgetConfig } from './memory/memoryConfig.js';
import { prepareNarrativePrompt } from './presets/narrative.js';
import { PRIVATE_APPOINTMENT_RULE } from './privateChatAppointments.js';
import {
  buildPrivateEcologyBlocks, buildPrivateIdentityContext, privateAttitudeReminder,
  privateEmojiContext, privateGroupHistory, privateSoulBlock,
} from './privateChatContextBuilder.js';
import { getTimeTag } from './timeLight.js';
import { formatScheduleContext, isTempWoken } from './scheduleManager.js';
import { appendWorldLanguageStyle, hasActiveWorldLanguageStyle } from './worldLanguageStyle.js';

const RECALL_RULE = `<recall_tool>
仅在回复对方实际发来的消息、且本轮允许回想时使用。如果你需要回想过去的对话细节——对方提起一件“你应该记得”的事、时间较久远的事，或下方提供的记忆片段不足以回应时——你可以在回复的第一行输出检索指令：

@memory 一句自然的查询（例如：@memory 她之前说过家里的事吗）

输出指令后立即停止，系统会替你回想并把结果反馈给你，你再继续正常回复。
每轮最多使用一次；只是闲聊或记忆片段已够用时不要使用。
</recall_tool>`;

function privateTimeContext(db, conversationId, throughId, now) {
  const lines = [getTimeTag(sceneTime(now))];
  const previous = db.prepare(`
    SELECT created_at FROM raw_messages WHERE conversation_id=? AND role='user' AND id<=?
    ORDER BY id DESC LIMIT 1
  `).pluck().get(conversationId, throughId);
  if (previous) {
    const date = new Date(previous.includes('T') ? previous : previous.replace(' ', 'T') + 'Z');
    if (now - date > 10 * 60_000) {
      const short = value => String(value).padStart(2, '0');
      const weekDay = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()];
      lines.push(`[上次对话 ${date.getFullYear()}-${short(date.getMonth() + 1)}-${short(date.getDate())} ${weekDay} ${short(date.getHours())}:${short(date.getMinutes())}]`);
    }
  }
  return `<time_context>\n${lines.join('\n')}\n</time_context>`;
}

function recentImageStatus(db, conversationId) {
  const image = db.prepare(`
    SELECT p.scene, t.status FROM private_image_bindings p JOIN image_tasks t ON t.id = p.task_id
    WHERE p.conversation_id = ? AND t.created_at > datetime('now', '-10 minutes')
    ORDER BY t.created_at DESC, t.id DESC LIMIT 1
  `).get(conversationId);
  if (!image) return '';
  const status = image.status === 'done' ? '图片已完成' : image.status === 'failed' ? '生成失败' : '已受理，图片尚未完成';
  return `【最近图片任务真实状态】\n${image.scene || '最后一轮对话配图'}：${status}`;
}

function budgetBlocks(blocks, tokens, activeSegments) {
  if (tokens == null) return blocks;
  const result = applyContextBudget({ blocks, budgetTokens: Math.max(0, tokens), activeSegments });
  if (result.degraded.length) console.log('[chat] 上下文预算裁剪', result.degraded.join('、'));
  return result.blocks;
}

// 私聊和主动开场使用相同的 low 档。两端都是即时口语生成，只在末条 user 末尾交代当轮任务。
export function createPrivateChatPrompt(db, {
  character, characterId = character?.id, conversationId, userRawId, affinity, emotionPrompt,
  now = new Date(), emojiContext,
}) {
  const replying = userRawId != null;
  const narration = config.features.privateChatNarration;
  const characterName = character?.display_name || character?.name || '角色';
  const { userName, userRel, formatContextBlock } = buildPrivateIdentityContext(db, characterId);
  const worldSetting = getWorldSetting();
  const hasLanguageStyle = hasActiveWorldLanguageStyle();
  const activeSearchConfig = config.features.memory ? getActiveSearchConfig() : { enabled: false, timeoutMs: 4000 };
  const staticTexts = [
    [getSystemRules(), worldSetting].filter(Boolean).join('\n\n'),
    worldSetting && getWorldIntegrationRule('interaction'),
    appendWorldLanguageStyle(getPrivateChatRules({ narration, allowNarration: hasLanguageStyle }), { narration }),
    activeSearchConfig.enabled && RECALL_RULE,
    config.features.schedule !== false && '以下预约协议仅用于回复对方实际发来的消息，且须本轮允许预约。\n' + PRIVATE_APPOINTMENT_RULE,
  ].filter(Boolean);
  const persona = character?.base_prompt || character?.short_prompt || DEFAULT_PRIVATE_CHAT_PERSONA;
  const personaBlock = withPrivateChatSpeaker(persona, characterName, narration);
  const cacheBoundary = { index: staticTexts.length, offset: personaBlock.length };
  const stableBlocks = [...staticTexts, personaBlock, formatContextBlock];
  const lorebook = buildConversationLorebookContext(db, {
    conversationId, character: character || { display_name: characterName }, userName,
    kind: replying ? 'chat' : 'proactive', throughId: userRawId, turnKey: replying ? String(userRawId) : undefined,
  });

  // 当前原话独占末条 user；历史截在该 raw id 之前，即便它是重试或上一条也来自用户。
  const last = lorebook.history.at(-1);
  if (replying && (last?.id !== Number(userRawId) || last.role !== 'user')) {
    throw new Error('私聊当前输入未在指定会话中找到');
  }
  const userText = replying ? last.content : '';
  const historyThrough = replying ? Number(userRawId) - 1 : last?.id ?? 0;
  const mask = historyMask({ channel: 'private', characterId: Number(characterId), conversationId },
    replying ? Number(userRawId) : undefined);
  if (mask) lorebook.history = lorebook.history.filter(mask.keep);
  const split = getSplitHistory(db, conversationId, 10, 10, {
    userName, characterName, throughId: historyThrough, separateLatestUser: false, historyMask: mask,
  });
  const summaryRow = split.checkpoint?.summary ? split.checkpoint : db.prepare(`
    SELECT summary, end_msg_id FROM rolling_summaries WHERE conversation_id=? AND end_msg_id<=?
    ORDER BY end_msg_id DESC, id DESC LIMIT 1
  `).get(conversationId, historyThrough);
  const summary = mask && !mask.summary(summaryRow?.end_msg_id) ? '' : summaryRow?.summary || '';
  const summaryBlock = summary && '[对话历史摘要 — 以下是你和用户之前对话的摘要，已按时间顺序排列]\n' + summary;
  const { emojiMap, preSummarySystem } = emojiContext || privateEmojiContext(db, characterId);
  const preHistoryMessages = privateGroupHistory(db, characterId, userName);
  const budget = config.features.memory ? getContextBudgetConfig() : null;
  const worldReminder = worldSetting && '请遵循 <world_setting> 中的世界观设定。';
  // Snapshot once per reply. Tool recalls must see the same choices.
  const modBlock = replying ? chatModBlock({ channel: 'private', text: userText, hour: sceneTime(now).getHours(),
    characterId: Number(characterId), conversationId, turnId: Number(userRawId) }) : '';
  const shared = budgetBlocks([
    split.activeText, getGodWorldContext([Number(characterId)], { prose: true }),
    ...buildPrivateEcologyBlocks(db, {
      characterId, characterName, userName, affinity: config.features.emotion ? affinity : null,
      narration, now, consumeGroggy: false,
    }),
    config.features.emotion && emotionPrompt, privateSoulBlock(characterId),
    privateAttitudeReminder(affinity, userName), recentImageStatus(db, conversationId),
    privateTimeContext(db, conversationId, historyThrough, now),
  ].filter(Boolean), budget?.enabled ? budget.dynamicTokens - estimateTokens(worldReminder) : null, split.activeSegments);
  if (worldReminder) shared.push(worldReminder);
  const sharedTokens = budget?.enabled ? shared.reduce((sum, block) => sum + estimateTokens(block), 0) : 0;
  const activeBlock = shared.find(block => block.startsWith('<active_chat_history>'));
  // 预算只从历史开头移除完整消息，保留消息内换行以供世界书按深度定位。
  const retainedStart = activeBlock ? split.activeSegments.findIndex((_, index) =>
    activeBlock === `<active_chat_history>\n${split.activeSegments.slice(index).join('\n')}\n</active_chat_history>`) : -1;
  const activeSegments = retainedStart < 0 ? [] : split.activeSegments.slice(retainedStart);
  // 一次性的叫醒反应属于用户这次回复。主动开场及二次回想均不得消费它。
  const wake = replying && config.features.schedule !== false && isTempWoken(characterId, now)
    && formatScheduleContext(characterId, now, { consumeGroggy: true });

  function build({ task = userText, turnBlocks = [], requiredBlocks = [] } = {}) {
    const required = [wake && `<schedule_context>\n${wake}\n</schedule_context>`, ...requiredBlocks].filter(Boolean);
    // 本轮专属材料用剩余额度。动机、工具规则和二次回想不能挤掉双方共同的历史前缀。
    const remaining = budget?.enabled ? budget.dynamicTokens - sharedTokens - estimateTokens(required.join('\n\n')) : null;
    const retained = budgetBlocks([...turnBlocks, modBlock].filter(Boolean), remaining);
    const built = buildChatContext({
      stableBlocks, preSummarySystem, summaryBlock, preHistoryMessages,
      history: [...split.checkpointHistory, { role: 'user', content: task }],
      dynamicBlocks: [...shared, ...retained, ...required],
    });
    return { ...built, task, scanTask: [...required, task].join('\n\n'),
      modBlock: retained.includes(modBlock) ? modBlock : '' };
  }

  function prepare(built) {
    const historyEnd = built.messages.length - 1;
    return prepareNarrativePrompt(built.messages, {
      ...lorebook, scanTexts: replying ? [] : [built.scanTask], staticTexts, personaTexts: [persona], cacheBoundary,
      historyStart: historyEnd - split.checkpointHistory.length, historyEnd, activeSegments,
      protectedPrefix: stableBlocks.length, maxOutputTokens: 4096, currentTask: built.task, cacheExamplesInUser: true,
    }, { presetPlacement: 'cache', presetTailInUser: true });
  }

  return {
    characterName, userName, userRel, userText, narration, worldSetting, hasLanguageStyle, emojiMap, activeSearchConfig,
    history: lorebook.history, summary, summaryBlock, build, prepare,
  };
}
