import dotenv from 'dotenv';
import { randomUUID } from 'node:crypto';
import { normalizeNovelaiFormat, normalizeNovelaiKey } from './services/novelaiClient.js';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
// 设置读写走独立的 db/settings 模块（不经过 db/index.js，避免形成 config ↔ db 循环依赖）
import { setSetting, setSettings, getSetting, GLOBAL_LORA_PRESETS_KEY, GLOBAL_LORA_LIBRARY_KEY } from './db/settings.js';
import { enabledGlobalLoras, loraLibraryFields, loraModelFields, loraPathKey } from './utils/globalLora.js';
import { notifyWeatherSourceChange } from './services/weatherSource.js';
import { defaultMaxTokens, isValidMaxTokens, MAGPIE_PRESET } from './llm/modelCapabilities.js';
import { parseServiceAccount, normalizeVertexRegion } from './llm/vertex-client.js';
import { FOREGROUND_FEATURE_IDS, LLM_MODULES } from './llm/featureCatalog.js';
import { LEGACY_FAST_MODULE_IDS } from './llm/legacyRouting.js';
import { parseStoredLlmProfiles } from './llm/storedProfiles.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, '..', '.env');
dotenv.config({ path: envPath });

const proactiveChatFreqFromEnv = Number.parseFloat(process.env.PROACTIVE_CHAT_FREQ);
export const DEFAULT_PROACTIVE_CHAT_FREQ = Number.isFinite(proactiveChatFreqFromEnv)
  ? Math.max(0, Math.min(8, proactiveChatFreqFromEnv)) : 1;

// 每日免费鸡蛋：opencode zen 免费端点（无需 API Key，按 IP 限流）
const FREE_EGG_BASE_URL = 'https://opencode.ai/zen/v1';
const LLM_CONNECTION_TYPES = ['openai', 'vertexai', 'magpie'];
// 免费模型名单（2026-09 检测：deepseek-flash-free / hy3-free 已下线，muse-spark 系地区封锁）；
// 本轮失败过的模型只记内存，下次开启重新开始
export const FREE_EGG_MODELS = ['mimo-v2.5-free'];
export const GROUP_SUMMARY_MAX_ROUNDS = 10;
const FREE_EGG_MODEL = FREE_EGG_MODELS[0];

export const config = {
  systemRules: { content: '' },
  // 开发环境检测：生产启动（launcher / PM2）会注入 NODE_ENV=production；npm run dev 等开发启动不设置
  isDev: process.env.NODE_ENV !== 'production',
  port: parseInt(process.env.PORT, 10) || 3099,
  // DB_PATH 显式配置时原样使用（支持绝对路径）；默认值锚定 agent-core/，不随启动 cwd 漂移
  dbPath: process.env.DB_PATH || resolve(__dirname, '..', 'data', 'agent.db'),
  llm: {
    provider: process.env.LLM_PROVIDER || 'deepseek',
    _connectionType: 'openai',
    vertexRegion: 'global',
    vertexServiceAccount: '',
    get connectionType() { return this.freeEgg ? 'openai' : this._connectionType; },
    set connectionType(v) { this._connectionType = v; },
    // 每日免费鸡蛋开关（仅内存，不做持久化：重启后默认关闭）。
    // 开启后通过下方 getter 覆盖生效值：免 Key 走免费端点 + 强制关闭思考；
    // 用户自有的 Key/地址/模型保存在 _* 字段中，关闭开关即原样恢复。
    freeEgg: false,
    _apiKey: process.env.LLM_API_KEY || process.env.DEEPSEEK_API_KEY,
    _baseURL: process.env.LLM_BASE_URL || process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com',
    _model: process.env.LLM_MODEL || 'deepseek-flash',
    _maxTokens: isValidMaxTokens(Number(process.env.LLM_MAX_TOKENS)) ? Number(process.env.LLM_MAX_TOKENS) : null,
    _thinkingMode: ['enabled', 'disabled', 'omit'].includes(process.env.LLM_THINKING_MODE)
      ? process.env.LLM_THINKING_MODE
      : 'disabled',
    _headers: (() => { try { return JSON.parse(process.env.LLM_HEADERS || '{}'); } catch { return {}; } })(),
    _extraBody: (() => { try { return JSON.parse(process.env.LLM_EXTRA_BODY || '{}'); } catch { return {}; } })(),
    get apiKey() { return this.freeEgg ? '' : this.connectionType === 'magpie' ? MAGPIE_PRESET.apiKey : this._apiKey; },
    set apiKey(v) { this._apiKey = v; },
    get baseURL() { return this.freeEgg ? FREE_EGG_BASE_URL : this.connectionType === 'magpie' ? MAGPIE_PRESET.baseURL : this._baseURL; },
    set baseURL(v) { this._baseURL = v; },
    get model() { return this.freeEgg ? FREE_EGG_MODEL : this.connectionType === 'magpie' ? MAGPIE_PRESET.model : this._model; },
    set model(v) { this._model = v; },
    get maxTokens() {
      if (this.connectionType === 'magpie') return MAGPIE_PRESET.maxTokens;
      return (this.freeEgg ? null : this._maxTokens) ?? defaultMaxTokens(this.baseURL, this.model);
    },
    set maxTokens(v) { this._maxTokens = v; },
    get thinkingMode() { return this.freeEgg ? 'disabled' : this._thinkingMode; },
    set thinkingMode(v) { this._thinkingMode = v; },
    get headers() { return this.freeEgg || this.connectionType === 'magpie' ? {} : this._headers; },
    set headers(v) { this._headers = v; },
    get extraBody() { return this.freeEgg || this.connectionType === 'magpie' ? {} : this._extraBody; },
    set extraBody(v) { this._extraBody = v; },
  },
  llmRouting: {
    activeProfileId: '',
    bindings: { revision: 0, moduleProfiles: {}, featureProfiles: {}, queueLegacyInteractive: false },
    foregroundFeatures: FOREGROUND_FEATURE_IDS,
  },
  vectorService: {
    url: process.env.VECTOR_SERVICE_URL || 'http://localhost:8765',
    // 默认宽松超时：主聊天流 RAG 的 2.5s 限时在 chatMemoryRecall 层单独处理，
    // 后台记忆索引（upsert/delete）、画像提取等不受此限制。
defaultTimeoutMs: parseInt(process.env.VECTOR_DEFAULT_TIMEOUT_MS, 10) || 120000,
  },
  comfyui: {
    imageProvider: 'comfyui',
    url: (process.env.COMFYUI_URL || 'http://localhost:8188').replace(/\/+$/, ''),
    novelaiApiFormat: normalizeNovelaiFormat(process.env.NOVELAI_API_FORMAT),
    novelaiUrl: (process.env.NOVELAI_URL || '').replace(/\/+$/, ''),
    novelaiProxyUrl: process.env.NOVELAI_PROXY_URL || '',
    novelaiModel: process.env.NOVELAI_MODEL || 'nai-diffusion-4-5-full',
    novelaiArtist: process.env.NOVELAI_ARTIST || '@ebora',
    novelaiWidth: parseInt(process.env.NOVELAI_WIDTH, 10) || 1216,
    novelaiHeight: parseInt(process.env.NOVELAI_HEIGHT, 10) || 832,
    novelaiSteps: Math.min(50, Math.max(1, parseInt(process.env.NOVELAI_STEPS, 10) || 28)),
    novelaiSampler: process.env.NOVELAI_SAMPLER || 'k_euler_ancestral',
    novelaiNoiseSchedule: process.env.NOVELAI_NOISE_SCHEDULE || 'karras',
    novelaiGuidance: Number.isFinite(Number.parseFloat(process.env.NOVELAI_GUIDANCE)) ? Number.parseFloat(process.env.NOVELAI_GUIDANCE) : 5,
    novelaiQualityPrompt: process.env.NOVELAI_QUALITY_PROMPT || 'masterpiece, best quality, score_9, score_8, highres, absurdres, year 2025',
    novelaiNegativePrompt: process.env.NOVELAI_NEGATIVE_PROMPT || 'lowres, bad_anatomy, bad_hands, text, error, missing_fingers, extra_digit, fewer_digits, cropped, worst_quality, low_quality, normal_quality, jpeg_artifacts, signature, watermark, username, blurry, bad_feet, fused_fingers, too_many_fingers, long_neck, cross-eyed, mutated_hands, polar_lowres, bad_body, bad_proportions, gross_proportions, text, error, missing_fingers, missing_arms, missing_legs, extra_digit, extra_arms, extra_leg, extra_foot',
    outputDir: process.env.COMFYUI_OUTPUT_DIR || './output',
    artist: process.env.COMFYUI_ARTIST || '@ebora',
    width: parseInt(process.env.COMFYUI_WIDTH, 10) || 768,
    height: parseInt(process.env.COMFYUI_HEIGHT, 10) || 512,
    momentsArtist: process.env.COMFYUI_MOMENTS_ARTIST || process.env.COMFYUI_ARTIST || '@ebora',
    momentsWidth: parseInt(process.env.COMFYUI_MOMENTS_WIDTH, 10) || 1600,
    momentsHeight: parseInt(process.env.COMFYUI_MOMENTS_HEIGHT, 10) || 1200,
    eventArtist: process.env.COMFYUI_EVENT_ARTIST || process.env.COMFYUI_MOMENTS_ARTIST || process.env.COMFYUI_ARTIST || '@ebora',
    eventWidth: parseInt(process.env.COMFYUI_EVENT_WIDTH, 10) || 1600,
    eventHeight: parseInt(process.env.COMFYUI_EVENT_HEIGHT, 10) || 1200,
    qualityPrompt: process.env.COMFYUI_QUALITY_PROMPT || '',  // 质量提示词覆盖（留空=沿用工作流默认）
    negativePrompt: process.env.COMFYUI_NEGATIVE_PROMPT || '',  // 负面提示词覆盖（留空=沿用工作流默认）
    tlsVerify: process.env.COMFYUI_TLS_VERIFY !== 'false',
    globalLora: [],
    hiresLora: [],   // HiresFix 放大细化专用 LoRA（仅注入细化工作流，追加在 LoRA 链末尾）
    hiresWorkflowMode: 'basic', // basic 官方节点原版；advanced 超分 + 分块细化
    hiresUpscaleModel: 'RealESRGAN_x4plus_anime_6B.pth', // 留空使用 Lanczos；可换任意兼容超分模型
    hiresSamplingMode: 'source', // source 跟随源采样器；custom 使用细化设置
    hiresGlobalLoraScale: 1, // 不推测全局 LoRA 用途，默认完整保留
    hiresSourceBlend: 0, // 解码后融合原图插值的比例
    hiresSteps: 35,  // HiresFix 细化步数
    hiresCfg: 5.0,   // HiresFix 细化 CFG
    hiresDenoise: 0.2,  // HiresFix 细化重绘幅度
    hiresMaxSize: 2000,  // HiresFix 细化最长边像素
    hiresArtistMode: 'empty', // HiresFix 画师串: inherit沿用/empty留空/specified指定
    hiresArtist: '',     // HiresFix 指定模式下的画师串
  },
  features: {
    privateChatNarration: false,
    emotion: true,
    memory: process.env.FEATURE_MEMORY !== 'false',
    replyGuesses: true,
    forceImageGen: process.env.FEATURE_FORCE_IMAGE_GEN === 'true', // 默认关：灵性生图
    imageGenMode: process.env.FEATURE_FORCE_IMAGE_GEN === 'true' ? 'force' : 'smart', // 'off' | 'smart' | 'force'
    realtimeAffinityDisplay: true,
    proactiveChatFreq: DEFAULT_PROACTIVE_CHAT_FREQ, // 0 关闭主动聊天，正数启用所选模式
    proactiveChatMode: 'smart', // 未指定模式的旧配置沿用逐角色节奏
    events: process.env.FEATURE_EVENTS !== 'false', // 默认开：奇遇系统
    eventFreq: parseFloat(process.env.EVENT_FREQ) || 1, // 奇遇触发频率 0~1，0=关闭自动触发
    // 朋友圈频率 0~24：具体时间档以 2 小时 / freq 为中心浮动 ±20%，0=关闭。
    // 默认 1：沿用新增频率设置前的周期（首次 1~4 小时，之后 2~8 小时）。
    // 用 IIFE 而不是 `|| 1`：`parseFloat('0') || 1` 会把显式的 0 兜成 1，
    // env 里写 MOMENT_FREQ=0 就永远关不掉（这个坑 mediaAutoMinutes 已经踩过一次）。
    momentFreq: (() => {
      const v = parseFloat(process.env.MOMENT_FREQ);
      return Number.isFinite(v) ? Math.max(0, Math.min(24, v)) : 1;
    })(),
    momentFreqMode: '', // 未记录模式的旧设置：freq=1 为默认，其余为具体时间档
    // 传媒内容页自动抓帖间隔（分钟）。
    // **默认 0 = 关闭**：传媒属于「用户想看时才看」的内容，
    // 默认自动抓帖会在后台持续调 LLM，与"按需生成"的取向不符。
    // 想要自动补内容可在传媒页的「自动」档位里开启。
    mediaAutoMinutes: (() => {
      const v = parseInt(process.env.MEDIA_AUTO_MINUTES, 10);
      return Number.isFinite(v) ? v : 0;
    })(),
    disturbMode: process.env.FEATURE_DISTURB_MODE === 'true', // 默认关：防打扰模式
    schedule: process.env.FEATURE_SCHEDULE !== 'false', // 默认开：日程系统
    scheduleRefreshDays: Math.max(1, Math.min(3, parseInt(process.env.SCHEDULE_REFRESH_DAYS, 10) || 1)), // 日程刷新周期（天），1~3
    scheduleDisableThinking: false, // 默认跟随 LLM 设置；开启后日程编排强制关闭思考
    serializeBackgroundLLM: process.env.FEATURE_SERIALIZE_BG_LLM === 'true', // 默认关：后台LLM任务串行化
    backgroundLLMMaxConcurrency: parseInt(process.env.BG_LLM_MAX_CONCURRENCY, 10) || 3, // 后台最大并发数 (1-10)
    mergeMessages: process.env.FEATURE_MERGE_MESSAGES === 'true', // 默认关：合并连续同角色消息兼容Jinja模板
    weather: process.env.FEATURE_WEATHER !== 'false', // 默认开：实时天气
    groupChat: process.env.FEATURE_GROUP_CHAT !== 'false', // 默认开：群聊系统
    groupIdleBudget: Math.max(0, parseInt(process.env.GROUP_IDLE_BUDGET ?? '0', 10) || 0), // 默认关闭；显式设为正数后启用每群每日后台闲聊预算
    town: process.env.FEATURE_TOWN !== 'false', // 默认开：AI 小镇（世界页）
    townLLM: process.env.FEATURE_TOWN_LLM !== 'false', // 默认开：小镇 LLM 事件（相遇对话/状态气泡）；关闭则退化为纯移动模拟
    townAutoLLM: process.env.FEATURE_TOWN_AUTO_LLM !== 'false', // 默认开：小镇「自动/定时」LLM 事件（tick 驱动的相遇对话+摘要、批量状态气泡）；关闭只影响后台自动生成，玩家主动发起的 NPC/工坊对话仍走模型
    townBuildingFeatures: process.env.FEATURE_TOWN_BUILDING_FEATURES !== 'false', // 默认开：小镇特殊建筑「描述驱动的可执行玩法」（关闭后隐藏新入口、拒绝新生成/新操作）
    bgmMuted: false, // 默认关：小镇 BGM 静音（世界页顶栏音符钮切换）
    soul: true, // 默认开启：灵魂系统（不再提供设置页开关，见 services/soulEngine.js）
  },
  // 灵魂系统（角色自我认知状态层）。开关是 features.soul；此处只放可配的回归中心 mid。
  // min/max 硬编码在 soulEngine，刻意不暴露（源插件那四个属性无消费方，是死配置）。
  soul: {
    mids: {
      RecallDepth: parseFloat(process.env.SOUL_RECALL_DEPTH_MID) || 7,
      ImpressionDepth: parseFloat(process.env.SOUL_IMPRESSION_DEPTH_MID) || 3,
      ExpressionDesire: Number.isFinite(parseFloat(process.env.SOUL_EXPRESSION_DESIRE_MID)) ? parseFloat(process.env.SOUL_EXPRESSION_DESIRE_MID) : 0.5,
      Creativity: Number.isFinite(parseFloat(process.env.SOUL_CREATIVITY_MID)) ? parseFloat(process.env.SOUL_CREATIVITY_MID) : 0.7,
    },
  },
  town: {
    timeZone: process.env.TOWN_TIME_ZONE || 'Asia/Shanghai',
    tickSeconds: Math.max(20, Math.min(300, parseInt(process.env.TOWN_TICK_SECONDS, 10) || 60)), // 模拟步长（真实秒）
    npcSpeed: 0.5,        // NPC 移动速度（格/秒），服务端推进与前端插值共用
    playerSpeed: 1.1,     // 玩家 token 移动速度（格/秒）
    encounterCooldownHours: 3,   // 同一对角色相遇冷却
    encounterMinStartGapMin: 8,  // 两场相遇之间的全局最小间隔（分钟），防止人口密集时 LLM 调用风暴
    maxActiveEncounters: 2,      // 同时在场的相遇上限
    encounterRelatedProb: 0.28,  // 有关系角色同地点相遇概率（每 tick）
    encounterStrangerProb: 0.05, // 陌生人相遇概率（用于发展新关系）
    statusBubbleIntervalMin: 45, // 批量状态气泡间隔（分钟）
    // 环境奇遇：镇民相遇后有概率升级为一条可参与的镇民奇遇（进玩家奇遇列表）
    ambientStoryProb: 0.12,          // 每场 NPC×NPC 相遇的升级概率
    ambientStoryDailyCap: 2,         // 全镇每天环境奇遇上限（历史表按 event_type_key=town.ambient 计数）
    ambientStoryDurationMin: 120,    // 环境奇遇限时（分钟；比玩家发起的 60 分钟长，留出发现时间）
    // 镇民朋友圈：镇民会把今天遇到的事发进朋友圈（moment_posts，npc_id 作者）
    npcMomentsDisabled: false, // 管理面板开关：禁止镇民发朋友圈（默认允许）
    npcMoments: {
      minGapHours: 3,      // 同一镇民两次发帖的最小间隔
      maxGapHours: 10,     // 两次发帖的最大间隔
      dailyCap: 4,         // 全镇每天镇民帖子上限
    },
    // M1 需求系统：六类满足度（0-100）按逻辑时间衰减；速率/恢复量/影响项集中配置，
    // 数值是起始方案，应通过模拟观察与游玩验证调整。
    needs: {
      decayPerHour: { satiety: 2, energy: 1.5, social: 1, fun: 0.6, comfort: 0, security: 0.2 },
      maxSettleGapMs: 12 * 3600_000,  // 单次结算最大承认间隔（离线温和截断，不一次性扣完）
      personalitySocialDecay: [0.6, 1.4], // 外向 1 → 1.4×，内向 0 → 0.6×（social 衰减修正）
      recovery: {
        restEnergyPerHour: 18,          // 完成 rest 动作：每小时恢复精力
        encounterSocial: { silent_pass: 6, brief_chat: 10, chat: 14, interrupted: 4 }, // 相遇恢复社交
      },
    },
    // M3 有向关系：相遇结果 → 双向熟悉/好感增量；每日熟悉度上限防重复刷收益
    social: {
      familiarityPerOutcome: { silent_pass: 2, interrupted: 1, brief_chat: 4, chat: 6 },
      affectionPerOutcome: { chat: 2, brief_chat: 1 },
      dailyFamiliarityCap: 10,        // 每对每方向每日最多生效的熟悉度来源次数
    },
    // M2 空闲生活动作：需求紧迫度分段线性评分（阈值/权重/滞回带集中配置，
    // 起始数值，应由模拟观察与游玩验证调整）。
    life: {
      urgency: { eatBelow: 65, funBelow: 60, energyBelow: 45, comfortBelow: 50 },
      weight: {
        eatPerNeedPoint: 1.2,           // (eatBelow - satiety) × 1.2
        readPerNeedPoint: 0.8,
        sitPerEnergyPoint: 0.6, sitPerComfortPoint: 0.6,
        curiosityBonus: 10,             // 好奇心 → 阅读倾向
        interestBonus: 6,               // 兴趣标签匹配加成（料理→吃，阅读→读）
        distanceCost: 1.5,              // 每格切比雪夫距离的扣分
      },
      nearBand: 8,                      // 近分平局带（确定性随机挑选，防全体趋同）
      capacity: { eat: 4, read: 3, sit: 6 }, // 场所同时容纳的生活动作数（客满后决策改选他处）
      keepBand: { eat: 80, read: 85, sit: 70 }, // 滞回带：需求恢复出带才换计划
      durationsMin: { eat: 20, read: 30, sit: 10 },
      recovery: { eatSatiety: 40, readFun: 22, sitComfort: 12, sitEnergy: 6 },
      maxMoveFailures: 3,               // 生活计划目标连续不可达的放弃阈值
    },
    // M4 基础经营：固定价格起始方案（先验证供给/工资/消费循环，浮动价格后置）。
    economy: {
      wagePerShift: 10,                 // 每次 work_shift 出勤的工资（完成后支付，只付一次）
      mealPrice: 6,                     // 每份餐食价格（life_eat 完成时支付经营账户）
      actorSeed: 50,                    // 居民一次性启动资金（玩家另有 v2 开局补助 200）
      venueSeed: 200,                   // 场所经营账户一次性启动资金
      procureThreshold: 3,              // 餐食库存低于该值触发补货
      procureBatch: 12,                 // 每次补货量（份）
      procureCost: 12,                  // 每次补货付给外部供应商的金额
      procureIntervalMs: 3600_000,      // 补货最小间隔（小时桶，来源键按桶幂等）
      supplierDailyImport: 40,          // 外部供应商每日食材到货（来源明确的物资流入）
    },
    // M5 目标/技能/习惯：进度从已结算事实消费；技能每日收益有上限且随等级边际递减
    goals: {
      careerProgressPerShift: 5,        // 每次出勤的职业目标进度
      readProgress: 3,                  // 每次阅读的兴趣目标进度
      eatInterestProgress: 3,
      skillBase: 3,                     // 技能基础收益（每次有效行为）
      habitBase: 2,                     // 习惯基础收益
      skillDailyCap: 6,                 // 每项技能/习惯每日收益上限
      interestGoalBonus: 12,            // 兴趣目标对匹配生活动作的评分加成
      habitBonusScale: 0.15,            // 习惯等级 → 评分加成系数
    },
    // M6 事件导演：候选只能从已结算事实建立（repeat_key 幂等）；邀请复用镇民奇遇管线
    director: {
      candidateTtlMs: 24 * 3600_000,    // 候选有效期（过期自行关闭，无惩罚）
      inviteDailyCap: 3,                // 全镇每日邀请上限（节奏控制）
      inviteGapMs: 90 * 60_000,         // 候选建立后到可邀请的最小间隔（恢复期）
    },
    // M7 关键叙事：自动叙事每日预算（调参起点）；模型输出过不了契约就模板回退
    narrative: {
      dailyAutoQuota: 3,                // 每镇每日自动叙事额度（手动触发不计）
      cacheMax: 64,                     // 叙事缓存条数（重复打开不重新生成）
      maxAttempts: 2,                   // 失败有限重试，之后模板回退
      summaryMin: 20, summaryMax: 80,   // 契约：摘要字数
      lineMin: 10, lineMax: 80,         // 契约：台词字数
      linesMax: 6,                      // 契约：台词条数
      labelMin: 2, labelMax: 18,        // 契约：选项文案字数
    },
    // 布图密度：每 1000 格的目标对象数。原建筑均值约 2.8，默认提升 50% 后为 4.2；
    // 道具必须始终高于建筑，由 updateTownSettings 统一夹紧。
    buildingDensity: 4.2,
    propDensity: 8,
    mapSize: 50,
    aiLayoutOptimize: false,
    // 世界生成配置：自定义生成偏好与各步骤画师串/前置提示词/LoRA；DB system_settings 持久化
    generation: {
      styleTags: '',
      steps: {
        tiles: { prefix: 'pixel art, game sprite, white background', artist: '@ebora', loras: [] },
        buildings: { prefix: 'pixel art, game sprite, white background', artist: '@ebora', loras: [] },
        npcs: { prefix: 'pixel art, game sprite, mini human sized, full body', artist: '@ebora', loras: [], portraitLoras: false },
        player: { prefix: 'pixel art, game sprite, mini human sized, full body', artist: '@ebora', loras: [], portraitLoras: false },
      },
    },
  },
  disturb: {
    startTime: process.env.DISTURB_START_TIME || '22:00',
    endTime: process.env.DISTURB_END_TIME || '08:00',
    characterIds: [], // 内存中缓存，启动时从 DB 加载
    hideWorld: false, // 隐藏世界观（DB 加载覆盖）
    skipWeekends: false, // 跳过周末（DB 加载覆盖）
  },
  compression: {
    enabled: false,
    type: 'oxipng',   // 'oxipng' | 'avif'
  },
  workflow: {
    mode: 'turbo',     // 'base' | 'turbo' | 'hybrid' | 'custom'
    // mode === 'custom' 时使用的工作流文件名（位于 workflow/ 目录，如 制图工作流-pro-yinyue.json）
    // 文件缺失时自动回退 turbo，不会导致生图失败
    customTemplate: '',
    scene: {           // hybrid 模式下的场景→工作流映射
      chat: 'turbo',
      group: 'base',
      moments: 'base',
      events: 'base',
      schedule: 'base',
      mailbox: 'base',
      town: 'turbo',   // AI 小镇像素素材
    },
  },
  user: {
    nickname: process.env.USER_NICKNAME || '用户',
    gender: process.env.USER_GENDER || '',
    appearance: process.env.USER_APPEARANCE || '',
    persona: process.env.USER_PERSONA || '',
  },
  groupChat: {
    activity: 2, // 1~5：仅控制冷场等待时长和自动闲聊轮数
    // 群聊 LLM 温度（0.5~1.2），所有群共享；DB system_settings 持久化，启动时覆盖默认值
    temperature: parseFloat(process.env.GROUP_CHAT_TEMPERATURE) >= 0.5 && parseFloat(process.env.GROUP_CHAT_TEMPERATURE) <= 1.2
      ? parseFloat(process.env.GROUP_CHAT_TEMPERATURE)
      : 0.7,
    // 群聊记忆总结/滑动窗口推进轮次，所有群共享；DB system_settings 持久化，启动时覆盖默认值
    summaryInterval: (() => {
      const n = parseInt(process.env.GROUP_CHAT_SUMMARY_INTERVAL, 10);
      return Number.isInteger(n) ? Math.max(2, Math.min(GROUP_SUMMARY_MAX_ROUNDS, n)) : 4;
    })(),
  },
  weather: {
    city: process.env.WEATHER_CITY || '',
  },
};

// 启动时如果 tlsVerify=false，设置进程级环境变量让 fetch/ws 信任自签名证书
if (config.comfyui.tlsVerify === false) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

const EMPTY_ENV = '# 此文件由系统自动管理，通过 Settings 页面修改配置即可\n';

function setEnvLine(envContent, key, value) {
  const line = `${key}=${String(value)}`;
  const pattern = new RegExp(`^${key}=.*$`, 'm');
  return pattern.test(envContent) ? envContent.replace(pattern, () => line) : `${envContent}\n${line}`;
}

function persistEnv(key, value) {
  const contents = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : EMPTY_ENV;
  fs.writeFileSync(envPath, setEnvLine(contents, key, value), 'utf8');
}

// 同步写入 DB（内存已更新，DB 写入由 setSetting 同步完成）
function persistSettingSync(key, value) {
  try {
    setSetting(key, value);
  } catch (err) {
    console.error(`[config] persistSetting failed for ${key}:`, err.message);
  }
}

export function getNovelaiApiKey() {
  try { return getSetting('novelai_api_key') ?? process.env.NOVELAI_API_KEY ?? ''; }
  catch { return process.env.NOVELAI_API_KEY || ''; }
}

export function updateComfyConfig({ artist, width, height, url, momentsArtist, momentsWidth, momentsHeight, eventArtist, eventWidth, eventHeight, tlsVerify, qualityPrompt, negativePrompt, imageProvider, novelaiApiFormat, novelaiUrl, novelaiProxyUrl, novelaiModel, novelaiArtist, novelaiWidth, novelaiHeight, novelaiSteps, novelaiSampler, novelaiNoiseSchedule, novelaiGuidance, novelaiQualityPrompt, novelaiNegativePrompt, novelaiApiKey, clearNovelaiApiKey }) {
  if (imageProvider !== undefined) {
    const provider = imageProvider === 'novelai' ? 'novelai' : 'comfyui';
    config.comfyui.imageProvider = provider;
    persistSettingSync('image_provider', provider);
  }
  if (novelaiApiFormat !== undefined) {
    const value = normalizeNovelaiFormat(novelaiApiFormat);
    config.comfyui.novelaiApiFormat = value;
    persistSettingSync('novelai_api_format', value);
  }
  if (novelaiProxyUrl !== undefined) {
    config.comfyui.novelaiProxyUrl = String(novelaiProxyUrl).trim();
    persistSettingSync('novelai_proxy_url', config.comfyui.novelaiProxyUrl);
  }
  if (novelaiUrl !== undefined) {
    const value = String(novelaiUrl).trim().replace(/\/+$/, '');
    config.comfyui.novelaiUrl = value;
    persistSettingSync('novelai_url', value);
  }
  if (novelaiModel !== undefined) {
    const value = String(novelaiModel).trim() || 'nai-diffusion-4-5-full';
    config.comfyui.novelaiModel = value;
    persistSettingSync('novelai_model', value);
  }
  if (novelaiArtist !== undefined) {
    const value = String(novelaiArtist).trim();
    config.comfyui.novelaiArtist = value;
    persistSettingSync('novelai_artist', value);
  }
  if (novelaiWidth !== undefined && novelaiHeight !== undefined) {
    const parsedWidth = parseInt(novelaiWidth, 10);
    const parsedHeight = parseInt(novelaiHeight, 10);
    if (Number.isInteger(parsedWidth) && Number.isInteger(parsedHeight)
      && parsedWidth >= 64 && parsedHeight >= 64 && parsedWidth <= 4096 && parsedHeight <= 4096) {
      config.comfyui.novelaiWidth = parsedWidth;
      config.comfyui.novelaiHeight = parsedHeight;
      persistSettingSync('novelai_width', config.comfyui.novelaiWidth);
      persistSettingSync('novelai_height', config.comfyui.novelaiHeight);
    }
  }
  if (novelaiSteps !== undefined) {
    const value = Math.min(50, Math.max(1, parseInt(novelaiSteps, 10) || 28));
    config.comfyui.novelaiSteps = value;
    persistSettingSync('novelai_steps', value);
  }
  if (novelaiSampler !== undefined) {
    const allowed = new Set(['k_euler', 'k_euler_ancestral', 'k_dpm_2', 'k_dpm_2_ancestral', 'k_dpmpp_2m', 'k_dpmpp_2m_sde', 'k_dpmpp_2s_ancestral', 'k_dpmpp_sde', 'ddim', 'ddim_v3']);
    if (allowed.has(novelaiSampler)) {
      config.comfyui.novelaiSampler = novelaiSampler;
      persistSettingSync('novelai_sampler', novelaiSampler);
    }
  }
  if (novelaiNoiseSchedule !== undefined) {
    const allowed = new Set(['native', 'karras', 'exponential', 'polyexponential']);
    if (allowed.has(novelaiNoiseSchedule)) {
      config.comfyui.novelaiNoiseSchedule = novelaiNoiseSchedule;
      persistSettingSync('novelai_noise_schedule', novelaiNoiseSchedule);
    }
  }
  if (novelaiGuidance !== undefined) {
    const value = Number(novelaiGuidance);
    if (Number.isFinite(value)) {
      config.comfyui.novelaiGuidance = Math.round(Math.min(10, Math.max(0, value)) * 10) / 10;
      persistSettingSync('novelai_guidance', config.comfyui.novelaiGuidance);
    }
  }
  if (novelaiQualityPrompt !== undefined) {
    const value = typeof novelaiQualityPrompt === 'string' ? novelaiQualityPrompt.trim() : '';
    config.comfyui.novelaiQualityPrompt = value;
    persistSettingSync('novelai_quality_prompt', value);
  }
  if (novelaiNegativePrompt !== undefined) {
    const value = typeof novelaiNegativePrompt === 'string' ? novelaiNegativePrompt.trim() : '';
    config.comfyui.novelaiNegativePrompt = value;
    persistSettingSync('novelai_negative_prompt', value);
  }
  if (novelaiApiKey !== undefined) {
    persistSettingSync('novelai_api_key', normalizeNovelaiKey(novelaiApiKey));
  } else if (clearNovelaiApiKey === true) {
    persistSettingSync('novelai_api_key', '');
  }
  if (artist !== undefined) { config.comfyui.artist = artist; persistSettingSync('comfy_artist', artist); }
  if (qualityPrompt !== undefined) {
    config.comfyui.qualityPrompt = typeof qualityPrompt === 'string' ? qualityPrompt.trim() : '';
    persistSettingSync('comfy_quality_prompt', config.comfyui.qualityPrompt);
  }
  if (negativePrompt !== undefined) {
    config.comfyui.negativePrompt = typeof negativePrompt === 'string' ? negativePrompt.trim() : '';
    persistSettingSync('comfy_negative_prompt', config.comfyui.negativePrompt);
  }
  if (width !== undefined) { config.comfyui.width = parseInt(width, 10) || config.comfyui.width; persistSettingSync('comfy_width', config.comfyui.width); }
  if (height !== undefined) { config.comfyui.height = parseInt(height, 10) || config.comfyui.height; persistSettingSync('comfy_height', config.comfyui.height); }
  if (url !== undefined) { const n = String(url).replace(/\/+$/, ''); config.comfyui.url = n; persistEnv('COMFYUI_URL', n); }
  if (momentsArtist !== undefined) { config.comfyui.momentsArtist = momentsArtist; persistSettingSync('comfy_moments_artist', momentsArtist); }
  if (momentsWidth !== undefined) { config.comfyui.momentsWidth = parseInt(momentsWidth, 10) || config.comfyui.momentsWidth; persistSettingSync('comfy_moments_width', config.comfyui.momentsWidth); }
  if (momentsHeight !== undefined) { config.comfyui.momentsHeight = parseInt(momentsHeight, 10) || config.comfyui.momentsHeight; persistSettingSync('comfy_moments_height', config.comfyui.momentsHeight); }
  if (eventArtist !== undefined) { config.comfyui.eventArtist = eventArtist; persistSettingSync('comfy_event_artist', eventArtist); }
  if (eventWidth !== undefined) { config.comfyui.eventWidth = parseInt(eventWidth, 10) || config.comfyui.eventWidth; persistSettingSync('comfy_event_width', config.comfyui.eventWidth); }
  if (eventHeight !== undefined) { config.comfyui.eventHeight = parseInt(eventHeight, 10) || config.comfyui.eventHeight; persistSettingSync('comfy_event_height', config.comfyui.eventHeight); }
  if (tlsVerify !== undefined) {
    config.comfyui.tlsVerify = tlsVerify === true || tlsVerify === 'true';
    persistEnv('COMFYUI_TLS_VERIFY', String(config.comfyui.tlsVerify));
    if (!config.comfyui.tlsVerify) {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    } else {
      delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
    }
  }
  // 有 NovelAI 字段被改动时，把当前值回写进激活中的 NovelAI 配置快照，
  // 这样在配置面板里改完参数后切换走再切换回来不会丢改动。
  const touchedNovelai = [novelaiApiFormat, novelaiUrl, novelaiProxyUrl, novelaiModel, novelaiArtist,
    novelaiWidth, novelaiHeight, novelaiSteps, novelaiSampler, novelaiNoiseSchedule, novelaiGuidance,
    novelaiQualityPrompt, novelaiNegativePrompt, novelaiApiKey, clearNovelaiApiKey]
    .some(value => value !== undefined);
  if (touchedNovelai) syncActiveNovelaiProfile();
  console.log('[config] Image generation settings saved');
}

function normalizeGlobalLoras(loras) {
  return enabledGlobalLoras(loras).map(item => ({
    ...loraModelFields(item),
    enabled: true,
    scenes: Array.isArray(item.scenes) ? [...item.scenes] : null,
  }));
}

function readGlobalLoraPresets() {
  const raw = getSetting(GLOBAL_LORA_PRESETS_KEY);
  return raw ? JSON.parse(raw) : { activePresetId: null, presets: [] };
}

export function getGlobalLoraSettings() {
  const { activePresetId, presets } = readGlobalLoraPresets();
  return {
    globalLora: config.comfyui.globalLora,
    activePresetId,
    presets: presets.map(({ id, name }) => ({ id, name })),
    library: getGlobalLoraLibrary(),
  };
}

function getGlobalLoraLibrary() {
  const raw = getSetting(GLOBAL_LORA_LIBRARY_KEY);
  return raw ? JSON.parse(raw) : { loras: [], revision: 0 };
}

export function updateGlobalLoraLibrary(loras, revision) {
  const current = getGlobalLoraLibrary();
  if (revision !== current.revision) return { status: 409, error: 'LoRA 库已有更新，请重新打开全局 LoRA 设置后再编辑' };
  const entries = loras.map(loraLibraryFields);
  if (entries.some(item => !item.path)) return { status: 400, error: '请填写每项 LoRA 的文件路径' };
  if (new Set(entries.map(item => loraPathKey(item.path))).size !== entries.length) {
    return { status: 400, error: 'LoRA 库里有重复的文件路径' };
  }
  const library = { loras: entries, revision: current.revision + 1 };
  setSetting(GLOBAL_LORA_LIBRARY_KEY, JSON.stringify(library));
  return { library };
}

function applyGlobalLora(loras, settings) {
  setSettings({
    comfy_global_lora: JSON.stringify(loras),
    [GLOBAL_LORA_PRESETS_KEY]: JSON.stringify(settings),
  });
  config.comfyui.globalLora = loras;
}

export function updateGlobalLora(loras, expectedPresetId) {
  const settings = readGlobalLoraPresets();
  const preset = settings.presets.find(item => item.id === settings.activePresetId);
  const activePresetId = preset?.id ?? null;
  if (expectedPresetId !== undefined && activePresetId !== expectedPresetId) return false;
  const cleaned = normalizeGlobalLoras(loras);
  if (preset) preset.loras = cleaned;
  settings.activePresetId = activePresetId;
  applyGlobalLora(cleaned, settings);
  return true;
}

export function addGlobalLoraPreset(name, loras) {
  const settings = readGlobalLoraPresets();
  if (settings.presets.some(preset => preset.name === name)) return false;
  settings.presets.push({ id: randomUUID(), name, loras: normalizeGlobalLoras(loras) });
  setSetting(GLOBAL_LORA_PRESETS_KEY, JSON.stringify(settings));
  return true;
}

export function activateGlobalLoraPreset(id) {
  const settings = readGlobalLoraPresets();
  const preset = settings.presets.find(item => item.id === id);
  if (!preset) return false;
  settings.activePresetId = id;
  preset.loras = enabledGlobalLoras(preset.loras);
  applyGlobalLora(preset.loras, settings);
  return true;
}

export function deleteGlobalLoraPreset(id) {
  const settings = readGlobalLoraPresets();
  const index = settings.presets.findIndex(item => item.id === id);
  if (index < 0) return false;
  settings.presets.splice(index, 1);
  if (settings.activePresetId === id) settings.activePresetId = null;
  setSetting(GLOBAL_LORA_PRESETS_KEY, JSON.stringify(settings));
  return true;
}

/**
 * 更新 HiresFix 细化专用 LoRA（仅作用于放大细化工作流，追加在 LoRA 链末尾；
 * 与全局/角色 LoRA 同 path 时以细化配置的权重为准）
 */
/**
 * 更新 HiresFix 细化设置（专用 LoRA + 步数/重绘幅度/CFG/最长边/画师串模式），
 * 细化 LoRA 仅作用于放大细化工作流，追加在 LoRA 链末尾；
 * 与全局/角色 LoRA 同 path 时以细化配置的权重为准
 */
export function updateHiresSettings({ loras, steps, cfg, denoise, maxSize, artistMode, artist, samplingMode, globalLoraScale, sourceBlend, upscaleModel, workflowMode } = {}) {
  if (['basic', 'advanced'].includes(workflowMode)) {
    config.comfyui.hiresWorkflowMode = workflowMode;
    persistSettingSync('comfy_hires_workflow_mode', workflowMode);
  }
  if (typeof upscaleModel === 'string') {
    config.comfyui.hiresUpscaleModel = upscaleModel.trim();
    persistSettingSync('comfy_hires_upscale_model', config.comfyui.hiresUpscaleModel);
  }
  if (['source', 'custom'].includes(samplingMode)) {
    config.comfyui.hiresSamplingMode = samplingMode;
    persistSettingSync('comfy_hires_sampling_mode', samplingMode);
  }
  for (const [value, key, storageKey, max] of [
    [globalLoraScale, 'hiresGlobalLoraScale', 'comfy_hires_global_lora_scale', 2],
    [sourceBlend, 'hiresSourceBlend', 'comfy_hires_source_blend', 1],
  ]) {
    if (typeof value !== 'number' || !Number.isFinite(value)) continue;
    config.comfyui[key] = Math.max(0, Math.min(max, value));
    persistSettingSync(storageKey, String(config.comfyui[key]));
  }
  if (loras !== undefined) {
    if (!Array.isArray(loras)) loras = [];
    const cleaned = loras.filter(l => l.path && typeof l.path === 'string').map(l => ({
      path: l.path,
      weight: typeof l.weight === 'number' ? l.weight : 0.6,
      triggerWord: l.triggerWord || '',
      enabled: l.enabled !== false,
    }));
    config.comfyui.hiresLora = cleaned;
    persistSettingSync('comfy_hires_lora', JSON.stringify(cleaned));
  }
  if (steps !== undefined) {
    const n = parseInt(steps, 10);
    if (Number.isInteger(n)) {
      config.comfyui.hiresSteps = Math.max(1, Math.min(100, n));
      persistSettingSync('comfy_hires_steps', String(config.comfyui.hiresSteps));
    }
  }
  if (cfg !== undefined) {
    const f = parseFloat(cfg);
    if (!Number.isNaN(f)) {
      config.comfyui.hiresCfg = Math.max(0, Math.min(20, f));
      persistSettingSync('comfy_hires_cfg', String(config.comfyui.hiresCfg));
    }
  }
  if (denoise !== undefined) {
    const f = parseFloat(denoise);
    if (!Number.isNaN(f)) {
      config.comfyui.hiresDenoise = Math.max(0, Math.min(1, f));
      persistSettingSync('comfy_hires_denoise', String(config.comfyui.hiresDenoise));
    }
  }
  if (maxSize !== undefined) {
    const n = parseInt(maxSize, 10);
    if (Number.isInteger(n)) {
      config.comfyui.hiresMaxSize = Math.max(256, Math.min(8192, n));
      persistSettingSync('comfy_hires_max_size', String(config.comfyui.hiresMaxSize));
    }
  }
  if (artistMode !== undefined) {
    if (['inherit', 'empty', 'specified'].includes(artistMode)) {
      config.comfyui.hiresArtistMode = artistMode;
      persistSettingSync('comfy_hires_artist_mode', artistMode);
    }
  }
  if (artist !== undefined) {
    config.comfyui.hiresArtist = typeof artist === 'string' ? artist : '';
    persistSettingSync('comfy_hires_artist', config.comfyui.hiresArtist);
  }
  console.log(`[config] HiresFix settings updated: lora=${config.comfyui.hiresLora.length}, steps=${config.comfyui.hiresSteps}, cfg=${config.comfyui.hiresCfg}, denoise=${config.comfyui.hiresDenoise}, maxSize=${config.comfyui.hiresMaxSize}, artistMode=${config.comfyui.hiresArtistMode}`);
}

/** 兼容旧接口：仅更新 HiresFix 细化专用 LoRA */
export function updateHiresLora(loras) {
  updateHiresSettings({ loras });
}

export function updateFeatureFlag(key, value) {
  if (!Object.hasOwn(config.features, key) || ['proactiveChatFreq', 'proactiveChatMode'].includes(key)) return false;
  // 兼容旧客户端：三个常开功能忽略旧开关写入。
  if (['emotion', 'replyGuesses', 'realtimeAffinityDisplay'].includes(key)) return true;
  // 三态字符串开关：'off' | 'smart' | 'force'，不走布尔强转
  if (key === 'imageGenMode') {
    const mode = ['off', 'smart', 'force'].includes(value) ? value : 'smart';
    config.features.imageGenMode = mode;
    persistSettingSync('feature_imageGenMode', mode);
    console.log(`[config] imageGenMode = ${mode}`);
    return true;
  }
  const boolVal = value === true || value === 'true';
  config.features[key] = boolVal;
  persistSettingSync(`feature_${key}`, String(boolVal));
  console.log(`[config] 功能契印 ${key} · ${boolVal ? '已启用' : '已关闭'}`);
  return true;
}

/** 0 关闭；旧客户端只提交数值时视为设置固定间隔。 */
export function updateProactiveFreq(value, mode = 'interval') {
  const frequency = Math.max(0, Math.min(8, Number(value) || 0));
  const timingMode = mode === 'smart' ? 'smart' : 'interval';
  setSettings({
    feature_proactiveChatFreq: frequency,
    feature_proactiveChatMode: timingMode,
  });
  config.features.proactiveChatFreq = frequency;
  config.features.proactiveChatMode = timingMode;
}

/**
 * 更新奇遇触发频率 0~1
 * freq=0 → 关闭自动触发；freq>0 → 以频率为基准的定时触发
 */
export function updateEventFreq(value) {
  const f = Math.max(0, Math.min(1, parseFloat(value) || 0));
  config.features.eventFreq = f;
  persistSettingSync('feature_eventFreq', String(f));
  console.log(`[config] eventFreq = ${f}`);
}

/**
 * 更新朋友圈发帖频率（0~24）
 * 默认保持角色各自 2~8 小时；interval 模式角色统一每 2 小时 / freq 生成一条。
 * 模式用于区分同为 freq=1 的「默认」与「2 小时」；0 = 同时关闭角色和镇民自动发帖。
 */
export function updateMomentFreq(value, mode) {
  const f = Math.max(0, Math.min(24, parseFloat(value) || 0));
  config.features.momentFreq = f;
  config.features.momentFreqMode = f === 1 && mode !== 'interval' ? 'default' : 'interval';
  persistSettingSync('feature_momentFreq', String(f));
  persistSettingSync('feature_momentFreqMode', config.features.momentFreqMode);
  console.log(`[config] momentFreq = ${f}`);
}

/**
 * 更新传媒内容页的自动抓帖间隔（分钟）。
 * 0 = 关闭自动（只手动刷新）；非 0 时夹在 5 分钟 ~ 12 小时之间
 * —— 比 5 分钟更快没有意义（一次生成要调 LLM，实际也跑不过来），
 * 超过 12 小时则近乎等于关闭。
 * @param {number|string} value
 * @returns {number} 实际生效的分钟数
 */
export function updateMediaAutoMinutes(value) {
  const raw = parseInt(value, 10);
  let n = Number.isFinite(raw) ? raw : 20;
  if (n !== 0) n = Math.max(5, Math.min(720, n));
  config.features.mediaAutoMinutes = n;
  persistSettingSync('feature_mediaAutoMinutes', String(n));
  console.log(`[config] mediaAutoMinutes = ${n}${n === 0 ? '（已关闭自动）' : ''}`);
  return n;
}

/**
 * 更新日程刷新周期（天，1~3），影响下次排期的 next_schedule_refresh_at
 */
export function updateScheduleRefreshDays(value) {
  const n = Math.max(1, Math.min(3, parseInt(value, 10) || 1));
  config.features.scheduleRefreshDays = n;
  persistSettingSync('feature_scheduleRefreshDays', String(n));
  console.log(`[config] scheduleRefreshDays = ${n}`);
  return n;
}

/**
 * 更新后台 LLM 任务最大并发数 1~10
 * 仅在 serializeBackgroundLLM 为 true 时生效
 */
export function updateBackgroundConcurrency(value) {
  const n = Math.max(1, Math.min(10, parseInt(value, 10) || 3));
  config.features.backgroundLLMMaxConcurrency = n;
  persistSettingSync('feature_backgroundLLMMaxConcurrency', String(n));
  console.log(`[config] 后台 LLM 并发上限配置为 ${n}（backgroundLLMMaxConcurrency）`);
}

/**
 * 更新群聊 LLM 温度（0.5~1.2，所有群共享）
 */
export function updateGroupTemperature(value) {
  const t = Math.max(0.5, Math.min(1.2, parseFloat(value) || 0.7));
  config.groupChat.temperature = t;
  persistSettingSync('group_temperature', String(t));
  console.log(`[config] groupChat temperature = ${t}`);
  return t;
}

/**
 * 更新群聊记忆总结/滑动窗口推进轮次（所有群共享）
 */
export function updateGroupSummaryInterval(value) {
  const n = Math.max(2, Math.min(GROUP_SUMMARY_MAX_ROUNDS, parseInt(value, 10) || 4));
  config.groupChat.summaryInterval = n;
  persistSettingSync('group_summary_interval', String(n));
  console.log(`[config] groupChat summaryInterval = ${n}`);
  return n;
}

export function updateGroupActivity(value) {
  persistSettingSync('group_activity', String(value));
  config.groupChat.activity = value;
  return value;
}

function resolveLlmApiKey() {
  // A saved profile may intentionally have no key. Pair only its own credentials with its endpoint.
  if (config.llmRouting.activeProfileId) return config.llm.apiKey || '';
  // 实时读取 .env 中的 API Key（兼容用户手动编辑 .env 不重启的场景）
  let envKey = '';
  try {
    if (fs.existsSync(envPath)) {
      const raw = fs.readFileSync(envPath, 'utf8');
      const m = raw.match(/^LLM_API_KEY=(.+)$/m);
      if (m) envKey = m[1].trim();
    }
  } catch {}
  // 优先用内存值（可能通过 UI 刚保存但还没写盘），回退到 .env 文件值
  return config.llm.apiKey || envKey || '';
}

export function getLlmApiKey(llm = config.llm) {
  return llm === config.llm ? resolveLlmApiKey() : llm.apiKey;
}

export function getDraftLlmApiKey(baseURL, llm = config.llm) {
  if (llm.connectionType !== 'magpie') return llm.apiKey;
  const normalize = url => String(url || '').trim().replace(/\/+$/, '');
  return normalize(baseURL) === normalize(llm._baseURL) ? llm._apiKey || '' : '';
}

export function getLlmConfig(llm = config.llm) {
  const freeEgg = llm.freeEgg === true;
  const key = getLlmApiKey(llm);
  const preview = !key ? '' : (key.length <= 12 ? '***' : `${key.slice(0, 5)}...${key.slice(-4)}`);
  return {
    provider: llm.provider,
    mergeMessages: llm.mergeMessages ?? config.features.mergeMessages,
    serializeBackgroundLLM: llm.serializeBackgroundLLM ?? config.features.serializeBackgroundLLM,
    backgroundConcurrency: llm.backgroundConcurrency ?? config.features.backgroundLLMMaxConcurrency,
    connectionType: llm.connectionType,
    vertexRegion: llm.vertexRegion,
    hasVertexServiceAccount: Boolean(llm.vertexServiceAccount),
    freeEgg,
    // 免费鸡蛋模式下无需 Key 即可用，视为已配置，避免前端"未设置 Key"横幅误报
    hasApiKey: freeEgg ? true : llm.connectionType === 'vertexai' ? Boolean(llm.vertexServiceAccount) : !!key,
    preview,
    baseURL: llm.baseURL,
    model: llm.model,
    thinkingMode: llm.thinkingMode || 'disabled',
    maxTokens: llm.maxTokens,
    headers: llm.headers || {},
    extraBody: llm.extraBody || {},
  };
}

/**
 * 每日免费鸡蛋开关：开启后 LLM 请求走 opencode zen 免费端点（免 Key、强制关闭思考），
 * 用户自有的 Key/地址/模型配置保持原样，关闭后立即恢复。
 * 仅内存状态，不写 DB/.env：重启后回到关闭状态。
 */
export function updateFreeEggEnabled(enabled) {
  const boolVal = enabled === true || enabled === 'true';
  config.llm.freeEgg = boolVal;
  console.log(`[config] freeEgg = ${boolVal}`);
  return { ok: true };
}

export function updateLlmConfig({ apiKey, baseURL, model, thinkingMode, maxTokens, headers, extraBody, connectionType, vertexRegion, vertexServiceAccount, mergeMessages, serializeBackgroundLLM, backgroundConcurrency }, profileId) {
  const llm = getProfileConnection(profileId);
  if (!llm) return { ok: false, error: '配置不存在' };
  // Magpie overlays the saved connection so its fixed key never replaces a provider's key.
  if ((connectionType ?? llm._connectionType) === 'magpie') {
    apiKey = baseURL = model = maxTokens = headers = extraBody = vertexRegion = vertexServiceAccount = undefined;
  }
  // Validate all new fields before persisting anything; blank JSON means retain the saved secret.
  try {
    if (connectionType !== undefined && !LLM_CONNECTION_TYPES.includes(connectionType)) throw new Error('不支持的 LLM 接入方式');
    if (vertexRegion !== undefined) vertexRegion = normalizeVertexRegion(vertexRegion);
    if (vertexServiceAccount !== undefined && vertexServiceAccount !== '') vertexServiceAccount = JSON.stringify(parseServiceAccount(vertexServiceAccount));
    for (const [name, raw] of [['headers', headers], ['extraBody', extraBody]]) {
      if (raw === undefined) continue;
      const value = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${name} 必须是 JSON 对象`);
      if (name === 'headers') headers = value;
      else extraBody = value;
    }
  } catch (error) { return { ok: false, error: error.message }; }
  if (maxTokens !== undefined && !isValidMaxTokens(maxTokens)) {
    return { ok: false, error: 'MAX_tokens 必须为正整数' };
  }
  if (thinkingMode !== undefined && !['enabled', 'disabled', 'omit'].includes(thinkingMode)) return { ok: false, error: 'thinkingMode must be enabled, disabled, or omit' };
  if (apiKey !== undefined && (typeof apiKey !== 'string' || !apiKey.trim())) return { ok: false, error: 'API Key cannot be empty' };
  if (llm.connectionType === 'magpie' && connectionType === 'openai' && apiKey === undefined
    && llm._apiKey && !getDraftLlmApiKey(baseURL ?? llm._baseURL, llm)) {
    return { ok: false, error: '切换到新的 API 地址时，请填写对应的 API Key' };
  }
  if (backgroundConcurrency !== undefined && (!Number.isInteger(backgroundConcurrency) || backgroundConcurrency < 1 || backgroundConcurrency > 10)) {
    return { ok: false, error: '后台并发数须为 1–10 的整数' };
  }
  if ([mergeMessages, serializeBackgroundLLM].some(value => value !== undefined && typeof value !== 'boolean')) {
    return { ok: false, error: '开关值必须为布尔值' };
  }
  if (llm !== config.llm) {
    const profiles = readProfilesFromDb();
    const profile = profiles.find(item => item.id === profileId);
    const fields = { connectionType, vertexRegion, vertexServiceAccount: vertexServiceAccount || undefined,
      apiKey: apiKey?.trim(), baseURL, model, maxTokens, headers, extraBody, thinkingMode,
      mergeMessages, serializeBackgroundLLM, backgroundConcurrency };
    if (maxTokens === undefined && (baseURL !== undefined || model !== undefined)) {
      fields.maxTokens = defaultMaxTokens(baseURL ?? llm.baseURL, model ?? llm.model);
    }
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) profile[key] = value;
    }
    writeProfilesToDb(profiles);
    return { ok: true };
  }
  if (connectionType !== undefined) { config.llm.connectionType = connectionType; setSetting('llm_connection_type', connectionType); }
  if (vertexRegion !== undefined) { config.llm.vertexRegion = vertexRegion; setSetting('llm_vertex_region', vertexRegion); }
  if (vertexServiceAccount) { config.llm.vertexServiceAccount = vertexServiceAccount; setSetting('llm_vertex_service_account', vertexServiceAccount); }
  if (apiKey !== undefined) {
    config.llm.apiKey = apiKey.trim();
    persistEnv('LLM_API_KEY', config.llm.apiKey);
  }
  if (baseURL !== undefined) {
    config.llm.baseURL = baseURL;
    persistEnv('LLM_BASE_URL', baseURL);
  }
  if (model !== undefined) {
    config.llm.model = model;
    persistEnv('LLM_MODEL', model);
  }
  if (thinkingMode !== undefined) {
    config.llm.thinkingMode = thinkingMode;
    persistEnv('LLM_THINKING_MODE', thinkingMode);
  }
  if (maxTokens !== undefined || baseURL !== undefined || model !== undefined) {
    config.llm.maxTokens = maxTokens ?? defaultMaxTokens(config.llm.connectionType === 'vertexai' ? '' : config.llm.baseURL, config.llm.model);
    persistEnv('LLM_MAX_TOKENS', String(config.llm.maxTokens));
  }
  if (headers !== undefined) {
    config.llm.headers = typeof headers === 'string' ? JSON.parse(headers) : headers;
    persistEnv('LLM_HEADERS', JSON.stringify(config.llm.headers));
  }
  if (extraBody !== undefined) {
    config.llm.extraBody = typeof extraBody === 'string' ? JSON.parse(extraBody) : extraBody;
    persistEnv('LLM_EXTRA_BODY', JSON.stringify(config.llm.extraBody));
  }
  if (mergeMessages !== undefined) updateFeatureFlag('mergeMessages', mergeMessages);
  if (serializeBackgroundLLM !== undefined) updateFeatureFlag('serializeBackgroundLLM', serializeBackgroundLLM);
  if (backgroundConcurrency !== undefined) updateBackgroundConcurrency(backgroundConcurrency);
  console.log('[config] LLM settings saved');
  return { ok: true };
}

export function updateUserConfig({ nickname, gender, appearance, persona }) {
  if (nickname !== undefined) {
    config.user.nickname = nickname;
    persistSettingSync('user_nickname', nickname);
  }
  if (gender !== undefined) {
    config.user.gender = gender;
    persistSettingSync('user_gender', gender);
  }
  if (appearance !== undefined) {
    config.user.appearance = appearance;
    persistSettingSync('user_appearance', appearance);
  }
  if (persona !== undefined) {
    config.user.persona = persona;
    persistSettingSync('user_persona', persona);
  }
  console.log('[config] User settings saved');
}

/**
 * 更新防打扰模式总开关
 */
export function updateDisturbMode(value) {
  const boolVal = value === true || value === 'true';
  config.features.disturbMode = boolVal;
  persistSettingSync('feature_disturbMode', String(boolVal));
  console.log(`[config] disturbMode = ${boolVal}`);
}

/**
 * 更新防打扰时间段和角色列表
 */
export function updateDisturbSettings({ startTime, endTime, characterIds, hideWorld, skipWeekends }) {
  if (startTime !== undefined) {
    config.disturb.startTime = startTime;
    persistSettingSync('disturb_start_time', startTime);
  }
  if (endTime !== undefined) {
    config.disturb.endTime = endTime;
    persistSettingSync('disturb_end_time', endTime);
  }
  if (characterIds !== undefined) {
    config.disturb.characterIds = characterIds;
    persistSettingSync('disturb_character_ids', JSON.stringify(characterIds));
  }
  if (hideWorld !== undefined) {
    config.disturb.hideWorld = hideWorld === true || hideWorld === 'true';
    persistSettingSync('disturb_hide_world', String(config.disturb.hideWorld));
  }
  if (skipWeekends !== undefined) {
    config.disturb.skipWeekends = skipWeekends === true || skipWeekends === 'true';
    persistSettingSync('disturb_skip_weekends', String(config.disturb.skipWeekends));
  }
  console.log('[config] disturb settings saved');
}

export function getUserConfig() {
  return { ...config.user };
}

export function updateCompressConfig({ enabled, type }) {
  if (enabled !== undefined) {
    config.compression.enabled = enabled === true || enabled === 'true';
    persistSettingSync('compression_enabled', String(config.compression.enabled));
  }
  if (type !== undefined) {
    config.compression.type = type;
    persistSettingSync('compression_type', type);
  }
  console.log(`[config] compression: enabled=${config.compression.enabled} type=${config.compression.type}`);
}

export function updateWorkflowMode(mode) {
  if (!['base', 'turbo', 'hybrid', 'custom'].includes(mode)) {
    return { ok: false, error: 'mode must be base, turbo, hybrid, or custom' };
  }
  config.workflow.mode = mode;
  persistSettingSync('workflow_mode', mode);
  console.log(`[config] workflowMode = ${mode}`);
  return { ok: true };
}

/**
 * 设置全局自定义工作流文件名（mode === 'custom' 时生效）
 * 仅接受 workflow/ 目录下的 .json 文件名；传空字符串表示清除。
 */
export function updateWorkflowCustomTemplate(filename) {
  if (filename !== undefined && filename !== null && typeof filename !== 'string') {
    return { ok: false, error: 'customTemplate must be a string' };
  }
  const value = typeof filename === 'string' ? filename.trim() : '';
  config.workflow.customTemplate = value;
  persistSettingSync('workflow_custom_template', value);
  console.log(`[config] workflowCustomTemplate = ${value || '(cleared)'}`);
  return { ok: true };
}

export function updateWorkflowScene(scene) {
  if (!scene || typeof scene !== 'object') {
    return { ok: false, error: 'scene must be an object' };
  }
  for (const [k, v] of Object.entries(scene)) {
    if (['chat', 'group', 'moments', 'events', 'schedule', 'mailbox', 'town'].includes(k) && ['base', 'turbo'].includes(v)) {
      config.workflow.scene[k] = v;
    }
  }
  persistSettingSync('workflow_scene', JSON.stringify(config.workflow.scene));
  console.log(`[config] workflowScene =`, config.workflow.scene);
  return { ok: true };
}

export function getWorkflowConfig() {
  return { ...config.workflow };
}

export function updateWeatherConfig(city) {
  notifyWeatherSourceChange(config.weather.city, city);
  config.weather.city = city;
  persistSettingSync('weather_city', city);
  console.log(`[config] weather city = ${city || '(auto)'}`);
}

// ── LLM 多配置 Profile 管理 ──

function readProfilesFromDb() {
  try {
    return parseStoredLlmProfiles(getSetting('llm_profiles')).profiles;
  } catch { return []; }
}

function writeProfilesToDb(profiles) {
  setSetting('llm_profiles', JSON.stringify(profiles));
}

function maskApiKey(key) {
  if (!key) return { hasApiKey: false, preview: '' };
  return {
    hasApiKey: true,
    preview: key.length <= 12 ? '***' : `${key.slice(0, 5)}...${key.slice(-4)}`,
  };
}

export function getLlmProfiles() {
  const profiles = readProfilesFromDb();
  return profiles.map(p => {
    const connection = p.connectionType === 'magpie' ? MAGPIE_PRESET : p;
    return {
      id: p.id,
      name: p.name,
      ...maskApiKey(connection.apiKey),
      connectionType: p.connectionType || 'openai',
      hasVertexServiceAccount: Boolean(p.vertexServiceAccount),
      baseURL: connection.baseURL || '',
      model: connection.model || '',
      createdAt: p.createdAt || '',
    };
  });
}

export function getActiveProfileId() {
  return getSetting('active_llm_profile_id') || null;
}

// Reuse the same provider getters (including Magpie overrides) as the active connection.
export function getProfileConnection(id) {
  if (!id || id === getActiveProfileId()) return config.llm;
  const profile = readProfilesFromDb().find(item => item.id === id);
  if (!profile) return null;
  return Object.assign(Object.create(config.llm), {
    freeEgg: false, profileName: profile.name, connectionType: profile.connectionType || 'openai',
    apiKey: profile.apiKey || '', baseURL: profile.baseURL || '', model: profile.model || '',
    maxTokens: profile.maxTokens ?? null, headers: profile.headers || {}, extraBody: profile.extraBody || {},
    thinkingMode: profile.thinkingMode || 'disabled', vertexRegion: profile.vertexRegion || 'global',
    vertexServiceAccount: profile.vertexServiceAccount || '', mergeMessages: Boolean(profile.mergeMessages),
    serializeBackgroundLLM: Boolean(profile.serializeBackgroundLLM), backgroundConcurrency: profile.backgroundConcurrency ?? 3,
  });
}

export function getLlmRouting() {
  const { revision, moduleProfiles, featureProfiles, legacyFastProfileId, legacyFastExcludedModules = [] } = config.llmRouting.bindings;
  const legacyFastModuleIds = legacyFastProfileId ? [...LEGACY_FAST_MODULE_IDS].filter(id =>
    !Object.hasOwn(moduleProfiles, id) && !legacyFastExcludedModules.includes(id)) : [];
  return { defaultProfileId: config.llmRouting.activeProfileId, revision, moduleProfiles, featureProfiles, legacyFastModuleIds, modules: LLM_MODULES };
}

// Both the settings API and the startup migration accept exactly the assignments shown in the catalog.
export const LLM_ASSIGNABLE_IDS = {
  moduleProfiles: new Set(LLM_MODULES.map(module => module.id)),
  featureProfiles: new Set(LLM_MODULES.flatMap(module => module.features.map(feature => feature.id))),
};

// Save defaults and exceptions together. A route stores only an existing profile ID.
export function updateLlmRouting(input) {
  const current = getLlmRouting();
  if (!input || typeof input !== 'object' || Array.isArray(input)
    || !['defaultProfileId', 'moduleProfiles', 'featureProfiles', 'clearLegacyFastModuleIds'].some(key => Object.hasOwn(input, key))) {
    return { ok: false, error: '缺少 LLM 功能分配' };
  }
  if (input.revision !== undefined && input.revision !== current.revision) {
    return { ok: false, status: 409, error: 'LLM 功能分配已在其他窗口更改，请刷新后重试' };
  }
  const profiles = readProfilesFromDb();
  const profileIds = new Set(profiles.map(profile => profile.id));
  const defaultId = input.defaultProfileId === undefined ? current.defaultProfileId : input.defaultProfileId;
  const defaultProfile = profiles.find(profile => profile.id === defaultId);
  if (!defaultProfile) return { ok: false, error: '默认 LLM 配置不存在' };
  const bindings = { ...config.llmRouting.bindings, revision: current.revision + 1 };
  for (const [key, known] of Object.entries(LLM_ASSIGNABLE_IDS)) {
    if (!Object.hasOwn(input, key)) continue;
    const assignments = input[key];
    if (!assignments || typeof assignments !== 'object' || Array.isArray(assignments)) {
      return { ok: false, error: 'LLM 功能分配格式无效' };
    }
    for (const [id, profileId] of Object.entries(assignments)) {
      if (!known.has(id)) return { ok: false, error: `未知模块或功能：${id}` };
      if (!profileIds.has(profileId)) return { ok: false, error: `「${id}」所选的 LLM 配置不存在` };
    }
    bindings[key] = { ...assignments };
  }
  const clearLegacy = Object.hasOwn(input, 'clearLegacyFastModuleIds') ? input.clearLegacyFastModuleIds : [];
  if (!Array.isArray(clearLegacy) || clearLegacy.some(id => !LEGACY_FAST_MODULE_IDS.has(id))) {
    return { ok: false, error: '旧版快慢分配的模块无效' };
  }
  if (bindings.legacyFastProfileId) {
    // A user-selected module model replaces the old per-function split permanently.
    const assigned = Object.keys(bindings.moduleProfiles).filter(id => LEGACY_FAST_MODULE_IDS.has(id));
    bindings.legacyFastExcludedModules = [...new Set([...(bindings.legacyFastExcludedModules ?? []), ...clearLegacy, ...assigned])];
    if (bindings.legacyFastExcludedModules.length === LEGACY_FAST_MODULE_IDS.size) {
      delete bindings.legacyFastProfileId;
      delete bindings.legacyFastExcludedModules;
    }
  }
  const changeDefault = defaultId !== current.defaultProfileId;
  const settings = { active_llm_profile_id: defaultId, llm_feature_routing_v1: JSON.stringify(bindings) };
  if (changeDefault) {
    syncActiveLlmProfile();
    applyDefaultLlmProfile(defaultProfile, settings);
  } else {
    setSettings(settings);
  }
  config.llmRouting.activeProfileId = defaultId;
  config.llmRouting.bindings = bindings;
  return { ok: true, ...getLlmRouting() };
}

export function addLlmProfile(name, overrides = {}, source = config.llm) {
  const profiles = readProfilesFromDb();
  const id = 'p_' + randomUUID();
  const now = new Date().toISOString();
  const profile = {
    id,
    name: name.trim(),
    apiKey: overrides.apiKey !== undefined ? overrides.apiKey : '',
    connectionType: overrides.connectionType ?? source.connectionType,
    vertexRegion: overrides.vertexRegion ?? source.vertexRegion,
    vertexServiceAccount: '', // New snapshots never copy secrets; save credentials after activation.
    baseURL: overrides.baseURL !== undefined ? overrides.baseURL : (source.baseURL || 'https://api.deepseek.com'),
    model: overrides.model !== undefined ? overrides.model : (source.model || 'deepseek-flash'),
    thinkingMode: overrides.thinkingMode !== undefined ? overrides.thinkingMode : (source.thinkingMode || 'disabled'),
    maxTokens: isValidMaxTokens(overrides.maxTokens) ? overrides.maxTokens : (overrides.baseURL !== undefined || overrides.model !== undefined ? defaultMaxTokens(overrides.baseURL ?? source.baseURL, overrides.model ?? source.model) : source.maxTokens),
    headers: overrides.headers !== undefined ? overrides.headers : (source.headers || {}),
    extraBody: overrides.extraBody !== undefined ? overrides.extraBody : (source.extraBody || {}),
    serializeBackgroundLLM: overrides.serializeBackgroundLLM !== undefined ? overrides.serializeBackgroundLLM : (source.serializeBackgroundLLM ?? config.features.serializeBackgroundLLM ?? false),
    mergeMessages: overrides.mergeMessages !== undefined ? overrides.mergeMessages : (source.mergeMessages ?? config.features.mergeMessages ?? false),
    backgroundConcurrency: overrides.backgroundConcurrency !== undefined ? overrides.backgroundConcurrency : (source.backgroundConcurrency ?? config.features.backgroundLLMMaxConcurrency ?? 3),
    createdAt: now,
  };
  profiles.push(profile);
  writeProfilesToDb(profiles);
  const { apiKey: _apiKey, vertexServiceAccount: _account, ...publicProfile } = profile;
  return { ok: true, profile: { ...publicProfile, ...maskApiKey(profile.apiKey) } };
}

export function deleteLlmProfile(id) {
  let profiles = readProfilesFromDb();
  if (profiles.length <= 1) {
    return { ok: false, error: '不可删除最后一套配置' };
  }
  const target = profiles.find(p => p.id === id);
  if (!target) {
    return { ok: false, error: '配置不存在' };
  }
  const { defaultProfileId, moduleProfiles, featureProfiles, legacyFastModuleIds, modules } = getLlmRouting();
  const references = defaultProfileId === id ? ['全局默认'] : [];
  const names = new Map();
  for (const module of modules) {
    names.set(module.id, module.name);
    for (const feature of module.features) names.set(feature.id, `${module.name} / ${feature.name}`);
  }
  for (const [key, assigned] of Object.entries({ ...moduleProfiles, ...featureProfiles })) {
    if (assigned === id) references.push(names.get(key) || key);
  }
  if (config.llmRouting.bindings.legacyFastProfileId === id) {
    references.push(...legacyFastModuleIds.map(moduleId => names.get(moduleId)));
  }
  if (references.length) return { ok: false, status: 409, error: `请先更换这些分配：${references.join('、')}`, references };
  profiles = profiles.filter(p => p.id !== id);
  writeProfilesToDb(profiles);

  return { ok: true };
}

function defaultLlmProfileValues(profile) {
  const baseURL = profile.baseURL || '';
  const model = profile.model || '';
  const connection = {
    profileName: profile.name, baseURL, model,
    connectionType: LLM_CONNECTION_TYPES.includes(profile.connectionType) ? profile.connectionType : 'openai',
    vertexRegion: profile.vertexRegion || 'global', vertexServiceAccount: profile.vertexServiceAccount || '',
    apiKey: profile.apiKey || '', headers: profile.headers || {}, extraBody: profile.extraBody || {},
    maxTokens: isValidMaxTokens(profile.maxTokens) ? profile.maxTokens : defaultMaxTokens(baseURL, model),
    thinkingMode: ['enabled', 'disabled', 'omit'].includes(profile.thinkingMode) ? profile.thinkingMode : 'disabled',
  };
  const features = {};
  for (const key of ['serializeBackgroundLLM', 'mergeMessages']) {
    if (profile[key] !== undefined) features[key] = profile[key] === true || profile[key] === 'true';
  }
  if (profile.backgroundConcurrency !== undefined) {
    features.backgroundLLMMaxConcurrency = Math.max(1, Math.min(10, parseInt(profile.backgroundConcurrency, 10) || 3));
  }
  return { connection, features };
}

// Startup only rehydrates the selected snapshot. Switching defaults additionally persists the selection.
export function restoreDefaultLlmProfile(profile) {
  const { connection, features } = defaultLlmProfileValues(profile);
  // Early seed profiles stored these two values only in .env.
  if (!Object.hasOwn(profile, 'thinkingMode') && ['enabled', 'disabled', 'omit'].includes(process.env.LLM_THINKING_MODE)) {
    connection.thinkingMode = process.env.LLM_THINKING_MODE;
  }
  const envMax = Number(process.env.LLM_MAX_TOKENS);
  if (!Object.hasOwn(profile, 'maxTokens') && isValidMaxTokens(envMax)) connection.maxTokens = envMax;
  Object.assign(config.llm, connection);
  Object.assign(config.features, features);
}

function applyDefaultLlmProfile(profile, routingSettings) {
  const { connection, features } = defaultLlmProfileValues(profile);
  const settings = { ...routingSettings, llm_connection_type: connection.connectionType,
    llm_vertex_region: connection.vertexRegion, llm_vertex_service_account: connection.vertexServiceAccount };
  for (const [key, value] of Object.entries(features)) settings[`feature_${key}`] = value;
  const env = { LLM_API_KEY: connection.apiKey, LLM_BASE_URL: connection.baseURL, LLM_MODEL: connection.model,
    LLM_THINKING_MODE: connection.thinkingMode, LLM_MAX_TOKENS: connection.maxTokens,
    LLM_HEADERS: JSON.stringify(connection.headers), LLM_EXTRA_BODY: JSON.stringify(connection.extraBody) };

  // Stage one complete credential/endpoint pair. A failed rename rolls back the SQLite transaction;
  // a failed SQLite commit restores the previous .env. In-flight routes keep their own snapshot.
  const previous = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : null;
  let contents = previous ?? EMPTY_ENV;
  for (const [key, value] of Object.entries(env)) contents = setEnvLine(contents, key, value);
  const staged = `${envPath}.${randomUUID()}.tmp`;
  let replaced = false;
  try {
    fs.writeFileSync(staged, contents, { flag: 'wx', mode: 0o600 });
    setSettings(settings, () => {
      fs.renameSync(staged, envPath);
      replaced = true;
    });
  } catch (error) {
    if (replaced && previous === null) fs.unlinkSync(envPath);
    if (replaced && previous !== null) {
      fs.writeFileSync(staged, previous, { flag: 'wx', mode: 0o600 });
      fs.renameSync(staged, envPath);
    }
    throw error;
  } finally {
    if (fs.existsSync(staged)) fs.unlinkSync(staged);
  }
  Object.assign(config.llm, connection);
  Object.assign(config.features, features);
}

export function activateLlmProfile(id) {
  if (getActiveProfileId() === id) return { ok: true };
  return updateLlmRouting({ defaultProfileId: id });
}

export function syncActiveLlmProfile() {
  const activeId = getActiveProfileId();
  if (!activeId) return;
  const profiles = readProfilesFromDb();
  const idx = profiles.findIndex(p => p.id === activeId);
  if (idx === -1) return;
  const llm = config.llm;
  profiles[idx] = {
    ...profiles[idx],
    connectionType: llm._connectionType,
    vertexRegion: llm.vertexRegion,
    vertexServiceAccount: llm.vertexServiceAccount,
    apiKey: llm._apiKey || '',
    baseURL: llm._baseURL || '',
    model: llm._model || '',
    thinkingMode: llm._thinkingMode || 'disabled',
    maxTokens: llm._maxTokens ?? defaultMaxTokens(llm._baseURL, llm._model),
    headers: llm._headers || {},
    extraBody: llm._extraBody || {},
    serializeBackgroundLLM: config.features.serializeBackgroundLLM || false,
    mergeMessages: config.features.mergeMessages || false,
    backgroundConcurrency: config.features.backgroundLLMMaxConcurrency || 3,
  };
  writeProfilesToDb(profiles);
}

// ── NovelAI 多配置 Profile 管理 ──
//
// 存 DB（system_settings.novelai_profiles），一份快照＝整套 NovelAI 生图参数：
// 接口协议 / 地址 / 代理 / 模型 / 画师串 / 分辨率 / 采样参数 / 提示词 / API Key。
// 生效配置始终是 config.comfyui 的 novelai* 字段（各字段仍按单键持久化），
// 切换＝把快照写回这些字段；编辑这些字段时自动回写激活中的快照。

function readNovelaiProfilesFromDb() {
  try {
    const raw = getSetting('novelai_profiles');
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function writeNovelaiProfilesToDb(profiles) {
  persistSettingSync('novelai_profiles', JSON.stringify(profiles));
}

/** 当前生效的 NovelAI 参数快照（不含 id / name / 密钥） */
function snapshotNovelaiSettings() {
  return {
    apiFormat: normalizeNovelaiFormat(config.comfyui.novelaiApiFormat),
    url: config.comfyui.novelaiUrl || '',
    proxyUrl: config.comfyui.novelaiProxyUrl || '',
    model: config.comfyui.novelaiModel || 'nai-diffusion-4-5-full',
    artist: config.comfyui.novelaiArtist ?? '',
    width: config.comfyui.novelaiWidth,
    height: config.comfyui.novelaiHeight,
    steps: config.comfyui.novelaiSteps,
    sampler: config.comfyui.novelaiSampler,
    noiseSchedule: config.comfyui.novelaiNoiseSchedule,
    guidance: config.comfyui.novelaiGuidance,
    qualityPrompt: config.comfyui.novelaiQualityPrompt ?? '',
    negativePrompt: config.comfyui.novelaiNegativePrompt ?? '',
  };
}

function publicNovelaiProfile(profile) {
  const { apiKey: _apiKey, ...rest } = profile;
  return { ...rest, ...maskApiKey(profile.apiKey) };
}

function newNovelaiProfileId() {
  return `np_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** 首次使用时用当前配置生成「默认配置」，保证界面上永远有一套生效中的配置 */
function ensureNovelaiProfiles() {
  const profiles = readNovelaiProfilesFromDb();
  if (profiles.length > 0) return profiles;
  const profile = {
    id: newNovelaiProfileId(),
    name: '默认配置',
    ...snapshotNovelaiSettings(),
    apiKey: normalizeNovelaiKey(getNovelaiApiKey()),
    createdAt: new Date().toISOString(),
  };
  const next = [profile];
  writeNovelaiProfilesToDb(next);
  persistSettingSync('active_novelai_profile_id', profile.id);
  return next;
}

export function getNovelaiProfiles() {
  return ensureNovelaiProfiles().map(publicNovelaiProfile);
}

export function getActiveNovelaiProfileId() {
  try { return getSetting('active_novelai_profile_id') || null; } catch { return null; }
}

/** 新增配置：默认复制当前生效的整套配置（含 API Key） */
export function addNovelaiProfile(name) {
  const label = String(name || '').trim();
  if (!label) return { ok: false, error: '请填写配置名称' };
  const profiles = ensureNovelaiProfiles();
  const profile = {
    id: newNovelaiProfileId(),
    name: label,
    ...snapshotNovelaiSettings(),
    apiKey: normalizeNovelaiKey(getNovelaiApiKey()),
    createdAt: new Date().toISOString(),
  };
  profiles.push(profile);
  writeNovelaiProfilesToDb(profiles);
  return { ok: true, profile: publicNovelaiProfile(profile) };
}

/** 把快照写回生效字段；走 updateComfyConfig 以复用同一套校验与持久化 */
function _applyNovelaiProfile(profile) {
  if (!profile) return;
  // 先落密钥：updateComfyConfig 末尾会把当前生效值回写进激活快照，
  // 顺序反了会把上一套的密钥写进刚切过来的这一套。
  persistSettingSync('novelai_api_key', normalizeNovelaiKey(profile.apiKey || ''));
  updateComfyConfig({
    novelaiApiFormat: profile.apiFormat,
    novelaiUrl: profile.url,
    novelaiProxyUrl: profile.proxyUrl,
    novelaiModel: profile.model,
    novelaiArtist: profile.artist,
    novelaiWidth: profile.width,
    novelaiHeight: profile.height,
    novelaiSteps: profile.steps,
    novelaiSampler: profile.sampler,
    novelaiNoiseSchedule: profile.noiseSchedule,
    novelaiGuidance: profile.guidance,
    novelaiQualityPrompt: profile.qualityPrompt,
    novelaiNegativePrompt: profile.negativePrompt,
  });
}

export function activateNovelaiProfile(id) {
  const profiles = readNovelaiProfilesFromDb();
  const profile = profiles.find(p => p.id === id);
  if (!profile) return { ok: false, error: '配置不存在' };
  persistSettingSync('active_novelai_profile_id', id);
  _applyNovelaiProfile(profile);
  return { ok: true };
}

/** 编辑生效参数后回写激活中的快照（幂等；没有激活配置时不做任何事） */
export function syncActiveNovelaiProfile() {
  const activeId = getActiveNovelaiProfileId();
  if (!activeId) return;
  const profiles = readNovelaiProfilesFromDb();
  const idx = profiles.findIndex(p => p.id === activeId);
  if (idx === -1) return;
  profiles[idx] = {
    ...profiles[idx],
    ...snapshotNovelaiSettings(),
    apiKey: normalizeNovelaiKey(getNovelaiApiKey()),
  };
  writeNovelaiProfilesToDb(profiles);
}

export function deleteNovelaiProfile(id) {
  let profiles = readNovelaiProfilesFromDb();
  if (profiles.length <= 1) return { ok: false, error: '不可删除最后一套配置' };
  const target = profiles.find(p => p.id === id);
  if (!target) return { ok: false, error: '配置不存在' };
  const activeId = getActiveNovelaiProfileId();
  profiles = profiles.filter(p => p.id !== id);
  writeNovelaiProfilesToDb(profiles);
  if (activeId === id) {
    persistSettingSync('active_novelai_profile_id', profiles[0].id);
    _applyNovelaiProfile(profiles[0]);
  }
  return { ok: true };
}

/**
 * 项目初始化时自动检测工作流模式（仅执行一次）
 *
 * 读取 launcher_config.json → comfyui_exe → 推导 ComfyUI/models/diffusion_models 目录：
 *   - 含 anima_turboV10 → 保持 turbo（默认即 turbo，无需操作）
 *   - 含 anima_baseV10（且无 turbo）→ 切换到 base
 *   - 目录不存在 / 无匹配模型 → 不操作
 *
 * 用 DB 标记位 workflow_mode_auto_detected 保证"仅首次检测一次"：
 *   - 路径找不到时不标记（给用户装好 ComfyUI 后重启再检测的机会）
 *   - 一旦成功读到 diffusion_models 目录就标记，后续重启永久跳过
 *   - 用户在设置页手动切换的模式不会被覆盖
 *
 * 必须在 getDb()（loadSystemSettings 已把 DB 配置加载进内存）之后调用。
 */
export function autoDetectWorkflowMode() {
  const MARKER_KEY = 'workflow_mode_auto_detected';
  if (getSetting(MARKER_KEY) === 'true') {
    // 已检测过，不再自动干预
    return { skipped: true, reason: 'already_detected' };
  }

  // 用户显式选择自定义工作流时，自动检测不干预（也不标记，便于日后改回 turbo/base 时仍能自动检测）
  if (config.workflow?.mode === 'custom') {
    return { skipped: true, reason: 'explicit_custom_mode' };
  }

  try {
    // 推导项目根目录：config.js 位于 agent-core/src/，往上两级到项目根（launcher_config.json 所在）
    const projectRoot = resolve(__dirname, '..', '..');
    const launcherConfigPath = resolve(projectRoot, 'launcher_config.json');

    if (!fs.existsSync(launcherConfigPath)) {
      return { skipped: true, reason: 'launcher_config_not_found' };
    }

    const launcherConfig = JSON.parse(fs.readFileSync(launcherConfigPath, 'utf-8'));
    const comfyuiExe = launcherConfig.comfyui_exe;
    if (!comfyuiExe) {
      return { skipped: true, reason: 'comfyui_exe_not_configured' };
    }

    // comfyui_exe 是启动器 exe 路径，其所在目录即为 ComfyUI 安装根目录
    const comfyuiRoot = dirname(comfyuiExe);
    const diffusionModelsDir = resolve(comfyuiRoot, 'ComfyUI', 'models', 'diffusion_models');

    if (!fs.existsSync(diffusionModelsDir)) {
      // 路径不存在 → 不操作也不标记，下次启动再试
      return { skipped: true, reason: 'diffusion_models_dir_not_found' };
    }

    // 扫描目录下的模型文件（不递归，仅顶层）
    const entries = fs.readdirSync(diffusionModelsDir, { withFileTypes: true });
    const modelFiles = entries
      .filter(e => e.isFile())
      .map(e => e.name.toLowerCase());

    const hasTurbo = modelFiles.some(n => n.includes('anima_turbo'));
    const hasBase = modelFiles.some(n => n.includes('anima_base'));

    // 成功读到目录 → 标记已检测，后续不再自动干预
    setSetting(MARKER_KEY, 'true');

    if (hasTurbo) {
      // 有 turbo 保持 turbo（默认即 turbo，无需改）
      console.log('[config] autoDetectWorkflowMode: found anima_turboV10, keep turbo');
      return { detected: true, mode: 'turbo', changed: false };
    }
    if (hasBase) {
      // 有 base 无 turbo → 切换到 base
      config.workflow.mode = 'base';
      persistSettingSync('workflow_mode', 'base');
      console.log('[config] autoDetectWorkflowMode: found anima_baseV10 (no turbo), switch to base');
      return { detected: true, mode: 'base', changed: true };
    }

    // 目录存在但无匹配模型 → 不操作，但已标记（避免每次启动都扫描）
    console.log('[config] autoDetectWorkflowMode: no anima_turbo/base model found, keep current mode');
    return { detected: true, changed: false, reason: 'no_matching_model' };
  } catch (err) {
    console.warn('[config] autoDetectWorkflowMode failed:', err.message);
    return { skipped: true, reason: 'error', error: err.message };
  }
}
