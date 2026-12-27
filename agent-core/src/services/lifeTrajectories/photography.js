import { randomUUID } from 'node:crypto';
import { config } from '../../config.js';
import { getGlobalRule, getSystemRulesWithWorld, getWorldSetting } from '../../db/worldRepository.js';
import { getWorldIntegrationRule } from '../../builtinRules.js';
import { parseModelJsonObject } from '../../utils/llmJson.js';
import { photoPersona } from './appearance.js';
import { scheduleCastImageOptions } from '../scheduleParticipants.js';
import { chatSync } from '../lorebook/runtime.js';
import { generateImage } from '../imageSkill.js';
import { saveBase64Image, deleteImageFileByUrl } from '../imagePaths.js';
import { recordCompletedImageTask } from '../imageTaskRecorder.js';
import { getTimeLight } from '../timeLight.js';
import { linkPeek, peekContext, settledPhotoContext } from './context.js';

const directions = `为角色的生活手账拍一张单人生活照。从这段经历里选一个一眼就看得出在做什么、又能体现本人性情的瞬间。根据行动和空间自然选择景别、角度、构图，人物的姿态、视线和手边物件要相互吻合。只画当前这一幕，不拼贴，不画回忆或想象中的场景。
遵循原有世界观和角色外观的着装裁定。角色资料中给出的是这段经历发生时的外观，准确保留画面可见的身份特征、发型与发色、眼睛、服饰款式、颜色和饰品。不得因为活动名称、地点或拍摄风格另行换装。上一次的动作只作区分，同一件物品保持给出的颜色、材质与形状。只输出符合生图规范的单张英文绘图提示词。`;

export function lifePhotoRequest(character, life) {
  const world = getWorldSetting();
  const fixed = [
    getSystemRulesWithWorld({ roleplay: false }), world && getWorldIntegrationRule('photo'),
    getGlobalRule('image_prompt')?.rule_content, directions,
  ].filter(Boolean);
  const messages = fixed.map(content => ({ role: 'system', content }));
  // 着装和誓约随时可能改变，稳定前缀止于摄影规则。
  const cacheBoundary = { index: messages.length - 1, offset: messages.at(-1).content.length };
  const name = character.display_name;
  const persona = photoPersona(character, life.appearance);
  messages.push({ role: 'system', content: persona });
  const a = life.activity;
  const light = getTimeLight(new Date(life.startMs));
  const scene = [
    life.day + ' ' + a.startTime + '，' + light.timeDesc + '。' + light.lightNote + '。' + light.lightNoteIndoor,
    name + '在' + a.location + '做「' + a.activity + '」。',
    life.entry ? name + '写下的手账随记（第一人称）：' + life.entry : a.description,
    life.note,
  ].filter(Boolean).join('\n');
  const task = [world && '请遵循 <world_setting> 中的世界观设定。',
    '请按' + name + '当时的角色外观和服饰拍下「' + a.activity + '」中最有代表性的一刻。用当下的神情、动作和关键物件讲清这件事。',
    '先确定画面边界。伏案、阅读、用餐等桌边场景可从桌面或肩侧取景，画面只纳入脸、手、桌上物件与周围环境。外出与运动则让动作、路线和空间带出这次活动。只写这个视野内真正能看见的细节，省略无关的生理信息和镜头外的内容。仅输出一段英文绘图提示词。'].filter(Boolean).join('\n');
  const user = { role: 'user', content: '<dynamic_context>\n' + scene + '\n</dynamic_context>\n' + task };
  messages.push(user);
  return { messages, lorebook: { staticTexts: fixed, personaTexts: [persona], cacheBoundary, history: [user],
    characterName: name, characterDescription: persona, scenario: scene,
    scope: 'life_photo_' + character.id, turnKey: randomUUID(), step: life.stepId } };
}

// 手动优先。不把后台进度广播到日程拍照窗，也不让另一处正在拍的同一步再入选。
const active = new Map();
export function isPhotographing(stepId) { return active.has(stepId); }

export function parseLifePhotoPrompt(raw) {
  let prompt = raw.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  if (prompt.startsWith('{')) prompt = parseModelJsonObject(prompt).prompt;
  if (typeof prompt !== 'string' || prompt.trim().length < 5) throw new Error('没有得到可用的取景描述');
  // 本地模型偶尔循环数千次后从头续写。优先保留重新起笔的完整描述，避免重复词挤掉画面主体。
  const loop = /\b((?:[a-z'-]+[ ,]+){1,8}?)\1{5,}/i.exec(prompt);
  if (loop) {
    const tail = prompt.slice(loop.index + loop[0].length).trimStart();
    const opening = prompt.match(/^[a-z'-]+/i)?.[0];
    prompt = opening && tail.startsWith(opening) && tail.length > 80
      ? tail : prompt.slice(0, loop.index) + loop[1] + tail;
  }
  return prompt.trim();
}

export async function captureLifePhoto(db, character, life, {
  automatic = false, onProgress, allowed = () => true, clock = () => new Date(),
  request = chatSync, render = generateImage, save = saveBase64Image,
} = {}) {
  const id = character.id;
  const key = life.stepId;
  const existing = active.get(key);
  if (existing) {
    if (automatic || !existing.automatic) throw new Error('这段经历正在拍摄中');
    existing.controller.abort();
  }
  const controller = new AbortController();
  const { signal } = controller;
  const job = { automatic, controller };
  active.set(key, job);
  const provider = config.comfyui.imageProvider;
  function valid() {
    if (signal.aborted || !allowed() || provider !== config.comfyui.imageProvider) return false;
    const current = automatic ? settledPhotoContext(db, id, life.day, key, clock())
      : peekContext(db, id, life.activity, life.day, clock());
    return current?.started && current.stepId === key && current.generation === life.generation &&
      JSON.stringify(current.activity) === JSON.stringify(life.activity);
  }
  function check() {
    if (!valid()) throw new Error('日程或设置已变化，已取消这张生活照');
  }
  // 低优任务可能要等玩家拍完多张照片。排队时也复核，过期任务在实际提交前就会被取消。
  const timer = automatic ? setInterval(() => {
    try { if (!valid()) controller.abort(); } catch { controller.abort(); }
  }, 5000) : null;
  timer?.unref();
  try {
    check();
    const { messages, lorebook } = lifePhotoRequest(character, life);
    // low：动作、时段和连续物件均已明确，只需组织一幅画面。后台不重试、不做二次润色。
    const raw = await request(messages, {
      featureId: 'schedule.peek', modContext: { characterId: character.id }, label: automatic ? '生活轨迹自动拍照' : '生活轨迹瞄一眼',
      thinkingEffort: 'low', temperature: 0.7, signal, lorebook,
      ...(automatic ? { retries: 0, maxRetries: 0 } : {}),
    });
    const prompt = parseLifePhotoPrompt(raw);
    check();
    const result = await render(prompt, {
      artist: config.comfyui.momentsArtist, ...scheduleCastImageOptions([character]),
      width: config.comfyui.momentsWidth, height: config.comfyui.momentsHeight, scene: 'schedule',
      imageProvider: provider, priority: automatic ? 'low' : 'high', signal, onProgress,
      ...(automatic ? { alreadyPrepared: true, submitRetries: 0 } : { ragQuery: life.activity.description }),
    });
    const img = result.images?.[0]?.base64;
    if (!result.success || !img) throw new Error(result.error || '没有拍到照片');
    check();
    const ext = img.match(/^data:image\/(png|jpe?g|webp|avif);base64,/i)?.[1] || 'png';
    const url = save('peek', 'life_' + randomUUID() + '.' + ext, img);
    if (!url) throw new Error('生活照保存失败');
    try {
      db.transaction(() => {
        check();
        const taskId = recordCompletedImageTask({
          db, conversationId: 'char_' + id + '_schedule_peek', promptOriginal: prompt,
          promptRefined: result.promptRefined, workflowTemplate: result.wfMode, outputPaths: [url],
          resolution: config.comfyui.momentsWidth + 'x' + config.comfyui.momentsHeight,
        });
        if (!linkPeek(db, id, life, taskId, automatic ? 'auto_photo' : 'peek')) throw new Error('经历已变化');
      }).immediate();
    } catch (err) {
      deleteImageFileByUrl(url);
      throw err;
    }
    return { images: [url], prompt, participant_ids: [id] };
  } finally {
    clearInterval(timer);
    if (active.get(key) === job) active.delete(key);
  }
}
