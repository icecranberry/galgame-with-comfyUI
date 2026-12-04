import { config } from '../../config.js';
import { captureImageGenerationConfig } from '../imageSkill.js';
import { buildProactiveImagePromptMessages, executePrivateImage } from '../privateChatImageBuilder.js';
import { privateImageNotifier, runPrivateImageTask } from '../privateChatImageTools.js';

// 由消息写入事务调用。仅冻结本轮素材，不在事务内调用模型或启动工作流。
export function reserveProactiveImage(db, character, saved, motive) {
  if (!motive.allowImage || !['smart', 'force'].includes(config.features.imageGenMode)) return null;
  const conversationId = `char_${character.id}`;
  const history = db.prepare(`
    SELECT role, content FROM raw_messages WHERE conversation_id=? AND id<=?
    ORDER BY id DESC LIMIT 6
  `).all(conversationId, saved.rawId).reverse();
  const prompt = buildProactiveImagePromptMessages(db, character, {
    greeting: saved.content, motiveName: motive.name, history,
  });
  const crossCharacter = db.prepare('SELECT * FROM characters WHERE id=?');
  const frozen = {
    ...prompt,
    character,
    crossCharacters: prompt.crossRefCharIdsForImage.map(id => crossCharacter.get(id)).filter(Boolean),
    imageConfig: {
      ...captureImageGenerationConfig('moments', 'moments'),
      scene: 'moments', promptScene: 'proactive', priority: 'low',
      imageProvider: config.comfyui.imageProvider,
      artist: config.comfyui.imageProvider === 'novelai' ? config.comfyui.novelaiArtist : config.comfyui.artist,
      width: config.comfyui.momentsWidth, height: config.comfyui.momentsHeight,
    },
  };
  const taskId = db.prepare(`
    INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status)
    VALUES (?, '', '', 'pending')
  `).run(conversationId).lastInsertRowid;
  db.prepare(`INSERT INTO proactive_image_turns (raw_id, conversation_id, scene, task_id, message_id, snapshot_json)
    VALUES (?, ?, ?, ?, ?, ?)`).run(saved.rawId, conversationId, motive.name, taskId, saved.lastMsgId, JSON.stringify(frozen));
  return { binding: { taskId, rawId: saved.rawId, messageId: saved.lastMsgId }, frozen };
}

export function startProactiveImage(db, characterId, job) {
  const notify = privateImageNotifier(characterId);
  runPrivateImageTask(db, {
    ...job, notify,
    execute: (binding, frozen) => executePrivateImage(`char_${characterId}`, binding, frozen, notify),
  });
}
