import path from 'node:path';
import { getDb, getGlobalRule, getWorldSetting } from '../db/index.js';
import { getSystemRulesWithWorld } from '../db/worldRepository.js';
import { config } from '../config.js';
import { DEFAULT_PRIVATE_CHAT_PERSONA, IMAGE_PROMPT_RULE, getWorldIntegrationRule } from '../builtinRules.js';
import { captureLlmRoute } from '../llm/llm-client.js';
import { chatSync as chatWithLorebook } from './lorebook/runtime.js';
import { extractImagePromptResponse, requestNonEmptyImagePrompt } from './imagePromptResponse.js';
import { generateImage, getLastWorkflowMode } from './imageSkill.js';
import { characterLoraActor } from './characterLoraPrompt.js';
import { parseCharacterLoras } from './groupImageLoraMatcher.js';
import { charArtistOverrideWithFallback } from './characterImageOpts.js';
import { buildCharacterPersona, buildImageCrossRefInfo, buildUserImageCrossRefInfo, extractCharacterEnglishName } from './characterPersona.js';
import { RAG_TIMEOUT_FAST_MS } from './imagePromptKnowledge.js';
import { appendOathRing } from './oathUtils.js';
import { invalidateGalleryCache } from './galleryCache.js';
import { saveBase64Image, deleteImageFileByUrl } from './imagePaths.js';
import { getCurrentActivity, isTempWoken } from './scheduleManager.js';
import { getLightNoteWithWeather } from './timeLight.js';
import { matchAll } from './characterSearch.js';
import { getUserName, matchUser } from './userSearch.js';
import { SHARED_IMAGE_PROMPT_RULE, buildSharedImageTask } from './privateChatImagePrompt.js';

function imageReferences(db, scanText, characterId) {
  const crossMatches = matchAll(scanText, characterId);
  let crossRefCharIdsForImage = [];
  const crossRefImageMsgs = [];
  const crossBlocks = [];
  if (crossMatches.length > 0) {
    const crossChars = crossMatches.map(m =>
      db.prepare('SELECT id, name, display_name, base_prompt, short_prompt, loras FROM characters WHERE id = ?').get(m.id)
    ).filter(Boolean);

    crossBlocks.push(...crossChars.map(c => {
      const name = extractCharacterEnglishName(c);
      return `[${c.display_name}${name ? ` / ${name}` : ''}]\n${buildImageCrossRefInfo(c)}`;
    }));

    crossRefCharIdsForImage = crossChars.map(c => c.id);
  }

  // 文本里提到用户本人时同样注入其资料（用户不是角色：没有 id、没有 LoRA）
  const referencesUser = !!matchUser(scanText);
  if (referencesUser) {
    crossBlocks.push(`[${getUserName()}]\n${buildUserImageCrossRefInfo()}`);
  }

  if (crossBlocks.length > 0) {
    crossRefImageMsgs.push({
      role: 'system',
      content: `【画面交叉参考】以下角色/用户的身份与外观信息必须体现在生成的画面中：\n\n${crossBlocks.join('\n\n')}${crossRefCharIdsForImage.length ? '\n\n入镜角色若在资料中有英文名，用该名字开始该人物的外观和动作描述。' : ''}`
    });
  }

  return { crossRefCharIdsForImage, crossRefImageMsgs, referencesUser };
}

function imageEnvironment(db, character, includeUserAppearance) {
  // ── 环境参考（Environment reference，置于 schedule 之前）──
  const weatherHint = (() => {
    try {
      const note = getLightNoteWithWeather();
      return note ? `Environment reference：${note}。` : '';
    } catch { return ''; }
  })();

  // ── 日程/状态上下文（不含天气光线，避免与 Environment reference 重复）──
  const scheduleCtx = (() => {
    try {
      const activity = getCurrentActivity(character.id);
      const tempWoken = isTempWoken(character.id);

      if (tempWoken) {
        const wakeMode = db.prepare('SELECT wake_mode FROM characters WHERE id = ?').get(character.id)?.wake_mode;
        const userName = config.user.nickname || '用户';
        let wakeDesc;
        if (wakeMode === 'phone') {
          wakeDesc = `你被${userName}的电话吵醒了，脑袋昏沉沉的。半睁着眼，睡眼惺忪，手机屏幕亮着，正在打哈欠，靠在床上看着手机。`;
        } else if (wakeMode === 'door' || wakeMode === 'shake') {
          const userAppearance = includeUserAppearance && config.user.appearance ? `（${config.user.appearance}）` : '';
          wakeDesc = `${userName}${userAppearance}紧急冲到你家把你叫醒了，你迷迷糊糊地睁开眼。${userName}用各种方式把你吵醒/摇醒了，你半坐在床上，穿着睡衣。**画面富有动感，动作激烈**`;
        } else {
          wakeDesc = `你刚被叫醒，脑袋还昏沉沉的。`;
        }
        const locStr = activity?.location ? `，正在【${activity.location}】附近` : '';
        return '【当前状态】' + wakeDesc + locStr;
      }

      if (!activity || !activity.activity || activity.activity === '自由时间') return '';
      return '【当前日程】你正在【' + activity.location + '】' + activity.activity + '。' + (activity.description ? activity.description + '。' : '');
    } catch { return ''; }
  })();

  return [weatherHint, scheduleCtx].filter(Boolean).join('\n\n');
}

/**
 * 构建生图描述请求的消息列表（破限词+画面规则置顶，人格在后）。
 * tool 为手机分享（来源与入镜标记决定构图），dialogue 为对话插画；始终使用受理时冻结的历史。
 */
export function buildImagePromptMessages(conversationId, character, source = { kind: 'dialogue' }, frozenHistory = null) {
  const db = getDb();
  const scene = source.kind === 'tool' ? source.scene : '';
  const isSharedImage = source.kind === 'tool';
  const isLivePhoto = isSharedImage && ['selfie', 'camera'].includes(source.image_source);

  // 1. 构建二次请求的消息列表（破限词+生图指令置顶，人格在后）
  const globalRules = getSystemRulesWithWorld({ roleplay: false });
  const world = getWorldSetting();
  // 整卡人格（统一入口，含生效外观注入）
  let personalityPrompt = buildCharacterPersona(character || {}, {
    variant: 'full', ...(isSharedImage && !isLivePhoto ? { outfits: null } : {}),
  }) || DEFAULT_PRIVATE_CHAT_PERSONA;
  const imagePromptRule = getGlobalRule('image_prompt');

  // 2. 加载最近 3 轮历史（生图任务只需锚点上下文，取太多稀释注意力）
  const history = frozenHistory || db.prepare(`
    SELECT role, content, prompt FROM raw_messages
    WHERE conversation_id = ? ORDER BY id DESC LIMIT 6
  `).all(conversationId).reverse();

  // 2.5 扫描历史消息中的交叉角色引用（用于生图 LoRA 合并 + LLM 上下文注入）
  const extractRealContent = (text) => {
    const idx = text.lastIndexOf('</dynamic_context>');
    return idx >= 0 ? text.slice(idx + '</dynamic_context>'.length).trim() : text;
  };
  const historyText = history.map(m => extractRealContent(m.content)).join('\n');
  const latestUser = extractRealContent(history.filter(m => m.role === 'user').pop()?.content || '');
  const scanText = isSharedImage ? scene : historyText + '\n' + latestUser + '\n' + scene;
  const { crossRefCharIdsForImage, crossRefImageMsgs, referencesUser } = imageReferences(db, scanText, character.id);

  const formatGuide = isSharedImage ? SHARED_IMAGE_PROMPT_RULE : imagePromptRule?.rule_content || '';

  // 用户关系描述（供生图参考，体现角色与 user 的关系）
  let userRelationContent = '';
  const userRel = db.prepare(
    'SELECT relationship_text, is_oath FROM user_relationships WHERE character_id = ?'
  ).get(character.id);
  if (userRel && userRel.relationship_text) {
    userRelationContent = `\n\n【你和user的关系】你是user的${userRel.relationship_text}。在生成包含你和user的合照或互动场景时，请通过人物姿态、表情、距离等方式体现这层关系。`;
  }
  if (userRel && userRel.is_oath) {
    const ringUserName = config.user.nickname || 'user';
    personalityPrompt = appendOathRing(personalityPrompt, character.id, ringUserName, { isFirstPerson: true });
  }

  const environment = !isSharedImage || isLivePhoto ? imageEnvironment(db, character, true) : '';

  // ── 画面规则 + 环境参考 + 日程上下文（去重：天气仅由 Environment reference 提供）──
  const userName = config.user.nickname || '用户';
  const lastTurnDialogue = (() => {
    const lastAssistantMsg = [...history].reverse().find(m => m.role === 'assistant');
    const lastUserMsg = [...history].reverse().find(m => m.role === 'user');
    const lines = [];
    if (lastUserMsg) lines.push(`${userName}: ${extractRealContent(lastUserMsg.content)}`);
    if (lastAssistantMsg) lines.push(`${character?.display_name || '角色'}: ${extractRealContent(lastAssistantMsg.content)}`);
    return lines.join('\n');
  })();
  const msgs = [
    // ── 首因效应：生图输出格式要求，最先一条 system 消息 ──
    { role: 'system', content: (globalRules ? globalRules + '\n\n' : '') + (isSharedImage
      ? `【当前画面生成规则·最高优先级】
【工具画面需求】是当前分享图片的唯一任务来源，图片来源、是否入镜与 scene 共同决定画面。
对话仅用于理解分享意图，不得据此另起剧情画面。当前状态只为当场拍摄提供不冲突的可选背景，不约束相册旧照或收藏图片。`
      : `【当前画面生成规则·最高优先级】
【最后一轮对话】是当前配图的唯一任务来源，必须先独立判断它实际要求描述变化完成后的最终状态。
【上一次画面环境描述】仅是可选的连续性参考，不是当前画面的默认模板，也不代表其中任何环境、构图或人物状态需要继续保留。
先根据最后一轮对话完整确定当前画面，再检查上一次画面；只有与当前意图明确相关、没有冲突且确有连续性价值的细节才可保留。无法确定是否需要保留时，一律不保留。
最后一轮对话直接或间接产生任何变化时，必须采用变化完成后的最终状态，彻底舍弃被替换的旧状态；禁止把新旧画面折中、叠加或并列描述。`) },
    ...(world ? [{ role: 'system', content: getWorldIntegrationRule('photo') }] : []),
    ...(formatGuide ? [{ role: 'system', content: formatGuide }] : []),
    // 用户资料与生效外观属于动态材料。
    ...(() => {
      const hasUserInfo = config.user.nickname || config.user.gender || config.user.appearance || config.user.persona;
      if (!hasUserInfo) return [];
      const u = config.user;
      const userName = u.nickname || '用户';
      const parts = [];
      parts.push(`对话中另一个人是"${userName}"`);
      if (u.gender) parts.push(`**性别：${u.gender}**（这是不可变更的事实，不受角色关系或场景影响）`);
      if (u.appearance) parts.push(`外观特征：${u.appearance}`);
      if (u.persona) parts.push(`其他说明：${u.persona}`);
      return [{
        role: 'system',
        content: `【对话对象】${parts.join('。')}。当你生成关于${userName}的图片（例如合照，互动的场景）的时候，需要严格遵循以上${userName}的特征，尤其是性别和外观。${userRelationContent}`
      }];
    })(),
    // ── 画面规则 + 环境参考（天气/光线/日程已整合到规则提示词中）──
    ...(environment ? [{ role: 'system', content: environment }] : []),
    // ── 人格（让 prompt 内容贴合角色）──
    { role: 'system', content: personalityPrompt },
    // ── 交叉角色生图上下文（在历史上下文之前，确保最后一个 system 聚焦对话）──
    ...crossRefImageMsgs,
    // ── 对话上下文（仅历史背景；最后一轮对话放入最终 user 消息）──
    // 同时剥离历史 prompt JSON 避免 token 浪费，并提取最近一轮 prompt 作为【上一次画面描述】
    ...(() => {
	    // 移除消息中任意位置的 {"prompt":"..."} JSON 块（支持弯引号变体，不锚定 $）
	    const stripPrompt = (content) => {
	      return content.replace(/\s*\{["'“”「」]?prompt["'“”「」]?\s*:\s*"[^]*?"\s*\}/g, '').trim();
	    };
      const extractPrompt = (content) => {
        // 提取完整的 {"prompt":"..."} JSON 块的描述文字
        const allMatches = [...content.matchAll(/\{["'“”「」]?prompt["'“”「」]?\s*:\s*"([^]*?)"\s*\}/g)];
        if (allMatches.length === 0) return null;
        return allMatches[allMatches.length - 1][1].trim();
      };

      const lastAssistantMsg = [...history].reverse().find(m => m.role === 'assistant');
      const lastUserMsg = [...history].reverse().find(m => m.role === 'user');
      const excludeSet = new Set([lastAssistantMsg, lastUserMsg].filter(Boolean));
      const filteredHistory = history.filter(m => !excludeSet.has(m));

      // 从历史 assistant 消息中提取最近一轮的 prompt，同时剥离所有 prompt JSON
      let lastScenePrompt = null;
      const cleanedHistory = filteredHistory.map(m => {
        const cleaned = stripPrompt(m.content);
        if (m.role === 'assistant') {
          const extracted = m.prompt || extractPrompt(m.content);
          if (extracted) lastScenePrompt = extracted;  // 持续覆盖，最终保留最新一轮
        }
        return { ...m, content: cleaned };
      });

      if (cleanedHistory.length === 0) return [];

      const contextBlock = {
        role: 'system',
        content: '【对话上下文】\n' + cleanedHistory.map(m => {
          const userName = config.user.nickname || '用户';
          const label = m.role === 'user' ? userName : (character?.display_name || '角色');
          return `${label}: ${m.content}`;
        }).join('\n\n')
        };

      // 如果存在上一轮画面，将它与历史对话合并为同一条 system 消息。
      if (lastScenePrompt && !isSharedImage) {
        contextBlock.content = `【上一次画面环境描述·仅供参考环境】：
下面是上一张图片的描述，不是本轮必须继承的状态。不要复述或照搬它。只有当【最后一轮对话】明确延续同一画面时，才选择性保留未被改变的必要细节；如果最后一轮能够独立构成新画面，或没有明确要求延续，则忽略下面的全部内容：
${lastScenePrompt}

${contextBlock.content}`;
      }
      return [contextBlock];
    })(),
    { role: 'user', content: isSharedImage
      ? `${lastTurnDialogue ? `【最后一轮对话·仅供理解分享意图】\n${lastTurnDialogue}\n\n` : ''}${buildSharedImageTask(source, character.display_name, userName)}`
      : `${lastTurnDialogue ? `【最后一轮对话】\n${lastTurnDialogue}\n\n` : ''}【当前任务】\n直接输出英文画面描述来描述【最后一轮对话】对应的配图。仅当最后一轮对话对应的画面需要出现${userName}时，才描述并使用${userName}的外观；否则不要让${userName}出现在画面中，也不要描述其特征。不要任何格式包装或额外文字。` },
  ];

  if (world) msgs.at(-1).content = '请遵循 <world_setting> 中的世界观设定。\n' + msgs.at(-1).content;
  const stableIndex = (world ? 1 : 0) + (formatGuide ? 1 : 0);
  return { msgs, crossRefCharIdsForImage, referencesUser, personalityPrompt, lastTurnDialogue,
    imageSource: isSharedImage ? { image_source: source.image_source, include_self: source.include_self } : undefined,
    includeCharacter: isSharedImage ? source.include_self : true,
    ragQuery: isSharedImage ? scene : lastTurnDialogue,
    lorebook: { personaTexts: [personalityPrompt], staticTexts: msgs.slice(0, stableIndex + 1).map(m => m.content), cacheBoundary: { index: stableIndex, offset: msgs[stableIndex].content.length }, history, characterName: character.display_name } };
}

/** 主动图片只扫描本轮开场白；较早的对话仍作为世界书的扫描历史冻结。 */
export function buildProactiveImagePromptMessages(db, character, { greeting, motiveName, history = [] }) {
  const world = getWorldSetting();
  const staticTexts = [
    getSystemRulesWithWorld({ roleplay: false }),
    world && getWorldIntegrationRule('photo'),
    getGlobalRule('image_prompt')?.rule_content || IMAGE_PROMPT_RULE.rule_content,
  ].filter(Boolean);
  const personalityPrompt = appendOathRing(
    buildCharacterPersona(character, { variant: 'full', person: '角色' }) || character.display_name,
    character.id, getUserName(), { isFirstPerson: false, charName: '角色' },
  );
  const { crossRefCharIdsForImage, crossRefImageMsgs, referencesUser } = imageReferences(db, greeting, character.id);
  const environment = imageEnvironment(db, character, matchUser(greeting));
  const msgs = [
    ...staticTexts.map(content => ({ role: 'system', content })),
    ...(environment ? [{ role: 'system', content: environment }] : []),
    { role: 'system', content: personalityPrompt },
    ...crossRefImageMsgs,
    { role: 'user', content: [
      `这次联系对方的动机是「${motiveName}」。角色刚发出的开场白如下。\n${greeting}`,
      world && '请遵循 <world_setting> 中的世界观设定。',
      '为这条开场白构思一幅对应的画面，直接输出英文画面描述，不要任何格式包装或额外文字。',
    ].filter(Boolean).join('\n\n') },
  ];
  const lastStatic = staticTexts.length - 1;
  return {
    msgs, crossRefCharIdsForImage, referencesUser, includeCharacter: true, ragQuery: greeting,
    lorebook: {
      personaTexts: [personalityPrompt], staticTexts,
      cacheBoundary: { index: lastStatic, offset: staticTexts[lastStatic].length },
      history, characterName: character.display_name,
    },
  };
}

function imageCharacterOptions(db, characterId, frozen) {
  // 旧任务快照可能没有冻结角色数据，仍按原有口径回读。
  const character = frozen.character || db.prepare('SELECT * FROM characters WHERE id=?').get(characterId);
  const crossCharacters = frozen.crossCharacters || (frozen.crossRefCharIdsForImage || [])
    .map(id => db.prepare('SELECT * FROM characters WHERE id=?').get(id)).filter(Boolean);
  const includeCharacter = frozen.includeCharacter !== false;
  const primaryLoras = includeCharacter ? parseCharacterLoras(character) : [];
  const actors = primaryLoras.length ? [characterLoraActor(character, { required: true })] : [];
  const options = { characterLoraActors: [...actors, ...crossCharacters.map(c => characterLoraActor(c))] };
  options.modSubjects = {
    scene: 'private', ids: [...(includeCharacter ? [characterId] : []), ...crossCharacters.map(c => c.id)],
    solo: includeCharacter && !crossCharacters.length && frozen.referencesUser === false,
  };
  if (includeCharacter && character?.custom_workflow) options.customWorkflow = character.custom_workflow;
  const loras = new Map();
  for (const lora of [...primaryLoras, ...crossCharacters.flatMap(parseCharacterLoras)]) {
    if (!loras.has(lora.path)) loras.set(lora.path, lora);
  }
  if (loras.size) options.loras = [...loras.values()];
  const artist = charArtistOverrideWithFallback(character, crossCharacters);
  if (artist != null) options.artist = artist;
  return options;
}

/** 每次异步返回后都复核绑定。清空、撤回或删除角色可以在任意等待期间完成。 */
export async function executePrivateImage(conversationId, { taskId, rawId, messageId, prompt }, frozen, notify) {
  const db = getDb();
  const current = db.prepare(`SELECT m.images,p.user_raw_id FROM private_image_bindings p
    JOIN messages m ON m.id=p.message_id AND m.raw_id=p.raw_id
    JOIN image_tasks t ON t.id=p.task_id AND t.status IN ('pending','running')
    WHERE p.conversation_id=? AND p.task_id=? AND p.raw_id=? AND p.message_id=?`).bind(conversationId, taskId, rawId, messageId);
  const binding = current.get();
  if (!binding) return;
  const proactive = binding.user_raw_id == null;

  try {
    if (!prompt) {
      // low：从已冻结的单轮对话构思一幅图，不需要长推理。
      const route = captureLlmRoute(proactive ? 'private.greetingImage' : 'private.image');
      const output = await requestNonEmptyImagePrompt(() => chatWithLorebook(frozen.msgs, {
        ...route, temperature: 0.7, thinkingEffort: 'low', label: proactive ? '主动聊天配图' : '私聊生图', lorebook: frozen.lorebook,
      }), { emptyRetries: 1 });
      if (!current.get()) return;
      prompt = extractImagePromptResponse(output);
      if (!prompt) throw new Error('模型未返回图像描述');
      if (!proactive) db.prepare('UPDATE raw_messages SET prompt=? WHERE id=?').run(prompt, rawId);
    }
    db.prepare("UPDATE image_tasks SET status='running',prompt_original=?,prompt_refined=? WHERE id=?").run(prompt, prompt, taskId);

    const result = await generateImage(prompt, {
      scene: proactive ? 'moments' : 'chat',
      ...(proactive ? { promptScene: 'proactive', priority: 'low' } : {}),
      ragQuery: frozen.ragQuery || '', ragTimeoutMs: RAG_TIMEOUT_FAST_MS,
      ...frozen.imageConfig,
      ...imageCharacterOptions(db, Number(conversationId.slice(5)), frozen),
      onProgress(progress) {
        if (progress.stage === 'retrying') {
          notify('generate_retrying', { taskId, attempt: progress.attempt, maxRetries: progress.maxRetries });
        } else {
          notify('generate_progress', { taskId, ...progress });
        }
      },
    });
    if (!result.success || !result.images?.length) throw new Error(result.error || '未生成图片');
    const urls = [];
    try {
      const saved = db.transaction(() => {
        const row = current.get();
        if (!row) return false;
        for (const [i, img] of result.images.entries()) {
          const filename = `${Date.now()}_${taskId}_${i}_${path.basename(img.filename || 'comfy.png')}`;
          urls.push(saveBase64Image('chat', filename, img.base64));
        }
        let previousImages;
        try { previousImages = JSON.parse(row.images || '[]'); } catch { previousImages = []; }
        const merged = [...new Set([...(Array.isArray(previousImages) ? previousImages : []), ...urls])];
        db.prepare('UPDATE messages SET images=? WHERE id=?').run(JSON.stringify(merged), messageId);
        const refined = result.promptRefined || prompt;
        if (proactive) db.prepare('UPDATE raw_messages SET prompt=? WHERE id=?').run(refined, rawId);
        db.prepare(`UPDATE image_tasks SET status='done',prompt_refined=?,output_paths=?,workflow_template=?,finished_at=datetime('now') WHERE id=?`)
          .run(refined, JSON.stringify(urls), result.wfMode ?? null, taskId);
        return true;
      }).immediate();
      if (!saved) return;
    } catch (error) {
      for (const url of urls) deleteImageFileByUrl(url);
      throw error;
    }
    invalidateGalleryCache();
    notify('generate_done', { taskId, images: result.images.map((image, i) => ({ ...image, url: urls[i] })), source: result.source });
  } catch (error) {
    if (!current.get()) return;
    db.prepare(`UPDATE image_tasks SET status='failed',error_message=?,workflow_template=?,finished_at=datetime('now') WHERE id=?`)
      .run(error.message, getLastWorkflowMode() ?? null, taskId);
    notify('generate_error', { taskId, error: error.message });
  }
}
