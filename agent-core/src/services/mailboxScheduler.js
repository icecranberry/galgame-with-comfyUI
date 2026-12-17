import { chatWithPreset } from './presets/narrative.js';
import { getDb, getSystemRulesWithWorld, getWorldSetting, getGlobalRule } from '../db/index.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { appendOathRing } from './oathUtils.js';
import { chatSync } from './lorebook/runtime.js';
import { generateImage } from './imageSkill.js';
import { charArtistOverride } from './characterImageOpts.js';
import { buildCharacterPersona } from './characterPersona.js';
import { recordCompletedImageTask } from './imageTaskRecorder.js';
import { broadcast } from './unifiedStreamBus.js';
import { saveBase64Image } from './imagePaths.js';
import { hybridSearch } from './memorySearch.js';
import { loadEmotionState, stateToPrompt } from './emotionEngine.js';
import { formatScheduleContext } from './scheduleManager.js';
import { getTimeLight } from './timeLight.js';
import { config } from '../config.js';
import { ensureFontForCharacter } from './handwritingFontService.js';
import { createCharacterTownLifeContext } from './characterTownLifeContext.js';
import { createTownActorRegistry } from './town/townActorRegistry.js';
import { speakLetter } from './speechService.js';

const CHECK_INTERVAL = 60 * 1000;

// 思考强度 low（默认），以角色口吻接住来信，配图按固定结构填写。
const MAILBOX_REPLY_RULES = `你是后续人设中的角色，以自己的口吻给来信人写一封回信。
- 先接住来信里最想回应的一件事。用自己的反应或一件相关的生活小事接话，不逐项复述来信。沿用双方已经形成的称呼和交往分寸。
- 要不要安慰、调侃或认真解释，由角色性格和来信内容决定。随手写来的小事也可以随口回应，不必把每封信都写得感人。事情说完就收笔，不用客套话或感悟另起一段。

只返回一个合法的 JSON 对象，下列字段均必填且为字符串。示例只演示结构，内容按这封来信写。禁止代码围栏、解释和额外字段。
- text：中文回信正文，遵守本次给出的字数范围。示例按短来信档书写。
- paperPrompt：英文信纸画面。中间大面积留白，无衬线和装饰，四周的纹样和颜色符合角色性格。
- portraitPrompt：英文第三人称照片，描绘角色本人在哪里写信、当时的动作、神态与光线。外貌以角色资料为准，角色不看镜头。
- illustrationPrompt：英文配图，取回信里提到的一个具体场景或意象。
{"text":"你说那把伞又卡住了，上次在门口你还硬说它只是不肯听你的。我下班时路过修伞摊，顺口问了摊主。他说多半是伞骨顶住了，下回别去拽伞面，拿过来他看看。伞先搁在门边吧。你明天要是赶着出门，就拿我那把蓝的，伞柄上绑着一段白线，别拿成楼下那把漏雨的。","paperPrompt":"Blank ivory stationery with a wide unlined writing area and small blue umbrella motifs along the outer corners.","portraitPrompt":"A woman writes a letter by a kitchen window in late afternoon light, the pen poised above the paper, looking down at her desk.","illustrationPrompt":"A folded blue umbrella with a short white thread tied around the handle rests beside a wooden door."}`;

let timer = null;
let processing = false;

export function startMailboxScheduler() {
  if (timer) return;

  // ── 启动时回收僵尸信件：上一进程非正常退出时 status 可能卡在 processing ──
  const db = getDb();
  const stuck = db.prepare(`UPDATE mailbox_letters SET status = 'pending', retry_count = 0 WHERE status = 'processing'`).run();
  if (stuck.changes > 0) {
    console.log(`[mailboxScheduler] recovered ${stuck.changes} stuck processing letter(s)`);
  }

  console.log('[mailboxScheduler] 吾之夜鸦，衔回那些敢在暗处停留的密函！（信箱每 60 秒检查一次）');
  timer = setInterval(checkAndProcess, CHECK_INTERVAL);
  timer.unref();
  checkAndProcess();
}

export function stopMailboxScheduler() {
  if (timer) { clearInterval(timer); timer = null; }
}

async function checkAndProcess() {
  if (processing) return;
  processing = true;
  try {
    const db = getDb();
    const pending = db.prepare(`
      SELECT ml.*, c.id AS char_id, c.display_name, c.name, c.base_prompt,
             c.emotion_baseline, c.avatar_path, c.custom_workflow, c.loras, c.artist_override
      FROM mailbox_letters ml
      LEFT JOIN characters c ON ml.character_id = c.id
      WHERE ml.direction = 'user_to_char'
        AND ml.status = 'pending'
        AND ml.reply_at <= datetime('now')
      ORDER BY ml.reply_at ASC
      LIMIT 1
    `).get();

    if (!pending) return;

    console.log(`[mailboxScheduler] processing letter #${pending.id} for character "${pending.display_name}"`);
    await processReply(db, pending);
  } catch (err) {
    console.error('[mailboxScheduler] check error:', err.message);
  } finally {
    processing = false;
  }
}

async function processReply(db, letter) {
  const letterId = letter.id;
  const charId = letter.char_id || letter.character_id;
  const charName = letter.display_name || letter.name;
  // 整卡人格（统一入口，含生效外观注入）；JOIN 行的 id 是信件 id，重映射为角色 id 供外观查询
  const charBasePrompt = buildCharacterPersona(
    { id: charId, base_prompt: letter.base_prompt, short_prompt: letter.short_prompt },
    { variant: 'full' }
  );
  const charLoras = safeJSON(letter.loras, []);
  const charCustomWorkflow = letter.custom_workflow || null;

  // 标记 processing + 广播
  db.prepare('UPDATE mailbox_letters SET status = ? WHERE id = ?').run('processing', letterId);
  broadcast('reply_processing', {
    letter_id: letterId,
    character_id: letter.character_id,
    character_name: charName,
  });

  try {
    // ── 步骤0: 确保角色已分配手写字体（向后兼容，旧角色首次回信时自动补选）──
    let handwritingFont = '';
    try {
      handwritingFont = await ensureFontForCharacter(charId);
    } catch (err) {
      console.warn(`[mailboxScheduler] font ensure failed for char #${charId}:`, err.message);
    }

    // ── 步骤1: LLM 生成回信 + 3 段生图 prompt ──
    const data = await generateReplyData(charId, charName, charBasePrompt, letter.content, letter.emotion_baseline);
    if (!data || !data.text) throw new Error('LLM reply generation returned empty');

    // ── 步骤2: 并发生成3张图（使用 LLM 输出的 prompt，朋友圈画师串） ──
    const genOverrides = {};
    const charArtist = charArtistOverride(letter);
    if (charArtist !== null) genOverrides.artist = charArtist;
    const [paperResult, portraitResult, illustrationResult] = await Promise.all([
      generateImageSafe(data.paperPrompt, charLoras, charCustomWorkflow, { width: 1200, height: 900, disableRAG: true, ...genOverrides }),
      generateImageSafe(data.portraitPrompt, charLoras, charCustomWorkflow, {
        modSubjects: { scene: 'mailbox', ids: [charId], solo: true },
        width: 900, height: 1200, disableRAG: true, ...genOverrides,
      }),
      generateImageSafe(data.illustrationPrompt, charLoras, charCustomWorkflow, { width: 1200, height: 900, disableRAG: true, ...genOverrides }),
    ]);

    if (!paperResult || !portraitResult || !illustrationResult) {
      const f = [];
      if (!paperResult) f.push('paper');
      if (!portraitResult) f.push('portrait');
      if (!illustrationResult) f.push('illustration');
      throw new Error(`Image generation failed: ${f.join(', ')}`);
    }

    // ── 步骤3: 保存 ──
    const ts = Date.now();
    const paperPath = saveBase64Image('mailbox', `paper_${letterId}_${ts}.png`, paperResult.image.base64);
    const portraitPath = saveBase64Image('mailbox', `portrait_${letterId}_${ts}.png`, portraitResult.image.base64);
    const illustrationPath = saveBase64Image('mailbox', `illustration_${letterId}_${ts}.png`, illustrationResult.image.base64);

    const mailboxTasks = [
      ['paper', data.paperPrompt, paperResult, paperPath, '1200x900'],
      ['portrait', data.portraitPrompt, portraitResult, portraitPath, '900x1200'],
      ['illustration', data.illustrationPrompt, illustrationResult, illustrationPath, '1200x900'],
    ];
    for (const [kind, originalPrompt, generated, outputPath, resolution] of mailboxTasks) {
      recordCompletedImageTask({
        conversationId: `char_${charId}_mailbox_${kind}`,
        promptOriginal: originalPrompt,
        promptRefined: generated.promptRefined || originalPrompt,
        outputPaths: [outputPath],
        style: config.comfyui.momentsArtist,
        resolution,
        workflowTemplate: generated.wfMode,
        db,
      });
    }

    db.prepare(`
      UPDATE mailbox_letters
      SET status = 'completed',
          direction = 'char_to_user',
          reply_content = ?,
          paper_path = ?,
          portrait_path = ?,
          illustration_path = ?,
          is_read = 0,
          replied_at = datetime('now')
      WHERE id = ?
    `).run(data.text, paperPath, portraitPath, illustrationPath, letterId);

    console.log(`[mailboxScheduler] letter #${letterId} reply completed`);

    condenseAndSave(db, letterId, data.text).catch(err => {
      console.error(`[mailboxScheduler] condense #${letterId} failed:`, err.message);
    });

    const fullLetter = db.prepare(`
      SELECT ml.*, c.display_name, c.avatar_path, c.handwriting_font
      FROM mailbox_letters ml
      LEFT JOIN characters c ON ml.character_id = c.id
      WHERE ml.id = ?
    `).get(letterId);

    broadcast('reply_ready', {
      letter_id: letterId,
      character_id: letter.character_id,
      character_name: charName,
      character_avatar: fullLetter.avatar_path,
      title: fullLetter.title,
      content: fullLetter.content,
      reply_content: data.text,
      paper_path: paperPath,
      portrait_path: portraitPath,
      illustration_path: illustrationPath,
      handwriting_font: fullLetter.handwriting_font || handwritingFont || '',
      is_read: 0,
    });

    // 自动阅读：写信时勾选了「自动阅读」，回信生成后立即检测角色声音并开始合成 TTS
    if (letter.auto_read) {
      try {
        speakLetter(letterId);
        console.log(`[mailboxScheduler] letter #${letterId} auto-read speech queued`);
      } catch (err) {
        if (err?.code !== 'VOICE_NOT_CONFIGURED') {
          console.warn(`[mailboxScheduler] letter #${letterId} speech failed:`, err?.message || err);
        }
      }
    }

  } catch (err) {
    console.error(`[mailboxScheduler] letter #${letterId} failed:`, err.message);

    const retryCount = (letter.retry_count || 0) + 1;
    const backoffMs = retryCount <= 1 ? 120000 : retryCount <= 2 ? 300000 : 600000;
    const nextRetry = new Date(Date.now() + backoffMs).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');
    db.prepare('UPDATE mailbox_letters SET status = ?, retry_count = ?, reply_at = ? WHERE id = ?')
      .run('pending', retryCount, nextRetry, letterId);
    console.log(`[mailboxScheduler] letter #${letterId} retry ${retryCount} → backoff ${backoffMs / 1000}s`);
  }
}

// ══════════════════════════════════════════════════════════════
//  多层 prompt 构建 + LLM 调用 → JSON { text, paperPrompt, portraitPrompt, illustrationPrompt }
// ══════════════════════════════════════════════════════════════

async function generateReplyData(charId, charName, charBasePrompt, userContent, emotionBaselineRaw) {
  const db = getDb();
  const convId = `char_${charId}`;
  const msgs = [];

  const userName = config.user.nickname || '用户';

  // 通用回信与配图规范先于角色、来信、近期记录和动态篇幅。
  const hasWorld = Boolean(getWorldSetting());
  const imageGuide = getGlobalRule('image_prompt')?.rule_content || '';
  const replyRules = imageGuide ? `${MAILBOX_REPLY_RULES}\n\n【生图提示词编写规范】\n${imageGuide}` : MAILBOX_REPLY_RULES;
  const staticTexts = [
    getSystemRulesWithWorld({ roleplay: false }),
    hasWorld && getWorldIntegrationRule('interaction'),
    replyRules,
  ].filter(Boolean);
  msgs.push(...staticTexts.map(content => ({ role: 'system', content })));
  const cacheBoundary = { index: msgs.length - 1, offset: replyRules.length };

  // 角色完整人格与当前誓约信息
  const ringUserName = config.user.nickname || 'user';
  const basePromptWithRing = appendOathRing(charBasePrompt, charId, ringUserName, { isFirstPerson: true });
  msgs.push({ role: 'system', content: basePromptWithRing });

  // 朋友圈、对话和记忆
  const mat2Parts = [];

  const recentMoments = db.prepare(`
    SELECT mp.content, mp.created_at FROM moment_posts mp
    WHERE mp.character_id = ? AND mp.status = 'done'
    ORDER BY mp.created_at DESC LIMIT 2
  `).all(charId);
  if (recentMoments.length > 0) {
    mat2Parts.push('【角色最近发过的朋友圈】\n' + recentMoments.map(m => `- ${m.content.slice(0, 80)}`).join('\n'));
  }

  const recentMsgs = db.prepare(`
    SELECT role, content FROM raw_messages WHERE conversation_id = ? AND role IN ('user','assistant')
    ORDER BY id DESC LIMIT 10
  `).all(convId).reverse();
  if (recentMsgs.length > 0) {
    mat2Parts.push('【最近对话记录】\n' + recentMsgs.map(m =>
      `${m.role === 'user' ? userName : charName}：${m.content.slice(0, 120)}`
    ).join('\n'));
  }

  const memories = await hybridSearch(userContent, { conversationId: convId, topK: 3, timeoutMs: 15000 }).catch(() => []);
  if (memories.length > 0) {
    mat2Parts.push('【相关长期记忆】\n' + memories.map(m => `- [${m.memory_type || '记忆'}] ${m.judgment}`).join('\n'));
  }

  const latestSummary = db.prepare(`
    SELECT summary FROM rolling_summaries WHERE conversation_id = ? ORDER BY id DESC LIMIT 1
  `).pluck().get(convId);
  if (latestSummary) mat2Parts.push(`【最近对话摘要】${latestSummary}`);

  // 关键记忆碎片
  const topMemory = db.prepare(`
    SELECT judgment FROM memory_fragments
    WHERE conversation_id = ? AND status = 'active'
    ORDER BY COALESCE(updated_at, created_at) DESC LIMIT 1
  `).pluck().get(convId);
  if (topMemory) mat2Parts.push(`【关键记忆】${topMemory}`);

  if (mat2Parts.length > 0) msgs.push({ role: 'system', content: mat2Parts.join('\n\n') });

  // 用户信息、关系、好感度、画像和 VAD
  const rel3Parts = [];

  // 用户完整信息
  const userFields = [];
  if (config.user.nickname) userFields.push(`名字：${config.user.nickname}`);
  if (config.user.gender) userFields.push(`性别：${config.user.gender}`);
  if (config.user.appearance) userFields.push(`外观：${config.user.appearance}`);
  if (config.user.persona) userFields.push(`其他：${config.user.persona}`);
  if (userFields.length > 0) {
    rel3Parts.push('【' + userName + ' 的信息】\n' + userFields.join('\n'));
  }

  // 角色与用户的关系 + 好感度
  const userRel = db.prepare('SELECT relationship_text, affinity, is_oath FROM user_relationships WHERE character_id = ?').get(charId);
  if (userRel?.relationship_text) {
    rel3Parts.push(`你是 ${userName} 的"${userRel.relationship_text}"。${userName} 对你好感度：${Math.round(userRel.affinity || 50)}/100。`);
  }
  if (userRel?.is_oath) {
    rel3Parts.push(`你和 ${userName} 之间有一个重要的约定——${userName} 曾送过你一枚戒指，这代表了独一无二的羁绊和承诺。在写信时，你的情感中会自然地带有"你是我最重要的人"的底色。`);
  }

  // 用户画像（角色视角）
  const portraits = db.prepare(`
    SELECT trait_type, content FROM user_portraits WHERE character_id = ? ORDER BY id
  `).all(charId);
  if (portraits.length > 0) {
    const groups = {};
    for (const p of portraits) { (groups[p.trait_type] ||= []).push(p.content); }
    const label = { personality: '性格', preference: '偏好' };
    const lines = Object.entries(groups).map(([k, v]) => `- ${label[k] || k}：${v.join('；')}`);
    rel3Parts.push(`【你眼中 ${userName} 的画像】\n${lines.join('\n')}`);
  }

  // VAD 情绪
  try {
    const baseline = safeJSON(emotionBaselineRaw, { valence: 0.5, arousal: 0.5, dominance: 0.5 });
    const emotionState = loadEmotionState(convId, baseline);
    const vadPrompt = stateToPrompt(emotionState);
    if (vadPrompt) rel3Parts.push(vadPrompt);
  } catch {}

  if (rel3Parts.length > 0) msgs.push({ role: 'system', content: rel3Parts.join('\n\n') });

  // 当前日程和光线
  const ctx4Parts = [];

  const scheduleCtx = formatScheduleContext(charId, new Date(), { consumeGroggy: false });
  if (scheduleCtx) ctx4Parts.push(scheduleCtx);

  const tl = getTimeLight();
  if (tl?.timeDesc) {
    ctx4Parts.push(`当前时间：${tl.timeDesc}。光线氛围：${tl.lightNote || ''}`);
  }

  if (ctx4Parts.length > 0) msgs.push({ role: 'system', content: ctx4Parts.join('\n') });

  // 最近信箱往来历史
  const recentLetters = db.prepare(`
    SELECT content, reply_content,
           CAST(julianday('now') - julianday(replied_at) AS INTEGER) AS days_ago
    FROM mailbox_letters
    WHERE character_id = ? AND direction = 'char_to_user' AND status = 'completed'
      AND content != '' AND reply_content != ''
    ORDER BY replied_at DESC
    LIMIT 3
  `).all(charId);

  if (recentLetters.length > 0) {
    const historyLines = recentLetters.map(l => {
      const daysLabel = formatRelativeDay(l.days_ago);
      return `【${daysLabel}的来信】
${userName}的来信：
${l.content}

你的回信：
${l.reply_content}`;
    });
    msgs.push({ role: 'system', content: `以下是你们最近的写信记录，你可以参考这些内容，让回信更有连续性和生活感：\n\n${historyLines.join('\n\n---\n\n')}` });
  }

  // 末条 user 提供来信、这封回信的篇幅及任务。
  const userLen = (userContent || '').length;
  const textRange = userLen < 30 ? '100~300字' : userLen <= 50 ? '200~400字' : '300~500字';

  const taskMsg = `【${userName} 的来信】\n${userContent}\n\n请以「${charName}」的身份回信，正文 ${textRange}。\n${hasWorld ? '请遵循 <world_setting> 中的世界观设定。\n' : ''}按固定格式仅返回一个 JSON 对象。`;

  msgs.push({ role: 'user', content: taskMsg });

  // ── 调用 LLM ──
  // Read after memory retrieval awaits, immediately before the existing reply request.
  if (config.features.town === true) {
    try {
      const lifeContext = createCharacterTownLifeContext({ db, clock: { now: Date.now },
        registry: createTownActorRegistry(db), timeZone: config.town.timeZone })(charId);
      if (lifeContext) msgs.splice(msgs.length - 1, 0, { role: 'system', content: lifeContext });
    } catch (error) {
      console.warn('[mailboxScheduler] town life records unavailable:', error.message);
    }
  }
  try {
    const history = recentLetters.slice().reverse().flatMap(letter => [
      { role: 'user', name: userName, content: letter.content },
      { role: 'assistant', name: charName, content: letter.reply_content },
    ]);
    history.push({ role: 'user', name: userName, content: userContent });
    const raw = await chatWithPreset(msgs, {
      presetPlacement: 'cache', temperature: 0.7, response_format: { type: 'json_object' }, featureId: 'mail.reply', label: '信箱回信助手',
      lorebook: { staticTexts, cacheBoundary, personaTexts: [basePromptWithRing], characterName: charName, userName, history },
    });
    return parseReplyJSON(raw, userContent);
  } catch (err) {
    console.error('[mailboxScheduler] LLM reply error:', err.message);
    return null;
  }
}

// ══════════════════════════════════════════════════════════════
//  JSON 解析 + fallback
// ══════════════════════════════════════════════════════════════

function parseReplyJSON(raw, userContent) {
  if (!raw) return null;
  const clean = raw.trim();

  // 1) 直接 JSON.parse
  try { const p = JSON.parse(clean); return validate(p); } catch {}

  // 2) 提取 ```json 代码块
  const block = clean.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (block) {
    try { const p = JSON.parse(block[1]); return validate(p); } catch {}
  }

  // 3) 提取首个 {...} 块（允许跨行）
  const obj = clean.match(/\{[\s\S]*\}/);
  if (obj) {
    try { const p = JSON.parse(obj[0]); return validate(p); } catch {}
  }

  // 4) fallback: 把整段当 text，用默认 prompt
  console.log('[mailboxScheduler] JSON parse failed, using raw text fallback');
  return {
    text: clean.slice(0, 600),
    paperPrompt: 'decorative letter paper, elegant stationery, floral border, soft cream tones, large blank center area',
    portraitPrompt: 'close-up portrait, sitting at a desk writing a letter, warm candlelight, contemplative expression',
    illustrationPrompt: 'dreamy illustration, warm colors, ethereal atmosphere, storybook style',
  };
}

function validate(parsed) {
  if (!parsed || (!parsed.text && !parsed.paperPrompt && !parsed.portraitPrompt && !parsed.illustrationPrompt)) return null;
  return {
    text: (parsed.text || '').trim(),
    paperPrompt: (parsed.paperPrompt || '').trim(),
    portraitPrompt: (parsed.portraitPrompt || '').trim(),
    illustrationPrompt: (parsed.illustrationPrompt || '').trim(),
  };
}

// ══════════════════════════════════════════════════════════════
//  图片生成 helper
// ══════════════════════════════════════════════════════════════

async function generateImageSafe(prompt, charLoras, charCustomWorkflow, overrides = {}) {
  if (!prompt) return null;
  try {
    const result = await generateImage(prompt, {
      artist: config.comfyui.momentsArtist,
      loras: charLoras,
      customWorkflow: charCustomWorkflow,
      scene: 'mailbox',
      ...overrides,
    });
    if (result.success && result.images && result.images.length > 0) {
      return {
        image: result.images[0],
        promptRefined: result.promptRefined || prompt,
        wfMode: result.wfMode,
      };
    }
    console.error(`[mailboxScheduler] image fail: ${result?.error || 'unknown'}`);
    return null;
  } catch (err) {
    console.error(`[mailboxScheduler] image exception:`, err.message);
    return null;
  }
}

async function condenseAndSave(db, letterId, text) {
  if (!text) return;
  const msgs = [
    { role: 'system', content: '你是一个文字浓缩助手。把输入的文字浓缩为一句话，不超过50字。只返回浓缩后的文字，不要输出任何解释。' },
    { role: 'user', content: `请浓缩以下文字：\n${text}` },
  ];
  const condensed = await chatSync(msgs, { temperature: 0.3, featureId: 'mail.condense', label: '信箱浓缩助手', lorebook:false });
  const result = (condensed || '').trim().slice(0, 50);
  if (result) {
    db.prepare('UPDATE mailbox_letters SET content_short = ? WHERE id = ?').run(result, letterId);
    console.log(`[mailboxScheduler] letter #${letterId} condensed: "${result}"`);
  }
}

function safeJSON(raw, fallback) {
  if (!raw) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}

function formatRelativeDay(days) {
  if (days == null) return '之前';
  if (days === 0) return '今天';
  if (days === 1) return '昨天';
  if (days === 2) return '前天';
  return `${days}天前`;
}
