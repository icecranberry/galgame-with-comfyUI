import { statSync } from 'node:fs';
import { config } from '../config.js';
import { getProactiveMode } from '../services/proactive/proactiveTiming.js';
import { digest, modError } from './schema.js';

export function positiveId(id) {
  if (!Number.isSafeInteger(id) || id <= 0) throw modError('请提供有效的正整数 ID');
  return id;
}

function page({ before = Number.MAX_SAFE_INTEGER, limit = 30 } = {}) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw modError('每页应为 1 至 100 条');
  return [positiveId(before), limit];
}
function conversation({ characterId, groupId }) {
  if ((characterId == null) === (groupId == null)) throw modError('请选择一个角色或群聊');
  return characterId == null ? 'group_' + positiveId(groupId) : 'char_' + positiveId(characterId);
}
function strings(raw) {
  try { const items = JSON.parse(raw); return Array.isArray(items) ? items.filter(x => typeof x === 'string') : []; }
  catch { return []; }
}

export function personaSnapshot(db, id) {
  return db.prepare('SELECT name,display_name AS displayName,base_prompt AS basePrompt,short_prompt AS shortPrompt FROM characters WHERE id=?')
    .get(positiveId(id)) ?? null;
}

const memoryFields = `id, memory_id AS memoryId, memory_type AS type, subject, COALESCE(NULLIF(judgment,''),content) AS text,
  tags, importance, status, created_at AS createdAt`;
function memoryView(row) {
  if (!row) return null;
  row.tags = strings(row.tags);
  return { ...row, version: digest(row) };
}
export function memorySnapshot(db, characterId, memoryId) {
  return memoryView(db.prepare('SELECT ' + memoryFields + ' FROM memory_fragments WHERE conversation_id=? AND memory_id=?')
    .get(conversation({ characterId }), memoryId));
}

// DTOs contain only public data fields. No SELECT *, connection objects, writable
// references to config or side effects (including implicit creation of records).
export function createReader(db, signal) {
  const summary = 'id, name, display_name AS displayName, avatar_path AS avatar, standing_url AS standing';
  const api = {
    characters(options) {
      return db.prepare('SELECT ' + summary + ' FROM characters WHERE id<? ORDER BY id DESC LIMIT ?').all(...page(options));
    },
    character(id) {
      const card = personaSnapshot(db, id);
      if (!card) return null;
      const row = db.prepare('SELECT ' + summary + ', moments_disabled,proactive_disabled,events_disabled,schedule_enabled FROM characters WHERE id=?').get(id);
      return { id, ...card, version: digest(card), avatar: row.avatar, standing: row.standing,
        moments: !row.moments_disabled, proactive: !row.proactive_disabled, events: !row.events_disabled, schedule: row.schedule_enabled !== 0 };
    },
    standings(id) {
      const main = db.prepare('SELECT standing_url FROM characters WHERE id=?').get(positiveId(id));
      if (!main) return null;
      return { main: main.standing_url,
        scenes: db.prepare('SELECT scene AS key,image_url AS url FROM character_standings WHERE character_id=? AND image_url IS NOT NULL ORDER BY scene').all(id),
        expressions: db.prepare('SELECT slot_id AS key,image_url AS url FROM expression_standings WHERE character_id=? AND image_url IS NOT NULL ORDER BY slot_id').all(id) };
    },
    player() {
      const { nickname, gender, appearance, persona, joinMomentsAndMedia } = config.user;
      const file = statSync(new URL('../../data/avatars/user_avatar.png', import.meta.url), { throwIfNoEntry: false });
      return { nickname, gender, appearance, persona, joinMomentsAndMedia, avatar: file ? '/avatars/user_avatar.png?v=' + file.mtimeMs : null };
    },
    features() {
      const f = config.features;
      return { ...Object.fromEntries(Object.entries(f).filter(([, value]) => typeof value === 'boolean')),
        proactiveChatMode: getProactiveMode(f), proactiveChatFreq: f.proactiveChatFreq,
        eventFreq: f.eventFreq, momentFreq: f.momentFreq, imageGenMode: f.imageGenMode };
    },
    history(options) {
      return db.prepare(`SELECT id, role, content, created_at AS createdAt FROM raw_messages
        WHERE conversation_id=? AND id<? AND content<>'' ORDER BY id DESC LIMIT ?`).all(conversation(options), ...page(options));
    },
    moments(options = {}) {
      const [before, limit] = page(options);
      const filter = options.characterId == null ? [] : [positiveId(options.characterId)];
      return db.prepare(`SELECT id,character_id AS characterId,npc_id AS npcId,content,images,created_at AS createdAt
        FROM moment_posts WHERE status='done' AND id<? ${filter.length ? 'AND character_id=?' : ''} ORDER BY id DESC LIMIT ?`)
        .all(before, ...filter, limit).map(row => ({ ...row, images: strings(row.images) }));
    },
    comments(options) {
      return db.prepare(`SELECT c.id,c.author_type AS authorType,c.author_id AS authorId,c.content,c.created_at AS createdAt
        FROM moment_comments c JOIN moment_posts p ON p.id=c.post_id
        WHERE p.status='done' AND p.id=? AND c.id<? ORDER BY c.id DESC LIMIT ?`).all(positiveId(options.postId), ...page(options));
    },
    memories(options) {
      if (!config.features.memory) return [];
      return db.prepare('SELECT ' + memoryFields + ` FROM memory_fragments WHERE conversation_id=? AND status='active'
        AND id<? ORDER BY id DESC LIMIT ?`).all(conversation(options), ...page(options)).map(memoryView);
    },
    emotion(characterId) {
      if (!config.features.emotion) return null;
      return db.prepare(`SELECT valence,arousal,dominance,mood_valence AS moodValence,mood_arousal AS moodArousal,
        mood_dominance AS moodDominance,dominant_emotion AS dominantEmotion,created_at AS createdAt
        FROM emotion_snapshots WHERE conversation_id=?`).get(conversation({ characterId })) ?? null;
    },
  };
  return Object.fromEntries(Object.entries(api).map(([key, fn]) => [key, (...args) => {
    signal.throwIfAborted();
    return fn(...args);
  }]));
}
