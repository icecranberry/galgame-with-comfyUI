import { IMAGE_PROMPT_TAG_KNOWLEDGE, IMAGE_PROMPT_TAG_SOURCE_SHA256 } from './imagePromptTagKnowledgeData.js';

// 版本号掺入 YAML 内容指纹：改 imagePromptTags.yaml 必然改变种子版本，
// 避免忘 bump 手写字符串导致 seedImagePromptKnowledge 静默跳过、DB 残留旧知识。
export const IMAGE_PROMPT_KNOWLEDGE_VERSION = `2026-09-02.1+${IMAGE_PROMPT_TAG_SOURCE_SHA256.slice(0, 8)}`;

const ALL_SCENES = ['chat', 'moments', 'events', 'schedule', 'mailbox', 'avatar', 'gift', 'proactive', 'standalone'];

// 仅保留在 imagePromptPreparer.js#applyKnowledgeRules 中真正有运行时执行逻辑的规则。
// 其余纯教学文案不注入上游 LLM，留库只会占满 isDefault / limit=9 检索配额并触发无效向量同步。
const IMAGE_PROMPT_FRAMEWORK_KNOWLEDGE = [
  {
    knowledgeId: 'ipk.camera.closeup', category: 'camera', title: '近景排除全身要求', isDefault: false, priority: 98,
    searchTerms: 'close-up closeup portrait face focus headshot expression 近景 特写 脸部 表情 头像', scenes: ALL_SCENES,
    content: 'close-up、face focus 或 headshot 不与 full body 同时使用。近景只保留面部、肩部和必要手部动作；如果动作依赖腿部或全身空间，改用 cowboy shot 或 medium shot。',
  },
  {
    knowledgeId: 'ipk.camera.fullbody', category: 'camera', title: '全身镜头空间', isDefault: false, priority: 96,
    searchTerms: 'full body wide shot standing walking group feet visible 全身 远景 站立 行走 多人', scenes: ALL_SCENES,
    content: 'full body 需要为头顶和脚部留出空间，使用 from front/from side/from behind 中一个方向。不要同时要求 close-up 或过多局部 focus；多人全身画面优先 wide shot。',
  },
  {
    knowledgeId: 'ipk.gaze.away', category: 'gaze', title: '背影与侧脸视线', isDefault: false, priority: 96,
    searchTerms: 'from behind facing away back view profile side face walking away 背影 背对 侧脸 远去 回眸', scenes: ALL_SCENES,
    content: '纯背影使用 from behind + facing away，不再加入 looking at viewer；若要回眸，改为 over shoulder + looking at viewer。profile/from side 与正面直视只保留一个意图。',
  },
  {
    knowledgeId: 'ipk.gaze.sleep', category: 'gaze', title: '睡眠与闭眼规则', isDefault: false, priority: 100,
    searchTerms: 'sleep sleeping asleep unconscious closed eyes bed nap 睡觉 熟睡 昏迷 闭眼 午睡', scenes: ['chat', 'events', 'schedule', 'mailbox', 'proactive', 'standalone'],
    content: 'sleeping、asleep 或 unconscious 必须使用 closed eyes，并移除 looking at viewer、direct eye contact 和需要主动注视的瞳孔效果。睡姿需与 lying/on bed 等身体支撑一致。',
  },
  {
    knowledgeId: 'ipk.environment.night', category: 'environment', title: '夜景主光源', isDefault: false, priority: 96,
    searchTerms: 'night nighttime moonlight neon lamp dark evening 夜晚 夜景 月光 霓虹 灯光 傍晚', scenes: ALL_SCENES,
    content: '夜景选择 moonlight、lamplight 或 neon lighting 中一个主光源，再用 soft shadows/rim light 补充。不要同时加入 bright sunlight；人物面部仍需可读，避免只写 dark。',
  },
  {
    knowledgeId: 'ipk.environment.day', category: 'environment', title: '日景光线方向', isDefault: false, priority: 94,
    searchTerms: 'day daytime sunlight morning afternoon window light outdoor 白天 日光 早晨 下午 窗光 户外', scenes: ALL_SCENES,
    content: '日景使用 sunlight、morning light、afternoon light 或 window light 中一个主描述，并让阴影方向与光源一致。室内窗光和室外日光不要堆叠为两个不同场景。',
  },
];

export const IMAGE_PROMPT_KNOWLEDGE = [
  ...IMAGE_PROMPT_FRAMEWORK_KNOWLEDGE,
  ...IMAGE_PROMPT_TAG_KNOWLEDGE,
];
