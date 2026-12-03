import { WORLD_MODULES } from './featuresWorld.js';

// 免排队取决于实际请求用途，同一连接可同时处理前台交互和后台任务。
export const FOREGROUND_FEATURE_IDS = new Set([
  'private.reply', 'private.suggest', 'private.greeting', 'private.dream', 'private.murmur',
  'group.reply', 'group.lull',
  'schedule.peek',
  'character.recruit', 'character.register', 'character.recruitSearch', 'character.recruitVision',
  'events.branch', 'events.finish',
  'town.eventChoice', 'town.eventChoiceEnding',
  'god.peek',
]);

export const VISION_FEATURE_IDS = new Set([
  'moments.imageRecognition', 'character.vision', 'character.recruitVision', 'events.libraryImage', 'studio.pose',
]);

// 单独分配的功能保留原始 ID；模块级功能共享配置，日志与优先级仍按实际调用区分。
export function canonicalFeatureId(id = '') {
  const rawId = String(id || '');
  if (rawId.startsWith('game-') || rawId.startsWith('games.')) return 'games';
  if (VISION_FEATURE_IDS.has(rawId)) return 'vision';
  const moduleId = rawId.split('.', 1)[0];
  if (moduleId === 'tools') return '';
  return DETAILED_MODULE_IDS.has(moduleId) ? rawId : moduleId;
}

// 思考强度仍沿用各功能的约定，配置选择只决定连接。
export const LLM_MODULES = [
  { id: 'private', name: '私聊', features: [
    { id: 'private.reply', name: '聊天回复' },
    { id: 'private.suggest', name: '回复建议' },
    { id: 'private.greeting', name: '主动问候' },
    { id: 'private.image', name: '配图提示词' },
    { id: 'private.greetingImage', name: '主动聊天配图提示词' },
    { id: 'private.delayed', name: '延迟回复' },
    { id: 'private.wake', name: '唤醒回复' },
    { id: 'private.dream', name: '按需造梦' },
    { id: 'private.murmur', name: '梦话应答' },
    { id: 'private.background', name: '沉浸背景设计' },
    { id: 'private.emotion', name: '情绪判断' },
    { id: 'private.appointment', name: '约定识别' },
  ] },
  { id: 'vision', name: '图片识别', features: [] },
  { id: 'group', name: '群聊', features: [
    { id: 'group.reply', name: '用户发言回复' },
    { id: 'group.lull', name: '冷场续聊' },
    { id: 'group.opening', name: '建群开场' },
    { id: 'group.idle', name: '后台自聊' },
    { id: 'group.name', name: '群名生成' },
  ] },
  { id: 'moments', name: '朋友圈', features: [
    { id: 'moments.post', name: '发帖' },
    { id: 'moments.appointmentPost', name: '赴约发帖' },
    { id: 'moments.userPostComment', name: '评论用户动态' },
    { id: 'moments.reply', name: '回复评论' },
    { id: 'moments.friendFirst', name: '朋友首评' },
    { id: 'moments.authorReply', name: '作者回评' },
    { id: 'moments.friendContinue', name: '朋友续评' },
  ] },
  { id: 'media', name: '媒体与日报', features: [] },
  { id: 'schedule', name: '日程', features: [] },
  { id: 'diary', name: '日记', features: [] },
  { id: 'mail', name: '信箱', features: [] },
  { id: 'character', name: '角色人物卡', features: [] },
  { id: 'gifts', name: '道具与赠礼', features: [] },
  { id: 'memory', name: '记忆', features: [] },
  { id: 'events', name: '奇遇', features: [] },
  { id: 'studio', name: '照相馆与图片实验室', features: [] },
  ...WORLD_MODULES,
  { id: 'world', name: '世界观与世界书', secondary: true, features: [] },
  { id: 'maibot', name: 'MaiBot 桥接', secondary: true, features: [] },
];

export const DETAILED_MODULE_IDS = new Set(LLM_MODULES.filter(module => module.features.length).map(module => module.id));
