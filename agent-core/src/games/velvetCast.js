import { findCharacterByDisplayName, listNamedGameCharacters, recentTavernMaterial } from './gameBridge.js'
import { getTrpgCast } from './trpgProfiles.js'
import { buildCharacterAppearanceSection, buildCharacterPersona, extractCharacterIdentityTag } from '../services/characterPersona.js'
import { imageUrlExists } from '../services/imagePaths.js'

const usableImage = (url) =>
  typeof url === 'string' &&
  /^\/(?:avatars\/|images\/|default_assistant_header\.png$)/.test(url) &&
  imageUrlExists(url)
    ? url
    : ''

export function velvetRoster(db) {
  const { slots, player, characters } = getTrpgCast(db)
  function assets(name, avatar, portrait, images = {}) {
    return {
      name,
      avatar: usableImage(avatar),
      portrait: usableImage(images.normal || portrait),
      expressions: slots.filter((slot) => images[slot.id]).map((slot) => ({ ...slot, url: images[slot.id] })),
    }
  }
  // Looking at the lobby must not create an economy account or modify its balance.
  const wallet = db
    .prepare(
      `SELECT account.balance FROM economy_accounts account
    JOIN town_world_state world ON world.singleton=1 AND world.world_id=account.world_id
    JOIN town_actors actor ON actor.actor_id=account.actor_id
    WHERE actor.player_id='me' AND actor.merged_into IS NULL AND account.account_type='actor'`,
    )
    .get()
  return {
    player: assets(player.name, player.avatar, '', player.expressions),
    characters: listNamedGameCharacters(db)
      .filter((row) => row.name !== player.name)
      .map((row) => ({
        ...assets(
          row.name,
          row.avatar_path,
          row.standing_url,
          Object.hasOwn(characters, row.name) ? characters[row.name] : {},
        ),
        description: row.personaSummary || '',
      })),
    townCoins: wallet?.balance ?? null,
  }
}

// Resolve identities from the saved default appearance, including sessions created
// before standingAppearance existed. Never read the live outfit or schedule here.
export function velvetStandingProfile(d) {
  if (!d.resident) return { name: d.name, persona: d.persona, appearance: d.appearance || '', identity: 'The player' }
  const card = { base_prompt: d.persona }
  const base = d.standingAppearance || buildCharacterAppearanceSection(card, { includeHeading: false, outfits: null })
  const persona = base || d.persona
  const tag = extractCharacterIdentityTag({ base_prompt: persona })
  // Legacy cards can start with several comma-separated tags, e.g. a form and its series.
  const legacy = persona.match(/^[A-Za-z][\w .':-]*?\s*\\?\([^()\\\n]+\\?\)(?:,\s*[A-Za-z][\w .':-]*?\s*\\?\(series\\?\))?/i)
  const identity = (tag || legacy?.[0] || 'The character').replace(/\\?([()])/g, '\\$1')
  return { name: d.name, persona, appearance: '', identity }
}

export function velvetDossier(db, name, names) {
  const character = findCharacterByDisplayName(db, name)
  if (!character) return null
  const { schedules = [], moments = [] } = recentTavernMaterial(db, character.id, { includePrivate: false })
  const relation = db.prepare(
    'SELECT relationship_text FROM character_relationships WHERE from_character_id=? AND to_character_id=?',
  )
  const userRelation = db
    .prepare('SELECT relationship_text FROM user_relationships WHERE character_id=?')
    .get(character.id)
  const context = [
    ...schedules.flatMap((day) =>
      day.activities.map(
        (entry) => `${day.date} ${entry.time}，${name}在${entry.location || '街区'}${entry.activity}。`,
      ),
    ),
    ...moments.map((post) => `${name}发过一条朋友圈：“${post.content}”`),
    ...names
      .filter((other) => other !== name)
      .map((other) => {
        const target = findCharacterByDisplayName(db, other)
        const description = target && relation.get(character.id, target.id)?.relationship_text
        return description && `${name}眼中的${other}：${description.slice(0, 400)}`
      }),
    userRelation?.relationship_text && `${name}与玩家的关系：${userRelation.relationship_text.slice(0, 400)}`,
  ]
    .filter(Boolean)
    .join('\n')
  const normalStanding = db
    .prepare('SELECT image_url FROM expression_standings WHERE character_id=? AND slot_id=?')
    .get(character.id, 'normal')?.image_url
  return {
    name,
    resident: true,
    persona: buildCharacterPersona(character, { variant: 'full', person: name, outfits: null }),
    // 立绘以角色卡原装为准。另存一份，避免改变牌局留影使用的当前外观。
    standingAppearance: buildCharacterAppearanceSection(character, { person: name, includeHeading: false, outfits: null }),
    appearance: buildCharacterAppearanceSection(character, { person: name, includeHeading: false }),
    normalStanding: usableImage(normalStanding || character.standing_url || ''),
    avatar: usableImage(character.avatar_path),
    context,
  }
}
