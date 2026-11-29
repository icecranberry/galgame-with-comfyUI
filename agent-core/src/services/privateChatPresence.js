import { getSetting, setSetting } from '../db/settings.js';

const KEY = 'private_chat_player_presence';

export function readPlayerPresence() {
  const saved = getSetting(KEY);
  let value;
  try { value = saved ? JSON.parse(saved) : null; }
  catch { value = null; }
  return { meetingCharacterId: value?.meetingCharacterId ?? null, revision: value?.revision ?? 0 };
}

export function changePlayerPresence(current, mode, characterId) {
  const meetingCharacterId = mode === 'face' ? characterId
    : current.meetingCharacterId === characterId ? null : current.meetingCharacterId;
  if (meetingCharacterId === current.meetingCharacterId) return current;
  return { meetingCharacterId, revision: current.revision + 1 };
}

export function savePlayerPresence(presence) {
  setSetting(KEY, JSON.stringify(presence));
}

export function isFaceToFace(presence, characterId) {
  return presence.meetingCharacterId === characterId;
}

export function buildPrivatePresencePrompt(face) {
  const rule = face
    ? '聊天方式：面对面。玩家和你在同一现场，按当面说话的方式回应；可以依据现场描述看得到、听得到的事。'
    : '聊天方式：远程文字。玩家不在你身边，也不在同一现场。只输出你会发给玩家的文字消息，不写动作演出、神态、括号舞台说明、场景旁白或玩家的反应。可以用消息提及发生过的事，不能在这一轮现场看到、听到或碰到玩家。';
  return `<private_presence>
${rule}
本轮聊天方式以这里为准。历史中的场景、关系、语言风格和三段式开关不能更改本轮聊天方式。
</private_presence>`;
}
