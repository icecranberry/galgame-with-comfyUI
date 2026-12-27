import { randomUUID } from 'node:crypto';
import { config } from '../config.js';
import { cropPersonalityForEmotion } from '../services/emotionEngine.js';
import { isAppearanceOnlyPromptChange } from '../services/characterPersona.js';
import { invalidateCache } from '../services/scheduleManager.js';
import { pauseLife } from '../services/lifeTrajectories/scheduler.js';
import { applyMemoryActions, normalizeMemory, undoMemoryRevision } from '../services/memory/memoryRepository.js';
import { digest, modError } from './schema.js';
import { positiveId, personaSnapshot, memorySnapshot } from './readApi.js';

function stale() { throw modError('内容或版本已变更，请重新核对', 409); }
function checkMemory() {
  if (!config.features.memory) throw modError('记忆已关闭', 403);
}
function bounded(value, max) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw modError('变更内容为空或过长');
  return value;
}
function patchCard(db, id, old, next) {
  db.prepare('UPDATE characters SET base_prompt=?,short_prompt=? WHERE id=?').run(next.basePrompt, next.shortPrompt, id);
  db.prepare('UPDATE town_npcs SET persona=?,brief=? WHERE character_id=? AND character_managed=1')
    .run(next.basePrompt, next.shortPrompt || '', id);
  if (config.features.schedule && !isAppearanceOnlyPromptChange(old.basePrompt, next.basePrompt)) {
    db.prepare('UPDATE schedule_templates SET version=0 WHERE character_id=?').run(id);
    pauseLife(db, id);
    invalidateCache(id);
  }
}

// Pending patches live only for the activation that proposed them. Applied
// snapshots outlive the instance and are never included in extension storage.
export function changeReview(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS mod_change_history(
    ticket TEXT PRIMARY KEY, owner TEXT NOT NULL, character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
    snapshot TEXT NOT NULL, reverted INTEGER NOT NULL DEFAULT 0);
    CREATE INDEX IF NOT EXISTS mod_changes_owner ON mod_change_history(owner)`);
  const pending = new Map();
  const views = item => ({ ticket: item.ticket, kind: item.kind, characterId: item.characterId,
    name: item.name, reason: item.reason, before: item.before, after: item.after, time: item.time });
  function prune() {
    for (const [key, row] of pending) if (row.signal.aborted || Date.now() - row.time >= 1800000) pending.delete(key);
  }
  function propose(pack, signal, input) {
    signal.throwIfAborted();
    prune();
    const owner = pack.manifest.id;
    if ([...pending.values()].filter(row => row.owner === owner).length >= 10) throw modError('待确认变更已达 10 条');
    const { kind, version, text } = input;
    const characterId = positiveId(input.characterId);
    const card = personaSnapshot(db, characterId);
    if (!card) throw modError('角色不存在', 404);
    const row = { ticket: randomUUID(), owner, sha256: pack.sha256, signal, time: Date.now(), characterId,
      name: card.displayName, kind, reason: bounded(input.reason, 300) };
    if (kind === 'persona') {
      if (version !== digest(card)) stale();
      if (bounded(text, 64000) === card.basePrompt) throw modError('人设未变化');
      row.before = card;
      row.after = { ...card, basePrompt: text, shortPrompt: isAppearanceOnlyPromptChange(card.basePrompt, text)
        ? card.shortPrompt : cropPersonalityForEmotion(text, card.displayName || card.name) };
    } else if (kind === 'memory') {
      checkMemory();
      const old = input.memoryId == null ? null : memorySnapshot(db, characterId, bounded(input.memoryId, 128));
      if (input.memoryId != null ? (!old || old.status !== 'active' || old.version !== version) : version != null) stale();
      const tags = input.tags ?? old?.tags;
      if (!Array.isArray(tags) || !tags.length || tags.length > 12) throw modError('请提供 1 至 12 个记忆标签');
      const memory = normalizeMemory({ judgment: bounded(text, 2000), tags: tags.map(tag => bounded(tag, 64)),
        memoryType: input.type ?? old?.type, subject: input.subject ?? old?.subject, importance: input.importance ?? old?.importance });
      row.before = old;
      row.after = { text: memory.judgment, tags: memory.tags, type: memory.memoryType, subject: memory.subject, importance: memory.importance };
      row.memory = memory;
    } else throw modError('未知变更类型');
    pending.set(row.ticket, row);
    return row.ticket;
  }
  function list(pack) {
    prune();
    const owner = pack.manifest.id;
    const items = [...pending.values()].filter(row => row.owner === owner && row.sha256 === pack.sha256).map(views);
    const history = db.prepare('SELECT snapshot FROM mod_change_history WHERE owner=? AND reverted=0 ORDER BY rowid DESC LIMIT 20')
      .all(owner).map(({ snapshot }) => views(JSON.parse(snapshot)));
    return { pending: items, history };
  }
  function decide(pack, { action, ticket }) {
    prune();
    const owner = pack.manifest.id;
    if (action === 'rollback') {
      const saved = db.prepare('SELECT snapshot FROM mod_change_history WHERE owner=? AND ticket=? AND reverted=0').get(owner, ticket);
      if (!saved) stale();
      const { characterId, before, after, kind, triples, priorVersion } = JSON.parse(saved.snapshot);
      if (kind === 'persona') {
        if (digest(personaSnapshot(db, characterId)) !== digest(after)) stale();
        patchCard(db, characterId, after, before);
      } else {
        checkMemory();
        if (memorySnapshot(db, characterId, after.memoryId)?.version !== after.version ||
            (before && memorySnapshot(db, characterId, before.memoryId)?.version !== priorVersion)) stale();
        undoMemoryRevision('char_' + characterId, after.memoryId, before?.memoryId, triples);
      }
      db.prepare('UPDATE mod_change_history SET reverted=1 WHERE ticket=?').run(ticket);
      return;
    }
    const row = pending.get(ticket);
    if (!row || row.owner !== owner || row.sha256 !== pack.sha256) stale();
    if (action === 'reject') return;
    if (action !== 'approve') throw modError('未知审核操作');
    const { characterId, before, after } = row;
    const snapshot = { ...views(row), time: Date.now(), sha256: row.sha256 };
    const card = personaSnapshot(db, characterId);
    if (!card || card.displayName !== row.name) stale();
    if (row.kind === 'persona') {
      if (digest(card) !== digest(before)) stale();
      patchCard(db, characterId, before, after);
    } else {
      checkMemory();
      if (before && memorySnapshot(db, characterId, before.memoryId)?.version !== before.version) stale();
      snapshot.triples = before ? db.prepare('SELECT id FROM memory_triples WHERE memory_id=? AND valid_to IS NULL')
        .all(before.memoryId).map(t => t.id) : [];
      const [created] = applyMemoryActions({ conversationId: 'char_' + characterId, sourceRawStartId: null, sourceRawEndId: null,
        actions: [{ action: before ? 'update' : 'create', sourceMemoryIds: before ? [before.memoryId] : [], memory: row.memory }] });
      if (!created) throw modError('相同记忆已经存在', 409);
      snapshot.after = memorySnapshot(db, characterId, created.memory_id);
      if (before) snapshot.priorVersion = memorySnapshot(db, characterId, before.memoryId).version;
    }
    db.prepare('INSERT INTO mod_change_history(ticket,owner,character_id,snapshot) VALUES(?,?,?,?)')
      .run(ticket, owner, characterId, JSON.stringify(snapshot));
  }
  const commit = db.transaction(decide);
  return {
    list, propose,
    cancel(signal) {
      for (const [key, row] of pending) if (row.signal === signal) pending.delete(key);
    },
    decide(pack, command) {
      if (typeof command.ticket !== 'string') throw modError('缺少变更票号');
      commit.immediate(pack, command);
      pending.delete(command.ticket);
    },
    status(owner, ticket) {
      prune();
      if (pending.get(ticket)?.owner === owner) return 'pending';
      const saved = db.prepare('SELECT reverted FROM mod_change_history WHERE owner=? AND ticket=?').get(owner, ticket);
      return saved ? (saved.reverted ? 'reverted' : 'applied') : 'closed';
    },
  };
}
