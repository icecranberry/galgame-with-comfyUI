import { userSubject } from './userSubject.js';
import { getDb, getSystemRulesWithWorld, getWorldSetting } from '../db/index.js';
import { IMAGE_PROMPT_RULE, getWorldIntegrationRule } from '../builtinRules.js';
import { parseLoras } from '../maibot-bridge/generate.js';
import { characterLoraActor } from './characterLoraPrompt.js';
import { buildImageCrossRefInfo, buildUserImageCrossRefInfo, extractCharacterEnglishName } from './characterPersona.js';
import { matchSceneCharacters } from './characterSearch.js';
import { getUserImageName, matchUser } from './userSearch.js';
import { chatSync } from './lorebook/runtime.js';
import { extractImagePromptResponse } from './imagePromptResponse.js';

export async function generateStudioScenePrompt(desc, { explicitCharacters = null, angelReference, includeUser, userName: sceneUserName,
  scope = 'image:studio', featureId = 'studio.scene', style = '', roleplay = true, signal } = {}) {
  const msgs = [{ role: 'system', content: getSystemRulesWithWorld({ roleplay }) || '你是一个角色扮演 AI。' }];
  try {
    if (getWorldSetting()) msgs.push({ role: 'system', content: getWorldIntegrationRule('photo') });
  } catch { /* 规则缺失非致命 */ }
  msgs.push({ role: 'system', content: `【生图规则】\n${IMAGE_PROMPT_RULE.rule_content}` });
  const staticTexts = msgs.map(message => message.content);
  const cacheBoundary = { index: msgs.length - 1, offset: msgs.at(-1).content.length };

  const loras = [];
  const characterLoraActors = [];
  const crossBlocks = [];
  const characterNames = [];
  const userName = getUserImageName(sceneUserName);
  const withUser = includeUser ?? matchUser(desc);
  const matched = explicitCharacters === null ? matchSceneCharacters(desc, withUser ? userName : '') : [];
  if (explicitCharacters !== null || matched.length > 0) {
    const db = getDb();
    const chars = explicitCharacters ?? matched.map(m =>
      db.prepare('SELECT id, name, display_name, base_prompt, loras FROM characters WHERE id = ?').get(m.id)
    ).filter(Boolean);
    crossBlocks.push(...chars.map(c => {
      const name = extractCharacterEnglishName(c);
      return `[${c.display_name}${name ? ` / ${name}` : ''}]\n${buildImageCrossRefInfo(c)}`;
    }));
    characterNames.push(...chars.map(c => c.display_name));
    loras.push(...chars.flatMap(c => parseLoras(c)));
    characterLoraActors.push(...chars.map(c => characterLoraActor(c, { required: explicitCharacters !== null })));
  }
  if (angelReference) {
    crossBlocks.push(angelReference.text);
    characterNames.push(angelReference.display_name);
  }
  // 画面描述里提到用户本人时同样注入其资料（用户不是角色：没有 id、没有 LoRA）
  if (withUser) {
    characterNames.push(userName);
    const reference = userSubject(getDb()).reference || (includeUser === true && scope === 'image:studio' ? '' : buildUserImageCrossRefInfo());
    if (!reference) throw new Error('请先在酒馆填写我的外观描述');
    crossBlocks.push(`[${userName}]\n${reference}`);
  }
  if (crossBlocks.length > 0) {
    msgs.push({
      role: 'system',
      content: `【画面交叉参考】以下角色/用户的身份与外观信息必须体现在生成的画面中：\n\n${crossBlocks.join('\n\n')}${characterNames.length > 1 ? '\n\n入镜角色若在资料中有英文名，用该名字开始该人物的外观和动作描述。' : ''}`,
    });
  }

  msgs.push({
    role: 'user',
    content: `【画面描述】\n${desc}${includeUser === true ? `\n用户本人（${userName}）明确要求入镜，请在画面中完整呈现这位人物。` : ''}${style ? `\n\n【画面要求】\n${style}` : ''}\n\n【当前任务】\n根据上面的画面描述，直接输出对应的英文生图 prompt（严格遵循【生图规则】）。不要任何格式包装或额外文字。${getWorldSetting() ? '请遵循 <world_setting> 中的世界观设定。' : ''}`,
  });

  // low: a single explicitly composed scene, without planning or tool routing.
  const raw = await chatSync(msgs, { featureId, temperature: 0.7, label: '图片实验室', signal, lorebook: {
    scope, ...(withUser && { userName }), personaTexts: crossBlocks, staticTexts, cacheBoundary,
    characterNames, characterDescription: crossBlocks.join('\n\n'), history: [msgs.at(-1)],
  } });
  const prompt = extractImagePromptResponse(raw);
  if (!prompt) throw new Error('模型未返回有效的提示词');
  const subjects = (explicitCharacters ?? matched).map(actor => actor.id);
  if (withUser) subjects.push('user');
  return { prompt, loras, characterLoraActors, subjects };
}
