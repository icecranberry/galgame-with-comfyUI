import { getUserImageName } from '../services/userSearch.js';
import { saveSubjects } from '../db/userParticipation.js';
import { userSubject } from '../services/userSubject.js';
import { appendWorldLanguageStyle, hasActiveWorldLanguageStyle } from '../services/worldLanguageStyle.js';
import { checkMeetupPost, finishMeetupPost, reserveMeetupPost, sharingEnabled } from '../services/meetupSharing.js';
import { scheduleHasUserCompanion, scheduleMomentCompanions } from '../services/scheduleParticipants.js';
import { Router } from 'express';
import momentExport from './momentExport.js';
import { saveBase64Image } from '../services/imagePaths.js';
import { getDb, getSystemRules, getSystemRulesWithWorld, getWorldSetting, getGlobalRule } from '../db/index.js';
import { isMomentDreamEnabled } from '../db/settings.js';
import { chatWithPreset } from '../services/presets/narrative.js';
import { config } from '../config.js';
import { getMomentDelay } from '../services/momentTiming.js';
import { generateImageRaw } from '../services/imageSkill.js';
import { applyPromptBlocks } from '../mods/codeBindings.js';
import { IMAGE_SERVICE_UNAVAILABLE, IMAGE_SERVICE_UNAVAILABLE_CODE, isImageProviderUnavailable } from '../services/imageServiceHealth.js';
import { characterLoraActor } from '../services/characterLoraPrompt.js';
import { matchCharactersInImagePrompt } from '../services/groupImageLoraMatcher.js';
import { charArtistOverrideWithFallback } from '../services/characterImageOpts.js';
import { buildCharacterPersona, ensureImagePromptIdentity } from '../services/characterPersona.js';
import { getGodWorldContext } from '../services/godSays/worldContext.js';
import { createCharacterTownLifeContext } from '../services/characterTownLifeContext.js';
import { createTownActorRegistry } from '../services/town/townActorRegistry.js';
import { recordCompletedImageTask } from '../services/imageTaskRecorder.js';
import { broadcast as broadcastToUnified } from '../services/unifiedStreamBus.js';
import { getTimeTag, getLightNoteWithWeather } from '../services/timeLight.js';
import { getCurrentActivity } from '../services/scheduleManager.js';
import { triggerFriendComments } from '../services/momentInteractionService.js';
import { publishUserMoment } from '../services/momentUserPostService.js';
import { handleUserComment } from '../services/momentCommentService.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { DEFAULT_MOMENT_IMAGE_PROMPT, parseMomentResponse, sanitizeMomentContent } from '../services/momentResponseParser.js';
import { MOMENT_FORMS, MOMENT_POST_FORMAT, weightedPick, pickMomentImageCount, MOMENT_SINGLE_FOCUS_RULE, MOMENT_TONE_RULES, MOMENT_IMAGE_RULES, buildMomentMotiveDirective, buildMomentScheduleContext, buildMomentMultiImageRule, MOMENT_RECORD_BACKDROP_RULE, pickMomentFocus, buildMomentFocusDirective } from '../services/momentForms.js';
import { MOMENT_DREAM_STYLE, MOMENT_DREAM_USER_DIRECTIVE, MOMENT_ORDINARY_TONE_RULES } from '../services/momentForms.js';

import { startMomentBackfill, stopMomentBackfill, isMomentBackfillRunning } from '../services/momentBackfill.js';

const router = Router();
router.use('/export', momentExport);
router.post('/backfill/:taskId/stop', (req, res) => {
  try {
    stopMomentBackfill(req.params.taskId);
    res.json({ stopping: true });
  } catch (err) { res.status(err.status || 500).json({ error: err.message }); }
});
router.post('/backfill', (req, res) => {
  try {
    res.json({ task_id: startMomentBackfill(generateMomentPost, {
      waitForIdle: () => Promise.allSettled([...generatingCharacters.values()]),
    }) });
  }
  catch (err) { res.status(err.status || 500).json({ error: err.message }); }
});

/**
 * 把落库的 prompt 拆回逐张提示词（多图用 `---` 分隔线拼接）
 * 空 prompt 回退默认风景提示词，保证补图总有可用提示词
 * @returns {string[]}
 */
export function splitMomentImagePrompts(prompt) {
  const prompts = String(prompt || '')
    .split(/\n?\s*---\s*\n?/)
    .map(s => s.trim())
    .filter(Boolean);
  return prompts.length > 0 ? prompts : [DEFAULT_MOMENT_IMAGE_PROMPT];
}

/**
 * 解析落库的 `WxH` 分辨率，缺失或非法时回退当前配置的出图尺寸
 * @returns {{ width: number, height: number }}
 */
export function parseMomentResolution(resolution) {
  const match = /^(\d+)x(\d+)$/.exec(String(resolution || '').trim());
  if (!match) {
    return { width: config.comfyui.momentsWidth, height: config.comfyui.momentsHeight };
  }
  return { width: parseInt(match[1], 10), height: parseInt(match[2], 10) };
}

// Helper: SQLite datetime → ISO (UTC)
function toISO(dt) {
  if (!dt) return dt;
  return dt.replace(' ', 'T') + '.000Z';
}

// Helper: ISO → SQLite comparable datetime
function toSQLite(dt) {
  if (!dt) return dt;
  return dt.replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');
}

// Helper: 获取用户昵称
function userNickname() {
  return config.user.nickname || '我';
}

// ──────────────── SSE 推送 ────────────────

const sseClients = new Set();

/** 向所有连接的 SSE 客户端广播新帖事件 */
function broadcastNewPost(postInfo) {
  const data = JSON.stringify(postInfo);
  const payload = `event: new_post\ndata: ${data}\n\n`;
  for (const client of sseClients) {
    try { client.write(payload); } catch { sseClients.delete(client); }
  }
  broadcastToUnified('new_post', postInfo);
}

/** 向所有连接的 SSE 客户端广播新评论事件（关系网互动） */
function broadcastNewComment(commentData) {
  const data = JSON.stringify(commentData);
  const payload = `event: new_comment\ndata: ${data}\n\n`;
  for (const client of sseClients) {
    try { client.write(payload); } catch { sseClients.delete(client); }
  }
  broadcastToUnified('new_comment', commentData);
}

// GET /api/moments/stream — SSE 推送端点（新帖实时通知）
router.get('/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });

  res.write('event: connected\ndata: {}\n\n');
  sseClients.add(res);

  // 心跳：每 30s 发送 keepalive，防止代理断连
  const heartbeat = setInterval(() => {
    try { res.write(':keepalive\n\n'); } catch { clearInterval(heartbeat); sseClients.delete(res); }
  }, 30000);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
  });
});

// GET /api/moments/unread-count — 获取未读计数（基于 last_moments_seen_at 时序）
router.get('/unread-count', (req, res) => {
  const db = getDb();
  const lastSeen = db.prepare(
    `SELECT setting_value FROM system_settings WHERE setting_key = 'last_moments_seen_at'`
  ).pluck().get() || '1970-01-01T00:00:00.000Z';

  // 转换为 SQLite datetime 格式（ISO → "YYYY-MM-DD HH:MM:SS"）
  const lastSeenSQLite = toSQLite(lastSeen);

  const row = db.prepare(
    `SELECT COUNT(*) AS count FROM moment_posts WHERE status = 'done' AND created_at > ?`
  ).get(lastSeenSQLite);

  res.json({ count: row ? row.count : 0 });
});

// POST /api/moments/mark-read — 更新 last_moments_seen_at（进入朋友圈页面时调用）
router.post('/mark-read', (req, res) => {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES ('last_moments_seen_at', ?, CURRENT_TIMESTAMP)`
  ).run(now);
  res.json({ ok: true, lastSeenAt: now });
});

// ──────────────── 朋友圈帖子 ────────────────

// GET /api/moments — keyset 分页返回帖子：默认最新 1000 条；?before_id=<id> 续拉比它更旧的一批
// hasMore 通过多取一条探测；列表不返回 prompt（feed 渲染用不到，重新生成配图走 POST /:id/regenerate-image 自行读库）
router.get('/', (req, res) => {
  const db = getDb();
  const nickname = userNickname();

  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 1000, 1), 1000);
  const beforeId = parseInt(req.query.before_id, 10);

  const params = [nickname];
  let where = `WHERE mp.status = 'done'`;
  if (Number.isFinite(beforeId) && beforeId > 0) {
    where += ' AND (mp.created_at, mp.id) < (SELECT created_at, id FROM moment_posts WHERE id = ?)';
    params.push(beforeId);
  }
  params.push(limit + 1);

  const rows = readFeedRows(db, params, where + ' ORDER BY mp.created_at DESC, mp.id DESC LIMIT ?');
  res.json({ posts: rows.slice(0, limit).map(feedPost), hasMore: rows.length > limit });
});

function readFeedRows(db, params, clause) {
  return db.prepare(`
    SELECT mp.*,
      COALESCE(c.display_name, n.display_name, ?) AS display_name,
      CASE WHEN mp.npc_id IS NOT NULL
        THEN (SELECT image_path FROM town_assets WHERE key = 'npc_' || mp.npc_id || '_portrait' AND status = 'ready')
        ELSE c.avatar_path END AS avatar_path,
      CASE WHEN mp.npc_id IS NOT NULL THEN 'npc'
           WHEN mp.character_id IS NOT NULL THEN 'character'
           ELSE 'user' END AS author_type,
      (SELECT COUNT(*) FROM moment_comments WHERE post_id = mp.id) AS comment_count,
      (SELECT COUNT(*) FROM moment_likes WHERE post_id = mp.id) AS like_count,
      (SELECT id FROM moment_likes WHERE post_id = mp.id) IS NOT NULL AS liked
    FROM moment_posts mp
    LEFT JOIN characters c ON c.id = mp.character_id
    LEFT JOIN town_npcs n ON n.id = mp.npc_id
    ${clause}
  `).all(...params);
}

function feedPost({ prompt, ...post }) {
  return {
    ...post,
    content: sanitizeMomentContent(post.content),
    liked: !!post.liked,
    images: JSON.parse(post.images || '[]'),
    created_at: toISO(post.created_at),
  };
}

function readComments(db, nickname, ids) {
  // 回复对象优先取显式 reply_to_comment_id（用户楼中楼 / @ 回评），
  // 关系网自动评论（无显式指向）回退到线程内前一条评论的旧口径
  return db.prepare(`
    SELECT mc.*,
      CASE WHEN mc.author_type = 'character' THEN c.display_name ELSE NULL END AS char_display_name,
      CASE WHEN mc.author_type = 'character' THEN c.avatar_path ELSE NULL END AS char_avatar_path,
      rc.id AS reply_to_character_id,
      CASE WHEN rt.id IS NOT NULL
        THEN CASE WHEN rt.author_type = 'character' THEN rc.display_name ELSE ? END
        ELSE NULL END AS reply_to_name,
      CASE WHEN rt.id IS NOT NULL AND rt.author_type = 'character'
        THEN rc.avatar_path ELSE NULL END AS reply_to_avatar_path,
      CASE WHEN rt.id IS NOT NULL
        THEN rt.author_type ELSE NULL END AS reply_to_author_type
    FROM moment_comments mc
    LEFT JOIN characters c ON c.id = mc.author_id AND mc.author_type = 'character'
    LEFT JOIN moment_comments prev ON prev.id = (
      SELECT p2.id FROM moment_comments p2
      WHERE p2.post_id = mc.post_id
        AND p2.thread_root_id = mc.thread_root_id
        AND p2.id < mc.id
      ORDER BY p2.id DESC LIMIT 1
    )
    LEFT JOIN moment_comments rt ON rt.id = COALESCE(mc.reply_to_comment_id, CASE WHEN mc.auto_trigger = 1 THEN prev.id END)
    LEFT JOIN characters rc ON rc.id = rt.author_id AND rt.author_type = 'character'
    WHERE mc.post_id IN (SELECT value FROM json_each(?))
    ORDER BY mc.id ASC
  `).all(nickname, JSON.stringify(ids)).map(c => ({ ...c, created_at: toISO(c.created_at) }));
}

// 按目录里的 id 取相邻的正文和整组评论。空评论也明确返回，卡片挂载时无需逐个查详情。
function readFeedBatch(db, ids, nickname) {
  if (!ids.length) return [];
  const rows = readFeedRows(db, [nickname, JSON.stringify(ids)],
    "WHERE mp.status = 'done' AND mp.id IN (SELECT value FROM json_each(?))");
  const posts = new Map(rows.map(row => [row.id, { ...feedPost(row), comments: [] }]));
  if (rows.some(row => row.comment_count)) {
    for (const c of readComments(db, nickname, ids)) posts.get(c.post_id)?.comments.push(c);
  }
  return ids.map(id => posts.get(id)).filter(Boolean);
}

// 本地一次返回完整的轻量目录。每行依次为 id、UTC 秒、作者键、点赞位和配图数。
// 复用发布时间 + id 的顺序，补发和同秒动态也能直接定位。日期按查看者本地时区划分。
router.get('/timeline', (req, res) => {
  const db = getDb();
  const entries = db.prepare(`
    SELECT mp.id, unixepoch(mp.created_at),
      CASE WHEN mp.npc_id IS NULL THEN mp.character_id ELSE 'npc:' || mp.npc_id END,
      ml.id IS NOT NULL,
      CASE WHEN json_valid(mp.images) THEN json_array_length(mp.images) ELSE 0 END
    FROM moment_posts mp
    LEFT JOIN moment_likes ml ON ml.post_id = mp.id
    WHERE mp.status = 'done'
    ORDER BY mp.created_at DESC, mp.id DESC
  `).raw().all();
  const latest = new Map();
  for (const [id, , author] of entries) {
    if (author != null && !latest.has(author)) latest.set(author, id);
  }
  const authors = db.prepare(`
    SELECT CASE WHEN mp.npc_id IS NULL THEN mp.character_id ELSE 'npc:' || mp.npc_id END AS author,
      COALESCE(c.display_name, n.display_name) AS display_name,
      CASE WHEN mp.npc_id IS NOT NULL
        THEN (SELECT image_path FROM town_assets WHERE key = 'npc_' || mp.npc_id || '_portrait' AND status = 'ready')
        ELSE c.avatar_path END AS avatar_path
    FROM moment_posts mp
    LEFT JOIN characters c ON c.id = mp.character_id
    LEFT JOIN town_npcs n ON n.id = mp.npc_id
    WHERE mp.id IN (SELECT value FROM json_each(?))
  `).all(JSON.stringify([...latest.values()]));
  const first = entries.slice(0, 96).map(row => row[0]);
  const byAuthor = new Map(authors.map(a => [a.author, a]));
  res.json({ entries, authors: [...latest.keys()].map(key => byAuthor.get(key)), posts: readFeedBatch(db, first, userNickname()) });
});

router.get('/batch', (req, res) => {
  const ids = String(req.query.ids || '').split(',').map(Number);
  if (ids.length > 192 || ids.some(id => !Number.isSafeInteger(id) || id <= 0)) {
    return res.status(400).json({ error: '每次需提供 1 至 192 个有效的动态 ID' });
  }
  res.json({ posts: readFeedBatch(getDb(), [...new Set(ids)], userNickname()) });
});

// GET /api/moments/:id — 单个帖子详情（含评论）
router.get('/:id', (req, res) => {
  const db = getDb();
  const nickname = userNickname();

  const post = db.prepare(`
    SELECT mp.*,
      COALESCE(c.display_name, n.display_name, ?) AS display_name,
      CASE WHEN mp.npc_id IS NOT NULL
        THEN (SELECT image_path FROM town_assets WHERE key = 'npc_' || mp.npc_id || '_portrait' AND status = 'ready')
        ELSE c.avatar_path END AS avatar_path,
      CASE WHEN mp.npc_id IS NOT NULL THEN 'npc'
           WHEN mp.character_id IS NOT NULL THEN 'character'
           ELSE 'user' END AS author_type
    FROM moment_posts mp
    LEFT JOIN characters c ON c.id = mp.character_id
    LEFT JOIN town_npcs n ON n.id = mp.npc_id
    WHERE mp.id = ?
  `).get(nickname, req.params.id);

  if (!post) return res.status(404).json({ error: 'Post not found' });

  const comments = readComments(db, nickname, [post.id]);

  const liked = !!db.prepare('SELECT id FROM moment_likes WHERE post_id = ?').get(post.id);

  res.json({
    ...post,
    content: sanitizeMomentContent(post.content),
    images: JSON.parse(post.images || '[]'),
    created_at: toISO(post.created_at),
    comments,
    liked,
  });
});

// POST /api/moments/generate — 手动触发某角色发帖
router.post('/generate', async (req, res) => {
  const { character_id, topic_id, mode, include_usage } = req.body;
  if (!character_id) return res.status(400).json({ error: 'character_id is required' });
  if (mode != null && mode !== 'dream') return res.status(400).json({ error: '发帖模式无效' });
  if (mode === 'dream' && topic_id != null) return res.status(400).json({ error: '梦境模式不能同时指定话题' });

  const db = getDb();
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(character_id);
  if (!character) return res.status(404).json({ error: 'Character not found' });

  try {
    const result = await generateMomentPost(character, {
      manual: true, withUser: typeof req.body.withUser === 'boolean' ? req.body.withUser : undefined, topicId: topic_id, mode, includeLlmUsage: include_usage === true,
    });
    res.json(result);
  } catch (err) {
    console.error('[moments] generate error:', err.message);
    if (err.message === 'ALREADY_GENERATING') {
      return res.status(409).json({ error: '该角色正在生成朋友圈中，请稍后再试' });
    }
    res.status(err.status || 500).json({ error: err.message });
  }
});

// PUT /api/moments/:id — 编辑帖子文字（原 content 直接覆盖，读取时统一走 sanitizeMomentContent）
router.put('/:id', (req, res) => {
  const { content } = req.body;
  if (typeof content !== 'string' || !content.trim()) {
    return res.status(400).json({ error: 'content is required' });
  }
  const db = getDb();
  const post = db.prepare('SELECT id FROM moment_posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  db.prepare('UPDATE moment_posts SET content = ? WHERE id = ?').run(content.trim(), req.params.id);
  res.json({ ok: true, content: content.trim() });
});

// DELETE /api/moments/:id — 删除帖子及关联的评论和点赞
router.delete('/:id', (req, res) => {
  const db = getDb();
  // 显式清理评论和点赞（兼容旧 DB 无 CASCADE）
  db.prepare('DELETE FROM moment_likes WHERE post_id = ?').run(req.params.id);
  db.prepare('DELETE FROM moment_comments WHERE post_id = ?').run(req.params.id);
  db.prepare('DELETE FROM moment_posts WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// ──────────────── 评论 ────────────────

// POST /api/moments/user-post — 用户自己发朋友圈（文字 + 可选本地图片），角色随后陆续来评论
router.post('/user-post', async (req, res) => {
  try {
    const post = await publishUserMoment(
      { content: req.body?.content, images: req.body?.images, includeUser: req.body?.includeUser === true },
      { broadcastPost: broadcastNewPost }
    );
    res.json(post);
  } catch (err) {
    const status = err.status || 500;
    if (status >= 500) console.error('[moments] user post error:', err.message);
    res.status(status).json({ error: err.message });
  }
});

// POST /api/moments/:id/comments — 发评论 + 角色自动回复
// body: { content, reply_to_comment_id? }
//   - 普通评论：帖主（角色帖）回评（原有行为）
//   - content 里 @ 了角色：被点名的角色回评
//   - reply_to_comment_id：楼中楼，被回复评论的作者回评
router.post('/:id/comments', async (req, res) => {
  const { content, reply_to_comment_id } = req.body;
  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'content is required' });
  }

  const db = getDb();
  const post = db.prepare(`
    SELECT mp.*, c.display_name, c.base_prompt, c.avatar_path, c.emotion_baseline
    FROM moment_posts mp
    LEFT JOIN characters c ON c.id = mp.character_id
    WHERE mp.id = ?
  `).get(req.params.id);

  if (!post) return res.status(404).json({ error: 'Post not found' });

  try {
    const result = await handleUserComment({
      post,
      content,
      replyToCommentId: reply_to_comment_id != null ? Number(reply_to_comment_id) : null,
    });
    res.json(result);
  } catch (err) {
    const status = err.status || 500;
    if (status >= 500) console.error('[moments] comment error:', err.message);
    res.status(status).json({ error: err.message });
  }
});

// DELETE /api/moments/:id/comments/:commentId
router.delete('/:id/comments/:commentId', (req, res) => {
  const db = getDb();
  db.prepare('DELETE FROM moment_comments WHERE id = ? AND post_id = ?')
    .run(req.params.commentId, req.params.id);
  res.json({ ok: true });
});

// ──────────────── 点赞 ────────────────

// POST /api/moments/:id/like — 切换点赞状态（toggle）
router.post('/:id/like', (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT id FROM moment_likes WHERE post_id = ?').get(req.params.id);
  if (existing) {
    db.prepare('DELETE FROM moment_likes WHERE post_id = ?').run(req.params.id);
    res.json({ liked: false });
  } else {
    db.prepare('INSERT INTO moment_likes (post_id) VALUES (?)').run(req.params.id);
    res.json({ liked: true });
  }
});

// POST /api/moments/:id/regenerate-image — 按帖子原本的提示词重新出图（补上没生成出来的配图）
router.post('/:id/regenerate-image', async (req, res) => {
  const db = getDb();
  const post = db.prepare(
    'SELECT id, character_id, npc_id, content, prompt, resolution, style, user_in_picture FROM moment_posts WHERE id = ?'
  ).get(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (isImageProviderUnavailable()) {
    return res.status(503).json({ error: IMAGE_SERVICE_UNAVAILABLE, code: IMAGE_SERVICE_UNAVAILABLE_CODE });
  }

  // 作者可能是角色（character_id）或镇民（npc_id，character_id 为 NULL），两者都支持补图
  const isNpcPost = post.character_id == null;
  const author = isNpcPost
    ? (post.npc_id != null ? db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(post.npc_id) : null)
    : db.prepare('SELECT * FROM characters WHERE id = ?').get(post.character_id);
  if (!author) {
    return res.status(404).json({ error: isNpcPost ? 'NPC not found' : 'Character not found' });
  }

  // 落库的 prompt 多图时用分隔线拼接，按同一分隔线拆回逐张提示词
  const imagePrompts = splitMomentImagePrompts(post.prompt);
  const candidates = isNpcPost ? [] : db.prepare(`
    SELECT id, name, display_name, base_prompt, loras FROM characters
    WHERE id != ? AND loras IS NOT NULL AND loras != '[]'
  `).all(author.id);
  // 宽高沿用发帖时记录的尺寸，解析失败再退回当前配置
  const { width, height } = parseMomentResolution(post.resolution);

  try {
    const { imageUrls, usedPrompts } = await (isNpcPost
      ? generateTownNpcMomentImages(author, imagePrompts, {
          text: post.content || '',
          width,
          height,
          postId: post.id,
        })
      : generateMomentImages(author, imagePrompts, {
          ragQuery: post.style === MOMENT_DREAM_STYLE ? '' : post.content || '',
          manual: true,
          withUser: !!post.user_in_picture,
          loraCandidates: candidates,
          width,
          height,
          postId: post.id,
        }));
    if (imageUrls.length === 0) {
      return isImageProviderUnavailable()
        ? res.status(503).json({ error: IMAGE_SERVICE_UNAVAILABLE, code: IMAGE_SERVICE_UNAVAILABLE_CODE })
        : res.status(502).json({ error: '图片生成失败，请稍后重试' });
    }
    const prompt = usedPrompts.length > 0 ? usedPrompts.join('\n---\n') : post.prompt;
    db.prepare(`
      UPDATE moment_posts
      SET images = ?, prompt = ?, status = 'done', error_message = NULL
      WHERE id = ?
    `).run(JSON.stringify(imageUrls), prompt, post.id);
    if (post.user_in_picture) saveSubjects(db, imageUrls, ['user', author.id]);
    res.json({ ok: true, images: imageUrls });
  } catch (err) {
    console.error(`[moments] Regenerate image failed for post ${post.id}:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

// ──────────────── 内部函数 ────────────────

// 配图张数分布：70% 一张 / 20% 两张 / 10% 三张
// 多于一张时 LLM 一并给出对应数量的 prompt，之后串行出图
// 形态池/配图工具与镇民发帖共用，见 services/momentForms.js

/**
 * 朋友圈配图生成（发帖与补图共用）
 * 串行出图，单张失败只丢那一张、不影响其余张；不抛异常，全军覆没时返回空 imageUrls
 * @returns {Promise<{ imageUrls: string[], usedPrompts: string[] }>}
 */
async function generateMomentImages(character, imagePrompts, opts = {}) {
  const db = getDb();
  const {
    ragQuery = '',
    manual = false,
    otherChars = [],
    loraCandidates = [],
    width = config.comfyui.momentsWidth,
    height = config.comfyui.momentsHeight,
    postId = null,
  } = opts;

  const imageUrls = [];
  const usedPrompts = [];
  try {
    // 构建 lora 参数：合并自身 + 对方们的 lora
    let loraOpts = {};
    const selfLoras = _parseCharLoras(character.loras);
    const otherLoras = otherChars.flatMap(c => _parseCharLoras(c.loras));
    const allLoras = [...selfLoras, ...otherLoras];
    const seen = new Set();
    const uniqueLoras = allLoras.filter(l => {
      if (seen.has(l.path)) return false;
      seen.add(l.path);
      return true;
    });

    if (uniqueLoras.length > 0) {
      loraOpts = {
        customWorkflow: opts.withUser || otherChars.length > 0 ? null : (character.custom_workflow || null),
        loras: uniqueLoras,
        characterLoraActors: [character, ...otherChars].map(actor => characterLoraActor(actor, { required: true })),
      };
      console.log(`[moments] Lora: self=${selfLoras.length} others=${otherLoras.length} total=${uniqueLoras.length}`);
    }

    const charArtist = charArtistOverrideWithFallback(character, otherChars);
    // 多图模式串行出图：单张失败只丢那一张，不影响其他张和发帖
    for (let i = 0; i < imagePrompts.length; i++) {
      try {
        // 兜底身份锚定：规则要求模型写 'Name (Series)'，但偶发只写外观/身份代称；
        // 出图前统一校验并补全，保证 IP 角色名一定进入最终 prompt。
        const promptWithIdentity = ensureImagePromptIdentity(imagePrompts[i], character);
        if (promptWithIdentity !== imagePrompts[i]) {
          console.log(`[moments] restored character identity tag for image ${i + 1}/${imagePrompts.length}: ${promptWithIdentity.slice(0, 80)}`);
        }
        const matched = loraCandidates.length ? matchCharactersInImagePrompt(promptWithIdentity, loraCandidates) : [];
        const genResult = await generateImageRaw(promptWithIdentity, {
          modSubjects: { scene: 'moments', ids: [character.id, ...otherChars.map(c => c.id), ...matched.map(c => c.id)],
            solo: opts.solo === true && !otherChars.length && !matched.length },
          ragQuery,
          artist: charArtist !== null ? charArtist : config.comfyui.momentsArtist,
          width,
          height,
          scene: 'moments',
          priority: manual ? 'high' : 'low',
          ...loraOpts,
          ...(matched.length ? { customWorkflow: null, characterLoraActors: [character, ...matched].map(actor => characterLoraActor(actor, { required: true })) } : {}),
        });

        if (!genResult.success || genResult.images.length === 0) continue;

        const usedPrompt = genResult.promptRefined || promptWithIdentity;
        usedPrompts.push(usedPrompt);

        const batchUrls = [];
        for (const img of genResult.images) {
          const ts = Date.now();
          const filename = `moment_${ts}_${i + 1}_${img.filename || 'comfy.png'}`;
          const url = saveBase64Image('moments', filename, img.base64);
          batchUrls.push(url);
          imageUrls.push(url);
        }
        recordCompletedImageTask({
          conversationId: `char_${character.id}_moments`,
          promptOriginal: promptWithIdentity,
          promptRefined: usedPrompt,
          outputPaths: batchUrls,
          style: charArtist !== null ? charArtist : config.comfyui.momentsArtist,
          resolution: `${width}x${height}`,
          workflowTemplate: genResult.wfMode,
          db,
        });
      } catch (err) {
        console.error(`[moments] Image ${i + 1}/${imagePrompts.length} failed for post ${postId}:`, err.message);
      }
    }
  } catch (err) {
    console.error(`[moments] Image generation failed for post ${postId}:`, err.message);
    return { imageUrls: [], usedPrompts: [] };
  }

  return { imageUrls, usedPrompts };
}

/**
 * 镇民朋友圈配图生成（镇民发帖与补图共用）
 * 镇民无 LoRA，走朋友圈画师出图；不抛异常，全失败时返回空 imageUrls
 * @returns {Promise<{ imageUrls: string[], usedPrompts: string[] }>}
 */
async function generateTownNpcMomentImages(npc, imagePrompts, opts = {}) {
  const db = getDb();
  const {
    text = '',
    width = config.comfyui.momentsWidth,
    height = config.comfyui.momentsHeight,
    postId = null,
  } = opts;

  const imageUrls = [];
  const usedPrompts = [];
  try {
    for (let i = 0; i < imagePrompts.length; i++) {
      try {
        const genResult = await generateImageRaw(imagePrompts[i], {
          ragQuery: text,
          artist: config.comfyui.momentsArtist,
          width,
          height,
          scene: 'moments',
          priority: 'high',
        });
        if (!genResult.success || genResult.images.length === 0) continue;

        const usedPrompt = genResult.promptRefined || imagePrompts[i];
        usedPrompts.push(usedPrompt);

        const batchUrls = [];
        for (const img of genResult.images) {
          const filename = `moment_npc_${npc.id}_${Date.now()}_${img.filename || 'comfy.png'}`;
          const url = saveBase64Image('moments', filename, img.base64);
          batchUrls.push(url);
          imageUrls.push(url);
        }
        recordCompletedImageTask({
          conversationId: `town_npc_${npc.id}_moments`,
          promptOriginal: imagePrompts[i],
          promptRefined: usedPrompt,
          outputPaths: batchUrls,
          style: config.comfyui.momentsArtist,
          resolution: `${width}x${height}`,
          workflowTemplate: genResult.wfMode,
          db,
        });
      } catch (err) {
        console.error(`[moments] NPC image ${i + 1}/${imagePrompts.length} failed for post ${postId}:`, err.message);
      }
    }
  } catch (err) {
    console.error(`[moments] NPC image generation failed for post ${postId}:`, err.message);
    return { imageUrls: [], usedPrompts: [] };
  }

  return { imageUrls, usedPrompts };
}

/**
 * 生成一条朋友圈帖子（文案 + 配图）
 * 单次 LLM 调用输出 { text, imagePrompt[, imagePrompt2[, imagePrompt3]] }，确保图文一致
 */
const generatingCharacters = new Map();
async function generateMomentPost(character, opts = {}) {
  if (opts.godDeliveryKey) {
    const saved = getDb().prepare("SELECT * FROM moment_posts WHERE god_delivery_key=? AND status='done'").get(opts.godDeliveryKey);
    if (saved) return { ...saved, images: JSON.parse(saved.images || '[]') };
  }
  if (isMomentBackfillRunning() && !opts.backfill) throw new Error('ALREADY_GENERATING');
  const existing = generatingCharacters.get(character.id);
  if (existing) {
    if (!opts.backfill) throw new Error('ALREADY_GENERATING');
    // 自动任务可能在补发启动前已开始，先等它完成，避免抢占同一角色。
    await existing.catch(() => {});
  }
  const pending = generateMomentPostImpl(character, opts);
  generatingCharacters.set(character.id, pending);
  try { return await pending; }
  finally { generatingCharacters.delete(character.id); }
}
async function generateMomentPostImpl(character, opts = {}) {
  const db = getDb();
  const dreamEnabled = isMomentDreamEnabled();
  if (opts.mode === 'dream' && !dreamEnabled) {
    throw Object.assign(new Error('做梦 / 幻想已关闭，请在朋友圈话题库中开启'), { status: 409 });
  }

  // 手动点题按 id 读取原条目；checked 只影响自动抽取，不限制手动发送。
  // 在创建帖子和更改调度时间前验证，失效话题不能悄悄退回随机抽题。
  let selectedTopic = null;
  if (opts.topicId != null) {
    if (!Number.isSafeInteger(opts.topicId) || opts.topicId <= 0) {
      throw Object.assign(new Error('话题参数无效，请重新选择'), { status: 400 });
    }
    selectedTopic = db.prepare('SELECT name, desc, source FROM moment_topics WHERE id = ? AND is_active = 1').get(opts.topicId);
    if (!selectedTopic) throw Object.assign(new Error('这个话题已删除，请刷新话题库后重试'), { status: 404 });
  }

  // 0. 并发保护：检查该角色是否已有正在生成中的帖子
  const staleThresholdSeconds = 600; // 10 分钟：超过此时间视为卡住的僵尸帖子
  const existingGenerating = db.prepare(
    `SELECT id, created_at FROM moment_posts WHERE character_id = ? AND status = 'generating' LIMIT 1`
  ).get(character.id);
  if (existingGenerating) {
    // 判断是否已超时（卡住的僵尸帖）
    const ageSeconds = (Date.now() - new Date(existingGenerating.created_at + 'Z').getTime()) / 1000;
    if (ageSeconds > staleThresholdSeconds) {
      // 僵尸帖：标记为 failed，继续本次生成
      console.log(`[moments] ${character.display_name} has a stuck generating post (id=${existingGenerating.id}, ${Math.round(ageSeconds)}s old), marking as failed`);
      db.prepare(`UPDATE moment_posts SET status = 'failed' WHERE id = ?`).run(existingGenerating.id);
    } else {
      // 近期帖：真正的并发调用，拒绝
      console.log(`[moments] ${character.display_name} already has a generating post (id=${existingGenerating.id}, ${Math.round(ageSeconds)}s old), skip`);
      throw new Error('ALREADY_GENERATING');
    }
  }

  // 0.5 悲观锁：立即把 next_moment_at 推到未来，防止调度器/手动 API 并发触发同一角色
  // 成功后再修正为正确的下次时间，失败则设短重试时间
  const lockNextAt = new Date(Date.now() + 3600_000).toISOString(); // 1 小时后（锁）
  db.prepare('UPDATE characters SET next_moment_at = ? WHERE id = ?')
    .run(toSQLite(lockNextAt), character.id);

  // 1. 随机发帖：10% 自由发挥，开启时另有 5% 做梦/幻想，其余走话题库。
  let pickedTopic = null;
  let combinedStyle = '';
  let isDreamMode = false;
  let isFreeMode = false;

  // 用户点题优先；报纸吐槽帖仍沿用调度器传入的 forcedTopic 动因。
  if (selectedTopic) {
    pickedTopic = selectedTopic;
    combinedStyle = selectedTopic.name;
  } else if (opts.forcedTopic?.desc) {
    pickedTopic = {
      name: String(opts.forcedTopic.name || '今日话题'),
      desc: String(opts.forcedTopic.desc),
      source: opts.forcedTopic.source || 'default',
    };
    combinedStyle = pickedTopic.name;
  } else if (opts.mode === 'dream') {
    isDreamMode = true;
  } else {
    const modeRoll = Math.random();
    if (!opts.withUser && dreamEnabled && modeRoll < 0.05) {
      isDreamMode = true;
    } else if (modeRoll >= 0.05 && modeRoll < 0.15) {
      isFreeMode = true;
    } else {
      // 话题库存于 moment_topics 表（用户可在「朋友圈话题库」弹窗中管理），代码侧硬随机避免 LLM 偏见
      const topics = db.prepare(`SELECT name, desc, source FROM moment_topics WHERE is_active = 1 AND COALESCE(checked, 1) = 1`).all();
      if (topics.length === 0) {
        isFreeMode = true; // 库被清空时兜底自由发挥
      } else {
        pickedTopic = topics[Math.floor(Math.random() * topics.length)];
        combinedStyle = pickedTopic.name;
      }
    }
  }
  if (isDreamMode) combinedStyle = MOMENT_DREAM_STYLE;

  // 1.5 梦帖使用固定叙述规则。其余帖子按时段加权抽取发布形态。
  let pickedForm = null;
  if (!isDreamMode) {
    const _hour = (opts.postedAt || new Date()).getHours();
    const _isNight = _hour >= 22 || _hour < 5;
    const formWeights = {};
    for (const f of MOMENT_FORMS) formWeights[f.name] = f.weight * (_isNight && f.nightBoost ? 1.8 : 1.0);
    const picked = weightedPick(MOMENT_FORMS, formWeights);
    pickedForm = { name: picked.name, desc: picked.desc, len: picked.len };
  }

  // 1.6 配图掷骰：70% 一张 / 20% 两张 / 10% 三张，prompt 由下面的 LLM 调用一并给出
  const imageCount = pickMomentImageCount();
  if (imageCount > 1) console.log(`[moments] ${character.display_name} 这条朋友圈拟配 ${imageCount} 张图`);

  // 2. 创建 pending 记录
  const priorGodPost = opts.godDeliveryKey ? db.prepare('SELECT id FROM moment_posts WHERE god_delivery_key=?').get(opts.godDeliveryKey) : null;
  let postId;
  if (priorGodPost) {
    postId = priorGodPost.id;
    db.prepare("UPDATE moment_posts SET status='generating',error_message=NULL WHERE id=?").run(postId);
  } else {
    postId = db.prepare(
      `INSERT INTO moment_posts (character_id, content, prompt, style, resolution, status, god_delivery_key)
       VALUES (?, '', '', ?, ?, 'generating', ?)`
    ).run(character.id, combinedStyle, `${config.comfyui.momentsWidth}x${config.comfyui.momentsHeight}`, opts.godDeliveryKey || null).lastInsertRowid;
  }

  // 日常帖复用实际同行者。梦中的人物由梦境叙事决定。
  let currentActivity = null;
  let multiPersons = [];
  try {
    if (!isDreamMode && (opts.backfill || config.features.schedule !== false)) {
      const slot = opts.backfill ? opts.activity : getCurrentActivity(character.id);
      // 普通帖与历史补发均不消费私聊约定。即使已经见面，是否同框仍由本人决定。
      const activity = slot?.meetupId ? null : slot;
      multiPersons = scheduleMomentCompanions(character.id, activity);
      if ((multiPersons.length || (!selectedTopic && !isFreeMode)) && activity && activity.activity !== '自由时间'
          && buildMomentScheduleContext(character.display_name, activity, { includeDescription: false })) {
        currentActivity = activity;
      }
    }
  } catch { /* schedule not available, skip */ }

  const momentFocus = isDreamMode ? 'free' : pickMomentFocus({
    hasSchedule: Boolean(currentActivity),
    hasMotive: Boolean(pickedTopic),
    topicSource: pickedTopic?.source || 'default',
    explicitTopic: Boolean(selectedTopic || opts.forcedTopic?.desc),
  });
  const focusDirective = buildMomentFocusDirective(momentFocus);
  const scheduleContext = currentActivity
    ? buildMomentScheduleContext('你', currentActivity, { includeDescription: momentFocus !== 'motive' })
    : '';
  // Only infer a companion from the visible activity if no explicit choice was made.
  const scheduleWithUser = opts.withUser == null && !!scheduleContext
    && scheduleHasUserCompanion(currentActivity, getUserImageName(), momentFocus !== 'motive');

  // 2.5 Sigmoid 模型：根据角色关系网数量决定多人概率
  // P(多人) = P_min + (P_max - P_min) / (1 + e^(-k × (R - R_mid)))
  const MULTI_P_MIN = 0.50;  // 最低多人概率
  const MULTI_P_MAX = 0.80;  // 最高多人概率（社交达人，永远留 20% 单人空间）
  const MULTI_K = 1.0;       // 陡峭度：越大曲线越陡，1.0 时 R≈4~6 为快速拉升区
  const MULTI_R_MID = 5;     // 拐点：R=5 时概率为 65%

  const canMatch = !opts.withUser && !isDreamMode && multiPersons.length === 0;
  // 仅未明确指定是否同行时，沿用用户允许的随机参与设置。
  const includeUser = opts.withUser == null && !scheduleWithUser && canMatch && config.user.joinMomentsAndMedia && Math.random() < 0.20;
  let withUser = opts.withUser === true || scheduleWithUser;
  const relCount = !canMatch ? 0 : db.prepare(`
    SELECT COUNT(*) AS cnt
    FROM character_relationships cr
    JOIN characters c ON c.id = cr.to_character_id
    WHERE cr.from_character_id = ? AND cr.relationship_text != ''
  `).get(character.id)?.cnt || 0;

  // 「我」占一个普通同行名额，无角色关系时也能匹配。
  const candidateCount = relCount + (includeUser ? 1 : 0);
  if (candidateCount > 0) {
    const multiProb = MULTI_P_MIN + (MULTI_P_MAX - MULTI_P_MIN) / (1 + Math.exp(-MULTI_K * (candidateCount - MULTI_R_MID)));
    console.log(`[moments] ${character.display_name} candidates=${candidateCount}, multiProb=${(multiProb * 100).toFixed(0)}%`);

    if (Math.random() < multiProb) {
      const allRels = db.prepare(`
        SELECT cr.relationship_text,
               c.id AS other_id, c.display_name AS other_name, c.base_prompt AS other_prompt, c.short_prompt AS other_short
        FROM character_relationships cr
        JOIN characters c ON c.id = cr.to_character_id
        WHERE cr.from_character_id = ? AND cr.relationship_text != ''
      `).all(character.id);

      if (includeUser) allRels.push({ isUser: true });
      // 等概率、不放回，抽完第一个后每次有 30% 的机会继续，总计最多三名同行者。
      const availableSlots = scheduleWithUser ? 2 : 3;
      for (let i = 0; i < availableSlots && allRels.length; i++) {
        if (i > 0 && Math.random() > 0.3) break;
        const [rel] = allRels.splice(Math.floor(Math.random() * allRels.length), 1);
        if (rel.isUser) {
          withUser = true;
          continue;
        }
        const otherPersona = buildCharacterPersona(
          { id: rel.other_id, short_prompt: rel.other_short, base_prompt: rel.other_prompt },
          { variant: 'short', person: rel.other_name }
        );

        multiPersons.push({
          otherId: rel.other_id,
          otherName: rel.other_name,
          otherPersona,
          relDesc: `${rel.other_name}是你的${rel.relationship_text}`,
        });
      }
    }
  }

  // 3. LLM 生成文案 + 配图提示词
  const worldSetting = getWorldSetting();
  const permissionPrompt = worldSetting
    ? getSystemRulesWithWorld({ roleplay: false })
    : getSystemRules({ roleplay: false });

  const companionNames = multiPersons.map(p => p.otherName);
  if (withUser) companionNames.push(getUserImageName());
  const multiPersonImageNote = companionNames.length > 0 ? `
- **多人画面**：包含你和${companionNames.join('、')}，共 ${companionNames.length + 1} 人；每人独立描述，参与同一活动。` : '';

  const postingTaskIntro = '你正在发朋友圈。用自己的账号，把此刻想分享的生活片段发给熟人。';

  const imagePromptRule = getGlobalRule('image_prompt');
  const imagePromptGuide = imagePromptRule?.rule_content || '';

  // 誓约只作为配图中的视觉信息，不影响朋友圈正文。
  const isOath = Boolean(db.prepare(
    'SELECT is_oath FROM user_relationships WHERE character_id = ?'
  ).pluck().get(character.id));
  const oathImageNote = isOath
    ? '\n- **誓约画面特征**：imagePrompt 必须明确描述角色左手无名指戴着一枚清晰可见的银白细戒指；只在画面中体现，text 不提及戒指、誓约及其象征意义。'
    : '';

  const now = opts.postedAt || new Date();
  const weatherNote = isDreamMode ? '' : getLightNoteWithWeather(now);
  const weatherHint = weatherNote ? `Environment reference：${weatherNote}。` : '';

  // 续集感：取最近一条已完成朋友圈，供"回应/后续"动机写续集，或自然呼应
  let prevMomentText = '';
  try {
    prevMomentText = isDreamMode ? '' : db.prepare(
      `SELECT content FROM moment_posts WHERE character_id = ? AND status = 'done' AND content != '' AND created_at <= ? ORDER BY created_at DESC LIMIT 1`
    ).get(character.id, toSQLite(now.toISOString()))?.content || '';
  } catch { /* ignore */ }

  // 话题帖有 10% 概率弱呼应最近一条朋友圈。
  const continuationNote = Math.random() < 0.10 && prevMomentText && !isFreeMode
    ? `\n- 如果这条朋友圈与最近一条“${prevMomentText.slice(0, 60)}...”是同一件事的自然延续，可以顺带呼应；否则忽略它。不要为了呼应而把旧内容单独写成第二段。`
    : '';

  // 生图格式是全局静态规则，必须留在静态前缀内：它原本排在「每张数不同」的
  // 输出格式之后，于是每次张数变化都会让这段规则及其后内容重新计费。
  const imageFormatRule = imagePromptGuide || '一段完整的自然英文，描述具体画面，避免标签堆砌。';
  // 是否配置语言风格：只用于末条 user 的短指针，稳定前缀里只保留一份完整风格。
  const hasLanguageStyle = hasActiveWorldLanguageStyle();

  const toneRules = isDreamMode ? MOMENT_TONE_RULES : MOMENT_ORDINARY_TONE_RULES;
  const postingStablePrefix = `${postingTaskIntro}

通用规则：
${MOMENT_SINGLE_FOCUS_RULE}
${appendWorldLanguageStyle(`${toneRules}
${MOMENT_IMAGE_RULES}`)}
- text 中的事符合当前时间和天气，但不用报时或报天气；只有它直接触发了这次反应才自然提及。

生图格式（每个 imagePrompt 均适用）：
${imageFormatRule}
${MOMENT_POST_FORMAT}`;
  // 张数和本次取景资料留在末条 user，静态层到输出规范为止。
  const postingTask = isDreamMode
    ? `本次配 ${imageCount} 张图，按对应字段返回。${oathImageNote}`
    : `本次要求（随本次情况变化，与上方通用规则同时生效）：
- 正文字数范围：${pickedForm.len}，不凑字，保留关键意思
${buildMomentMultiImageRule(imageCount)}
- 本次配 ${imageCount} 张图，按对应字段返回。
- **发布形态**：${pickedForm.name}。${pickedForm.desc}
${continuationNote}
${weatherHint}
${multiPersonImageNote}
${oathImageNote}`;

  const styleDirective = pickedTopic && !selectedTopic
    ? buildMomentMotiveDirective(pickedTopic.desc || pickedTopic.name)
    : '';

  const companionContext = multiPersons.length > 0
    ? `\n${multiPersons.map(p => p.relDesc).join('，')}。你此刻和${multiPersons.map(p => p.otherName).join('、')}在一起，分享的是你们眼前同一个场景里的互动。`
    : '';
  const topicContext = selectedTopic ? '\n你这次准备围绕上方指定话题分享，具体的感受和想说的话由你自己决定。' : '';
  const styleTail = hasLanguageStyle
    ? '\n最后：本轮正文按 <additional_writing_style> 的规则写作。'
    : '';
  const timeTag = getTimeTag(now, false);
  const userMsg = isDreamMode
    ? `【发帖时间】${timeTag}
写一条「做梦/幻想」朋友圈，用你自己的口吻分享这场梦，配图呈现梦里最想让熟人亲眼看见的一幕。按约定的 JSON 格式返回。${styleTail}`
    : `${timeTag}${scheduleContext}${styleDirective}${focusDirective}${companionContext}${topicContext}
你打开自己的朋友圈，准备把此刻想分享的东西发给熟人。哪些想说、哪些留给自己，由你决定。写下你准备发出的原话——只写你真正会发出去的那句话，不要写成说明、总结、第三人称介绍或对指令的复述；配上你想分享的画面。
按约定的 JSON 格式返回。${styleTail}`;

  // 固定发帖规范 → 人设 → 世界事件与在场资料 → 本轮任务。
  const msgs = [{ role: 'system', content: permissionPrompt }];
  if (worldSetting) msgs.push({ role: 'system', content: getWorldIntegrationRule('moments') });
  const postingTaskIndex = msgs.length;
  const godWorldContext = getGodWorldContext([Number(character.id)]);
  msgs.push({ role: 'system', content: postingStablePrefix });
  // 整卡人格（统一入口，含生效外观注入；输出含 imagePrompt，配图需体现当前外观）
  const lorePersona = buildCharacterPersona(character, { variant: 'full' });
  msgs.push({ role: 'system', content: lorePersona });
  if (godWorldContext) msgs.push({ role: 'system', content: godWorldContext });
  // 指定参与与随机同行共用用户资料。
  if (withUser) {
    const relRow = db.prepare(
      'SELECT relationship_text FROM user_relationships WHERE character_id = ?'
    ).get(character.id);
    const userName = getUserImageName();
    const userDesc = userSubject(db).reference;
    msgs.push({
      role: 'system',
      content: `**【此刻与你同在的人：${userName}】**
${relRow?.relationship_text ? `你们的关系：${relRow.relationship_text}` : ''}
${userName}的信息：${userDesc || '信息未知，按普通人处理'}

你此刻正和${userName}在一起，这条朋友圈必须带上${userName}：
- text 可用昵称、你或我们带出互动；极短形态只在照片体现同行即可。
- 每张配图都包含你、${userName}及其他指定同行者，人数准确，外观按资料。`,
    });
  }
  if (multiPersons.length > 0) {
    for (const mp of multiPersons) {
      msgs.push({
        role: 'system',
        content: `**【你与${mp.otherName}的真实关系】**\n${mp.relDesc}。\n用称呼、距离或小动作自然体现，不擅改关系、不另开话题。\n\n${mp.otherName}的公开信息：\n---\n${mp.otherPersona}\n---`
      });
    }
  }
  if (selectedTopic) {
    msgs.push({ role: 'system', content: `【本次分享话题】\n名称：${selectedTopic.name}\n描述：${selectedTopic.desc || selectedTopic.name}` });
  }
  // 思考强度 low（默认），单次发帖只需构思一段经历并取景，保留角色的即兴表达。
  msgs.push({
    role: 'user',
    content: [
      postingTask,
      worldSetting && '请遵循 <world_setting> 中的世界观设定。',
      isDreamMode && MOMENT_DREAM_USER_DIRECTIVE,
      userMsg,
    ].filter(Boolean).join('\n\n'),
  });

  let text = '', imagePrompt = '', imageUrls = [];
  let imagePrompts = [];
  try {
  // 小镇生活上下文（读模型分发时的最新记录，不跨排队缓存）
  // 生活记录只用于话题帖。
  if (config.features.town === true && !isFreeMode && !isDreamMode) {
    try {
      const lifeContext = createCharacterTownLifeContext({ db, clock: { now: () => now.getTime() },
        registry: createTownActorRegistry(db), timeZone: config.town.timeZone })(character.id);
      if (lifeContext) msgs.splice(msgs.length - 1, 0, { role: 'system', content: `${MOMENT_RECORD_BACKDROP_RULE}\n\n${lifeContext}` });
    } catch (err) { console.warn('[moments] town life records unavailable:', err?.message); }
  }
  const includeLlmUsage = opts.includeLlmUsage === true;
  const requestMsgs = applyPromptBlocks(msgs, {
    surface: 'moments', featureId: 'moments.post', stableAfter: postingTaskIndex + 1,
    context: { characterId: Number(character.id), imageCount },
  });
  const result = await chatWithPreset(requestMsgs, {
    presetPlacement: 'cache', temperature: 0.8, response_format: { type: 'json_object' }, featureId: 'moments.post', label: '发朋友圈助手',
    returnMeta: includeLlmUsage,
    lorebook: {
      ...(withUser && { userName: getUserImageName() }),
      personaTexts: [lorePersona], staticTexts: [postingStablePrefix],
      cacheBoundary: { index: postingTaskIndex, offset: postingStablePrefix.length },
      characterName: character.display_name, scenario: scheduleContext,
      history: [{ role: 'user', content: `${selectedTopic ? `${selectedTopic.name}\n${selectedTopic.desc || ''}\n` : ''}${userMsg}` }],
    },
  });

  // 解析 LLM 输出；失败时只回收正文，避免把 JSON 原文写进 content
  const parsed = parseMomentResponse(includeLlmUsage ? result.content : result);
  text = parsed.text;
  imagePrompts = [parsed.imagePrompt, parsed.imagePrompt2, parsed.imagePrompt3].slice(0, imageCount).filter(Boolean);
  imagePrompt = imagePrompts[0] || '';

  if (isDreamMode && (!text || !imagePrompt)) {
    throw new Error('梦境朋友圈缺少正文或配图描述');
  }
  if (!text) {
    text = '今天天气真好～';
  }
  if (withUser && !imagePrompt) throw new Error('缺少同框画面描述，请重新生成');
  if (!imagePrompt) {
    imagePrompt = DEFAULT_MOMENT_IMAGE_PROMPT;
    imagePrompts = [imagePrompt];
  }

  console.log(`[moments] Generated post for ${character.display_name}: "${text.slice(0, 40)}..."`);

  // 3. 生成配图
  const otherChars = multiPersons
    .map(mp => db.prepare('SELECT id, name, display_name, base_prompt, loras, artist_override FROM characters WHERE id = ?').get(mp.otherId))
    .filter(Boolean);
  const { imageUrls: genImageUrls, usedPrompts } = await generateMomentImages(character, imagePrompts, {
    // 梦帖按梦内画面召回词条，避免“醒来”等正文细节进入梦内配图。
    ragQuery: isDreamMode ? '' : text,
    withUser, solo: !isDreamMode && !multiPersons.length && !withUser,
    manual: opts.manual,
    otherChars,
    postId,
  });
  // 生图失败不阻塞发帖——无图但有文案
  imageUrls = genImageUrls;
  // 落库用实际生效的 prompt；多图用分隔线拼起来，供图片反查 / 重绘参考
  if (usedPrompts.length > 0) imagePrompt = usedPrompts.join('\n---\n');

  // 4. 更新帖子
  db.prepare(`
    UPDATE moment_posts
    SET content = ?, prompt = ?, images = ?, user_in_picture = ?, status = 'done', created_at = COALESCE(?, created_at)
    WHERE id = ?
  `).run(text, imagePrompt, JSON.stringify(imageUrls), Number(withUser), opts.postedAt ? toSQLite(opts.postedAt.toISOString()) : null, postId);
  if (withUser && imageUrls.length) saveSubjects(db, imageUrls, ['user', character.id, ...multiPersons.map(p => p.otherId)]);

  // 5. 维护默认档的逐角色排期；自定义档由全局计时触发，不消费此时间。
  const nextDelay = getMomentDelay(config.features);
  const nextAt = new Date(Date.now() + nextDelay).toISOString();
  db.prepare('UPDATE characters SET next_moment_at = ? WHERE id = ?')
    .run(toSQLite(nextAt), character.id);

  console.log(`[moments] Post ${postId} done for ${character.display_name}, next at ${nextAt}`);

  // SSE 广播：通知所有连接的前端有新帖
  broadcastNewPost({
    id: postId,
    character_id: character.id,
    content: text,
    images: imageUrls,
    display_name: character.display_name,
    avatar_path: character.avatar_path,
    
    status: 'done',
    created_at: (opts.postedAt || new Date()).toISOString(),
  });

  // 异步触发关系网朋友互动（5 秒后启动，不阻塞，完全独立于用户）
  const postRecord = { id: postId, content: text, prompt: imagePrompt, images: imageUrls };
  setTimeout(() => {
    triggerFriendComments(postRecord, character).catch(err =>
      console.error('[moments] friend interaction error:', err.message)
    );
  }, 5000);

  return {
    id: postId,
    character_id: character.id,
    content: text,
    images: imageUrls,
    display_name: character.display_name,
    avatar_path: character.avatar_path,
    
    status: 'done',
    created_at: (opts.postedAt || new Date()).toISOString(),
    ...(includeLlmUsage ? { llm: { model: result.model, usage: result.usage } } : {}),
  };

  } catch (err) {
    console.error(`[moments] Failed for ${character.display_name} post ${postId}:`, err.message);
    db.prepare('UPDATE moment_posts SET status = ?, error_message = ? WHERE id = ?')
      .run('failed', err.message, postId);
    const retryAt = new Date(Date.now() + 5 * 60_000).toISOString();
    db.prepare('UPDATE characters SET next_moment_at = ? WHERE id = ?')
      .run(toSQLite(retryAt), character.id);
    throw err;
  }
}

/**
 * 角色自动回复评论 → 已迁移到 services/momentCommentService.js
 * （帖主回评 / @ 点名回复 / 楼中楼回评共用 generateCharacterCommentReply，
 * prompt 结构与原实现保持一致，另带上首图画面描述）
 */

function _parseCharLoras(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try { return JSON.parse(raw) } catch { return [] }
  }
  return [];
}

/**
 * 特殊日程朋友圈（不走动机库）
 *
 * 手动编辑和旧存档由 scheduleSpecialMoment 到点调用。
 * 新聊天约定只接受已到场的主动分享，生成完成后在同一事务写入帖子和约定状态。
 * 成功返回后由调用方把条目标记为 sent；抛出异常则回退 pending 等下轮重试。
 */
async function generateSpecialScheduleMoment({ characterId, activity, meetup }) {
  if (activity.meetupId && meetup?.id !== activity.meetupId) throw new Error('未授权的赴约帖');
  const db = getDb();
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(characterId);
  if (!character) throw new Error('character not found');

  if (meetup && !sharingEnabled(character)) throw new Error('朋友圈已关闭');

  // 睡眠条目不产生朋友圈（手动把睡眠块改了时间也会走到这里，静默跳过）
  if (activity.replyDelay === -1) {
    console.log(`[moments] Special schedule moment skipped (sleep block) for ${character.display_name}`);
    return;
  }

  // 并发保护：该角色已有生成中的帖子时放弃本轮（队列会回退 pending 重试）
  const existingGenerating = db.prepare(
    `SELECT id FROM moment_posts WHERE character_id = ? AND status = 'generating' LIMIT 1`
  ).get(character.id);
  if (existingGenerating) throw new Error('ALREADY_GENERATING');

  const userName = getUserImageName();
  const worldSetting = getWorldSetting();
  const permissionPrompt = worldSetting
    ? getSystemRulesWithWorld({ roleplay: false })
    : getSystemRules({ roleplay: false });

  const imagePromptRule = getGlobalRule('image_prompt');
  const imagePromptGuide = imagePromptRule?.rule_content || '';

  const now = new Date();
  const weatherNote = getLightNoteWithWeather(now);
  const weatherHint = weatherNote ? `Environment reference：${weatherNote}。` : '';

  const isOath = Boolean(db.prepare(
    'SELECT is_oath FROM user_relationships WHERE character_id = ?'
  ).pluck().get(character.id));
  const oathImageNote = isOath
    ? '誓约画面特征：imagePrompt 中角色左手无名指戴一枚清晰可见的银白细戒指。'
    : '';

  const relationship = db.prepare('SELECT relationship_text FROM user_relationships WHERE character_id=?').pluck().get(character.id);
  const userDesc = [userSubject(db).reference, relationship && '与角色的关系：' + relationship]
    .filter(Boolean).join('；');

  // 静态规则（含生图格式）在前，随本次变化的字段（同框人物、誓约、天气）压到后面。
  // 语言风格只在 <additional_writing_style> 中完整出现一次，这里只决定末条 user 是否带短指针。
  const hasLanguageStyle = hasActiveWorldLanguageStyle();
  const postingTask = `你正在发朋友圈。用自己的账号，把此刻想分享的生活片段发给熟人。

通用规则：
${MOMENT_SINGLE_FOCUS_RULE}
${appendWorldLanguageStyle(`${MOMENT_TONE_RULES}
${MOMENT_IMAGE_RULES}`)}
- text 中的事符合当前时间，不用特意报时。

生图格式（每个 imagePrompt 均适用）：
${imagePromptGuide || '一段完整的自然英文，描述具体画面，避免标签堆砌。'}

只返回一个合法的 JSON 对象，顶层为 {}，严格按示例结构输出。两个字段均必填，禁止代码围栏、解释或额外字段。
{"text":"以为靠窗的位置早被挑完了，没想到刚好还剩两个。杯子一碰，窗外的雨就停了。","imagePrompt":"Two friends clink glasses at a cafe window. A woman in blue smiles at a man in a green jacket. Soft light reflects on the wet glass."}
text 是 30–320 字的中文字符串，写赴约时的一个细节或互动。imagePrompt 为一张同框照片的非空英文单段字符串，写清两个人、场景、动作和光线。`;
  const roundRules = `本次要求（随本次情况变化，与上方通用规则同时生效）：
- **这条朋友圈是履约现场**：只突出你们约好的这件事本身，不要扯别的话题。
- **画面必须同框**：imagePrompt 中必须同时出现你和${userName}两个人，分别描述各自外观、动作与互动，贴合你们的关系，用句号分隔两人描述。${oathImageNote}
${weatherHint}`;

  const timeTag = getTimeTag(now, false);
  const doing = `${activity.location || ''}${activity.activity || ''}`;
  const descPart = activity.description ? `（${activity.description}）` : '';
  const styleTail = hasLanguageStyle
    ? '\n最后：本轮正文按 <additional_writing_style> 的规则写作。'
    : '';
  const scene = meetup
    ? `【已确认见面】${meetup.target_date} ${activity.startTime}–${activity.endTime}，你与${userName}已见面，约定内容是${doing}。对方选择把这次见面的同框照片发到朋友圈。只分享这次见面的一个片段，不公开私聊。若时段已过，请回顾当时，不声称两人仍在一起。`
    : `**【此刻正在做】你此刻正在${doing}${descPart}**
**【本次发朋友圈动因】你正与${userName}一起赴约，眼前就是你们约好的这件事。你这次想分享的就是这个相处的片段。**`;
  const userMsg = `${timeTag}
${scene}
你打开自己的朋友圈，准备把此刻想分享的东西发给熟人。哪些想说、哪些留给自己，由你决定。写下你准备发出的原话——只写你真正会发出去的那句话，不要写成说明、总结、第三人称介绍或对指令的复述；配上你想分享的画面。
按约定的 JSON 格式返回。${styleTail}`;

  const msgs = [{ role: 'system', content: permissionPrompt }];
  if (worldSetting) msgs.push({ role: 'system', content: getWorldIntegrationRule('moments') });
  const postingTaskIndex = msgs.length;
  msgs.push({ role: 'system', content: postingTask });
  const lorePersona = buildCharacterPersona(character, { variant: 'full' });
  msgs.push({ role: 'system', content: lorePersona });
  // 约定对象「我」的外观设定：画面必须带上这个人
  msgs.push({
    role: 'system',
    content: `**【与你同行的人：${userName}】**
${userDesc || '信息未知，按普通人处理。'}

imagePrompt 中${userName}的外观以上述描述为准。`,
  });

  msgs.push({ role: 'user', content: [roundRules, worldSetting && '请遵循 <world_setting> 中的世界观设定。', userMsg].filter(Boolean).join('\n\n') });

  // 创建 generating 记录（style 标记为日程赴约，与普通帖区分）
  const resolution = `${config.comfyui.momentsWidth}x${config.comfyui.momentsHeight}`;
  const postId = meetup ? reserveMeetupPost(db, meetup, resolution) : db.prepare(
    `INSERT INTO moment_posts (character_id, content, prompt, style, resolution, status)
     VALUES (?, '', '', '日程赴约', ?, 'generating')`
  ).run(character.id, resolution).lastInsertRowid;

  try {
    const requestMsgs = applyPromptBlocks(msgs, {
      surface: 'moments', featureId: 'moments.appointmentPost', stableAfter: postingTaskIndex + 1,
      context: { characterId: Number(character.id) },
    });
    const result = await chatWithPreset(requestMsgs, {
      temperature: 0.8,
      response_format: { type: 'json_object' },
      // 默认 low，单个已确认的场景只需一句正文和一张同框图。
      featureId: 'moments.appointmentPost', label: '日程赴约朋友圈', presetPlacement: 'cache',
      lorebook:{userName,personaTexts:[lorePersona],staticTexts:[postingTask],cacheBoundary:{index:msgs.findIndex(m=>m.content===postingTask),offset:postingTask.length},history:[userMsg],characterName:character.display_name,scenario:doing},
    });
    const parsed = parseMomentResponse(result);
    if (meetup) {
      checkMeetupPost(db, meetup.id, postId);
      if (!parsed.text || !parsed.imagePrompt) throw new Error('缺少同框正文或画面');
    }
    let text = parsed.text || '出门赴约啦～';
    let imagePrompts = [parsed.imagePrompt].filter(Boolean);
    if (!imagePrompts.length) throw new Error('缺少赴约合照描述，请重新生成');

    const { imageUrls, usedPrompts } = await generateMomentImages(character, imagePrompts, {
      ragQuery: text,
      withUser: true, manual: true,
      postId,
    });
    const imagePrompt = usedPrompts.length > 0 ? usedPrompts.join('\n---\n') : imagePrompts[0];

    db.transaction(() => {
      if (meetup) finishMeetupPost(db, meetup.id, postId, text, imagePrompt, imageUrls);
      else db.prepare(`
        UPDATE moment_posts SET content = ?, prompt = ?, images = ?, status = 'done'
        WHERE id = ?
      `).run(text, imagePrompt, JSON.stringify(imageUrls), postId);
      db.prepare('UPDATE moment_posts SET user_in_picture=1 WHERE id=?').run(postId);
      saveSubjects(db, imageUrls, ['user', character.id]);
    })();
    console.log(`[moments] Special schedule post ${postId} done for ${character.display_name}: "${text.slice(0, 40)}"`);

    broadcastNewPost({
      id: postId,
      character_id: character.id,
      content: text,
      images: imageUrls,
      display_name: character.display_name,
      avatar_path: character.avatar_path,
      status: 'done',
      created_at: new Date().toISOString(),
    });

    const postRecord = { id: postId, content: text, prompt: imagePrompt, images: imageUrls };
    setTimeout(() => {
      triggerFriendComments(postRecord, character).catch(err =>
        console.error('[moments] friend interaction error:', err.message)
      );
    }, 5000);
  } catch (err) {
    console.error(`[moments] Special schedule post failed for ${character.display_name}:`, err.message);
    db.prepare("UPDATE moment_posts SET status = ?, error_message = ? WHERE id = ? AND status='generating'")
      .run('failed', err.message, postId);
    throw err;
  }
}

export default router;
export { generateMomentPost };

// 装配：把生成函数注入调度器（解除 momentScheduler → routes 的反向依赖）
import { setMomentPostGenerator } from '../services/momentScheduler.js';
import { setSpecialScheduleMomentGenerator } from '../services/scheduleSpecialMoment.js';
setMomentPostGenerator(generateMomentPost);
setSpecialScheduleMomentGenerator(generateSpecialScheduleMoment);
