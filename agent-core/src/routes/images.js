import { saveSubjects } from '../db/userParticipation.js';
import { Router } from 'express';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { getDb } from '../db/index.js';
import { generateImage, generateImageRaw, getLastWorkflowMode } from '../services/imageSkill.js';
import { characterLoraActor } from '../services/characterLoraPrompt.js';
import { getHiresImagePrompts, refineImage } from '../services/imageRefine.js';
import { readImageWorkflow, encodeImageWithWorkflow, getWorkflowPromptFields } from '../services/imageWorkflowMetadata.js';
import { guiToApi } from '../services/comfyClient.js';
import sharp from 'sharp';
import { beginTaskSubmission, startEditTask, listEditTasks, applyEditTask, discardEditTask, rerunEditTask } from '../services/imageEditTasks.js';
import { charArtistOverride } from '../services/characterImageOpts.js';
import { generateStudioScenePrompt } from '../services/imageStudioScene.js';
import { matchUser } from '../services/userSearch.js';
import { resolveAngelImageReference } from '../services/godSays/angelImageReference.js';
import { config } from '../config.js';
import { checkImageProviderConnection, getImageServiceStatus } from '../services/imageServiceHealth.js';
import { getState, updateServiceConfig, startFullCompression, cancelCompression } from '../services/imageCompressor.js';
import { getAllImageDirs, IMAGE_CATEGORIES, LEGACY_CATEGORY, saveBase64Image, getImageDir } from '../services/imagePaths.js';
import { collectCharacterImageUrls } from '../services/characterImages.js';
import { RAG_TIMEOUT_FAST_MS } from '../services/imagePromptKnowledge.js';
import { studioDimensions, saveStudioChatImages } from '../services/studioChatImages.js';
import { DEFAULT_PHOTO_STUDIO_DIMENSIONS } from '../shared/photoStudioDimensions.js';
import { collectCharacterLoras } from '../services/groupImageLoraMatcher.js';
import { ACTIVE_WORKFLOW, PRO_WORKFLOW } from '../services/workflowTemplates.js';
import { resolveGamePictureEditTarget, startGamePictureEdit } from '../games/gamePictureEdit.js';
import fs from 'fs';
import path from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMAGES_DIR = resolve(__dirname, '../../data/images');

const router = Router();

const FOLDER_LABEL = {
  [LEGACY_CATEGORY]: '历史',
  ...Object.fromEntries(Object.entries(IMAGE_CATEGORIES).map(([k, v]) => [k, v.label])),
};

// 最近一次测试画风成功结果（仅内存，不落盘），供测试细化选取“最近一张图”
let lastStyleTest = null;

// ── 相册缓存已下沉到 services/galleryCache.js（服务层/路由层统一从这里导入）──
import { galleryCache, refreshGalleryCache, invalidateGalleryCache } from '../services/galleryCache.js';
import { forgetGalleryImageTime } from '../services/galleryImageTimes.js';
// 兼容再导出：characters.js 等历史调用方仍从本模块导入
export { invalidateGalleryCache };

// GET /api/images/gallery — 按固定的首次生成/加入时间倒序，支持分页 + 文件夹/角色筛选
router.get('/gallery', async (req, res) => {
  try {
    if (!galleryCache.data || Date.now() - galleryCache.mtime > galleryCache.ttl) {
      await refreshGalleryCache();
    }

    const { folder, character } = req.query;
    let images = galleryCache.data.images;

    // 按角色筛选：与该角色全部渠道登记的图片 URL 求交集（磁盘扫描结果保证文件都存在）
    if (character) {
      const charUrlSet = new Set();
      for (const u of collectCharacterImageUrls(character, { limit: 1000 })) {
        const clean = String(u || '').split('?')[0];
        charUrlSet.add(clean);
        try { charUrlSet.add(decodeURIComponent(clean)); } catch {}
        // PNG 已被 AVIF 压缩替换时磁盘文件名会变，两种扩展名都收进集合
        if (/\.png$/i.test(clean)) charUrlSet.add(clean.replace(/\.png$/i, '.avif'));
        if (/\.avif$/i.test(clean)) charUrlSet.add(clean.replace(/\.avif$/i, '.png'));
      }
      images = images.filter(img => charUrlSet.has(img.url));
    }

    // 文件夹计数跟随角色筛选口径（不受文件夹筛选影响，与「全部」计数同口径）
    const folders = getAvailableFolders(images);

    if (folder) {
      images = images.filter(img => img.folder === folder);
    }

    const total = images.length;
    const limit = Math.min(parseInt(req.query.limit) || 100, 500);
    const offset = parseInt(req.query.offset) || 0;

    const pageImages = images.slice(offset, offset + limit);
    res.json({
      images: pageImages.map(img => ({ name: img.name, url: img.url, size: img.size, createdAt: img.createdAt, mtime: img.mtime, folder: img.folder })),
      total,
      hasMore: offset + limit < total,
      folders,
    });
  } catch (err) {
    console.error('[gallery] read images dir error:', err.message);
    res.status(500).json({ error: 'Failed to read images directory' });
  }
});

function getAvailableFolders(images) {
  const counts = {};
  for (const img of images) {
    const f = img.folder;
    counts[f] = (counts[f] || 0) + 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([key, count]) => ({ key, label: FOLDER_LABEL[key] || key, count }));
}

// GET /api/images/tasks — 获取生图任务列表
router.get('/tasks', (req, res) => {
  const db = getDb();
  const { conversation_id, status, limit = '20' } = req.query;

  let sql = `SELECT * FROM image_tasks WHERE 1=1`;
  const params = [];

  if (conversation_id) {
    sql += ` AND conversation_id = ?`;
    params.push(conversation_id);
  }
  if (status) {
    sql += ` AND status = ?`;
    params.push(status);
  }

  sql += ` ORDER BY created_at DESC LIMIT ?`;
  params.push(parseInt(limit, 10));

  const tasks = db.prepare(sql).all(...params);
  res.json({ tasks });
});

// GET /api/images/tasks/:id — 获取单个任务状态
router.get('/tasks/:id', (req, res) => {
  const db = getDb();
  const task = db.prepare(`SELECT * FROM image_tasks WHERE id = ?`).get(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ task });
});

// POST /api/images/generate — 直接调用生图（独立于聊天之外的触发方式）
router.post('/generate', async (req, res) => {
  const { conversation_id, prompt, rag_query } = req.body;
  if (!prompt) return res.status(400).json({ error: 'prompt is required' });

  const db = getDb();

  const taskResult = db.prepare(`
    INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status)
    VALUES (?, ?, ?, 'running')
  `).run(conversation_id, prompt, prompt);

  const taskId = taskResult.lastInsertRowid;

  // 异步执行，立即返回 taskId
  generateImage(prompt, { promptScene: 'standalone', ragQuery: rag_query, ragTimeoutMs: RAG_TIMEOUT_FAST_MS })
    .then(result => {
      if (result.success) {
        db.prepare(`
          UPDATE image_tasks SET status = 'done', prompt_refined = ?, output_paths = ?, workflow_template = ?, finished_at = datetime('now')
          WHERE id = ?
        `).run(result.promptRefined || prompt, JSON.stringify(result.images.map(i => i.filename)), result.wfMode, taskId);
      } else {
        db.prepare(`
          UPDATE image_tasks SET status = 'failed', error_message = ?, workflow_template = ?, finished_at = datetime('now')
          WHERE id = ?
        `).run(result.error || 'No images', result.wfMode, taskId);
      }
    })
    .catch(err => {
      db.prepare(`
        UPDATE image_tasks SET status = 'failed', error_message = ?, workflow_template = ?, finished_at = datetime('now')
        WHERE id = ?
      `).run(err.message, getLastWorkflowMode(), taskId);
    });

  res.status(202).json({ task_id: taskId, status: 'running' });
});

// GET /api/images/tasks/:id/status — 轮询任务状态
router.get('/tasks/:id/status', (req, res) => {
  const db = getDb();
  const task = db.prepare(`
    SELECT id, status, output_paths, error_message, created_at, finished_at
    FROM image_tasks WHERE id = ?
  `).get(req.params.id);

  if (!task) return res.status(404).json({ error: 'Task not found' });

  res.json({
    id: task.id,
    status: task.status,
    output_paths: task.output_paths ? JSON.parse(task.output_paths) : [],
    error: task.error_message,
    created_at: task.created_at,
    finished_at: task.finished_at,
  });
});

// POST /api/images/test-style — 测试画风（固定提示词，不写DB，仅返回展示用图）
// mode: 'chat' (对话配图) | 'moments' (朋友圈配图) | 'event' (奇遇配图)，默认 'chat'
// sceneDesc: 自由画面描述（可选）→ 分层 LLM 生图链路完善为 prompt 后再生图
router.post('/test-style', async (req, res) => {
  let dimensions;
  try { dimensions = studioDimensions(req.body, config.comfyui); }
  catch (error) { return res.status(400).json({ error: error.message }); }
  // 显式入镜名单优先；查过角色不等于生图接口能继承查询上下文。
  // 在调用 LLM / 生图服务前检查，错误编号不能静默退回匿名人物。
  let explicitCharacters = null;
  if (req.body.character_ids !== undefined) {
    const ids = req.body.character_ids;
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 30
      || ids.some(id => !Number.isSafeInteger(id) || id < 1) || new Set(ids).size !== ids.length) {
      return res.status(400).json({ error: 'character_ids 必须是 1–30 个不重复的正整数角色编号' });
    }
    if (typeof req.body.sceneDesc !== 'string' || !req.body.sceneDesc.trim()) {
      return res.status(400).json({ error: '指定入镜角色时必须提供 sceneDesc 画面描述' });
    }
    const lookup = getDb().prepare('SELECT id, name, display_name, base_prompt, loras FROM characters WHERE id = ?');
    explicitCharacters = ids.map(id => lookup.get(id));
    const missing = ids.filter((_, index) => !explicitCharacters[index]);
    if (missing.length) return res.status(400).json({ error: `入镜角色不存在：${missing.join('、')}` });
  }
  let angelReference;
  try { angelReference = resolveAngelImageReference(req.body.sceneDesc, req.body.special_characters); }
  catch (error) { return res.status(400).json({ error: error.message }); }
  // 实验室可选流式返回提示词；其他调用方保留原 JSON 响应。
  const streaming = req.body.stream === true;
  const send = (event, data) => {
    if (streaming && !res.destroyed && !res.writableEnded) {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    }
  };
  const finish = (data, status = 200) => {
    if (!streaming) return status === 200 ? res.json(data) : res.status(status).json(data);
    send('result', data);
    res.end();
  };
  if (streaming) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders();
    const heartbeat = setInterval(() => {
      if (!res.destroyed && !res.writableEnded) res.write(':keepalive\n\n');
    }, 15000);
    res.on('close', () => clearInterval(heartbeat));
  }
  const { artist, mode = 'chat', prompt: customPrompt, sceneDesc, reuseSceneLoras, alreadyPrepared } = req.body;

  const CHAT_PROMPT_DEFAULT = `1girl, solo, kiana kaslana(honkai impact 3rd), herrscher of finality, voluminous white hair, gradient hair, blue eyes with purple cross-shaped pupils, side ahoge, ponytail, floating hair, white cat ears, cat tail, soft breasts, hair ornament, sailor uniform, one hand on hip, other hand making peace sign near face, classroom, open window, cherry blossoms, cherry blossom petals drifting indoors, direct eye contact, facing viewer, kiana kaslana (honkai impact 3rd) as the herrscher of finality, with voluminous, glossy white hair and blue eyes featuring purple cross-shaped pupils like a starry sky, side ahoge, gradient hair, nekomusume, white cat ears, cat tail, ponytail, floating hair, soft breasts, hair ornament, background is a classroom with an open window, cherry blossom tree outside, petals drifting into the classroom, kiana standing with one hand on her hip and the other making a peace sign near her face, wearing a sailor uniform`;

  const MOMENTS_PROMPT_DEFAULT = `2girls, Kiana Kaslana(honkai impact 3rd), white hair in twin braids, blue eyes, wearing a casual outfit, sitting at a cozy café table with a giant strawberry cake in front of her, laughing joyfully. Raiden Mei(honkai impact 3rd) is sitting across from her, smiling softly, two pudding cups on the table. Warm afternoon sunlight streaming through the window, soft bokeh, cute and heartwarming atmosphere, anime style, high quality illustration.`;

  const EVENT_PROMPT_DEFAULT = `Yae Miko (Genshin Impact), long pink hair in a high ponytail, M-shaped bangs, purple fox-like eyes with a sly expression, wearing a red and white shrine maiden outfit with exposed side breast, lying on a futon in the Grand Narukami Shrine's private sleeping quarters. She is half-asleep, one hand loosely holding a closed light novel on her chest, the other tucked under her cheek. Her posture is relaxed, legs slightly bent, bare feet peeking out from under the thin silk blanket. Around her, soft lantern light casts warm shadows on tatami mats, a half-eaten plate of fried tofu sits on a low wooden tray nearby, and a faint smile plays on her lips as she drifts into peaceful slumber. Camera angle: slightly elevated, looking down from a 45-degree angle, capturing her serene yet mischievous aura in the dim, cozy chamber.`;

  const isMoments = mode === 'moments';
  const isEvent = mode === 'event';
  // 测试时显式留空也要生效，与正式生图的空画师串语义一致。
  const finalArtist = artist ?? (isEvent ? config.comfyui.eventArtist : (isMoments ? config.comfyui.momentsArtist : config.comfyui.artist));
  const { width: finalWidth, height: finalHeight } = dimensions;

  // 自由画面描述 → LLM 分层链路生成 prompt（匹配到的角色 lora 一并带入生图）
  const freeScene = typeof sceneDesc === 'string' ? sceneDesc.trim() : '';
  let prompt;
  let generatedPrompt = null;
  let sceneLoras = [];
  let subjects = [];
  let characterLoraActors = [];
  if (freeScene) {
    const tPrompt = performance.now();
    try {
      // 朋友圈和神说可显式指定入镜。神说代写的「我」不能直接当成用户本人。
      let includeUser = typeof req.body.includeUser === 'boolean' ? req.body.includeUser : undefined;
      if (includeUser === undefined && req.body.saveToChat !== true) {
        includeUser = matchUser(freeScene, { studio: true });
      }
      ({ prompt, loras: sceneLoras, characterLoraActors, subjects } = await generateStudioScenePrompt(freeScene, {
        explicitCharacters, angelReference, includeUser,
      }));
    } catch (err) {
      const error = err.message === 'fetch failed'
        ? '生成提示词时连不上语言模型。请先测试语言模型连接，图片尚未提交生成。'
        : '提示词生成失败：' + err.message;
      console.error('[test-style]', error);
      return finish({ success: false, error }, 500);
    }
    generatedPrompt = prompt;
    send('prompt', { generatedPrompt, stage: 'preparing' });
    console.log(`[test-style] sceneDesc → prompt in ${Math.round(performance.now() - tPrompt)}ms${sceneLoras.length > 0 ? ` (+${sceneLoras.length} lora(s))` : ''}: ${prompt.slice(0, 80)}...`);
  } else {
    // 自定义 prompt 优先，否则用默认
    prompt = customPrompt || (isEvent ? EVENT_PROMPT_DEFAULT : (isMoments ? MOMENTS_PROMPT_DEFAULT : CHAT_PROMPT_DEFAULT));
    // 复用提示词重测（前端拿已生成的 prompt 再点发送测试）→ 上次匹配到的角色 lora 继续生效
    if (reuseSceneLoras && Array.isArray(lastStyleTest?.sceneLoras)) {
      sceneLoras = lastStyleTest.sceneLoras;
      characterLoraActors = lastStyleTest.characterLoraActors;
      if (sceneLoras.length > 0) console.log(`[test-style] reusing ${sceneLoras.length} scene lora(s) from last test`);
    }
  }

  console.log(`[test-style] mode="${mode}" artist="${finalArtist}" ${finalWidth}x${finalHeight}${freeScene ? ' scene=free' : ''}`);

  const t0 = performance.now();
  const timing = {};

  try {
    const result = await generateImageRaw(prompt, {
      ragQuery: freeScene || '',
      ragTimeoutMs: RAG_TIMEOUT_FAST_MS,
      alreadyPrepared: alreadyPrepared === true,
      artist: finalArtist,
      width: finalWidth,
      height: finalHeight,
      // 实验室沿用 event 模式名；LoRA 过滤与工作流配置使用 events 场景。
      scene: isEvent ? 'events' : mode,
      persistPreparation: false,
      onPromptPrepared: (preparedPrompt) => {
        generatedPrompt = preparedPrompt;
        send('prompt', { generatedPrompt, stage: 'generating' });
      },
      ...(sceneLoras.length > 0 ? { loras: sceneLoras, characterLoraActors } : {}),
      onProgress: (p) => {
        // 捕获各阶段时间戳用于 timing breakdown
        if (p.stage === 'submitting') timing.submitting = performance.now();
        else if (p.phase === 'submitted') timing.submitted = performance.now();
        else if (p.phase === 'started') timing.started = performance.now();
        else if (p.phase === 'executed') timing.executed = performance.now();
        else if (p.phase === 'done') timing.done = performance.now();
      },
    });

    const elapsed = Math.round(performance.now() - t0);

    // 计算各阶段耗时（ms，整数）
    const breakdown = {};
    if (timing.submitted && timing.started) {
      breakdown.ws_setup = Math.round(timing.started - timing.submitted);
    }
    if (timing.submitted && timing.executed) {
      breakdown.comfyui = Math.round(timing.executed - timing.submitted);
    }
    if (timing.executed && timing.done) {
      breakdown.download = Math.round(timing.done - timing.executed);
    }
    if (timing.done) {
      breakdown.overhead = Math.round(elapsed - (timing.done - t0));
    }

    if (result.promptRefined) generatedPrompt = result.promptRefined;

    if (result.success) {
      lastStyleTest = {
        at: Date.now(),
        images: result.images,
        prompt: result.promptRefined || prompt,
        artist: finalArtist,
        width: finalWidth,
        height: finalHeight,
        mode,
        wfMode: result.wfMode,
        sceneLoras,
        characterLoraActors,
      };
      const saved = req.body.saveToChat === true ? saveStudioChatImages(getDb(), result, {
        prompt: result.promptRefined || prompt, originalPrompt: freeScene || customPrompt || prompt,
        width: finalWidth, height: finalHeight, artist: finalArtist,
      }) : { images: result.images };
      if (saved.task_id && subjects.length) saveSubjects(getDb(), saved.images.map(img => img.url), subjects);
      finish({
        success: true, ...saved, width: finalWidth, height: finalHeight, promptId: result.promptId, elapsed,
        generatedPrompt,
        timing: {
          total_ms: elapsed,
          comfyui_ms: breakdown.comfyui,
          download_ms: breakdown.download,
          overhead_ms: breakdown.overhead,
          ws_setup_ms: breakdown.ws_setup,
        },
      });
    } else {
      finish({ success: false, error: result.error || 'No image generated', generatedPrompt, elapsed });
    }
  } catch (err) {
    const elapsed = Math.round(performance.now() - t0);
    console.error('[test-style] error:', err.message);
    finish({ success: false, error: err.message, generatedPrompt, elapsed }, 500);
  }
});

/** 最近一张可测试细化的图：优先内存中的测试画风结果，否则最近一条 done 任务 */
async function pickLatestTestImage() {
  const db = getDb();
  const task = db.prepare(`
    SELECT conversation_id, prompt_original, prompt_refined, style, resolution,
           workflow_template, output_paths, finished_at, created_at
    FROM image_tasks
    WHERE status = 'done' AND output_paths IS NOT NULL AND output_paths != '[]'
    ORDER BY created_at DESC, id DESC
    LIMIT 1
  `).get();

  let saved = null;
  if (task) {
    let urls = [];
    try { urls = JSON.parse(task.output_paths || '[]'); } catch {}
    const url = urls.find(u => parseImageTarget(String(u).replace(/\?.*$/, '')));
    if (url) {
      const cleanUrl = String(url).replace(/\?.*$/, '');
      const target = parseImageTarget(cleanUrl);
      const filePath = target ? path.join(getImageDir(target.category), target.filename) : null;
      if (filePath && fs.existsSync(filePath)) {
        saved = {
          type: 'saved',
          url: cleanUrl,
          at: fs.statSync(filePath).mtimeMs,
          promptFallback: task.prompt_refined || task.prompt_original || '',
          workflowTemplateFallback: task.workflow_template || null,
        };
      }
    }
  }

  if (!saved) {
    if (!galleryCache.data || Date.now() - galleryCache.mtime > galleryCache.ttl) {
      await refreshGalleryCache();
    }
    const latest = galleryCache.data?.images?.[0];
    if (latest) {
      saved = { type: 'saved', url: latest.url, at: latest.createdAt, promptFallback: '' };
    }
  }

  if (lastStyleTest && (!saved || lastStyleTest.at >= saved.at)) {
    return { type: 'test', ...lastStyleTest };
  }
  return saved;
}

// POST /api/images/test-hires — 测试细化（最近一张图，HiresFix 参数流程，不落盘）
router.post('/test-hires', async (req, res) => {
  if (config.comfyui.imageProvider === 'novelai') {
    return res.status(409).json({ success: false, error: 'NovelAI 模式不支持 HiresFix 细化' });
  }
  const t0 = performance.now();
  try {
    const source = await pickLatestTestImage();
    if (!source) {
      return res.status(404).json({ success: false, error: '暂时没有可细化的图片' });
    }

    let buffer;
    let original;
    const refineOpts = {};

    if (source.type === 'test') {
      const img = source.images?.[0];
      if (!img?.base64) {
        return res.status(404).json({ success: false, error: '最近一次测试画风结果不可用，请先发送测试' });
      }
      original = img.base64;
      buffer = Buffer.from(img.base64.replace(/^data:image\/\w+;base64,/, ''), 'base64');
      refineOpts.promptText = source.prompt;
      refineOpts.artist = source.artist;
      refineOpts.loras = [];
      refineOpts.sourceMode = source.wfMode;
      refineOpts.scene = source.mode === 'event' ? 'events' : source.mode;
      refineOpts.ext = path.extname(img.filename || '') || '.png';
    } else {
      const cleanUrl = source.url.replace(/\?.*$/, '');
      const target = parseImageTarget(cleanUrl);
      if (!target) {
        return res.status(400).json({ success: false, error: `invalid image url format: ${source.url}` });
      }
      const { category, filename } = target;
      const requestedPath = path.join(getImageDir(category), filename);
      const filePath = fs.existsSync(requestedPath) ? requestedPath : avifTwinPath(requestedPath);
      if (!filePath || !fs.existsSync(filePath)) {
        return res.status(404).json({ success: false, error: 'file not found' });
      }
      const params = lookupImageGenerationParams(filename, category);
      buffer = fs.readFileSync(filePath);
      const sourceWorkflow = await readImageWorkflow(buffer);
      const promptText = getHiresImagePrompts(sourceWorkflow).positive || params.promptText || source.promptFallback;
      if (!promptText || promptText.trim().length === 0) {
        return res.status(404).json({ success: false, error: '未找到该图片的生成参数，无法测试细化' });
      }
      original = cleanUrl;
      refineOpts.promptText = promptText;
      refineOpts.sourceWorkflow = sourceWorkflow;
      refineOpts.artist = resolveArtist(category, params);
      refineOpts.loras = params.charLoras || [];
      refineOpts.customWorkflow = params.charCustomWorkflow;
      refineOpts.sourceMode = params.taskWorkflowTemplate || source.workflowTemplateFallback;
      refineOpts.scene = CATEGORY_SCENE[category] || 'chat';
      refineOpts.ext = path.extname(filePath) || '.png';
    }

    const result = await refineImage({ ...refineOpts, buffer, output: 'buffer' });
    if (!result.success || !result.base64) {
      throw new Error(result.error || '细化失败');
    }

    res.json({
      success: true,
      original,
      refined: result.base64,
      elapsed: Math.round(performance.now() - t0),
      source: source.type,
    });
  } catch (err) {
    console.error('[test-hires] error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── 图片参数反查（regenerate / upscale 放大细化共用）──

/** 解析图片 URL → { category, filename }（失败返回 null） */
function parseImageTarget(cleanUrl) {
  const match = cleanUrl.match(/^\/images\/([^/]+)\/([^/]+)$/);
  if (match) {
    const folder = match[1];
    const filename = match[2];
    for (const [cat, info] of Object.entries(IMAGE_CATEGORIES)) {
      if (info.dir === folder) return { category: cat, filename };
    }
    return null;
  }
  const legacyMatch = cleanUrl.match(/^\/images\/([^/]+)$/);
  if (legacyMatch) {
    return { category: LEGACY_CATEGORY, filename: legacyMatch[1] };
  }
  return null;
}

/**
 * 按文件名反查这张图片的完整生成参数（prompt / 画风 / 分辨率 / 工作流模式 / 角色配置）
 * 查找顺序: image_tasks → moment_posts → raw_messages → character_events → choice_history
 */
function lookupImageGenerationParams(filename, category) {
  const db = getDb();
  const params = {
    promptText: null, taskStyle: null, taskResolution: null, taskWorkflowTemplate: null,
    charLoras: null, charCustomWorkflow: null, charArtist: null,
  };

  // 辅助：从 conversation_id 提取角色 lora/workflow
  function tryGetCharConfig(conversationId) {
    const m = conversationId?.match(/^char_(\d+)/);
    if (!m) return;
    const char = db.prepare(`SELECT loras, custom_workflow, artist_override FROM characters WHERE id = ?`).get(parseInt(m[1], 10));
    if (char) {
      if (!params.charLoras && char.loras) {
        try { params.charLoras = JSON.parse(char.loras); } catch {}
      }
      if (!params.charCustomWorkflow && char.custom_workflow) {
        params.charCustomWorkflow = char.custom_workflow;
      }
      if (params.charArtist == null) params.charArtist = charArtistOverride(char);
    }
  }

  // 1. image_tasks
  const task = db.prepare(
    `SELECT prompt_original, prompt_refined, conversation_id, style, resolution, workflow_template
     FROM image_tasks WHERE output_paths LIKE ? ORDER BY created_at DESC LIMIT 1`
  ).get(`%${filename}%`);
  if (task?.prompt_refined || task?.prompt_original) {
    params.promptText = task.prompt_refined || task.prompt_original;
    params.taskStyle = task.style;
    params.taskResolution = task.resolution || null;
    params.taskWorkflowTemplate = task.workflow_template || null;
    if (task.conversation_id) tryGetCharConfig(task.conversation_id);
  }

  // 照相馆不使用 char_* 会话：从拍摄记录恢复画幅与全部入镜角色。
  // 工作流记录带渠道前缀，细化服务只接受实际模式或模板文件名。
  if (category === 'photo_studio') {
    const photo = db.prepare('SELECT * FROM photo_studio_jobs WHERE output_url = ? LIMIT 1')
      .get(`/images/photo_studio/${filename}`);
    if (photo) {
      params.promptText ||= photo.prompt;
      params.taskResolution ||= `${photo.width}x${photo.height}`;
      const lookup = db.prepare('SELECT id, name, display_name, base_prompt, loras FROM characters WHERE id = ?');
      const actors = [photo.character_id, photo.character2_id].map(id => id == null ? null : lookup.get(id));
      params.charLoras = collectCharacterLoras(actors.filter(Boolean));
      params.characterLoraActors = actors.filter(Boolean).map(actor => characterLoraActor(actor, { required: true }));
    }
    params.taskWorkflowTemplate = params.taskWorkflowTemplate?.replace(/^photo-studio-anima-/, '') || null;
  }

  // 2. moment_posts
  if (!params.promptText) {
    const mp = db.prepare(
      `SELECT prompt, character_id FROM moment_posts WHERE images LIKE ? ORDER BY created_at DESC LIMIT 1`
    ).get(`%${filename}%`);
    if (mp?.prompt) {
      params.promptText = mp.prompt;
      if (mp.character_id) tryGetCharConfig(`char_${mp.character_id}`);
    }
  }

  // 3. raw_messages (主动聊天配图)
  if (!params.promptText) {
    const rm = db.prepare(
      `SELECT raw.prompt, raw.conversation_id FROM raw_messages raw
       JOIN messages msg ON msg.raw_id = raw.id
       WHERE msg.images LIKE ? ORDER BY raw.created_at DESC LIMIT 1`
    ).get(`%${filename}%`);
    if (rm?.prompt) {
      params.promptText = rm.prompt;
      if (rm.conversation_id) tryGetCharConfig(rm.conversation_id);
    }
  }

  // 4. character_events (奇遇)
  if (!params.promptText) {
    const ceMatch = db.prepare(
      `SELECT prompt, character_id FROM character_events WHERE image LIKE ? ORDER BY created_at DESC LIMIT 1`
    ).get(`%${filename}%`);
    if (ceMatch?.prompt) {
      params.promptText = ceMatch.prompt;
      if (ceMatch.character_id) tryGetCharConfig(`char_${ceMatch.character_id}`);
    }
  }

  // 5. character_events.choice_history JSON (奇遇分支)
  if (!params.promptText) {
    const ch = db.prepare(
      `SELECT id, prompt, character_id FROM character_events WHERE choice_history LIKE ? ORDER BY created_at DESC LIMIT 1`
    ).get(`%${filename}%`);
    if (ch) {
      params.promptText = ch.prompt;
      if (ch.character_id) tryGetCharConfig(`char_${ch.character_id}`);
    }
  }

  if (!params.promptText?.trim() && /\.avif$/i.test(filename)) {
    return lookupImageGenerationParams(filename.replace(/\.avif$/i, '.png'), category);
  }
  // A shared photo can contain just one numerical ID. Never replay the
  // character's solo workflow for a user and character together.
  const url = `/images/${category}/${filename}`;
  const people = db.prepare('SELECT DISTINCT subject FROM photo_subjects WHERE url IN (?,?)')
    .pluck().all(url, url.replace(/\.avif$/i, '.png'));
  if (people.includes('user')) {
    params.charCustomWorkflow = null;
    const lookup = db.prepare('SELECT id,name,display_name,base_prompt,loras FROM characters WHERE id=?');
    const cast = people.filter(id => /^\d+$/.test(id)).map(id => lookup.get(id)).filter(Boolean);
    if (cast.length) {
      params.charLoras = collectCharacterLoras(cast);
      params.characterLoraActors = cast.map(actor => characterLoraActor(actor, { required: true }));
    }
  }
  return params;
}

// 根据 category 的生图参数（画风/分辨率）与场景映射（运行时读取，配置修改即时生效）
function categoryGenConfig(category) {
  const map = {
    chat:      { artist: config.comfyui.artist,        width: config.comfyui.width,        height: config.comfyui.height },
    moments:   { artist: config.comfyui.momentsArtist,  width: config.comfyui.momentsWidth,  height: config.comfyui.momentsHeight },
    events:    { artist: config.comfyui.eventArtist,    width: config.comfyui.eventWidth,    height: config.comfyui.eventHeight },
    peek:      { artist: config.comfyui.eventArtist,    width: config.comfyui.eventWidth,    height: config.comfyui.eventHeight },
    gifts:     { artist: config.comfyui.artist,         width: config.comfyui.width,         height: config.comfyui.height },
    avatargen: { artist: config.comfyui.momentsArtist,  width: 768,                         height: 768 },
    standing:  { artist: config.comfyui.momentsArtist,  width: 768,                         height: 1536 },
    photo_studio: { artist: config.comfyui.momentsArtist ?? config.comfyui.artist, ...DEFAULT_PHOTO_STUDIO_DIMENSIONS },
  };
  return map[category] || { artist: config.comfyui.artist, width: 1024, height: 1024 };
}

const CATEGORY_SCENE = {
  chat: 'chat',
  moments: 'moments',
  events: 'schedule',
  peek: 'schedule',
  mailbox: 'chat',
  gifts: 'chat',
  avatargen: 'chat',
  standing: 'chat',
};

/** 画风优先级：角色覆盖 > 任务记录 > 分类默认 */
function resolveArtist(category, params) {
  if (params.charArtist !== null) return params.charArtist;
  if (params.taskStyle !== null) return params.taskStyle;
  return categoryGenConfig(category).artist;
}



// ── 图片编辑任务（重新生成 / HiresFix 细化：后台执行，确认后覆盖）──

function taskHttpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

export function dataUriExt(dataUri) {
  const m = String(dataUri || '').match(/^data:image\/(png|jpe?g|webp|avif|gif);/i);
  if (!m) return '.png';
  return m[1].toLowerCase() === 'jpeg' ? '.jpg' : `.${m[1].toLowerCase()}`;
}

async function readSavedImagePrompt(url) {
  if (typeof url !== 'string' || !url) throw taskHttpError('缺少图片地址', 400);
  const cleanUrl = url.replace(/\?.*$/, '');
  let decodedUrl;
  try { decodedUrl = decodeURIComponent(cleanUrl); }
  catch { throw taskHttpError('图片地址无效', 400); }
  const gameTarget = decodedUrl.startsWith('/images/game/') || decodedUrl.startsWith('/game-media/trpg-simulator/')
    ? resolveGamePictureEditTarget(decodedUrl) : null;
  const target = gameTarget ? { filePath: gameTarget.targetPath, filename: path.basename(gameTarget.targetPath), category: 'game' }
    : resolveImageTarget(decodedUrl);
  if (target.error) throw taskHttpError(target.error, target.status);
  const filePath = fs.existsSync(target.filePath) ? target.filePath : avifTwinPath(target.filePath);
  const stat = gameTarget?.original || (filePath && fs.statSync(filePath, { throwIfNoEntry: false }));
  if (!stat?.isFile()) throw taskHttpError('图片不存在', 404);
  const snapshot = await readImageWorkflow(filePath);
  const graph = snapshot && (snapshot.prompt || guiToApi(snapshot.workflow));
  const fields = getWorkflowPromptFields(graph);
  const workflowPrompt = fields.positive?.field?.text ?? fields.positive?.text;
  const savedPrompt = workflowPrompt?.trim() ? workflowPrompt : gameTarget?.sourcePrompt;
  const params = savedPrompt?.trim() ? null : lookupImageGenerationParams(target.filename, target.category);
  const prompt = params ? params.promptText : savedPrompt;
  if (typeof prompt !== 'string' || !prompt.trim()) throw taskHttpError('这张图片没有保存可读取的提示词', 404);
  const canEdit = Boolean(!params && fields.positive?.field) || (!snapshot && !gameTarget && config.comfyui.imageProvider === 'comfyui'
    && params.taskWorkflowTemplate !== 'novelai');
  return {
    filePath, stat, snapshot, graph, fields, params, gameTarget, cleanUrl: decodedUrl,
    details: {
      prompt, canEdit, fromRecord: Boolean(params),
      fullPrompt: fields.positive?.text !== prompt ? fields.positive?.text : undefined,
      negativePrompt: fields.negative?.text ?? null,
      canEditNegative: Boolean(canEdit && fields.negative?.field),
    },
  };
}

router.get('/prompt', async (req, res) => {
  try {
    const { details } = await readSavedImagePrompt(req.query.url);
    res.set('Cache-Control', 'no-store').json(details);
  } catch (err) {
    // 灯箱先查询可用性，缺少提示词是常见结果。
    if (err.status === 404) return res.set('Cache-Control', 'no-store').status(404).json({ error: err.message });
    sendTaskError(res, err);
  }
});

async function startImageEditTask(action, url, edits) {
  if (!url) throw taskHttpError('url is required', 400);
  const edited = edits ? await readSavedImagePrompt(url) : null;
  if (edited && (!edited.details.canEdit || (edits.negativePrompt !== undefined && !edited.details.canEditNegative))) {
    throw taskHttpError('这张图片的工作流不支持所选提示词编辑', 409);
  }
  const cleanUrl = String(url).replace(/\?.*$/, '');
  let editedWorkflow = edited?.snapshot;
  if (editedWorkflow) {
    const graph = structuredClone(edited.graph);
    for (const [key, value] of [['positive', edits.prompt], ['negative', edits.negativePrompt]]) {
      if (value === undefined) continue;
      const field = edited.fields[key].field;
      graph[field.nodeId].inputs[field.key] = value;
    }
    editedWorkflow = { prompt: graph, generation: editedWorkflow.generation };
  }
  const restart = edited ? () => startImageEditTask(action, url, edits) : undefined;
  if (cleanUrl.startsWith('/images/game/') || cleanUrl.startsWith('/game-media/trpg-simulator/')) {
    const task = startGamePictureEdit(action, edited?.cleanUrl || cleanUrl, {
      target: edited?.gameTarget, sourceWorkflow: editedWorkflow, restart,
    });
    if (task) return task;
  }
  const target = parseImageTarget(edited?.cleanUrl || cleanUrl);
  if (!target) throw taskHttpError(`invalid image url format: ${url}`, 400);
  const { category, filename } = target;

  let filePath = edited?.filePath || path.join(getImageDir(category), filename);
  // 与静态图片服务保持一致：压缩后旧 PNG URL 仍指向同名 AVIF。
  if (!fs.existsSync(filePath)) {
    const compressed = avifTwinPath(filePath);
    if (compressed && fs.existsSync(compressed)) filePath = compressed;
  }
  const upscale = action === 'upscale';
  const original = edited?.stat ?? (upscale ? fs.statSync(filePath, { throwIfNoEntry: false }) : null);
  if (upscale && !original?.isFile()) throw taskHttpError('file not found', 404);
  const sourceWorkflow = edited ? editedWorkflow : fs.existsSync(filePath) ? await readImageWorkflow(filePath) : null;
  const replayWorkflow = !upscale && sourceWorkflow;
  const params = replayWorkflow ? {} : edited?.params || lookupImageGenerationParams(filename, category);
  const imagePrompt = upscale ? getHiresImagePrompts(sourceWorkflow).positive : null;
  const promptText = edits?.prompt ?? imagePrompt ?? params.promptText;
  if (!replayWorkflow && !promptText?.trim()) {
    throw taskHttpError('prompt not found for this image', 404);
  }

  const run = async ({ stageBase, onProgress }) => {
    if (action === 'regenerate') {
      let genOpts = { sourceWorkflow, onProgress };
      if (edited && sourceWorkflow?.generation?.globals) genOpts.globalLoraSnapshot = sourceWorkflow.generation.globals;
      if (!sourceWorkflow) {
        const opts = { ...categoryGenConfig(category) };
        if ((edited || params.taskStyle !== null || category === 'photo_studio') && params.taskResolution) {
          const resolutionMatch = params.taskResolution.match(/^(\d+)x(\d+)$/);
          if (resolutionMatch) {
            opts.width = Number(resolutionMatch[1]);
            opts.height = Number(resolutionMatch[2]);
          }
        }
        genOpts = {
          artist: resolveArtist(category, params),
          width: opts.width,
          height: opts.height,
          // 照相馆原拍摄不按场景过滤全局 LoRA；提示词加工单独使用 standalone。
          scene: category === 'photo_studio' ? undefined : CATEGORY_SCENE[category] || 'chat',
          ...(category === 'photo_studio' ? { promptScene: 'standalone' } : {}),
          alreadyPrepared: true,
          disableRAG: true,
          persistPreparation: false,
          onProgress,
        };
        if (params.charLoras?.length > 0) genOpts.loras = params.charLoras;
        if (params.characterLoraActors) genOpts.characterLoraActors = params.characterLoraActors;
        if (edited) {
          genOpts.imageProvider = 'comfyui';
          genOpts.normalizeComfyCountTags = false;
        }
        if (params.charCustomWorkflow) genOpts.customWorkflow = params.charCustomWorkflow;
        else if ((edited || category === 'photo_studio') && params.taskWorkflowTemplate) {
          genOpts.customWorkflow = params.taskWorkflowTemplate === 'base' ? PRO_WORKFLOW
            : params.taskWorkflowTemplate === 'turbo' ? ACTIVE_WORKFLOW : params.taskWorkflowTemplate;
        }
      }
      const result = await generateImageRaw(promptText || '', genOpts);
      if (!result.success || !result.images?.length) {
        throw new Error(result.error || 'Image generation failed');
      }
      const img = result.images[0];
      let ext = dataUriExt(img.base64);
      const base64 = img.base64.replace(/^data:image\/\w+;base64,/, '');
      let buffer = Buffer.from(base64, 'base64');
      // 已压缩图片原位覆盖时保持实际格式，不能把 PNG 字节写进 .avif 文件。
      if (/\.avif$/i.test(filePath) && ext !== '.avif') {
        buffer = await encodeImageWithWorkflow(sharp(buffer).avif({ quality: 50, effort: 4 }), buffer, 'avif');
        ext = '.avif';
      }
      const stagedName = path.basename(stageBase) + ext;
      fs.writeFileSync(stageBase + ext, buffer);
      return { filename: stagedName };
    }

    if (!fs.existsSync(filePath)) throw taskHttpError('file not found', 404);
    const ext = path.extname(filePath) || '.png';
    const outPath = stageBase + ext;
    await refineImage({
      filePath,
      outPath,
      promptText,
      artist: resolveArtist(category, params),
      loras: params.charLoras || [],
      customWorkflow: params.charCustomWorkflow,
      sourceMode: params.taskWorkflowTemplate,
      sourceWorkflow,
      scene: category === 'photo_studio' ? undefined : CATEGORY_SCENE[category] || 'chat',
      ...(category === 'photo_studio' ? { workflowScene: 'standalone' } : {}),
      onProgress,
    });
    return { filename: path.basename(outPath) };
  };

  if (!original) return startEditTask({ action, url: cleanUrl, targetPath: filePath, run });
  const validateTarget = () => {
    const current = fs.statSync(filePath, { throwIfNoEntry: false });
    if (!current || current.ino !== original.ino || current.size !== original.size || current.mtimeMs !== original.mtimeMs) {
      throw taskHttpError('原图已变化，请重新打开图片再试', 409);
    }
  };
  return startEditTask({ action, url: cleanUrl, targetPath: filePath, run, validateTarget, restart });
}

function sendTaskError(res, err) {
  console.error('[image-edit-task] error:', err?.message || err);
  res.status(err?.status || 500).json({ error: err?.message || '任务操作失败' });
}

// POST /api/images/regenerate — 提交后台重新生成任务（确认后才覆盖原图）
router.post('/regenerate', async (req, res) => {
  try {
    const { url, prompt, negativePrompt } = req.body || {};
    if (prompt !== undefined && (typeof prompt !== 'string' || !prompt.trim())) {
      throw taskHttpError('请输入画面提示词', 400);
    }
    if (negativePrompt !== undefined && typeof negativePrompt !== 'string') {
      throw taskHttpError('负面提示词必须是文本', 400);
    }
    const edits = prompt !== undefined || negativePrompt !== undefined ? { prompt, negativePrompt } : undefined;
    const task = await startImageEditTask('regenerate', url, edits);
    res.status(202).json({ success: true, task_id: task.id, status: 'running' });
  } catch (err) { sendTaskError(res, err); }
});

// POST /api/images/upscale — 提交后台 HiresFix 细化任务（确认后才覆盖原图）
router.post('/upscale', async (req, res) => {
  if (config.comfyui.imageProvider === 'novelai') {
    return res.status(409).json({ error: 'NovelAI 模式不支持 HiresFix 细化' });
  }
  try {
    const task = await startImageEditTask('upscale', req.body?.url);
    res.status(202).json({ success: true, task_id: task.id, status: 'running' });
  } catch (err) { sendTaskError(res, err); }
});

// GET /api/images/edit-tasks — 运行中 / 待确认 / 失败的任务
router.get('/edit-tasks', (req, res) => {
  res.json({ tasks: listEditTasks() });
});

// POST /api/images/edit-tasks/:id/apply — 确认覆盖：暂存文件原子替换原图
router.post('/edit-tasks/:id/apply', async (req, res) => {
  try {
    const task = await applyEditTask(req.params.id, req.body?.token);
    const cleanUrl = task.url.replace(/\?.*$/, '');
    const url = task.appliedUrl || `${cleanUrl}?t=${Date.now()}`;
    res.json({ success: true, url, task_id: task.id });
  } catch (err) { sendTaskError(res, err); }
});

// POST /api/images/edit-tasks/:id/rerun — 按原动作 + 原图重新跑一次
router.post('/edit-tasks/:id/rerun', async (req, res) => {
  try {
    const task = await rerunEditTask(req.params.id, req.body?.token, async ({ action, url }) => startImageEditTask(action, url));
    res.status(202).json({ success: true, task_id: task.id, status: 'running' });
  } catch (err) { sendTaskError(res, err); }
});

// POST /api/images/edit-tasks/:id/discard — 保留原图，删除暂存
router.post('/edit-tasks/:id/discard', (req, res) => {
  try {
    discardEditTask(req.params.id, req.body?.token);
    res.json({ success: true });
  } catch (err) { sendTaskError(res, err); }
});

/** .png 文件对应的 AVIF 孪生路径（图片压缩会把原 PNG 换成同名 .avif） */
function avifTwinPath(filePath) {
  return /\.png$/i.test(filePath) ? filePath.replace(/\.png$/i, '.avif') : null;
}

/**
 * 把图片 URL 解析成 { dirPath, filename, category, filePath }；不合法时返回 { error, status }。
 *
 * 防目录穿越：文件名不允许路径分隔符与 .. 形态，且解析后必须仍在目标目录内。
 * 注意：**不对中文等非 ASCII 文件名的存在性负责**，存在性由调用方判断。
 */
function resolveImageTarget(cleanUrl) {
  const match = cleanUrl.match(/^\/images\/([^/]+)\/([^/]+)$/);

  let dirPath, filename, category;
  if (match) {
    const folder = match[1];
    filename = match[2];
    category = null;
    for (const [cat, info] of Object.entries(IMAGE_CATEGORIES)) {
      if (info.dir === folder) { category = cat; break; }
    }
    if (!category) return { error: `unknown folder: ${folder}`, status: 400 };
    dirPath = getImageDir(category);
  } else {
    // legacy flat format: /images/xxx.png
    const legacyMatch = cleanUrl.match(/^\/images\/([^/]+)$/);
    if (!legacyMatch) return { error: `invalid image url format: ${cleanUrl}`, status: 400 };
    filename = legacyMatch[1];
    category = LEGACY_CATEGORY;
    dirPath = getImageDir(LEGACY_CATEGORY);
  }

  if (!filename || filename === '.' || filename === '..') {
    return { error: 'invalid filename', status: 400 };
  }
  if (path.basename(filename) !== filename) {
    return { error: 'invalid filename', status: 400 };
  }
  const filePath = path.join(dirPath, filename);
  if (!path.resolve(filePath).startsWith(path.resolve(dirPath) + path.sep)) {
    return { error: 'invalid path', status: 400 };
  }
  return { dirPath, filename, category, filePath };
}

/**
 * 删除单张图片文件并清理相关 DB 引用（不含相册缓存失效，由调用方统一处理）。
 *
 * 抽出来的原因：单删路由与批量删除共用同一套「URL 解析 + 防目录穿越 + 聊天引用清理」逻辑，
 * 批量删除若走前端循环调单删，N 张图就会触发 N 次 invalidateGalleryCache 与 N 个 HTTP 往返。
 *
 * ★ 两个曾经的坑（都表现为「删除失败: file not found」，且图片怎么点都删不掉）：
 *   1. **百分号编码**：表情包等中文文件名可能以 `%E5%93%AD` 形态传来。原实现直接把它当
 *      文件名去 existsSync，必然找不到 —— 而 imageUrlExists 会
 *      decodeURIComponent，只有删图这一条链路漏了。现在原样 + 解码后各试一次。
 *   2. **AVIF 孪生**：图片压缩会把原 PNG 换成同名 .avif。按 .png URL 删除时磁盘上已经没有
 *      该文件，原实现直接 404；deleteImageFileByUrl 里有孪生回退，这里漏了。
 *   3. **幂等**：文件本就不存在（幽灵引用——DB 还存着 URL 但文件早没了）时，原实现返回 404，
 *      导致界面上那张卡片永远删不掉。删除的目标是「让这张图不存在」，已达成即视为成功，
 *      同时照常清理聊天里的 DB 引用。结构非法的 URL 仍然照旧报错，不掩盖真正的调用错误。
 *
 * @param {string} imageUrl - 形如 /images/<folder>/<file> 或旧扁平格式 /images/<file>
 * @returns {{ ok: boolean, missing?: boolean, error?: string, status?: number }}
 */
function deleteOneImage(imageUrl) {
  if (!imageUrl) return { ok: false, error: 'url is required', status: 400 };

  const rawUrl = String(imageUrl).replace(/\?.*$/, '');
  // 候选形态：原样 → 百分号解码（中文文件名）；解码结果与原文相同或解码失败则不重复尝试
  const candidates = [rawUrl];
  try {
    const decoded = decodeURIComponent(rawUrl);
    if (decoded !== rawUrl) candidates.push(decoded);
  } catch { /* 非法百分号序列：忽略，按原样处理 */ }

  let target = null;
  let firstError = null;
  for (const candidate of candidates) {
    const resolved = resolveImageTarget(candidate);
    if (resolved.error) { if (!firstError) firstError = resolved; continue; }
    target = { ...resolved, cleanUrl: candidate };
    // 文件或 .avif 孪生任一存在 → 就是它，不再试后续形态
    const twin = avifTwinPath(resolved.filePath);
    if (fs.existsSync(resolved.filePath) || (twin && fs.existsSync(twin))) break;
  }
  if (!target) {
    return { ok: false, error: firstError?.error || 'invalid image url format', status: firstError?.status || 400 };
  }

  const { filename, category, filePath, cleanUrl } = target;

  try {
    // ── 物理删除：主文件 + .avif 孪生（压缩后原 PNG 会被同名 .avif 取代）──
    let removed = false;
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      removed = true;
      console.log(`[delete] removed ${filePath}`);
    }
    const avifTwin = avifTwinPath(filePath);
    if (avifTwin && fs.existsSync(avifTwin)) {
      try {
        fs.unlinkSync(avifTwin);
        removed = true;
        console.log(`[delete] removed ${avifTwin}`);
      } catch (err) {
        console.warn(`[delete] 删除 .avif 孪生失败（不影响主流程）: ${avifTwin} — ${err.message}`);
      }
    }

    if (!fs.existsSync(filePath) && (!avifTwin || !fs.existsSync(avifTwin))) {
      forgetGalleryImageTime(cleanUrl);
      if (category === 'emoji') getDb().prepare('DELETE FROM user_stickers WHERE url IN (?,?)')
        .run(cleanUrl, cleanUrl.replace(/\.avif$/i, '.png'));
    }

    // 聊天图片：清理 messages.images 和 raw_messages.prompt
    // ★ 即使文件已不在（幽灵引用）也照常清理 —— 否则这些引用永远删不掉。
    if (category === 'chat') {
      try {
        const db = getDb();
        const msgRows = db.prepare(
          `SELECT id, images, raw_id FROM messages WHERE images LIKE '%' || ? || '%'`
        ).all(filename);

        for (const row of msgRows) {
          try {
            const urls = JSON.parse(row.images) || [];
            const filtered = urls.filter(u => {
              const uBase = u.replace(/\?.*$/, '');
              return uBase !== cleanUrl;
            });
            if (filtered.length > 0) {
              db.prepare(`UPDATE messages SET images = ? WHERE id = ?`).run(JSON.stringify(filtered), row.id);
            } else {
              db.prepare(`UPDATE messages SET images = NULL WHERE id = ?`).run(row.id);
            }
            console.log(`[delete] cleaned images from message id=${row.id}`);
          } catch (e) {
            console.error(`[delete] parse images for message id=${row.id}:`, e.message);
          }
        }

        // 清除关联 raw_messages 的 prompt，使 regenerate 不再生效
        const rawIds = [...new Set(msgRows.map(r => r.raw_id).filter(Boolean))];
        if (rawIds.length > 0) {
          const placeholders = rawIds.map(() => '?').join(',');
          const result = db.prepare(
            `UPDATE raw_messages SET prompt = NULL WHERE id IN (${placeholders})`
          ).run(...rawIds);
          console.log(`[delete] cleared prompt from ${result.changes} raw_messages`);
        }
      } catch (e) {
        console.error('[delete] DB cleanup error:', e.message);
      }
    }

    // 幂等：文件本就没了也算删除成功 —— DELETE 的目标「这张图不存在了」已经达成。
    // 否则 DB 里那些指向已丢失文件的「幽灵引用」会让界面上那张卡片永远卡住、点多少次都失败。
    return removed ? { ok: true } : { ok: true, missing: true };
  } catch (err) {
    console.error('[delete] error:', err.message);
    return { ok: false, error: 'Delete failed: ' + err.message, status: 500 };
  }
}

// DELETE /api/images/delete — 删除图片文件，不清理 DB 引用
router.delete('/delete', (req, res) => {
  const r = deleteOneImage(req.body?.url);
  if (!r.ok) return res.status(r.status || 500).json({ error: r.error });
  invalidateGalleryCache();
  res.json({ success: true, missing: r.missing === true });
});

// POST /api/images/delete-batch — 批量删除（相册多选后用）Body: { urls: [] }
// 逐张复用 deleteOneImage（含聊天引用清理），成功后只失效一次相册缓存。
router.post('/delete-batch', (req, res) => {
  const urls = Array.isArray(req.body?.urls) ? req.body.urls : null;
  if (!urls) return res.status(400).json({ error: 'urls must be an array' });
  if (urls.length === 0) return res.json({ success: true, deleted: 0, failed: 0, failedItems: [] });
  // 上限兜底：一次别删太多，避免请求长时间挂着（前端也已限制）
  if (urls.length > 2000) return res.status(400).json({ error: '一次最多删除 2000 张' });

  let deleted = 0;
  const failedItems = [];
  for (const u of urls) {
    const r = deleteOneImage(u);
    if (r.ok) deleted++;
    else failedItems.push({ url: u, error: r.error });
  }
  if (deleted > 0) invalidateGalleryCache();
  console.log(`[delete-batch] 请求 ${urls.length} 张，成功 ${deleted}，失败 ${failedItems.length}`);
  res.json({ success: true, deleted, failed: failedItems.length, failedItems: failedItems.slice(0, 20) });
});

// POST /api/images/provider-health — 检查当前编辑中的图像服务
router.post('/provider-health', async (req, res) => {
  res.json(await checkImageProviderConnection(req.body || {}));
});

// GET /api/images/comfyui-health — 保留旧接口，同时检查当前选中的图像服务
router.get('/comfyui-health', async (req, res) => {
  res.json(await checkImageProviderConnection({ provider: config.comfyui.imageProvider }));
});

// GET /api/images/service-status — 后台持续探测得到的图片服务可用状态
router.get('/service-status', (req, res) => {
  res.json(getImageServiceStatus());
});

// ── 图片压缩 API ──

// GET /api/images/compress/status — 获取压缩状态（含立即压缩进度）
router.get('/compress/status', (req, res) => {
  res.json(getState());
});

// PUT /api/images/compress/config — 更新压缩配置
router.put('/compress/config', (req, res) => {
  const { enabled, compressionType: type } = req.body;
  if (type && !['oxipng', 'avif'].includes(type)) {
    return res.status(400).json({ error: 'compressionType must be "oxipng" or "avif"' });
  }
  const state = updateServiceConfig({ enabled, type });
  res.json(state);
});

// POST /api/images/compress/start — 启动立即压缩（全量，SSE 推送进度）
router.post('/compress/start', (req, res) => {
  const accepted = beginTaskSubmission(req, res);
  if (!accepted) return;
  const result = startFullCompression();
  if (result.error) {
    return res.status(409).json(result);
  }
  accepted(result);
});

// POST /api/images/compress/cancel — 取消正在进行的压缩
router.post('/compress/cancel', (req, res) => {
  const result = cancelCompression(req.body?.id);
  if (result.error) {
    return res.status(404).json(result);
  }
  res.json(result);
});

export default router;
