import Ajv from 'ajv';
import semver from 'semver';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// This module is shared by the host, package inspector and offline author tools.
// No DB, environment variables, network calls or executable package entry points.
export const baseClothing = JSON.parse(readFileSync(new URL('../../resources/clothing-library.json', import.meta.url), 'utf8'));
export const baseBackgrounds = JSON.parse(readFileSync(new URL('../../resources/photo-studio-backgrounds.json', import.meta.url), 'utf8'));
export const MOD_LIMIT = 256 * 1024;
export const MAX_MODS = 80;
export const themeColors = [
  '--accent', '--accent-hover', '--accent-light', '--accent-2', '--accent-2-hover', '--accent-2-light',
  '--accent-3', '--accent-3-light', '--accent-4', '--accent-4-light', '--on-accent',
  '--bg-primary', '--bg-secondary', '--bg-tertiary', '--bg-hover', '--bg-sunken',
  '--text-primary', '--text-secondary', '--text-bright', '--border', '--border-strong', '--cel-outline',
  '--button-paper-bg', '--button-paper-ink', '--button-paper-hover',
  '--dialogue-ink', '--dialogue-speech-ink', '--dialogue-menu-accent', '--chat-narration-mark',
  '--media-paper', '--media-light', '--media-rule', '--media-ink',
  '--accent-text', '--btn-primary-bg', '--btn-primary-bg-hover', '--btn-primary-fg',
];
export const modError = (message, status = 400) => Object.assign(new Error(message), { status });
export const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

const record = (properties, required = Object.keys(properties)) => ({
  type: 'object', additionalProperties: false, properties, required,
});
const array = (items, maxItems, minItems = 1) => ({ type: 'array', items, maxItems, minItems });
const string = (maxLength, pattern = '\\S') => ({ type: 'string', minLength: 1, maxLength, pattern });
const integer = (minimum, maximum) => ({ type: 'integer', minimum, maximum });
const oneOf = (...values) => ({ enum: values });
const modId = string(64, '^[a-z][a-z0-9-]*(?:\\.[a-z0-9][a-z0-9-]*)+$');
const localId = string(40, '^[a-z][a-z0-9_-]*$');
const lore = record({
  id: localId, key: { ...array(string(48, '^(?!\\s*/)(?!.*\\{\\{)(?=.*\\S).+$'), 12), uniqueItems: true },
  content: string(1200, '^(?![\\s\\S]*(?:\\{\\{|@@))(?=[\\s\\S]*\\S)[\\s\\S]+$'),
  order: integer(0, 100), comment: string(80),
}, ['id', 'key', 'content']);
const prompt = record({
  id: localId, channel: oneOf('private', 'group', 'both'),
  keys: { ...array(string(48), 12), uniqueItems: true },
  hours: { ...array(integer(0, 23), 24), uniqueItems: true },
  text: string(360, '^(?![\\s\\S]*(?:\\{\\{|@@))(?=[\\s\\S]*\\S)[\\s\\S]+$'),
}, ['id', 'channel', 'text']);
const categoryName = string(40, '^(?!all$)(?!\\s)(?!.*\\s$)[^\\r\\n\\x00-\\x1f]+$');
const categories = { ...array(categoryName, 8), uniqueItems: true };
const subcategories = array(string(40), 8, 0);
const aliases = { ...array(string(64), 32, 0), uniqueItems: true };
const clothing = record({
  tag: string(80, '^[a-z0-9][a-z0-9_()-]*$'), label: string(48), description: string(300),
  categories, subcategories, aliases,
}, ['tag', 'label', 'description', 'categories']);
// Keep the fully qualified ID within the 100-character photo tool limit.
const sceneText = string(1200, '^(?!.*(?:```|\\{\\{|@@))(?=.*\\S)[\\x20-\\x7e]+$');
const background = record({
  id: { ...localId, maxLength: 30 }, category: oneOf(...baseBackgrounds.categories.map(row => row.value)),
  label: string(48), description: string(300), prompt: sceneText,
});

const patch = (target, field, value) => record({ target, field, op: { const: 'replace' }, value });
const clothingTarget = string(128, '^clothing\\.[^/\\r\\n\\x00]+$');
const backgroundTarget = string(128, '^background\\.(?:bg-[0-9]+|mod\\.[a-z0-9.-]+\\.[a-z0-9_-]+)$');
const patches = { anyOf: [
  patch(clothingTarget, oneOf('label'), string(48)),
  patch(clothingTarget, oneOf('description'), string(300)),
  patch(clothingTarget, oneOf('aliases'), aliases),
  patch(clothingTarget, oneOf('categories'), categories),
  patch(clothingTarget, oneOf('subcategories'), subcategories),
  patch(oneOf('catalog.clothing'), oneOf('order'), { ...array(categoryName, 64), uniqueItems: true }),
  patch(backgroundTarget, oneOf('label'), string(48)),
  patch(backgroundTarget, oneOf('description'), string(300)),
  patch(backgroundTarget, oneOf('prompt'), sceneText),
  patch(oneOf('theme.warm', 'theme.dark'), oneOf(...themeColors), string(7, '^#[0-9a-fA-F]{6}$')),
] };

export const modSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: '邻舍.EXE 内容 Mod · API 1',
  ...record({
    id: modId, name: string(56), version: string(32, '^[0-9]+\\.[0-9]+\\.[0-9]+$'),
    apiVersion: { const: 1 }, type: { const: 'content' }, author: string(64), description: string(400),
    licenseText: string(8192),
    dependencies: { type: 'object', propertyNames: modId, additionalProperties: string(64), maxProperties: 20 },
    loadAfter: { ...array(modId, 20, 0), uniqueItems: true },
    conflicts: { ...array(modId, 20, 0), uniqueItems: true },
    contributes: record({
      'lorebook.entries': array(lore, 48),
      'chat.prompts': array(prompt, 24),
      'clothing.entries': array(clothing, 256),
      'clothing.categories': array(record({ value: categoryName, label: string(40) }), 24),
      'studio.backgrounds': array(background, 48),
    }, []),
    patches: array(patches, 256, 0),
  }, ['id', 'name', 'version', 'apiVersion', 'type']),
};

const check = new Ajv({ ownProperties: true }).compile(modSchema);
function validationMessage(errors, value) {
  // anyOf emits failures for every record type. Report the branch that
  // matched the most fields for more precise diagnostics.
  const score = err => {
    const path = err.instancePath;
    const field = path.match(/^\/patches\/\d+\/(target|field|op|value)$/)?.[1];
    return path.split('/').length * 10 + ({ target: 1, field: 2, op: 3, value: 4 }[field] ?? 0)
      - (err.keyword === 'anyOf' ? 1 : 0);
  };
  const err = errors.reduce((best, item) => score(item) > score(best) ? item : best);
  const field = err.params.additionalProperty || err.params.missingProperty;
  const path = err.instancePath + (field ? '/' + field : '');
  const patch = value?.patches?.[path.match(/^\/patches\/(\d+)\//)?.[1]];
  const limit = err.params.limit;
  let message = { additionalProperties: '不支持此字段', required: '缺少字段', pattern: '格式不符合要求',
    enum: '超出可选范围', const: '值不受支持', type: '类型不正确', uniqueItems: '列表中有重复项',
    maximum: '最大值为 ' + limit, minimum: '最小值为 ' + limit,
    maxLength: '最多 ' + limit + ' 个字符', minLength: '至少 ' + limit + ' 个字符',
    maxItems: '最多 ' + limit + ' 项', minItems: '至少 ' + limit + ' 项' }[err.keyword] || err.message;
  if (patch && !field) {
    if (path.endsWith('/field')) message = '目标不支持这个字段，请查看 targets 和 schema';
    if (path.endsWith('/op')) message = '只支持 replace';
    if (path.endsWith('/value') && patch.target?.startsWith('theme.')) message = '请使用六位 HEX 颜色，如 #328775';
  }
  if ((err.keyword === 'pattern' && path.endsWith('/prompt')) ||
      (patch?.field === 'prompt' && path.endsWith('/value') && !field)) {
    message = '请使用 1–1200 个可打印 ASCII 字符的单行英文背景描述';
  }
  return `mod.json ${path || '/'} ${message}`;
}
function ensureDepth(value, depth = 0) {
  if (!value || typeof value !== 'object') return;
  if (depth > 20) throw modError('Mod 的 JSON 嵌套超过限制');
  for (const child of Object.values(value)) ensureDepth(child, depth + 1);
}
export function validateMod(value, { allowArchivedEmpty = false } = {}) {
  ensureDepth(value);
  if (!check(value)) throw modError(validationMessage(check.errors, value));
  if (Buffer.byteLength(JSON.stringify(value)) > MOD_LIMIT) throw modError('单个 Mod 不能超过 256 KiB');
  if (!semver.valid(value.version)) throw modError('版本应为 x.y.z');
  const { id, contributes = {}, patches = [], dependencies = {}, loadAfter = [], conflicts = [] } = value;
  if ([...Object.keys(dependencies), ...loadAfter, ...conflicts].includes(id)) throw modError('Mod 不能引用自己作为前置或互斥项');
  for (const [other, range] of Object.entries(dependencies)) {
    if (!semver.validRange(range) || conflicts.includes(other)) throw modError(`请检查前置 ${other} 的版本范围及互斥声明`);
  }
  if (!allowArchivedEmpty && !Object.keys(contributes).length && !patches.length) throw modError('没有可加载的内容或补丁');
  for (const [type, entries] of Object.entries(contributes)) {
    const ids = new Set();
    for (const entry of entries) {
      const key = entry.id ?? entry.tag ?? entry.value;
      if (ids.has(key)) throw modError(`${type} 重复标识 ${key}`);
      ids.add(key);
    }
  }
  const paths = patches.map(p => `${p.target}/${p.field}`);
  if (new Set(paths).size !== paths.length) throw modError('一个包内不能多次改写同一字段');
  return value;
}
