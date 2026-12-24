import { config } from '../config.js';
import { getDialogueIdentityRule } from '../builtinRules.js';
import { affinityToPrompt, affinityToReminder } from './emotionEngine.js';
import { buildEmojiNote, getCharacterEmojiMap } from './emojiService.js';
import { isSoulEnabled, renderSoulStateBlock, soulReplyLengthHint, soulRecallTopK, resonateSoul, saveSoulState } from './soulEngine.js';
import { getActiveBuffBlock } from './itemService.js';
import { getWorldStateBlock } from './newspaperService.js';
import { buildPrivateMomentContext } from './privateMomentContext.js';
import { listRecentMailboxLetters } from './privateMailboxContext.js';
import { keepsakeContext } from './keepsakeStore.js';
import { borrowedCameraContext } from './borrowedCameraContext.js';
import { meetupContext } from './meetupContext.js';
import { formatScheduleContext } from './scheduleManager.js';
import { recallChatMemories, CHAT_RAG_TIMEOUT_MS } from './memory/chatMemoryRecall.js';
import { isMemoryV3Enabled } from './memory/memoryConfig.js';
import { buildRecentGroupLogBlock } from './groupChatEngine.js';

export function buildPrivateIdentityContext(db, characterId) {
  const userName = config.user.nickname || '用户';
  const hasUserInfo = config.user.nickname || config.user.gender || config.user.appearance || config.user.persona;

  // 用户→角色关系
  const userRel = db.prepare(
    'SELECT relationship_text, is_oath FROM user_relationships WHERE character_id = ?'
  ).get(characterId);

  // 角色间关系
  const charRels = db.prepare(`
    SELECT 'from' AS direction, cr.relationship_text, c.display_name
    FROM character_relationships cr
    JOIN characters c ON c.id = cr.to_character_id
    WHERE cr.from_character_id = ? AND cr.relationship_text != ''
    UNION ALL
    SELECT 'to' AS direction, cr.relationship_text, c.display_name
    FROM character_relationships cr
    JOIN characters c ON c.id = cr.from_character_id
    WHERE cr.to_character_id = ? AND cr.relationship_text != ''
  `).all(characterId, characterId);

  const userInfoParts = [];
  if (userRel && userRel.relationship_text) {
    userInfoParts.push(`<user_relation>你对于user而言的身份是${userRel.relationship_text}。这个身份为最高优先级，即使你在外有其他身份，但是在user面前就是这样的。请在对话中自然体现这层身份，不必刻意说明，行为举止应符合这层身份。</user_relation>`);
  }
  if (userRel && userRel.is_oath) {
    userInfoParts.push(`<oath_bond>你们之间有一个比普通关系更深一层的约定——${userName}曾经郑重地送过你一枚戒指。这代表了独一无二的羁绊和承诺。在对话中，你的行为和情感会自然地带有"你是我最重要的人"的底色——不是因为规则要求，而是因为这层羁绊已经是你内心的一部分。</oath_bond>`);
  }
  if (hasUserInfo) {
    const infoParts = [`消息中标记为"user"的人是"${userName}"`];
    if (config.user.gender) infoParts.push(`性别：${config.user.gender}`);
    if (config.user.appearance) infoParts.push(`外观特征：${config.user.appearance}`);
    if (config.user.persona) infoParts.push(`其他说明：${config.user.persona}`);
    userInfoParts.push(`<user_info>${infoParts.join('。')}</user_info>`);
  }
  if (charRels.length > 0) {
    const relLines = charRels.map(r => {
      if (r.direction === 'from') return `- ${r.display_name}是你的${r.relationship_text}`;
      return `- ${r.display_name}认为你是她的${r.relationship_text}`;
    }).join('\n');
    userInfoParts.push(`<character_relations>你与其他角色的关系：\n${relLines}\n\n请在对话中自然体现这些关系，不必刻意说明，但当提到或遇到这些角色时，行为举止应符合你们的关系。</character_relations>`);
  }
  userInfoParts.push(getDialogueIdentityRule(userName));
  return { userName, userRel, formatContextBlock: userInfoParts.join('\n\n') };
}

export function privateEmojiContext(db, characterId) {
  const emojiMap = getCharacterEmojiMap(characterId, db);
  return { emojiMap, preSummarySystem: [buildEmojiNote([...emojiMap.keys()])] };
}

function formatRelativeDay(days) {
  if (days == null) return '之前';
  if (days === 0) return '今天';
  if (days === 1) return '昨天';
  if (days === 2) return '前天';
  return `${days}天前`;
}

export function buildPrivateEcologyBlocks(db, {
  characterId, characterName, userName, affinity, narration, now = new Date(), consumeGroggy = true,
}) {
  const buff = getActiveBuffBlock(characterId);
  const worldState = getWorldStateBlock();
  const sharedRoom = db.prepare(`SELECT r.name FROM user_residence u JOIN cohabitation_rooms r ON r.id=u.room_id
    JOIN cohabitation_members m ON m.room_id=r.id WHERE m.character_id=?`).get(characterId);
  const dynamicBlocks = [
    sharedRoom && `你和${userName}同住在「${sharedRoom.name}」。同住不代表对方此刻就在身边。`,
    buff && `<active_buff>\n${buff}\n</active_buff>`,
    worldState && `<world_state>\n${worldState}\n</world_state>`,
  ].filter(Boolean);

  // 1. 最近信箱往来
  const recentLetters = listRecentMailboxLetters(db, { characterId, limit: 2 });
  if (recentLetters.length > 0) {
    const letterLines = recentLetters.map(l => {
      const daysLabel = formatRelativeDay(l.days_ago);
      const userBrief = (l.content || '').slice(0, 50);
      const replyBrief = l.content_short || (l.reply_content || '').slice(0, 50);
      return `- ${daysLabel}：${userName}来信"${userBrief}..." → 你回信"${replyBrief}..."`;
    });
    dynamicBlocks.push(`<mailbox_history>你与${userName}的最近信箱往来：\n${letterLines.join('\n')}\n\n可以在对话中自然地提及近期的通信内容，让对话更有连续性。</mailbox_history>`);
  }

  // 2. 最近奇遇总结（仅提及一天内结束的奇遇，更早的视为过期话题不再主动提）
  const engagedEvent = db.prepare(`
    SELECT title, summary, ended_at
    FROM event_history WHERE character_id = ? AND engaged = 1
      AND ended_at > datetime('now', '-1 day')
    ORDER BY ended_at DESC LIMIT 1
  `).get(characterId);
  if (engagedEvent) {
    dynamicBlocks.push(`<event_history>\n${characterName}最近经历了一些事：\n${engagedEvent.title}：${engagedEvent.summary || ''}\n你可以在对话中自然地提起或询问这些经历。\n</event_history>`);
  }

  // 3. 最近朋友圈（含评论区）
  const recentMomentsBlock = buildPrivateMomentContext(db, {
    characterId,
    characterName,
    userName,
    ownLimit: 2,
    userLimit: 2,
  });
  if (recentMomentsBlock) dynamicBlocks.push(recentMomentsBlock);

  // 4. 日程上下文（当前在做什么 / 睡醒等）
  const scheduleCtx = (config.features.schedule !== false) ? formatScheduleContext(characterId, now, { consumeGroggy }) : null;
  if (scheduleCtx) {
    dynamicBlocks.push(`<schedule_context>\n${scheduleCtx}\n</schedule_context>`);
  }

  // low（沿用私聊）：仅用本角色确认的事实接话，已揭晓的选片和回礼才进入动态区。
  if (characterId) {
    const shared = [meetupContext(db, characterId), borrowedCameraContext(db, characterId), keepsakeContext(db, characterId)];
    dynamicBlocks.push(...shared.filter(Boolean));
  }

  // 5. 好感度关系深度（档位全文）：换档只在跨越 20/40/60/80/100 边界时发生，变动频率极低，
  //    按动态块的变动频率排序放前部；末尾另有一行 <attitude_reminder> 重申拿回注意力权重
  if (config.features.emotion && affinity != null) {
    const affinityMsg = affinityToPrompt(affinity);
    if (affinityMsg) dynamicBlocks.push(`<affinity_attitude>\n${affinityMsg.trim()}\n</affinity_attitude>`);
  }

  // 6. 角色视角的用户画像
  const portraitRows = db.prepare(`
    SELECT trait_type, content FROM user_portraits
    WHERE character_id = ?
    ORDER BY trait_type, confidence DESC
  `).all(characterId);
  if (portraitRows.length > 0) {
    const grouped = {};
    for (const row of portraitRows) { (grouped[row.trait_type] = grouped[row.trait_type] || []).push(row.content); }
    const portraitStrs = [];
    if (grouped.personality) portraitStrs.push('性格特征：' + grouped.personality.join('、'));
    if (grouped.preference) portraitStrs.push('偏好习惯：' + grouped.preference.join('、'));
    dynamicBlocks.push(`<user_portrait>${userName}在你眼中的印象：\n${portraitStrs.join('\n')}</user_portrait>`);
  }

  // 长度按本轮状态决定，三段式只对台词计数。
  let soulLengthHint = null;
  if (isSoulEnabled()) {
    try { soulLengthHint = soulReplyLengthHint(characterId); } catch { soulLengthHint = null; }
  }
  const sentenceHint = (() => {
    if (soulLengthHint) return soulLengthHint;
    if (affinity == null || affinity < 60) return '10~30个汉字';
    if (affinity < 80) return '10~40个汉字';
    return '10~60个汉字';
  })();
  // 单独用 <reply_length>，与上方静态 <dialogue_rules> 区分：静态管怎么说话，这条只改本轮长度
  dynamicBlocks.push(`<reply_length>
- **${narration ? `台词总量控制在${sentenceHint}（旁白不占这个额度）` : `回复控制在${sentenceHint}`}**
</reply_length>`);
  return dynamicBlocks;
}

export function privateAttitudeReminder(affinity, userName) {
  if (!config.features.emotion || affinity == null) return '';
  const reminder = affinityToReminder(affinity);
  return reminder ? `<attitude_reminder>你对 ${userName} 的态度以 <affinity_attitude> 为准（当前：${reminder}），优先级高于上方情绪状态、临时风格与重逢氛围。</attitude_reminder>` : '';
}

export function privateSoulBlock(characterId) {
  try {
    return renderSoulStateBlock(characterId);
  } catch (err) {
    console.warn('[chat] soul state block skipped:', err.message);
    return '';
  }
}

export function privateGroupHistory(db, characterId, userName) {
  const preHistoryMessages = [];
  if (config.features.groupChat) {
    try {
      const groupLogBlock = buildRecentGroupLogBlock(db, characterId, userName);
      if (groupLogBlock) preHistoryMessages.push({ role: 'user', content: groupLogBlock });
    } catch (err) {
      console.warn('[chat] recent group log unavailable:', err.message);
    }
  }
  return preHistoryMessages;
}

function parseSoulSnapshot(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

// 后台主动开场只读召回；只有用户实际发起的私聊可以驱动灵魂共鸣。
export async function recallPrivateMemoryContext(db, { characterId, conversationId, query, enableResonance = false }) {
  const empty = { block: '' };
  if (!config.features.memory) return empty;
  const soulEnabled = isSoulEnabled();
  try {
    // 本角色所在的群聊会话一并纳入记忆检索范围（与阶段二 @memory 回想共享同一 scope）
    const groupConversationIds = db.prepare(`
      SELECT 'group_' || group_id AS conversation_id
      FROM group_members WHERE character_id = ? ORDER BY group_id
    `).pluck().all(characterId);
    const memoryScope = [conversationId, ...groupConversationIds];
    // 灵魂 RecallDepth 驱动召回量（内部开关关闭时用 memory_settings.topK）
    let soulTopK = null;
    if (soulEnabled) {
      try { soulTopK = soulRecallTopK(characterId); } catch (soulErr) { console.warn('[chat] soul topK skipped:', soulErr.message); }
    }
    const { results: memoryResults, timedOut: ragTimedOut } = await recallChatMemories(query, {
      conversationIds: memoryScope,
      ...(soulTopK ? { topK: soulTopK } : {}),
    });
    if (ragTimedOut) {
      console.warn(`[chat] memory search exceeded ${CHAT_RAG_TIMEOUT_MS}ms; continuing without RAG memories`);
    }
    // 临时排除事件/奇遇/未互动事件类记忆，避免它们通过主聊天流的 <rag_memories> 重复注入。
    const chatMemoryResults = memoryResults.filter(m => {
      const judgment = String(m.judgment ?? '');
      return !judgment.includes('【事件')
        && !judgment.includes('【奇遇')
        && !judgment.includes('未互动事件');
    });
    // 灵魂共鸣轨（resonate）：把召回记忆携带的四维快照平均后反向推动当前灵魂状态。
    // 必须放在 2.5 秒熔断返回之后（此处已在 recallChatMemories 之外）；灵魂关闭或无快照则跳过。
    // 独立 try：灵魂侧任何异常都不得影响下方 <rag_memories> 注入。
    if (enableResonance && soulEnabled) {
      try {
        const soulSnapshots = chatMemoryResults.map(m => parseSoulSnapshot(m.soul_snapshot)).filter(Boolean);
        if (soulSnapshots.length > 0) {
          resonateSoul(characterId, soulSnapshots);
          // 情绪评估关闭时没有 reflect 收尾的落库点，这里补一次（情绪开启时由 emotion .then 统一落库）
          if (!config.features.emotion) saveSoulState(characterId);
        }
      } catch (soulErr) {
        console.warn('[chat] soul resonate failed:', soulErr.message);
      }
    }
    if (chatMemoryResults.length > 0) {
      // v3 注入单元（MMS）：语义转述（semantic_note）优先、judgment 兜底；首个视角标签进 [类型|视角] 前缀。
      // v3 关闭时完全回退旧行为（纯 judgment）。
      const useV3Injection = isMemoryV3Enabled();
      const memoryLines = chatMemoryResults.map((m, i) => {
        const perspectives = Array.isArray(m.perspectives) ? m.perspectives.filter(Boolean) : [];
        const label = perspectives.length ? `${m.memory_type}|${perspectives[0]}` : m.memory_type;
        const text = (useV3Injection && m.semantic_note) || m.judgment;
        return `${i + 1}. [${label}] ${text}`;
      }).join('\n');
      return { block: `<rag_memories>\n${memoryLines}\n</rag_memories>` };
    }
  } catch (err) { console.error('[chat] memory search failed:', err.message); }
  return empty;
}
