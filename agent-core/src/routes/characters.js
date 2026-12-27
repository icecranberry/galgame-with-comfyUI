import { getUserImageName, namedUserAppearance } from '../services/userSearch.js';
import { generateStudioScenePrompt } from '../services/imageStudioScene.js';
import { makeUserPicture } from '../services/userPictures.js';
import { userSubject } from '../services/userSubject.js';
import { saveSubjects, setUserLook, userLooks } from '../db/userParticipation.js';
import { Router } from 'express';
import { notifyCode } from '../mods/codeBus.js';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { getDb, getSystemRules, getSystemRulesWithWorld, getWorldSetting, getGlobalRule, getSetting, setSetting, repairFtsIndex } from '../db/index.js';
import { chatSync } from '../services/lorebook/runtime.js';
import { isEventShareCard, normalizePrivateReplyRows } from '../services/privateChatNarration.js';
import { forgetPrivateChatReplays, getActivePrivateChat } from '../services/privateChatStreams.js';
import { config } from '../config.js';
import { runPersonaGeneration } from '../services/characterGenerator.js';
import { fetchCharacterReferenceImage } from '../services/webSearch.js';
import { clearImageJudgeCounter } from './chat.js';
import { invalidateGalleryCache, dataUriExt } from './images.js';
import { startImageCandidate, userAvatarVersion } from '../services/imageCandidates.js';
import { beginTaskSubmission, startEditTask, startBackgroundTask, listEditTasks, discardEditTask } from '../services/imageEditTasks.js';
import { startSceneOutfitBatch } from '../services/sceneOutfitBatch.js';
import { deleteByConversation } from '../services/vectorClient.js';
import { clearConversationMemories } from '../services/memory/memoryRepository.js';
import { cropPersonalityForEmotion, generateShortPromptWithLLM, runShortPromptMigration, getMigrationStatus, giveGift, getGiftCooldowns, loadEmotionState, saveEmotionSnapshot, loadOath, setOath, canSendRing, loadAffinity } from '../services/emotionEngine.js';
import { generateImage, generateImageRaw, getLastWorkflowMode } from '../services/imageSkill.js';
import { charArtistOverride } from '../services/characterImageOpts.js';
import { RAG_TIMEOUT_FAST_MS } from '../services/imagePromptKnowledge.js';
import { clearPrivateImageTurns } from '../services/privateChatImageTools.js';
import { forceProactiveNow } from '../services/proactiveChatScheduler.js';
import { saveBase64Image, deleteImageFileByUrl, imageUrlExists, buildImageUrl, getImageDir, getPendingDir } from '../services/imagePaths.js';
import { generateSchedule, assignNextRefreshTime, snapshotTodaySchedule } from '../services/scheduleGenerator.js';
import { invalidateCache as invalidateScheduleCache, syncSleepingState } from '../services/scheduleManager.js';
import { setLifeEnabled, setLifeLimit, pauseLife, pauseAllLife, lifeAvailability } from '../services/lifeTrajectories/scheduler.js';
import { journalMonth, timeline } from '../services/lifeTrajectories/timeline.js';
import { broadcast } from '../services/unifiedStreamBus.js';
import { LIMITS } from '../services/lifeTrajectories/budget.js';
import { running as lifeRunning } from '../services/lifeTrajectories/repository.js';
import { assignFontForNewCharacter } from '../services/handwritingFontService.js';
import { refresh as refreshCharSearch } from '../services/characterSearch.js';
import { listCharacterOutfits, createCharacterOutfit, updateCharacterOutfit, deleteCharacterOutfit } from '../services/outfitService.js';
import { listSceneOutfits, upsertSceneOutfits, generateSceneOutfits, getSceneOutfitForNow, OUTFIT_SCENES } from '../services/outfitScene.js';
import { listSceneStandings, upsertSceneStanding, deleteSceneStanding, getSceneStandingRow, standingScene, standingScenes, STANDING_SCENE_KEYS } from '../services/characterStanding.js';
import { buildCharacterPersona, extractAppearanceIdentityCorpus, replaceAppearanceSection, splitAppearanceSection, isAppearanceOnlyPromptChange } from '../services/characterPersona.js';
import { getWorldIntegrationRule, STANDING_IMAGE_PROMPT_RULE, STANDING_PROMPT_MODES, STANDING_ROLE_PROMPTS } from '../builtinRules.js';
import { collectCharacterImageUrls } from '../services/characterImages.js';
import { pickReactionMarker } from '../services/emojiService.js';
import { createCharacterBackgroundRouter } from './characterBackgrounds.js';
import { generateDialogueBackground } from '../services/dialogueBackground.js';
import { getClothingLibrary, resolveClothingTags, buildClothingAppearanceMessages, parseClothingAppearance } from '../services/clothingLibrary.js';

import { extractPersonaIp, isNewPersonaFormat } from '../shared/personaSectionUtils.js';
import { createRecruitmentRouter, readRecruitment } from './recruitment.js';
import { createPersonaUpgradeRouter } from './personaUpgrade.js';
import { openPersonaEventStream } from './personaEventStream.js';
import { createWardrobeRouter } from './wardrobe.js';

const router = Router();
router.use(createPersonaUpgradeRouter());
router.use('/recruit', createRecruitmentRouter({
  prepare: prepareRecruitment,
  generate: generateRecruitmentDraft,
  async refine(draft, signal) {
    validateAppearanceImage(draft.reference_image);
    const result = await analyzeAppearance({
      image: draft.reference_image, basePrompt: draft.base_prompt, displayName: draft.display_name,
      recruitment: true, signal,
    });
    return result.base_prompt;
  },
}));
router.use(createWardrobeRouter());

router.post('/reference-image', async (req, res) => {
  try {
    const { pageUrl, name, ip } = req.body || {};
    res.json(await fetchCharacterReferenceImage(pageUrl, { name, ip }));
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
});

router.get('/clothing-library', (_req, res) => res.json(getClothingLibrary()));

router.get('/user/stickers', (_req, res) => {
  res.json(getDb().prepare('SELECT id,label,url FROM user_stickers ORDER BY id DESC').all());
});
router.post('/user/stickers', async (req, res) => {
  const label = typeof req.body?.label === 'string' ? req.body.label.trim() : '';
  if (!label || label.length > 40 || /[\r\n\[\]]/.test(label)) return res.status(400).json({ error: '请输入 1 至 40 字的表情或动作' });
  try {
    const db = getDb();
    const url = await makeUserPicture(db, { expression: label });
    const id = db.prepare('INSERT INTO user_stickers(label,url) VALUES(?,?)').run(label, url).lastInsertRowid;
    res.json({ id, label, url });
  } catch (error) { res.status(error.status || 502).json({ error: error.message }); }
});
router.delete('/user/stickers/:id', (req, res) => {
  // Sent messages retain the original file.
  getDb().prepare('DELETE FROM user_stickers WHERE id=?').run(req.params.id);
  res.json({ ok: true });
});
router.get('/user/looks', (_req, res) => res.json({ looks: userLooks(getDb()) }));
router.put('/user/looks', (req, res) => {
  const { appearance } = req.body || {};
  if (appearance == null || typeof appearance !== 'string' || appearance.length > 2400) {
    return res.status(400).json({ error: '无效的造型描述' });
  }
  const db = getDb();
  if (appearance.trim()) {
    const expiry = db.prepare("SELECT datetime('now','+1 day') AS value").get().value;
    setUserLook(db, 'outfit', appearance.trim(), expiry);
  } else db.prepare('DELETE FROM user_looks').run();
  res.json({ looks: userLooks(db) });
});

// 衣服库只生成草稿，确认应用后由详情卡走既有场景服装保存链路。
router.post('/clothing-appearance-draft', async (req, res) => {
  const { character_id: characterId, base_prompt: basePrompt, scene = 'work', tags, brief = '' } = req.body || {};
  let entries;
  try { entries = resolveClothingTags(tags, scene); } catch (error) { return res.status(400).json({ error: error.message }); }
  const self = characterId === 'user';
  if (!self && (!Number.isSafeInteger(Number(characterId)) || Number(characterId) <= 0)) return res.status(400).json({ error: '角色 ID 无效' });
  if (typeof basePrompt !== 'string' || !basePrompt.trim() || basePrompt.length > 100000) return res.status(400).json({ error: '缺少有效的人格卡内容' });
  if (typeof brief !== 'string' || brief.length > 2000) return res.status(400).json({ error: '补充要求不能超过 2000 字' });
  const character = self ? userSubject(getDb(), req.body.nickname) : getDb().prepare('SELECT id, short_prompt, base_prompt FROM characters WHERE id = ?').get(Number(characterId));
  if (!character) return res.status(404).json({ error: '角色不存在' });
  try {
    const world = getWorldSetting();
    const messages = buildClothingAppearanceMessages({
      systemRules: getSystemRulesWithWorld({ roleplay: false }),
      worldRule: world ? getWorldIntegrationRule('interaction') : '',
      persona: self ? ['称呼：' + character.display_name, basePrompt, character.supplement].filter(Boolean).join('\n') : buildCharacterPersona({ ...character, base_prompt: basePrompt }, { variant: 'full', outfits: null }),
      scene, entries, brief: brief.trim(),
    });
    const raw = await chatSync(messages, { temperature: 0.6, featureId: 'character.wardrobe', label: '衣服库外观生成', ...(self && { lorebook: { userName: character.display_name } }) });
    const appearance = parseClothingAppearance(raw, entries, scene, self ? character.display_name : '');
    res.json({ appearance: self ? namedUserAppearance(appearance, character.display_name) : appearance, tags: entries.map(entry => entry.tag) });
  } catch (error) {
    res.status(502).json({ error: `生成服装提示词失败：${error.message}` });
  }
});

function previewText(row) {
  if (row.content) return row.content.slice(0, 80);
  try {
    const images = JSON.parse(row.images || '[]');
    if (Array.isArray(images) && images.length) return '[图片]';
  } catch { /* 旧数据里的坏 images 按没有图片处理 */ }
  return '';
}

// GET /api/characters — 列出角色，含最近消息摘要
router.get('/', (req, res) => {
  const db = getDb();
  const available = lifeRunning(db);
  const characters = db.prepare(`SELECT c.*,COALESCE(l.enabled,1) AS life_tracks_enabled
    FROM characters c LEFT JOIN life_actors l ON l.character_id=c.id`).all();

  // 聚合查询代替每角色 4 条子查询（N+1 → 固定 4 条，规模不随角色数增长）
  const lastByConv = db.prepare(`
    WITH latest AS (
      SELECT MAX(id) AS id FROM messages WHERE raw_id IS NOT NULL AND conversation_id LIKE 'char_%' GROUP BY conversation_id
    )
    SELECT m.conversation_id, m.role, m.raw_id, m.event_id, m.speaker, m.content, m.images, m.created_at, m.id, latest.id AS latest_id
    FROM latest JOIN messages tail ON tail.id=latest.id JOIN messages m ON m.raw_id=tail.raw_id
    ORDER BY m.raw_id, m.seq, m.id
  `).all();
  const countsByConv = db.prepare(`
    SELECT conversation_id, COUNT(*) AS c FROM raw_messages
    WHERE conversation_id LIKE 'char_%' GROUP BY conversation_id
  `).all();
  const relCounts = db.prepare(`
    SELECT id, COUNT(*) AS relationship_count FROM (
      SELECT from_character_id AS id FROM character_relationships
      UNION ALL
      SELECT to_character_id AS id FROM character_relationships
    ) GROUP BY id
  `).all();
  const userRels = db.prepare(
    'SELECT character_id, affinity, is_oath FROM user_relationships'
  ).all();

  const lastMap = new Map();
  for (const row of lastByConv) {
    if (!lastMap.has(row.conversation_id)) lastMap.set(row.conversation_id, []);
    lastMap.get(row.conversation_id).push(row);
  }
  const countMap = new Map(countsByConv.map(r => [r.conversation_id, r.c]));
  const relMap = new Map(relCounts.map(r => [r.id, r.relationship_count]));
  const userRelMap = new Map(userRels.map(r => [r.character_id, r]));

  const enriched = characters.map(c => {
    const convId = `char_${c.id}`;
    const parts = normalizePrivateReplyRows(lastMap.get(convId) || [], c.display_name);
    const tail = parts.find(row => row.id === row.latest_id);
    const last = isEventShareCard(tail) ? parts.findLast(row => !isEventShareCard(row)) : tail;
    const userRel = userRelMap.get(c.id);
    return {
      ...c,
      life_tracks_available: available,
      last_message: last ? previewText(last) : null,
      last_dialogue: last?.speaker === 'narrator'
        ? parts.findLast(row => row.speaker !== 'narrator' && row.content)?.content.slice(0, 80) || ''
        : last && previewText(last),
      last_message_at: last?.created_at ? last.created_at.replace(' ', 'T') + '.000Z' : null,
      message_count: countMap.get(convId) || 0,
      relationship_count: relMap.get(c.id) || 0,
      affinity: userRel?.affinity ?? 50,
      is_oath: userRel?.is_oath ?? 0,
    };
  });

  // 按最近消息时间排序（有消息的在前）
  enriched.sort((a, b) => {
    if (!a.last_message_at && !b.last_message_at) return a.id - b.id;
    if (!a.last_message_at) return 1;
    if (!b.last_message_at) return -1;
    return new Date(b.last_message_at) - new Date(a.last_message_at);
  });

  res.json({ characters: enriched });
});

// POST /api/characters — 创建角色
router.post('/', (req, res) => {
  const db = getDb();
  const { name, display_name, base_prompt, emotion_baseline, moments_disabled, proactive_disabled, events_disabled } = req.body;
  if (!name || !base_prompt) return res.status(400).json({ error: 'name and base_prompt are required' });

  const emotion = emotion_baseline ? (typeof emotion_baseline === 'string' ? emotion_baseline : JSON.stringify(emotion_baseline)) : '{"valence":0.5,"arousal":0.5,"dominance":0.5}';

  try {
    const shortPrompt = cropPersonalityForEmotion(base_prompt, display_name || name);
    // 后台结果只能确认一次。版本检查、唯一名称校验与消费招募结果在同一次同步写入中完成。
    const create = () => {
      const ref = req.body.recruitment;
      if (ref) {
        const task = readRecruitment(ref, true);
        if (task.status !== 'ready' || !task.checkpoint?.draft) throw Object.assign(new Error('没有可确认的角色卡'), { status: 409 });
      }
      const result = db.prepare(`INSERT INTO characters (name, display_name, base_prompt, short_prompt, emotion_baseline, moments_disabled, proactive_disabled, events_disabled) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(name, display_name || name, base_prompt, shortPrompt, emotion, moments_disabled !== undefined ? (moments_disabled ? 1 : 0) : 0, proactive_disabled !== undefined ? (proactive_disabled ? 1 : 0) : 0, events_disabled !== undefined ? (events_disabled ? 1 : 0) : 0);
      if (ref) discardEditTask(ref.id, ref.token);
      return result.lastInsertRowid;
    };
    const newCharId = req.body.recruitment ? db.transaction(create).immediate() : create();
    res.status(201).json({ id: newCharId, name, display_name });
    refreshCharSearch();

    // 异步选择手写字体（不阻塞响应）
    assignFontForNewCharacter(newCharId, base_prompt).catch(err =>
      console.warn(`[char] font assignment failed for "${display_name}":`, err.message)
    );

    // 异步生成日程模板（不阻塞响应）
    const newCharDisplayName = display_name || name;
    if (config.features.schedule !== false) {
      setTimeout(async () => {
        try {
          const character = db.prepare('SELECT id, display_name, base_prompt FROM characters WHERE id = ?').get(newCharId);
          if (character) {
            const generated = await generateSchedule(character);
            assignNextRefreshTime(newCharId);
            snapshotTodaySchedule(newCharId, false, generated.lifeDraft);
            syncSleepingState(newCharId);
            invalidateScheduleCache(newCharId);
            console.log(`[char] Schedule generated for new character "${newCharDisplayName}"`);
          }
        } catch (err) {
          console.error(`[char] Schedule generation failed for "${newCharDisplayName}":`, err.message);
        }
      }, 3000).unref(); // 3 秒延迟，等角色稳定后再生成
    }

    // 创建成功后，30~60 秒内发起一次主动聊天（除非角色禁用了主动聊天）
    if (!(proactive_disabled && (proactive_disabled === 1 || proactive_disabled === '1'))) {
      const delayMs = 30_000 + Math.floor(Math.random() * 30_000); // 30~60s
      setTimeout(() => {
        forceProactiveNow(newCharId, { automatic: true }).then((r) => {
          if (r) {
            console.log(`[char] proactive greeting sent for new character "${display_name}" (id=${newCharId})`);
          } else {
            console.log(`[char] proactive greeting skipped for "${display_name}" (id=${newCharId}): not eligible`);
          }
        }).catch((err) => {
          console.error(`[char] proactive greeting error for "${display_name}":`, err.message);
        });
      }, delayMs).unref();
    }

    // 异步优化 short_prompt（不阻塞响应）
    setImmediate(async () => {
      try {
        const optimized = await generateShortPromptWithLLM(base_prompt, display_name || name, name);
        db.prepare('UPDATE characters SET short_prompt = ? WHERE id = ? AND base_prompt = ?').run(optimized, newCharId, base_prompt);
        console.log(`[char] short_prompt LLM-optimized for "${display_name || name}" (id=${newCharId})`);
        runShortPromptMigration();
      } catch (err) {
        console.warn(`[char] short_prompt LLM optimization failed for "${display_name || name}":`, err.message);
      }
    });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ error: err.message });
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: `"${name}" already exists` });
    throw err;
  }
});

// POST /api/characters/migrate-short-prompts — 手动触发全表扫描迁移
router.post('/migrate-short-prompts', (_req, res) => {
  const result = runShortPromptMigration();
  res.json(result);
});

// GET /api/characters/migrate-short-prompts — 查询迁移状态
router.get('/migrate-short-prompts', (_req, res) => {
  res.json(getMigrationStatus());
});

// ── 立绘姿势风格（普通 / 张力！）—— system_settings 全局持久化 ──
// 必须注册在 put('/:id') 之前，避免被参数路由吞掉
const STANDING_MODE_KEY = 'standing_prompt_mode';

// GET /api/characters/standing-mode — 当前立绘风格（缺省 normal）
router.get('/standing-mode', (_req, res) => {
  const mode = getSetting(STANDING_MODE_KEY) === 'dynamic' ? 'dynamic' : 'normal';
  res.json({ mode });
});

// PUT /api/characters/standing-mode — 切换立绘风格
router.put('/standing-mode', (req, res) => {
  const mode = req.body?.mode;
  if (!STANDING_PROMPT_MODES.includes(mode)) {
    return res.status(400).json({ error: 'mode must be normal or dynamic' });
  }
  setSetting(STANDING_MODE_KEY, mode);
  res.json({ ok: true, mode });
});

// ── 角色文件夹（单层分类）──
// 一个角色只属于一个文件夹，folder_id 为 NULL = 未分类。删除文件夹只解绑成员，不删角色。

// 文件夹名校验：非空、最长 20 字
const FOLDER_NAME_MAX = 20;
function normalizeFolderName(raw) {
  const name = String(raw ?? '').trim();
  if (!name) return { error: '文件夹名称不能为空' };
  if (name.length > FOLDER_NAME_MAX) return { error: `文件夹名称最多 ${FOLDER_NAME_MAX} 个字` };
  return { name };
}

// GET /api/characters/folders — 文件夹列表（含成员数量）＋未分类数量
router.get('/folders', (req, res) => {
  const db = getDb();
  const folders = db.prepare(`
    SELECT f.id, f.name, f.sort_order, COUNT(c.id) AS count
    FROM character_folders f
    LEFT JOIN characters c ON c.folder_id = f.id
    GROUP BY f.id
    ORDER BY f.sort_order ASC, f.id ASC
  `).all();
  const { n } = db.prepare('SELECT COUNT(*) AS n FROM characters WHERE folder_id IS NULL').get();
  res.json({ folders, uncategorized: n || 0 });
});

// POST /api/characters/folders — 新建文件夹
router.post('/folders', (req, res) => {
  const db = getDb();
  const { name, error } = normalizeFolderName(req.body?.name);
  if (error) return res.status(400).json({ error });
  if (db.prepare('SELECT id FROM character_folders WHERE name = ?').get(name)) {
    return res.status(409).json({ error: '已存在同名文件夹' });
  }
  const { next } = db.prepare('SELECT COALESCE(MAX(sort_order), 0) + 1 AS next FROM character_folders').get();
  const r = db.prepare('INSERT INTO character_folders (name, sort_order) VALUES (?, ?)').run(name, next);
  res.status(201).json({ id: r.lastInsertRowid, name, sort_order: next, count: 0 });
});

// PUT /api/characters/folders/reorder — 重排文件夹顺序（拖拽排序）
// 注意：必须注册在下面的 '/folders/:id' 之前，否则 'reorder' 会被当成 id 匹配掉。
router.put('/folders/reorder', (req, res) => {
  const db = getDb();
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.map(n => parseInt(n, 10)) : null;
  if (!ids || !ids.length || ids.some(n => !Number.isInteger(n))) {
    return res.status(400).json({ error: 'ids 必须是文件夹 id 数组' });
  }
  // 只接受真实存在的文件夹，且以库里的现状为准做交集，防止前端传了脏数据把 sort_order 写乱
  const existing = db.prepare('SELECT id FROM character_folders').all().map(r => r.id);
  const existingSet = new Set(existing);
  const ordered = ids.filter(id => existingSet.has(id));
  if (!ordered.length) return res.status(400).json({ error: '没有有效的文件夹 id' });
  // 没被前端列到的文件夹保留在末尾，保持相对顺序（避免漏传导致它们乱序）
  for (const id of existing) if (!ordered.includes(id)) ordered.push(id);

  const stmt = db.prepare('UPDATE character_folders SET sort_order = ? WHERE id = ?');
  const tx = db.transaction(() => {
    ordered.forEach((id, i) => stmt.run(i + 1, id));
  });
  tx();
  res.json({ ok: true, order: ordered });
});

// PUT /api/characters/folders/:id — 重命名文件夹
router.put('/folders/:id', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: 'invalid folder id' });
  if (!db.prepare('SELECT id FROM character_folders WHERE id = ?').get(id)) {
    return res.status(404).json({ error: '文件夹不存在' });
  }
  const { name, error } = normalizeFolderName(req.body?.name);
  if (error) return res.status(400).json({ error });
  if (db.prepare('SELECT id FROM character_folders WHERE name = ? AND id != ?').get(name, id)) {
    return res.status(409).json({ error: '已存在同名文件夹' });
  }
  db.prepare('UPDATE character_folders SET name = ? WHERE id = ?').run(name, id);
  res.json({ ok: true, id, name });
});

// DELETE /api/characters/folders/:id — 删除文件夹（成员回到未分类）
router.delete('/folders/:id', (req, res) => {
  const db = getDb();
  const id = parseInt(req.params.id, 10);
  if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: 'invalid folder id' });
  if (!db.prepare('SELECT id FROM character_folders WHERE id = ?').get(id)) {
    return res.status(404).json({ error: '文件夹不存在' });
  }
  const tx = db.transaction((fid) => {
    db.prepare('UPDATE characters SET folder_id = NULL WHERE folder_id = ?').run(fid);
    db.prepare('DELETE FROM character_folders WHERE id = ?').run(fid);
  });
  tx(id);
  res.json({ ok: true });
});

// PUT /api/characters/:id/folder — 把角色移入文件夹（folder_id 传 null 表示移回未分类）
router.put('/:id/folder', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  const raw = req.body?.folder_id;
  let folderId = null;
  if (raw !== null && raw !== undefined && raw !== '') {
    folderId = parseInt(raw, 10);
    if (!Number.isSafeInteger(folderId) || folderId <= 0) return res.status(400).json({ error: 'invalid folder id' });
    if (!db.prepare('SELECT id FROM character_folders WHERE id = ?').get(folderId)) {
      return res.status(404).json({ error: '文件夹不存在' });
    }
  }
  db.prepare('UPDATE characters SET folder_id = ? WHERE id = ?').run(folderId, req.params.id);
  res.json({ ok: true, folder_id: folderId });
});

// ── 角色置顶 ──
// 必须注册在 put('/:id') 之前，避免被参数路由吞掉

// PUT /api/characters/:id/pin — 设置角色置顶状态
router.put('/:id/pin', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  // 幂等的「设置为」而非 toggle：前端每次显式传目标值，避免两端状态打架
  const { pinned } = req.body || {};
  const val = pinned ? 1 : 0;
  db.prepare('UPDATE characters SET pinned = ? WHERE id = ?').run(val, req.params.id);
  res.json({ ok: true, pinned: val });
});

// 按正文结算时间计数，预告和后补的照片不重复提醒。酒馆无需拉取整页手账。
const LIFE_SEEN = 'last_life_tracks_seen_ms';
function lifeUnread(db, now) {
  return db.prepare(`SELECT COUNT(*) AS count, MAX(settled_ms) AS latest
    FROM life_steps WHERE status='settled' AND end_ms<=? AND settled_ms>? AND settled_ms<=?`)
    .get(now, Number(getSetting(LIFE_SEEN)) || 0, now);
}

router.get('/life-tracks/unread-count', (_req, res) => {
  const { count } = lifeUnread(getDb(), Date.now());
  res.json({ count });
});

router.post('/life-tracks/mark-read', (req, res) => {
  const through = req.body?.through;
  if (!Number.isSafeInteger(through) || through <= 0 || through > Date.now()) {
    return res.status(400).json({ error: '无效的手账阅读时间' });
  }
  // 使用「大家」返回的结算时间。迟到的确认不能覆盖新记录或让已读时间倒退。
  if (through > (Number(getSetting(LIFE_SEEN)) || 0)) {
    setSetting(LIFE_SEEN, through);
    broadcast('life_tracks_changed', { readThrough: through });
  }
  res.json({ ok: true });
});

router.get('/life-tracks', (req, res) => {
  const id = req.query.character_id === undefined ? null : Number(req.query.character_id);
  const { before, since, month, through } = req.query;
  const validMonth = month === 'latest' ? id !== null : typeof month === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(month);
  if ((id !== null && (!Number.isSafeInteger(id) || id <= 0)) ||
      (month !== undefined && (!validMonth || before || through)) ||
      (through !== undefined && (typeof through !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(through))) ||
      (since !== undefined && (!id || typeof since !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(since))) ||
      (before !== undefined && (typeof before !== 'string' || !/^\d{1,15}\.\d{1,15}$/.test(before)))) {
    return res.status(400).json({ error: '角色或时间范围无效' });
  }
  const db = getDb(), now = new Date();
  const page = month ? journalMonth(db, id, month, now, since) : timeline(db, id, before, now, since, through);
  if (id === null && !before && !through) page.unreadThrough = lifeUnread(db, now.getTime()).latest;
  res.json(page);
});

router.put('/life-tracks/budget', (req, res) => {
  const limit = req.body?.limit;
  if (limit !== 0 && !LIMITS.includes(limit)) return res.status(400).json({ error: '每日记录上限无效' });
  const db = getDb();
  setLifeLimit(db, limit);
  res.json({ limit, available: lifeRunning(db) });
});

// 系统角色使用独立的 god_angel 表，不能以字符串角色 ID 访问此入口。
router.put('/:id/life-tracks', (req, res) => {
  const id = Number(req.params.id);
  const enabled = req.body?.enabled;
  if (!Number.isSafeInteger(id) || id <= 0 || typeof enabled !== 'boolean') {
    return res.status(400).json({ error: '角色或生活轨迹开关无效' });
  }
  const db = getDb();
  const character = db.prepare('SELECT schedule_enabled FROM characters WHERE id=?').get(id);
  if (!character) return res.status(404).json({ error: '角色不存在' });
  setLifeEnabled(db, id, enabled);
  const available = lifeRunning(db);
  const paused = enabled && (!available || character.schedule_enabled === 0);
  res.json({ enabled, available, paused, today: enabled && !paused ? lifeAvailability(db, id) : null });
});

// PUT /api/characters/:id/schedule-enabled — 开关该角色的日程生成
//
// 关闭后，replyQueueScheduler 的日程刷新不再挑中它（那条查询本就按 schedule_enabled 过滤），
// 于是省下每次刷新的 LLM 调用。已生成的 schedule_templates 会被保留，
// snapshotTodaySchedule 仍能把模板铺成每天的 daily_schedules ——
// 角色照旧按既有日程活动，只是内容不再变化（省 token 又不丢体验）。
// 睡眠同步已与这个开关解耦（见 scheduleManager），所以不用手动改 is_sleeping。
router.put('/:id/schedule-enabled', (req, res) => {
  const db = getDb();
  const characterId = parseInt(req.params.id, 10);
  const char = db.prepare('SELECT id, display_name FROM characters WHERE id = ?').get(characterId);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const enabled = req.body?.enabled ? 1 : 0;
  if (enabled) {
    // 重新开启：刷新时间置空，后台会优先挑中它，尽快生成一次
    db.prepare('UPDATE characters SET schedule_enabled = 1, next_schedule_refresh_at = NULL WHERE id = ?')
      .run(characterId);
  } else {
    db.prepare('UPDATE characters SET schedule_enabled = 0, next_schedule_refresh_at = NULL WHERE id = ?')
      .run(characterId);
    pauseLife(db, characterId);
    // 顺手对齐一次睡眠状态（此刻可能刚好处在入睡/起床边界）
    syncSleepingState(characterId);
  }
  invalidateScheduleCache(characterId);
  console.log(`[char] Schedule generation ${enabled ? 'enabled' : 'disabled'} for ${char.display_name}`);
  res.json({ ok: true, schedule_enabled: enabled });
});

// POST /api/characters/schedule-enabled-all — 批量开关全体角色的日程生成
// 「全量省 token」入口：一次把所有角色排期清空／恢复，不必逐个点。
// 恢复时只重排那些被关掉的（schedule_enabled = 0），已经开着的角色不受打扰。
router.post('/schedule-enabled-all', (req, res) => {
  const db = getDb();
  const enabled = req.body?.enabled ? 1 : 0;
  const r = enabled
    ? db.prepare(`UPDATE characters SET schedule_enabled = 1, next_schedule_refresh_at = NULL
                  WHERE schedule_enabled = 0`).run()
    : db.prepare(`UPDATE characters SET schedule_enabled = 0, next_schedule_refresh_at = NULL
                  WHERE schedule_enabled = 1 OR schedule_enabled IS NULL`).run();
  if (!enabled) pauseAllLife(db);
  console.log(`[char] Schedule generation ${enabled ? 'enabled' : 'disabled'} for ${r.changes} character(s)`);
  res.json({ ok: true, schedule_enabled: enabled, changed: r.changes });
});

// PUT /api/characters/:id — 更新角色
router.put('/:id', (req, res) => {
  const db = getDb();
  const { name, display_name, base_prompt, emotion_baseline, avatar_path, chat_bg_path, moments_disabled, proactive_disabled, events_disabled, custom_workflow, loras, artist_override } = req.body;
  const updates = [], params = [];
  if (name !== undefined) { updates.push('name = ?'); params.push(name); }
  if (display_name !== undefined) {
    // Only invalidate generated translations when the source name actually changes.
    updates.push("translated_names = CASE WHEN display_name = ? THEN translated_names ELSE '{}' END", 'display_name = ?');
    params.push(display_name, display_name);
  }
  // 纯外观修改判定：short_prompt（裁剪/LLM 浓缩）与日程模板人格都只取「## 你的外观」
  // 之前的文本，标题前正文与角色名都未变时，跳过重裁/重优化与日程重生成标记
  let appearanceOnlyEdit = false;
  if (base_prompt !== undefined) {
    updates.push('base_prompt = ?'); params.push(base_prompt);
    const charForCrop = db.prepare('SELECT display_name, name, base_prompt FROM characters WHERE id = ?').get(req.params.id);
    // 改名会替换 short_prompt 中的「你」，视作人格变更；前端保存时总是携带 name/display_name，需与库中旧值比对
    const renamed = (name !== undefined && name !== charForCrop?.name)
      || (display_name !== undefined && display_name !== charForCrop?.display_name);
    appearanceOnlyEdit = !renamed && isAppearanceOnlyPromptChange(charForCrop?.base_prompt, base_prompt);
    if (!appearanceOnlyEdit) {
      // 获取角色名用于人格裁剪：优先请求体中的 display_name，否则从 DB 查
      const cropName = display_name || charForCrop?.display_name || charForCrop?.name || 'assistant';
      updates.push('short_prompt = ?'); params.push(cropPersonalityForEmotion(base_prompt, cropName));
    }
  }
  if (base_prompt===undefined && (display_name!==undefined || name!==undefined)) {
    const current=db.prepare('SELECT name,display_name,base_prompt FROM characters WHERE id=?').get(req.params.id);
    if (current && ((display_name!==undefined && display_name!==current.display_name)||(name!==undefined && name!==current.name))) {
      updates.push('short_prompt = ?');
      params.push(cropPersonalityForEmotion(current.base_prompt,display_name||current.display_name||name||current.name));
    }
  }
  if (emotion_baseline !== undefined) { updates.push('emotion_baseline = ?'); params.push(typeof emotion_baseline === 'string' ? emotion_baseline : JSON.stringify(emotion_baseline)); }
  if (avatar_path !== undefined) { updates.push('avatar_path = ?'); params.push(avatar_path || null); }
  if (chat_bg_path !== undefined) { updates.push('chat_bg_path = ?'); params.push(chat_bg_path || null); }

  if (moments_disabled !== undefined) { updates.push('moments_disabled = ?'); params.push(moments_disabled ? 1 : 0); }
  if (proactive_disabled !== undefined) { updates.push('proactive_disabled = ?'); params.push(proactive_disabled ? 1 : 0); }
  if (events_disabled !== undefined) { updates.push('events_disabled = ?'); params.push(events_disabled ? 1 : 0); }
  if (custom_workflow !== undefined) { updates.push('custom_workflow = ?'); params.push(custom_workflow || null); }
  if (loras !== undefined) { updates.push('loras = ?'); params.push(Array.isArray(loras) ? JSON.stringify(loras) : (loras || '[]')); }
  if (artist_override !== undefined) { updates.push('artist_override = ?'); params.push(typeof artist_override === 'string' ? artist_override.trim() : null); }
  if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' });
  params.push(req.params.id);
  db.prepare(`UPDATE characters SET ${updates.join(', ')} WHERE id = ?`).run(...params);

  // 托管影子档案（character_managed=1）只是角色卡在小镇里的投影、没有独立演化：
  // 角色卡改了人格就跟着改，避免小镇侧一直用建档时那份旧快照（普通居民档案不动）。
  if (base_prompt !== undefined) {
    const fresh = db.prepare('SELECT base_prompt, short_prompt FROM characters WHERE id = ?').get(parseInt(req.params.id, 10));
    db.prepare(`UPDATE town_npcs SET persona = ?, brief = ?
      WHERE character_id = ? AND COALESCE(character_managed, 0) = 1`)
      .run(fresh?.base_prompt || '', fresh?.short_prompt || '', parseInt(req.params.id, 10));
  }

  // 如果更新了 base_prompt（非纯外观修改，日程人格只取外观段之前），标记日程模板需要重新生成
  if (base_prompt !== undefined && !appearanceOnlyEdit && config.features.schedule !== false) {
    const charId = parseInt(req.params.id, 10);
    // 将 version 设为 0，下次查看日程时触发重新生成
    db.prepare('UPDATE schedule_templates SET version = 0 WHERE character_id = ?').run(charId);
    pauseLife(db, charId);
    invalidateScheduleCache(charId);
    console.log(`[char] Schedule marked for regeneration (char ${charId}: base_prompt changed)`);
  }

  res.json({ ok: true });
  refreshCharSearch();

  // 若 base_prompt 变更（非纯外观修改，LLM 浓缩明确排除外观描写），异步优化 short_prompt
  if (base_prompt !== undefined && !appearanceOnlyEdit) {
    const charId = parseInt(req.params.id, 10);
    setImmediate(async () => {
      try {
        const char = db.prepare('SELECT display_name, name, base_prompt FROM characters WHERE id = ?').get(charId);
        if (!char) return;
        const optimized = await generateShortPromptWithLLM(char.base_prompt, char.display_name || char.name, char.name);
        const current=db.prepare('SELECT name,display_name,base_prompt FROM characters WHERE id=?').get(charId);
        if (!current || current.name!==char.name || current.display_name!==char.display_name || current.base_prompt!==char.base_prompt) return;
        db.prepare('UPDATE characters SET short_prompt = ? WHERE id = ?').run(optimized, charId);
        console.log(`[char] short_prompt LLM-optimized for "${char.display_name || char.name}" (id=${charId})`);
        runShortPromptMigration();
      } catch (err) {
        console.warn(`[char] short_prompt LLM optimization failed for char ${charId}:`, err.message);
      }
    });
  }
});

// POST /api/characters/:id/avatar — 上传裁剪后的头像（base64 png）
router.post('/:id/avatar', (req, res) => {
  const db = getDb();
  // :id 会被拼进头像文件名，必须先归一化为正整数，防止 %2F 编码绕过造成目录穿越
  const avatarCharId = parseInt(req.params.id, 10);
  if (!Number.isSafeInteger(avatarCharId) || avatarCharId <= 0) {
    return res.status(400).json({ error: 'invalid character id' });
  }
  const char = db.prepare('SELECT id, avatar_path FROM characters WHERE id = ?').get(avatarCharId);
  if (char && req.body?.expected !== undefined && (char.avatar_path || null) !== req.body.expected) {
    return res.status(409).json({ error: '头像已经更换，请重新选择图片' });
  }
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const { base64 } = req.body;
  // null / 空字符串 = 删除头像
  if (!base64) {
    const old = db.prepare('SELECT avatar_path FROM characters WHERE id = ?').get(req.params.id);
    if (old?.avatar_path) {
      const __filename2 = fileURLToPath(import.meta.url);
      const projectRoot2 = path.dirname(path.dirname(path.dirname(__filename2)));
      const oldPath = path.join(projectRoot2, 'data', 'avatars', path.basename(old.avatar_path));
      try { if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath); } catch {}
    }
    db.prepare('UPDATE characters SET avatar_path = NULL WHERE id = ?').run(req.params.id);
    return res.json({ ok: true, avatar_path: null });
  }

  const __filename = fileURLToPath(import.meta.url);
  const projectRoot = path.dirname(path.dirname(path.dirname(__filename)));
  const avatarsDir = path.join(projectRoot, 'data', 'avatars');
  fs.mkdirSync(avatarsDir, { recursive: true });

  const filename = `avatar_${avatarCharId}_${Date.now()}.png`;
  const filePath = path.join(avatarsDir, filename);
  const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');
  fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));

  // 如果有旧头像，删除
  const old = db.prepare('SELECT avatar_path FROM characters WHERE id = ?').get(req.params.id);
  if (old?.avatar_path) {
    const oldPath = path.join(avatarsDir, path.basename(old.avatar_path));
    try { if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath); } catch {}
  }

  const avatarPath = `/avatars/${filename}`;
  db.prepare('UPDATE characters SET avatar_path = ? WHERE id = ?').run(avatarPath, req.params.id);
  res.json({ ok: true, avatar_path: avatarPath });
});

// GET /api/characters/:id/recent-images — 该角色全部渠道的图片（按新到旧、URL 去重；供头像/立绘选取）
// 渠道聚合逻辑收口在 services/characterImages.js（相册按角色筛选共用同一口径）；
// 磁盘上已不存在的 URL 一并过滤（重生成会替换删除旧文件，但 image_tasks 里的旧 URL 仍会返回，前端会 404）
router.get('/:id/recent-images', (req, res) => {
  const urls = collectCharacterImageUrls(req.params.id).filter(u => imageUrlExists(u));
  res.json({ images: urls });
});

// GET /api/characters/:id/reaction-assets — 角色通知需要的素材（只读，不触发生成）
// 仅返回该角色「启用中表情包配置单」里已完成的图片，供前端按情绪语义挑选；
// 表情类别可被用户改名 / 删除、图片也可能已被清理，因此前端必须能回退到头像 → 首字占位。
router.get('/:id/reaction-assets', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id, display_name, name, avatar_path FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const rows = db.prepare(`
    SELECT ce.emoji_key, ce.image_path
    FROM character_emojis ce
    JOIN emoji_sets es ON es.id = ce.set_id AND es.is_active = 1
    WHERE ce.character_id = ? AND ce.status = 'done' AND ce.image_path IS NOT NULL
    ORDER BY ce.id
  `).all(char.id);

  res.json({
    characterId: char.id,
    display_name: char.display_name || char.name || '角色',
    avatar_url: char.avatar_path || null,
    // 语义标记由 emojiService 统一映射（类别可被改名 / 删除，映射不到时前端回退头像）
    emojis: rows
      .filter(row => !!row.image_path)
      .map(row => ({ key: row.emoji_key, marker: pickReactionMarker(row.emoji_key), url: row.image_path })),
  });
});

// DELETE /api/characters/:id — 删除角色并清理所有关联数据
router.delete('/:id', async (req, res, next) => {
  const { removeCharacterNpcProfile } = await import('../services/town/townService.js');
  const db = getDb();
  const char = db.prepare('SELECT id, avatar_path FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  if (!db.prepare('SELECT 1 FROM characters WHERE id <> ? LIMIT 1').get(char.id)) {
    return res.status(400).json({ error: '酒馆至少需要保留一位角色' });
  }
  if (getActivePrivateChat(char.id)) return res.status(409).json({ error: '角色正在回复，请稍后再删除' });

  const conversationId = `char_${char.id}`;

  const cleanupMessages = () => {
    // 1. 清理聊天消息（FTS5 通过 trigger 自动同步）
    db.prepare(`DELETE FROM messages WHERE conversation_id = ?`).run(conversationId);
    db.prepare(`DELETE FROM raw_messages WHERE conversation_id = ?`).run(conversationId);
  };

  try {
    // ── FK 依赖顺序：先删引用 messages 的表，再删 messages 本身 ──
    // memory_fragments.source_msg_id → messages.id
    // emotion_snapshots.after_msg_id → messages.id
    // user_portraits.source_msg_id → messages.id

    // 1. 清理引用 messages 的系统数据（必须在 DELETE messages 之前）
    clearConversationMemories(conversationId);
    db.prepare(`DELETE FROM emotion_snapshots WHERE conversation_id = ?`).run(conversationId);
    db.prepare(`DELETE FROM rolling_summaries WHERE conversation_id = ?`).run(conversationId);

    db.transaction(() => {
      clearPrivateImageTurns(db, conversationId);
      db.prepare('DELETE FROM image_tasks WHERE conversation_id=?').run(conversationId);
    })();
    // user_portraits 也引用 messages，先清理掉避免 FK 冲突
    db.prepare(`DELETE FROM user_portraits WHERE character_id = ?`).run(char.id);

    // 清理 ChromaDB（异步，不阻塞）
    deleteByConversation(conversationId).then(
      n => { if (n > 0) console.log(`[characters] chroma deleted ${n} vectors for ${conversationId}`); },
      err => console.error(`[characters] chroma cleanup failed for ${conversationId}:`, err.message)
    );

    // 2. 清理朋友圈（FK → moment_posts.id，FK → characters.id）
    db.prepare(`DELETE FROM moment_likes WHERE post_id IN (SELECT id FROM moment_posts WHERE character_id = ?)`).run(char.id);
    db.prepare(`DELETE FROM moment_comments WHERE post_id IN (SELECT id FROM moment_posts WHERE character_id = ?)`).run(char.id);
    db.prepare(`DELETE FROM moment_comments WHERE author_type = 'character' AND author_id = ?`).run(char.id);
    db.prepare(`DELETE FROM moment_posts WHERE character_id = ?`).run(char.id);

    // 3. 只清理上传的头像，默认助手的静态头像不属于用户文件。
    if (char.avatar_path?.startsWith('/avatars/')) {
      const __filename = fileURLToPath(import.meta.url);
      const projectRoot = path.dirname(path.dirname(path.dirname(__filename)));
      const avatarFile = path.join(projectRoot, 'data', 'avatars', path.basename(char.avatar_path));
      try { if (fs.existsSync(avatarFile)) fs.unlinkSync(avatarFile); } catch (e) {}
    }

    // 4. 删除角色（CASCADE 自动清理 character_relationships / user_relationships / character_events / event_history）
    clearImageJudgeCounter(char.id);
    // 角色的托管居民档案一并删除（影子档案不留在镇上）；普通居民档案不受影响
    removeCharacterNpcProfile(char.id);
    db.prepare(`DELETE FROM characters WHERE id = ?`).run(char.id);
    db.prepare('DELETE FROM wardrobe_candidates WHERE character_key = ?').run(String(char.id));

    // 5. 最后删聊天消息（此时已无 FK 引用 messages，FTS5 通过 trigger 自动同步）
    cleanupMessages();
    forgetPrivateChatReplays(char.id);

    res.json({ ok: true });
    refreshCharSearch();
  } catch (err) {
    if (err.code === 'SQLITE_CORRUPT_VTAB') {
      console.warn('[characters] FTS5 corrupted during delete, repairing...');
      try {
        repairFtsIndex();
        cleanupMessages();
        res.json({ ok: true });
        refreshCharSearch();
      } catch (retryErr) {
        console.error('[characters] retry after FTS repair failed:', retryErr.message);
        return next(retryErr);
      }
    } else {
      console.error(`[characters] delete character ${char.id} failed:`, err.message);
      return next(err);
    }
  }

});

// POST /api/characters/generate — AI 扩写角色人格
// Body: { description: "芙宁娜|芙宁娜（原神）|原神游戏里的芙宁娜" }
// Body: { description: "...", save: false } — 预览模式：只生成不入库，由前端确认后再调 POST /api/characters 入库
// 默认 save=true，返回生成的完整角色数据，同时写入数据库
router.post('/generate', async (req, res) => {
  const { description, save, searchContext: cachedSearchContext = '' } = req.body;
  const shouldSave = save !== false; // 默认 true，显式传 false 才跳过入库
  if (!description || typeof description !== 'string' || !description.trim()) {
    return res.status(400).json({ error: '请填写角色名或角色设定' });
  }
  if (typeof cachedSearchContext !== 'string') {
    return res.status(400).json({ error: 'searchContext 必须是字符串' });
  }

  const stream = !shouldSave && req.accepts(['json', 'text/event-stream']) === 'text/event-stream';
  const send = stream ? openPersonaEventStream(res) : null;
  const controller = stream ? new AbortController() : null;
  if (controller) res.once('close', () => controller.abort());
  try {
    const { displayName, charName, emotionBaseline, basePrompt, searchFound, searchContext, source, referenceImage, referenceImageInfo } = await runPersonaGeneration({
      description,
      cachedSearchContext,
      ...(send && { signal: controller.signal, onStage: (stage, details) => send('stage', { stage, source: details?.source }) }),
    });

    const db = getDb();

    if (shouldSave) {
      // 直接写入数据库
      const insertResult = db.prepare(
        `INSERT INTO characters (name, display_name, base_prompt, short_prompt, emotion_baseline, moments_disabled) VALUES (?, ?, ?, ?, ?, 0)`
      ).run(charName, displayName, basePrompt, cropPersonalityForEmotion(basePrompt, displayName), emotionBaseline);

      const generatedCharId = insertResult.lastInsertRowid;

      console.log(`[characters] AI-generated: "${displayName}" (${charName}) — saved`);

      // 异步选择手写字体
      assignFontForNewCharacter(generatedCharId, basePrompt).catch(err =>
        console.warn(`[characters] font assignment failed for "${displayName}":`, err.message)
      );

      res.status(201).json({
        id: generatedCharId,
        name: charName,
        display_name: displayName,
        base_prompt: basePrompt,
        emotion_baseline: emotionBaseline,
        search_found: searchFound,
        search_context: searchContext,
        source,
        reference_image: referenceImage,
        reference_image_info: referenceImageInfo,
      });
      refreshCharSearch();

      // 异步优化 short_prompt（不阻塞响应）
      setImmediate(async () => {
        try {
          const optimized = await generateShortPromptWithLLM(basePrompt, displayName, charName);
          db.prepare('UPDATE characters SET short_prompt = ? WHERE id = ? AND base_prompt = ?').run(optimized, generatedCharId, basePrompt);
          console.log(`[characters] short_prompt LLM-optimized for "${displayName}" (id=${generatedCharId})`);
          runShortPromptMigration();
        } catch (err) {
          console.warn(`[characters] short_prompt LLM optimization failed for "${displayName}":`, err.message);
        }
      });

      // 异步生成日程
      if (config.features.schedule !== false) {
        setTimeout(async () => {
          try {
            const char = db.prepare('SELECT id, display_name, base_prompt FROM characters WHERE id = ?').get(generatedCharId);
            if (char) {
              const generated = await generateSchedule(char);
              assignNextRefreshTime(generatedCharId);
              snapshotTodaySchedule(generatedCharId, false, generated.lifeDraft);
              syncSleepingState(generatedCharId);
              invalidateScheduleCache(generatedCharId);
              console.log(`[characters] Schedule generated for AI character "${displayName}"`);
            }
          } catch (err) {
            console.error(`[characters] Schedule generation failed for "${displayName}":`, err.message);
          }
        }, 3000).unref();
      }
    } else {
      // 预览模式：不入库，返回生成数据
      console.log(`[characters] AI-generated preview: "${displayName}" (${charName}) — not saved`);
      const draft = {
        name: charName,
        display_name: displayName,
        base_prompt: basePrompt,
        emotion_baseline: emotionBaseline,
        search_found: searchFound,
        search_context: searchContext,
        source,
        reference_image: referenceImage,
        reference_image_info: referenceImageInfo,
      };
      if (send) { send('result', draft); res.end(); }
      else res.json(draft);
    }
  } catch (err) {
    if (res.destroyed) return;
    console.error('[characters] generate failed:', err.message);
    const data = { error: '生成失败: ' + err.message };
    if (send) { send('error', data); res.end(); }
    else res.status(500).json(data);
  }
});

// ── 酒馆角色卡导入 ──────────────────────────────────────────
// 从 PNG 文件中提取 chara 文本块（tEXt / zTXt / iTXt），返回角色卡 JSON 对象
function extractCardFromPng(buffer) {
  const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 8 || !buffer.subarray(0, 8).equals(SIG)) {
    throw new Error('不是有效的 PNG 文件');
  }
  let offset = 8;
  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.subarray(offset + 4, offset + 8).toString('latin1');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd > buffer.length) break;
    const chunk = buffer.subarray(dataStart, dataEnd);

    if (type === 'tEXt' || type === 'zTXt') {
      const nul = chunk.indexOf(0);
      if (nul !== -1) {
        const keyword = chunk.subarray(0, nul).toString('latin1');
        if (keyword === 'chara') {
          let text;
          if (type === 'tEXt') {
            text = chunk.subarray(nul + 1).toString('latin1');
          } else {
            // zTXt：1 字节压缩方式（0=zlib），其后为压缩数据
            const compMethod = chunk[nul + 1];
            if (compMethod !== 0) throw new Error('不支持的 zTXt 压缩方式');
            text = zlib.inflateSync(chunk.subarray(nul + 2)).toString('latin1');
          }
          // chara 文本为 base64 编码的 JSON
          return JSON.parse(Buffer.from(text, 'base64').toString('utf8'));
        }
      }
    } else if (type === 'iTXt') {
      const nul = chunk.indexOf(0);
      if (nul !== -1) {
        const keyword = chunk.subarray(0, nul).toString('utf8');
        if (keyword === 'chara') {
          let rest = chunk.subarray(nul + 1);
          const compFlag = rest[0];
          rest = rest.subarray(2); // 跳过压缩标志 + 压缩方式
          const nul2 = rest.indexOf(0); // 语言标签结尾
          if (nul2 !== -1) {
            rest = rest.subarray(nul2 + 1);
            const nul3 = rest.indexOf(0); // 翻译关键词结尾
            if (nul3 !== -1) {
              let textBytes = rest.subarray(nul3 + 1);
              if (compFlag === 1) textBytes = zlib.inflateSync(textBytes);
              return JSON.parse(textBytes.toString('utf8'));
            }
          }
        }
      }
    }
    offset = dataEnd + 4; // 跳过 CRC
  }
  throw new Error('PNG 中未找到角色卡数据（chara 文本块）');
}

// 把酒馆角色卡（V1 顶层字段 / V2 data 字段）的全部数据整理成供人格生成器消化的原始资料文本
function cardToContextText(card) {
  const src = (card && card.data && typeof card.data === 'object') ? card.data : card;
  if (!src || typeof src !== 'object') throw new Error('角色卡格式无效');
  const out = [];
  const push = (label, v) => {
    if (v != null && String(v).trim()) out.push(`【${label}】\n${String(v).trim()}`);
  };
  push('名称', src.name || (card && card.name));
  push('角色原文', src.base_prompt);
  push('描述/设定', src.description);
  push('性格', src.personality);
  push('情境', src.scenario);
  push('开场白', src.first_mes);
  push('对话示例', src.mes_example);
  push('创作者备注', src.creator_notes);
  push('系统提示词', src.system_prompt);
  push('后记/附言', src.post_history_instructions);
  if (Array.isArray(src.tags) && src.tags.length) {
    push('标签', src.tags.map(t => String(t)).filter(Boolean).join('、'));
  }
  if (Array.isArray(src.alternate_greetings) && src.alternate_greetings.length) {
    out.push(`【备用开场白】\n${src.alternate_greetings.map((g, i) => `#${i + 1}:\n${String(g).trim()}`).join('\n\n')}`);
  }
  push('创造者', src.creator);
  push('角色版本', src.character_version);
  return out.join('\n\n');
}

// POST /api/characters/import-card — 导入酒馆角色卡（PNG 内嵌 chara 块 / JSON 卡）
// 解析后把角色卡全部资料交给邻舍自己的人格生成器整理一遍，返回预览数据（不入库，由前端确认招募）
// Body: { data: <base64 或 dataURL>, mimetype?, filename? }
function prepareCard(body) {
  const { data, mimetype, filename } = body;
  if (!data || typeof data !== 'string') {
    throw Object.assign(new Error('缺少文件数据'), { status: 400 });
  }
  const base64 = data.replace(/^data:[^;]+;base64,/, '');
  const buf = Buffer.from(base64, 'base64');
  if (buf.length === 0) throw Object.assign(new Error('文件为空'), { status: 400 });

  const looksJson = (mimetype && mimetype.includes('json'))
    || (filename && /\.json$/i.test(filename))
    || buf[0] === 0x7B; // '{'

  let card;
  if (looksJson) {
    try {
      card = JSON.parse(buf.toString('utf8'));
    } catch {
      throw Object.assign(new Error('角色卡 JSON 解析失败：文件不是有效的角色卡 JSON'), { status: 400 });
    }
  } else {
    card = extractCardFromPng(buf);
  }

  const src = (card && card.data && typeof card.data === 'object') ? card.data : card;
  const cardName = String(src.display_name || src.name || card?.name || '').trim();
  if (!cardName) throw Object.assign(new Error('角色卡缺少 name 字段'), { status: 400 });

  // 原生卡的完整新版人设已定稿，JSON 和 PNG 的 chara 元数据共用同一预览入口。
  // 保留原文中的换行、外观和生图标记。其他酒馆格式仍按第一手资料重新归纳。
  const structuredCard = [src.base_prompt, src.description].find(text => typeof text === 'string' && isNewPersonaFormat(text));
  if (structuredCard) {
    const existing = getDb().prepare('SELECT 1 FROM characters WHERE name = ?').get(src.name || cardName);
    const dbName = String(src.name || cardName);
    return { description: cardName, draft: {
      name: existing ? dbName + '_' + Date.now() : dbName, display_name: cardName,
      base_prompt: structuredCard, emotion_baseline: src.emotion_baseline,
      search_found: false, source: 'card',
    } };
  }

  const extraContext = cardToContextText(card);
  console.log(`[characters] importing card "${cardName}" (${extraContext.length} chars) → persona generator`);

  return { description: cardName, card: true, name: cardName, extraContext,
    ip: extractPersonaIp(src.base_prompt || src.description || ''), skipWebSearch: true };
}

function prepareRecruitment({ card, description, searchContext = '', referenceImage = '', referenceInfo = null }) {
  if (card) return prepareCard(card);
  if (typeof description !== 'string' || !description.trim()) throw new Error('请填写角色名或角色设定');
  if (typeof searchContext !== 'string') throw new Error('检索资料必须是文本');
  if (referenceImage) validateAppearanceImage(referenceImage);
  return { description: description.trim(), cachedSearchContext: searchContext,
    referenceImage: searchContext && referenceImage, referenceInfo: searchContext && referenceInfo };
}

// 保留原招募生成器的模型选择和思考强度。有检索正文时关闭思考，无参考原创用 medium，导入与建档用 low。
async function generateRecruitmentDraft(input, options = {}) {
  if (input.draft) return input.draft;
  const { card, referenceImage, referenceInfo, ...generation } = input;
  const result = await runPersonaGeneration({ ...generation, ...options });
  const draft = {
    name: result.charName, display_name: result.displayName, base_prompt: result.basePrompt,
    emotion_baseline: result.emotionBaseline, search_found: result.searchFound,
  };
  if (card) return { ...draft, source: 'card' };
  return { ...draft, source: result.source, search_context: result.searchContext,
    reference_image: result.referenceImage || referenceImage || '',
    reference_image_info: result.referenceImageInfo || referenceInfo || null };
}

router.post('/import-card', async (req, res) => {
  try {
    res.json(await generateRecruitmentDraft(prepareCard(req.body)));
  } catch (err) {
    console.error('[characters] import-card failed:', err.message);
    const isClientError = /角色卡|PNG|JSON|name 字段|格式|文件/.test(err.message);
    res.status(err.status || (isClientError ? 400 : 500)).json({ error: '角色卡导入失败: ' + err.message });
  }
});

const GIFT_NOTICE_LABELS = { small: '小惊喜', large: '特别准备', ring: '誓约之戒' };
// 连接断了但服务端已经送出时，重发同一个 clientGiftId 拿回第一次的结果，不会再送一份。
const recentGifts = new Map();
const RECENT_GIFT_TTL_MS = 10 * 60 * 1000;

// POST /api/characters/:id/gift — 向角色赠送礼物
// Body: { giftType: 'small' | 'large' | 'ring', giftLine?: string, clientGiftId?: string }
router.post('/:id/gift', async (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const { giftType, giftLine = '' } = req.body;
  if (!['small', 'large', 'ring'].includes(giftType)) {
    return res.status(400).json({ error: 'giftType must be "small", "large" or "ring"' });
  }
  if (typeof giftLine !== 'string') {
    return res.status(400).json({ error: 'giftLine must be a string' });
  }
  const normalizedGiftLine = giftLine.trim();
  if (normalizedGiftLine.length > 120) {
    return res.status(400).json({ error: '送出台词不能超过 120 个字符' });
  }
  const { clientGiftId } = req.body;
  if (clientGiftId !== undefined && (typeof clientGiftId !== 'string' || !/^[\w-]{8,64}$/.test(clientGiftId))) {
    return res.status(400).json({ error: 'clientGiftId is invalid' });
  }

  const now = Date.now();
  for (const [k, v] of recentGifts) if (now - v.at > RECENT_GIFT_TTL_MS) recentGifts.delete(k);
  const key = clientGiftId ? `${char.id}:${clientGiftId}` : null;
  let entry = key && recentGifts.get(key);
  if (!entry) {
    entry = { at: now, done: sendGiftOnce(db, char, giftType, normalizedGiftLine) };
    if (key) recentGifts.set(key, entry);
  }
  const [status, body] = await entry.done;
  if (key && status !== 200) recentGifts.delete(key);
  res.status(status).json(body);
});

async function sendGiftOnce(db, char, giftType, normalizedGiftLine) {
  try {
    const userName = getUserImageName();
    const result = await giveGift(char.id, giftType, char, userName, normalizedGiftLine);

    if (!result.success) {
      return [409, {
        error: result.message,
        cooldownRemaining: result.cooldownRemaining,
        cooldowns: getGiftCooldowns(),
      }];
    }

    // 先写入文字消息，异步生图完成后补图片
    const conversationId = `char_${char.id}`;
    const giftMsgId = db.prepare(
      `INSERT INTO messages (conversation_id, raw_id, role, content, images, seq, gift_type) VALUES (?, NULL, 'user', ?, NULL, 0, ?)`
    ).run(conversationId, `送出礼物·${GIFT_NOTICE_LABELS[giftType]}`, giftType).lastInsertRowid;
    let userMsgId = null;
    if (normalizedGiftLine) {
      const userRawResult = db.prepare(
        `INSERT INTO raw_messages (conversation_id, role, content) VALUES (?, 'user', ?)`
      ).run(conversationId, normalizedGiftLine);
      const userMsgResult = db.prepare(
        `INSERT INTO messages (conversation_id, raw_id, role, content, images, seq) VALUES (?, ?, 'user', ?, NULL, 0)`
      ).run(conversationId, userRawResult.lastInsertRowid, normalizedGiftLine);
      userMsgId = userMsgResult.lastInsertRowid;
    }
    const rawResult = db.prepare(
      `INSERT INTO raw_messages (conversation_id, role, content) VALUES (?, 'assistant', ?)`
    ).run(conversationId, result.reaction);
    const msgResult = db.prepare(
      `INSERT INTO messages (conversation_id, raw_id, role, content, images, seq) VALUES (?, ?, 'assistant', ?, NULL, 0)`
    ).run(conversationId, rawResult.lastInsertRowid, result.reaction);
    const msgId = msgResult.lastInsertRowid;

    // 异步生图：不阻塞响应，完成后补图片到消息气泡
    if (result.imagePrompt) {
      const giftArtist = charArtistOverride(char);
      generateImage(result.imagePrompt, {
        promptScene: 'gift',
        disableRAG: true,
        ragTimeoutMs: RAG_TIMEOUT_FAST_MS,
        loras: _parseCharLoras(char.loras),
        ...(char.custom_workflow ? { customWorkflow: char.custom_workflow } : {}),
        ...(giftArtist !== null ? { artist: giftArtist } : {}),
        onProgress: (p) => {
          console.log(`[gift] image gen progress for ${char.display_name}:`, p.stage || p);
        }
      }).then(imgResult => {
        if (imgResult.success && imgResult.images.length > 0) {
          const img = imgResult.images[0];
          const filename = `gift_${Date.now()}_${img.filename || 'comfy.png'}`;
          const imageUrl = saveBase64Image('gifts', filename, img.base64);
          db.prepare(`INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status, output_paths, workflow_template, finished_at)
            VALUES (?, ?, ?, 'done', ?, ?, datetime('now'))`)
            .run(conversationId, result.imagePrompt, imgResult.promptRefined || result.imagePrompt, JSON.stringify([imageUrl]), getLastWorkflowMode());
          db.prepare(`UPDATE messages SET images = ? WHERE id = ?`)
            .run(JSON.stringify([imageUrl]), msgId);
          console.log(`[gift] image attached to msg #${msgId}: ${imageUrl}`);
        }
      }).catch(err => {
        console.error(`[gift] image gen failed for ${char.display_name}:`, err.message);
      });
    }

    // 保存情绪快照：让切角色后仍能恢复送礼的好感度和 reason
    const emotionBaseline = JSON.parse(char.emotion_baseline || '{"valence":0.5,"arousal":0.5,"dominance":0.5}');
    const emotionState = loadEmotionState(conversationId, emotionBaseline);
    const reasonMap = { small: '收到了一份小礼物', large: '收到了一份精心准备的礼物', ring: '这份心意，比想象中更让我开心……我会记住这一刻。' };
    saveEmotionSnapshot(conversationId, msgId, emotionState, 'joy', result.newAffinity, result.affinityDelta, reasonMap[giftType] || '收到了一份礼物');

    return [200, {
      success: true,
      affinityDelta: result.affinityDelta,
      affinity: result.newAffinity,
      reaction: result.reaction,
      giftType,
      giftLine: normalizedGiftLine || null,
      giftMsgId,
      userMsgId,
      msgId,
      cooldowns: getGiftCooldowns(),
      is_oath: giftType === 'ring' ? 1 : loadOath(char.id),
    }];
  } catch (err) {
    console.error('[characters] gift failed:', err.message);
    return [500, { error: '送礼失败: ' + err.message }];
  }
}

// DELETE /api/gift/cooldowns — 重置送礼冷却（临时调试用；chest 冷却同表，不在清理范围）
router.delete('/gift/cooldowns', (_req, res) => {
  const db = getDb();
  db.prepare(`DELETE FROM gift_history WHERE gift_type != 'chest'`).run();
  console.log('[gift] cooldown reset (global)');
  res.json({ ok: true, cooldowns: { small: 0, large: 0 } });
});

// GET /api/gift/cooldowns — 查询送礼冷却状态
router.get('/gift/cooldowns', (_req, res) => {
  res.json({ cooldowns: getGiftCooldowns() });
});

// DELETE /api/characters/:id/oath — 解除誓约关系
router.delete('/:id/oath', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id, display_name FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const oath = loadOath(char.id);
  if (!oath) {
    return res.status(409).json({ error: '该角色未缔结誓约' });
  }

  setOath(char.id, 0);
  console.log(`[oath] Oath removed for character ${char.display_name} (id=${char.id})`);
  res.json({ ok: true, is_oath: 0 });
});

// GET /api/characters/:id/oath — 查询誓约状态
router.get('/:id/oath', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const isOath = loadOath(char.id);
  const canSend = canSendRing(char.id);
  res.json({ is_oath: isOath, affinity: loadAffinity(char.id), canSendRing: canSend.canSend, reason: canSend.reason || null });
});

// POST /api/characters/:id/generate-avatar — AI 生成角色头像（脸部特写，表情跟随人格）
router.post('/:id/generate-avatar', async (req, res) => {
  const db = getDb();
  const self = req.params.id === 'user';
  const char = self ? userSubject(db) : db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  if (self && !char.appearance) return res.status(400).json({ error: '请先在酒馆填写我的外观描述' });
  const characterId = self ? 'user' : char.id;
  try {
    if (req.body?.background === true) {
      const accepted = beginTaskSubmission(req, res);
      if (!accepted) return;
      const taskId = startImageCandidate('avatar', {
        characterId, characterName: self ? '我' : char.display_name, expected: self ? userAvatarVersion() : char.avatar_path || null,
      }, async onProgress => (await renderAvatar(db, char, self, characterId, onProgress)).savedPaths[0]);
      return accepted({ success: true, task_id: taskId });
    }
    res.json(await renderAvatar(db, char, self, characterId));
  } catch (err) {
    console.error('[generate-avatar] error:', err.message);
    res.status(err.status || 500).json({ error: '生成失败: ' + err.message });
  }
});

async function renderAvatar(db, char, self, characterId, onProgress) {
  const imagePromptRule = getGlobalRule('image_prompt');
  const imageRuleContent = imagePromptRule?.rule_content || '';

  const systemPrompt = `你是专业的角色头像生成提示词助手。根据角色的人格设定，生成一张脸部特写头像的画面描述。

${imageRuleContent ? `【画面描述要求】\n${imageRuleContent}\n` : ''}

【头像生成额外要求】
- 画面内容必须是脸部特写（close-up portrait, face focus）
- 完全正面拍照，正常细节不用强调超清细节
- 光照必须完全平面、均匀（flat lighting, even lighting），不要在 prompt 中写 soft lighting / warm lighting 等任何光照描述。目标是无阴影、无高光的平面照明效果
- 完全脸部特写，重点在面部、发型、眼睛和表情
- 白色背景（simple background）
- 直接输出英文画面描述，不要任何格式包装或额外文字`;

  // 头像保留人格以确定表情，外观只用角色卡原文，跳过全镇事件、换装和日程服装。
  const userMsg = self ? '请按用户提供的外观绘制本人的单人头像，正面脸部特写，表情自然，白色背景，均匀平面照明，无阴影。不要虚构性格或经历。' : `请根据以下角色设定，生成一张脸部特写头像的画面描述：

---角色设定---
${buildCharacterPersona(char, { variant: 'full', outfits: null })}
---

要求：脸部特写，表情跟随人格但是表情幅度很小。`;

  console.log(`[generate-avatar] Step 1/2: generating prompt for character "${char.display_name}"...`);

  // 沿用默认 low，单张头像只需组织外观与表情描述。
  const llmResult = self ? (await generateStudioScenePrompt(userMsg, {
    explicitCharacters: [], includeUser: true, roleplay: false, featureId: 'character.avatar',
  })).prompt : await chatSync([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userMsg },
  ], { temperature: 0.6, featureId: 'character.avatar', label: '生成头像提示词' });

  // 提取 prompt：纯文本优先，JSON 格式向后兼容
  let promptText;
  let text = llmResult.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  if (text.length >= 5) {
    promptText = text;
  }
  // 兜底：如果 LLM 仍输出了 {"prompt":"..."} JSON 格式
  if (!promptText) {
    const jsonMatch = llmResult.match(/\{[\s\S]*"prompt"[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        promptText = parsed.prompt;
      } catch {
        promptText = llmResult.trim();
      }
    } else {
      promptText = llmResult.trim();
    }
  }

  if (!promptText || promptText.length < 10) {
    throw new Error('LLM 生成的提示词不完整，请重试');
  }

  // 去除 LLM 可能误输出的光照标签，替换为平面照明
  const lightingTerms = /\b(soft (lighting|light)|warm lighting|dramatic lighting|sunlight|moonlight|rim light|backlight|backlighting|volumetric lighting|lens flare|ray tracing|subsurface scattering)\b\s*,?\s*/gi;
  promptText = promptText.replace(lightingTerms, '');
  promptText = promptText.replace(/,\s*,/g, ',').replace(/^,\s*/, '').replace(/,\s*$/, '');
  if (!/\bflat lighting\b/i.test(promptText)) {
    promptText += ', flat lighting, even lighting, no shadows, front-lit';
  }

  console.log(`[generate-avatar] Prompt generated (${promptText.length} chars): "${promptText.slice(0, 80)}..."`);

  // Step 2: 调用 ComfyUI 生图（1024x1024）
  console.log(`[generate-avatar] Step 2/2: generating image at 1024x1024...`);
  const charLoras = _parseCharLoras(char.loras);
  const avatarArtist = charArtistOverride(char);
  onProgress?.({ stage: '绘制头像' });
  const result = await generateImageRaw(promptText, {
    promptScene: 'avatar',
    modSubjects: { ids: self ? [] : [char.id], solo: true, outfitLocked: true },
    priority: 'high',
    disableRAG: true,
    ragTimeoutMs: RAG_TIMEOUT_FAST_MS,
    artist: avatarArtist !== null ? avatarArtist : config.comfyui.momentsArtist,
    width: 768,
    height: 768,
    loras: charLoras.length > 0 ? charLoras : undefined,
    ...(char.custom_workflow ? { customWorkflow: char.custom_workflow } : {}),
    onProgress: (p) => {
      onProgress?.({ ...p, stage: '绘制头像' });
      if (p.stage) console.log(`[generate-avatar] ComfyUI: ${p.stage}`);
    },
  });

  if (result.success && result.images.length > 0) {
    const savedPaths = [];
    for (const img of result.images) {
      const ts = Date.now();
      const filename = `avatar_gen_${characterId}_${ts}_${img.filename || 'comfy.png'}`;
      const url = saveBase64Image('avatargen', filename, img.base64);
      savedPaths.push(url);
      img.url = url;
    }

    console.log(`[generate-avatar] Image saved to ${savedPaths.length} file(s): ${savedPaths.join(', ')}`);

    db.prepare(`INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status, output_paths, workflow_template, finished_at)
      VALUES (?, ?, ?, 'done', ?, ?, datetime('now'))`)
      .run(self ? 'user_avatar' : `char_${char.id}_avatar`, promptText, result.promptRefined || promptText, JSON.stringify(savedPaths), result.wfMode || getLastWorkflowMode());

    if (self) saveSubjects(db, savedPaths, ['user']);
    // 使相册缓存失效
    invalidateGalleryCache();

    return {
      success: true,
      images: result.images,
      savedPaths,
      promptId: result.promptId,
      promptText,
    };
  } else {
    throw new Error(result.error || '图像生成失败，请重试');
  }
}

router.use(createCharacterBackgroundRouter({ getDb, saveBase64Image, deleteImageFileByUrl, invalidateGalleryCache, generateBackground: generateDialogueBackground }));

// ── 角色立绘（纯白背景全身立绘，1:2，人设卡 short_prompt + 外观注入） ──

/**
 * 组装立绘生成的多层 system 消息（对齐全库规范，同 itemService/libraryGenerator）：
 *   system0 = 破甲词 + 世界观（有世界观时拼接，否则仅破甲词，创作流程不带 roleplay）
 *   system1 = 立绘设计师角色（普通 / 张力！两档，STANDING_ROLE_PROMPTS 按 mode 取词）
 *   system2 = 立绘专用生图规则（只约束 IP 角色格式和英文 prompt 格式）
 *   system3 = 角色 short_prompt + 外观段（buildCharacterPersona short variant，「你」→角色名）
 * @param {object} char
 * @param {string} requirement - 用户额外立绘需求（可空）
 * @param {'normal'|'dynamic'} [mode='normal'] - 姿势风格档位
 * @param {string|null} [scene=null] - 场景立绘（work/casual/home/sleep）。
 *   传了就用**该场景的服装**当「限时服饰」注入，绕开按时间自动选装 —— 否则半夜给角色画
 *   「私服形象」会被日程的睡眠规则强制换成睡衣。null = 默认形象（沿用 auto 选装，与旧行为一致）。
 */
function buildStandingMessages(char, requirement, mode = 'normal', scene = null) {
  const worldSetting = getWorldSetting();
  const msgs = [
    { role: 'system', content: worldSetting
      ? getSystemRulesWithWorld({ roleplay: false })
      : getSystemRules({ roleplay: false }) },
    {
      role: 'system',
      content: STANDING_ROLE_PROMPTS[mode] || STANDING_ROLE_PROMPTS.normal,
    },
  ];
  if (worldSetting) msgs.push({ role: 'system', content: getWorldIntegrationRule('interaction') });
  msgs.push({ role: 'system', content: STANDING_IMAGE_PROMPT_RULE.rule_content });

  // 场景立绘：把对应那套服装显式喂给人格组装，避免按当前时间选中别的场景服装
  let outfits = 'auto';
  let sceneLabel = '';
  if (scene) {
    const selection = standingScene(char.id, scene);
    sceneLabel = selection?.label || scene;
    const hit = !STANDING_SCENE_KEYS.includes(scene) && selection?.description
      ? { name: sceneLabel, description: selection.description }
      : listSceneOutfits(char.id).find(o => o.scene === scene);
    outfits = hit ? { limited: [{ name: hit.name, description: hit.description }], exclusive: null } : null;
  }
  const personaText = buildCharacterPersona(char, { variant: 'short', person: char.display_name, outfits });
  msgs.push({
    role: 'system',
    content: scene
      ? `【角色外观信息 · 本次绘制「${sceneLabel}」形象】\n${personaText}`
      : `【角色外观信息】\n${personaText}`,
  });

  const userBase = requirement
    ? `特别强调：用户指定了额外需求——“${requirement}”。请在<world_setting>下，结合用户需求，以用户需求为最高优先级，其他设计都需要先满足用户需求（与纯白背景、单人立绘、1:2 竖幅这些硬性要求不冲突的前提下），设计角色立绘并且以英文prompt输出。`
    : `请在<world_setting>下设计角色立绘并且以英文prompt输出，自由发挥立绘的姿势与镜头角度，充分展现角色的魅力。`;
  msgs.push({
    role: 'user',
    content: scene
      ? `【本次要画的是该角色的「${sceneLabel}」形象，角色穿着上面指定的那套服装。】\n${userBase}`
      : userBase,
  });
  return msgs;
}

// POST /api/characters/:id/generate-standing — 生成角色立绘（LLM 出英文 prompt → ComfyUI 1:2 出图）
router.post('/:id/generate-standing', async (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  const requirement = typeof req.body?.requirement === 'string' ? req.body.requirement.trim().slice(0, 500) : '';
  const mode = getSetting(STANDING_MODE_KEY) === 'dynamic' ? 'dynamic' : 'normal';

  try {
    console.log(`[generate-standing] Step 1/2: generating prompt for character "${char.display_name}" (mode: ${mode})${requirement ? ` (requirement: ${requirement.slice(0, 50)})` : ''}...`);

    const llmResult = await chatSync(buildStandingMessages(char, requirement, mode), {
      temperature: 0.7,
      featureId: 'character.standing', label: '生成立绘提示词',
    });

    // 提取 prompt：剥掉代码围栏与引号包装，只留英文 prompt 正文
    const promptText = llmResult.trim()
      .replace(/^```(?:[a-z]+)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .replace(/^["'`]+|["'`]+$/g, '')
      .trim();

    if (!promptText || promptText.length < 10) {
      return res.status(500).json({ error: 'LLM 生成的提示词不完整，请重试' });
    }

    console.log(`[generate-standing] Prompt generated (${promptText.length} chars): "${promptText.slice(0, 80)}..."`);

    const url = await renderStandingImage(char, promptText);
    res.json({ ok: true, standing_url: url, promptText });
  } catch (err) {
    console.error('[generate-standing] error:', err.message);
    res.status(err.statusCode || 500).json({ error: err.statusCode ? err.message : '生成失败: ' + err.message });
  }
});

/**
 * 立绘出图：朋友圈画师串口径（角色单独画师串优先），固定 1:2 竖幅 768x1536。
 * 只写暂存文件，不落库；落库由 commitStandingImage 或确认覆盖时执行。
 * @returns {Promise<{filename: string, promptRefined: string, sourceFilename: string}>}
 */
async function runStandingGeneration(char, promptText, { stageBase, onProgress, outfitLocked = false }) {
  // 出图：朋友圈画师串口径（角色单独画师串优先），固定 1:2 竖幅 768x1536
  console.log(`[generate-standing] Step 2/2: generating image at 768x1536...`);
  const charLoras = _parseCharLoras(char.loras);
  const standingArtist = charArtistOverride(char);
  let lastStage = '';
  const result = await generateImageRaw(promptText, {
    // 立绘：全局 LoRA 按立绘场景过滤；工作流选择保持原样（不按场景走，沿用上次模式）
    scene: 'portrait',
    workflowScene: null,
    promptScene: 'avatar',
    modSubjects: { ids: [char.id], solo: true, outfitLocked },
    priority: 'high',
    disableRAG: true,
    ragTimeoutMs: RAG_TIMEOUT_FAST_MS,
    artist: standingArtist !== null ? standingArtist : config.comfyui.momentsArtist,
    width: 768,
    height: 1536,
    loras: charLoras.length > 0 ? charLoras : undefined,
    ...(char.custom_workflow ? { customWorkflow: char.custom_workflow } : {}),
    onProgress: (p) => {
      // stage 只在切换时打印：WS 采样进度消息很密，逐条打印会刷屏
      if (p.stage && p.stage !== lastStage) {
        lastStage = p.stage;
        console.log(`[generate-standing] ComfyUI: ${p.stage}`);
      }
      if (onProgress) onProgress(p);
    },
  });

  if (!result.success || result.images.length === 0) {
    throw Object.assign(new Error(result.error || '图像生成失败，请重试'), { statusCode: 500 });
  }

  const img = result.images[0];
  const ext = dataUriExt(img.base64);
  fs.writeFileSync(stageBase + ext, Buffer.from(img.base64.replace(/^data:image\/\w+;base64,/, ''), 'base64'));
  return {
    filename: path.basename(stageBase) + ext,
    promptRefined: result.promptRefined || promptText,
    sourceFilename: img.filename || 'comfy.png',
    wfMode: result.wfMode || getLastWorkflowMode(),
  };
}

/**
 * 确认落库：删旧立绘 → 暂存文件转正 → 更新 characters.standing_url → 记 image_tasks。
 * @returns {string} standing_url
 */
function commitStandingImage({ characterId, pendingPath, promptText, promptRefined, sourceFilename, wfMode }) {
  // 旧立绘文件先清掉，再保存新图
  const db = getDb();
  const old = db.prepare('SELECT standing_url FROM characters WHERE id = ?').get(characterId);
  if (old?.standing_url) deleteImageFileByUrl(old.standing_url);

  const filename = `standing_${characterId}_${Date.now()}_${sourceFilename || 'comfy.png'}`;
  const destPath = path.join(getImageDir('standing'), filename);
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.renameSync(pendingPath, destPath);
  const url = buildImageUrl('standing', filename);

  db.prepare('UPDATE characters SET standing_url = ? WHERE id = ?').run(url, characterId);
  notifyCode('standing.saved', { characterId: Number(characterId), slot: null, action: 'generate' });

  console.log(`[generate-standing] Image saved: ${url}`);

  db.prepare(`INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status, output_paths, workflow_template, finished_at)
    VALUES (?, ?, ?, 'done', ?, ?, datetime('now'))`)
    .run(`char_${characterId}_standing`, promptText, promptRefined || promptText, JSON.stringify([url]), wfMode);

  invalidateGalleryCache();
  return url;
}

/**
 * 用给定英文 prompt 渲染立绘并直接落库（generate-standing / generate-standing-image 同步入口）。
 * @returns {Promise<string>} standing_url
 */
async function renderStandingImage(char, promptText) {
  const stageBase = path.join(getPendingDir(), `standing-${char.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
  fs.mkdirSync(path.dirname(stageBase), { recursive: true });
  const staged = await runStandingGeneration(char, promptText, { stageBase });
  return commitStandingImage({
    characterId: char.id,
    pendingPath: path.join(getPendingDir(), staged.filename),
    promptText,
    promptRefined: staged.promptRefined,
    sourceFilename: staged.sourceFilename,
    wfMode: staged.wfMode,
  });
}

// POST /api/characters/:id/generate-standing-image — 用已有英文 prompt 直接重出立绘（不重新请求 LLM）
router.post('/:id/generate-standing-image', async (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const promptText = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  if (!promptText || promptText.length < 10) {
    return res.status(400).json({ error: '缺少有效的立绘提示词，请先生成提示词' });
  }

  try {
    const url = await renderStandingImage(char, promptText);
    res.json({ ok: true, standing_url: url, promptText });
  } catch (err) {
    console.error('[generate-standing-image] error:', err.message);
    res.status(err.statusCode || 500).json({ error: err.statusCode ? err.message : '生成失败: ' + err.message });
  }
});

// POST /api/characters/:id/generate-standing-task — 带二次确认的立绘重出（后台出图 → 前后对比 → 确认后才覆盖旧立绘）
// 已有立绘时走这里：body.prompt 有效则直接复用（重新生成），否则用 LLM 出新 prompt
router.post('/:id/generate-standing-task', async (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const requirement = typeof req.body?.requirement === 'string' ? req.body.requirement.trim().slice(0, 500) : '';
  let promptText = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';

  try {
    const mode = getSetting(STANDING_MODE_KEY) === 'dynamic' ? 'dynamic' : 'normal';
    const accepted = beginTaskSubmission(req, res);
    if (!accepted) return;
    if (standingConflict(char.id, ['work'])) return res.status(409).json({ error: '该场景已有立绘任务' });
    const validateTarget = retryId => {
      if (retryId) checkStandingRetry(char.id, 'work', retryId);
      const current = db.prepare('SELECT standing_url, base_prompt FROM characters WHERE id = ?').get(char.id);
      if (!current || current.standing_url !== char.standing_url || current.base_prompt !== char.base_prompt) {
        throw Object.assign(new Error('角色或立绘已变化，请重新生成'), { status: 409 });
      }
    };
    const beforeUrl = char.standing_url ? String(char.standing_url).replace(/\?.*$/, '') : '';
    // run 与 finalize 共用上下文：promptRefined / sourceFilename 要等出图完成才知道
    const ctx = { characterId: char.id, characterName: char.display_name };
    let staged;

    const buildTask = () => startEditTask({
      action: 'standing',
      url: beforeUrl,
      meta: ctx, validateTarget, autoApply: !beforeUrl,
      run: async ({ stageBase, onProgress }) => {
        validateTarget();
        if (promptText.length < 10) {
          onProgress({ stage: '准备立绘提示词' });
          console.log(`[generate-standing-task] Step 1/2: generating prompt for character "${char.display_name}" (mode: ${mode})${requirement ? ` (requirement: ${requirement.slice(0, 50)})` : ''}...`);

          const llmResult = await chatSync(buildStandingMessages(char, requirement, mode), {
            temperature: 0.7,
            featureId: 'character.standing', label: '生成立绘提示词',
          });

          promptText = llmResult.trim()
            .replace(/^```(?:[a-z]+)?\s*/i, '')
            .replace(/\s*```$/i, '')
            .replace(/^["'`]+|["'`]+$/g, '')
            .trim();

          if (!promptText || promptText.length < 10) {
            throw new Error('LLM 生成的提示词不完整，请重试');
          }
          console.log(`[generate-standing-task] Prompt ready (${promptText.length} chars): "${promptText.slice(0, 80)}..."`);
        }

        ctx.promptText = promptText;
        validateTarget();
        staged = await runStandingGeneration(char, promptText, { stageBase, onProgress });
        return staged;
      },
      finalize: task => commitStandingImage({ ...staged, characterId: char.id, pendingPath: task.pendingPath, promptText }),
      restart: buildTask,
    });

    const task = buildTask();
    accepted({ success: true, task_id: task.id, status: 'running', promptText });
  } catch (err) {
    console.error('[generate-standing-task] error:', err.message);
    const status = err.statusCode || err.status || 500;
    res.status(status).json({ error: status === 500 ? '生成失败: ' + err.message : err.message });
  }
});

// POST /api/characters/:id/standing-upload — 上传本地图片作为立绘（base64 data URL，替换旧立绘并删旧文件）
router.post('/:id/standing-upload', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id, standing_url FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const { base64 } = req.body;
  const mimeMatch = typeof base64 === 'string' && base64.match(/^data:image\/(png|jpeg|webp);base64,/i);
  if (!mimeMatch) {
    return res.status(400).json({ error: '请上传 PNG / JPG / WEBP 图片' });
  }
  // 前端已限 6MB；这里拦一道解码后超限的（base64 约为原大小 4/3）
  if (base64.length > 8 * 1024 * 1024) {
    return res.status(400).json({ error: '图片过大，请压缩后再上传（不超过 6MB）' });
  }

  try {
    if (char.standing_url) deleteImageFileByUrl(char.standing_url);
    const ext = mimeMatch[1].toLowerCase() === 'jpeg' ? 'jpg' : mimeMatch[1].toLowerCase();
    const filename = `standing_${char.id}_${Date.now()}_upload.${ext}`;
    const url = saveBase64Image('standing', filename, base64);
    db.prepare('UPDATE characters SET standing_url = ? WHERE id = ?').run(url, char.id);
    notifyCode('standing.saved', { characterId: Number(char.id), slot: null, action: 'upload' });
    invalidateGalleryCache();
    res.json({ ok: true, standing_url: url });
  } catch (err) {
    console.error('[standing-upload] error:', err.message);
    res.status(500).json({ error: '保存立绘失败: ' + err.message });
  }
});

// DELETE /api/characters/:id/standing — 删除角色立绘（清库 + 删文件）
router.delete('/:id/standing', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT standing_url FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  if (char.standing_url) {
    deleteImageFileByUrl(char.standing_url);
    db.prepare('UPDATE characters SET standing_url = NULL WHERE id = ?').run(req.params.id);
    notifyCode('standing.saved', { characterId: Number(req.params.id), slot: null, action: 'remove' });
    invalidateGalleryCache();
  }
  res.json({ ok: true });
});

// ── 场景立绘（工装/私服/居家/睡衣四套形象，详情页左右切换查看）──
// 与上面的 standing_url 并存：standing_url 是「默认形象」（全库各处引用它，本组不碰），
// 本组是四套场景形象，存 character_standings 表。工装槽没图时以 standing_url 兜底。
// 路由顺序：POST /:id/standings/generate 与 DELETE /:id/standings/:scene 同为 3 段，
// 靠 HTTP 方法区分（前者 POST、后者 DELETE），不会互吃；仍把语义路径放前面便于排查。

// 扩展槽位可能在等待模型、排队或确认覆盖期间消失或改绑。
function checkStandingRetry(characterId, scene, retryId) {
  if (standingConflict(characterId, [scene], retryId)) {
    throw Object.assign(new Error('该场景已有立绘任务'), { status: 409 });
  }
}

function standingConflict(characterId, scenes, excludeId) {
  return listEditTasks().some(task => task.id !== excludeId && task.meta?.characterId === characterId &&
    ['running', 'pending_confirm'].includes(task.status) && (
      (task.action === 'standing' && scenes.includes(task.meta.scene || 'work')) ||
      (task.action === 'scene_outfits' && task.meta.scenes.some(scene => scenes.includes(scene)))));
}

function standingTarget(characterId, scene) {
  const char = getDb().prepare('SELECT base_prompt, short_prompt, standing_url FROM characters WHERE id=?').get(characterId);
  const entry = standingScene(characterId, scene);
  if (!entry || !char) return null;
  const outfit = listSceneOutfits(characterId).find(item => item.scene === scene);
  const row = getSceneStandingRow(characterId, scene);
  return JSON.stringify([char.base_prompt, char.short_prompt, entry.label, entry.description,
    outfit?.name, outfit?.description, row?.image_url, scene === 'work' && !row?.image_url ? char.standing_url : null]);
}

function checkStandingTarget(characterId, scene, target) {
  if (!target || standingTarget(characterId, scene) !== target) {
    throw Object.assign(new Error('角色、服装或立绘已变化，请重新选择'), { statusCode: 409, status: 409 });
  }
}

async function renderSceneStandingImage(char, promptText, scene, target) {
  const stageBase = path.join(getPendingDir(), `standing-${char.id}-${scene}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
  fs.mkdirSync(path.dirname(stageBase), { recursive: true });
  const staged = await runStandingGeneration(char, promptText, { stageBase, outfitLocked: true });
  const pending = path.join(path.dirname(stageBase), staged.filename);
  try {
    return commitSceneStandingImage(char.id, scene, promptText, pending, staged.sourceFilename, target);
  } finally {
    // 直接生成没有可由用户取消的确认任务。失败时只清理本次生成的暂存文件。
    if (pending.startsWith(stageBase + '.')) { try { fs.unlinkSync(pending); } catch {} }
  }
}

function commitSceneStandingImage(characterId, scene, promptText, pendingPath, sourceFilename, target) {
  checkStandingTarget(characterId, scene, target);
  if (!getDb().prepare('SELECT id FROM characters WHERE id = ?').get(characterId)) {
    throw new Error('角色已不存在，无法替换形象');
  }
  // 该场景原本**显式**存的图（兜底的默认立绘不算 —— 那是 standing_url，不能动）
  const oldRow = getSceneStandingRow(characterId, scene);

  const filename = `standing_${characterId}_${scene}_${Date.now()}_${sourceFilename || 'comfy.png'}`;
  const destPath = path.join(getImageDir('standing'), filename);
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.renameSync(pendingPath, destPath);
  const url = buildImageUrl('standing', filename);

  try {
    if (!upsertSceneStanding(characterId, scene, { imageUrl: url, promptText })) throw new Error('该服装槽位已失效');
  } catch (err) {
    try { fs.renameSync(destPath, pendingPath); } catch {}
    throw err;
  }
  notifyCode('standing.saved', { characterId: Number(characterId), slot: 'scene:' + scene, action: 'generate' });
  if (oldRow?.image_url) { try { deleteImageFileByUrl(oldRow.image_url); } catch {} }
  invalidateGalleryCache();
  return url;
}

function startSceneStandingTask(char, scene, promptText, beforeUrl, target, prepare) {
  let sourceFilename;
  const meta = { characterId: char.id, characterName: char.display_name, scene, sceneLabel: standingScene(char.id, scene)?.label };
  const validateTarget = retryId => {
    if (retryId) checkStandingRetry(char.id, scene, retryId);
    checkStandingTarget(char.id, scene, target);
  };
  return startEditTask({
    action: 'standing', url: beforeUrl || '', meta, validateTarget, autoApply: !beforeUrl,
    run: async ({ stageBase, onProgress }) => {
      validateTarget();
      if (!promptText) {
        onProgress({ stage: '准备立绘提示词' });
        promptText = await prepare();
        validateTarget();
      }
      meta.promptText = promptText;
      onProgress({ stage: '绘制立绘' });
      const staged = await runStandingGeneration(char, promptText, { stageBase, onProgress, outfitLocked: true });
      sourceFilename = staged.sourceFilename;
      validateTarget();
      return staged;
    },
    finalize: task => commitSceneStandingImage(char.id, scene, promptText, task.pendingPath, sourceFilename, target),
    restart: () => startSceneStandingTask(char, scene, promptText, beforeUrl, target, prepare),
  });
}

// GET /api/characters/:id/standings — 四套场景立绘（work 槽用 standing_url 兜底）
router.get('/:id/standings', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  const scenes = standingScenes(char.id);
  res.json({ scenes, standings: listSceneStandings(char.id, scenes) });
});

async function generateSceneStandingPrompt(char, scene, requirement, mode, prompt = '') {
  // 复用已有提示词（「再次 Roll 图」）：跳过 LLM，直接出图
  let promptText = typeof prompt === 'string' ? prompt.trim() : '';
  if (promptText.length < 10) {
    console.log(`[scene-standing] generating "${scene}" standing for "${char.display_name}"...`);
    const llmResult = await chatSync(buildStandingMessages(char, requirement, mode, scene), {
      temperature: 0.7,
      featureId: 'character.sceneStanding', label: '生成角色形象',
    });
    promptText = llmResult.trim()
      .replace(/^```(?:[a-z]+)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .replace(/^["'`]+|["'`]+$/g, '')
      .trim();
    if (!promptText || promptText.length < 10) {
      throw new Error('LLM 生成的提示词不完整，请重试');
    }
  }

  return promptText;
}


// POST /api/characters/:id/standings/generate — 生成指定场景立绘 Body: { scene, requirement? }
router.post('/:id/standings/generate', async (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const scene = String(req.body?.scene || '').trim();
  const entry = standingScene(char.id, scene);
  if (!entry) return res.status(400).json({ error: '无效的场景，请刷新角色立绘列表' });
  const accepted = req.body?.background === true ? beginTaskSubmission(req, res) : null;
  if (req.body?.background === true && !accepted) return;
  if (standingConflict(char.id, [scene])) return res.status(409).json({ error: '该场景已有立绘任务' });
  const target = standingTarget(char.id, scene);
  const requirement = typeof req.body?.requirement === 'string' ? req.body.requirement.trim().slice(0, 500) : '';
  const mode = getSetting(STANDING_MODE_KEY) === 'dynamic' ? 'dynamic' : 'normal';

  try {
    const beforeUrl = listSceneStandings(char.id).find(item => item.scene === scene)?.image_url;
    const prompt = req.body?.prompt;
    const prepare = () => generateSceneStandingPrompt(char, scene, requirement, mode, prompt);
    if (req.body?.background === true) {
      const task = startSceneStandingTask(char, scene, null, beforeUrl, target, prepare);
      return accepted({ ok: true, task_id: task.id, scene, compare: !!beforeUrl });
    }
    const promptText = await prepare();
    checkStandingTarget(char.id, scene, target);
    if (beforeUrl) {
      const task = startSceneStandingTask(char, scene, promptText, beforeUrl, target);
      return res.json({ ok: true, task_id: task.id, scene });
    }
    const url = await renderSceneStandingImage(char, promptText, scene, target);
    res.json({ ok: true, scene, image_url: url, prompt_text: promptText, standings: listSceneStandings(char.id) });
  } catch (err) {
    console.error('[scene-standing] error:', err.message);
    res.status(err.statusCode || 500).json({ error: err.statusCode ? err.message : '生成失败: ' + err.message });
  }
});

// POST /api/characters/:id/standings/upload — 上传某场景立绘 Body: { scene, base64 }
router.post('/:id/standings/upload', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const scene = String(req.body?.scene || '').trim();
  if (!standingScene(char.id, scene)) {
    return res.status(400).json({ error: '无效的场景，请刷新角色立绘列表' });
  }
  const { base64 } = req.body || {};
  const mimeMatch = typeof base64 === 'string' && base64.match(/^data:image\/(png|jpeg|webp);base64,/i);
  if (!mimeMatch) return res.status(400).json({ error: '请上传 PNG / JPG / WEBP 图片' });
  if (base64.length > 8 * 1024 * 1024) {
    return res.status(400).json({ error: '图片过大，请压缩后再上传（不超过 6MB）' });
  }

  try {
    const oldRow = getSceneStandingRow(char.id, scene);
    const ext = mimeMatch[1].toLowerCase() === 'jpeg' ? 'jpg' : mimeMatch[1].toLowerCase();
    const url = saveBase64Image('standing', `standing_${char.id}_${scene}_${Date.now()}_upload.${ext}`, base64);
    try {
      if (!upsertSceneStanding(char.id, scene, { imageUrl: url, promptText: oldRow?.prompt_text || '' })) throw new Error('该服装槽位已失效');
    } catch (err) {
      try { deleteImageFileByUrl(url); } catch {}
      throw err;
    }
    notifyCode('standing.saved', { characterId: Number(char.id), slot: 'scene:' + scene, action: 'upload' });
    if (oldRow?.image_url) { try { deleteImageFileByUrl(oldRow.image_url); } catch {} }
    invalidateGalleryCache();
    res.json({ ok: true, scene, image_url: url, standings: listSceneStandings(char.id) });
  } catch (err) {
    console.error('[scene-standing-upload] error:', err.message);
    res.status(500).json({ error: '保存立绘失败: ' + err.message });
  }
});

// DELETE /api/characters/:id/standings/:scene — 清掉某场景的**显式**立绘
// 注意：work 槽若正回落到 characters.standing_url，这里只清显式记录，那张默认立绘不受影响
// （要删默认形象走 DELETE /:id/standing）。
router.delete('/:id/standings/:scene', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  const scene = String(req.params.scene || '').trim();
  if (!standingScene(char.id, scene)) {
    return res.status(400).json({ error: '无效的场景' });
  }
  const row = getSceneStandingRow(char.id, scene);
  if (deleteSceneStanding(char.id, scene) && row?.image_url) { try { deleteImageFileByUrl(row.image_url); } catch {} }
  notifyCode('standing.saved', { characterId: Number(char.id), slot: 'scene:' + scene, action: 'remove' });
  invalidateGalleryCache();
  res.json({ ok: true, scene, standings: listSceneStandings(char.id) });
});

// ── 修正外观（视觉 LLM 分析参考图 → 重写「## 你的外观」）──
// 只做分析不改库：返回新外观段与重组后的整卡 base_prompt，由前端回填人格卡文本框走既有保存链路

const REFINE_APPEARANCE_SYSTEM_PROMPT = `你是角色外观修正助手。用户会提供一张角色参考图和该角色的身份信息，请观察图中角色的外观，输出一段精简、准确、可直接用于 AI 生图的英文外观描述。

【输出格式（严格遵守）】
输出以「角色名 (作品名)」开头（无所属作品的原创角色只写英文角色名），紧接着以 has ... / wearing ... 续写外观描述，一整段连贯英文。示例：

Cyrene (Honkai: Star Rail) has pastel pink hair in a shoulder-length bob, small white horn-like hairpieces, and bright blue eyes, wearing a short white off-shoulder dress beneath a dark purple open-front coat with wide sleeves.

【描述与精简原则】
- 开头身份格式：有所属作品时固定为「角色名 (作品名)」格式（半角括号，写法与示例一致），角色名用英文名，作品名用官方英文名，均从用户消息给定的身份信息转换而来，如 宵宫（Yoimiya），来自《原神》→ Yoimiya (Genshin Impact)；无所属作品的原创角色只写英文角色名，不编造作品名
- 角色名之后直接以 has ... / wearing ... 续写，不要主语代词（she/he/they），不要再出现中文、「来自」或书名号
- 抓主干、精简描摹：先写发色、发型、瞳色及角色特有的非人特征（如兽耳、角、尾巴、翅膀），再写主体服装的大轮廓、主配色与层叠关系，全身可见时补一句鞋袜（如有场景约束要求赤脚则从其规定）
- 饰品与纹样从简：不要细数碎花纹、滚边/云纹、纽扣、小徽章、吊坠细节、腰链/挂绳、流苏、耳环、手链、项链等细小饰品；仅在某个配饰大到构成造型核心（如招牌帽子、核心头饰）时简要带过一笔
- 长度控制：整体精简凝练，控制在 35–75 个英文词（约 200–450 字符），避免长句堆砌，为后续生图保留动作与场景权重
- 严格静态、禁写手持物与动作：只描述穿戴在身上的固定外观；绝对不要写表情、动作、姿势、站位、视角、场景、背景、画质与镜头描述；参考图中手里拿着的道具（如纸符、武器、包、扇子等）与抬手、飘动等动态姿态一律忽略不写
- 多人立绘只提取指定角色本人的特征；半身图只描述可见部位，忽略同伴、召唤物、漂浮特效与海报文字
- 一段连贯英文，不要换行、不要中文、不要 markdown、列表、引号或任何解释，严格按示例格式输出`;

const REFINE_USER_APPEARANCE_RULES = `你负责对照参考图和用户填写的个人资料，修正用户本人的外观描述，供后续生图使用。
- 资料是辨认本人的线索。尊重用户填写的性别，缺失时不猜测。多人图只描述与资料相符的本人。
- 以参考图修正清晰可见的特征，保留原描述中图上看不到且不冲突的外观细节。其他补充只用于辨认本人、理解外观，不要把性格、经历或关系写进结果。
- 必须以用户当前的称呼原文开头，保留中文、大小写和符号，不翻译、不音译，不使用旧描述中的其他名字。仅在资料明确作品归属时，在称呼后用半角括号标明作品。随后用 has ... 和 wearing ... 描述外观。示例：小月 has short black hair and blue eyes, wearing a white dress.
- 不编造身份。依次精简描述发色发型、瞳色、标志性特征、主要衣着及配色。忽略动作、表情、手持物、背景和画风。
- 只输出一个段落，称呼之后使用连贯英文，约 35–75 个词，不要标题、列表、引号或解释。`;

function userAppearanceRequest({ gender, appearance, persona }, nickname) {
  const world = getWorldSetting();
  const staticTexts = [
    getSystemRulesWithWorld({ roleplay: false }),
    ...(world ? [getWorldIntegrationRule('photo')] : []),
    REFINE_USER_APPEARANCE_RULES,
  ];
  const fields = [['称呼', nickname], ['性别', gender], ['外观描述', appearance], ['其他补充', persona]];
  const text = [
    ...fields.filter(([, value]) => typeof value === 'string' && value.trim())
      .map(([label, value]) => `${label}：${value.trim()}`),
    (world ? '请遵循 <world_setting> 中的世界观设定。' : '') + '请结合我提供的资料和参考图，修正我的外观描述。以我的称呼原文开头，后接英文外观正文。',
  ].join('\n');
  return {
    staticTexts, text,
    lorebook: {
      staticTexts, personaTexts: [], userName: nickname,
      cacheBoundary: { index: staticTexts.length - 1, offset: REFINE_USER_APPEARANCE_RULES.length },
      history: [{ role: 'user', content: text }],
    },
  };
}

function characterAppearanceRequest(basePrompt, displayName, scene) {
  // ★ 场景信息原先没被用上：前端传了 scene_label 也没读，于是「修睡衣」与「修工装」走完全相同的提示词，
  //   场景约束（尤其睡衣的赤脚）根本落不到模型那里。这里补上并按场景追加硬性约束。
  const sceneLabel = String(scene || '').trim();
  const sceneConstraint = sceneLabel === '睡衣'
    ? '\n\n【本套场景约束（最高优先级，覆盖图中不符之处）】这一套是**睡衣**，是睡觉时穿的：'
      + '（1）**必须赤脚** —— 画面中不得出现任何鞋、靴、拖鞋或袜子；若参考图里脚上有鞋袜，一律按赤脚描述。'
      + '（2）服装只能是最贴身的睡衣/内衣（睡裙、睡衣睡裤、吊带内衣等），不得是能穿出门的外出服。'
      + '（3）不要为了保暖或好看给它加上外套、鞋袜、帽子等外出配件（角色长期佩戴的颈饰、发饰可以保留）。'
    : '';

  const corpus = extractAppearanceIdentityCorpus(basePrompt, displayName);
  return {
    staticTexts: [getSystemRules({ roleplay: false }), REFINE_APPEARANCE_SYSTEM_PROMPT],
    text: `角色「${displayName}」的参考图如下。角色的身份信息（用于生成开头的「角色名 (作品名)」）：${corpus}${sceneConstraint}`,
  };
}

function validateAppearanceImage(image) {
  if (typeof image !== 'string' || !/^data:image\/(png|jpeg|webp);base64,/i.test(image)) {
    throw Object.assign(new Error('请上传 PNG / JPG / WEBP 图片'), { status: 400 });
  }
  if (image.length > 8 * 1024 * 1024) {
    throw Object.assign(new Error('图片过大，请压缩后再上传（不超过 6MB）'), { status: 400 });
  }
}

async function analyzeAppearance({ body = {}, image, basePrompt, displayName, self, nickname, recruitment, signal }) {
  const { staticTexts, text, lorebook } = self
    ? userAppearanceRequest(body, nickname)
    : characterAppearanceRequest(basePrompt, displayName, body.scene_label);
  const featureId = recruitment ? 'character.recruitVision' : 'character.vision';
  // low（默认）：只需对照单张参考图与已有资料，提取静态外观。
  const llmResult = await chatSync([
    ...staticTexts.map(content => ({ role: 'system', content })),
    {
      role: 'user',
      content: [
        { type: 'text', text },
        { type: 'image_url', image_url: { url: image } },
      ],
    },
  ], { featureId, temperature: 0.3, label: '修正外观', lorebook, signal });

  // 剥掉代码围栏与引号包装，压成单段
  let appearance = llmResult.trim()
    .replace(/^```(?:[a-z]+)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .replace(/^["'「『]+|["'」』]+$/g, '')
    .trim()
    .replace(/\s+/g, ' ');
  if (appearance.length < 20) {
    throw Object.assign(new Error('邻舍没能从图片中读出足够的外观信息，请换一张更清晰的图片重试'), { status: 502, code: 'APPEARANCE_TOO_SHORT' });
  }

  if (self) {
    // 模型可能漏写称呼，或把中文名译成英文。以本次表单为准，保留作品名和外观正文。
    if (!appearance.startsWith(nickname)) {
      const body = appearance.replace(/^(?!(?:has|wears|is|wearing)\b)[^(),，。.!?]{1,60}?\s+(?=(?:\([^()]+\)\s+)?(?:has|wears|is)\b)/i, '');
      appearance = `${nickname} ${body}`;
    }
    return { ok: true, appearance };
  }

  const newBasePrompt = replaceAppearanceSection(basePrompt, appearance);
  console.log(`[refine-appearance] appearance rewritten (${appearance.length} chars) for "${displayName}"`);

  // 附上外观段前后文：结果框可编辑，前端按 before + '## 你的外观\n' + 编辑后正文 + after 自行重组
  const { before, after } = splitAppearanceSection(basePrompt);
  return { ok: true, appearance, base_prompt: newBasePrompt, prompt_before: before, prompt_after: after };
}

// 个人资料只返回外观正文，角色及招募草稿额外返回重组后的整卡。
router.post(['/refine-appearance-draft', '/recruit/refine-appearance-draft', '/user/refine-appearance-draft'], async (req, res) => {
  const image = typeof req.body?.image === 'string' ? req.body.image : '';
  try { validateAppearanceImage(image); }
  catch (error) { return res.status(error.status).json({ error: error.message }); }
  const self = req.path.startsWith('/user/');
  const nickname = getUserImageName(req.body.nickname ?? '');
  const basePrompt = typeof req.body?.base_prompt === 'string' ? req.body.base_prompt : '';
  if (!self && !basePrompt.trim()) {
    return res.status(400).json({ error: '缺少人格卡内容，无法定位「## 你的外观」段落' });
  }
  const displayName = String(req.body?.display_name || '').trim() || '角色';

  try {
    res.json(await analyzeAppearance({ body: req.body, image, basePrompt, displayName, self, nickname,
      recruitment: req.path.startsWith('/recruit/') }));
  } catch (err) {
    if (err.code === 'APPEARANCE_TOO_SHORT') return res.status(502).json({ error: err.message });
    console.error('[refine-appearance] error:', err.message);
    const status = err?.status || err?.response?.status;
    const rawMsg = String(err?.message || '');
    // 中转站对「模型不支持图片输入」的报错措辞五花八门，常见就是 400/404 且 body 为空，
    // 关键词匹配不到 → 按状态码兜底识别，命中即提示更换视觉模型（原始报错留在括号里便于排查）
    if (status === 400 || status === 404 || /image|vision|multimodal|visual|image_url|content part/i.test(rawMsg)) {
      return res.status(500).json({
        error: `当前配置的 LLM API 不支持图片输入，请在设置中更换支持视觉（图片输入）的模型后重试（上游返回：${rawMsg || status}）`,
      });
    }
    res.status(500).json({ error: '修正外观失败: ' + rawMsg });
  }
});

// ── 修正外观·文字模式（按用户给的文字要点扩写外观描述）──
// 与图片模式并列的第二条入口：不想找参考图时，直接写几个词让邻舍补全细节。
// 文字扩写沿用既有参考图修正的外观描述格式。

const EXPAND_APPEARANCE_SYSTEM_PROMPT = `你是角色外观描述助手。用户会给你一段**简短的文字要点**（可能只是几个词、也可能是一两句），请结合后续提供的角色简述与默认外观，把它**扩写**成一段可直接用于 AI 生图的完整英文外观描述。

【最重要的原则：扩写，不是重写】
- 用户提到的**每一个元素都必须保留**：单品、颜色、材质、纹样、配饰、穿法、赤足与否……一个都不能丢，也不能换成别的东西。
- 你只负责**克制补全用户没说到的基础细节**（主廓形、材质、层次），整体尽量控制在 35–80 个英文词；用户未主动要求时，不要自行堆砌细碎饰品（耳环、项链、手链、小挂件）与繁复纹样。
- 用户没说的地方你才可以合理补全；用户说了的地方一律以用户为准。
- 若用户写的是抽象气质（如「想更慵懒一点」），把它翻译成**可见的**服装细节，不要写成情绪或氛围描写。
- 未被用户要求修改的身体特征与标志性特征，沿用默认外观，不臆造缺失的身体特征。私服、居家服、睡衣按本次文字要点重新设计，不照搬默认服装或把与新要求冲突的单品混进来。

【外观描述格式（严格遵守）】
- 以「角色名 (作品名)」开头（无所属作品的原创角色只写英文角色名），紧接着以 has ... / wearing ... 续写外观描述，一整段连贯英文。
- 开头固定为「角色名 (作品名)」格式（半角括号）：角色名用英文名，作品名用作品的官方英文名，从本次给定的身份信息中提取、转换，如 宵宫（Yoimiya），来自《原神》→ Yoimiya (Genshin Impact)。不得照抄示例角色的身份。
- 角色名之后直接以 has ... / wearing ... 续写，不要主语代词（she/he/they），不要再出现中文、「来自」或书名号。
- 不描述五官，如果有必要才去描述发型否则发型不描述。
- 只描述静态外观：不要表情、动作、姿势、场景、背景、画质与镜头描述。
- 描述正文为一段连贯英文，不要换行、不要中文、不要 Markdown、列表、额外引号或任何解释，不附加英文标签串。

【输出示例：只展示格式，不套用示例角色的外观】
Cyrene (Honkai: Star Rail) has pastel pink hair in a shoulder-length bob, small white horn-like hairpieces, and bright blue eyes, wearing a short white off-shoulder dress beneath a dark purple open-front coat with wide sleeves.

【硬性要求】
- **第三人称、只描述静态外观**：除开头的角色姓名与作品名外，不写身份背景、职业、性格、动作、姿势、表情。
- 不要出现场景、背景、道具、光线、画质与镜头描述（那是生图环节另外加的）。
- 严格按示例格式只输出这段英文描述：不要解释、前言后语、引号、Markdown、JSON、标题或换行分点。`;

// POST /api/characters/expand-appearance-draft — 按文字要点扩写外观段
// 与 refine-appearance-draft 同一套「只出草稿不落库」的契约：
// 返回新外观段 + 前后文，由前端回填人格卡文本框走既有保存链路。
// Body: { brief, character_id?, base_prompt, display_name, scene_label } → { appearance, base_prompt, prompt_before, prompt_after }
router.post('/expand-appearance-draft', async (req, res) => {
  const brief = typeof req.body?.brief === 'string' ? req.body.brief.trim() : '';
  if (!brief) {
    return res.status(400).json({ error: '请先写下你想要的服装要点（几个词也可以）' });
  }
  if (brief.length > 2000) {
    return res.status(400).json({ error: '文字要点太长了，请精简到 2000 字以内' });
  }
  const basePrompt = typeof req.body?.base_prompt === 'string' ? req.body.base_prompt : '';
  if (!basePrompt.trim()) {
    return res.status(400).json({ error: '缺少人格卡内容，无法定位外观段落' });
  }
  const displayName = String(req.body?.display_name || '').trim() || '角色';
  const sceneLabel = String(req.body?.scene_label || '').trim();

  try {
    // 睡衣是唯一「脚上不该有东西」的场景：人睡觉时鞋袜早脱了。
    // 不点明的话模型会顺手写鞋或袜，生图就画出一双鞋 —— 实测 8 套睡衣里有 3 套完全没提脚部。
    const sceneLine = sceneLabel
      ? `这套是「${sceneLabel}」（${sceneLabel === '工装' ? '上班/出勤的常态形象' : sceneLabel === '私服' ? '上街、休闲外出' : sceneLabel === '居家' ? '在家里休息、做家务' : sceneLabel === '睡衣' ? '睡觉时穿的贴身衣物，不要设计成能穿出门的服装' : '该场景'}），整体要符合这个场合。`
        + (sceneLabel === '睡衣' ? '\n★ 睡衣必须**赤脚**：description 里要明确写出 barefoot（赤足）。画面里不要出现任何鞋类或袜类物体（shoes / boots / slippers / heels / socks / stockings），连「床边摆着一双没穿的拖鞋」也不要写——生图模型看到 slippers 就会画出来。' : '')
      : '';
    console.log(`[expand-appearance] expanding ${brief.length} chars for "${displayName}"${sceneLabel ? ` (scene: ${sceneLabel})` : ''}`);

    // basePrompt 可能包含当前私服/居家服/睡衣，只用于结果回填，绝不作为这些场景的生成上下文。
    // 已入库角色读取 short_prompt + 默认外观；未入库招募草稿只有默认外观。
    const characterId = req.body?.character_id;
    let character;
    if (characterId != null) {
      if (!Number.isSafeInteger(Number(characterId)) || Number(characterId) <= 0) {
        return res.status(400).json({ error: '角色 ID 无效' });
      }
      character = getDb().prepare('SELECT id, short_prompt, base_prompt FROM characters WHERE id = ?').get(Number(characterId));
      if (!character) return res.status(404).json({ error: '角色不存在' });
    } else {
      if (['私服', '居家', '居家服', '睡衣'].includes(sceneLabel)) {
        return res.status(400).json({ error: '缺少角色 ID，无法读取默认外观，请重新打开修正外观窗口' });
      }
      character = { base_prompt: basePrompt };
    }
    const corpus = extractAppearanceIdentityCorpus(character.base_prompt, displayName);
    const persona = buildCharacterPersona({ ...character, short_prompt: character.short_prompt || displayName }, { variant: 'short', outfits: null });
    const llmResult = await chatSync([
      // 静态前缀在前，角色与场景上下文在后，用户本次要求收尾。
      { role: 'system', content: getSystemRules({ roleplay: false }) },
      { role: 'system', content: EXPAND_APPEARANCE_SYSTEM_PROMPT },
      { role: 'system', content: `【本次角色身份】\n显示名：${displayName}\n姓名与作品信息：${corpus}\n\n【角色简述与默认外观】\n${persona}` },
      ...(sceneLine ? [{ role: 'system', content: `【本套场景约束】\n${sceneLine}` }] : []),
      {
        role: 'user',
        content: `用户想要的外观要点：\n${brief}\n\n请按规定格式输出一段完整外观描述。`,
      },
    ], { temperature: 0.75, featureId: 'character.expand', label: '外观扩写' }); // low（默认）：按给定要点补齐基础款式与材质即可。

    // 与图片模式同一套清洗：剥代码围栏与引号，压成单段
    const appearance = String(llmResult || '').trim()
      .replace(/^```(?:[a-z]+)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .replace(/^["'「『]+|["'」』]+$/g, '')
      .trim()
      .replace(/\s+/g, ' ');
    if (appearance.length < 15) {
      return res.status(502).json({ error: '扩写结果太短，可能被模型截断，请重试或把要点写详细一点' });
    }

    const newBasePrompt = replaceAppearanceSection(basePrompt, appearance);
    const { before, after } = splitAppearanceSection(basePrompt);
    console.log(`[expand-appearance] appearance expanded (${brief.length} → ${appearance.length} chars) for "${displayName}"`);
    res.json({ ok: true, appearance, base_prompt: newBasePrompt, prompt_before: before, prompt_after: after });
  } catch (err) {
    console.error('[expand-appearance] error:', err.message);
    res.status(500).json({ error: '外观扩写失败: ' + String(err?.message || err) });
  }
});


function _parseCharLoras(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try { return JSON.parse(raw) } catch { return [] }
  }
  return [];
}

// ── 角色专属外观/形态（角色外观系统，生图注入见 services/characterPersona.js）──

// ── 场景服装（工装/外出/居家/睡眠，由日程决定穿哪套）──
// 注意：这几个路径都是 3 段，与下面的 '/:id/outfits/:outfitId' 同形。
// 靠 HTTP 方法区分（这里都是 GET/POST，下面那条是 PUT/DELETE），所以不会互相吃；
// 但仍统一放在前面，并保持路径里出现语义词（scene/generate/current），便于日后排查。

// GET /api/characters/:id/outfits/scene — 列出该角色的场景服装（含场景标签）
router.get('/:id/outfits/scene', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  res.json({ scenes: OUTFIT_SCENES, outfits: listSceneOutfits(char.id) });
});

// GET /api/characters/:id/outfit-now — 此刻按日程该穿哪套（调试 / 界面展示用）
router.get('/:id/outfit-now', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id, display_name FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  res.json({ character_id: char.id, ...(getSceneOutfitForNow(char.id) || { outfit: null, scene: null, source: 'none' }) });
});

// POST /api/characters/:id/outfits/generate — 基于默认外观设计私服、居家、睡衣
// Body: { save?, baseAppearance?, scenes?, instruction?, generateImages? }；自动生图返回后台 task_id，并先保存设计。
router.post('/:id/outfits/generate', async (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  if (req.body?.instruction !== undefined && (typeof req.body.instruction !== 'string' || req.body.instruction.length > 4000)) {
    return res.status(400).json({ error: '服装要求必须是 4000 字符以内的文本' });
  }
  if (req.body?.generateImages === true) {
    const requested = req.body?.scenes ?? ['casual', 'home', 'sleep'];
    if (!Array.isArray(requested) || !requested.length || requested.some(scene => !['casual', 'home', 'sleep'].includes(scene))) {
      return res.status(400).json({ error: '自动生成形象仅支持私服、居家、睡衣' });
    }
    const scenes = [...new Set(requested)];
    if (standingConflict(char.id, scenes)) return res.status(409).json({ error: '所选场景已有立绘或服装任务' });
    const targets = new Map(scenes.map(scene => [scene, standingTarget(char.id, scene)]));
    const baseAppearance = String(req.body?.baseAppearance || '').trim();
    if (!baseAppearance) return res.status(400).json({ error: '请先填写默认外观' });
    const snapshot = { ...char, base_prompt: replaceAppearanceSection(char.base_prompt, baseAppearance) };
    const mode = getSetting(STANDING_MODE_KEY) === 'dynamic' ? 'dynamic' : 'normal';
    const task = startSceneOutfitBatch({
      character: snapshot, scenes, startTask: startBackgroundTask,
      design: () => generateSceneOutfits(snapshot, { baseAppearance, scenes, instruction: req.body?.instruction }),
      save: outfits => {
        for (const scene of scenes) checkStandingTarget(char.id, scene, targets.get(scene));
        upsertSceneOutfits(char.id, outfits);
        for (const scene of scenes) targets.set(scene, standingTarget(char.id, scene));
      },
      render: async scene => {
        const prompt = await generateSceneStandingPrompt(snapshot, scene, '', mode);
        return renderSceneStandingImage(snapshot, prompt, scene, targets.get(scene));
      },
    });
    return res.status(202).json({ ok: true, task_id: task.id });
  }
  try {
    // baseAppearance：以常态外观（工装）为基准生成，只换衣服不换人；
    // scenes：只生成指定的换装，不传则设计私服/居家/睡衣；不生成默认外观。
    const outfits = await generateSceneOutfits(char, {
      baseAppearance: req.body?.baseAppearance,
      scenes: req.body?.scenes,
      instruction: req.body?.instruction,
    });
    const saved = req.body?.save === true ? upsertSceneOutfits(char.id, outfits) : null;
    res.json({ ok: true, outfits, saved });
  } catch (err) {
    console.error('[outfit-scene] generate failed:', err.message);
    res.status(500).json({ error: '生成服装失败: ' + err.message });
  }
});

// PUT /api/characters/:id/outfits/scene — 保存指定场景服装，未提交的槽位保持原样
// Body: { outfits: [{ scene, name, description }] }
router.put('/:id/outfits/scene', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  const list = Array.isArray(req.body?.outfits) ? req.body.outfits : null;
  if (!list) return res.status(400).json({ error: 'outfits 必须是数组' });
  const clean = list
    .map(o => ({ scene: String(o?.scene || '').trim(), name: String(o?.name || '').trim().slice(0, 60), description: String(o?.description || '').trim() }))
    .filter(o => o.scene && o.name && o.description);
  if (!clean.length) return res.status(400).json({ error: '没有有效的服装条目' });
  if (clean.some(outfit => outfit.description.length > 2400)) return res.status(400).json({ error: '服装描述不能超过 2400 字符' });
  const saved = upsertSceneOutfits(char.id, clean);
  res.json({ ok: true, saved, outfits: listSceneOutfits(char.id) });
});

// GET /api/characters/:id/outfits — 列出角色全部专属外观
router.get('/:id/outfits', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });
  res.json(listCharacterOutfits(char.id));
});

// POST /api/characters/:id/outfits — 新增专属外观 Body: { name, description }
router.post('/:id/outfits', (req, res) => {
  const db = getDb();
  const char = db.prepare('SELECT id FROM characters WHERE id = ?').get(req.params.id);
  if (!char) return res.status(404).json({ error: 'Character not found' });

  const name = String(req.body?.name || '').trim();
  const description = String(req.body?.description || '').trim();
  if (!name) return res.status(400).json({ error: '外观名称不能为空' });
  if (!description) return res.status(400).json({ error: '外观描述不能为空' });
  if (name.length > 60 || description.length > 2000) {
    return res.status(400).json({ error: '名称不能超过 60 字，描述不能超过 2000 字' });
  }
  const outfit = createCharacterOutfit(char.id, { name, description });
  res.status(201).json(outfit);
});

// PUT /api/characters/:id/outfits/:outfitId — 更新专属外观 Body: { name?, description?, enabled? }
// enabled 置 1 时同角色其余外观自动取消启用（每角色同时只启用一套）
router.put('/:id/outfits/:outfitId', (req, res) => {
  const { name, description, enabled } = req.body || {};
  if (name !== undefined && !String(name).trim()) return res.status(400).json({ error: '外观名称不能为空' });
  if (description !== undefined && !String(description).trim()) return res.status(400).json({ error: '外观描述不能为空' });
  const outfit = updateCharacterOutfit(req.params.id, req.params.outfitId, { name, description, enabled });
  if (!outfit) return res.status(404).json({ error: 'Outfit not found' });
  res.json(outfit);
});

// DELETE /api/characters/:id/outfits/:outfitId — 删除专属外观
router.delete('/:id/outfits/:outfitId', (req, res) => {
  const removed = deleteCharacterOutfit(req.params.id, req.params.outfitId);
  if (!removed) return res.status(404).json({ error: 'Outfit not found' });
  res.json({ success: true });
});

export default router;
