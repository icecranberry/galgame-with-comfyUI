import { config } from '../../config.js';
import { buildCharacterPersona, extractEditableAppearanceBody, replaceAppearanceSection } from '../characterPersona.js';
import { getActiveOutfits } from '../outfitService.js';
import { asPersonaOutfits, getSceneOutfitForNow } from '../outfitScene.js';
import { getOathRingDescription } from '../oathUtils.js';

// 与 characterPersona 的优先级一致。日程为 null 时也要在原活动当天回溯换装点。
// 错过整个时段时回查日报和日程，不能拿刚生效的道具装扮替过去拍照。
function snapshot(db, step, now) {
  const id = step.character_id;
  const character = db.prepare('SELECT display_name,base_prompt FROM characters WHERE id=?').get(id);
  const active = getActiveOutfits(id, now < step.end_ms ? undefined : { archiveDay: step.day });
  const outfits = active.limited.length || active.exclusive ? active
    : asPersonaOutfits(getSceneOutfitForNow(id, new Date(step.start_ms)));
  return {
    base: extractEditableAppearanceBody(character.base_prompt),
    outfits,
    ring: getOathRingDescription(id, config.user?.nickname || 'user', { charName: character.display_name }),
  };
}

// 仅在活动与日程核对通过后冻结。手拍可能早于调度器，首次写入后不再覆盖。
export function freezeAppearance(db, step, now) {
  if (step.photo_appearance) return JSON.parse(step.photo_appearance);
  const data = snapshot(db, step, now);
  if (now < step.start_ms) return data;
  const saved = db.prepare(`UPDATE life_steps SET photo_appearance=COALESCE(photo_appearance,?)
    WHERE id=? AND character_id=? AND status!='invalid' RETURNING photo_appearance`)
    .get(JSON.stringify(data), step.id, step.character_id);
  return saved ? JSON.parse(saved.photo_appearance) : data;
}

export function photoPersona(character, appearance) {
  const name = character.display_name;
  const current = extractEditableAppearanceBody(character.base_prompt);
  const card = appearance && current !== appearance.base
    ? { ...character, base_prompt: replaceAppearanceSection(character.base_prompt, appearance.base) }
    : character;
  const body = buildCharacterPersona(card, { variant: 'full', person: name, outfits: appearance?.outfits ?? null });
  return (body || '角色名：' + name) + (appearance?.ring || '');
}
