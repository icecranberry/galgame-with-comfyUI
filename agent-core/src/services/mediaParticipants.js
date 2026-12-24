import { getUserImageName } from './userSearch.js';
import fs from 'node:fs';
import { config } from '../config.js';
import { USER_AVATAR_FILE } from './imagePaths.js';
import { buildCharacterPersona } from './characterPersona.js';

// 只在抽选时为「我」增加一个位置，不创建角色记录，也不借用角色 ID。
export function pickMediaParticipants(db, count, { newspaper = false } = {}) {
  const rows = db.prepare(`
    WITH candidates AS (
      SELECT id FROM characters
      ${newspaper ? 'WHERE events_disabled = 0 AND COALESCE(moments_disabled, 0) = 0' : ''}
      UNION ALL SELECT NULL WHERE ?
    )
    SELECT c.id, c.display_name, c.avatar_path, c.short_prompt, c.base_prompt,
           c.loras, c.custom_workflow, c.artist_override
    FROM candidates p LEFT JOIN characters c ON c.id = p.id
    ORDER BY RANDOM() LIMIT ?
  `).all(config.user.joinMomentsAndMedia ? 1 : 0, count);
  return rows.map(row => row.id === null ? userParticipant() : row);
}

function userParticipant() {
  const { gender, appearance, persona } = config.user;
  const avatar = fs.statSync(USER_AVATAR_FILE, { throwIfNoEntry: false });
  return {
    isUser: true,
    id: null,
    display_name: getUserImageName(),
    avatar_path: avatar ? `/avatars/user_avatar.png?v=${avatar.mtimeMs}` : null,
    short_prompt: [gender && `性别：${gender}`, appearance && `外观：${appearance}`, persona].filter(Boolean).join('\n'),
  };
}

export function mediaParticipantPersona(person) {
  return buildCharacterPersona(person, {
    variant: 'short', person: person.display_name, outfits: person.isUser ? null : 'auto',
  }) || '（无补充资料）';
}

// 门户按需生成正文。只记录栏目对应的身份，不保存人设原文，也不在打开栏目时重抽。
export function portalParticipantRefs(sections, assignments) {
  return assignments.map(({ person, sectionIndex }) => ({
    key: sections[sectionIndex].key,
    id: person.isUser ? 'user' : person.id,
    name: person.display_name,
  }));
}

export function resolvePortalParticipant(db, payload, sectionKey) {
  const ref = payload.sectionCast?.find(item => item.key === sectionKey);
  if (!ref) return null;
  // 已关闭参与、改名或删除时只沿用公开导语，不向旧刊追加其他身份的资料。
  const person = ref.id === 'user'
    ? (config.user.joinMomentsAndMedia ? userParticipant() : null)
    : db.prepare('SELECT id, display_name, short_prompt, base_prompt FROM characters WHERE id = ?').get(ref.id);
  return person?.display_name === ref.name ? person : null;
}
