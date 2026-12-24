import { randomUUID } from 'node:crypto';
import { config } from '../config.js';
import { generateStudioScenePrompt } from './imageStudioScene.js';
import { generateImageRaw } from './imageSkill.js';
import { saveBase64Image } from './imagePaths.js';
import { invalidateGalleryCache } from './galleryCache.js';
import { saveSubjects } from '../db/userParticipation.js';
import { recordCompletedImageTask } from './imageTaskRecorder.js';
import { userSubject } from './userSubject.js';

// low: a single user-directed illustration, using the existing scene prompt and lorebook boundaries.
export async function makeUserPicture(db, { expression, meetup }) {
  const me = userSubject(db);
  if (!me.appearance) throw Object.assign(new Error('请先在酒馆填写我的外观描述'), { status: 400 });
  const partner = meetup && db.prepare('SELECT * FROM characters WHERE id=?').get(meetup.character_id);
  if (meetup && !partner) throw Object.assign(new Error('角色不存在'), { status: 404 });
  const desc = partner
    ? `「${me.display_name}」和${partner.display_name}两人的赴约合照。地点：${meetup.activity.location || '约定地点'}。共同活动：${meetup.activity.activity}。只画两位本人。`
    : `为「${me.display_name}」绘制一张单人聊天表情包，表情和动作：${expression}。半身特写，纯色背景，无字。`;
  const { prompt, loras, characterLoraActors } = await generateStudioScenePrompt(desc, {
    explicitCharacters: partner ? [partner] : [], includeUser: true, roleplay: false,
  });
  const result = await generateImageRaw(prompt, {
    scene: partner ? 'schedule' : 'chat', priority: 'high', width: partner ? 1024 : 768, height: 768,
    artist: config.comfyui.momentsArtist, loras, characterLoraActors,
  });
  if (!result.success || !result.images?.[0]?.base64) throw new Error(result.error || '没有生成图片，请重试');
  const data = result.images[0].base64;
  const extension = /^data:image\/(png|jpe?g|webp|avif);base64,/i.exec(data)?.[1] || 'png';
  const url = saveBase64Image(partner ? 'peek' : 'emoji', `user_${randomUUID()}.${extension}`, data);
  recordCompletedImageTask({
    db, conversationId: partner ? 'user_meetup' : 'user_sticker',
    promptOriginal: prompt, promptRefined: result.promptRefined, outputPaths: [url],
    style: config.comfyui.momentsArtist, resolution: partner ? '1024x768' : '768x768',
    workflowTemplate: result.wfMode,
  });
  saveSubjects(db, [url], partner ? ['user', partner.id] : ['user']);
  invalidateGalleryCache();
  return url;
}