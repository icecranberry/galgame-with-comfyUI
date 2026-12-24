import { getUserImageName } from './userSearch.js';
import { userSubject } from './userSubject.js';
import { saveSubjects } from '../db/userParticipation.js';
import { randomUUID } from 'node:crypto';
import { config } from '../config.js';
import { getSystemRulesWithWorld, getWorldSetting } from '../db/worldRepository.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { residencePresence } from '../shared/residencePresence.js';
import { buildCharacterPersona } from './characterPersona.js';
import { appendOathRing } from './oathUtils.js';
import { scheduleCastImageOptions } from './scheduleParticipants.js';
import { getTimeLightInline } from './timeLight.js';
import { chatSync } from './lorebook/runtime.js';
import { generateImage } from './imageSkill.js';
import { saveBase64Image } from './imagePaths.js';

const directions = `你是生活纪实摄影师，拍下同一间公寓里同一瞬间的自然日常。镜头从室内观察，可见床、书桌、窗帘与窗边陈设。根据每个人当下的活动选择机位，保留各自的位置、表情、动作和正在使用的物件。多人时用一个能容纳全员的宽镜头，不拼图，不摆拍，不强行安排互动。
入镜名单是画面人数和身份的唯一依据。每人恰好出现一次，分开描述各自的名字、外貌、穿着和动作，不交换身份。日程或人设提到的其他人、通话对象和摄影者均不入镜。睡着的人闭眼、穿睡衣、盖好被子；临时醒来以当前状态为准。照明要兼顾同室休息的人。
只输出一段简洁连贯的英文画面描述，先说明准确人数和构图，再按空间位置逐人描述，最后补充环境与光线。已有英文角色名和作品名时保留 Name (Series) 标识。画面保持衣着得体的居家日常，不带标题、解释、代码围栏或界面文字。`;

function describeMoment(person, item, state) {
  const name = person.display_name;
  if (state === 'sleep') return `${name}正在床上安睡，闭着眼睛。`;
  if (item.woken) {
    const action = person.wake_mode === 'phone' ? '睡眼惺忪地看着手机' : '睡眼惺忪地靠在枕头上';
    return `${name}刚被叫醒，穿着睡衣，${action}。`;
  }
  return `${name}在${item.location}，正在${item.activity || '休息'}。${item.description}`;
}

export async function takeResidencePhoto(db, room, residents, now, onStage) {
  // 到第一次 await 前锁定名单、各自的日程和生图参数。私密空间不在房间镜头内。
  const cast = [], moments = [];
  const find = db.prepare('SELECT * FROM characters WHERE id = ?');
  for (const item of residents) {
    if (item.id === 'user' && item.roomId === room.id) {
      const me = userSubject(db);
      if (!me.appearance) throw new Error('请先在酒馆填写我的外观描述');
      cast.push(me);
      moments.push(me.display_name + '在房间里，与镜头自然互动。');
      continue;
    }
    const state = residencePresence(item);
    if (item.roomId !== room.id || (state !== 'awake' && state !== 'sleep')) continue;
    const person = find.get(item.id);
    if (!person) continue;
    cast.push(person);
    moments.push(describeMoment(person, item, state));
  }
  if (!cast.length) return { empty: '现在房间里没有可入镜的住户' };
  const names = cast.map(c => c.display_name);
  onStage({
    room: room.name, clock: now.toTimeString().slice(0, 5),
    people: cast.map(({ display_name, avatar_path }) => ({ display_name, avatar_path })),
  });

  const characters = cast.filter(person => !person.isUser);
  const imageOptions = {
    scene: 'schedule', priority: 'high',
    artist: config.comfyui.eventArtist, width: config.comfyui.eventWidth, height: config.comfyui.eventHeight,
    ...(characters.length ? scheduleCastImageOptions(characters, { withUser: characters.length < cast.length }) : {}),
  };
  const world = getWorldSetting();
  const staticTexts = [
    getSystemRulesWithWorld({ roleplay: false }),
    world && getWorldIntegrationRule('photo'),
    directions,
  ].filter(Boolean);
  const messages = staticTexts.map(content => ({ role: 'system', content }));
  const cacheBoundary = { index: messages.length - 1, offset: messages.at(-1).content.length };
  const personaTexts = cast.map(person => {
    const charName = person.display_name;
    if (person.isUser) return `【${charName}（用户）】\n${person.reference}`;
    const persona = buildCharacterPersona(person, { variant: 'short', person: charName, fallbackToBase: false });
    return appendOathRing(`【${charName}】\n${persona}`, person.id, getUserImageName(), { isFirstPerson: false, charName });
  });
  messages.push({ role: 'system', content: personaTexts.join('\n\n') });
  const light = getTimeLightInline(now);
  const describeScene = environment => [`房间是「${room.name}」。${environment}`, ...moments].join('\n');
  const scene = describeScene(light);
  const promptScene = describeScene(`\n<environment_context>\n${light}\n</environment_context>`);
  const task = `请抓拍此刻的房间。只画${names.join('、')}，共 ${cast.length} 人，逐一呈现上面对应的状态。只返回一段英文生图提示词。${world ? '请遵循 <world_setting> 中的世界观设定。' : ''}`;
  messages.push({ role: 'user', content: `<dynamic_context>\n${promptScene}\n</dynamic_context>\n${task}` });

  // low（默认）：名单和状态已确定，只需为同一张照片构图，沿用「瞄一眼」的模型路由。
  const raw = await chatSync(messages, {
    featureId: 'schedule.peek', label: '房间拍照', temperature: 0.7,
    lorebook: {
      userName: getUserImageName(),
      staticTexts, personaTexts, cacheBoundary, characterName: names[0], scenario: scene,
      history: [scene, task].map(content => ({ role: 'user', content })),
    },
  });
  const prompt = raw.trim().replace(/^```(?:text)?\s*/i, '').replace(/\s*```$/, '').trim();
  if (!prompt) throw new Error('没有生成画面描述，请重新拍照');
  onStage({ percent: 0 });
  const result = await generateImage(prompt, {
    ...imageOptions, ragQuery: scene,
    onProgress: p => {
      if (Number.isFinite(p.progress)) onStage({ percent: Math.min(99, Math.round(p.progress * 100)) });
    },
  });
  const image = result.images?.[0]?.base64;
  if (!result.success || !image) throw new Error(result.error || '没有生成照片，请重试');
  const ext = image.match(/^data:image\/(png|jpe?g|webp);base64,/i)?.[1] || 'png';
  const url = saveBase64Image('peek', `peek_room_${room.id}_${randomUUID()}_${now.getTime()}.${ext}`, image);
  db.prepare(`INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status, output_paths, workflow_template, finished_at)
    VALUES (?, ?, ?, 'done', ?, ?, datetime('now'))`)
    .run(`room_${room.id}_schedule_peek`, prompt, result.promptRefined || prompt, JSON.stringify([url]), result.wfMode ?? null);
  saveSubjects(db, [url], cast.map(person => person.id));
  return { url };
}
