/**
 * 角色图像参数辅助
 *
 * 与 LoRA / 自定义工作流一致：由调用方从角色行解析出值，再传给 imageSkill，
 * imageSkill 本身不感知“角色”概念。
 */
import { loraModelFields } from '../utils/globalLora.js';

/** 仅用于生图。先排除停用项，再按路径去重或合并触发词。旧配置缺少 enabled 时仍启用。 */
export function enabledCharacterLoras(raw) {
  try {
    const items = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(items)
      ? items.filter(item => item && typeof item === 'object' && item.enabled !== false)
      : [];
  } catch {
    return [];
  }
}

/** 提取模型字段时会舍弃开关，必须从已启用的列表提取。 */
export function parseCharacterLoras(character) {
  return enabledCharacterLoras(character?.loras).map(loraModelFields).filter(item => item.path);
}

/**
 * 角色单独画师串：
 * - 返回 null = 未单独设置（使用系统画师串）
 * - 返回 ''   = 已单独设置但留空（用空字符串覆盖系统画师串，不注入任何画师串）
 * - 返回文本   = 已单独设置
 * @param {object|null} char - characters 表行（至少含 artist_override 字段）
 * @returns {string|null}
 */
export function charArtistOverride(char) {
  if (!char) return null;
  const value = char.artist_override;
  return typeof value === 'string' ? value.trim() : null;
}

/**
 * 多人场景画师串：主角色优先，其次按顺序回退到第一个设置了单独画师串的其他角色。
 * 主角色“已设置但留空”('') 视为有效覆盖，不会回退。
 * @param {object|null} mainChar    - 主角色（发图者/事件主角）
 * @param {Array<object|null>} [otherChars] - 其他角色，按优先级排序
 * @returns {string|null}
 */
export function charArtistOverrideWithFallback(mainChar, otherChars = []) {
  const main = charArtistOverride(mainChar);
  if (main !== null) return main;
  for (const c of otherChars) {
    const value = charArtistOverride(c);
    if (value !== null) return value;
  }
  return null;
}

// 生图交叉参考信息已迁至 services/characterPersona.js 的 buildImageCrossRefInfo
// （统一入口，支持角色外观系统注入），原 extractImageCrossRefInfo 移除。
