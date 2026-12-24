import { getDb } from '../db/index.js';
import { matchAll } from './characterSearch.js';
import { buildCharacterPersona, buildImageCrossRefInfo } from './characterPersona.js';
import { charArtistOverrideWithFallback } from './characterImageOpts.js';
import { characterLoraActor } from './characterLoraPrompt.js';

/** 新日程以ID为准；旧日程复用画风测试的姓名检测，不扫描角色人格和关系全文。 */
export function resolveScheduleParticipants(characterId, activity, { db = getDb(), detect = matchAll } = {}) {
  if (!activity) return [];
  const explicit = Array.isArray(activity.participantIds);
  const ids = explicit ? activity.participantIds : detect([activity.activity, activity.location, activity.description].filter(Boolean).join('\n'), Number(characterId)).map(c => c.id);
  return [...new Set(ids.map(Number))].filter(id => Number.isSafeInteger(id) && id !== Number(characterId))
    .map(id => db.prepare("SELECT * FROM characters WHERE id=?").get(id)).filter(Boolean);
}

// Old role schedules describe joint actions in prose. A place name, a remote
// message or a reference to an absent user does not establish shared presence.
export function scheduleHasUserCompanion(activity, nickname, includeDescription = true) {
  if (!activity || activity.meetupId) return false;
  const name = nickname?.trim();
  return [activity.activity, includeDescription && activity.description].some(value => {
    if (typeof value !== 'string') return false;
    const text = name?.length >= 2 ? value.replaceAll(name, '用户') : value;
    return text.split(/[。，、；！？\n]/).some(part =>
      !/没有|并未|未到|没来|缺席|取消|等候|等待|约好|计划|准备|线上|远程|消息|电话|视频通话|写信/.test(part)
      && /(?:和|与|跟|陪|带着?|拉着|邀请)用户(?:一起|一同|共同|同行|同框|在|去|来|逛|吃|喝|坐|走|看|玩|聊|散步|见面|拍照)|用户(?:和|与|跟|正?在场|一同|一起|同行|同框|帮忙|陪同|陪着|坐在|站在|来访|在身边)/.test(part));
  });
}

export function scheduleMomentCompanions(characterId, activity, options = {}) {
  const db = options.db || getDb();
  return resolveScheduleParticipants(characterId, activity, { ...options, db }).map(other => {
    const outgoing = db.prepare('SELECT relationship_text FROM character_relationships WHERE from_character_id=? AND to_character_id=?').get(characterId, other.id)?.relationship_text;
    const incoming = db.prepare('SELECT relationship_text FROM character_relationships WHERE from_character_id=? AND to_character_id=?').get(other.id, characterId)?.relationship_text;
    return { otherId: other.id, otherName: other.display_name,
      otherPersona: buildCharacterPersona(other, { variant: 'short', person: other.display_name }),
      relDesc: [outgoing && `你对${other.display_name}的关系：${outgoing}`, incoming && `${other.display_name}对你的关系：${incoming}`].filter(Boolean).join('；') || `${other.display_name}正在与你共同活动` };
  });
}

export function parseCharacterLoras(value) {
  try { const data = typeof value === 'string' ? JSON.parse(value) : value; return Array.isArray(data) ? data.filter(l => l && typeof l === 'object') : []; }
  catch { return []; }
}

// 房间拍照直接传入已确认在场的人，不从日程里的姓名或同行者反推。
export function scheduleCastImageOptions(cast, { withUser = false } = {}) {
  const [character, ...others] = cast;
  const loras = [...new Map(cast.flatMap(c => parseCharacterLoras(c.loras)).map(l => [l.name || l.filename || JSON.stringify(l), l])).values()];
  const artist = charArtistOverrideWithFallback(character, others);
  return {
    ...(loras.length ? { loras } : {}),
    ...(artist !== null ? { artist } : {}),
    ...(withUser || others.length ? { characterLoraActors: cast.map(actor => characterLoraActor(actor, { required: true })), customWorkflow: null } : character.custom_workflow ? { customWorkflow: character.custom_workflow } : {}),
  };
}

export function scheduleImageContext(character, activity, options = {}) {
  const others = resolveScheduleParticipants(character.id, activity, options);
  return {
    others, participantIds: [Number(character.id), ...others.map(c => c.id)],
    crossReference: others.length ? `【此刻实际在场的同行者】\n${others.map(c => `[${c.display_name}]\n${buildImageCrossRefInfo(c)}`).join('\n\n')}\n画面包含主角与以上同行者，分别描述每个人的外观与动作，人数准确。` : '',
    imageOptions: scheduleCastImageOptions([character, ...others]),
  };
}
