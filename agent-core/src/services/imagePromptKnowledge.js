import { config } from '../config.js';
import { getDb } from '../db/index.js';
import { getActiveWorldTier, normalizeWorldTier } from '../db/worldRepository.js';
import { containsExplicitAdultContent, containsFutanariContent } from '../db/imagePromptKnowledgePolicy.js';
import { vectorSearch, upsertVectors, deleteVector } from './vectorClient.js';
import { isUserQuiet } from './imageSkill.js';

export const IMAGE_PROMPT_CORPUS = 'image_prompt_knowledge';
const RRF_K = 60;
const VECTOR_THRESHOLD = 0.22;
const MAX_PER_CATEGORY = 2;
const FRAMEWORK_KEYWORD_BOOST = 15;
const ADULT_RESCUE_SLOTS = 2;
const VECTOR_SYNC_BATCH_SIZE = 12;
export const RAG_TIMEOUT_DEFAULT_MS = 8000;
export const RAG_TIMEOUT_FAST_MS = 2500;
const VECTOR_FAILURE_LIMIT = 5;
const VECTOR_FAILURE_COOLDOWN_MS = 5 * 60 * 1000;
let vectorFailureCount = 0;
let vectorDisabledUntil = 0;
const SYNC_VERSION_SETTING_KEY = 'image_prompt_knowledge_synced_version';
const SYNC_CURSOR_SETTING_KEY = 'image_prompt_knowledge_sync_cursor';
const SYNC_BATCH_DELAY_MS = 50;
let persistedVersionLoaded = false;
let syncedVersion = null;
let syncCursor = null;
let syncPromise = null;

function parseScenes(value) {
  try { return JSON.parse(value || '[]'); } catch { return []; }
}

function parseExecutableTags(value) {
  try {
    const parsed = JSON.parse(value || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(item => ({
        tag: String(item?.tag || '').trim(),
        label: String(item?.label || '').trim(),
        group: String(item?.group || '').trim(),
      }))
      .filter(item => item.tag);
  } catch {
    return [];
  }
}

function tokenize(text) {
  const normalized = String(text || '').toLowerCase();
  const latin = normalized.match(/[a-z0-9_()-]{2,}/g) || [];
  // 中文按固定 4 字切块会错过语料 key（如“穿地雷系...”错过“地雷系”）。
  // 使用滑动 n-gram 才能命中标签里的连续子串。
  const han = [...normalized.matchAll(/[\u3400-\u9fff]+/g)].flatMap(([word]) => {
    if (word.length === 1) return [word];
    const grams = [];
    for (let size = Math.min(4, word.length); size >= 2; size -= 1) {
      for (let index = 0; index <= word.length - size; index += 1) {
        grams.push(word.slice(index, index + size));
      }
    }
    return grams;
  });
  return [...new Set([...latin, ...han])];
}

const knowledgeCacheByDb = new WeakMap();

function rowToItem(row) {
  const title = row.title || '';
  const searchTerms = row.search_terms || '';
  const content = row.content || '';
  return {
    id: row.knowledge_id,
    category: row.category,
    title,
    content,
    executableTags: parseExecutableTags(row.executable_tags),
    searchTerms,
    scenes: parseScenes(row.scenes),
    isDefault: Boolean(row.is_default),
    priority: row.priority,
    version: row.version,
    titleLower: title.toLowerCase(),
    searchTermsLower: searchTerms.toLowerCase(),
    contentLower: content.toLowerCase(),
  };
}

function getKnowledgeSnapshot(db) {
  const seedVersion = db.prepare(
    `SELECT setting_value FROM system_settings WHERE setting_key = 'image_prompt_knowledge_version'`
  ).pluck().get() || '';
  const stats = db.prepare(`
    SELECT
      COUNT(*) AS totalCount,
      SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) AS activeCount,
      COALESCE(MAX(updated_at), '') AS maxUpdatedAt
    FROM image_prompt_knowledge
  `).get() || {};
  const cacheKey = `${seedVersion}|${stats.totalCount || 0}|${stats.activeCount || 0}|${stats.maxUpdatedAt || ''}`;
  const cached = knowledgeCacheByDb.get(db);
  if (cached && cached.cacheKey === cacheKey) {
    return cached;
  }

  const rows = db.prepare(`SELECT * FROM image_prompt_knowledge WHERE is_active = 1 ORDER BY knowledge_id`).all();
  const staleIds = db.prepare(`
    SELECT knowledge_id FROM image_prompt_knowledge
    WHERE is_active = 0
    ORDER BY knowledge_id
  `).pluck().all();
  const items = rows.map(rowToItem);
  const rowsById = new Map(items.map(item => [item.id, item]));
  const defaults = items.filter(item => item.isDefault);
  const knowledgeVersion = [
    ...rows.map(row => `${row.knowledge_id}:${row.version}:${row.updated_at}`),
    ...staleIds.map(id => `stale:${id}`),
  ].join('|');

  const snapshot = {
    cacheKey,
    knowledgeVersion,
    items,
    rowsById,
    defaults,
    staleIds,
  };
  knowledgeCacheByDb.set(db, snapshot);
  return snapshot;
}

function itemMatchesScene(item, scene) {
  return !scene || item.scenes.length === 0 || item.scenes.includes(scene);
}

/**
 * 根据世界观等级（1=普通，2=R18，3=扶她）决定知识库访问档位。
 * 世界观等级优先级最高；未配置或未分级时回退到文本关键词检测。
 */
export function resolveKnowledgeAccess(query, { worldTier = null, allowAdult, allowFutanari } = {}) {
  const tier = normalizeWorldTier(worldTier);
  if (tier === 1) return { worldTier: 1, allowAdult: false, allowFutanari: false };
  if (tier === 2) return { worldTier: 2, allowAdult: true, allowFutanari: false };
  if (tier === 3) return { worldTier: 3, allowAdult: true, allowFutanari: true };
  return {
    worldTier: null,
    allowAdult: allowAdult ?? containsExplicitAdultContent(query),
    allowFutanari: allowFutanari ?? containsFutanariContent(query),
  };
}

function queryAllowsCategory(query, category, access = {}) {
  const resolved = resolveKnowledgeAccess(query, access);
  if (category === 'adult_futanari_vocabulary') {
    return resolved.allowAdult && resolved.allowFutanari;
  }
  return !String(category || '').startsWith('adult_') || resolved.allowAdult;
}

function keywordSearchSnapshotItems(items, query, { scene = 'chat', limit = 20, worldTier = null, allowAdult, allowFutanari } = {}) {
  const terms = tokenize(query);
  const access = resolveKnowledgeAccess(query, { worldTier, allowAdult, allowFutanari });
  return items
    .filter(item => itemMatchesScene(item, scene) && queryAllowsCategory(query, item.category, access))
    .map(item => {
      let score = item.isDefault ? 0.05 : 0;
      let matched = false;
      for (const term of terms) {
        if (item.searchTermsLower.includes(term)) { score += 3; matched = true; }
        if (item.titleLower.includes(term)) { score += 2; matched = true; }
        if (item.contentLower.includes(term)) { score += 1; matched = true; }
      }
      if (matched && !item.id.startsWith('ipk.lib.')) score += FRAMEWORK_KEYWORD_BOOST;
      return { ...item, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || b.priority - a.priority)
    .slice(0, limit);
}

export function keywordSearchImagePromptKnowledge(query, { scene = 'chat', limit = 20, db = getDb(), worldTier, allowAdult, allowFutanari } = {}) {
  const snapshot = getKnowledgeSnapshot(db);
  const resolvedTier = worldTier !== undefined ? normalizeWorldTier(worldTier) : getActiveWorldTier(db);
  return keywordSearchSnapshotItems(snapshot.items, query, { scene, limit, worldTier: resolvedTier, allowAdult, allowFutanari });
}

function loadPersistedVersion(db) {
  persistedVersionLoaded = true;
  try {
    syncedVersion = db.prepare(
      `SELECT setting_value FROM system_settings WHERE setting_key = ?`
    ).pluck().get(SYNC_VERSION_SETTING_KEY) || null;
  } catch (error) {
    syncedVersion = null;
  }
}

function persistSyncVersion(db, version) {
  db.prepare(`
    INSERT INTO system_settings (setting_key, setting_value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(setting_key) DO UPDATE SET
      setting_value = excluded.setting_value,
      updated_at = CURRENT_TIMESTAMP
  `).run(SYNC_VERSION_SETTING_KEY, version);
  syncedVersion = version;
}

function loadSyncCursor(db) {
  try {
    const raw = db.prepare(
      `SELECT setting_value FROM system_settings WHERE setting_key = ?`
    ).pluck().get(SYNC_CURSOR_SETTING_KEY);
    syncCursor = raw ? JSON.parse(raw) : null;
  } catch (error) {
    syncCursor = null;
  }
}

function persistSyncCursor(db, cursor) {
  db.prepare(`
    INSERT INTO system_settings (setting_key, setting_value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(setting_key) DO UPDATE SET
      setting_value = excluded.setting_value,
      updated_at = CURRENT_TIMESTAMP
  `).run(SYNC_CURSOR_SETTING_KEY, JSON.stringify(cursor));
  syncCursor = cursor;
}

function clearSyncCursor(db) {
  try {
    db.prepare(`DELETE FROM system_settings WHERE setting_key = ?`).run(SYNC_CURSOR_SETTING_KEY);
  } catch (error) {
    console.warn('[imagePromptKnowledge] clear sync cursor failed:', error.message);
  }
  syncCursor = null;
}

const sleepSyncDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function computeKnowledgeVersion(db) {
  return getKnowledgeSnapshot(db).knowledgeVersion;
}

async function syncKnowledgeVectors(db = getDb(), timeoutMs = config.vectorService.defaultTimeoutMs) {
  const snapshot = getKnowledgeSnapshot(db);
  const version = snapshot.knowledgeVersion;
  const staleIds = snapshot.staleIds;
  if (!persistedVersionLoaded) {
    loadPersistedVersion(db);
    loadSyncCursor(db);
  }
  if (syncedVersion === version) return;
  if (syncPromise) return syncPromise;

  syncPromise = (async () => {
    const currentSeedVersion = db.prepare(
      `SELECT setting_value FROM system_settings WHERE setting_key = 'image_prompt_knowledge_version'`
    ).pluck().get() || '';

    // 游标仅在“知识库内容未变、同步未完成”时有效，否则丢弃重来
    if (syncCursor && syncCursor.seedVersion !== currentSeedVersion) syncCursor = null;
    if (syncedVersion && syncedVersion !== version) {
      syncCursor = null;
      clearSyncCursor(db);
    }

    for (const id of staleIds) {
      await deleteVector(id, IMAGE_PROMPT_CORPUS);
    }

    const vectorItems = snapshot.items.map(item => ({
      chroma_id: item.id,
      text: `${item.title}\n${item.searchTerms}\n${item.content}`,
      metadata: {
        category: item.category,
        version: item.version,
        priority: item.priority,
      },
      fragment_type: null,
    }));
    const startFrom = syncCursor ? syncCursor.lastId : null;
    for (let offset = 0; offset < vectorItems.length; offset += VECTOR_SYNC_BATCH_SIZE) {
      const batch = vectorItems.slice(offset, offset + VECTOR_SYNC_BATCH_SIZE);
      const toWrite = startFrom ? batch.filter(item => item.chroma_id > startFrom) : batch;
      if (toWrite.length > 0) {
        await upsertVectors(toWrite, IMAGE_PROMPT_CORPUS, timeoutMs);
        const lastWrittenId = toWrite[toWrite.length - 1].chroma_id;
        persistSyncCursor(db, { lastId: lastWrittenId, seedVersion: currentSeedVersion });
        await sleepSyncDelay(SYNC_BATCH_DELAY_MS);
      }
    }
    clearSyncCursor(db);
    persistSyncVersion(db, version);
  })().finally(() => { syncPromise = null; });
  return syncPromise;
}

function fuseRrf(keywordItems, vectorItems, rowsById) {
  const scores = new Map();
  const add = (id, rank, weight) => scores.set(id, (scores.get(id) || 0) + weight / (RRF_K + rank + 1));
  keywordItems.forEach((item, rank) => add(item.id, rank, 1));
  vectorItems.forEach((item, rank) => add(item.id, rank, 1));

  return [...scores.entries()]
    .map(([id, score]) => {
      const item = rowsById.get(id);
      return item ? { ...item, score } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || b.priority - a.priority);
}

// 成人 query 下，角色词（如「初音未来」）的 n-gram 命中常把无关组顶进 topN，而体位等
// 纯 keyword 召回的 adult 组可能被向量侧条目 + priority 决胜整体挤出配额。
// 对融合结果中完全缺席的成人类目，从 keyword 召回里补一个最佳条目作保底位。
export function collectAdultRescueItems(query, fused, keywordItems, { maxSlots = ADULT_RESCUE_SLOTS, worldTier = null, allowAdult } = {}) {
  const access = resolveKnowledgeAccess(query, { worldTier, allowAdult });
  if (!access.allowAdult) return [];
  const fusedAdultCategories = new Set(
    fused.filter(item => String(item.category || '').startsWith('adult_')).map(item => item.category)
  );
  const rescuedCategories = new Set();
  const rescued = [];
  for (const item of keywordItems) {
    if (!String(item.category || '').startsWith('adult_')) continue;
    if (fusedAdultCategories.has(item.category) || rescuedCategories.has(item.category)) continue;
    rescuedCategories.add(item.category);
    rescued.push(item);
    if (rescued.length >= maxSlots) break;
  }
  return rescued;
}

function applyCategoryQuota(items, defaults, limit, reservedItems = []) {
  const selected = [];
  const ids = new Set();
  const counts = new Map();
  const add = item => {
    if (!item || ids.has(item.id) || selected.length >= limit) return;
    const count = counts.get(item.category) || 0;
    if (count >= MAX_PER_CATEGORY) return;
    selected.push(item);
    ids.add(item.id);
    counts.set(item.category, count + 1);
  };

  reservedItems.forEach(add);
  items.forEach(add);
  defaults.sort((a, b) => b.priority - a.priority).forEach(add);
  return selected;
}

export async function retrieveImagePromptKnowledge(query, { scene = 'chat', limit = 9, db = getDb(), timeoutMs = RAG_TIMEOUT_DEFAULT_MS, worldTier, allowAdult, allowFutanari } = {}) {
  const startedAt = performance.now();
  const snapshot = getKnowledgeSnapshot(db);
  const resolvedTier = worldTier !== undefined ? normalizeWorldTier(worldTier) : getActiveWorldTier(db);
  const access = resolveKnowledgeAccess(query, { worldTier: resolvedTier, allowAdult, allowFutanari });
  const sceneItems = snapshot.items.filter(item => itemMatchesScene(item, scene) && queryAllowsCategory(query, item.category, access));
  const rowsById = new Map(sceneItems.map(item => [item.id, item]));
  const keywordItems = keywordSearchSnapshotItems(sceneItems, query, { scene, limit: limit * 3, ...access });
  let vectorItems = [];
  let mode = 'keyword';
  let degraded = null;
  const vectorDisabled = Date.now() < vectorDisabledUntil;
  if (!persistedVersionLoaded) loadPersistedVersion(db);
  const vectorReady = syncedVersion === snapshot.knowledgeVersion;

  if (vectorDisabled) {
    degraded = 'cooldown';
  } else if (!vectorReady) {
    // 向量库尚未同步完成：不阻塞生图，直接本地 keyword 检索；同步由后台调度器在用户安静时执行
    degraded = 'pending-sync';
  } else {
    try {
      const results = await vectorSearch(query, { topK: limit * 3, corpus: IMAGE_PROMPT_CORPUS, timeoutMs });
      vectorItems = results
        .filter(result => result.score >= VECTOR_THRESHOLD && rowsById.has(result.id))
        .map(result => ({ ...rowsById.get(result.id), score: result.score }));
      mode = 'hybrid';
      if (vectorFailureCount > 0) vectorFailureCount = 0;
    } catch (error) {
      vectorFailureCount += 1;
      console.warn(`[imagePromptKnowledge] vector fallback (${vectorFailureCount}/${VECTOR_FAILURE_LIMIT}): ${error.message}`);
      if (vectorFailureCount >= VECTOR_FAILURE_LIMIT) {
        vectorFailureCount = 0;
        vectorDisabledUntil = Date.now() + VECTOR_FAILURE_COOLDOWN_MS;
        degraded = 'disabled';
        console.warn(`[imagePromptKnowledge] vector search disabled for ${VECTOR_FAILURE_COOLDOWN_MS / 1000}s`);
      } else {
        degraded = degraded || 'fallback';
      }
    }
  }

  const fused = fuseRrf(keywordItems, vectorItems, rowsById);
  const defaults = sceneItems.filter(item => item.isDefault);
  const rescueItems = collectAdultRescueItems(query, fused, keywordItems, access);
  const items = applyCategoryQuota(fused, defaults, limit, rescueItems);
  return {
    mode,
    degraded,
    worldTier: access.worldTier,
    durationMs: Math.round(performance.now() - startedAt),
    scene,
    query,
    items,
    knowledgeIds: items.map(item => item.id),
    knowledgeVersion: [...new Set(items.map(item => item.version))].join(','),
  };
}

let syncSchedulerTimer = null;
let syncCheckInFlight = false;
const SYNC_CHECK_INTERVAL_MS = 60 * 1000;

export function startKnowledgeSyncScheduler() {
  if (syncSchedulerTimer) return;
  console.log('[imagePromptKnowledge] 画师的秘典「无言之页」，只在四下寂静时翻开。（用户空闲时同步生图提示词知识库）');
  setTimeout(syncTick, 15 * 1000);
  syncSchedulerTimer = setInterval(syncTick, SYNC_CHECK_INTERVAL_MS);
}

async function syncTick() {
  if (syncCheckInFlight || syncPromise) return;
  syncCheckInFlight = true;
  try {
    const db = getDb();
    if (!persistedVersionLoaded) {
      loadPersistedVersion(db);
      loadSyncCursor(db);
    }
    if (syncedVersion === computeKnowledgeVersion(db)) return;
    if (!isUserQuiet()) return;
    await syncKnowledgeVectors(db);
  } catch (error) {
    console.warn(`[imagePromptKnowledge] background sync failed: ${error.message}`);
  } finally {
    syncCheckInFlight = false;
  }
}
