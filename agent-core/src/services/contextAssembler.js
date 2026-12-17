import crypto from 'node:crypto';
import { stripPromptJson } from './summarizer.js';

export const PROMPT_REVISION = 'chat-context-v3';
export const MAX_UNCOMPACTED_MESSAGES = 60;

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().reduce((out, key) => {
      out[key] = canonicalize(value[key]);
      return out;
    }, {});
  }
  return value;
}

export function stableSerialize(value) {
  return JSON.stringify(canonicalize(value));
}

export function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest('hex');
}

function cloneMessage(message, preserveStructuredHistory = false) {
  // 原生 agent 的工具关联与服务商签名必须随历史原样回传；普通私聊保持原有纯文本口径。
  if (preserveStructuredHistory) return { ...message };
  return { role: message.role, content: String(message.content ?? '') };
}

/**
 * 组装模型请求上下文。
 *
 * @param {string[]}  stableBlocks   稳定前缀：数组每项为一整条 system content，顺序即为请求中 system 顺序
 * @param {string|string[]} [preSummarySystem] 摘要前 system：与世界观分离的独立提示层（活人感节奏、表情包等），
 *                                       多条以空行拼成一条，位置紧贴摘要之上
 * @param {string}    [summaryBlock] 最新摘要文本（可选），置于稳定块之后、历史之前
 * @param {object[]}  [preHistoryMessages] 历史之前的消息层块（如群聊实况），插在摘要之后、私聊历史之前
 * @param {object[]}  history        不可变历史消息数组，[{ role, content }]
 * @param {string[]}  dynamicBlocks  本轮动态上下文块，以 <dynamic_context> 放在最新 user 的原始输入之前
 * @param {boolean} [preserveStructuredHistory=false] 保留原生工具调用、多模态内容及服务商元数据
 * @returns {{ messages: object[], metadata: object }}
 */
export function buildChatContext({ stableBlocks = [], preSummarySystem = null, summaryBlock = null, preHistoryMessages = [], history = [], dynamicBlocks = [], preserveStructuredHistory = false } = {}) {
  const stableMessages = stableBlocks.filter(Boolean).map(content => ({ role: 'system', content: String(content) }));

  const historyMessages = history.map(message => cloneMessage(message, preserveStructuredHistory));

  // 摘要前 system：多条按空行拼成一条（空段自动省略）
  const preSummaryContent = (Array.isArray(preSummarySystem) ? preSummarySystem : [preSummarySystem])
    .map(part => String(part ?? '').trim())
    .filter(Boolean)
    .join('\n\n');
  const preSummaryMessage = preSummaryContent ? { role: 'system', content: preSummaryContent } : null;

  // 摘要块放在稳定块之后、历史之前
  let summaryMessage = null;
  if (summaryBlock) {
    summaryMessage = { role: 'system', content: String(summaryBlock) };
  }

  const messages = [];
  messages.push(...stableMessages);
  if (preSummaryMessage) messages.push(preSummaryMessage);
  if (summaryMessage) messages.push(summaryMessage);
  messages.push(...preHistoryMessages.filter(Boolean).map(message => cloneMessage(message, preserveStructuredHistory)));
  messages.push(...historyMessages);

  // 动态上下文块附加到最新 user 消息
  const dynamicText = dynamicBlocks.filter(Boolean).join('\n\n');
  if (dynamicText) {
    const reverseIdx = [...messages].reverse().findIndex(m => m.role === 'user');
    if (reverseIdx >= 0) {
      const latestUserIdx = messages.length - 1 - reverseIdx;
      const original = messages[latestUserIdx];
      const context = `<dynamic_context>\n${dynamicText}\n</dynamic_context>`;
      messages[latestUserIdx] = {
        ...(preserveStructuredHistory ? original : {}),
        role: 'user',
        content: preserveStructuredHistory && Array.isArray(original.content)
          ? [{ type: 'text', text: context }, ...original.content]
          : `${context}\n\n${original.content}`,
      };
    }
  }

  // hash：稳定前缀不含摘要前 system、摘要和历史
  const stablePrefixHash = sha256(stableSerialize(stableMessages));
  // 完整前缀含摘要前 system 与摘要
  const fullPrefixMessages = [...stableMessages];
  if (preSummaryMessage) fullPrefixMessages.push(preSummaryMessage);
  if (summaryMessage) fullPrefixMessages.push(summaryMessage);
  const fullPrefixHash = sha256(stableSerialize(fullPrefixMessages));
  // 历史 hash
  const historyPrefixHash = sha256(stableSerialize(historyMessages));
  // 最终请求 hash
  const requestHash = sha256(stableSerialize(messages));

  return {
    messages,
    metadata: {
      revision: PROMPT_REVISION,
      stablePrefixHash,
      fullPrefixHash,
      historyPrefixHash,
      requestHash,
      dynamicSnapshot: dynamicText,
      preSummarySnapshot: preSummaryContent,
    },
  };
}

/**
 * 从 DB 读取 checkpoint 摘要及之后的不可变历史。
 * checkpoint 为 rolling_summaries 中最新一条带有效 end_msg_id 的记录。
 */
export function getCheckpointHistory(db, conversationId, maxMessages = MAX_UNCOMPACTED_MESSAGES) {
  const checkpoint = db.prepare(`
    SELECT id, end_msg_id, summary
    FROM rolling_summaries
    WHERE conversation_id = ? AND end_msg_id > 0 AND checkpoint_version = 1
    ORDER BY end_msg_id DESC, id DESC LIMIT 1
  `).get(conversationId);

  // 正常情况下摘要每 ~20 条消息（10 条 assistant）推进；60 条上限只在连续摘要失败时兜底，避免请求无限增长。
  const history = db.prepare(`
    SELECT role, content, created_at FROM (
      SELECT id, role, content, created_at
      FROM raw_messages
      WHERE conversation_id = ? AND id > ? AND role IN ('user', 'assistant')
      ORDER BY id DESC LIMIT ?
    )
    ORDER BY id ASC
  `).all(conversationId, checkpoint?.end_msg_id || 0, maxMessages);

  return { checkpoint, history };
}

/**
 * 获取二分历史：按分界线拆分为 checkpoint 历史 + 活跃聊天历史（滑动窗口）。
 *
 * checkpoint 边界由 rolling_summaries.end_msg_id 决定：
 *   - id > end_msg_id  → unsummarized（活跃侧）
 *   - id ≤ end_msg_id  → summarized（已摘要，可进入 checkpoint 历史）
 *
 * 活跃窗口取最新的 unsummarized 轮次（0~maxActiveRounds），
 * checkpoint 历史取 summarized 轮次补足到 maxTotalRounds。
 *
 * @param {object} db
 * @param {string} conversationId
 * @param {number} [maxActiveRounds=10]  活跃聊天历史最多保留轮数
 * @param {number} [maxCheckpointRounds=10] checkpoint 历史保留 assistant 条数
 * @returns {{ checkpoint, checkpointHistory, checkpointRounds, activeText, activeRounds }}
 */
export function getSplitHistory(db, conversationId, maxActiveRounds = 10, maxCheckpointRounds = 10, { userName = 'user', characterName = 'assistant', throughId = Number.MAX_SAFE_INTEGER, separateLatestUser = true, historyMask } = {}) {
  // 1. 找到最新摘要分界线（冻结点）
  const checkpoint = db.prepare(`
    SELECT id, end_msg_id, summary
    FROM rolling_summaries
    WHERE conversation_id = ? AND end_msg_id > 0 AND end_msg_id <= ? AND checkpoint_version = 1
    ORDER BY end_msg_id DESC, id DESC LIMIT 1
  `).get(conversationId, throughId);

  const afterId = checkpoint?.end_msg_id || 0;

  // ── 2. 活跃窗口：未摘要消息 (id > afterId)，按时间顺序，最多显示 maxActiveRounds 条 assistant ──
  const tailMsgs = [];
  const activeFetchLimit = maxActiveRounds * 3; // 覆盖 10 条 assistant + 穿插的 user
  const activeRows = db.prepare(`
    SELECT id, role, content FROM (
      SELECT id, role, content FROM raw_messages
      WHERE conversation_id = ? AND id > ? AND id <= ? AND role IN ('user', 'assistant')
      ORDER BY id DESC LIMIT ?
    ) ORDER BY id ASC
  `).all(conversationId, afterId, throughId, activeFetchLimit);
  const activeRaw = historyMask ? activeRows.filter(historyMask.keep) : activeRows;

  // 剔除末尾未回复的 user 消息（当前输入），不计入活跃窗口
  const unrepliedUser = separateLatestUser && activeRaw.length > 0 && activeRaw[activeRaw.length - 1].role === 'user'
    ? activeRaw.pop() : null;
  if (unrepliedUser) {
    tailMsgs.push({ role: 'user', content: stripPromptJson(unrepliedUser.content) });
  }

  // 从尾部向前数 maxActiveRounds 条 assistant，截取对应消息段
  let activeAsstCount = 0;
  let activeSliceStart = activeRaw.length;
  for (let i = activeRaw.length - 1; i >= 0; i--) {
    if (activeRaw[i].role === 'assistant') {
      activeAsstCount++;
      if (activeAsstCount >= maxActiveRounds) { activeSliceStart = i; break; }
    }
  }
  // assistant 不足 maxActiveRounds 条时，取全部消息
  if (activeSliceStart === activeRaw.length) activeSliceStart = 0;
  const displayMsgs = activeRaw.slice(activeSliceStart);
  const activeRounds = displayMsgs.filter(m => m.role === 'assistant').length;

  let activeText = '';
  let activeSegments = [];
  if (displayMsgs.length > 0) {
    const lines = displayMsgs.map(m => {
      const label = m.role === 'user' ? `[${userName}]` : `[${characterName}]`;
      return `${label}: ${stripPromptJson(m.content)}`;
    });
    activeText = `<active_chat_history>\n${lines.join('\n')}\n</active_chat_history>`;
    activeSegments = lines;
  }

  // ── 3. checkpoint 历史：已摘要消息 (id ≤ afterId)，固定 10 条 assistant ──
  let checkpointHistory = [];
  let checkpointRounds = 0;

  if (afterId > 0) {
    const checkpointFetchLimit = maxCheckpointRounds * 3; // 覆盖 10 条 assistant
    const checkpointRows = db.prepare(`
      SELECT id, role, content FROM (
        SELECT id, role, content FROM raw_messages
        WHERE conversation_id = ? AND id <= ? AND role IN ('user', 'assistant')
        ORDER BY id DESC LIMIT ?
      ) ORDER BY id ASC
    `).all(conversationId, afterId, checkpointFetchLimit);
    const checkpointRaw = historyMask ? checkpointRows.filter(historyMask.keep) : checkpointRows;

    // 从尾部向前数 10 条 assistant，截取对应消息段
    let asstCount = 0;
    let sliceStart = checkpointRaw.length;
    for (let i = checkpointRaw.length - 1; i >= 0; i--) {
      if (checkpointRaw[i].role === 'assistant') {
        asstCount++;
        if (asstCount >= maxCheckpointRounds) { sliceStart = i; break; }
      }
    }
    // assistant 不足 maxCheckpointRounds 条时，取全部消息
    if (sliceStart === checkpointRaw.length) sliceStart = 0;

    const checkpointMsgs = checkpointRaw.slice(sliceStart);
    checkpointRounds = asstCount;
    checkpointHistory = checkpointMsgs.map(m => ({
      role: m.role,
      content: stripPromptJson(m.content),
    }));
  }

  // ── 4. 追加当前用户消息到 history 末尾 ──
  checkpointHistory.push(...tailMsgs);

  return {
    checkpoint,
    checkpointHistory,
    checkpointRounds,
    activeText,
    activeRounds,
    activeSegments,
  };
}

// ── 阶段四：dynamicBlocks token 预算（docs/memory-upgrade-plan.md §7.1）──
//
// stableBlocks 不预算（必留，前缀缓存友好性不动）；只对 dynamicBlocks 生效。
// 降级顺序（逐级生效，全程有 degraded 记录，无静默截断）：
//   1. <active_chat_history> 轮数减半（保留较新的后半）
//   2. <rag_memories>/<memory_recall_result> 条目裁到 3 条（重新编号）
//   3. 按优先级从尾部整块丢弃（低优先级先丢；rag 类块永不丢弃）

export function estimateTokens(text = '') {
  const s = String(text ?? '');
  if (!s) return 0;
  let cjk = 0;
  let other = '';
  for (const ch of s) {
    if (/[\u3000-\u9fff\uff00-\uffef\u3040-\u30ff\u2018\u2019\u201c\u201d]/.test(ch)) cjk++;
    else other += ch;
  }
  const words = other.trim() ? other.trim().split(/\s+/).length : 0;
  return Math.ceil(cjk / 1.6 + words * 1.3);
}

// 块优先级：数值越小越重要（rag 类永不整块丢弃）
const BLOCK_PRIORITY = Object.freeze({
  rag_memories: 1,
  memory_recall_result: 1,
  // 关系深度档位（好感度）：态度基调底线，预算再紧也不裁
  affinity_attitude: 1,
  // 关系深度末尾重申：一行但承担低好感态度的注意力权重，同样不裁
  attitude_reminder: 1,
  time_context: 2,
  active_chat_history: 3,
});
const DEFAULT_BLOCK_PRIORITY = 4;

// 块标签提取。必须容忍带属性的开标签（如 `<current_event priority="active">`）：
// 此前只匹配 `^<name>`，带属性的块取不到标签 → 一律落到 DEFAULT_BLOCK_PRIORITY，
// 整块丢弃时日志还会打成「无标签块」，看不出丢的是哪个块。
export function blockTag(block) {
  const match = String(block || '').match(/^\s*<([a-z_]+)[\s>]/i);
  return match ? match[1].toLowerCase() : null;
}

// <active_chat_history> 内层行减半：保留较新的后半（历史行格式 `[名字]: 内容`）
function halveActiveHistory(block, segments) {
  // 私聊有逐条消息的边界，不能在多行台词中间截断或把换行误算成一轮。
  if (segments && block === `<active_chat_history>\n${segments.join('\n')}\n</active_chat_history>`) {
    if (segments.length < 2) return null;
    return `<active_chat_history>\n${segments.slice(Math.floor(segments.length / 2)).join('\n')}\n</active_chat_history>`;
  }
  const lines = String(block).split('\n');
  if (lines.length < 3 || !lines[0].includes('<active_chat_history>')) return null;
  const closing = lines[lines.length - 1].includes('</active_chat_history>') ? lines.pop() : null;
  const inner = lines.slice(1);
  if (inner.length < 2) return null;
  const kept = inner.slice(Math.floor(inner.length / 2));
  const next = ['<active_chat_history>', ...kept];
  if (closing) next.push(closing);
  return next.join('\n');
}

// rag 类块条目裁剪：只保留前 maxItems 条编号行（重新编号），非编号行（收尾防呆语）原样保留
function trimNumberedBlock(block, maxItems = 3) {
  const lines = String(block).split('\n');
  const bodyStart = lines.findIndex(line => /^\d+\.\s/.test(line));
  if (bodyStart < 0) return null;
  const numbered = [];
  const tail = [];
  for (let i = bodyStart; i < lines.length; i++) {
    if (/^\d+\.\s/.test(lines[i])) numbered.push(lines[i]);
    else tail.push(lines[i]);
  }
  if (numbered.length <= maxItems) return null;
  const kept = numbered.slice(0, maxItems).map((line, index) => line.replace(/^\d+\./, `${index + 1}.`));
  const next = [...lines.slice(0, bodyStart), ...kept, ...tail];
  return next.join('\n');
}

/**
 * 对 dynamicBlocks 应用 token 预算。纯函数（不修改入参数组）。
 * @returns {{ blocks: string[], tokensBefore: number, tokensAfter: number, degraded: string[] }}
 */
export function applyContextBudget({ blocks = [], budgetTokens = 8000, activeSegments } = {}) {
  const working = blocks.map(String);
  const totalOf = (arr) => arr.reduce((sum, block) => sum + estimateTokens(block), 0);
  const tokensBefore = totalOf(working);
  const degraded = [];
  if (tokensBefore <= budgetTokens) {
    return { blocks: working, tokensBefore, tokensAfter: tokensBefore, degraded };
  }

  // 降级 1：活跃历史轮数减半
  const historyIdx = working.findIndex(block => blockTag(block) === 'active_chat_history');
  if (historyIdx >= 0) {
    const halved = halveActiveHistory(working[historyIdx], activeSegments);
    if (halved) {
      working[historyIdx] = halved;
      degraded.push('active_chat_history 轮数减半');
    }
  }
  let tokensAfter = totalOf(working);
  if (tokensAfter <= budgetTokens) return { blocks: working, tokensBefore, tokensAfter, degraded };

  // 降级 2：rag 类块条目裁到 3 条
  for (let i = 0; i < working.length; i++) {
    const tag = blockTag(working[i]);
    if (tag === 'rag_memories' || tag === 'memory_recall_result') {
      const trimmed = trimNumberedBlock(working[i], 3);
      if (trimmed) {
        working[i] = trimmed;
        degraded.push(`${tag} 条目裁至 3 条`);
      }
    }
  }
  tokensAfter = totalOf(working);
  if (tokensAfter <= budgetTokens) return { blocks: working, tokensBefore, tokensAfter, degraded };

  // 降级 3：按优先级从尾部整块丢弃（低优先级先丢；同优先级靠后的先丢；rag 类不丢）
  const droppable = working
    .map((block, index) => ({ index, priority: BLOCK_PRIORITY[blockTag(block)] ?? DEFAULT_BLOCK_PRIORITY, tag: blockTag(block) }))
    .filter(item => item.priority > 1)
    .sort((a, b) => a.priority - b.priority || b.index - a.index);
  const dropped = new Set();
  for (const item of droppable) {
    tokensAfter -= estimateTokens(working[item.index]);
    dropped.add(item.index);
    degraded.push(`整块丢弃 <${item.tag || '无标签块'}>`);
    if (tokensAfter <= budgetTokens) break;
  }
  return { blocks: working.filter((_, index) => !dropped.has(index)), tokensBefore, tokensAfter, degraded };
}


