// 世界观 / 全局规则 / 系统规则仓储（独立模块，缩小 db/index.js 体积）。
// 依赖方向（单向）：db/index.js 打开数据库后注入句柄并再导出本模块的函数。
import { config } from '../config.js';
import { SYSTEM_RULES_CONTENT, CORE_RULES_CONTENT, SYSTEM_ROLEPLAY_RULE, THINKING_CHAIN_ZH_CONTENT, IMAGE_PROMPT_RULE, BUILTIN_RULE_KEYS } from '../builtinRules.js';

let _db = null;

export function normalizeWorldTier(value) {
  const num = Number(value);
  return num === 1 || num === 2 || num === 3 ? num : null;
}

/** 兼容已有世界观；重复启动不覆盖用户保存的风格。 */
export function migrateWorldLanguageStyle(db) {
  if (!db.prepare('PRAGMA table_info(world_settings)').all().some(column => column.name === 'language_style')) {
    db.exec("ALTER TABLE world_settings ADD COLUMN language_style TEXT NOT NULL DEFAULT ''");
  }
}

/** 兼容已有世界观；为 world_settings 增加绑定内容等级（1/2/3，未分级为 NULL）。 */
export function migrateWorldContentTier(db) {
  if (!db.prepare('PRAGMA table_info(world_settings)').all().some(column => column.name === 'content_tier')) {
    db.exec('ALTER TABLE world_settings ADD COLUMN content_tier INTEGER DEFAULT NULL');
  }
}

/** db/index.js 打开数据库后注入句柄（此模块不反向依赖 db/index.js） */
export function initWorldRepository(db) {
  _db = db;
}

function handle() {
  if (!_db) throw new Error('worldRepository: db handle not initialized (initWorldRepository)');
  return _db;
}

/**
 * 获取所有激活的全局规则内容（拼接为一个字符串）
 */
// image_intent / image_prompt 是元规则（非 LLM system prompt 内容），不拼入
// world_setting 单独追加到末尾，不在批量拼接中
// BUILTIN_RULE_KEYS 从 builtinRules.js 导入，统一管理所有硬编码规则

export function getActiveGlobalRules() {
  const database = handle();
  const excludeKeys = [...BUILTIN_RULE_KEYS, 'world_setting'];
  const rules = database.prepare(
    `SELECT rule_content FROM global_rules WHERE is_active = 1 AND rule_key NOT IN (${excludeKeys.map(() => '?').join(',')})`
  ).all(...excludeKeys);
  return rules.map(r => r.rule_content).join('\n\n');
}

/** 判断当前时间是否在指定时间段内（24 小时制，支持跨午夜） */
function isInDisturbTimeRange(now, startTime, endTime) {
  const toMinutes = (hhmm) => {
    const parts = String(hhmm).split(':');
    return parseInt(parts[0], 10) * 60 + (parseInt(parts[1], 10) || 0);
  };
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const startMin = toMinutes(startTime);
  const endMin = toMinutes(endTime);
  if (startMin <= endMin) {
    return nowMin >= startMin && nowMin < endMin;
  } else {
    return nowMin >= startMin || nowMin < endMin;
  }
}

/** 获取世界观（独立消息注入，不拼入全局规则）
 *  防打扰模式 hideWorld 开启时，时间段内返回 null 但不修改 DB 原值
 *  优先从 world_settings 表读取激活项，兼容旧 global_rules.world_setting */
export function isWorldSettingHidden() {
  // 防打扰隐藏世界观：不改 DB，仅在 prompt 构建时返回 null
  if (config.features.disturbMode && config.disturb.hideWorld) {
    const now = new Date();
    if (isInDisturbTimeRange(now, config.disturb.startTime, config.disturb.endTime)) {
      if (!config.disturb.skipWeekends || (now.getDay() !== 0 && now.getDay() !== 6)) {
        return true;
      }
    }
  }
  return false;
}

export function getWorldSetting() {
  if (isWorldSettingHidden()) return null;

  // 只要存在激活项就以它为准：内容为空视为用户主动选择"无世界观"，不再回退旧表
  const active = getActiveWorldSetting();
  if (active) {
    return active.content?.trim() ? `<world_setting>\n${active.content}\n</world_setting>` : null;
  }

  // 兼容旧表（仅 world_settings 表无激活项时）
  const world = getGlobalRule('world_setting');
  if (world?.rule_content && world.is_active) {
    return world.rule_content;
  }
  return null;
}

/** getSystemRules() + 世界观拼接，供需要世界设定的调用方使用 */
export function getSystemRulesWithWorld(opts = {}) {
  const rules = getSystemRules(opts);
  // 地图绑定的世界观独立于主站当前选择。显式空值、已删除或隐藏均不借用其他世界。
  let world;
  if (Object.hasOwn(opts, 'worldSettingId')) {
    const row = opts.worldSettingId && !isWorldSettingHidden() ? getWorldSettingById(opts.worldSettingId) : null;
    world = row?.content?.trim() ? `<world_setting>\n${row.content}\n</world_setting>` : null;
  } else world = getWorldSetting();
  return [rules, world].filter(Boolean).join('\n\n');
}

/** 获取单条全局规则（用于元规则如 judge_prompt）。内置规则直接返回硬编码常量。 */
export function getGlobalRule(key) {
  if (BUILTIN_RULE_KEYS.has(key)) {
    return key === 'image_prompt' ? IMAGE_PROMPT_RULE : null;
  }
  const database = handle();
  return database.prepare(`SELECT * FROM global_rules WHERE rule_key = ?`).get(key);
}

/**
 * 组装破限词正文、固定创作规则、可选思考链与可选角色扮演规则。
 *
 * @param {object} [options]
 * @param {boolean} [options.roleplay=true] - 是否包含完整的 `<roleplay>` 身份规则块（保留标签）。
 *   无需角色扮演的流程可传 false 省略该块。
 * @param {string} [options.override] - 本次使用的破限词正文，缺省时读取全局配置。
 */
export function getSystemRules({ roleplay = true, override = config.systemRules.content, thinkingMode = config.llm.thinkingMode } = {}) {
  const body = override?.trim() ? override : SYSTEM_RULES_CONTENT;
  let rules = body + '\n\n' + CORE_RULES_CONTENT;
  if (thinkingMode === 'enabled') {
    rules += '\n' + THINKING_CHAIN_ZH_CONTENT;
  }
  return roleplay ? rules + '\n\n' + SYSTEM_ROLEPLAY_RULE : rules;
}

// ── 世界观收藏 CRUD ──

export function listWorldSettings() {
  const database = handle();
  return database.prepare(`SELECT * FROM world_settings ORDER BY sort_order, id`).all();
}

export function getActiveWorldSetting(database = handle()) {
  return database.prepare(`SELECT * FROM world_settings WHERE is_active = 1`).get() || null;
}

/**
 * 读取当前激活世界观的绑定等级（1=普通，2=R18，3=扶她）；
 * 无激活世界观、世界观内容为空、处于隐藏世界观时段或尚未分级时返回 null。
 */
export function getActiveWorldTier(database = handle()) {
  if (isWorldSettingHidden()) return null;
  try {
    const active = getActiveWorldSetting(database);
    if (!active || !String(active.content || '').trim()) return null;
    return normalizeWorldTier(active.content_tier);
  } catch {
    return null;
  }
}

export function getWorldSettingById(id) {
  const database = handle();
  return database.prepare(`SELECT * FROM world_settings WHERE id = ?`).get(id);
}

function hasContentTierColumn(database) {
  return database.prepare('PRAGMA table_info(world_settings)').all().some(column => column.name === 'content_tier');
}

export function createWorldSetting({ name, content, language_style = '', content_tier = undefined }) {
  const database = handle();
  const maxOrder = database.prepare(`SELECT COALESCE(MAX(sort_order), -1) AS m FROM world_settings`).get().m;
  const resolvedTier = !String(content || '').trim()
    ? 1
    : (content_tier !== undefined ? normalizeWorldTier(content_tier) : null);
  const result = hasContentTierColumn(database)
    ? database.prepare(
      `INSERT INTO world_settings (name, content, language_style, content_tier, is_active, sort_order) VALUES (?, ?, ?, ?, 0, ?)`
    ).run(name, content, language_style, resolvedTier, maxOrder + 1)
    : database.prepare(
      `INSERT INTO world_settings (name, content, language_style, is_active, sort_order) VALUES (?, ?, ?, 0, ?)`
    ).run(name, content, language_style, maxOrder + 1);
  return getWorldSettingById(result.lastInsertRowid);
}

export function updateWorldSetting(id, { name, content, language_style, content_tier }) {
  const database = handle();
  const sets = [];
  const params = [];
  if (name !== undefined) { sets.push('name = ?'); params.push(name); }
  if (content !== undefined) { sets.push('content = ?'); params.push(content); }
  if (language_style !== undefined) { sets.push('language_style = ?'); params.push(language_style); }
  if (hasContentTierColumn(database)) {
    if (content_tier !== undefined) {
      sets.push('content_tier = ?');
      params.push(normalizeWorldTier(content_tier));
    } else if (content !== undefined && !String(content || '').trim()) {
      sets.push('content_tier = ?');
      params.push(1);
    }
  }
  if (sets.length === 0) return null;
  sets.push("updated_at = datetime('now')");
  params.push(id);
  database.prepare(`UPDATE world_settings SET ${sets.join(', ')} WHERE id = ?`).run(...params);
  return getWorldSettingById(id);
}

export function deleteWorldSetting(id) {
  const database = handle();
  const count = database.prepare(`SELECT COUNT(*) AS c FROM world_settings`).get().c;
  if (count <= 1) return { ok: false, error: '不可删除最后一套世界观' };
  const target = getWorldSettingById(id);
  if (!target) return { ok: false, error: '世界观不存在' };
  database.prepare(`DELETE FROM world_settings WHERE id = ?`).run(id);
  if (target.is_active) {
    const first = database.prepare(`SELECT id FROM world_settings LIMIT 1`).get();
    if (first) {
      database.prepare(`UPDATE world_settings SET is_active = 1 WHERE id = ?`).run(first.id);
    }
  }
  return { ok: true };
}

export function activateWorldSetting(id) {
  const database = handle();
  const target = getWorldSettingById(id);
  if (!target) return null;
  database.prepare(`UPDATE world_settings SET is_active = 0`).run();
  database.prepare(`UPDATE world_settings SET is_active = 1, updated_at = datetime('now') WHERE id = ?`).run(id);
  return getWorldSettingById(id);
}
