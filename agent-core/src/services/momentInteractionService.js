import { appendWorldLanguageStyle } from './worldLanguageStyle.js';
/**
 * 朋友圈关系网互动服务
 *
 * 帖子发布后，关系网中的角色有概率来评论区互动：
 *   1. Sigmoid 概率判断 → 层叠选朋友（第1个必选，之后每个 50%）
 *   2. 朋友首轮评论（含双方人格 + <world_setting> + 帖子原文）
 *   3. 发帖人必定回复
 *   4. 30% 连锁继续，最多 2 轮（全帖累计）
 *
 * 与用户操作完全解耦——用户评论走 moments.js 原有逻辑。
 */

import { getDb, getSystemRules, getSystemRulesWithWorld, getWorldSetting } from '../db/index.js';
import { recallMomentMemories, formatMomentMemories } from './momentMemoryRecall.js';
import { stripMomentImageRequest } from './momentImageRequest.js';
import { chatWithPreset } from './presets/narrative.js';
import { config } from '../config.js';
import { broadcast as broadcastToUnified } from './unifiedStreamBus.js';
import { cropPersonalityForEmotion } from './emotionEngine.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { MOMENT_COMMENT_RULES, buildMomentImagePromptNote, firstMomentImagePrompt, normalizeGeneratedMomentComment } from './momentForms.js';

// Sigmoid 参数（与 moments.js 多人模式一致）
const MULTI_P_MIN = 0.30;
const MULTI_P_MAX = 0.80;
const MULTI_K = 1.0;
const MULTI_R_MID = 5;
const MAX_INTERACTION_ROUNDS = 2;

// ──────────────── 工具函数 ────────────────

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 统计帖子当前已用的互动轮数（朋友评论次数 = 朋友发了多少条）
 */
function countUsedRounds(db, postId, posterId) {
  const row = db.prepare(`
    SELECT COUNT(*) AS cnt FROM moment_comments
    WHERE post_id = ? AND auto_trigger = 1 AND author_id != ?
  `).get(postId, posterId);
  return row?.cnt || 0;
}

// ──────────────── SSE 广播 ────────────────

/**
 * 广播新评论到统一 SSE 流，前端实时接收
 */
function broadcastNewComment(commentData) {
  broadcastToUnified('new_comment', commentData);
}

// ──────────────── LLM 生成函数 ────────────────

/**
 * 获取角色的 short_prompt（第三人称摘要），优先用 DB 预计算值，缺失时动态生成
 */
function getShortPrompt(char, name) {
  if (char.short_prompt || char.other_short_prompt) return char.short_prompt || char.other_short_prompt;
  const bp = char.base_prompt || char.other_prompt;
  if (bp) return cropPersonalityForEmotion(bp, name);
  return '';
}

/**
 * 将评论线程上下文格式化为文本
 */
function formatThreadContext(threadComments, friendName, posterName, userName) {
  return threadComments.map(c => {
    const name = c.author_type === 'character'
      ? (c.author_id === c._posterId ? posterName : friendName)
      : userName;
    return `${name}：${c.content}`;
  }).join('\n');
}

/**
 * 朋友首轮评论（看到帖子后的第一反应）
 */
export async function generateFriendInitialComment(friend, posterChar, post, relDesc, deps = {}) {
  const worldSetting = getWorldSetting();
  const permissionPrompt = worldSetting
    ? getSystemRulesWithWorld()
    : getSystemRules();
  const worldIntegrationNote = worldSetting
    ? getWorldIntegrationRule('interaction')
    : null;

  // 关系描述转自然语言（发帖人视角 → 朋友视角）
  // relDesc 格式: "{friendName}是你的{relationship}"（从发帖人视角）
  // 需要反转: "你（朋友）是{posterName}的{relationship}"
  const posterName = posterChar.display_name || posterChar.name;
  const friendName = friend.other_name;

  // 其他人（发帖人）的人设 + 关系 → 单独 system，用 short_prompt（第三人称）避免人称混淆
  const posterShortPrompt = getShortPrompt(posterChar, posterName);
  const otherContext = posterShortPrompt
    ? `关于${posterName}：\n${posterShortPrompt}\n\n你和${posterName}的关系是：${relDesc.replace(friendName + '是你的', `你是${posterName}的`)}`
    : null;

  const contextTask = `${posterName}刚刚在朋友圈发了一条动态：
---
${post.content}
---${buildMomentImagePromptNote(post.prompt)}

请以你的身份（${friendName}），在${posterName}的朋友圈评论区留一条自然的评论。

- 看你的性格和你们的关系，决定是调侃、关心、吐槽，还是只起个哄`;

  const msgs = [{ role: 'system', content: permissionPrompt }];
  if (worldIntegrationNote) msgs.push({ role: 'system', content: worldIntegrationNote });
  // 思考强度 low（默认）。同一套短评规则先于帖子、人物关系与评论历史。
  const commentRules = appendWorldLanguageStyle(MOMENT_COMMENT_RULES);
  const cacheBoundary = { index: msgs.length, offset: commentRules.length };
  msgs.push({ role: 'system', content: commentRules });
  msgs.push({ role: 'system', content: friend.other_prompt });
  if (otherContext) msgs.push({ role: 'system', content: otherContext });
  msgs.push({ role: 'system', content: contextTask });

  const memories = await recallMomentMemories([`char-${friend.other_id}`], {
    postText: stripMomentImageRequest(post.content), imageText: firstMomentImagePrompt(post.prompt),
  }, deps);
  if (memories.length) msgs.push({ role: 'system', content: formatMomentMemories(memories, friendName) });

  const worldRulePrefix = worldSetting
    ? '请遵循 <world_setting> 中的世界观设定。\n\n'
    : '';
  msgs.push({ role: 'user', content: worldRulePrefix + '去评论区留个言吧：' });

  const result = await (deps.chatSync || chatWithPreset)(msgs, { presetPlacement: 'cache', temperature: 0.7, featureId: 'moments.friendFirst', modContext: { characterId: friend.other_id }, label: '朋友首评', lorebook:{staticTexts:[commentRules],cacheBoundary,personaTexts:[friend.other_prompt],characterName:friendName,history:[{role:'user',content:post.content}],scenario:post.content} });
  return normalizeGeneratedMomentComment(result);
}

/**
 * 发帖人回复朋友的评论
 */
export async function generatePosterReplyToFriend(posterChar, friend, post, friendComment, threadContext, deps = {}) {
  const worldSetting = getWorldSetting();
  const permissionPrompt = worldSetting
    ? getSystemRulesWithWorld()
    : getSystemRules();
  const worldIntegrationNote = worldSetting
    ? getWorldIntegrationRule('interaction')
    : null;

  const posterName = posterChar.display_name || posterChar.name;
  const friendName = friend.other_name;

  let threadSection = '';
  if (threadContext && threadContext.length > 0) {
    const userName = config.user.nickname || '用户';
    threadSection = `\n评论区你们之前的对话（供上下文参考，避免重复）：\n---\n${formatThreadContext(threadContext, friendName, posterName, userName)}\n---\n`;
  }

  // 其他人（朋友）的人设 + 关系 → 单独 system，用 short_prompt（第三人称）避免人称混淆
  const friendShortPrompt = getShortPrompt(friend, friendName);
  const otherContext = friendShortPrompt
    ? `${friendName}是你${friend.relationship_text}，她的人设是：\n${friendShortPrompt}`
    : null;

  const contextTask = `你的朋友圈帖子：
---
${post.content}
---${buildMomentImagePromptNote(post.prompt)}

${friendName}在你的朋友圈评论了：${friendComment}${threadSection}
请以你的身份自然回复${friendName}的评论。`;

  const msgs = [{ role: 'system', content: permissionPrompt }];
  if (worldIntegrationNote) msgs.push({ role: 'system', content: worldIntegrationNote });
  // 思考强度 low（默认）。同一套短评规则先于帖子、人物关系与评论历史。
  const commentRules = appendWorldLanguageStyle(MOMENT_COMMENT_RULES);
  const cacheBoundary = { index: msgs.length, offset: commentRules.length };
  msgs.push({ role: 'system', content: commentRules });
  msgs.push({ role: 'system', content: posterChar.base_prompt });
  if (otherContext) msgs.push({ role: 'system', content: otherContext });
  msgs.push({ role: 'system', content: contextTask });

  const memories = await recallMomentMemories([`char-${posterChar.id}`], {
    postText: stripMomentImageRequest(post.content), commentText: friendComment,
    threadText: (threadContext || []).slice(-6).map(c => c.content),
    imageText: firstMomentImagePrompt(post.prompt),
  }, deps);
  if (memories.length) msgs.push({ role: 'system', content: formatMomentMemories(memories, posterName) });

  const worldRulePrefix = worldSetting
    ? '请遵循 <world_setting> 中的世界观设定。\n\n'
    : '';
  msgs.push({ role: 'user', content: worldRulePrefix + `回复${friendName}的最后一条评论：` });

  const result = await (deps.chatSync || chatWithPreset)(msgs, { presetPlacement: 'cache', temperature: 0.7, featureId: 'moments.authorReply', modContext: { characterId: posterChar.id }, label: '发帖人回朋友', lorebook:{staticTexts:[commentRules],cacheBoundary,personaTexts:[posterChar.base_prompt],characterName:posterName,history:[{role:'user',content:post.content},...(threadContext || []).map(c=>({role:'assistant',content:c.content})),{role:'user',content:friendComment}],scenario:post.content} });
  return normalizeGeneratedMomentComment(result);
}

/**
 * 朋友续评（30% 连锁触发后的再次回复）
 */
export async function generateFriendContinuation(friend, posterChar, post, threadContext, deps = {}) {
  const worldSetting = getWorldSetting();
  const permissionPrompt = worldSetting
    ? getSystemRulesWithWorld()
    : getSystemRules();
  const worldIntegrationNote = worldSetting
    ? getWorldIntegrationRule('interaction')
    : null;

  const posterName = posterChar.display_name || posterChar.name;
  const friendName = friend.other_name;
  const userName = config.user.nickname || '用户';

  const threadText = formatThreadContext(threadContext, friendName, posterName, userName);

  // 其他人（发帖人）的人设 + 关系 → 单独 system，用 short_prompt（第三人称）避免人称混淆
  const posterShortPrompt = getShortPrompt(posterChar, posterName);
  const otherContext = posterShortPrompt
    ? `关于${posterName}：\n${posterShortPrompt}\n\n你和${posterName}的关系是：你是${posterName}的${friend.relationship_text}`
    : null;

  const contextTask = `${posterName}的朋友圈帖子：
---
${post.content}
---${buildMomentImagePromptNote(post.prompt)}

评论区你们的对话（从上到下）：
---
${threadText}
---

现在轮到你回复了。请以你的身份（${friendName}）继续这段对话。

- 可以顺着话题聊下去，也可以自然转移`;

  const msgs = [{ role: 'system', content: permissionPrompt }];
  if (worldIntegrationNote) msgs.push({ role: 'system', content: worldIntegrationNote });
  // 思考强度 low（默认）。同一套短评规则先于帖子、人物关系与评论历史。
  const commentRules = appendWorldLanguageStyle(MOMENT_COMMENT_RULES);
  const cacheBoundary = { index: msgs.length, offset: commentRules.length };
  msgs.push({ role: 'system', content: commentRules });
  msgs.push({ role: 'system', content: friend.other_prompt });
  if (otherContext) msgs.push({ role: 'system', content: otherContext });
  msgs.push({ role: 'system', content: contextTask });

  const memories = await recallMomentMemories([`char-${friend.other_id}`], {
    postText: stripMomentImageRequest(post.content), commentText: threadContext.at(-1)?.content,
    threadText: threadContext.slice(-6, -1).map(c => c.content),
    imageText: firstMomentImagePrompt(post.prompt),
  }, deps);
  if (memories.length) msgs.push({ role: 'system', content: formatMomentMemories(memories, friendName) });

  const worldRulePrefix = worldSetting
    ? '请遵循 <world_setting> 中的世界观设定。\n\n'
    : '';
  msgs.push({ role: 'user', content: worldRulePrefix + '继续聊天：' });

  const result = await (deps.chatSync || chatWithPreset)(msgs, { presetPlacement: 'cache', temperature: 0.7, featureId: 'moments.friendContinue', modContext: { characterId: friend.other_id }, label: '朋友续评', lorebook:{staticTexts:[commentRules],cacheBoundary,personaTexts:[friend.other_prompt],characterName:friendName,history:[{role:'user',content:post.content},...threadContext.map(c=>({role:c.author_type==='character'?'assistant':'user',content:c.content}))],scenario:post.content} });
  return normalizeGeneratedMomentComment(result);
}

// ──────────────── 主逻辑 ────────────────

/**
 * 异步触发关系网朋友互动（主入口）
 * 在帖子发布完成后调用，不阻塞主流程
 */
export async function triggerFriendComments(post, character) {
  const db = getDb();

  // 1. 查关系网
  const relationships = db.prepare(`
    SELECT cr.relationship_text,
           c.id AS other_id, c.display_name AS other_name, c.base_prompt AS other_prompt,
           c.short_prompt AS other_short_prompt
    FROM character_relationships cr
    JOIN characters c ON c.id = cr.to_character_id
    WHERE cr.from_character_id = ? AND cr.relationship_text != ''
  `).all(character.id);

  const relCount = relationships.length;
  if (relCount === 0) {
    console.log(`[momentInteraction] ${character.display_name} 无关系网，跳过`);
    return;
  }

  // 2. Sigmoid 概率判断
  const prob = MULTI_P_MIN + (MULTI_P_MAX - MULTI_P_MIN) / (1 + Math.exp(-MULTI_K * (relCount - MULTI_R_MID)));
  console.log(`[momentInteraction] ${character.display_name} relCount=${relCount}, prob=${(prob * 100).toFixed(0)}%`);
  if (Math.random() >= prob) {
    console.log(`[momentInteraction] 概率未命中，post ${post.id} 不触发互动`);
    return;
  }

  // 3. 层叠选人：shuffle → 第1个必选 → 之后每个 50%，首次未命中即终止
  shuffle(relationships);
  const selected = [relationships[0]];
  for (let i = 1; i < relationships.length; i++) {
    if (Math.random() < 0.5) {
      selected.push(relationships[i]);
    } else {
      break;
    }
  }

  console.log(`[momentInteraction] post ${post.id} 选中 ${selected.length} 个朋友: ${selected.map(r => r.other_name).join(', ')}`);

  // 4. 串行执行线程（线程间 30~90s 随机延迟，模拟自然节奏）
  for (let i = 0; i < selected.length; i++) {
    if (i > 0) {
      const stagger = 30_000 + Math.random() * 60_000;
      console.log(`[momentInteraction] 等待 ${(stagger / 1000).toFixed(0)}s 后启动下个线程...`);
      await delay(stagger);
    }

    try {
      await runInteractionThread(post, character, selected[i]);
    } catch (err) {
      console.error(`[momentInteraction] 线程失败 (${selected[i].other_name}):`, err.message);
    }
  }

  console.log(`[momentInteraction] post ${post.id} 全部互动线程结束`);
}

/**
 * 执行单条互动线程：
 *   friend 评论 → poster 回复 → 30% 概率续评，达到全帖轮数上限即停
 */
async function runInteractionThread(post, posterChar, friend) {
  const db = getDb();
  const posterId = posterChar.id;
  const posterName = posterChar.display_name || posterChar.name;
  const friendName = friend.other_name;

  // 检查帖子是否还存在
  if (!db.prepare('SELECT id FROM moment_posts WHERE id = ?').get(post.id)) {
    console.log(`[momentInteraction] post ${post.id} 已删除，放弃线程`);
    return;
  }

  // 检查睡眠（朋友角色不回复）
  try {
    if (config.features.schedule !== false) {
      const { isSleeping } = await import('./scheduleManager.js');
      if (isSleeping(friend.other_id)?.sleeping) {
        console.log(`[momentInteraction] ${friendName} 在睡觉，跳过`);
        return;
      }
    }
  } catch { /* schedule not available */ }

  // 检查已用轮数
  if (countUsedRounds(db, post.id, posterId) >= MAX_INTERACTION_ROUNDS) {
    console.log(`[momentInteraction] post ${post.id} 已满 ${MAX_INTERACTION_ROUNDS} 轮，跳过`);
    return;
  }

  const relDesc = `${friendName}是你的${friend.relationship_text}`;

  // ── Step 1: 朋友首轮评论 ──
  console.log(`[momentInteraction] ${friendName} → 首轮评论 post ${post.id}`);
  const friendComment = await generateFriendInitialComment(friend, posterChar, post, relDesc);

  const ins1 = db.prepare(`
    INSERT INTO moment_comments (post_id, author_type, author_id, content, auto_trigger, thread_root_id)
    VALUES (?, 'character', ?, ?, 1, NULL)
  `).run(post.id, friend.other_id, friendComment);
  const threadRootId = ins1.lastInsertRowid;
  db.prepare('UPDATE moment_comments SET thread_root_id = ? WHERE id = ?').run(threadRootId, threadRootId);

  // 获取头像路径用于 SSE 广播
  const friendAvatar = db.prepare('SELECT avatar_path FROM characters WHERE id = ?').get(friend.other_id)?.avatar_path;

  broadcastNewComment({
    post_id: post.id,
    comment: {
      id: threadRootId,
      post_id: post.id,
      author_type: 'character',
      author_id: friend.other_id,
      content: friendComment,
      char_display_name: friendName,
      char_avatar_path: friendAvatar,
      reply_to_name: null,  // 首轮评论，不回复任何人
      reply_to_avatar_path: null,
      reply_to_author_type: null,
      auto_trigger: 1,
      thread_root_id: threadRootId,
      created_at: new Date().toISOString(),
    },
  });

  await delay(10_000 + Math.random() * 20_000); // 10~30s

  // ── Step 2: 发帖人回复（必定） ──
  console.log(`[momentInteraction] ${posterName} → 回复 ${friendName}`);
  const posterReply = await generatePosterReplyToFriend(posterChar, friend, post, friendComment, null);

  const ins2 = db.prepare(`
    INSERT INTO moment_comments (post_id, author_type, author_id, content, auto_trigger, thread_root_id)
    VALUES (?, 'character', ?, ?, 1, ?)
  `).run(post.id, posterId, posterReply, threadRootId);

  broadcastNewComment({
    post_id: post.id,
    comment: {
      id: ins2.lastInsertRowid,
      post_id: post.id,
      author_type: 'character',
      author_id: posterId,
      content: posterReply,
      char_display_name: posterName,
      char_avatar_path: posterChar.avatar_path,
      reply_to_name: friendName,  // 发帖人回复朋友
      reply_to_avatar_path: friendAvatar,
      reply_to_author_type: 'character',
      auto_trigger: 1,
      thread_root_id: threadRootId,
      created_at: new Date().toISOString(),
    },
  });

  await delay(10_000 + Math.random() * 20_000);

  // ── Step 3: 30% 连锁继续 ──
  let round = 1;
  const userName = config.user.nickname || '用户';
  const posterAvatar = posterChar.avatar_path;

  while (round < MAX_INTERACTION_ROUNDS) {
    const usedRounds = countUsedRounds(db, post.id, posterId);
    if (usedRounds >= MAX_INTERACTION_ROUNDS) {
      console.log(`[momentInteraction] 满 ${MAX_INTERACTION_ROUNDS} 轮（已用 ${usedRounds} 轮），停止续评`);
      break;
    }

    const roll = Math.random();
    if (roll >= 0.3) {
      console.log(`[momentInteraction] 续评骰子: ${roll.toFixed(3)} >= 0.3 → 未命中，${friendName} 线程在第 ${round} 轮后停止`);
      break;
    }
    console.log(`[momentInteraction] 续评骰子: ${roll.toFixed(3)} < 0.3 → 命中！${friendName} 进入第 ${round + 1} 轮`);

    round++;

    // 加载线程上下文
    const threadComments = db.prepare(`
      SELECT mc.content, mc.author_type, mc.author_id,
             CASE WHEN mc.author_type = 'character' THEN c.display_name ELSE ? END AS display_name
      FROM moment_comments mc
      LEFT JOIN characters c ON c.id = mc.author_id
      WHERE mc.thread_root_id = ?
      ORDER BY mc.id ASC
    `).all(userName, threadRootId);

    // 标注 poster ID 以便 formatThreadContext 区分
    for (const tc of threadComments) tc._posterId = posterId;

    // 朋友续评
    console.log(`[momentInteraction] ${friendName} → 续评 round ${round}`);
    const friendCont = await generateFriendContinuation(friend, posterChar, post, threadComments);

    const insF = db.prepare(`
      INSERT INTO moment_comments (post_id, author_type, author_id, content, auto_trigger, thread_root_id)
      VALUES (?, 'character', ?, ?, 1, ?)
    `).run(post.id, friend.other_id, friendCont, threadRootId);

    broadcastNewComment({
      post_id: post.id,
      comment: {
        id: insF.lastInsertRowid,
        post_id: post.id,
        author_type: 'character',
        author_id: friend.other_id,
        content: friendCont,
        char_display_name: friendName,
        char_avatar_path: friendAvatar,
        reply_to_name: posterName,  // 朋友续评，回复发帖人
        reply_to_avatar_path: posterAvatar,
        reply_to_author_type: 'character',
        auto_trigger: 1,
        thread_root_id: threadRootId,
        created_at: new Date().toISOString(),
      },
    });

    await delay(10_000 + Math.random() * 20_000);

    // 发帖人回复
    const threadComments2 = db.prepare(`
      SELECT mc.content, mc.author_type, mc.author_id,
             CASE WHEN mc.author_type = 'character' THEN c.display_name ELSE ? END AS display_name
      FROM moment_comments mc
      LEFT JOIN characters c ON c.id = mc.author_id
      WHERE mc.thread_root_id = ?
      ORDER BY mc.id ASC
    `).all(userName, threadRootId);
    for (const tc of threadComments2) tc._posterId = posterId;

    const posterReply2 = await generatePosterReplyToFriend(posterChar, friend, post, friendCont, threadComments2);

    const insP = db.prepare(`
      INSERT INTO moment_comments (post_id, author_type, author_id, content, auto_trigger, thread_root_id)
      VALUES (?, 'character', ?, ?, 1, ?)
    `).run(post.id, posterId, posterReply2, threadRootId);

    broadcastNewComment({
      post_id: post.id,
      comment: {
        id: insP.lastInsertRowid,
        post_id: post.id,
        author_type: 'character',
        author_id: posterId,
        content: posterReply2,
        char_display_name: posterName,
        char_avatar_path: posterAvatar,
        reply_to_name: friendName,  // 发帖人回复朋友续评
        reply_to_avatar_path: friendAvatar,
        reply_to_author_type: 'character',
        auto_trigger: 1,
        thread_root_id: threadRootId,
        created_at: new Date().toISOString(),
      },
    });

    await delay(10_000 + Math.random() * 20_000);
  }

  console.log(`[momentInteraction] ${friendName} 线程结束，共 ${round} 轮`);
}
