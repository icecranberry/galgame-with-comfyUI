# 主动聊天重构方案

编写日期：2026-12-02  
状态：**待实施（供执行代理按阶段落地）**  
基线文件：[`agent-core/src/services/proactiveChatScheduler.js`](../agent-core/src/services/proactiveChatScheduler.js)、[`agent-core/src/routes/chat.js`](../agent-core/src/routes/chat.js)、[`agent-core/src/routes/notifications.js`](../agent-core/src/routes/notifications.js)、[`web-ui/src/stores/chat.js`](../web-ui/src/stores/chat.js)、[`web-ui/src/stores/notifications.js`](../web-ui/src/stores/notifications.js)

> 执行约束：编码前请同步遵循仓库根目录 `AGENTS.md`、[`docs/lorebook-adaptation.md`](lorebook-adaptation.md) 与 [`docs/design-system.md`](design-system.md)。任何改动禁止引入 `service → route` 反向依赖；非生图文本聊天人设继续保留原逻辑（不调用 `characterPersona.js`）；所有生图人设拼接统一走 `characterPersona.js`。

---

## 一、现状诊断与重构目标

主动聊天（`proactiveChatScheduler.js`）完成时间早于邻舍后来陆续上线的私聊延迟队列、灵性/异步生图任务、高缓存世界书与预设、角色外观系统、灵魂引擎（Soul）、Memory v3（RAG）、表情包、生态动态上下文（朋友圈 / 信箱 / 群聊实况 / 奇遇历史 / 世界事件 / Buff）以及重构后的朋友圈互斥排期体系。从当前代码核查来看，存在以下核心问题：

1. **三线并行互相架空，且默认配置过频**：
   - `startProactiveChatScheduler()` 同时启动 `Line A`（5 分钟扫描，按时间/好感/VAD 算 `1~15h` 的 `next_proactive_at`）、`Line B`（无视个人状态，每 `8~120min` 随机抽一个角色强发 `forceProactiveNow()` 并覆盖其 `next_proactive_at`）和 `Line C`（启动暖场强发）。
   - `agent-core/src/db/seedData.js` 默认写入 `feature_proactiveChatFreq = '1'`，导致新用户默认每 **~8 分钟** 被 `Line B` 强行抽一位角色搭话，`Line A` 算法几乎失效。
2. **先写库后等低优生图，锁与推送时序倒挂**：
   - `tick()` 与 `forceProactiveNow()` 都在 `writeProactiveMessage()` 写库后阻塞 `await generateImageForGreeting()`，其内部调用 `generateImage(..., { priority: 'low' })`；而 `imageSkill.js` 的低优队列在用户近期生图后会等待 `QUIET = 180_000`（3 分钟）。
   - 结果：文字早已落库却迟迟不推 SSE；且 `tick()` 在整个等图期间一直持有 `processing = true`，一个角色配图会阻塞全库其他所有角色的主动聊天；`forceProactiveNow()` 又无视 `processing` 锁，存在与 `tick()` 并发撞同一角色的竞态。
3. **状态防打断与错误退避缺口**：
   - 未跳过 `reply_queue` 中 `waiting / processing` 的角色，也未检查 `getActivePrivateChat(id)`——角色明明因日程忙碌还没回用户消息，却可能中途发来无关搭话。
   - `tick()` 缺少「最近 2 分钟刚聊过」保护；`forceProactiveNow()` 漏过滤 `temporary_wake_until`；新建角色钩子（`routes/characters.js`）未检查 `proactiveChat` / 频率开关；`tick()` 异常时未推迟 `next_proactive_at`，坏数据会导致每 5 分钟死循环报错并饿死后续角色。
4. **上下文贫瘠、提示词结构陈旧且与态度系统冲突**：
   - 仅读 1 条 `rolling_summaries` + 最近 2 条 `raw_messages`，未接入 `contextAssembler.js`（`buildChatContext`、`getSplitHistory`、`applyContextBudget`）、Memory v3 RAG、Soul、表情包（`emojiService.js`）、生态上下文及 `config.user.persona` / `character_relationships` / `user_portraits`。
   - `staticTexts` / `cacheBoundary` / `captureLlmRoute('fast')` 未对齐现代私聊；动机池存在重复条目、跨时段穿帮（中午抽「深夜发情」）、低好感（`< 40`）仍高频热情搭话、连续未回（`streak >= 1`）时把自己的上一条主动消息当成“刚和对方聊完”来衔接。
5. **配图管线踩中多项历史 Bug**：
   - `generateImage()` 只传了 `promptScene: 'proactive'` 而漏传 `scene`，导致 `buildWorkflow` 的全局 LoRA 场景过滤与 hybrid 工作流选择失效；
   - 手写 `base_prompt.match(...)` 与 `.replace(/你/g, '角色')` 会把「迷你裙」改成「迷角色裙」、未走 `characterPersona.js` 与交叉人物参考/世界书；
   - 调 `generateImage()` 前就把 `{"prompt":...}` 拼进 `raw_messages.content`，生图失败会永久污染消息原文；无 `image_tasks` pending 任务与重试机制；也不遵守 `config.features.imageGenMode === 'off'`。
6. **前后端交互与未读闭环不全**：
   - 与 `private_chat_unread` 形成两套未读红点口径；主动消息不生成回复猜想（`guesses`）；前端 `handleProactiveMessage` 缺少 `raw_id` 去重、未清空上一轮遗留 `guesses`；`App.vue` 标签页后台音效判断漏 `document.hidden`，且残余废弃的 `onForceProactive` 死代码。

### 总体目标

将主动聊天重构为与当前私聊、朋友圈、生图任务架构完全对齐的模块化服务：
- **调度清晰无竞态**：智能节奏与固定间隔互斥，单角色防重入，严守日程/睡眠/队列/忙碌/防打扰边界；
- **先文后图异步交付**：文字即时落库推流，配图复用异步 `image_tasks` 生命周期支持进度与重试；
- **全生态上下文 + 高缓存**：复用共用上下文组装、世界书、记忆、灵魂、表情包与分时段/按关系分化的动机系统；
- **交互闭环一致**：统一未读、猜想气泡生成与前端去重。

### 兼容性与架构硬约束

1. **禁止 `service → route` 反向依赖**：公共逻辑必须下沉到 `agent-core/src/services/`（如上下文组装、生图提示词构建、猜想生成），由 `routes/chat.js` 与主动聊天服务共同调用。
2. **保留外部接口与数据列兼容**：
   - SSE 事件 `proactive_message` 保留现有字段（`character_id`, `display_name`, `avatar_path`, `content`, `segments`, `speakers`, `msg_ids`, `msg_id`, `raw_id`, `images`, `created_at`），保障 Web 端与 Android 壳（[`SseNotificationService.kt`](../android-shell/app/src/main/java/com/linshe/shell/SseNotificationService.kt)）兼容。
   - 保留 `characters.next_proactive_at`、`proactive_disabled`、`proactive_last_read_at`、`proactive_streak` 与 `messages.is_proactive`。
   - `proactive_streak` 仍维持「连续未回复的主动消息次数，用户回复后清零」语义，确保 [`routes/chat.js`](../agent-core/src/routes/chat.js) 的重逢提示（`streak >= 2`）继续正常触发。
3. **LLM 思考强度（`thinkingEffort`）全局契约（遵循 `AGENTS.md`）**：
   - 本方案所有新增/重构的 LLM 调用点（开场白生成、主动配图画面描述、主动消息回复猜想）均明确指定 **`thinkingEffort: 'low'`（默认档）**；
   - **选择依据**：三者均为轻量单轮口语创作、单张画面构思或短句预测，核心诉求是低延迟、自然活人感与直觉表达，若拔高至 `medium`/`high` 会引入多余推理延迟并使台词趋于说教与书面化。

---

## 二、目录与模块拆分设计

建议将原单文件 `proactiveChatScheduler.js`（1217 行）拆分为职责清晰的目录结构，并抽出与 `routes/chat.js` 共用的能力：

```text
agent-core/src/services/
  privateChatContextBuilder.js     # [新建/抽离] 私聊与主动聊天共用的动态生态块组装（历史/摘要/记忆/灵魂/朋友圈/信箱/群聊/关系/事件/Buff）
  privateChatImageBuilder.js       # [新建/抽离] 抽离 chat.js 的 buildImagePromptMessages 与 triggerImageGeneration 公共生图执行器
  privateChatGuesses.js            # [新建/抽离] 抽离 chat.js 的 generateReplyGuesses，支持私聊与主动聊天复用
  proactiveChatScheduler.js        # [精简保留对外门面] 保持旧导出签名不变，内部委托给 services/proactive/*
  proactive/
    proactiveTiming.js             # 模式判定（smart / interval / off）、固定间隔档位与时间映射
    proactiveIntervalScheduler.js  # interval 模式持久化调度（对标 momentIntervalScheduler.js）
    proactiveEligibility.js        # 候选角色查询、忙碌/队列/活跃流/冷却检查、characterId 互斥锁
    proactiveScoring.js            # computeProactiveScore、scoreToIntervalHours、低好感抑制、streak 软冷却
    proactiveMotives.js            # 去重与元数据化的动机池、时段/好感/天气/事件驱动权重筛选、近期动机防撞
    proactiveGreeting.js           # 高缓存上下文拼装（buildChatContext + prepareNarrativePrompt）与 LLM 调用
    proactiveImageService.js       # 主动配图异步任务受理、proactive_image_turns 绑定、retry 支持
```

> 说明：保留 `agent-core/src/services/proactiveChatScheduler.js` 的原导出名（`startProactiveChatScheduler`、`stopProactiveChatScheduler`、`restartProactiveFreq`、`forceProactiveNow`、`computeProactiveScore`、`updateNextProactiveAt`、`resetUnansweredStreak`、`getUnansweredStreak`、`sigmoid`、`scoreToIntervalHours`），使 `app.js`、`routes/chat.js`、`routes/characters.js`、`routes/config.js`、`routes/notifications.js` 无需大面积改路径即可平滑切换。

---

## 三、分模块详细改造规格

### M1：调度体系重构、互斥锁与防打断过滤

#### 1.1 废除三线并行，改为互斥双模式 + 持久化固定间隔
1. **配置字段（[`config.js`](../agent-core/src/config.js)、[`db/settings.js`](../agent-core/src/db/settings.js)、[`db/seedData.js`](../agent-core/src/db/seedData.js)）**：
   - 新增 `config.features.proactiveChatMode`（DB key: `feature_proactiveChatMode`，`'smart' | 'interval' | ''`）。
   - 向后兼容读取逻辑（写在 `proactiveTiming.js`）：
     - 若 `config.features.proactiveChat === false` 或 `proactiveChatFreq <= 0` → 视为 **关闭**。
     - 若 `proactiveChatMode === 'interval'` → 走 **固定间隔模式**（全局计时，对标朋友圈 `interval` 模式）。
     - 若 `proactiveChatMode === 'smart'` 或旧用户未配置 `proactiveChatMode`（且在允许范围内平滑过渡）：默认走 **智能节奏模式（仅 `Line A`）**；彻底下线隐蔽的 `Line B` 与 `Line C`（启动暖场线）。
   - 修正 `seedData.js` 默认值：`feature_proactiveChat: 'true'`、`feature_proactiveChatMode: 'smart'`、`feature_proactiveChatFreq: '1'`（在 `smart` 模式下该值不再触发 8 分钟随机轰炸，而是作为强度基准或兼容保留；`interval` 模式下 `freq` 代表间隔系数，如 `2 小时 / freq`，覆盖 `15m ~ 24h` 档位，详情见 M5）。
2. **固定间隔持久化（`proactiveIntervalScheduler.js`）**：
   - 将状态存于 `system_settings` 的 `proactive_interval_schedule`：`{ revision, intervalMs, nextAt, lastCharacterId }`。
   - 重启或长时间关机后只触发一次，不追赶错过的次数；选中候选时若存在其他可选角色，优先避开 `lastCharacterId`（避免连续两次抽到同一角色）。
   - 所有后台 `setTimeout` / `setInterval` 统一调用 `.unref()`。

#### 1.2 统一资格校验与互斥锁（`proactiveEligibility.js`）
1. **统一的 SQL 候选条件**（`tick()` 与 `forceProactiveNow()` 共用，消除口径分裂）：
   - `c.proactive_disabled = 0`（已涵盖防打扰覆盖）
   - `(c.is_sleeping IS NULL OR c.is_sleeping = 0)`
   - `(c.temporary_wake_until IS NULL OR c.temporary_wake_until <= datetime('now'))`（补齐 `forceProactiveNow` 遗漏）
   - `COALESCE(c.proactive_streak, 0) < 3`（或若命中 1.3 软冷却到期事件可放行，见下）
   - `c.id NOT IN (SELECT character_id FROM character_events WHERE status IN ('pending','open','engaged'))`
   - **`c.id NOT IN (SELECT character_id FROM reply_queue WHERE status IN ('waiting','processing'))`**（新增：杜绝角色在忙碌/延迟待回复期间突然发无关主动消息）
   - **最近发言间隔守卫**（自动调度 `automatic = true` 时强制执行；手动调试接口 `POST /api/notifications/force-proactive` 可允许显式跳过或保留 2 分钟守卫）：
     - 查 `raw_messages` 该会话最新一条任意角色（`user` 或 `assistant`）的 `created_at`，距今不足 `2 分钟` 则跳过，修复原 `tick()` 缺少防打断的漏洞。
2. **运行时守卫**：
   - 跳过 `getActivePrivateChat(c.id)` 不为空的角色（用户当前正在与她实时流式对话）。
   - **进程内互斥锁**：
     - `inFlightChars = new Set()`：无论来自 `Line A`、`interval` 线、`POST /api/notifications/force-proactive` 还是新建角色首条招呼，**必须**先 `tryAcquireChar(charId)` 才允许进入生成；生成与写库完成后在 `finally` 释放。
     - 全局 `tickProcessing` 只包住**选人 + 文本生成 + 写库 + 入队配图**，绝不等待 ComfyUI 生图完成。
3. **悲观锁与失败退避**：
   - `tick()` 选中候选 `candidate` 后，在发起 `await generateGreeting(...)` **前**，立即写入悲观锁：将 `next_proactive_at` 临时推迟到 `now + 20 分钟`；
   - 成功后再按 `updateNextProactiveAt(candidate.id, score)` 写入正式下次时间；
   - 若生成异常或返回空结果，进入 `catch` 分支时显式将 `next_proactive_at` 设为 `now + 30 分钟`（失败退避），**防止单一坏角色每 5 分钟死循环报错并饿死其余角色**。
4. **新建角色招呼钩子对齐（[`routes/characters.js`](../agent-core/src/routes/characters.js#L202-L215)）**：
   - 调用改为 `forceProactiveNow(newCharId, { automatic: true })`：若全局 `proactiveChat` 已关闭或模式为关闭（`freq <= 0`），不再越权强发；并复用上述全部资格过滤（如生成出的日程刚好处于睡眠期则跳过）。

#### 1.3 评分分化、低好感压制与 `streak` 软冷却（`proactiveScoring.js`）
1. **关系深度分化 `computeProactiveScore(hoursSince, affinity, compositeVad)`**：
   - 保持 `[0, 1]` 返回区间兼容已有调用，但对低好感做强衰减：
     - `affinity < 20`（厌恶与鄙夷）：基本不主动搭话，返回极低基础分（对应间隔拉长至 `48~72 小时`，或在动机选择中只保留极低概率的冷淡/有事找你，避免讨厌用户的角色每天按时嘘寒问暖）；
     - `20 <= affinity < 40`（冷眼与不耐）：分数乘以 `0.35` 衰减系数（间隔显著拉长至 `20~36 小时`）；
     - `affinity >= 80`（深厚信任）或 `is_oath`：适度缩短下限；
     - `soulEngine` 开启时，可读取 `ExpressionDesire` 做 ±15% 的间隔微调。
2. **原子递增 `proactive_streak` 与温和破冰**：
   - 写入消息时改用 `UPDATE characters SET proactive_streak = COALESCE(proactive_streak, 0) + 1 WHERE id = ?`，避免先读后写并发覆盖。
   - **可选温和破冰（防止永久静默）**：保持 `streak >= 3` 作为常规主动的硬上限；但当角色满足「`proactive_streak >= 3` 且最近一次主动消息已过去 `>= 48 小时` 且存在刚自然醒的未分享真梦（`getFreshUnsharedDream`）或剧烈天气变化」时，允许极低频（如重置为一次冷却后破冰，或者保持最多发到第 4 条后锁定直到用户发言）——若优先求稳，首期可先维持 `streak >= 3` 暂停常规主动，仅通过 `48h` 无互动重置或保持 `streak` 上限语义清晰不变。
3. **奇遇半程提醒解耦（[`eventScheduler.js`](../agent-core/src/services/eventScheduler.js#L331-L332)）**：
   - 奇遇半程紧急联络仍标记 `messages.is_proactive = 1` 与广播 `proactive_message`，但**不再递增 `proactive_streak`**（或单独控制），避免奇遇紧急求助把日常主动聊天额度提前耗光；同时若该角色 `proactive_disabled = 1`（非防打扰情况）且 `events_disabled = 0`，奇遇仍能正常提示。

---

### M2：提示词高缓存重构、生态上下文对齐与动机重设计

#### 2.1 抽取私聊共用生态上下文（`services/privateChatContextBuilder.js`）
从 [`routes/chat.js`](../agent-core/src/routes/chat.js#L733-L1110) 抽离静态块与动态块组装 helpers，供 `chat.js` 与 `proactiveGreeting.js` 共用，消除重复代码与逻辑分叉：
- **用户信息与关系构建器**：统一输出 `<user_relation>`、`<oath_bond>`、`<user_info>`（包含 `nickname / gender / appearance / persona`，补齐原主动聊天漏掉的 `config.user.persona`）、`<character_relations>`（补齐角色间关系）及 `getDialogueIdentityRule(userName)`。
- **生态动态块构建器**（支持通过参数控制条数以适配主动聊天的轻量预算，且所有块都必须保留各自独立 XML 标签以便 `applyContextBudget()` 识别）：
  - `getGodWorldContext([characterId])`（注意放入稳定边界之后，见 2.2）
  - `getActiveBuffBlock(characterId)`
  - `getWorldStateBlock()`
  - `listRecentMailboxLetters(db, { characterId, limit: 1 })`
  - `event_history`（1 天内 `engaged = 1` 最新 1 条）
  - `buildPrivateMomentContext(db, { characterId, characterName, userName, ownLimit: 2, userLimit: 1 })`
  - `formatScheduleContext(characterId, now, { consumeGroggy: false })`（**必须传 `consumeGroggy: false`**，不可偷消费私聊首条的叫醒迷糊提示！）
  - `affinityToPrompt(affinity)` + 末尾 `<attitude_reminder>`（防止低好感漂移）
  - `user_portraits`（角色视角用户画像）
  - `soulEngine`：`soulReplyLengthHint(characterId)`、`renderSoulStateBlock(characterId)`、`soulRecallTopK(characterId)`
  - `recallChatMemories(query, ...)`：仅在 `config.features.memory` 开启时执行（超时沿用 `CHAT_RAG_TIMEOUT_MS = 2500`，只读注入 `<rag_memories>`；查询词用「最近一条对话摘要/原话 + 选定动机关键词/真梦内容」，并在 `回忆往事`/`突然想起`/`做了个梦` 等动机时显著提升连贯性；主动聊天为后台单向开场，**不触发** `@memory` 二次流式回想，也不改写 `resonateSoul` 状态）。
  - `buildRecentGroupLogBlock(db, characterId, userName)`（5 分钟内刚在群里聊过时作为 `preHistoryMessages` 注入）
  - `emojiService`：`getCharacterEmojiMap` + `buildEmojiNote`（放入 `preSummarySystem`）。

#### 2.2 提示词高缓存分层（严格遵守 `docs/lorebook-adaptation.md`）
通过 [`contextAssembler.js`](../agent-core/src/services/contextAssembler.js) 的 `buildChatContext()` + `getSplitHistory(db, conversationId, 6, 6, { userName, characterName })` + `prepareNarrativePrompt(..., { presetPlacement: 'cache' })` 组装请求：

1. **`stableBlocks`**（逐字节稳定，**严禁**内插日期、时间戳、随机策略或动态天气）：
   - `stageContent`：`[getSystemRules(), getWorldSetting()].filter(Boolean).join('\n\n')`
   - `worldRule`：`worldSetting ? getWorldIntegrationRule('interaction') : ''`
   - `proactiveRules`：
     - `appendWorldLanguageStyle(getPrivateChatRules({ narration, allowNarration: hasLanguageStyle }), { narration })`
     - 固定的主动开场规范（静态，不含变量）：
       - 像是想到某件事或某个瞬间顺手发消息（高好感随性自然，低好感按关系深度保持距离或冷淡）；
       - 三段式开启时上下两段旁白各写 1~2 句，关闭时只写可说出口的台词（禁用括号/星号动作）；
       - 不要每次都以「你说」「你知道吗」「在干嘛」套话起头。
   - **（可选）生效世界事件块**：若 `getGodWorldContext([characterId])` 非空，按 `lorebook-adaptation.md`「世界事件的生效期前缀」规则放在 `personaBlock` 之前，并**将 `cacheBoundary` 截断在此块之前**；无世界事件时 `cacheBoundary` 位于 `personaBlock` 末尾。
   - `personaBlock`：`withPrivateChatSpeaker(charBaseContent, character.display_name, narration)`（非生图文本聊天保持 `character.base_prompt` 原文，不套 `characterPersona.js`）。
   - `formatContextBlock`：用户资料、人际/用户关系、誓约、身份锚定（若置于 `personaBlock` 之后，则属于 `personaBlock` 边界之后或同步认证；推荐与 `chat.js` 对齐，只将 `[stageContent, worldRule, proactiveRules]` 作为跨角色 `staticTexts`，`personaTexts` 为 `[charBaseContent]`，`cacheBoundary` 按是否有世界事件精确指向世界事件前或 `personaBlock` 末尾）。
2. **`preSummarySystem`**：`[emojiNote]`
3. **`summaryBlock`**：`[对话历史摘要...]`（最新 1 条 `rolling_summaries`）
4. **`preHistoryMessages`**：`groupLogBlock ? [{ role: 'user', content: groupLogBlock }] : []`
5. **`history`**：`checkpointHistory`（由 `getSplitHistory` 返回，**原样保留 `user`/`assistant` 角色封装与顺序，不拆历史**；需注意在 `buildChatContext` 中，若历史末尾本身是 `assistant` 或历史为空，动态块会附加到我们最后压入的唯一任务 `user` 消息上）
6. **`dynamicBlocks`**（置于唯一收尾 `user` 的 `<dynamic_context>` 内，可走 `applyContextBudget`）：
   - `<active_buff>`、`<world_state>`、`<mailbox_history>`、`<event_history>`、`<recent_moments>`、`<schedule_context>`、`<affinity_attitude>`、`<user_portrait>`、`<reply_length>`（来自 `soulReplyLengthHint` 或好感度分档）、VAD `stateToPrompt`、`<active_chat_history>`、`<rag_memories>`、`<soul_state>`、`<time_context>`（含当前时间、天气概况、上次用户发言距今、上次助手发言距今）、`<proactive_prompt_context>`（本次动机、精确的衔接策略、`streak >= 1` 时的未回提示）、`<attitude_reminder>`（紧靠尾部保持低好感约束权重）、以及有世界观时的遵循提示。
7. **唯一收尾 `user` 任务指令**（尽量简短固定）：
   - 例如：`请根据上述情境与动机，向${userName}发送一条自然的主动消息。`（三段式/非三段式字数约束已在 `<reply_length>` 与静态规则中给出）。
8. **`prepareNarrativePrompt` 调用参数**：
   - `buildConversationLorebookContext(db, { conversationId, character, kind: 'proactive', userName })`
   - `protectedPrefix: stableBlocks.length`
   - `staticTexts` / `personaTexts` / `cacheBoundary` / `activeSegments` / `historyStart` / `historyEnd` 严格按未注入世界书的 `originalBaseMsgs` 现场计算。
   - **模型请求参数**：`{ ...captureLlmRoute('fast'), temperature: 0.72, thinkingEffort: 'low', label: '主动聊天' }`。
9. **输出解析与清洗**：
   - 复用 `routes/chat.js` 同款空响应单次重试（应对思考模式只返回推理链的情况）；
   - 依次执行 `stripTags`（过滤意外输出的 `{"prompt":...}` / `<think>` / `<needImage>` 等残留标签）→ `privateReplyText` / `splitPrivateReply` → 每段走 `parseEmojiText(text, emojiMap)`；
   - **取消粗暴的 80 字字符串切片**（原 `slice(0, 80) + '…'` 会在关闭旁白前或句中截断），改为仅在极端超长（如 `> 220` 字）时按句末标点柔和收尾。

#### 2.3 动机池与情境触发重构（`proactiveMotives.js`）
1. **结构化动机定义与去重**：
   - 清理 `MOTIVES_ROMANTIC` 与 `MOTIVES_HIGH` 中重复的「分享小成就」「突然想聊天」「一起消磨时间」，合并去重；
   - 新增 `MOTIVES_HOSTILE`（`affinity < 40` 专用）：如「讨要说法 / 冷淡随口一问 / 嘲讽吐槽 / 实在无聊才挑刺」，使厌恶或隔阂期角色开口方式符合人设；
   - 每条动机声明元数据：
     ```js
     {
       id: 'late_night_flirt',
       name: '睡前撩拨',
       desc: '...',
       minAffinity: 85,
       requiresOath: true,
       hours: [21, 22, 23, 0, 1, 2], // 仅夜间时段入池
       allowImage: true,
     }
     ```
   - 早安/午后/夜间问候类动机绑定合理 `hours` 范围，消除「凌晨问早安」「中午深夜发情」的时段穿帮。
2. **近期动机防重**：
   - 新增轻量记录列或内存中持久字段（建议在 `characters` 表新增 `last_proactive_motives TEXT DEFAULT '[]'` 或复用 `system_settings`，保存最近 3 次 `motive.id`），抽选时优先过滤最近 3 次用过的动机；真梦分享（`getFreshUnsharedDream`）仍保持高优先级覆盖。
3. **事件驱动加权（利用现有天气、朋友圈、奇遇数据，零额外 LLM 成本）**：
   - 读取实时天气（`getCurrentWeather`）：若当下为雨/雪/大风/极冷极热，「天气感叹」类动机权重提高 ×2.5，并在 `proactive_prompt_context` 中附上真实天气简况；
   - 若角色 `event_history` 在最近 2 小时刚完成一场奇遇且之后未私聊过：加入临时高权重动机「回味刚才的事」（引导自然聊起刚结束的经历）；
   - 若角色最近 2 小时发了朋友圈且有用户评论但未私聊回应：提高「延续朋友圈话题」动机权重。
4. **精确衔接逻辑（解决连续主动消息自言自语）**：
   - 查询 `raw_messages` 末尾一条的 `role`：
     - 若末尾已是 `assistant`（即 `streak >= 1`）：**禁止**注入 `CONTEXT_BRIDGE_STRATEGIES.hot/warm` 中的「承接对方刚说的话」，只使用 `STREAK_1_STRATEGIES` / `STREAK_2_STRATEGIES`，明确告知模型“上一条是你自己发的，对方还没回复，换个轻巧角度自然续一句或转新话题”；
     - 仅当末尾是 `user` 时，按距离该条 `user` 消息的 `hoursAgo` 注入 `hot (<2h) / warm (2~24h) / cool (>24h)` 衔接引导。

---

### M3：主动聊天配图管线重做（异步化 + 对齐现代生图）

#### 3.1 抽取共用生图构建与执行逻辑（`services/privateChatImageBuilder.js` + `proactive/proactiveImageService.js`）
从 [`routes/chat.js`](../agent-core/src/routes/chat.js#L1657-L1983) 抽离生图请求构建与 ComfyUI/NovelAI 提交管线（供私聊、重拍重试、主动配图共享），禁止服务层反向引用 `routes/chat.js`。

1. **修复人称、外观与生态生图提示词构建**：
   - `buildProactiveImagePromptMessages(db, character, { greeting, motiveName, history })` 严格遵循 [`docs/lorebook-adaptation.md`](lorebook-adaptation.md#L171) 的私聊生图分层：
     - `system0`：`getSystemRulesWithWorld({ roleplay: false })`
     - `system1`（若有世界观）：`getWorldIntegrationRule('photo')`
     - `system2`：固定生图规则 `getGlobalRule('image_prompt')?.rule_content || IMAGE_PROMPT_RULE.rule_content`（`staticTexts` 与 `cacheBoundary` 截止此处！）
     - 动态系统层：
       - 用户外观资料（**仅当 `matchUser(greeting)` 命中用户时注入**，与 `chat.js` 保持“不无故拉用户入镜”一致）
       - `weatherHint`（`getLightNoteWithWeather()`）+ `scheduleImgCtx`（当前日程与睡眠判断）
       - **统一走 `characterPersona.js`**：`buildCharacterPersona(character, { variant: 'full', person: '角色' })` + `appendOathRing(..., { isFirstPerson: false, charName: '角色' })`（**彻底删除原手写正则和 `.replace(/你/g, '角色')`**）
       - 交叉角色参考：`matchAll(greeting, character.id)` → `buildImageCrossRefInfo(c)` 与 `crossRefCharIds`
     - 唯一 `user`：本次聊天的动机 + 刚发出的开场白原文 +（有世界观时）遵循 `<world_setting>` 提示 + `直接输出英文画面描述，不要任何格式包装或额外文字`。
   - 调用 `chatWithLorebook`（来自 `services/lorebook/runtime.js`，传入 `personaTexts`、`staticTexts`、`cacheBoundary`、`history`、`characterName`），不再裸调 `chatSync`。
   - **思考强度：`thinkingEffort: 'low'`（默认档）**——依据：`AGENTS.md` L173 明确规定「各类画图 prompt 生成与润色」使用 `low`。
   - 解析出口统一复用 `requestNonEmptyImagePrompt` + `extractImagePromptResponse`（[`imagePromptResponse.js`](../agent-core/src/services/imagePromptResponse.js)）。

2. **配图模式守卫与 `generateImage` 正确传参**：
   - **前置模式检查**：若 `config.features.imageGenMode === 'off'`，**直接跳过配图**；仅在 `smart` / `force` 且命中 `motive.allowImage` 时排队配图。
   - **传参修复**：
     ```js
     await generateImage(prompt, {
       scene: 'moments',          // 修复原漏传 scene 导致全局 LoRA 过滤 & hybrid 工作流选择失效的问题
       promptScene: 'proactive',  // 保留给 prepareImagePrompt 做 RAG 知识库匹配
       ragQuery: greeting,
       priority: 'low',
       width: config.comfyui.momentsWidth,
       height: config.comfyui.momentsHeight,
       ...loraOpts,
       characterLoraActors,       // 传入主角色与交叉角色 LoRA actor 列表
     });
     ```

3. **异步 `image_tasks` 生命周期与防外键污染（新增 `proactive_image_turns` 表）**：
   - 在 `agent-core/src/db/index.js` 新增表（不外键挂死 `messages`）：
     ```sql
     CREATE TABLE IF NOT EXISTS proactive_image_turns (
       raw_id INTEGER PRIMARY KEY,
       conversation_id TEXT NOT NULL,
       scene TEXT NOT NULL,
       task_id INTEGER NOT NULL,
       message_id INTEGER NOT NULL,
       snapshot_json TEXT NOT NULL
     );
     ```
   - 落库与推送顺序（**关键改造：先文后图、零阻塞**）：
     1. 同一 DB 事务内：`INSERT raw_messages`（**写入干净的纯对话文本，绝不在生图前往 `content` 后拼 JSON**）→ 分句 `INSERT messages`（`is_proactive = 1`，带 `parseEmojiText` 解析出的表情包 `images`）→ 记录未读（见 M4）。
     2. 若本轮需配图：创建 `image_tasks(conversation_id, prompt_original='', prompt_refined='', status='pending')`（**`source_msg_id` 保持 `NULL`**，避免后续 `DELETE /messages` 触发 FK 失败）并插入 `proactive_image_turns`（将冻结的 `character`、`crossCharacters`、`imageConfig`、`msgs`、`lorebook` 存进 `snapshot_json`）。
     3. **立刻释放调度器锁并立刻调用 `broadcastProactiveMessage(...)`**（此时 `images: []`，并可附带 `image_task_id: taskId`）。
     4. 触发 `setImmediate` 后台任务执行异步生图，并复用 `privateChatImage` 通道广播：
        - 触发 `private_chat_image` (`event: 'generate_start'`, `characterId`, `taskId`, `messageId`, `userRawId: null`)；
        - 过程中推 `generate_progress` / `generate_retrying`；
        - 成功后保存图片到 `data/images/chat/`，更新 `messages.images`（注意：若该分句原本已有表情包图片，应与 `emoji` URL 合并数组而不是直接覆盖丢掉表情包！）、更新 `raw_messages.prompt = refinedPrompt`（不污染 `raw_messages.content`）、更新 `image_tasks(status='done', ...)`，推 `generate_done`；
        - 失败则更新 `image_tasks(status='failed', error_message=...)`，推 `generate_error`。
   - **查询、重试与清理联动（[`routes/chat.js`](../agent-core/src/routes/chat.js)）**：
     - `GET /api/characters/:id/messages` 的 `imageTasks` 查询同时合并 `private_chat_image_turns` 与 `proactive_image_turns`（未完成的 `t.status != 'done'` 返回 `user_raw_id: null`）；
     - `privateImageNotifier(characterId)` 与 `POST /api/characters/:id/image-tasks/:taskId/retry` 在 `private_chat_image_turns` 未命中时回退查 `proactive_image_turns` 复用同一重试逻辑；
     - `DELETE /api/characters/:id/messages`、`DELETE /api/characters/:id/messages/last-round`、`DELETE /api/characters/:id` 同步删除 `proactive_image_turns` 相关行。

---

### M4：未读状态统一、回复猜想与前端交互闭环

#### 4.1 未读红点与跨页一致性（[`notifications.js`](../agent-core/src/routes/notifications.js) + `proactiveChatScheduler.js` + [`eventScheduler.js`](../agent-core/src/services/eventScheduler.js)）
1. 在写入主动聊天消息的事务中，同步调用 `recordUnreadPrivateReply(db, character.id, rawId)`，将主动消息纳入与后台延迟回复统一的未读 `raw_id` 追踪。
2. 优化 `GET /api/notifications/unread` 的主动消息查询：增加约束“该主动消息之后**不存在**更新的 `role = 'user'` 消息”，从根本上消除“用户已聊过天但因标记请求丢失导致老红点复活”的问题。
3. 标记已读 `POST /api/notifications/mark-read/:characterId` 与 `POST /api/notifications/private-chat/:characterId/read` 联动：前端进入聊天时同时清除两处状态，刷新不回退。

#### 4.2 主动消息异步生成回复猜想（`services/privateChatGuesses.js`）
1. 从 `routes/chat.js` 提取 `generateReplyGuesses(conversationId, character)` 至 `services/privateChatGuesses.js`（思考强度沿用 **`low`** 或 **`off`**，与原注释“独立轻量 LLM 调用、不影响主回复”一致；若遵循 `AGENTS.md` L179 高并发轻量抽取/JSON 动作规范，可标注 `thinkingEffort: 'off'`，并在调用处注明理由：预测用户短回复为高并发极简 JSON，不需要推理链）。
2. 在 `proactiveChatScheduler` 落库主动消息后、且 `config.features.replyGuesses` 开启时，异步发起一次 `generateReplyGuesses` 写入 `private_chat_guesses`，并通过 `broadcast('private_chat_aux', { event: 'guesses', characterId, source_raw_id: rawId, ...guesses })` 推送给前端。

#### 4.3 前端 store 与组件适配（[`web-ui/src/stores/chat.js`](../web-ui/src/stores/chat.js) + [`web-ui/src/App.vue`](../web-ui/src/App.vue)）
1. **`handleProactiveMessage(data)`（`web-ui/src/stores/chat.js`）**：
   - 若 `activeCharId.value === charId`：
     - **流式并发缓冲/去重**：以 `data.raw_id` 与 `data.msg_ids` 检查 `messages.value` 是否已存在，防止与 `connected -> loadMessages` 重复；
     - **清空旧猜想**：`setGuesses(null)`，避免展示上一段历史对话的猜想按钮；
     - 插入分段气泡（支持 `speakers` 为 `narrator` 时依赖 `displayMessages` 过滤与语音自动播放令牌 `chatSpeechAutoPlay`），若 `data.images?.length` 非空（如历史兼容/降级直出图）照旧插入 `image_gen` 气泡；若图片走异步 `image_tasks`，后续由 `private_chat_image` 的 `applyImageEvent` 自动通过 `sourceMsgId === d.messageId` 锚定插入到主动文本气泡正下方。
2. **`private_chat_aux` 监听适配（`web-ui/src/stores/chat.js` L170-180）**：
   - 对 `d.event === 'guesses'`，除原有的 `matchesTurn` 外，支持 `d.source_raw_id && messages.value.at(-1)?.raw_id === d.source_raw_id`，让主动消息生成的猜想能实时显示在 `ChatView` 与 Galgame 舞台选项中。
3. **`App.vue` 音效与死代码清理（`web-ui/src/App.vue`）**：
   - L276 提示音判断改为 `if (data.character_id !== chat.activeCharId || document.hidden)`（切到后台标签页时当前角色发主动消息也响铃）。
   - 删除无任何模板引用的 `forceProactive` 导入及 `forceLoading`、`forceResult`、`onForceProactive` 死代码（保留后端 `/api/notifications/force-proactive` 供调试接口调用）。

---

### M5：设置页频率交互对齐（遵循 `docs/design-system.md`）

1. **后端配置接口兼容（[`routes/config.js`](../agent-core/src/routes/config.js)）**：
   - `PUT /api/config/proactive-freq` 接受 `{ value, mode }`（`mode` 为 `'smart' | 'interval'`，未传 `mode` 时：`value <= 0` 关闭，其余兼容处理为 `'interval'` 或保持向后兼容规则），并调用 `restartProactiveFreq()`。
   - `GET /api/config` 返回 `features.proactiveChatMode`。
2. **前端设置页对齐朋友圈交互（[`web-ui/src/views/SettingsView.vue`](../web-ui/src/views/SettingsView.vue#L712-L725)）**：
   - 将原抽象的 `0~1` 步长 `0.1` 滑块替换为与同卡片「朋友圈发帖频率」一致的清晰步进档位（如 `PROACTIVE_FREQ_STEPS`：`关闭 / 24 小时 / 12 小时 / 8 小时 / 4 小时 / 2 小时 / 1 小时 / 30 分钟 / 15 分钟 / 智能（推荐）`）：
     - 选「智能（推荐）」时，`mode = 'smart'`，文案明确提示“按好感度、情绪与互动间隔自动调整节奏”；
     - 选具体时长时，`mode = 'interval'`，文案提示“全局约每 X 发起一次主动对话（仅清醒且空闲角色）”；
     - 选「关闭」时暂停自动主动聊天。
   - 样式严格复用当前设置页 `.toggle-row.freq-row` / `.freq-control` 或现有 Linshe 表单控件，**不引入新视觉风格、不写裸 `<button>` / `<select>`**，切档反馈复用全局 `toast` 与 300ms 过渡约定。

---

## 四、建议分阶段执行顺序（给 Astra 的任务拆解）

为降低单次变更风险，建议按以下 4 个阶段分步提交（每个阶段独立可验证、按功能分 commit）：

| 阶段 | 核心范围 | 涉及主要文件 | 完成标志 |
| --- | --- | --- | --- |
| **Phase 1：调度止血与防打断** | 抽出 `proactiveTiming.js` / `proactiveIntervalScheduler.js` / `proactiveEligibility.js` / `proactiveScoring.js`；移除 Line B/C 并行冲突；修复 `seedData.js` 默认频度；加入 `reply_queue`、`activeChat`、2 分钟防打断、`temporary_wake_until`、新建角色开关约束与错误退避 | `proactiveChatScheduler.js`、`proactive/*`、`routes/characters.js`、`config.js`、`db/settings.js`、`db/seedData.js` | 调度不再每 8 分钟轰炸；角色忙碌待回复/流式中/睡眠中绝不插嘴；坏数据不死循环 |
| **Phase 2：上下文与动机重构** | 抽离 `privateChatContextBuilder.js`；重写 `proactiveGreeting.js` 对齐 `buildChatContext` + `getSplitHistory` + 高缓存边界 + `fast` 路由 + `thinkingEffort: 'low'` + 表情包 + 生态上下文；重构 `proactiveMotives.js`（去重、时段、低好感、天气/奇遇加权、区分上条发言角色） | `privateChatContextBuilder.js`、`routes/chat.js`、`proactive/proactiveGreeting.js`、`proactive/proactiveMotives.js` | 高缓存前缀在同角色跨调用稳定；表情包正常解析；低好感/深夜/连续未回不再人设错乱 |
| **Phase 3：配图异步化与管线修复** | 新增 `proactive_image_turns` 迁移；抽离 `privateChatImageBuilder.js`；修复 `scene: 'moments'` + `characterPersona` + 交叉参考 + 世界书 + `imageGenMode`；先推文字后后台 `image_tasks` 生图并支持气泡进度与失败重试；清理对话同步删绑定表 | `db/index.js`、`privateChatImageBuilder.js`、`proactive/proactiveImageService.js`、`routes/chat.js`、`routes/characters.js` | 文字毫秒级推送不受 ComfyUI 阻塞；配图遵循全局 LoRA 与工作流选择；清空/撤回聊天无 FK 报错；失败图可重试 |
| **Phase 4：闭环、未读与设置对齐** | 抽离 `privateChatGuesses.js`；主动消息后异步推 `guesses`；统一未读查询与 `recordUnreadPrivateReply`；修复前端去重/清旧猜想/后台音效/清理 `App.vue` 死代码；升级 `SettingsView.vue` 主动频率档位与兼容接口 | `privateChatGuesses.js`、`routes/notifications.js`、`routes/config.js`、`eventScheduler.js`、`web-ui/src/stores/chat.js`、`App.vue`、`SettingsView.vue` | 收到主动消息即带猜想回复；刷新/重连无重复气泡；设置页可直观切换智能节奏与固定档位 |

---

## 五、最小必要验证清单（遵循 `AGENTS.md` 测试与清理规范）

验证结束后删除所有临时验证脚本，仅保留仓库原有测试或明确归属的模块单测：

1. **Phase 1 验证**：
   - 验证候选过滤 SQL 与资格函数：`reply_queue` 为 `waiting`/`processing`、`is_sleeping = 1`、有效 `temporary_wake_until`、2 分钟内刚发消息、活跃奇遇均被正确排除；
   - 验证 `tick()` 失败时 `next_proactive_at` 被推后，且 `forceProactiveNow` 与 `tick` 对同一角色互斥。
2. **Phase 2 验证**：
   - 验证 `buildChatContext` + `prepareNarrativePrompt` 的输出：`cacheBoundary` 之前不含当前时间/动态块，历史保持原 `user/assistant` 封装；
   - 验证连续未回复 `streak >= 1` 时不再使用“承接对方刚说的话”提示；验证 `MOTIVES_*` 按时段/好感度筛选无重复与穿帮。
3. **Phase 3 验证**：
   - 验证 `generateImage` 参数显式包含 `scene: 'moments'`、`promptScene: 'proactive'`、`characterLoraActors`；验证 `imageGenMode = 'off'` 时跳过生图；
   - 验证 `proactive_image_turns` 绑定下执行 `DELETE /api/characters/:id/messages` 与 `last-round` 不触发 SQLite `FOREIGN KEY constraint failed`；
   - 验证 `raw_messages.content` 在生图失败时保持纯对话文本无脏 JSON。
4. **Phase 4 验证**：
   - 运行后端既有测试 `npm test`（`agent-core`）及前端语法检查/构建 `npm run build` / `npm run lint`（`web-ui`），确认无破坏性引入；
   - 手动端到端回归：触发主动聊天（无图 + 有图）→ 确认文字即时上屏、图片进度条加载完成（及断连失败可重试）、猜想胶囊出现、切角色/刷新未读红点与清空/撤回均正常。
