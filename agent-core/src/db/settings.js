// 系统设置存储与 DB→config 装载（独立模块，打破 config.js ↔ db/index.js 的循环依赖）。
//
// 依赖方向（单向）：
//   db/index.js → settings.js（打开数据库后注入句柄并触发装载）
//   config.js  → settings.js（读写系统设置）
//   settings.js → （无内部依赖，db 句柄由 initSettingsHandle 注入）
import { config, GROUP_SUMMARY_MAX_ROUNDS, LLM_ASSIGNABLE_IDS, restoreDefaultLlmProfile } from '../config.js';
import { canonicalFeatureId, DETAILED_MODULE_IDS } from '../llm/featureCatalog.js';
import { LEGACY_FAST_FEATURE_IDS, LEGACY_FAST_MODULE_IDS } from '../llm/legacyRouting.js';
import { parseStoredLlmProfiles } from '../llm/storedProfiles.js';
import { configuredGlobalLoras, loraLibraryFields, loraPathKey } from '../utils/globalLora.js';

let _db = null;

/** db/index.js 打开数据库后注入句柄（此模块不反向依赖 db/index.js） */
export function initSettingsHandle(db) {
  _db = db;
}

function handle() {
  if (!_db) throw new Error('settings: db handle not initialized (initSettingsHandle)');
  return _db;
}

/** 按 key 读取系统设置 */
export function getSetting(key) {
  return handle().prepare(`SELECT setting_value FROM system_settings WHERE setting_key = ?`).pluck().get(key) ?? null;
}

export const GLOBAL_LORA_PRESETS_KEY = 'comfy_global_lora_presets';
export const GLOBAL_LORA_LIBRARY_KEY = 'comfy_global_lora_library';
export const MOMENT_DREAM_ENABLED_KEY = 'moment_dream_enabled';
const GLOBAL_LORA_DEFAULT_PRESET_MIGRATED = 'global_lora_default_preset_migrated';
const GLOBAL_LORA_GAME_MIGRATED = 'global_lora_game_migrated';
const COMFY_RESOLUTION_MIGRATED = 'comfy_resolution_migrated_v1';

// 有意不纳入 SETTING_TO_CONFIG 的 DB-only 键（用于存储时间戳等运行时状态，不走 config 加载路径）
const DB_ONLY_KEYS = new Set([
  'games_github',
  'moment_interval_schedule',
  'proactive_interval_schedule',
  MOMENT_DREAM_ENABLED_KEY,
  'media_auto_anchor_at',
  'tts_enabled',
  'tts_auto_play',
  'tts_emotion_enhancement',
  'tts_mode',
  'tts_local_model',
  'tts_api_config',
  'tts_api_key',
  'last_moments_seen_at',
  'last_life_tracks_seen_ms',
  'last_events_seen_at',
  'llm_profiles',
  'llm_profiles_recovery_backup',
  'fast_llm_profile_id', // Legacy migration input.
  'llm_feature_routing_v1',
  'llm_feature_routing_v1_recovery_backup',
  'novelai_profiles',
  'active_novelai_profile_id',
  'memory_settings',
  'workflow_mode_auto_detected',
  'maibot_webui_url',
  'maibot_webui_token',
  'emoji_fixed_tags',
  'emoji_style_mode',
  'standing_prompt_mode',
  'novelai_api_key',
  GLOBAL_LORA_PRESETS_KEY,
  GLOBAL_LORA_LIBRARY_KEY,
  GLOBAL_LORA_DEFAULT_PRESET_MIGRATED,
  GLOBAL_LORA_GAME_MIGRATED,
  COMFY_RESOLUTION_MIGRATED,
  'global_lora_scene_defaults_migrated',
  'global_lora_town_portrait_migrated',
]);

// 在补齐默认设置前匹配完整的旧宽高。即使没有命中也记为已迁移，保留之后的手动选择。
export function migrateComfyResolutions(db) {
  db.transaction(() => {
    const read = db.prepare('SELECT setting_value FROM system_settings WHERE setting_key = ?').pluck();
    if (read.get(COMFY_RESOLUTION_MIGRATED) !== undefined) return;

    const update = db.prepare('UPDATE system_settings SET setting_value = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = ?');
    for (const prefix of ['comfy_', 'comfy_moments_', 'comfy_event_']) {
      const width = read.get(prefix + 'width');
      const height = read.get(prefix + 'height');
      if (width === '1600' && height === '1200') {
        update.run('1536', prefix + 'width');
        update.run('1152', prefix + 'height');
      } else if (width === '1200' && height === '900') {
        update.run('1152', prefix + 'width');
        update.run('864', prefix + 'height');
      }
    }
    db.prepare("INSERT INTO system_settings (setting_key, setting_value) VALUES (?, '1')").run(COMFY_RESOLUTION_MIGRATED);
  }).immediate();
}

/** 写入单条系统设置 */
export function setSetting(key, value) {
  handle().prepare(`INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)`)
    .run(key, String(value));
  // 写入时校验：如果 key 不在映射表、也不在 disturb 前缀、也不在 DB-only 白名单，说明重启后会丢失
  if (!(key in SETTING_TO_CONFIG) && !key.startsWith('disturb_') && !DB_ONLY_KEYS.has(key)) {
    console.warn(`[config] setSetting("${key}"): key is not registered in SETTING_TO_CONFIG — value will NOT survive restart. Add it to the mapping in db/settings.js.`);
  }
}

export function isMomentDreamEnabled() {
  return getSetting(MOMENT_DREAM_ENABLED_KEY) !== 'false';
}

export function setSettings(values, beforeCommit) {
  handle().transaction(() => {
    for (const [key, value] of Object.entries(values)) setSetting(key, value);
    beforeCommit?.();
  })();
}

// 需要从 DB 迁移到 config 的字段映射
export const SETTING_TO_CONFIG = {
  system_rules_override: { obj: 'systemRules', key: 'content', type: 'string' },
  active_llm_profile_id: { obj: 'llmRouting', key: 'activeProfileId', type: 'string' },
  llm_connection_type: { obj: 'llm', key: '_connectionType', type: 'string' },
  llm_vertex_region: { obj: 'llm', key: 'vertexRegion', type: 'string' },
  llm_vertex_service_account: { obj: 'llm', key: 'vertexServiceAccount', type: 'string' },
  image_provider:         { obj: 'comfyui',   key: 'imageProvider',    type: 'string'  },
  novelai_api_format:     { obj: 'comfyui', key: 'novelaiApiFormat', type: 'string' },
  novelai_proxy_url: { obj: 'comfyui', key: 'novelaiProxyUrl', type: 'string' },
  novelai_url:            { obj: 'comfyui',   key: 'novelaiUrl',       type: 'string'  },
  novelai_model:          { obj: 'comfyui',   key: 'novelaiModel',     type: 'string'  },
  novelai_artist:          { obj: 'comfyui',   key: 'novelaiArtist',   type: 'string'  },
  novelai_width:          { obj: 'comfyui',   key: 'novelaiWidth',     type: 'int'     },
  novelai_height:         { obj: 'comfyui',   key: 'novelaiHeight',    type: 'int'     },
  novelai_steps:          { obj: 'comfyui',   key: 'novelaiSteps',     type: 'int'     },
  novelai_sampler:        { obj: 'comfyui',   key: 'novelaiSampler',   type: 'string'  },
  novelai_noise_schedule: { obj: 'comfyui',   key: 'novelaiNoiseSchedule', type: 'string' },
  novelai_guidance:       { obj: 'comfyui',   key: 'novelaiGuidance',  type: 'float'   },
  novelai_quality_prompt: { obj: 'comfyui',   key: 'novelaiQualityPrompt', type: 'string' },
  novelai_negative_prompt: { obj: 'comfyui', key: 'novelaiNegativePrompt', type: 'string' },
  comfy_artist:            { obj: 'comfyui',   key: 'artist',          type: 'string'  },
  comfy_width:             { obj: 'comfyui',   key: 'width',           type: 'int'     },
  comfy_height:            { obj: 'comfyui',   key: 'height',          type: 'int'     },
  comfy_moments_artist:    { obj: 'comfyui',   key: 'momentsArtist',   type: 'string'  },
  comfy_moments_width:     { obj: 'comfyui',   key: 'momentsWidth',    type: 'int'     },
  comfy_moments_height:    { obj: 'comfyui',   key: 'momentsHeight',   type: 'int'     },
  comfy_event_artist:      { obj: 'comfyui',   key: 'eventArtist',     type: 'string'  },
  comfy_event_width:       { obj: 'comfyui',   key: 'eventWidth',      type: 'int'     },
  comfy_event_height:      { obj: 'comfyui',   key: 'eventHeight',     type: 'int'     },
  comfy_quality_prompt:    { obj: 'comfyui',   key: 'qualityPrompt',   type: 'string'  },
  comfy_negative_prompt:   { obj: 'comfyui',   key: 'negativePrompt',  type: 'string'  },
  feature_privateChatNarration: { obj: 'features', key: 'privateChatNarration', type: 'bool' },
  feature_chatImageWillingness: { obj: 'features', key: 'chatImageWillingness', type: 'string' },
  feature_soul:                  { obj: 'features', key: 'soul',             type: 'bool' },
  soul_mids:                     { obj: 'soul',     key: 'mids',             type: 'json' },
  feature_memory:                { obj: 'features', key: 'memory',           type: 'bool' },
  feature_forceImageGen:               { obj: 'features', key: 'forceImageGen',            type: 'bool' },
  feature_proactiveChatFreq:         { obj: 'features', key: 'proactiveChatFreq',     type: 'float' },
  feature_proactiveChatMode:         { obj: 'features', key: 'proactiveChatMode',     type: 'string' },
  feature_events:                    { obj: 'features', key: 'events',               type: 'bool' },
  feature_eventFreq:                 { obj: 'features', key: 'eventFreq',          type: 'float' },
  feature_momentFreq:                { obj: 'features', key: 'momentFreq',         type: 'float' },
  feature_momentFreqMode:            { obj: 'features', key: 'momentFreqMode',     type: 'string' },
  // 传媒内容页自动抓帖的间隔（分钟）；0 = 关闭自动、只手动刷新
  feature_mediaAutoMinutes:          { obj: 'features', key: 'mediaAutoMinutes',    type: 'int' },
  feature_disturbMode:              { obj: 'features', key: 'disturbMode',         type: 'bool' },
  feature_schedule:                 { obj: 'features', key: 'schedule',             type: 'bool' },
  feature_scheduleRefreshDays:      { obj: 'features', key: 'scheduleRefreshDays',  type: 'int' },
  feature_scheduleDisableThinking:  { obj: 'features', key: 'scheduleDisableThinking', type: 'bool' },
  feature_serializeBackgroundLLM:     { obj: 'features', key: 'serializeBackgroundLLM',    type: 'bool' },
  feature_backgroundLLMMaxConcurrency: { obj: 'features', key: 'backgroundLLMMaxConcurrency', type: 'int' },
  feature_mergeMessages:             { obj: 'features', key: 'mergeMessages',             type: 'bool' },
  feature_weather:                   { obj: 'features', key: 'weather',                type: 'bool' },
  feature_groupChat:                 { obj: 'features', key: 'groupChat',              type: 'bool' },
  feature_town:                      { obj: 'features', key: 'town',                  type: 'bool' },
  feature_townLLM:                   { obj: 'features', key: 'townLLM',               type: 'bool' },
  feature_bgmMuted:                  { obj: 'features', key: 'bgmMuted',              type: 'bool' },
  feature_groupIdleBudget:           { obj: 'features', key: 'groupIdleBudget',        type: 'int'  },
  group_activity: { obj: 'groupChat', key: 'activity', type: 'int' },
  group_temperature:                 { obj: 'groupChat', key: 'temperature',           type: 'float' },
  group_summary_interval:            { obj: 'groupChat', key: 'summaryInterval',      type: 'int' },
  weather_city:                      { obj: 'weather',  key: 'city',                  type: 'string' },
  compression_enabled:              { obj: 'compression', key: 'enabled',          type: 'bool' },
  compression_type:                 { obj: 'compression', key: 'type',             type: 'string' },
  user_nickname:                   { obj: 'user',     key: 'nickname',          type: 'string' },
  user_gender:                     { obj: 'user',     key: 'gender',            type: 'string' },
  user_appearance:                 { obj: 'user',     key: 'appearance',        type: 'string' },
  user_persona:                    { obj: 'user',     key: 'persona',           type: 'string' },
  user_join_moments_and_media:     { obj: 'user',     key: 'joinMomentsAndMedia', type: 'bool' },
  workflow_mode:                   { obj: 'workflow',key: 'mode',             type: 'string' },
  workflow_custom_template:        { obj: 'workflow',key: 'customTemplate',   type: 'string' },
  comfy_global_lora:              { obj: 'comfyui',  key: 'globalLora',       type: 'json' },
  comfy_hires_workflow_mode: { obj: 'comfyui', key: 'hiresWorkflowMode', type: 'string' },
  comfy_hires_upscale_model: { obj: 'comfyui', key: 'hiresUpscaleModel', type: 'string' },
  comfy_hires_sampling_mode:      { obj: 'comfyui', key: 'hiresSamplingMode', type: 'string' },
  comfy_hires_global_lora_scale:  { obj: 'comfyui', key: 'hiresGlobalLoraScale', type: 'float' },
  comfy_hires_source_blend:       { obj: 'comfyui', key: 'hiresSourceBlend', type: 'float' },
  comfy_hires_lora:               { obj: 'comfyui',  key: 'hiresLora',        type: 'json' },
  comfy_hires_steps:              { obj: 'comfyui',  key: 'hiresSteps',       type: 'int'   },
  comfy_hires_cfg:                { obj: 'comfyui',  key: 'hiresCfg',         type: 'float' },
  comfy_hires_denoise:            { obj: 'comfyui',  key: 'hiresDenoise',     type: 'float' },
  comfy_hires_max_size:           { obj: 'comfyui',  key: 'hiresMaxSize',     type: 'int' },
  comfy_hires_artist_mode:        { obj: 'comfyui',  key: 'hiresArtistMode',  type: 'string' },
  comfy_hires_artist:             { obj: 'comfyui',  key: 'hiresArtist',      type: 'string' },
  feature_imageGenMode:            { obj: 'features', key: 'imageGenMode',     type: 'string' },
  town_generation_settings:       { obj: 'town',     key: 'generation',       type: 'json'  },
};

function castValue(raw, type) {
  if (raw == null) return undefined;
  switch (type) {
    case 'int':  { const v = parseInt(raw, 10); return Number.isNaN(v) ? undefined : v; }
    case 'float': { const v = parseFloat(raw); return Number.isNaN(v) ? undefined : v; }
    case 'bool': return raw === 'true' || raw === '1';
    case 'json': { try { const v = JSON.parse(raw); return v; } catch { return undefined; } }
    default:     return raw;
  }
}

// 全局 LoRA 场景的演进：初版弹窗只有这五个，之后陆续加了群聊与立绘。
// 存量配置的 scenes 恰好等于旧集合（末尾可能已带 group）时，视为"漏了后加的场景"一次性补齐。
const LEGACY_LORA_SCENES = ['chat', 'moments', 'events', 'mailbox', 'schedule'];
const LORA_SCENE_ADDITIONS = ['group', 'portrait'];

function sameSceneSet(scenes, list) {
  return scenes.length === list.length && list.every(s => scenes.includes(s));
}

export function migrateGlobalLoraScenes(loras) {
  if (!Array.isArray(loras)) return loras;
  return loras.map(l => {
    if (!l || !Array.isArray(l.scenes)) return l;
    // 初版五项，或群聊上线后用户在 UI 重新保存过的六项（旧五项 + group），都还缺立绘
    const needsMigration = sameSceneSet(l.scenes, LEGACY_LORA_SCENES)
      || sameSceneSet(l.scenes, [...LEGACY_LORA_SCENES, 'group']);
    if (!needsMigration) return l;
    return { ...l, scenes: [...LEGACY_LORA_SCENES, ...LORA_SCENE_ADDITIONS] };
  });
}

function addGameScene(loras) {
  if (!Array.isArray(loras)) return loras;
  return loras.map(lora => {
    if (!Array.isArray(lora?.scenes) || lora.scenes.includes('game')) return lora;
    // 旧空数组代表全部场景。改存 null，允许新配置用空数组表示取消全部勾选。
    return { ...lora, scenes: lora.scenes.length ? [...lora.scenes, 'game'] : null };
  });
}

function migrateGlobalLoraGameScene(db, rows) {
  if (rows.some(row => row.setting_key === GLOBAL_LORA_GAME_MIGRATED)) return;
  const activeRow = rows.find(row => row.setting_key === 'comfy_global_lora');
  const active = castValue(activeRow?.setting_value, 'json');
  const activeValue = Array.isArray(active) ? JSON.stringify(addGameScene(active)) : undefined;
  db.transaction(() => {
    const read = db.prepare('SELECT setting_value FROM system_settings WHERE setting_key = ?');
    const write = db.prepare('INSERT OR REPLACE INTO system_settings (setting_key, setting_value) VALUES (?, ?)');
    const presetsRow = read.get(GLOBAL_LORA_PRESETS_KEY);
    const settings = castValue(presetsRow?.setting_value, 'json');
    if (Array.isArray(settings?.presets)) {
      const presets = settings.presets.map(preset => Array.isArray(preset?.loras)
        ? { ...preset, loras: addGameScene(preset.loras) }
        : preset);
      const value = JSON.stringify({ ...settings, presets });
      if (value !== presetsRow.setting_value) write.run(GLOBAL_LORA_PRESETS_KEY, value);
    }
    if (activeValue !== undefined && activeValue !== activeRow.setting_value) write.run('comfy_global_lora', activeValue);
    write.run(GLOBAL_LORA_GAME_MIGRATED, '1');
  })();
  if (activeValue !== undefined) activeRow.setting_value = activeValue;
}

function migrateGlobalLoraLibrary(db, rows) {
  if (rows.some(row => row.setting_key === GLOBAL_LORA_LIBRARY_KEY)) return;
  const activeRow = rows.find(row => row.setting_key === 'comfy_global_lora');
  const active = castValue(activeRow?.setting_value, 'json');
  const presetRow = db.prepare('SELECT setting_value FROM system_settings WHERE setting_key = ?').get(GLOBAL_LORA_PRESETS_KEY);
  const settings = castValue(presetRow?.setting_value, 'json');
  const presets = Array.isArray(settings?.presets) ? settings.presets : [];
  const library = new Map();
  // 当前配置的参数优先作为库的默认值。各预设保留自己的权重、触发词和适用范围。
  for (const list of [active, ...presets.map(preset => preset?.loras)]) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      const entry = loraLibraryFields(item);
      if (!entry.path) continue;
      const key = loraPathKey(entry.path);
      if (!library.has(key)) library.set(key, entry);
    }
  }

  const activeValue = JSON.stringify(configuredGlobalLoras(active));
  const write = db.prepare('INSERT OR REPLACE INTO system_settings (setting_key, setting_value) VALUES (?, ?)');
  db.transaction(() => {
    if (activeRow && activeValue !== activeRow.setting_value) write.run('comfy_global_lora', activeValue);
    if (presets.length) {
      const cleaned = presets.filter(Boolean).map(preset => ({ ...preset, loras: configuredGlobalLoras(preset.loras) }));
      write.run(GLOBAL_LORA_PRESETS_KEY, JSON.stringify({ ...settings, presets: cleaned }));
    }
    write.run(GLOBAL_LORA_LIBRARY_KEY, JSON.stringify({ loras: [...library.values()], revision: 0 }));
  })();
  if (activeRow) activeRow.setting_value = activeValue;
}

function simplifyLlmBindings(bindings, profileIds) {
  const retained = { moduleProfiles: {}, featureProfiles: {} };
  const candidates = new Map();
  let changed = false;
  for (const [key, allowedIds] of Object.entries(LLM_ASSIGNABLE_IDS)) {
    for (const [id, profileId] of Object.entries(bindings[key] || {})) {
      if (allowedIds.has(id) && profileIds.has(profileId)) {
        retained[key][id] = profileId;
        continue;
      }
      changed = true;
      if (!profileIds.has(profileId)) continue;
      const moduleId = canonicalFeatureId(id);
      // Old community games had module bindings as well as feature bindings.
      if (key === 'moduleProfiles' && moduleId !== 'games') continue;
      if (DETAILED_MODULE_IDS.has(moduleId) || !LLM_ASSIGNABLE_IDS.moduleProfiles.has(moduleId)) continue;
      if (!candidates.has(moduleId)) candidates.set(moduleId, new Set());
      candidates.get(moduleId).add(profileId);
    }
  }
  if (!changed) return bindings;
  for (const [moduleId, choices] of candidates) {
    // A saved module assignment wins. Promote a sole surviving choice; conflicts inherit the default.
    if (!Object.hasOwn(retained.moduleProfiles, moduleId) && choices.size === 1) {
      retained.moduleProfiles[moduleId] = choices.values().next().value;
    }
  }
  return { ...bindings, ...retained };
}

function isAssignmentMap(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function readSavedLlmBindings(raw) {
  if (raw == null) return { bindings: null, damaged: false };
  let stored;
  try { stored = JSON.parse(raw); } catch { return { bindings: null, damaged: true }; }
  if (!isAssignmentMap(stored) || !(isAssignmentMap(stored.moduleProfiles) || isAssignmentMap(stored.featureProfiles))) {
    return { bindings: null, damaged: true };
  }
  const validRevision = Number.isSafeInteger(stored.revision) && stored.revision >= 0 && stored.revision < Number.MAX_SAFE_INTEGER;
  const damaged = !validRevision || !isAssignmentMap(stored.moduleProfiles) || !isAssignmentMap(stored.featureProfiles);
  if (!damaged) return { bindings: stored, damaged: false };
  return {
    bindings: {
      ...stored, revision: validRevision ? stored.revision : 0,
      moduleProfiles: isAssignmentMap(stored.moduleProfiles) ? stored.moduleProfiles : {},
      featureProfiles: isAssignmentMap(stored.featureProfiles) ? stored.featureProfiles : {},
    },
    damaged: true,
  };
}

function migrateLegacyLlmBindings(fastId, profileIds) {
  const bindings = { revision: 0, moduleProfiles: {}, featureProfiles: {}, queueLegacyInteractive: Boolean(fastId) };
  if (!fastId) return bindings;
  if (!profileIds.has(fastId)) {
    console.warn('[config] 原快速 LLM 配置已丢失，对应功能已恢复继承默认配置');
    return bindings;
  }
  for (const id of LEGACY_FAST_FEATURE_IDS) {
    if (LLM_ASSIGNABLE_IDS.featureProfiles.has(id)) bindings.featureProfiles[id] = fastId;
  }
  // Preserve mixed modules with their individual v4.8 routes until the user assigns the module.
  bindings.legacyFastProfileId = fastId;
  return bindings;
}

function cleanLegacyFastBinding(bindings, profileIds) {
  if (!Object.hasOwn(bindings, 'legacyFastProfileId') && !Object.hasOwn(bindings, 'legacyFastExcludedModules')) return bindings;
  if (!profileIds.has(bindings.legacyFastProfileId)) {
    const { legacyFastProfileId, legacyFastExcludedModules, ...rest } = bindings;
    return rest;
  }
  if (!Object.hasOwn(bindings, 'legacyFastExcludedModules')) return bindings;
  const excluded = bindings.legacyFastExcludedModules;
  if (Array.isArray(excluded) && excluded.every(id => LEGACY_FAST_MODULE_IDS.has(id))) return bindings;
  return { ...bindings, legacyFastExcludedModules: Array.isArray(excluded) ? excluded.filter(id => LEGACY_FAST_MODULE_IDS.has(id)) : [] };
}

function loadLlmRouting(db) {
  // Read the latest revision and write the upgrade under one lock, even when two processes start together.
  const loaded = db.transaction(() => {
    const read = db.prepare('SELECT setting_value FROM system_settings WHERE setting_key=?').pluck();
    const { profiles } = parseStoredLlmProfiles(read.get('llm_profiles'));
    const profileIds = new Set(profiles.map(profile => profile.id));
    const activeProfileId = read.get('active_llm_profile_id') || '';
    const saved = read.get('llm_feature_routing_v1');
    const { bindings: stored, damaged } = readSavedLlmBindings(saved);
    if (damaged) {
      db.prepare('INSERT OR IGNORE INTO system_settings (setting_key, setting_value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)')
        .run('llm_feature_routing_v1_recovery_backup', saved);
      console.warn('[config] LLM 功能分配记录异常，已备份原值并恢复可用分配');
    }
    // A malformed saved assignment must not resurrect fast settings the user may have already cleared.
    const bindings = stored ?? migrateLegacyLlmBindings(saved == null ? read.get('fast_llm_profile_id') : null, profileIds);
    const next = cleanLegacyFastBinding(simplifyLlmBindings(bindings, profileIds), profileIds);
    if (!stored || damaged || next !== bindings) {
      next.revision = bindings.revision + 1;
      db.prepare('INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)')
        .run('llm_feature_routing_v1', JSON.stringify(next));
    }
    return { bindings: next, activeProfileId, activeProfile: profiles.find(profile => profile.id === activeProfileId) };
  }).immediate();
  config.llmRouting.bindings = loaded.bindings;
  config.llmRouting.activeProfileId = loaded.activeProfileId;
  if (loaded.activeProfile) restoreDefaultLlmProfile(loaded.activeProfile);
  else config.llm.profileName = '';
}

// 从 DB 读取 system_settings 覆盖 config 内存（DB 优先于代码默认值）
export function loadSystemSettings(db) {
  const rows = db.prepare(`SELECT setting_key, setting_value FROM system_settings`).all();
  // 新范围对存量 LoRA 默认开启，迁移只运行一次，避免重启撤销用户之后的关闭操作。
  const needsSceneDefaults = !rows.some(row => row.setting_key === 'global_lora_scene_defaults_migrated');
  const needsTownPortrait = !rows.some(row => row.setting_key === 'global_lora_town_portrait_migrated');
  const needsDefaultPreset = !rows.some(row => row.setting_key === GLOBAL_LORA_DEFAULT_PRESET_MIGRATED);
  if (needsSceneDefaults || needsTownPortrait || needsDefaultPreset) {
    const row = rows.find(row => row.setting_key === 'comfy_global_lora');
    let loras = castValue(row?.setting_value, 'json');
    db.transaction(() => {
      if (Array.isArray(loras) && (needsSceneDefaults || needsTownPortrait)) {
        if (needsSceneDefaults) loras = migrateGlobalLoraScenes(loras);
        if (needsTownPortrait) loras = loras.map(l => {
          // 缺失 / 空范围原本代表全部生效，保留其语义。
          if (!l || !Array.isArray(l.scenes) || !l.scenes.length || l.scenes.includes('town_portrait')) return l;
          return { ...l, scenes: [...l.scenes, 'town_portrait'] };
        });
        const value = JSON.stringify(loras);
        db.prepare(`UPDATE system_settings SET setting_value = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = 'comfy_global_lora'`).run(value);
        row.setting_value = value;
      }
      const markMigrated = db.prepare(`INSERT INTO system_settings (setting_key, setting_value) VALUES (?, '1')`);
      if (needsSceneDefaults) markMigrated.run('global_lora_scene_defaults_migrated');
      if (needsTownPortrait) markMigrated.run('global_lora_town_portrait_migrated');
      if (needsDefaultPreset) {
        const saved = rows.find(row => row.setting_key === GLOBAL_LORA_PRESETS_KEY);
        const settings = castValue(saved?.setting_value, 'json');
        if (!Array.isArray(settings?.presets) || !settings.presets.length) {
          const preset = { id: 'default', name: '默认', loras: Array.isArray(loras) ? loras : [] };
          db.prepare(`INSERT OR REPLACE INTO system_settings (setting_key, setting_value) VALUES (?, ?)`)
            .run(GLOBAL_LORA_PRESETS_KEY, JSON.stringify({ activePresetId: preset.id, presets: [preset] }));
        }
        // 用户之后主动删掉最后一组，重启时也要保留这一选择。
        markMigrated.run(GLOBAL_LORA_DEFAULT_PRESET_MIGRATED);
      }
    })();
  }
  migrateGlobalLoraGameScene(db, rows);
  migrateGlobalLoraLibrary(db, rows);
  // 老客户已经明确保存过采样参数时，升级不能静默改成“跟随源工作流”。
  if (!rows.some(row => row.setting_key === 'comfy_hires_sampling_mode')
    && rows.some(row => ['comfy_hires_steps', 'comfy_hires_cfg'].includes(row.setting_key))) {
    config.comfyui.hiresSamplingMode = 'custom';
  }
  let applied = 0;
  for (const row of rows) {
    const mapping = SETTING_TO_CONFIG[row.setting_key];
    if (mapping) {
      let value = castValue(row.setting_value, mapping.type);
      if (value !== undefined) {
        // 群聊记忆轮数历史遗留值收敛到支持范围
        if (row.setting_key === 'group_summary_interval') value = Math.max(2, Math.min(GROUP_SUMMARY_MAX_ROUNDS, value));
        config[mapping.obj][mapping.key] = value;
        applied++;
      }
      continue;
    }
    // 额外处理 disturb 配置（不在 SETTING_TO_CONFIG 映射中）
    if (row.setting_key === 'disturb_start_time') {
      config.disturb.startTime = row.setting_value;
      applied++;
    } else if (row.setting_key === 'disturb_end_time') {
      config.disturb.endTime = row.setting_value;
      applied++;
    } else if (row.setting_key === 'disturb_character_ids') {
      try {
        config.disturb.characterIds = JSON.parse(row.setting_value);
      } catch {
        config.disturb.characterIds = [];
      }
      applied++;
    } else if (row.setting_key === 'disturb_hide_world') {
      config.disturb.hideWorld = row.setting_value === 'true' || row.setting_value === '1';
      applied++;
    } else if (row.setting_key === 'disturb_skip_weekends') {
      config.disturb.skipWeekends = row.setting_value === 'true' || row.setting_value === '1';
      applied++;
    }
    // workflow_scene JSON 配置
    if (row.setting_key === 'workflow_scene') {
      try {
        config.workflow.scene = { ...config.workflow.scene, ...JSON.parse(row.setting_value) };
      } catch {
        /* keep defaults */
      }
      applied++;
    }
    // 小镇参数 JSON 配置（v2 管理面板）
    if (row.setting_key === 'town_settings') {
      try {
        const patch = JSON.parse(row.setting_value);
        for (const [k, v] of Object.entries(patch)) {
          if (k in config.town && v !== null && v !== undefined) config.town[k] = v;
        }
      } catch {
        /* keep defaults */
      }
      applied++;
    }
  }
  loadLlmRouting(db);
  if (applied > 0) {
    console.log(`[db] 敕令入册。已载入 ${applied} 项系统设置（system_settings）`);
  }
}
