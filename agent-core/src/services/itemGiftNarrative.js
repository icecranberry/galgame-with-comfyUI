/**
 * NPC 道具的「礼物叙事」。
 *
 * 小镇货摊买来的道具（backpack_items.source_type = 'trade'）不是加 NPC 好感的消耗品，
 * 而是送给酒馆角色的礼物：使用时由 LLM 写一段「TA 收到这件东西会怎么用它」的小故事，
 * 再配一张图。展示口径与小镇服务/打工一致（图片 + 描述），前端复用 TownServiceStage 的胶片样式。
 */
import { getDb, getSystemRules, getWorldSetting } from '../db/index.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { captureLlmRoute } from '../llm/llm-client.js';
import { config } from '../config.js';
import { prepareNarrativePrompt } from './presets/narrative.js';
import { extractFirstJson, repairJson } from './eventGenerator.js';
import { SCENE_EXPRESSION_RULES } from './eventExpressionRules.js';
import { buildCharacterPersona } from './characterPersona.js';
import { generateImageRaw } from './imageSkill.js';
import { saveBase64Image } from './imagePaths.js';
import { broadcast } from './unifiedStreamBus.js';
import { percentFromProgress } from './town/progressPercent.js';

export const ITEM_GIFT_PROGRESS_EVENT = 'item_gift_progress';
export const ITEM_GIFT_READY_EVENT = 'item_gift_ready';
const GIFT_SCENE = 'gifts';
const TALE_MAX = 500;

// 思考强度 low（默认），写一段具体的礼物使用场景并配图。
const GIFT_TALE_RULES = `用紧贴收礼者的第三人称写礼物送到手后发生的一件事，写这个人会怎么用它。
${SCENE_EXPRESSION_RULES}
写出一个具体动作和至少一句当场的对白。顺手用上礼物、发现它的一个方便之处都可以成为落点，不强加意外或反差。把它当作日常礼物，故事里不出现「道具」「系统」。

只返回一个合法的 JSON 对象。严格使用示例的字段和结构，两个字段均必填，内容围绕本次礼物。禁止代码围栏、解释和额外字段。
- tale：中文小故事，120～220 字，单段。
- prompt：60～140 个英文词，写成单段，只描绘收礼者。交代外貌、衣着、使用礼物时的动作和表情、地点、时间、光线、镜头角度和画面风格。
{"tale":"她把新杯子带回柜台，先拿抹布擦了一遍。杯耳宽，连她那只还缠着绷带的手也能伸进去。她原想给新杯子留个好位置，挪开糖罐才发现，刚好能放在每天顺手摸到的地方。水一倒满，杯底压住了老是卷起来的账纸。她低头看了两眼，对门口说：「别找镇纸了，这个顶上。」关店前，她又倒了半杯热水，杯子还是留在原处。","prompt":"A dark haired woman in a rolled sleeve linen shirt stands behind a small wooden shop counter near closing time. Her lightly bandaged hand fits through the broad handle of a new blue ceramic mug as she sets it on the curling edge of an account sheet. A sugar jar has been nudged aside. She looks down with quiet satisfaction. Warm light from a single desk lamp, eye level three quarter framing, softly textured slice of life illustration."}`;

/** 进行中的礼物叙事：一次性任务，进程内保存即可（刷新页面后重来）。 */
const tasks = new Map();
let sequence = 0;

export function getGiftNarrative(id) {
  return tasks.get(id) || null;
}

function stripFence(content) {
  return String(content || '')
    .replace(/^\s*```(?:[a-z]+)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim();
}

function buildGiftRequest({ item, character }) {
  const name = character?.display_name || '对方';
  const persona = buildCharacterPersona(character, { variant: 'short' }) || '';
  const worldSetting = getWorldSetting();
  const staticTexts = [
    [getSystemRules({ roleplay: false }), worldSetting].filter(Boolean).join('\n\n'),
    worldSetting && getWorldIntegrationRule('interaction'),
    GIFT_TALE_RULES,
  ].filter(Boolean);
  const giftContext = [
    '【本次礼物】',
    `玩家把自己在小镇货摊上买来的一件东西送给了「${name}」。`,
    `道具名：${item?.name || '一件小东西'}`,
    `道具描述：${item?.description || '（没有更多说明）'}`,
  ].join('\n');
  const task = [giftContext, worldSetting && '请遵循 <world_setting> 中的世界观设定。',
    `写「${name}」收到这份礼物后的经历及其配图描述，按固定格式仅返回一个 JSON 对象。`].filter(Boolean).join('\n\n');
  const messages = staticTexts.map(content => ({ role: 'system', content }));
  const cacheBoundary = { index: messages.length - 1, offset: GIFT_TALE_RULES.length };
  if (persona.trim()) messages.push({ role: 'system', content: persona });
  messages.push({ role: 'user', content: task });
  return {
    messages,
    lorebook: {
      staticTexts, cacheBoundary, personaTexts: persona.trim() ? [persona] : [],
      characterName: character?.display_name,
      history: [{ role: 'user', content: giftContext }],
    },
  };
}

export function buildGiftMessages(input) {
  return buildGiftRequest(input).messages;
}

export function parseGiftPayload(text) {
  const json = extractFirstJson(stripFence(text));
  if (!json) throw new Error('GIFT_JSON_MISSING');
  let data;
  try {
    data = JSON.parse(json);
  } catch {
    data = JSON.parse(repairJson(json));
  }
  const tale = String(data?.tale || '').trim();
  const prompt = String(data?.prompt || data?.imagePrompt || '').trim();
  if (!tale || !prompt) throw new Error('GIFT_PAYLOAD_INCOMPLETE');
  return { tale: tale.slice(0, TALE_MAX), prompt };
}

async function runGiftPipeline(id, { item, characterId, options }) {
  const task = tasks.get(id);
  if (!task) return;
  const db = getDb();
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(Number(characterId));
  if (!character) {
    task.status = 'failed';
    task.error = 'CHARACTER_NOT_FOUND';
    broadcast(ITEM_GIFT_READY_EVENT, { sessionId: id, error: task.error });
    return;
  }
  task.characterName = character.display_name || '';
  try {
    const { messages, lorebook } = buildGiftRequest({ item, character });
    const injectedChat = options.llm?.chatSync;
    const prepared = injectedChat ? null : await prepareNarrativePrompt(messages, lorebook, { presetPlacement: 'cache' });
    const llm = injectedChat || (await import('../llm/llm-client.js')).chatSync;
    const request = prepared?.messages || messages;
    const route = captureLlmRoute('gifts.narrative');
    const promptOptions = injectedChat ? { ...route, presetPlacement: 'cache', lorebook } : route;
    let text = '';
    try {
      text = await llm(request, { ...promptOptions, temperature: 0.9, label: '礼物叙事生成', response_format: { type: 'json_object' } });
    } catch {
      text = '';
    }
    let payload;
    try {
      payload = parseGiftPayload(text);
    } catch {
      text = await llm(request, { ...promptOptions, temperature: 0.7, label: '礼物叙事生成（重试）' });
      payload = parseGiftPayload(text);
    }
    prepared?.commit();

    const generate = options.generateImageRaw || generateImageRaw;
    const onProgress = progress => {
      const percent = percentFromProgress(progress);
      if (percent == null) return;
      broadcast(ITEM_GIFT_PROGRESS_EVENT, { sessionId: id, progress: percent });
    };
    const result = await generate(payload.prompt, {
      ragQuery: payload.prompt,
      artist: config.comfyui.eventArtist,
      width: config.comfyui.eventWidth,
      height: config.comfyui.eventHeight,
      scene: GIFT_SCENE,
      priority: 'high',
      onProgress,
    });
    const image = Array.isArray(result?.images) ? result.images[0] : null;
    if (!result?.success || !image) throw new Error('GIFT_IMAGE_FAILED');
    const imageUrl = saveBase64Image(GIFT_SCENE,
      `item_gift_${character.id}_${Date.now()}_${image.filename || 'comfy.png'}`, image.base64);

    task.status = 'ready';
    task.imageUrl = imageUrl;
    task.tale = payload.tale;
    broadcast(ITEM_GIFT_READY_EVENT, {
      sessionId: id, imageUrl, tale: payload.tale,
      characterName: task.characterName, itemName: task.itemName,
    });
  } catch (error) {
    task.status = 'failed';
    task.error = error?.message || 'GIFT_FAILED';
    broadcast(ITEM_GIFT_READY_EVENT, { sessionId: id, error: task.error });
  }
}

/** 启动一次礼物叙事：立刻返回 id，图片与故事异步产出并走 SSE 推送。 */
export function startGiftNarrative({ item, characterId, options = {} }) {
  const id = `gift-${Date.now()}-${++sequence}`;
  tasks.set(id, {
    id, status: 'generating', characterName: '', itemName: item?.name || '',
    imageUrl: null, tale: '', error: '',
  });
  runGiftPipeline(id, { item, characterId, options }).catch(() => {});
  return { id };
}
