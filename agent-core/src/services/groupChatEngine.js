import { getUserImageName } from './userSearch.js';
import { resolveUserSticker } from '../db/userParticipation.js';
import { hasListener, notifyCode } from '../mods/codeBus.js';
import { randomUUID } from 'node:crypto';
import { chatModBlock, retainedModBlock } from '../mods/prompts.js';
import { chatSplitPolicy, historyMask, sceneTime } from '../mods/codeBindings.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { appendWorldLanguageStyle } from './worldLanguageStyle.js';
/**
 * 群聊引擎 — 批量剧本生成 + 流式行协议解析
 *
 * 核心设计（高缓存）：每轮只发起一次 LLM 调用，输出多角色多条消息的"剧本"。
 * 上下文布局按变更频率升序排列，最大化 DeepSeek 前缀缓存命中：
 *   [system] 舞台块（破限词 + 世界观）        ← 全局不变，与 1 对 1 同串
 *   [system] 输出协议（行协议/活人感规则）  ← 全局不变，所有群共享前缀
 *   [system] 生效中的世界事件              ← 生效期内复用，到期移除
 *   [system] 群信息（成员资料/关系/用户）    ← 每群稳定，改群设置才变
 *   [system] 群滚动摘要                       ← 每 N 轮群聊推进（用户/主动/冷场都算一轮，默认 4）
 *   [user]   群聊天记录 transcript             ← append-only
 *   [user]   本轮指令（动态尾部）
 *
 * 行协议：
 *   角色名: 消息内容
 *   角色名: {"prompt":"english scene description"}   ← 该角色发图
 *   [END]
 *
 * raw_messages 双表约定（group 会话特有）：
 *   raw content 自带说话人标记：角色使用 "[名字]: 内容"，用户使用只读特殊标记；
 *   messages 每气泡一条，content 为纯文本，speaker_character_id 标记发言角色。
 */
import { getDb, getSystemRules, getWorldSetting, getGlobalRule } from '../db/index.js';
import { chatStream } from '../llm/llm-client.js';
import { prepareNarrativePrompt } from './presets/narrative.js';
import { getGodWorldContext } from './godSays/worldContext.js';
import { config, GROUP_SUMMARY_MAX_ROUNDS } from '../config.js';
import { countCompletedGroupRounds } from './groupRoundCounter.js';
import { generateImage, getLastWorkflowMode } from './imageSkill.js';
import { charArtistOverrideWithFallback } from './characterImageOpts.js';
import { buildCharacterPersona } from './characterPersona.js';
import { buildGroupUserMomentContext, buildMomentCommentLines } from './privateMomentContext.js';
import { RAG_TIMEOUT_FAST_MS } from './imagePromptKnowledge.js';
import { saveBase64Image, deleteImageFileByUrl } from './imagePaths.js';
import { maybeSummarize } from './summarizer.js';
import { curateChatMemories } from './memoryExtractor.js';
import { GROUP_LOG_LABEL } from './chatLogPrompt.js';
import { getCheckpoint, rollbackMemoriesFromRawId } from './memory/memoryRepository.js';
import { hybridSearch } from './memorySearch.js';
import { getTimeTag } from './timeLight.js';
import { takeGroupNewspaperBlockFor } from './newspaperService.js';
import { splitText } from '../utils/sentenceSplitter.js';
import { stripImagePromptLines, stripBracePromptBlocks, extractUnbracedGroupImagePrompt, isImageRuleEcho, isImageRuleEchoStart, isPlaceholderImagePrompt } from '../utils/groupImagePrompt.js';
import { getCurrentActivity } from './scheduleManager.js';
import { detectAndApplyAppointment } from './appointmentDetector.js';
import { resolveGroupImageLoras, parseCharacterLoras } from './groupImageLoraMatcher.js';
import { characterLoraActor } from './characterLoraPrompt.js';
import { invalidateGalleryCache } from './galleryCache.js';
import { buildGroupEmojiNote, getCharacterEmojiMap, parseGroupEmojiText, getEmojiCategories, parseEmojiText } from './emojiService.js';
import { refreshMentionDossiers, buildMentionDossierBlock } from './groupMentionDossier.js';

export function groupConvId(groupId) { return `group_${groupId}`; }

const MAX_TRANSCRIPT_RAWS = 40;   // 摘要兜底基准：checkpoint 之后 transcript 超过阈值触发边界推进（随配置轮次扩大）
const TRIM_KEEP_RAWS = 24;        // 边界推进后保留的最近 raw 条数（留出再增长空间，降低跳变频率）
const MAX_ROUND_MESSAGES = 18;     // 每轮剧本消息的绝对上限（动态上限见 computeRoundMessageLimit，按群人数与话题浮动）
const IMAGE_NUDGE_PROBABILITY = 0.75;  // 每轮抽卡鼓励发图的概率

/** 群聊记忆总结/滑动窗口推进轮次（所有群共享；默认 4） */
function getGroupSummaryInterval() {
  const n = config.groupChat?.summaryInterval;
  return Number.isInteger(n) ? Math.max(2, Math.min(GROUP_SUMMARY_MAX_ROUNDS, n)) : 4;
}

/**
 * 摘要未落库时保留 checkpoint 之后的完整聊天记录；若此前兜底已截断过，则尊重粘性边界。
 */
export function pickGroupTranscriptBoundary({ checkpointEndId = 0, summaryInterval, completedRounds, stickyBoundary = 0 } = {}) {
  const summaryPending = completedRounds >= summaryInterval;
  const afterId = summaryPending && stickyBoundary <= checkpointEndId
    ? checkpointEndId
    : Math.max(checkpointEndId, stickyBoundary);
  return { afterId, summaryPending };
}

/** 摘要未落库时放宽兜底阈值到两倍，给摘要落库留时间。 */
export function groupTranscriptCap(summaryPending, summaryInterval) {
  const baseCap = Math.max(MAX_TRANSCRIPT_RAWS, summaryInterval * (MAX_ROUND_MESSAGES + 1));
  return summaryPending ? baseCap * 2 : baseCap;
}
// ── 群聊记忆与召回统一使用 paimon 记忆 v2 ──

// ── 群数据读取 ──

export function getGroupWithMembers(groupId) {
  const db = getDb();
  const group = db.prepare('SELECT * FROM group_chats WHERE id = ?').get(groupId);
  if (!group) return null;
  const members = db.prepare(`
    SELECT c.id, c.name, c.display_name, c.short_prompt, c.base_prompt, c.avatar_path, c.loras, c.custom_workflow, c.artist_override
    FROM group_members gm JOIN characters c ON c.id = gm.character_id
    WHERE gm.group_id = ? ORDER BY gm.id ASC
  `).all(groupId);
  return { ...group, members };
}

// ── @点名 / 提及检测 ──
/**
 * 每轮剧本消息上限：按群人数与话题动态计算。
 * 基础值 = 3 + 成员数 × 3（2 人 = 9 条起步，封顶 MAX_ROUND_MESSAGES）；
 * 有明确话题（群主题或本轮话题引子）时放宽 3 条（仍封顶 MAX_ROUND_MESSAGES）。
 * 该上限只是“最多”，不是“必须凑满”——话题自然聊完即可输出 [END]。
 * minMessages 用于 @全体成员：至少保证每位成员都轮得到一条。
 * 用户明确要求全员发言时，该下限优先于常规上限（上限以群人数为界，不会无限放大）。
 */
export function computeRoundMessageLimit(group, { hasTopicSeed = false, minMessages = 0 } = {}) {
  const memberCount = Math.max(1, (group.members || []).length);
  const base = Math.min(MAX_ROUND_MESSAGES, Math.max(9, 3 + memberCount * 3));
  const hasTopic = Boolean(group.topic || hasTopicSeed);
  const limit = hasTopic ? Math.min(MAX_ROUND_MESSAGES, base + 3) : base;
  return Math.max(limit, minMessages);
}


export function detectMentions(text, members) {
  const hits = [];
  for (const m of members) {
    if (!m.display_name || m.display_name.length < 1) continue;
    if (text.includes(`@${m.display_name}`) || (m.display_name.length >= 2 && text.includes(m.display_name))) {
      hits.push(m);
    }
  }
  return hits;
}

// ── @全体成员（@所有人 / @全员）──
/** 与单人 @点名 区分：命中即要求本轮每一位群成员都发言 */
const MENTION_ALL_RE = /@\s*(?:全体成员|所有人|全员|全体)/;

export function detectMentionAll(text) {
  return MENTION_ALL_RE.test(String(text || ''));
}

// ── 上下文组装 ──

/**
 * 稳定块 [1]：输出协议 + 活人感规则
 * 同配置下不变（依赖用户昵称、全局图片规则和当前世界观语言风格），排在群名片之前：
 * 所有群共享这段前缀缓存，且改群名/成员不会连带使协议部分失效
 */
// 只把明确发起/推进的轮次或专门的游戏主题视为全员轮次；日常谈论游戏、排队等仍是闲聊。
const GAME_ROUND_REQUEST = /(?:^|[，,。！!？?：:\s])(?:那|好[，,]?|现在)?(?:我们|大家|全员|咱们)?(?:一起)?(?:(?:来玩|来|开始|继续|进行|玩)(?:一[个局轮场]|个|一?下)?(?:小游戏|游戏|(?:成语|词语|故事|歌词)?接龙|抽签|抽卡|比拼|比赛)|(?:轮流|依次)(?:来|发言|回答|接龙|出题|行动|抽签|抽卡)|进入第[一二三四五六七八九十\d]+轮)/;
const GAME_ROUND_TOPIC = /^(?:游戏进行中|(?:成语|词语|故事|歌词)?接龙|抽签|抽卡|比拼|比赛)(?:进行中)?[！!。]?$/;

export function buildProtocolBlock() {
  const imagePromptFieldGuide = (getGlobalRule('image_prompt')?.rule_content || '').trim();
  // 规范原文单独成块放在协议末尾：内联进协议行的「{}」里会被模型当成要照抄的模板，
  // 直接输出成 `{Describe the image as ...}`，既污染气泡又烧掉整轮输出预算。
  const imageRulesBlock = imagePromptFieldGuide
    ? `\n\n<image_prompt_rules>\n（以下规范只决定 {} 里的英文画面描述怎么写。它是写作规范、不是要填进 {} 的内容，任何情况下都不得原样出现在群聊消息里）\n${imagePromptFieldGuide}\n</image_prompt_rules>`
    : '';
  // 语言风格只由 appendWorldLanguageStyle 在协议块末尾完整注入一次，
  // 不再额外追加末尾重申；未配置时保持原字节。
  return appendWorldLanguageStyle(`<group_chat_rules>
你一个人扮演群聊中的【全部角色】，根据聊天记录续写接下来的群聊消息。

输出协议（严格遵守）：
- 每条消息独占一行，格式为「角色名: 消息内容」，角色名必须是 <group_info> 中的群成员名字
- 每轮有消息条数上限（按群人数与话题动态设定，见本轮指令中的“消息上限”）；上限只是最多条数、不是必须凑满，全部说完后最后单独一行输出 [END]
- **禁止替 <group_info> 里标明的真实用户发言**
- <user_message read_only="true">...</user_message> 是真实用户已经说过的话，只用于理解上下文；禁止输出该标记，禁止续写或模仿其中的用户发言
- 发图只有一种合法格式：角色先发一条普通文字说自己在拍什么，下一行紧跟同一位角色的发图行；发图行 = 角色名 + 冒号 + 空格 + 一对成对的花括号，花括号里放这张图的完整英文画面描述（怎么写见文末 <image_prompt_rules>），形如：
  角色名: 给你们看
  角色名: {a girl in a yukata holding a sparkler on a rooftop at night, warm lantern light}
- 上面两行只是格式示范，台词和那串英文都要换成你自己这一轮的台词和画面；花括号里只能是本轮新写的英文画面描述，不许写中文、不许写规范原文或本协议文字
- 严禁用「[拍了一张图]」「[举起手机]」「（发来照片）」等动作、旁白或占位符代替花括号画面描述；出现发图意图就必须输出合法发图行
- 历史聊天不会提供旧图片的画面描述或占位符；禁止输出空的 {...}

按时间顺序阅读 <group_transcript>，承接已发生的行动和结果，不写反顺序或重复已完成的行动。
「本轮发言时间」标记的是历史轮次的时间，当前时间以 <time_context> 为准。不要输出时间标记。
本轮指令要求全员发言或标记为「游戏轮次」时，每位群成员至少发言一次，不得只让少数人代答；聊天记录中已经开始的轮流游戏，继续按已知顺序推进。

像真人一样聊天：
- 口语化、短句，长短错落：很多消息只有几个字、一个语气词或一个即时反应，例如“？？？”“不是吧”“啊？”“行吧”“救命”“然后呢”；禁止每条都是完整、工整的书面句
- 可以省略主语、使用半句话、停顿和口头衔接，例如“我刚才差点……”“不是，你先等会儿”“主要是吧”“算了当我没说”；但不要所有人都使用同一种口癖
- 同一个人可以把一句话拆成两三条连续发送，也可以刚说完就被别人插话。示例（A/B/C 仅表示不同角色，不要原样输出字母）：
  A: 等下
  A: 你认真的？
  C: 我就知道会这样
- 接话要紧贴上一条，而不是每个人各说各的。示例：
  A: 我已经在路上了
  B: 你半小时前也这么说
  A: 这次是真的
  C: 信不了一点
- 日常话题可以一问一答、顺手追问，不需要每句话都推进剧情。示例：
  A: 我刚点了奶茶
  B: 什么味
  A: 芋泥
  B: 给我留一口
- 偶尔需要解释、吐槽或讲事情时可以说稍长一句，随后立刻穿插短反应；不要把所有消息机械地切成相同长度
- 日常闲聊谁有话谁说，也允许有人潜水不说话
- 角色之间互动要真实：接梗、抬杠、拆台、开玩笑、追问细节、@点名怼人都可以，别一团和气互相吹捧
- 允许小跑题：聊着聊着岔开话题、想起别的事，比"围着主题开会"更像真群聊
- 每个角色严守自己的人格、口癖、和其他人的关系，说话方式必须一眼能区分；禁止重复别人刚说过的意思`) + `
- 爱发图：聊到正在做的事、看到的东西、吃的喝的、去过的地方、自拍表情包时，主动配一张图
- 禁止括号动作描写、禁止方括号动作描写、禁止旁白、禁止总结式客套发言；颜文字可以正常使用，但不能把动作藏进括号
${imageRulesBlock}
</group_chat_rules>`;
}

/** 稳定块 [2]：群信息（成员资料/关系/用户信息变更前恒定，利于前缀缓存） */
function buildGroupCard(group) {
  const chatUserName = config.user.nickname || '用户';
  const db = getDb();
  const parts = [];

  parts.push(`群聊名称：${group.name}${group.topic ? `\n群主题：${group.topic}` : ''}\n群成员：${group.members.map(m => m.display_name).join('、')}，以及用户「${chatUserName}」。`);

  // 群成员资料：仅 short_prompt + base_prompt 外观段（"你"→角色名，含生效外观注入）
  const roster = group.members.map(m =>
    `### ${m.display_name}\n${buildCharacterPersona(m, { variant: 'short', person: m.display_name })}`
  ).join('\n\n');
  parts.push(`群成员资料：\n${roster}`);

  // 成员间关系（有向边，只取群内成员之间的）
  const memberIds = group.members.map(m => m.id);
  if (memberIds.length >= 2) {
    const ph = memberIds.map(() => '?').join(',');
    // ORDER BY 保证行序确定：群名片是稳定前缀块，字符串必须逐字节可复现，否则前缀缓存失效
    const rels = db.prepare(`
      SELECT cr.relationship_text, cf.display_name AS from_name, ct.display_name AS to_name
      FROM character_relationships cr
      JOIN characters cf ON cf.id = cr.from_character_id
      JOIN characters ct ON ct.id = cr.to_character_id
      WHERE cr.from_character_id IN (${ph}) AND cr.to_character_id IN (${ph}) AND cr.relationship_text != ''
      ORDER BY cr.id ASC
    `).all(...memberIds, ...memberIds);
    if (rels.length > 0) {
      const relLines = rels.map(r => `- ${r.to_name}是${r.from_name}的${r.relationship_text}`).join('\n');
      parts.push(`成员之间的关系：\n${relLines}\n发言时自然体现这些关系（称呼、语气、互动方式），不必刻意说明。`);
    }
  }

  // 用户信息 + 各成员与用户的关系
  const userInfoLines = [];
  // low（默认）：群聊同时输出配图，发言人继续使用聊天称呼。
  if (!config.user.nickname?.trim()) userInfoLines.push(`用户入镜时的生图称呼：${getUserImageName()}`);
  if (config.user.gender) userInfoLines.push(`性别：${config.user.gender}`);
  if (config.user.appearance) userInfoLines.push(`外观：${config.user.appearance}`);
  if (config.user.persona) userInfoLines.push(`说明：${config.user.persona}`);
  const memberUserRels = memberIds.length > 0 ? db.prepare(`
    SELECT ur.relationship_text, c.display_name
    FROM user_relationships ur JOIN characters c ON c.id = ur.character_id
    WHERE ur.character_id IN (${memberIds.map(() => '?').join(',')}) AND ur.relationship_text != ''
    ORDER BY ur.character_id ASC
  `).all(...memberIds) : [];
  const relToUser = memberUserRels.map(r => `- 对${chatUserName}而言，${r.display_name}的身份是其${r.relationship_text}`).join('\n');
  parts.push(`用户信息：\n群里标记为「${chatUserName}」的发言来自真实用户。${userInfoLines.length ? '\n' + userInfoLines.join('。') : ''}${relToUser ? '\n用户与角色之间的关系：\n' + relToUser : ''}`);

  // 表情包：≥ 一半成员拥有时注入各自名单与调用方式（参考私聊 emoji_stickers）
  const emojiNote = buildGroupEmojiNote(group.members, db);
  if (emojiNote) parts.push(emojiNote);

  return `<group_info>\n${parts.join('\n\n')}\n</group_info>`;
}

/**
 * 群聊天记录（checkpoint 之后的 raw，append-only；raw 已自带名字前缀）
 *
 * 缓存关键设计：不能用"最近 N 条"滑动窗口 —— 超限后每新增一条就挤掉最旧一条，
 * transcript 开头每轮都变，前缀缓存从此每轮全灭。
 * 改用粘性边界（per-conversation 内存态，只增不减）：超过 MAX_TRANSCRIPT_RAWS 时
 * 一次性把边界前移到只剩 TRIM_KEEP_RAWS 条，之后边界保持不动直到再次超限。
 * 两次跳变之间 transcript 严格 append-only，前缀缓存稳定命中。
 */
const transcriptBoundaries = new Map();  // conversationId -> 粘性边界 raw id

export function invalidateGroupTranscriptBoundary(groupId) {
  transcriptBoundaries.delete(groupConvId(groupId));
}


/** 用户发言使用独占的只读标记，不再伪装成与角色相同的「名字: 台词」格式。 */
export function formatGroupUserMessage(content, chatUserName = config.user.nickname || '用户') {
  let text = String(content || '');
  const marked = text.match(/^<user_message read_only="true">\n?([\s\S]*?)\n?<\/user_message>$/);
  if (marked) return text;

  // 兼容旧记录：[用户名]: 内容 / 用户名: 内容。
  const escapedName = String(chatUserName).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  text = text.replace(new RegExp(`^\\[?${escapedName}\\]?\\s*[:：]\\s*`), '');
  return `<user_message read_only="true">\n${text}\n</user_message>`;
}

// ── 私聊群聊实况：角色所在的群 5 分钟内活跃时，私聊 prompt 注入最近两轮群聊记录 ──
const PRIVATE_GROUP_LOG_WINDOW_MINUTES = 5;
const PRIVATE_GROUP_LOG_MAX_ROUNDS = 2;

const USER_WRAPPER_RE = /^<user_message read_only="true">\n?([\s\S]*?)\n?<\/user_message>$/;

/**
 * 组装私聊的历史前消息块：角色所在的每个群若 5 分钟内有过消息，注明群名，
 * 带上该群最近一次群聊摘要（rolling_summaries 最新一条）与最近两轮聊天记录
 * （一轮 = 一条 assistant raw 剧本 + 触发它的用户消息），剥掉 {} 包裹的生图 prompt。
 * 群聊记录与群聊 transcript 同口径清洗（stripImagePromptLines），再叠一层
 * stripBracePromptBlocks 兜底内联残留；剥完没有任何真实发言的群不注入。
 * 无活跃群时返回空串，调用方不注入。
 */
export function buildRecentGroupLogBlock(db, characterId, chatUserName) {
  const activeGroups = db.prepare(`
    SELECT gc.id, gc.name
    FROM group_chats gc
    JOIN group_members gm ON gm.group_id = gc.id
    WHERE gm.character_id = ? AND gc.last_message_at IS NOT NULL
      AND gc.last_message_at >= datetime('now', '-${PRIVATE_GROUP_LOG_WINDOW_MINUTES} minutes')
    ORDER BY gc.last_message_at DESC
  `).all(characterId);
  if (activeGroups.length === 0) return '';

  const sections = [];
  for (const g of activeGroups) {
    const conversationId = groupConvId(g.id);
    const mask = historyMask({ channel: 'group', conversationId, groupId: Number(g.id) });
    const lines = [];

    // 最近一次群聊摘要（该群自己的 rolling_summaries，与群引擎读法同口径）
    const summaryRow = db.prepare(`
      SELECT summary, end_msg_id FROM rolling_summaries
      WHERE conversation_id = ? AND end_msg_id > 0 AND checkpoint_version = 1
      ORDER BY end_msg_id DESC, id DESC LIMIT 1
    `).get(conversationId);
    const summaryText = String(summaryRow?.summary || '').trim();
    if (summaryText && (!mask || mask.summary(summaryRow.end_msg_id))) lines.push(`[群聊摘要]\n${summaryText}`);

    const recent = db.prepare(`
      SELECT id, role, content FROM raw_messages
      WHERE conversation_id = ? AND role IN ('user','assistant') AND content != ''
      ORDER BY id DESC LIMIT 8
    `).all(conversationId);
    // 从新到旧数 assistant raw，凑满两轮即止；保留范围 = 更旧那轮的 assistant raw 起到最新。
    // 若旧轮紧邻的前一条是用户消息（即该轮的触发消息），一并保留。
    let roundsSeen = 0;
    let cutoffId = 0;
    for (const row of recent) {
      if (row.role === 'assistant' && ++roundsSeen === PRIVATE_GROUP_LOG_MAX_ROUNDS) {
        cutoffId = row.id;
        break;
      }
    }
    if (cutoffId > 0) {
      const prevRow = db.prepare(`
        SELECT id, role FROM raw_messages
        WHERE conversation_id = ? AND id < ? AND content != ''
        ORDER BY id DESC LIMIT 1
      `).get(conversationId, cutoffId);
      if (prevRow && prevRow.role === 'user') cutoffId = prevRow.id;
    }
    const kept = recent
      .filter(r => !mask || mask.keep(r))
      .filter(r => roundsSeen < PRIVATE_GROUP_LOG_MAX_ROUNDS || r.id >= cutoffId)
      .reverse();
    const logLines = kept.map(r => {
      const speaker = r.role === 'user'
        ? (chatUserName || '用户')
        // assistant raw 首行自带 "[名字]:" 前缀，只按行剥生图 prompt，不加外层前缀
        : null;
      const source = r.role === 'user'
        ? (String(r.content || '').match(USER_WRAPPER_RE)?.[1] ?? String(r.content || ''))
        : String(r.content || '').trim();
      const text = stripBracePromptBlocks(stripImagePromptLines(source, { allowUnbraced: r.role !== 'user' }));
      return text ? (speaker ? `[${speaker}]: ${text}` : text) : '';
    }).filter(Boolean);
    if (logLines.length > 0) lines.push(`[最近的聊天记录]\n${logLines.join('\n')}`);

    if (lines.length > 0) sections.push(`你所在的群聊「${g.name}」的近况：\n${lines.join('\n\n')}`);
  }
  if (sections.length === 0) return '';
  return `<group_chat_log>\n${sections.join('\n\n')}\n（以上是群聊内容，仅供你了解群里的近况，不是${chatUserName || '用户'}发给你的私聊消息。）\n</group_chat_log>`;
}

const roundTimeFormat = new Intl.DateTimeFormat('zh-CN', {
  month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

const summaryTimeFormat = new Intl.DateTimeFormat('sv-SE', {
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

function formatGroupSummaryCoverage(db, conversationId, endId) {
  // 每个 checkpoint 只记录自己的批次，累计范围只使用各批次实际覆盖的发言。
  const { startAt, endAt } = db.prepare(`
    WITH batches AS NOT MATERIALIZED (
      SELECT id, start_msg_id, end_msg_id FROM rolling_summaries
      WHERE conversation_id = @conversationId AND checkpoint_version = 1
        AND end_msg_id BETWEEN 1 AND @endId
    ), first_batch AS (
      SELECT start_msg_id, end_msg_id FROM batches ORDER BY end_msg_id, id LIMIT 1
    ), covered_speech AS NOT MATERIALIZED (
      SELECT m.raw_id, m.id, unixepoch(m.created_at) AS spoken_at
      FROM messages m INDEXED BY idx_messages_raw
      WHERE m.conversation_id = @conversationId
        AND m.raw_id BETWEEN (SELECT min(start_msg_id, end_msg_id) FROM first_batch) AND @endId
        AND m.role IN ('user','assistant') AND trim(m.content) <> ''
        AND unixepoch(m.created_at) IS NOT NULL
        AND EXISTS (
          SELECT 1 FROM batches b WHERE b.end_msg_id >= m.raw_id
            AND m.raw_id >= CASE WHEN b.start_msg_id BETWEEN 1 AND b.end_msg_id
              THEN b.start_msg_id ELSE b.end_msg_id END
        )
    )
    SELECT CASE WHEN EXISTS (
      SELECT 1 FROM first_batch b JOIN raw_messages r ON r.id = b.start_msg_id
      WHERE r.conversation_id = @conversationId AND r.id <= b.end_msg_id
    ) THEN (SELECT spoken_at FROM covered_speech ORDER BY raw_id, id LIMIT 1) END AS startAt,
    CASE WHEN EXISTS (
      SELECT 1 FROM raw_messages r WHERE r.id = @endId AND r.conversation_id = @conversationId
    ) THEN (SELECT spoken_at FROM covered_speech ORDER BY raw_id DESC, id DESC LIMIT 1) END AS endAt
  `).get({ conversationId, endId });

  if (endAt == null) return '';
  const end = summaryTimeFormat.format(endAt * 1000);
  if (startAt == null) return `[摘要覆盖至：${end}]`;
  return `[摘要覆盖范围：${summaryTimeFormat.format(startAt * 1000)} 至 ${end}]`;
}

function buildTranscript(db, conversationId, mask) {
  const checkpoint = db.prepare(`
    SELECT id, end_msg_id, summary FROM rolling_summaries
    WHERE conversation_id = ? AND end_msg_id > 0 AND checkpoint_version = 1
    ORDER BY end_msg_id DESC, id DESC LIMIT 1
  `).get(conversationId);
  const checkpointEndId = checkpoint?.end_msg_id || 0;
  const summaryInterval = getGroupSummaryInterval();
  // 兜底：checkpoint 之后已凑满配置轮次，但摘要 checkpoint 还没推进，说明上一轮总结尚未落库。
  // 此时必须保留 checkpoint 之后的完整聊天记录（前几轮完整对话 + 用户最新输入），不能提前滚动窗口。
  const completedRounds = countCompletedGroupRoundsAfter(db, conversationId, checkpointEndId);
  // 总结未落库时从 checkpoint 重带全量历史；若此前兜底已截断过，则尊重粘性边界避免无限增长。
  let { afterId, summaryPending } = pickGroupTranscriptBoundary({
    checkpointEndId,
    summaryInterval,
    completedRounds,
    stickyBoundary: transcriptBoundaries.get(conversationId) || 0,
  });

  const count = db.prepare(`
    SELECT COUNT(*) AS c FROM raw_messages
    WHERE conversation_id = ? AND id > ? AND role IN ('user','assistant')
  `).get(conversationId, afterId).c;

  // 兜底阈值随配置轮次放大：保证在配置轮次内由记忆总结 checkpoint 正常推进；
  // 总结未落库时放宽到两倍，给摘要落库留出时间，避免第 N+1 轮请求时提前截掉前 N 轮完整记录。
  const maxTranscriptRaws = groupTranscriptCap(summaryPending, summaryInterval);
  if (count > maxTranscriptRaws) {
    // 块状推进：跳过最旧的 (count - TRIM_KEEP_RAWS) 条，新边界 = 保留段第一条的前一条
    const skip = count - TRIM_KEEP_RAWS;
    const firstKept = db.prepare(`
      SELECT id FROM raw_messages
      WHERE conversation_id = ? AND id > ? AND role IN ('user','assistant')
      ORDER BY id ASC LIMIT 1 OFFSET ?
    `).get(conversationId, afterId, skip);
    if (firstKept) {
      afterId = firstKept.id - 1;
      transcriptBoundaries.set(conversationId, afterId);
      console.log(`[group] transcript boundary advanced for ${conversationId}: keep last ${TRIM_KEEP_RAWS} raws (cache reset this round only)`);
    }
  }

  // assistant raw 在生成前创建，轮尾时间取最后一条有正文的已落库发言。
  const raws = db.prepare(`
    SELECT r.id, r.role, r.content, unixepoch(CASE r.role
      WHEN 'user' THEN r.created_at
      WHEN 'assistant' THEN (
        SELECT m.created_at FROM messages m
        WHERE m.raw_id = r.id AND m.role = 'assistant' AND trim(m.content) <> ''
        ORDER BY m.id DESC LIMIT 1
      )
    END) AS spokenAt
    FROM raw_messages r
    WHERE r.conversation_id = ? AND r.id > ? AND r.role IN ('user','assistant')
    ORDER BY r.id ASC
  `).all(conversationId, afterId);

  const segments = [];
  let lastUserSpokenAt = null;
  for (const raw of raws) {
    if (mask && !mask.keep(raw)) continue;
    if (raw.role === 'user') {
      segments.push(formatGroupUserMessage(raw.content));
      lastUserSpokenAt = raw.spokenAt;
      continue;
    }
    const script = raw.content.trim();
    if (!script) continue;
    const text = stripImagePromptLines(script).trim();
    if (text) segments.push(text);
    // 纯发图轮仍可结束此前的用户发言，但图片占位与生成完成时间都不算发言时间。
    const spokenAt = raw.spokenAt ?? lastUserSpokenAt;
    if (spokenAt != null && (text || lastUserSpokenAt != null)) {
      segments[segments.length - 1] += `\n[本轮发言时间：${roundTimeFormat.format(spokenAt * 1000)}]`;
    }
    lastUserSpokenAt = null;
  }
  return { transcript: segments.join('\n'), segments,
    checkpoint: checkpoint && mask && !mask.summary(checkpoint.end_msg_id) ? null : checkpoint };
}

/**
 * 组装一轮群聊生成的完整 messages
 * @param {object} group - getGroupWithMembers 结果
 * @param {string[]} directiveBlocks - 本轮动态指令块
 * @param {ReturnType<typeof buildTranscript>} [groupTranscript] - 本轮已组装的历史，供世界书与消息共用
 */
export function buildGroupContext(group, directiveBlocks = [], groupTranscript) {
  const db = getDb();
  const conversationId = groupConvId(group.id);

  const worldSetting = getWorldSetting();
  const stage = [getSystemRules({ roleplay: false }), worldSetting].filter(Boolean).join('\n\n');
  const groupCard = buildGroupCard(group);

  const messages = [];
  if (stage) messages.push({ role: 'system', content: stage });
  if (worldSetting) messages.push({ role: 'system', content: getWorldIntegrationRule('interaction') });
  messages.push({ role: 'system', content: buildProtocolBlock() });
  messages.push({ role: 'system', content: groupCard });
  const godWorldContext = getGodWorldContext(group.members.map(m => m.id));
  if (godWorldContext) messages.push({ role: 'system', content: godWorldContext });

  const { transcript, checkpoint } = groupTranscript ?? buildTranscript(db, conversationId);
  if (checkpoint) {
    const coverage = formatGroupSummaryCoverage(db, conversationId, checkpoint.end_msg_id);
    messages.push({
      role: 'system',
      content: ['[群聊历史摘要 — 更早的群聊内容摘要]', checkpoint.summary, coverage].filter(Boolean).join('\n'),
    });
  }

  messages.push({
    role: 'user',
    content: `<group_transcript>\n${transcript || ''}\n</group_transcript>`,
  });

  const directive = [`<time_context>${getTimeTag(sceneTime())}</time_context>`, ...directiveBlocks].filter(Boolean).join('\n');
  const worldRulePrefix = getWorldSetting()
    ? '请遵循 <world_setting> 中的世界观设定。\n\n'
    : '';
  messages.push({ role: 'user', content: worldRulePrefix + `<round_directive>\n${directive}\n</round_directive>\n\n现在按输出协议续写群聊：` });

  return messages;
}

// ── 后台闲聊上下文：注入全体群员当前日程 + 上次群聊后的新朋友圈（含评论区）──

function buildIdleContextBlock(group) {
  const db = getDb();
  const conversationId = groupConvId(group.id);

  // 上次群聊时间 = 群里最后一条消息的时间
  const lastMsg = db.prepare(`
    SELECT created_at FROM messages
    WHERE conversation_id = ? ORDER BY created_at DESC, id DESC LIMIT 1
  `).get(conversationId);
  const lastChatAt = lastMsg?.created_at || null;

  const scheduleLines = [];
  const momentLines = [];

  for (const m of group.members) {
    // 当前日程（跳过自由时间）
    try {
      const act = getCurrentActivity(m.id);
      if (act && act.activity && act.activity !== '自由时间' && act.replyDelay !== -1) {
        scheduleLines.push(`「${m.display_name}」正在【${act.location}】${act.activity}${act.description ? `（${act.description}）` : ''}`);
      }
    } catch { /* 日程未生成时跳过 */ }

    // 上次群聊之后该群员最新一条朋友圈（没有则不传）
    if (lastChatAt) {
      const post = db.prepare(
        `SELECT id, content FROM moment_posts
         WHERE character_id = ? AND status = 'done' AND created_at > ?
         ORDER BY id DESC LIMIT 1`
      ).get(m.id, lastChatAt);
      if (post?.content) {
        let line = `【${m.display_name}】发了朋友圈：「${post.content.slice(0, 100)}」`;
        const commentLines = buildMomentCommentLines(db, post.id, config.user.nickname || '用户');
        if (commentLines.length > 0) {
          line += `\n  评论区：\n${commentLines.join('\n')}`;
        }
        momentLines.push(line);
      }
    }
  }

  const parts = [];
  const { lines: userMomentLines } = buildGroupUserMomentContext(db, {
    memberIds: group.members.map(m => m.id),
    userName: config.user.nickname || '用户',
  });
  if (scheduleLines.length > 0) parts.push(`群员当前日程：\n${scheduleLines.join('\n')}`);
  if (momentLines.length > 0) parts.push(`上次群聊后群友的新朋友圈：\n${momentLines.join('\n')}`);
  if (userMomentLines.length > 0) parts.push(`一天内的${config.user.nickname || '用户'}朋友圈：\n${userMomentLines.join('\n')}`);
  return parts.length > 0 ? parts.join('\n\n') : null;
}

// ── 行协议解析 ──

const EMBEDDED_IMG_RE = /\{([^{}]*)\}/g;

// 画面描述规则上限 800 字；超过两倍说明模型复读的不是画面而是整段文本（如规范原文）
const MAX_GROUP_IMAGE_PROMPT_CHARS = 2000;

/**
 * 兜底提取任意位置的 {...}。群聊协议将花括号保留给生图，因此即使模型把它
 * 单独换行或粘在台词后面，也不能让其中内容进入聊天气泡。
 * 没有花括号时，按中文群聊约定将长英文正文直接转为生图。
 */
export function extractEmbeddedGroupImagePrompt(body) {
  const source = String(body || '');
  const matches = [...source.matchAll(EMBEDDED_IMG_RE)];
  if (matches.length === 0) {
    const prompt = extractUnbracedGroupImagePrompt(source);
    return prompt ? { prompt, text: '' } : null;
  }

  const prompts = matches.map((match) => {
    let prompt = match[1].trim();
    const fieldWrapped = prompt.match(/^["'“”]?prompt["'“”]?\s*:\s*([\s\S]+)$/i);
    if (fieldWrapped) prompt = fieldWrapped[1].trim().replace(/^["'“]|["'”]$/g, '').trim();
    return prompt && !/^\.{3}$/.test(prompt) ? prompt : null;
  }).filter(Boolean)
    .filter(prompt => !isImageRuleEcho(prompt) && !isPlaceholderImagePrompt(prompt))
    .filter(prompt => prompt.length <= MAX_GROUP_IMAGE_PROMPT_CHARS);

  // 同一行出现多个花括号块时合并为一次图片任务，并确保所有块都不会泄漏到气泡。
  const text = source.replace(EMBEDDED_IMG_RE, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { prompt: prompts.length > 0 ? prompts.join(', ') : null, text };
}

/** 将纠错后的图片指令统一写回当前群聊协议格式。 */
export function formatGroupImageLine(speakerName, prompt) {
  return `[${String(speakerName || '').trim()}]: {${String(prompt || '').trim()}}`;
}

/**
 * 将无说话人的续写行合并到上一条群聊气泡，并按该说话人的表情包名册解析标记。
 */
export function mergeGroupContinuationEmoji(rec, continuation, emojiMap = new Map(), categoryKeys = []) {
  const parsed = parseGroupEmojiText(continuation, emojiMap, categoryKeys);
  if (parsed.invalidEmoji) return null;

  const images = [...new Set([...(rec.images || []), ...parsed.images])];
  const content = parsed.content
    ? (rec.content ? `${rec.content}\n${parsed.content}` : parsed.content)
    : (rec.content || '');
  return { content, images, hasImage: images.length > 0 };
}

/** 解析一行剧本。返回 {speaker, text, imagePrompt} 或 null（无效行） */
export function parseScriptLine(line, membersByName) {
  const trimmed = line.trim();
  if (!trimmed) return null;
  if (/^\[?END\]?$/i.test(trimmed)) return { end: true };

  const m = trimmed.match(/^\[?([^:：\[\]]{1,20})\]?\s*[:：]\s*([\s\S]*)$/);
  if (!m) {
    // 防御：模型把生图规范原文当成一条消息输出（多为半截、花括号未闭合）→ 整行丢弃
    if (isImageRuleEchoStart(trimmed)) return null;
    const embeddedImage = extractEmbeddedGroupImagePrompt(trimmed);
    if (embeddedImage) {
      if (!embeddedImage.prompt) {
        return embeddedImage.text ? { continuation: embeddedImage.text } : null;
      }
      return {
        continuation: embeddedImage.text || null,
        imagePrompt: embeddedImage.prompt,
      };
    }
    return { continuation: trimmed };
  }

  const name = m[1].trim();
  const body = m[2].trim();
  // 防御：模型把生图规范原文当成这个角色的消息输出 → 整行丢弃
  if (isImageRuleEchoStart(body)) return null;
  const member = membersByName.get(name);
  // 有说话人格式但不是群成员：整行丢弃，避免用户台词被拼进上一位角色气泡。
  if (!member) return null;
  if (!body) return null;
  // 防御：模型照抄 transcript 里的图片占位符 → 丢弃，发图必须走 {...} 格式
  if (/^\[?发了一张图片\]?$/.test(body)) return null;
  if (/^<image_sent\s*\/>$/i.test(body)) return null;

  const embeddedImage = extractEmbeddedGroupImagePrompt(body);
  if (embeddedImage) {
    const visibleText = embeddedImage.text
      .replace(/\[[^\]]*(?:拍|自拍|照片|图片|手机|镜头|发来)[^\]]*\]/g, '')
      .trim();
    if (!embeddedImage.prompt) return visibleText ? { speaker: member, text: visibleText } : null;
    return {
      speaker: member,
      text: visibleText || null,
      imagePrompt: embeddedImage.prompt,
    };
  }

  // 防御：丢弃模型用方括号伪装的发图动作，发图只能走 {...}。
  if (/\[[^\]]*(?:拍|自拍|照片|图片|手机|镜头|发来)[^\]]*\]/.test(body)) {
    const cleaned = body.replace(/\[[^\]]*(?:拍|自拍|照片|图片|手机|镜头|发来)[^\]]*\]/g, '').trim();
    return cleaned ? { speaker: member, text: cleaned } : null;
  }
  return { speaker: member, text: body };
}

// ── 群内生图 ──

async function generateGroupImage(group, speaker, prompt, targetMsgId, emit, options = {}) {
  const db = getDb();
  const conversationId = groupConvId(group.id);
  const taskResult = db.prepare(
    `INSERT INTO image_tasks (conversation_id, source_msg_id, prompt_original, prompt_refined, status)
     VALUES (?, ?, ?, ?, 'running')`
  ).run(conversationId, targetMsgId, prompt, prompt);
  const taskId = taskResult.lastInsertRowid;
  emit('generate_start', { group_id: group.id, taskId, prompt, speaker_character_id: speaker.id, msg_id: targetMsgId });

  try {
    const loraOpts = {};

    // 按 prompt 中的英文名匹配其他角色 LoRA，再强制注入发图角色自身的 LoRA。
    const {
      prompt: preparedPrompt,
      fallbackApplied,
      matchedCharacters,
      loras: matchedLoras,
    } = resolveGroupImageLoras(prompt, speaker);

    // 强制注入发送者 LoRA（去重合并）
    const speakerLoras = parseCharacterLoras(speaker);
    const seenPaths = new Set(speakerLoras.map(l => l.path));
    const allLoras = [...speakerLoras, ...matchedLoras.filter(l => !seenPaths.has(l.path))];
    if (allLoras.length > 0) loraOpts.loras = allLoras;
    const speakerArtist = charArtistOverrideWithFallback(speaker, matchedCharacters || []);
    if (speakerArtist !== null) loraOpts.artist = speakerArtist;

    if (matchedCharacters.length > 0) {
      const matchedNames = matchedCharacters.map(char => `${char.display_name}(${char.name})`).join(', ');
      console.log(`[group] image character matches: ${matchedNames}; LoRAs: ${allLoras.map(lora => lora.path).join(', ') || 'none'}`);
    }
    console.log(`[group] forced speaker LoRA for ${speaker.display_name}(${speaker.name}): ${speakerLoras.map(l => l.path).join(', ') || 'none'}`);

    if (fallbackApplied) {
      console.log(`[group] image prompt added speaker name fallback: ${speaker.name}`);
    }

    // 后台主动群聊（idle 后台闲聊 / opening 自动建群）的图更像角色生活记录，
    // 统一借用朋友圈分辨率；用户触发的群聊图仍走默认聊天分辨率。
    const resolutionOverrides = options.useMomentsResolution
      ? { width: config.comfyui.momentsWidth, height: config.comfyui.momentsHeight }
      : {};
    const result = await generateImage(preparedPrompt, {
      modSubjects: { scene: 'group', ids: [speaker.id, ...matchedCharacters.map(c => c.id)] },
      ragQuery: options.ragQuery,
      scene: 'group',
      workflowScene: 'group',
      promptScene: 'chat',
      ragTimeoutMs: options.ragTimeoutMs,
      priority: options.priority,
      onProgress: (p) => {
        if (p.stage === 'retrying') emit('generate_retrying', { taskId, msg_id: targetMsgId, attempt: p.attempt, maxRetries: p.maxRetries });
        else emit('generate_progress', { taskId, msg_id: targetMsgId, ...p });
      },
      ...resolutionOverrides,
      ...loraOpts,
      characterLoraActors: matchedCharacters.map(character => characterLoraActor(character.id === speaker.id ? speaker : character, { required: true })),
    });
    if (result.promptRefined) {
      db.prepare(`UPDATE image_tasks SET prompt_refined = ? WHERE id = ?`).run(result.promptRefined, taskId);
    }
    if (!result.success || result.images.length === 0) {
      throw new Error(result.error || 'No images generated');
    }
    const urls = [];
    for (const img of result.images) {
      const filename = `${Date.now()}_${img.filename || 'comfy.png'}`;
      urls.push(saveBase64Image('chat', filename, img.base64));
    }
    db.prepare(`UPDATE messages SET images = ? WHERE id = ?`).run(JSON.stringify(urls), targetMsgId);
    db.prepare(`UPDATE image_tasks SET status='done', output_paths=?, workflow_template=?, finished_at=datetime('now') WHERE id=?`)
      .run(JSON.stringify(urls), result.wfMode, taskId);
    // 相册缓存失效（cache 已下沉到 services，直接静态导入）
    try {
      invalidateGalleryCache();
    } catch { /* gallery 缓存失效失败不影响主流程 */ }
    emit('generate_done', { group_id: group.id, taskId, msg_id: targetMsgId, images: urls, speaker_character_id: speaker.id });
    console.log(`[group] image done for ${speaker.display_name} in group ${group.id}: ${urls[0]}`);
  } catch (err) {
    console.error(`[group] image failed for group ${group.id}:`, err.message);
    db.prepare(`UPDATE image_tasks SET status='failed', error_message=?, workflow_template=?, finished_at=datetime('now') WHERE id=?`)
      .run(err.message, getLastWorkflowMode(), taskId);
    emit('generate_error', { group_id: group.id, taskId, msg_id: targetMsgId, error: err.message });
  }
}

// ── 用户消息写入 ──

/** 写入用户的群聊消息（raw 使用只读特殊标记 + messages 展示原文），幂等 client_msg_id */
export function writeGroupUserMessage(groupId, content, clientMsgId = null, stickerId = null) {
  const db = getDb();
  const conversationId = groupConvId(groupId);
  if (clientMsgId) {
    const existing = db.prepare("SELECT id FROM raw_messages WHERE client_msg_id=? AND conversation_id=? AND role='user'").get(clientMsgId, conversationId);
    if (existing) {
      const msg = db.prepare(`SELECT id FROM messages WHERE raw_id = ? AND role = 'user' LIMIT 1`).get(existing.id);
      return { rawId: existing.id, msgId: msg?.id, duplicate: true };
    }
  }
  const sticker = resolveUserSticker(db, stickerId, content);
  if (stickerId != null && !sticker) throw Object.assign(new Error('表情包已移除'), { status: 400 });
  const raw = db.prepare(
    `INSERT INTO raw_messages (conversation_id, role, content, client_msg_id) VALUES (?, 'user', ?, ?)`
  ).run(conversationId, formatGroupUserMessage(content), clientMsgId || null);
  const msg = db.prepare(
    `INSERT INTO messages (conversation_id, raw_id, role, content, images, seq) VALUES (?, ?, 'user', ?, ?, 0)`
  ).run(conversationId, raw.lastInsertRowid, sticker ? '' : content, sticker ? JSON.stringify([sticker]) : null);
  db.prepare(`UPDATE group_chats SET last_message_at = datetime('now') WHERE id = ?`).run(groupId);
  // 用户在群里发言后重置当日后台闲聊预算（本地日期，与 groupIdleScheduler.todayStr 一致）
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  db.prepare(`UPDATE group_chats SET idle_budget_date = ?, idle_budget_used = 0 WHERE id = ?`).run(today, groupId);
  return { rawId: raw.lastInsertRowid, msgId: msg.lastInsertRowid, duplicate: false };
}

function countCompletedGroupRoundsAfter(db, conversationId, afterRawId) {
  // 每一轮群聊都会写一条 assistant raw（用户轮/主动轮/冷场轮都一样），
  // 统计 checkpoint 之后已完成的 assistant raw 就是群聊轮数。
  const rows = db.prepare(`
    SELECT role, content FROM raw_messages
    WHERE conversation_id = ? AND id > ? AND role = 'assistant'
    ORDER BY id ASC
  `).all(conversationId, afterRawId);
  return countCompletedGroupRounds(rows);
}

/**
 * 截断被用户打断的剧本尾巴：前端播放中途用户发言时，未上屏的分句被抛弃，
 * 这里同步删掉 afterMsgId 之后的 assistant 分句，并按剩余分句重建 raw 剧本，
 * 让 LLM 视角与用户实际看到的对齐
 */
export function truncateRoundAfter(groupId, afterMsgId) {
  const db = getDb();
  const conversationId = groupConvId(groupId);
  const doomed = db.prepare(`
    SELECT id, raw_id, images FROM messages
    WHERE conversation_id = ? AND role = 'assistant' AND id > ?
  `).all(conversationId, afterMsgId);
  if (doomed.length === 0) return 0;

  const rawIds = [...new Set(doomed.map(row => row.raw_id).filter(Boolean))];
  const rollbackRawId = rawIds.length > 0 ? Math.min(...rawIds) : null;
  const doomedMsgIds = doomed.map(row => row.id);
  const doomedImageUrls = [...new Set(doomed.flatMap(row => {
    try {
      const urls = JSON.parse(row.images || '[]');
      return Array.isArray(urls) ? urls.filter(Boolean) : [];
    } catch {
      return [];
    }
  }))];

  // raw 剧本即将变化，先恢复所有由该 raw 及其后续内容派生的记忆版本。
  if (rollbackRawId !== null) rollbackMemoriesFromRawId(conversationId, rollbackRawId);
  const checkpointBoundary = getCheckpoint(conversationId).last_raw_msg_id || 0;

  const transaction = db.transaction(() => {
    if (doomedMsgIds.length > 0) {
      const placeholders = doomedMsgIds.map(() => '?').join(',');
      db.prepare(`DELETE FROM image_tasks WHERE conversation_id = ? AND source_msg_id IN (${placeholders})`)
        .run(conversationId, ...doomedMsgIds);
    }
    if (rollbackRawId !== null) {
      db.prepare(`DELETE FROM rolling_summaries WHERE conversation_id = ? AND end_msg_id >= ?`)
        .run(conversationId, rollbackRawId);
    }
    db.prepare(`DELETE FROM messages WHERE conversation_id = ? AND role = 'assistant' AND id > ?`)
      .run(conversationId, afterMsgId);

    // 重建受影响的 raw：只保留已上屏分句。若整条剧本都未上屏，则删除 raw。
    for (const rawId of rawIds) {
      const rest = db.prepare(`
        SELECT m.content, c.display_name FROM messages m
        LEFT JOIN characters c ON c.id = m.speaker_character_id
        WHERE m.raw_id = ? ORDER BY m.seq ASC, m.id ASC
      `).all(rawId);
      const lines = rest
        .filter(row => row.content && row.content.trim())
        .map(row => `[${row.display_name || '?'}]: ${row.content.replace(/\n/g, ' ')}`);
      if (lines.length > 0) {
        db.prepare(`UPDATE raw_messages SET content = ? WHERE id = ?`).run(lines.join('\n'), rawId);
      } else {
        db.prepare(`DELETE FROM raw_messages WHERE id = ?`).run(rawId);
      }
    }

    const pendingRounds = countCompletedGroupRoundsAfter(db, conversationId, checkpointBoundary);
    const lastMessageAt = db.prepare(`SELECT MAX(created_at) AS value FROM messages WHERE conversation_id = ?`)
      .get(conversationId).value;
    db.prepare(`
      UPDATE group_chats
      SET rag_user_rounds_pending = ?, last_message_at = ?
      WHERE id = ?
    `).run(pendingRounds, lastMessageAt, groupId);
  });
  transaction();

  for (const url of doomedImageUrls) {
    // 表情包是角色的共享资产，消息截断不删文件
    if (String(url).includes('/images/emoji/')) continue;
    const stillReferenced = db.prepare(`SELECT 1 FROM messages WHERE images LIKE ? LIMIT 1`).get(`%${url}%`);
    if (!stillReferenced) {
      try { deleteImageFileByUrl(url); } catch { /* 文件清理失败不影响消息截断 */ }
    }
  }
  if (doomedImageUrls.length > 0) {
    try { invalidateGalleryCache(); } catch { /* 缓存失效失败不影响主流程 */ }
  }

  console.log(`[group] truncated ${doomed.length} undelivered segments after msg #${afterMsgId} for group ${groupId}`);
  return doomed.length;
}

// ── 核心：跑一轮群聊 ──

// 每群同时只允许一轮生成（用户发言/后台闲聊/冷场续聊互斥）
const runningGroups = new Set();

export function isGroupRoundRunning(groupId) {
  return runningGroups.has(Number(groupId));
}

/**
 * 发起一次批量剧本生成，流式解析行协议，逐条写库并通过 emit 回调推送。
 *
 * @param {number} groupId
 * @param {object} opts
 * @param {'user'|'idle'|'opening'|'lull'} [opts.trigger='user'] - 触发来源（lull = 用户在场但冷场）
 * @param {string} [opts.userMessage] - trigger='user' 时用户刚发的内容（用于 @检测与 RAG）
 * @param {function} [opts.emit] - (event, data) => void，SSE 推送回调
 * @returns {Promise<{messages: object[], rawId: number|null, busy?: boolean}>}
 */
export async function runGroupRound(groupId, { trigger = 'user', userMessage = '', emit = () => {}, directive = '', godDeliveryKey = null } = {}) {
  const numericGroupId = Number(groupId);
  if (runningGroups.has(numericGroupId)) {
    console.log(`[group] round already running for group ${groupId}, skip (trigger=${trigger})`);
    return { messages: [], rawId: null, busy: true };
  }
  runningGroups.add(numericGroupId);
  try {
    if (godDeliveryKey) {
      const db = getDb();
      const saved = db.prepare('SELECT id FROM raw_messages WHERE god_delivery_key=?').get(godDeliveryKey);
      if (saved) {
        const messages = db.prepare('SELECT id,content FROM messages WHERE raw_id=? ORDER BY id').all(saved.id);
        if (messages.length) return { rawId: saved.id, messages, partial: true };
      }
    }
    return await _runGroupRound(groupId, { trigger, userMessage, emit, directive, godDeliveryKey });
  } finally {
    runningGroups.delete(numericGroupId);
  }
}

async function _runGroupRound(groupId, { trigger = 'user', userMessage = '', emit = () => {}, directive = '', godDeliveryKey = null } = {}) {
  const db = getDb();
  const group = getGroupWithMembers(groupId);
  if (!group || group.members.length === 0) {
    throw new Error(`group ${groupId} not found or has no members`);
  }
  const conversationId = groupConvId(groupId);
  const chatUserName = config.user.nickname || '用户';
  const membersByName = new Map(group.members.map(m => [m.display_name, m]));
  // 表情包：按成员预取各自 emoji 映射（发送表情包的对象是谁，就用谁的名册检索图片）
  const emojiCategories = getEmojiCategories();
  const memberEmojiMaps = new Map(group.members.map(m => [m.id, getCharacterEmojiMap(m.id, db)]));

  // ── 动态指令块 ──
  const directiveBlocks = [];
  if (trigger === 'world_event' || trigger === 'god_command') {
    directiveBlocks.push(trigger === 'world_event'
      ? `以下是刚刚感知到的世界事件，请至少一位成员主动提起，其他人按人格自然回应、接续现有群聊上文。不是用户发言，不要假装用户在群里发了指令。\n${directive}`
      : `这轮请顺着下面的真实起因自然展开讨论（当作正在发生的事，不必复述起因，也不要写成「被要求」的转述），至少一位成员发言，并接续现有群聊上文。不是用户发言，不要伪造用户发言。\n${directive}`);
  }
  // 当日《邻舍日报》：世界状态 + 特稿新闻（成员含当天主角时附带点名），群里全员共享视角。
  // 限额发放：主角所在群只看前 GROUP_INJECT_ROUNDS 轮，用满后当天不再注入——
  // 每轮都提醒"今早报纸写了谁"会把特稿主角反复提起，报纸只该当开场谈资。
  try {
    const newspaperBlock = takeGroupNewspaperBlockFor(group);
    if (newspaperBlock) directiveBlocks.push(newspaperBlock);
  } catch (err) {
    console.warn('[group] newspaper block unavailable:', err.message);
  }

  let dyn = null;         // 本轮话题引子（idle 轮从成员动态中抽取）
  let mentionAll = false; // 用户 @全体成员：本轮全员都必须发言
  if (trigger === 'user') {
    directiveBlocks.push(`「${chatUserName}」在群里发了消息，接下来角色们要接话。`);
    mentionAll = detectMentionAll(userMessage);
    if (mentionAll) {
      directiveBlocks.push(`「${chatUserName}」@了全体成员，本轮要求全员发言。`);
    } else {
      const mentions = detectMentions(userMessage, group.members);
      if (mentions.length > 0) {
        directiveBlocks.push(`「${mentions[0].display_name}」被点名/提到了，必须第一个回应。`);
        // 被点名成员的私聊资料立即抓取/刷新（有效期 3 轮，重复点名重置，各成员独立计时）
        refreshMentionDossiers(group, mentions);
      }
    }
  } else if (trigger === 'idle') {
    // 注入全体群员当前日程 + 上次群聊后的新朋友圈，作为自然话题来源
    const idleCtx = buildIdleContextBlock(group);
    if (idleCtx) {
      dyn = idleCtx;
      directiveBlocks.push(`<member_context>\n${idleCtx}\n</member_context>`);
    }
  } else if (trigger === 'opening') {
    directiveBlocks.push(`群聊刚刚建立${group.topic ? `，主题是「${group.topic}」` : ''}。角色们打个招呼、暖个场，可以对建群这件事发表点评论。`);
  }

  // 被点名成员的私聊资料：点名当轮起持续携带 3 轮（本轮消耗一次倒计时），点谁带谁的
  const dossierBlock = buildMentionDossierBlock(groupId);
  if (dossierBlock) {
    directiveBlocks.push(dossierBlock);
  }

  // 记忆召回范围：本群 + 全体成员各自私聊。
  if (config.features.memory && trigger === 'user' && userMessage) {
    try {
      const conversationIds = [conversationId, ...group.members.map(member => `char_${member.id}`)];
      const memories = await Promise.race([
        hybridSearch(userMessage, { conversationIds, topK: 6 }),
        new Promise(resolve => setTimeout(() => resolve(null), RAG_TIMEOUT_FAST_MS)),
      ]);
      if (memories && memories.length > 0) {
        // 临时排除事件/奇遇/未互动事件类记忆，避免它们通过群聊的 <rag_memories> 重复注入（与主聊天流一致）。
        const groupMemoryResults = memories.filter(m => {
          const judgment = String(m.judgment ?? '');
          return !judgment.includes('【事件')
            && !judgment.includes('【奇遇')
            && !judgment.includes('未互动事件');
        });
        if (groupMemoryResults.length > 0) {
          const lines = groupMemoryResults.map((memory, index) => `${index + 1}. [${memory.memory_type}] ${memory.judgment}`).join('\n');
          directiveBlocks.push(`<rag_memories>\n相关记忆（角色们可能记得的事）：\n${lines}\n</rag_memories>`);
        }
      }
    } catch (err) {
      console.error('[group] RAG failed:', err.message);
    }
  }

  // ── 每轮消息上限：按群人数与话题动态设定；上限只是最多条数，不是必须凑满 ──
  const inGame = (trigger === 'user' && GAME_ROUND_REQUEST.test(userMessage)) || GAME_ROUND_TOPIC.test((group.topic || '').trim());
  if (inGame) directiveBlocks.push('本轮标记：游戏轮次。');
  const roundMessageLimit = computeRoundMessageLimit(group, {
    hasTopicSeed: !!dyn || !!directive,
    minMessages: mentionAll || inGame ? group.members.length : directive ? 1 : 0,
  });
  directiveBlocks.push(`<round_message_limit>本轮消息上限 ${roundMessageLimit} 条。</round_message_limit>`);

  // 自动续聊的话题方向和发图要求放在本轮指令中，沿用 low 思考强度，适合日常接话。
  if (trigger === 'idle' || trigger === 'lull') {
    directiveBlocks.push(
      '本轮由角色们彼此聊天。优先接着群友正在聊的话题往下说，避免重复。话题聊完了，可以由一位角色聊聊自己的近况，也可以围绕某个人的朋友圈或一件具体的事开个新话头，其他人自然接话。' +
      '只有当前话题本身与真实用户直接相关时，才自然提到对方。避免因对方沉默而点名或催促发言。' +
      '安排至少一个合适的角色发一张图（配合话题的照片/自拍/表情包/截图）。'
    );
  } else if (Math.random() < IMAGE_NUDGE_PROBABILITY) {
    directiveBlocks.push(`本轮安排至少一个合适的角色发一张图（配合话题的照片/自拍/表情包）。`);
  }

  const history = db.prepare('SELECT id,role,content FROM (SELECT id,role,content FROM raw_messages WHERE conversation_id=? ORDER BY id DESC LIMIT 1000) ORDER BY id').all(conversationId);
  const latest = history.at(-1);
  const mask = historyMask({ channel: 'group', conversationId, groupId: Number(groupId),
    memberIds: group.members.map(m => Number(m.id)) }, trigger === 'user' && latest?.role === 'user' ? latest.id : undefined);
  const groupTranscript = buildTranscript(db, conversationId, mask);
  const modTurnId = randomUUID();
  let modBlock = '';
  if (trigger === 'user') {
    modBlock = chatModBlock({ channel: 'group', text: userMessage, hour: sceneTime().getHours(), turnId: modTurnId,
      groupId: Number(groupId), conversationId, memberIds: group.members.map(m => Number(m.id)) });
    if (modBlock) directiveBlocks.push(modBlock);
  }
  const originalMsgs = buildGroupContext(group, directiveBlocks, groupTranscript);
  const loreHistory = mask ? history.filter(mask.keep) : history;
  const groupPersonaIndex = originalMsgs.findIndex(m=>m.role==='system' && m.content.startsWith('<group_info>'));
  const groupPersona = originalMsgs[groupPersonaIndex]?.content || '';
  // 群名片含生效服装，稳定世界书最迟放在群名片之前。思考强度 low，保持自然接话节奏。
  const staticTexts = originalMsgs.slice(0, groupPersonaIndex).map(m => m.content);
  const groupCacheBoundary = { index: groupPersonaIndex - 1, offset: staticTexts.at(-1).length };
  const lorebookTurn = await prepareNarrativePrompt(originalMsgs, { scope:conversationId, turnKey:`${trigger}:${loreHistory.at(-1)?.id || 0}`, step:db.prepare('SELECT COUNT(*) AS n FROM raw_messages WHERE conversation_id=?').get(conversationId).n, history:loreHistory, transcriptSegments:groupTranscript.segments, characterNames:group.members.flatMap(m=>[m.name,m.display_name]).filter(Boolean), characterDescription:groupPersona, personaTexts:[groupPersona], staticTexts, cacheBoundary:groupCacheBoundary, trigger:trigger==='lull' ? 'continue' : 'normal', protectedPrefix:groupPersonaIndex + 1 }, { presetPlacement: 'cache' });
  const msgs = lorebookTurn.messages;

  // ── 先插 raw 占位（messages.raw_id FK 需要），流结束后回填完整剧本 ──
  const existingGodRaw = godDeliveryKey ? db.prepare('SELECT id FROM raw_messages WHERE god_delivery_key=?').get(godDeliveryKey) : null;
  const rawResult = existingGodRaw ? { lastInsertRowid: existingGodRaw.id } : db.prepare(
    `INSERT INTO raw_messages (conversation_id, role, content, god_delivery_key) VALUES (?, 'assistant', '', ?)`
  ).run(conversationId, godDeliveryKey);
  const rawId = rawResult.lastInsertRowid;

  const written = [];       // 已写入的 messages 行（含 speaker；分句后每段一条）
  let partial = false;
  const rawLines = [];      // 回填 raw 用（每个剧本行一条，图片行已补齐角色前缀）
  const speakerLines = [];  // 扩展按角色 ID 关联发言，避免用重名昵称反查。
  const splitPolicy = chatSplitPolicy('group');
  const imagePromises = [];
  let buffer = '';
  let pendingBraceLine = '';
  let ended = false;
  let seq = 0;
  let lineCount = 0;        // 剧本行计数（MAX_ROUND_MESSAGES 按行限制，不受分句膨胀影响）

  const insertMsg = db.prepare(
    `INSERT INTO messages (conversation_id, raw_id, role, content, images, seq, speaker_character_id) VALUES (?, ?, 'assistant', ?, ?, ?, ?)`
  );

  const handleParsed = (parsed) => {
    if (!parsed || ended) return;
    if (parsed.end) { ended = true; return; }

    // 模型偶尔把台词和 {...} 粘在同一行：台词照常落库，花括号内容单独生图。
    if (parsed.imagePrompt && parsed.text) {
      handleParsed({ speaker: parsed.speaker, text: parsed.text });
      handleParsed({ speaker: parsed.speaker, imagePrompt: parsed.imagePrompt });
      return;
    }

    if (parsed.continuation) {
      // 无法识别说话人的行：拼到上一条消息（模型换行续写）
      const last = written[written.length - 1];
      if (last && !last.hasImage) {
        const merged = mergeGroupContinuationEmoji(
          last,
          parsed.continuation,
          memberEmojiMaps.get(last.speaker_character_id),
          emojiCategories,
        );
        if (merged) {
          last.content = merged.content;
          last.images = merged.images;
          last.hasImage = merged.hasImage;
          db.prepare(`UPDATE messages SET content = ?, images = ? WHERE id = ?`)
            .run(last.content, last.images.length > 0 ? JSON.stringify(last.images) : null, last.id);
          rawLines[last.rawLineIdx] += ' ' + parsed.continuation.replace(/\n/g, ' ');
          emit('group_msg_update', serializeMsg(last, groupId));
        }
      }
      if (!parsed.imagePrompt) return;
    }
    if (lineCount >= roundMessageLimit && parsed.text) return;

    if (parsed.imagePrompt) {
      // 独立的 {...} 行继承最近发言角色；若它出现在本轮开头，则归到首位群成员。
      const recent = written[written.length - 1];
      const speaker = parsed.speaker
        || group.members.find(member => member.id === recent?.speaker_character_id)
        || group.members[0];
      if (!speaker) return;

      // 图片行：优先挂到该角色本轮最后一条消息；没有则新建空文本气泡承载图片
      let target = [...written].reverse().find(w => w.speaker_character_id === speaker.id && !w.hasImage);
      if (!target) {
        const r = insertMsg.run(conversationId, rawId, '', null, seq, speaker.id);
        target = {
          id: r.lastInsertRowid, raw_id: rawId, content: '', seq, rawLineIdx: rawLines.length,
          speaker_character_id: speaker.id, speaker_name: speaker.display_name,
        };
        rawLines.push('');
        written.push(target);
        seq++;
        emit('group_msg', serializeMsg(target, groupId));
      }
      target.hasImage = true;
      rawLines.push(formatGroupImageLine(speaker.display_name, parsed.imagePrompt));
      imagePromises.push(generateGroupImage(
        group,
        speaker,
        parsed.imagePrompt,
        target.id,
        emit,
        {
          ragTimeoutMs: (trigger === 'user' || trigger === 'lull') ? RAG_TIMEOUT_FAST_MS : undefined,
          priority: (trigger === 'idle' || trigger === 'opening') ? 'low' : undefined,
          ragQuery: parsed.text || [...written].reverse().find(w => w.speaker_character_id === speaker.id && w.content)?.content || '',
          useMomentsResolution: trigger === 'idle' || trigger === 'opening',
        },
      ));
      return;
    }

    // 文本行：与私聊同款分句，每段一个气泡；raw 保留完整原行（LLM 视角不变）
    const rawLineIdx = rawLines.length;
    const speakerEmojiMap = memberEmojiMaps.get(parsed.speaker.id);
    // 表情包异常检测：说话人调用了自己没有的表情 → 视为异常，跳过这条消息推送（raw 也不写，保持 LLM 视角与展示一致）
    const lineEmoji = parseGroupEmojiText(parsed.text, speakerEmojiMap, emojiCategories);
    if (lineEmoji.invalidEmoji) {
      console.log(`[group] skip message: ${parsed.speaker.display_name} called an unowned emoji in group ${groupId}: ${parsed.text.slice(0, 40)}`);
      return;
    }
    lineCount++;
    rawLines.push(`[${parsed.speaker.display_name}]: ${parsed.text}`);
    speakerLines.push({ characterId: Number(parsed.speaker.id), text: parsed.text });
    const segments = splitText(parsed.text, splitPolicy);
    const segs = segments.length > 0 ? segments : [parsed.text];
    for (const seg of segs) {
      // 与私聊一致：句中/句首 [表情] 标记删除，命中说话人表情包的 URL 挂到本条气泡
      const parsedSeg = parseEmojiText(seg, speakerEmojiMap);
      if (!parsedSeg.content && parsedSeg.images.length === 0) continue;
      const r = insertMsg.run(conversationId, rawId, parsedSeg.content, parsedSeg.images.length > 0 ? JSON.stringify(parsedSeg.images) : null, seq, parsed.speaker.id);
      const rec = {
        id: r.lastInsertRowid, raw_id: rawId, content: parsedSeg.content, seq, rawLineIdx,
        images: parsedSeg.images,
        speaker_character_id: parsed.speaker.id, speaker_name: parsed.speaker.display_name,
      };
      // 气泡已带表情包图：标记 hasImage，防止后续 {...} 生图行覆写同一气泡的 images
      if (parsedSeg.images.length > 0) rec.hasImage = true;
      written.push(rec);
      seq++;
      emit('group_msg', serializeMsg(rec, groupId));
    }
  };

  const featureId = { user: 'group.reply', lull: 'group.lull', opening: 'group.opening' }[trigger] || 'group.idle';
  const modTurn = { featureId, channel: 'group', conversationId, groupId: Number(groupId),
    turnId: modTurnId, memberIds: group.members.map(m => Number(m.id)) };
  let draft = hasListener('chat.draft') ? '' : null;
  try {
    for await (const chunk of chatStream(msgs, { featureId, modContext: modTurn, temperature: Math.max(0.5, Math.min(1.2, config.groupChat?.temperature ?? 0.7)), label: `群聊#${groupId}` })) {
      if (draft !== null) draft += chunk;
      buffer += chunk;
      let nl;
      while ((nl = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, nl);
        buffer = buffer.slice(nl + 1);
        const candidate = pendingBraceLine ? `${pendingBraceLine}\n${line}` : line;
        const openCount = (candidate.match(/\{/g) || []).length;
        const closeCount = (candidate.match(/\}/g) || []).length;
        if (openCount > closeCount) {
          // 不完整的多行图片提示词先缓存，绝不能把半截 prompt 写进聊天气泡。
          pendingBraceLine = candidate;
          continue;
        }
        pendingBraceLine = '';
        handleParsed(parseScriptLine(candidate, membersByName));
        if (ended) break;
      }
      if (ended) break;
    }
    if (!ended) {
      const tail = pendingBraceLine
        ? `${pendingBraceLine}${buffer ? `\n${buffer}` : ''}`
        : buffer;
      const openCount = (tail.match(/\{/g) || []).length;
      const closeCount = (tail.match(/\}/g) || []).length;
      // 流结束仍未闭合的 {prompt 直接丢弃，优先避免提示词泄漏到聊天区。
      if (tail.trim() && openCount <= closeCount) {
        handleParsed(parseScriptLine(tail, membersByName));
      }
    }
  } catch (err) {
    // 流中断：已写入的消息保留，回填已有内容
    console.error(`[group] stream error for group ${groupId}:`, err.message);
    partial = true;
    if (written.length === 0) {
      db.prepare(`DELETE FROM raw_messages WHERE id = ?`).run(rawId);
      throw err;
    }
  }

  // ── 回填 raw 完整剧本 ──
  const rawContent = rawLines.filter(Boolean).join('\n');
  if (rawContent) {
    if (draft !== null) notifyCode('chat.draft', { ...modTurn, text: draft, partial });
    db.prepare(`UPDATE raw_messages SET content = ? WHERE id = ?`).run(rawContent, rawId);
    notifyCode('chat.final', { ...modTurn, rawId, text: rawContent, partial, speakerLines });
    lorebookTurn.commit();
    notifyCode('chat.saved', { channel: 'group', conversationId, groupId: Number(groupId),
      rawId, text: rawContent, partial, trigger, speakerLines, userMessage,
      turnId: modTurnId, modBlock: retainedModBlock(msgs, modBlock),
      memberIds: group.members.map(m => Number(m.id)) });
  } else {
    db.prepare(`DELETE FROM raw_messages WHERE id = ?`).run(rawId);
  }
  if (written.length > 0) {
    db.prepare(`UPDATE group_chats SET last_message_at = datetime('now') WHERE id = ?`).run(groupId);
  }

  // 等待本轮生图收尾（emit 在 SSE 关闭前送达）
  if (imagePromises.length > 0) {
    await Promise.allSettled(imagePromises);
  }

  // ── 后处理：每轮群聊按配置轮次整理 v2 记忆，同时推进群聊摘要 ──
  // 摘要窗口与整理互相独立（摘要读自己的 checkpoint，按最后 interval 条触发消息截断），
  // 先后顺序不再影响缓存命中，此处保持摘要在前。
  markGroupPostProcessing(group.id, 1);
  setImmediate(async () => {
    // 约定检测：用户 @/提到的角色，用本轮对话判断是否要改其今日日程（fire-and-forget）
    if (trigger === 'user' && userMessage && config.features.schedule !== false) {
      for (const member of detectMentions(userMessage, group.members)) {
        const memberReply = written
          .filter(w => w.speaker_character_id === member.id && w.content)
          .map(w => w.content)
          .join('\n');
        if (!memberReply) continue;
        detectAndApplyAppointment({
          character: member,
          userText: userMessage,
          replyText: memberReply,
        });
      }
    }
    try {
      try {
        await maybeSummarize(conversationId, {
          characterName: GROUP_LOG_LABEL,
          userName: chatUserName,
          triggerRole: 'assistant',
          interval: getGroupSummaryInterval(),
        });
      } catch (err) {
        console.error('[group] summarization error:', err.message);
      }
      try {
        await maybeExtractGroupMemory(group, { incrementRound: true });
      } catch (err) {
        console.error('[group] memory post-processing error:', err.message);
      }
    } finally {
      markGroupPostProcessing(group.id, -1);
    }
  });

  return { messages: written, rawId: rawContent ? rawId : null, ...(godDeliveryKey ? { partial } : {}) };
}

function serializeMsg(rec, groupId) {
  return {
    id: rec.id,
    raw_id: rec.raw_id,
    group_id: groupId,
    role: 'assistant',
    content: rec.content,
    ...(rec.images && rec.images.length > 0 ? { images: rec.images } : {}),
    seq: rec.seq,
    speaker_character_id: rec.speaker_character_id,
    speaker_name: rec.speaker_name,
    created_at: new Date().toISOString(),
  };
}

const groupMemoryExtractionRunning = new Set();
const groupPostProcessingCounts = new Map();

function markGroupPostProcessing(groupId, delta) {
  const id = Number(groupId);
  const next = Math.max(0, (groupPostProcessingCounts.get(id) || 0) + delta);
  if (next === 0) groupPostProcessingCounts.delete(id);
  else groupPostProcessingCounts.set(id, next);
}

export function isGroupPostProcessing(groupId) {
  return (groupPostProcessingCounts.get(Number(groupId)) || 0) > 0;
}

/** 每累计配置轮次群聊轮，使用 v2 checkpoint 增量整理群聊 raw。 */
async function maybeExtractGroupMemory(group, { incrementRound = false } = {}) {
  if (!config.features.memory) return;
  const db = getDb();
  const conversationId = groupConvId(group.id);
  const summaryInterval = getGroupSummaryInterval();

  if (incrementRound) {
    // 该字段沿用旧名 rag_user_rounds_pending，现在按群聊总轮数计（用户/主动/冷场都算一轮）。
    db.prepare(`
      UPDATE group_chats
      SET rag_user_rounds_pending = COALESCE(rag_user_rounds_pending, 0) + 1
      WHERE id = ?
    `).run(group.id);
  }

  if (groupMemoryExtractionRunning.has(group.id)) return;
  const initialState = db.prepare(`
    SELECT COALESCE(rag_user_rounds_pending, 0) AS pendingRounds
    FROM group_chats WHERE id = ?
  `).get(group.id);
  if (!initialState || initialState.pendingRounds < summaryInterval) return;

  groupMemoryExtractionRunning.add(group.id);
  try {
    while (true) {
      const groupState = db.prepare(`
        SELECT COALESCE(rag_user_rounds_pending, 0) AS pendingRounds
        FROM group_chats WHERE id = ?
      `).get(group.id);
      if (!groupState || groupState.pendingRounds < summaryInterval) break;

      const checkpoint = getCheckpoint(conversationId);
      const endRow = db.prepare(`
        SELECT MAX(id) AS id FROM raw_messages
        WHERE conversation_id = ? AND role = 'assistant' AND content != '' AND id > ?
      `).get(conversationId, checkpoint.last_raw_msg_id);
      const throughRawId = endRow?.id || 0;
      if (throughRawId <= checkpoint.last_raw_msg_id) break;

      const roundsBeingProcessed = groupState.pendingRounds;
      const chatUserName = config.user.nickname || '用户';
      console.log(`[group] curate v2 memory for group ${group.id}: raw (${checkpoint.last_raw_msg_id}, ${throughRawId}], rounds=${roundsBeingProcessed}`);

      await curateChatMemories({
        conversationId,
        throughRawMsgId: throughRawId,
        characterName: GROUP_LOG_LABEL,
        userName: chatUserName,
      });

      const completedCheckpoint = getCheckpoint(conversationId);
      if (completedCheckpoint.last_raw_msg_id < throughRawId || completedCheckpoint.status !== 'idle') {
        console.error(`[group] memory checkpoint did not advance for group ${group.id}: status=${completedCheckpoint.status}, raw=${completedCheckpoint.last_raw_msg_id}`);
        break;
      }

      // 只扣除本批开始时已计入的轮数；整理期间新增的群聊轮次继续保留。
      db.prepare(`
        UPDATE group_chats
        SET rag_user_rounds_pending = MAX(0, COALESCE(rag_user_rounds_pending, 0) - ?)
        WHERE id = ?
      `).run(roundsBeingProcessed, group.id);
    }
  } catch (err) {
    // checkpoint 失败时不推进，pending 也不扣减；后续群聊轮次会重试同一批。
    console.error(`[group] memory curation failed for group ${group.id}:`, err.message);
  } finally {
    groupMemoryExtractionRunning.delete(group.id);
  }
}
