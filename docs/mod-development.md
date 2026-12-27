# 邻舍.EXE MOD 开发指南

适用范围为 **4.9.0 基线上的 Mod 分支 · GitHub 工坊版（V5）**。包协议仍为 `apiVersion: 1`。原版 4.9.0、早期 API 1 宿主和当前分支的功能有差异。先确认前后端配套，从「设置」第一张卡片进入「Mod 管理」，可在「已安装」查看和启停内容包与代码扩展，在「市场」浏览社区发布的 Mod。右上角「⋯」打开「更多操作」。本版不对接小镇玩法、游戏和跑团内部逻辑。

**先找要改的那一步。** 例如「让角色在下雨时提一句带伞」可用内容包。「根据本轮状态决定是否提醒」用 `chat.prompt`。「回复保存后记一次」监听 `chat.saved`。「让用户自己选一句放进草稿」把组件挂在 `chat.private`。它们发生在四个不同的位置。

[按需求找入口](#按需求找入口) · [本地开发与直接分享](#本地开发与直接分享) · [动手开发](#写一个能跑的模块) · [注入点总表](#注入点总表) · [导航和排序](#导航和排序) · [扩展其他-mod](#扩展其他-mod) · [构建与验证](#构建与验证) · [发布到 GitHub](#发布到-github) · [边界与迁移](#边界与迁移)

## 按需求找入口

| 想实现的效果 | 首选入口 | 能影响的范围 |
| --- | --- | --- |
| 改主题色、对话文字颜色、衣服标签或照相馆背景 | 内容包 `patches` 和 `contributes` | 可列举的颜色、分类、条目和字段。支持冲突选源 |
| 借关键词补剧情背景、私聊或群聊补一句提示 | `lorebook.entries`、`chat.prompts` | 命中的世界书和本轮提示，受开关与预算约束 |
| 按角色调整记忆窗口、分句、草稿和时间显示 | `chat.omit`、`chat.split`、`chat.restoreDraft`、`chat.timeOffset` | 历史读取、回复分段、特定失败恢复或前端标签，各自独立 |
| 改朋友圈评论的记忆召回 | `moments.recall` | 指定角色的评论或回复召回策略 |
| 加角色详情控件、场景立绘槽、表情联动 | `character`、`standing.scenes`、`standing.expression` | 详情面板、场景列表、已存在的表情键 |
| 改当前穿搭、场景时钟、日程与睡眠判断 | `outfit.active`、`scene.time`、`schedule.activity` | 已接入这些服务的读取链路 |
| 预设照相馆尺寸、写入当前穿搭草稿 | `studio.frame`、`studio` | 初始值、当前槽位的显式操作 |
| 改正负提示词、角色 LoRA 或 ComfyUI 工作流 | `image.prompt`、`image.loras`、`image.workflow` | 当前生图请求，按供应商和场景判断 |
| 用自己的提示词主动生成文本 | `api.llm.generate`、`api.llm.quota` | 每个扩展单独选择模型配置、控制额度和取消 |
| 读取角色、玩家、历史、记忆、情绪和开关 | `api.read` | 后端只读快照，字段见 SDK |
| 让角色在聊天、日程、朋友圈和奇遇中带上 Mod 状态 | `api.context.register` | 人设、记忆和情绪独立预算，沿用原卡 |
| 申请写回人设或记忆、请求主动聊天 | `api.actions` | 写回逐条确认，主动聊天受原生调度约束 |
| 对照助手草稿和保存正文 | `chat.draft`、`chat.final` | 用会话和回合标识关联，事件只读 |
| 替换部分模型输入或文本输出、整理 JSON、记录用量 | `llm.request`、`llm.reply`、`llm.delta`、`llm.json`、`llm.usage` | 统一模型客户端中接入的调用，流、同步、工具协议各有边界 |
| 在聊天输入框附近、设置页或朋友圈加操作 | `api.mount` 或 `api.page` 快捷入口 | 现有面板旁的一个 Vue 组件，或弹窗中的独立页 |
| 加一个与相册平级的大模块，再让别的 Mod 给它加页签 | `api.navbar.add`、`api.navbar.addSection` | 一级导航、独立路由、一个层级的子页 |
| 写一个可以继续安装插件的 Mod | `api.outlet`、`api.hook`、`api.provide` | 显式开放的界面、处理链和数据查询 |
| 生成另一份内容包供人预览 | QuickJS 工具 `draft` | 受限创作工具。确认后才安装内容草稿 |
| 改尚未接入的原生控件、替换内部控制流 | 先找最小共用接口，再评估源码包 | 直接改源码需要复核、重新构建和独立回退 |

**四种交付方式**

- **内容包**只有 `mod.json`。不执行脚本。固定条目和明确字段优先选它，参考[内容作者手册](./mods.md)。
- **代码扩展**由 `extension.json` 和 `client.mjs`、`server.mjs` 中的至少一项组成。可附 `style.css` 和 `LICENSE`。客户端跑 Vue，后端跑 Node。两端拥有所在进程的实际权限。试装台隔离存档，无法隔离恶意程序。请先审查源码和打包结果，再确认安装。详见[全栈接口手册](./mod-extensions.md)。
- **受限工具**用 `tool.json` 和 `index.js`，通过本机参数单独登记。只接收声明的有限输入，适合做配色或内容生成器。详见[工具手册](./mod-tools.md)。
- **源码包**记录指定文件的改动，交给 Agent 在干净副本做三方复核和组装。它没有运行时开关。完整步骤见[本地改版迁移指南](./local-changes-to-mod.md)。

## 模型与角色扩展

在「已安装」打开带后端程序的 Mod，点「模型与写回」。这里可选择跟随宿主或单独指定设置中保存的模型配置、设置每日调用上限和每轮附加层预算、允许请求主动聊天，也能查看待确认的写回和回退记录。模型额度默认 0，主动聊天默认关闭。设置按包 ID 和代码摘要核对，代码变更后重新检查设置。全信任 Node 与 Vue 程序仍拥有所在进程的权限，额度和确认流程只约束下面的 SDK 路径。

后端在 `activate(api)` 注册处理点。前端通过本包 RPC 请求结果，避免把完整人设、历史、密钥或原始模型请求传给浏览器。旧版宿主先检查方法是否存在。试装台支持附加层与模拟回复事件，省略 `api.llm`、`api.read` 和 `api.actions`，不会向外部模型发请求。

### 一个按角色保存状态的后端

```js
export function activate(api) {
  api.context?.register({
    kind: 'memory', budget: 128,
    features: ['private.reply', 'private.greeting', 'moments.post', 'schedule.generate', 'events.create'],
  }, ({ characterId }) => {
    if (characterId) return api.store.get('note.' + characterId, '')
  })
  api.rpc('remember', ({ characterId, text }) => {
    if (!api.read?.character(characterId) || typeof text !== 'string' || text.length > 60) throw Error('请检查角色和文字')
    const key = 'note.' + characterId
    if (text.trim()) api.store.set(key, text.trim())
    else api.store.delete(key)
  })
  api.rpc('suggest', async ({ prompt }) => {
    if (!api.llm || !api.llm.quota().dailyLimit) return { disabled: true }
    // 默认 low。单轮短文本建议优先响应速度，遵守所选配置的思考开关。
    const result = await api.llm.generate({ featureId: 'suggest', prompt, timeout: 30000, maxTokens: 256 })
    return { text: result.content, usage: result.usage }
  })
}
```

**模型调用。** `featureId` 用 1–64 个英文字母、数字、点、下划线或短横线，首字符用字母或数字。宿主事件带 `mod.<包 ID>.<功能名>`。可传任意非空文本 `prompt`，或 1–128 条纯文本 `messages`，两者选一。消息保留调用方顺序，角色限 system、user、assistant，最后一条为 user，合计最多 64000 字。原样任务不自动拼入世界书、人设、聊天历史或工具。需要创作上下文时由作者按授权范围选取，固定规则在前，动态任务放在最后。保留默认 low，适合短文本任务。

返回 `{ content, finishReason, featureId, usage }`。用量含 `promptTokens/completionTokens/reasoningTokens`，供应商未提供的项为 `null`。温度默认 0.7，范围 0–2。输出默认 1024，允许 1–4096 token，受模型配置上限约束。超时默认 60000 毫秒，范围 1–180000，包含排队。可传 `AbortSignal`，扩展停用也取消等待和在途调用。按 UTC 日、包 ID 计数，每日 0–1000 次，单包同时一个请求。进入队列前预扣一次，预扣后发生错误或取消仍计数。更换版本、清除扩展存储不会刷新当日额度。指定配置失效时报错，不转用其他账户。不自动续写或触发补正，保留统一客户端的思考字段兼容处理。收到 `llm.usage` 等事件时要排除自身调用，避免递归。

**附加层。** 每包在激活期间对 `persona`、`memory`、`emotion` 各注册一次，`features` 可选，按完整业务 ID 匹配。回调收到 `ModelContext` 副本，单角色用 `characterId`，群聊和共同生活看 `memberIds`。只同步返回一段文字或留空。异步生成提前完成并写入 `api.store`。每层 `budget` 默认 256，范围 1–1024，包含小标题与换行。每包每次请求默认共用 512，用户可设 0–1024，所有包合计最多 2048 估算 token。按加载与注册顺序整块取舍。关闭原生记忆或情绪后对应层跳过。停用扩展停止注入，保留存储，可按键删除或停用后清空。

附加层在世界书、预设组装后和 `llm.request` 前生效，写入最后一条 user 的动态区末尾或任务开头。原有角色顺序、稳定前缀、附件及工具配对保留。启用世界书时还按实际组装后的文本估算剩余空间，保留原有回复预算。同一业务回合使用同一份附加内容，工具续轮不会反复累加。接入范围如下。

| 场景 | 可筛选的业务 ID |
| --- | --- |
| 私聊、主动聊天、延迟回复 | `private.reply`、`private.greeting`、`private.delayed` |
| 群聊 | `group.reply`、`group.lull`、`group.opening`、`group.idle` |
| 朋友圈 | `moments.post`、`moments.appointmentPost`、`moments.userPostComment`、`moments.reply`、`moments.friendFirst`、`moments.authorReply`、`moments.friendContinue` |
| 日程、生活轨迹 | `schedule.generate`、`schedule.update`、`schedule.cohabitation`、`schedule.lifeOutcome`、`schedule.lifeJournal`、`schedule.peek`（日程与轨迹拍照） |
| 奇遇 | `events.create`、`events.branch`、`events.finish`、`events.expire`、`events.contact` |
| 日记 | `diary.draft`、`diary.write` |

没有角色作用域的请求不触发附加层。小镇、游戏和跑团沿用原边界。无需在 `llm.request` 再次拼接同一内容。

### 变更申请与回退

以下调用放在用户触发的后端 RPC 内。人设写回提交完整正文和读到的版本。记忆新增提交正文和标签，更新另带原 `memoryId` 和 `version`。返回票号后用 `api.actions.status(ticket)` 查询。前端只显示必要状态，提醒用户在「模型与写回 → 待确认」查看详情。

```js
const card = api.read.character(characterId)
if (!card) throw Error('角色已移除')
const ticket = api.actions.propose({
  kind: 'persona', characterId, version: card.version, text: editedPrompt, reason: '保存你刚修改的人设',
})
const memoryTicket = api.actions.propose({
  kind: 'memory', characterId, text: '约好周六去看展', tags: ['周六', '看展'], type: 'event',
  subject: 'relationship', reason: '将双方确认的约定加入长期记忆',
})
```

每包最多 10 条待确认申请，30 分钟到期，停用或重启失效。状态为 `pending`、`applied`、`reverted` 或 `closed`（拒绝、过期、未知）。人设最多 64000 字，记忆最多 2000 字，原因最多 300 字。用户核对前后内容后逐条批准或拒绝。「回退」列出最近 20 条尚未回退的记录。确认与回退都会校验当前内容，冲突时停止，重新读取后再申请。人设回退恢复原卡及短人设，无法撤回已经发生的日程重排、模型消耗或外部动作。记忆沿用原生校验、版本演化和索引任务。扩展停用后仍可在已安装详情中回退，卸载前先处理所需记录。

## 本地开发与直接分享

**把本地 Mod 放进项目或离线工具箱根目录下的 `mods/local/`，重新打开「设置 → Mod 管理 → 已安装」就能看到。** 目录不存在时自行创建。卡片会标注「本地开发」，无需先打包、导入或发布到市场。页面已打开时刷新浏览器即可。列表里已有本地项目时，也可以点「刷新本地 Mod」。

| 开发产物 | 在项目根目录下的位置 | 点「导出」得到的文件内容 |
| --- | --- | --- |
| 内容包 | `mods/local/<目录名>/mod.json` 或 `mods/local/<包名>.json` | 一份 `mod.json` |
| 可独立运行的代码扩展 | `mods/local/<目录名>/extension.json` 与同级入口文件 | 清单、`client.mjs` 与 `server.mjs` 中至少一项，以及存在的 `style.css` 和 `LICENSE` |
| 已构建的单个 Mod | `mods/local/<包名>.zip` | 校验后按上面对应格式重新打包 |

只扫描第一层，每种类型的同一个 ID 只放一份。使用 Vue 单文件组件、相对导入或其他需要编译的源码时，把源码放在目录外，按[构建与验证](#构建与验证)生成独立 ZIP 放进来。目录中的其他源码、图片和配置文件不会自动打包。组合包和私人备份请走「导入 Mod」。

**修改文件，刷新调试**

1. 第一次在「已安装」打开开关。含代码的 Mod 先核对功能、权限和文件，再点「确认启用」。这会记住当前项目的位置和 ID。请只在自己控制的开发目录下使用，后续同一项目的代码改动会随刷新运行。
2. 直接保存文件，点「刷新本地 Mod」或刷新浏览器。用编译产物调试时，先重新构建并替换原位置的文件。保持目录名或文件名、包类型和 ID 不变，调试期间无需改版本号。已启用的 Mod 自动重新加载，停用的保持停用。列表中同类型、同 ID 只显示一张卡片，原有顺序和仍适用的词条设置继续保留。
3. 若已有同 ID 的普通安装、旧版留下的副本或换过目录，请在同一张卡片点「使用本地版」，核对后切换。单靠同名或同 ID 不会接管已安装的程序。命令行固定的扩展需要先从启动参数移除。
4. 清单校验失败时，展开列表上方的刷新提示，修正文件再刷新。程序启动失败时检查详情与本机日志。移走文件不会自动卸载已保存的内容，卸载也不会删除开发文件。要彻底移除，请移走文件并卸载该项。

**发布后继续在本地开发**

作者的工作目录和下载者的安装来源各自独立。同一个 Mod 可以同时处于「本地开发」和「已发布」状态。

| 使用者 | 首次使用 | 后续更新 |
| --- | --- | --- |
| 作者 | 在 `mods/local/` 中调试，从详情点「发布 Mod」复制提示词，按[发布步骤](#发布到-github)上传 | 继续改原文件并刷新。准备好后递增版本，点「发布更新」，提交到原仓库 |
| 市场或 GitHub 链接安装者 | 获得该次提交的公开版本，详情记录仓库和提交 | 点「检查更新」，预览并确认安装作者再次发布的版本 |
| 手动导入 ZIP 的人 | 获得发送者打包时的内容 | 重新导入新版 ZIP。独立 ZIP 不附带可验证的 GitHub 安装来源 |

本机发布记录只用于显示最近核对的仓库和版本。内容一致时显示「已发布」，修改后显示「未发布改动」。刷新、本地 Git 提交和导出都不会上传文件，也不会影响下载者。作者无需从市场再安装自己的作品。

**直接分享给朋友**

在「已安装」点卡片上的「导出」，或在详情中点「导出 ZIP」，把下载的 `<Mod ID>.zip` 直接发给对方。对方在「导入 Mod」选择 ZIP，预览后安装即可，全程无需 GitHub。即使从未启用过本地 Mod，也可以直接导出。

单包保留依赖声明，不内嵌前置 Mod。请一并提供前置包，或将已安装的多个包通过「更多操作 → 导出与备份 → 分享 Mod」组合导出。单包不带本机开关、授权、存档和个人偏好。分享前仍要检查写在正文或程序里的私人信息和密钥。要让其他人在市场搜到作品，再按[发布到 GitHub](#发布到-github)操作。

## 写一个能跑的模块

目标是把「随手记」放在相册后面。点一下按钮，计数保存在本机。全程无需调用模型。在 `mods/local/` 下新建目录 `local.counter`，把下面三个文件直接放在里面。使用 Node.js 22.16 或更新的 22.x，在带 Mod 支持的项目根目录或解压后的离线工具箱运行命令。

**`mods/local/local.counter/extension.json`**

```json
{
  "id": "local.counter",
  "name": "随手记",
  "description": "试验独立导航、RPC 和本机计数。",
  "type": "extension",
  "version": "1.0.0",
  "apiVersion": 1,
  "backupKeys": ["count"]
}
```

**`mods/local/local.counter/server.mjs`**

```js
export function activate(api) {
  api.rpc('count', (input = {}) => {
    const value = api.store.get('count', 0)
    if (!Number.isSafeInteger(value) || value < 0) throw Error('请核对计数')
    if (input?.increment !== true || value === Number.MAX_SAFE_INTEGER) return value
    api.store.set('count', value + 1)
    return value + 1
  })
}
```

**`mods/local/local.counter/client.mjs`**

```js
export function activate(api) {
  const { h, ref, onMounted } = api.vue
  const Counter = {
    props: ['context'],
    setup() {
      const count = ref(0), busy = ref(false), error = ref('')
      async function refresh(increment) {
        if (busy.value) return
        busy.value = true
        try {
          count.value = await api.rpc('count', { increment })
          error.value = ''
        } catch {
          if (!api.signal.aborted) error.value = '无法读取计数，请检查扩展状态。'
        } finally { busy.value = false }
      }
      onMounted(() => refresh(false))
      return () => h('section', { class: 'card', style: { padding: '20px' } }, [
        h('p', error.value || '已记录 ' + count.value + ' 次'),
        h(api.ui.Button, {
          disabled: busy.value, onClick: () => refresh(true)
        }, () => '记一次')
      ])
    }
  }
  if (api.navbar?.add) {
    api.navbar.add({ id: 'notes', title: '随手记', icon: 'note', component: Counter, after: 'gallery' })
  } else {
    api.page('notes', '随手记', Counter, ['sidebar'])
  }
}
```

```powershell
node agent-core/scripts/mod.mjs sandbox
```

1. 打开终端打印的本机地址。在「已安装」找到标有「本地开发」的「随手记」，点卡片查看功能、权限与文件。
2. 核对源码后点「启用」，检查版本和权限，点「确认启用」。
3. 点「随手记 → 记一次」，刷新后仍显示 1。停用后导航消失，重启扩展仍能读到计数。试装台关闭进程后会清空数据库，保留数据要先做私人备份。
4. 点卡片上的「导出」，把下载的 `local.counter.zip` 发给测试者。开发自己的作品时请换用独立 ID，后续更新保留 ID 并递增版本。

## 注入点总表

**找宿主接口**　先在[需求对照表](#按需求找入口)确定要改的是哪一步，再搜索接口名或功能关键词。下面每条记录都给出生效位置、可改的值、边界和源码路径。例如搜索「照相馆 画幅」可找到初始画幅过滤器 `studio.frame` 和当前页面的操作入口 `studio`。

**找其他 Mod 开放的接口**　先确认对方的包 ID、版本和运行端，再按[跨 Mod 接入示例](#核对其他-mod-开放的接口)核对输入、返回值和停用时的表现。其他作者定义的接口随包变化，以下总表只列宿主提供的能力。

命令行查询支持多个关键词同时匹配，完整接口名优先。输出 JSON 中的 `line` 对应同版 `docs/mod-development.md` 的行号，`source` 是相对项目根目录的源码路径。离线工具箱带指南、类型声明和 `points.json`。查询只读，不加载已安装的 Mod。

```powershell
node agent-core/scripts/mod.mjs points
node agent-core/scripts/mod.mjs points 草稿
node agent-core/scripts/mod.mjs points 照相馆 画幅
node agent-core/scripts/mod.mjs points chat.prompt
node agent-core/scripts/mod.mjs targets
node agent-core/scripts/mod.mjs schema
```

`points` 查当前分支预留的接口。`targets` 查原版资源 ID、分类和可覆盖的主题变量。本版原始目录有 37 个可覆盖颜色变量、9 类 993 条衣库记录、16 类 323 条背景记录。`schema` 给出内容包的 JSON Schema。要看本机实际运行的 Mod 还开放了什么，在「已安装」点开对应扩展，展开「来源与接口」。后文以 [SDK 声明](../mods/sdk/extensions.d.ts) 中的类型名表示复杂参数。

### 内容贡献

把下面五种键写在 `mod.json` 的 `contributes` 对象内，值都是数组。完整的文件格式见[内容包写法](./mods.md#写第一个内容包)。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `chat.prompts` | 私聊、群聊的用户回合，生成本轮对话参考前 | 每项填 `id/channel/text`，可选 `keys/hours`。按输入字面命中和小时追加提示 | 每包 24 项，每条 360 字。所有包共享每轮 8 条、720 字预算。主动发言不套用 | `agent-core/src/mods/prompts.js` |
| `lorebook.entries` | 有世界书接入的场景，合并本轮虚拟词条时 | 每项填 `id/key/content`，可选 `order/comment`，可按世界观绑定 | 每包 48 项。遵从用户关闭和已有条目，跳过冲突 ID，不写回原书，无宏或递归 | `agent-core/src/mods/lore.js`、`agent-core/src/services/lorebook/runtime.js` |
| `clothing.categories` | 构建衣库分类目录时 | 追加 `value/label`，可供本包和声明依赖的包引用 | 每包 24 项，含原版共 64 类。同值不同显示名需解决冲突 | `agent-core/src/mods/resolver.js` |
| `clothing.entries` | 角色和照相馆读取衣库时 | 增加 `tag/label/description/categories`，可带子类和搜索别名 | 每包 256 项。标签全局唯一。加入目录后仍由用户选择穿搭 | `agent-core/src/services/clothingLibrary.js` |
| `studio.backgrounds` | 照相馆读取背景目录时 | 在已有分类下加 `id/category/label/description/prompt`，提示词用英文单行 | 每包 48 项，完整 ID 为 `mod.包ID.局部ID`。仅新增背景选项 | `agent-core/src/services/photoStudioBackgrounds.js` |

### 内容补丁

以下目标写在顶层 `patches` 数组里，每包最多 256 项。同包内一个目标字段只写一次。编辑其他内容包增加的条目要声明必需依赖。字段名和资源拼写以 `targets` 与 `schema` 为准。

```json
{
  "id": "local.blue",
  "name": "蓝色强调",
  "type": "content",
  "version": "1.0.0",
  "apiVersion": 1,
  "patches": [
    { "target": "theme.warm", "field": "--accent", "op": "replace", "value": "#346D83" }
  ]
}
```

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `theme.warm` | 切到暖色主题或内容组合刷新时 | 覆盖许可列表中的颜色变量，例如 `--accent`、`--dialogue-ink` | 仅 `#RRGGBB`。不能用内容清单写入 CSS 或脚本 | `agent-core/src/mods/schema.js`、`web-ui/src/theme.js` |
| `theme.dark` | 暗夜主题加载时 | 同一套允许的颜色变量，在暗夜主题单独指定 | 养成同时检查背景、文字、焦点与悬停对比度的习惯 | `web-ui/src/theme.js` |
| `clothing.<tag>` | 衣服条目合并时 | 替换 `label/description/aliases/categories/subcategories` | 数组为整字段替换，不能借此重命名标签 | `agent-core/src/mods/resolver.js` |
| `catalog.clothing` | 衣库分类排序时 | 替换 `order`，值为分类标识数组 | 未列出的分类保持原先相对顺序 | `agent-core/src/mods/resolver.js` |
| `background.<id>` | 照相馆背景目录合并时 | 替换 `label/description/prompt` | 用完整背景 ID，不能用此入口改图片文件 | `agent-core/src/mods/schema.js`、`agent-core/src/mods/resolver.js` |

### 前端挂载

在 `client.mjs` 的 `activate(api)` 中调用 `api.mount('位置', Component)`。同一个扩展每个位置注册一个根组件。组件声明 `props: ['context']`。宿主可能随着切换角色或页面卸载它，持续状态放在该扩展的激活作用域或后端。多家组件按实际执行顺序并列。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `app` | 正式应用常规页面外层 | 读取 `context.path`，放全局浮层或辅助入口 | 独立立绘页和范围外页面跳过。避免全屏拦截和全局键盘冲突 | `web-ui/src/AppRoot.vue` |
| `settings` | 主程序设置页 | 增加扩展偏好、管理卡或操作 | 在「Mod 管理」首卡之后，无选中角色参数。Mod 管理页另有工作区 | `web-ui/src/views/SettingsView.vue` |
| `workspace` | 「已安装」中的扩展详情 | 用 `context.sandbox` 区分试装与正式环境，提供小型控制面板 | 只在自己的详情窗口挂载。不能作为页面常驻任务 | `web-ui/src/components/mods/ModCodePanel.vue` |
| `character` | 常规角色详情 | 读取 `characterId/character`，添加角色级设置、资料或动作 | 需要有效角色，特殊资料适配页跳过。直接改对象不构成保存 | `web-ui/src/components/ResidentCharacterDetailModal.vue` |
| `chat.private` | 已选角色的私聊输入区 | 读取 `characterId/character/draft`，用户点击时 `appendDraft(text)` 追加草稿 | 不自动发送，切换会话后旧操作可返回 `false`。试装台可能没有完整角色对象 | `web-ui/src/views/ChatView.vue` |
| `chat.group` | 已选群组的输入区 | 读取 `groupId/group/draft`，用 `appendDraft(text)` 追加草稿 | 不能通过此动作指定发言人或直接发送。试装台草稿最多 500 字 | `web-ui/src/views/GroupChatView.vue` |
| `moments` | 朋友圈页面 | 添加筛选入口、工具条或独立功能按钮 | 没有当前帖子或逐条评论的上下文 | `web-ui/src/views/MomentsView.vue` |
| `studio` | 照相馆当前编辑位置 | 读 `characterId/secondCharacterId/duo/slot/actorId/hasCustomOutfit/frame`。调用 `applyOutfit({customPrompt})`、`applyOutfit(null)` 或 `applyFrame(frame)` | 只改本次草稿或画幅，不启动生图。服装提示去空白后 1–4000 字，不能含汉字或三反引号。用户切槽、改值、卸载后要处理 `false` | `web-ui/src/views/PhotoStudioView.vue`、`web-ui/src/utils/modStudio.js` |

### 前端页面与导航

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `api.page` | 代码扩展详情、独立页面、可选快捷入口 | `api.page(slug, title, Component, shortcuts)`，路由为 `#/extensions/包ID/slug` | 独立打开收到 `context.query`，从上下文快捷弹窗打开才收到对应位置的数据 | `web-ui/src/stores/modCode.js`、`web-ui/src/components/mods/ModShortcuts.vue` |
| `sidebar` | 角色列表一侧的快捷链接，手机在抽屉里 | 作为 `shortcuts` 中的一项，点击打开完整页面 | 无隐式选人。与左侧主导航的一级模块分开 | `web-ui/src/components/Sidebar.vue` |
| `api.navbar.add` | 桌面主导航、手机「更多」、试装台顶部 | 注册有图标和路由的完整一级模块，返回 `包ID/slug` | 可声明相对位置、宽屏和子页权限。每个扩展的一级和子页合计最多 16 个 | `web-ui/src/components/NavBar.vue`、`web-ui/src/utils/modNavigation.js` |
| `api.navbar.addSection` | 指定扩展模块的页签栏 | 注册有独立路由的子页，选中时高亮父模块 | 自己的模块默认可加。其他作者需开放 `allowSections`，父模块缺失时隐藏。不能直接挂到原生页或子页上 | `web-ui/src/views/ModPage.vue`、`web-ui/src/stores/modNavigation.js` |
| `api.useDialog` | 组件 `setup()` 内取正式应用窗口 | `residence` 宿舍安排用 `v-model`。`expressions` 表情立绘传 `open/character`。`emoji` 表情包传 `characters`，后两者监听 `close` | 试装台和未注册窗口返回 `null`，须提供隐藏或提示 | `web-ui/src/App.vue`、`web-ui/src/stores/modCode.js` |

### 前端过滤

用 `api.filter(name, (value, context) => replacement)` 同步返回下一值。它们可能在渲染时多次触发，请把异步读取和状态写入放到过滤器外。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `chat.timeOffset` | 私聊、群聊和侧栏格式化时间标签时 | 接收总偏移毫秒和 `surface/timestamp/now`，对消息与当前时刻一起偏移 | 返回安全整数，绝对值最多 10¹³。存档时间、分组和排序保持原样 | `web-ui/src/stores/modCode.js`、`web-ui/src/components/Sidebar.vue` |
| `chat.restoreDraft` | 私聊对话模式发送失败、恢复草稿时 | 收到已发送的文字或上一步结果，以及 `current/characterId/mode`。返回字符串或 `null` 保留当前草稿 | 长度上限为原文长度和 16000 的较大值。其他聊天模式没有这个失败回调 | `web-ui/src/components/chat/GalgameDialogue.vue` |
| `studio.frame` | 照相馆读取初始尺寸或恢复会话时 | 返回 `{width,height,aspectRatio}`，上下文仅含原尺寸、比例和 `frameVersion` | 宽高 512–2048，步长 8。比例符合滑杆取整规则或 `custom`。已编辑画幅优先 | `web-ui/src/views/PhotoStudioView.vue`、`web-ui/src/utils/photoStudioDimensions.js` |

### 后端过滤

在 `server.mjs` 的 `activate(api)` 中调用 `api.filter(name, fn)`。下表按业务分组，真实顺序由调用点决定。默认值和校验集中在 `agent-core/src/mods/codeBindings.js`、`modelRecovery.js` 和各业务服务。回调收到上一步完整值和上下文的副本。没有命中时返回 `undefined`。要改动时返回完整新值，不能只改副本。返回 Promise、抛错、无法复制或校验失败会丢弃这一步，保留上一步的好值。

**聊天、记忆和角色**

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `chat.omit` | 私聊或群聊读取原始历史及滚动摘要时 | 给上一步区间数组添加 `[起始原始消息ID,结束ID]`。上下文含 `channel/conversationId` 和角色或群组 ID | 最多 512 个正整数闭区间。保留当前用户输入，相关滚动摘要会隐藏。群聊共用窗口，不删存档或长期记忆 | `agent-core/src/services/privateChatPrompt.js`、`agent-core/src/services/groupChatEngine.js` |
| `chat.prompt` | 私聊和群聊的用户回合，内容包匹配后 | 接收字符串数组。可按 `channel/text/hour/conversationId/turnId`、角色或群成员信息拼装本轮参考 | 最多 32 项，换行合并后最多 4096 字。私聊预算仍可能裁掉整块。这个点不能替换稳定人格或保证模型遵循 | `agent-core/src/mods/prompts.js`、`agent-core/src/services/privateChatPrompt.js`、`agent-core/src/services/groupChatEngine.js` |
| `chat.split` | 每次私聊或群聊创建回复分句策略时 | 按 `channel` 返回 `{softLimit,shortPauses,beforePair}`。默认依次为 20、false、false | 软上限取 4–200 的整数，另两项为布尔值。当前轮固定，影响展示分句 | `agent-core/src/services/privateChatNarration.js`、`agent-core/src/services/groupChatEngine.js` |
| `moments.recall` | 朋友圈评论、回复对单一角色召回记忆之前 | 接收 `{source,textOnly,limit,chars}` 与 `characterId`。来源选 `default/self/off`。`self` 时 `textOnly` 可限制检索文本来源 | 数量 1–5，字数 80–2400，服从记忆开关。不能任意指定别人的会话 | `agent-core/src/services/momentMemoryRecall.js` |
| `scene.time` | 读取场景日期时，包括聊天整点、活动和图像上下文 | 接收毫秒时间戳和未处理的 `context.real`。返回投影后的毫秒整数 | 1900 年初至 2200 年初之前（UTC）。可影响接入的睡眠排队判断。存档和超时仍用真实时间 | `agent-core/src/mods/codeBindings.js`、`agent-core/src/mods/sleepQueue.js` |
| `schedule.activity` | 读取角色日程缓存后，包括场景预览 | 接收活动或 `null`，上下文有 `characterId/time/hour`。能改 `activity/location/replyDelay/tags` | 返回 `null` 或完整活动。`replyDelay` 至少 −1，−1 需有效 `HH:mm` 的 `sleepEndTime` 或 `endTime`。不会改写整张日程表 | `agent-core/src/services/scheduleManager.js`、`agent-core/src/services/replyQueueScheduler.js` |
| `outfit.active` | 读取角色当前生效服饰时 | 按 `characterId/hour` 返回 `{limited,exclusive}`，可叠加限时服饰或换专属外观 | `limited` 最多 100 项。每项含 `name/description`。`exclusive` 可为 `null`。保留角色原始资料 | `agent-core/src/services/outfitService.js` |
| `standing.scenes` | 角色场景立绘槽列表拼装时 | 向额外列表加 `{key,label,description}`。键用 `mod_` 或 `custom_` 开头，再接 1–48 个字母、数字、下划线或短横线 | 额外槽合计最多 96 个，不分大小写去重。内置槽保留，停用后隐藏自定义槽并保留已有资产 | `agent-core/src/services/characterStanding.js` |
| `standing.expression` | 有可用表情映射、当前轮尚无真实贴纸时 | 读 `characterId/text/keys`，从备选键中选一个或返回 `null` | 文本片段最多 1024 字，只影响显示回退，真实贴纸优先。不生成新图或改消息 | `agent-core/src/services/standingDisplay.js` |

**生图**

上下文包括 `provider/scene/characterIds/solo/hour`，手动穿搭可能标记 `outfitLocked`。角色列表可以为空。只有 `solo === true` 且 ID 对应目标时才套用单人规则。原图沿用 `sourceWorkflow` 重绘会跳过这条加工链。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `image.prompt` | 常规提示词准备后，提交给 ComfyUI 或 NovelAI 前 | 读取并返回 `{prompt,negative}`。可按场景和供应商改正向、负向提示词 | 正向非空且最多 64000 字，负向最多 16000 字。仅本次请求 | `agent-core/src/services/imageSkill.js`、`agent-core/src/mods/codeBindings.js` |
| `image.loras` | ComfyUI 当前请求合并角色 LoRA 时 | 返回 `{path,weight?,triggerWord?}` 列表。建议遇手动穿搭锁时保留用户选择 | 最多 64 项，相对路径最多 500 字，禁止上跳，权重绝对值最多 5。全局配置仍按供应商规则处理 | `agent-core/src/mods/codeBindings.js`、`agent-core/src/services/imageSkill.js` |
| `image.workflow` | ComfyUI 组图与宿主工作流变换之后、提交重试之前 | 调整 GUI 工作流节点、参数和连线并返回完整图 | 校验非空 `nodes` 与数组 `links`，不保证节点可执行。保留元数据。NovelAI 没有此入口 | `agent-core/src/services/imageSkill.js` |

**模型调用**

统一客户端可用 `featureId` 限定业务。请求、回复及流片段带 `requestId/mode/featureId/label`，模式为 `sync/stream/agent`。已接入角色附加层的场景另带 `characterId` 或 `memberIds`，聊天可带 `conversationId/turnId`。没有这些字段时不要猜测角色。保留原有工具配对、缓存前缀和推理强度。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `llm.request` | 统一客户端开始同步、普通流或 Agent 请求时 | 返回 `{messages,temperature}`，可调整消息列表和采样温度 | 至少一条消息且每条有字符串 `role`，温度可省略或为 0–2。没有路由、密钥、推理强度和取消信号的改写参数 | `agent-core/src/llm/llm-client.js`、`agent-core/src/mods/codeBindings.js` |
| `llm.sampling` | 普通私聊或群聊回复生成供应商请求参数时 | 在对象上设置 `frequency_penalty` 或 `presence_penalty` | 仅 `private.reply/group.reply`，每项 −2 至 2。供应商需支持这些字段 | `agent-core/src/llm/llm-client.js`、`agent-core/src/mods/codeBindings.js` |
| `llm.json` | 同步 JSON 对象请求正常结束，但非空正文格式错误时 | 将已有文本整理成可以解析的 JSON 对象字符串 | 最多 1048576 字。只处理适用的无工具请求。合法 JSON 不代表业务字段齐全 | `agent-core/src/mods/modelRecovery.js` |
| `llm.recovery` | 符合条件的同步回复出现空正文伴推理消耗，或 JSON 整理失败时 | 按 `reason/isJson/maxTokens/reasoningTokens/featureId` 返回 `{retry,maxTokens}`。最多允许一次额外请求 | 默认关闭，额外请求可能计费。空回复时扩大额度至最多 8192，格式修复保持原额度。跳过工具、取消、零重试、预算限制等请求 | `agent-core/src/mods/modelRecovery.js` |
| `llm.reply` | 同步请求拿到完整字符串后 | 返回改写后的正文，原有元数据保留 | 最多 1048576 字。避免破坏结构化业务返回。此点不处理流片段 | `agent-core/src/mods/codeBindings.js` |
| `llm.delta` | 普通文本流每次产生字符串时 | 对每个字符串片段返回替换文本 | 单片最多 1048576 字。一个词可跨片，结构化 Agent 工具流跳过 | `agent-core/src/mods/codeBindings.js` |

### 后端事件

用 `api.on(name, detail => { … })` 观察。消息是副本。返回值没有改写权，宿主不会等待异步监听结束。需要去重时用会话、消息或请求标识，并处理标识缺失。不要默认记录正文、工作流、原始提示或用户私密信息。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `chat.draft` | 私聊、延迟回复、主动聊天清洗前的文本，或群聊回填完整剧本前 | 按 `featureId/conversationId/turnId` 关联助手草稿与终稿，读 `text` | 可能含控制标记。群聊分句可能已入库。失败或撤销时可以没有终稿，不代表用户编辑 | `agent-core/src/routes/chat.js`、`agent-core/src/services/groupChatEngine.js`、`agent-core/src/services/proactiveChatScheduler.js`、`agent-core/src/services/replyQueueScheduler.js` |
| `chat.final` | 对应助手正文保存成功后 | 读 `rawId/text`，群聊可带 `partial/speakerLines` | 按会话和原始消息 ID 去重，与 `chat.saved` 可对应同一条消息，不保证展示完成 | `agent-core/src/routes/chat.js`、`agent-core/src/services/groupChatEngine.js`、`agent-core/src/services/proactiveChatScheduler.js`、`agent-core/src/services/replyQueueScheduler.js` |
| `chat.saved` | 私聊或群聊写入回复后 | 读 `conversationId/rawId/text/turnId/userMessage/modBlock`。群聊另有 `partial/trigger/memberIds/speakerLines` | `modBlock` 只有参考块完整保留才非空。群聊可能是部分结果，按角色 ID 归属。此时不能阻止保存 | `agent-core/src/routes/chat.js`、`agent-core/src/services/groupChatEngine.js` |
| `standing.saved` | 角色主立绘、场景或表情立绘变更后 | 按 `characterId/slot/action` 使预览缓存失效，按需读 `previousUrl` | 删除也会通知。主立绘槽可为空，场景槽用 `scene:键名` | `agent-core/src/routes/characters.js`、`agent-core/src/services/expressionStandingService.js` |
| `image.prepared` | 已调整提示和 LoRA，工作流变换前 | 读原提示、最终提示、负面词、画师和可用的尺寸、角色 LoRA 等 | 是提交前快照。部分字段仅 ComfyUI 提供，不能由此推断已出图 | `agent-core/src/services/imageSkill.js` |
| `image.done` | 常规生图成功、不可用或失败时 | 读 `success/reason/imageCount/durationMs` 和可用的工作流模式 | 服务不可用时可直接结束，未必先有 `image.prepared`。不提供图像字节替换 | `agent-core/src/services/imageSkill.js` |
| `llm.usage` | 模型客户端收到用量或补正请求结束时 | 按功能、模式、状态记录 `promptChars/promptTokens/completionTokens/reasoningTokens` | 缺失计数为 `null`，补正可共用 `requestId`。模拟数据不能用于计费 | `agent-core/src/mods/modelRecovery.js`、`agent-core/src/llm/llm-client.js` |
| `llm.done` | 同步客户端返回或流正常读完时 | 记录 `requestId/featureId/label/mode/durationMs` | 同步路径先报告结束，再执行 `llm.reply`。不保证业务已保存或用户已看到 | `agent-core/src/mods/codeBindings.js` |
| `llm.error` | 统一调用或流读取抛错时 | 记录请求上下文、耗时、`reason` 与可选 `status` | 事件无法吞掉错误。避免把所有中止都算供应商故障 | `agent-core/src/mods/codeBindings.js` |
| `stream` | 宿主统一 SSE 总线广播时 | 读 `eventType/data`，联动刷新或计数 | 是后端广播事件，区别于 `llm.delta`。载荷因事件而异，会排除部分范围外事件 | `agent-core/src/services/unifiedStreamBus.js` |
| `extension` | 后端某扩展调用 `api.emit` 时 | 按 `source/name/detail` 处理自定义通知 | 核对来源和格式，不能视为必达或持久事务。前端不会自动收到 | `agent-core/src/mods/codeInstance.js`、`agent-core/src/mods/codeBus.js` |

### 跨 Mod 接口

每个接口以发布方完整包 ID 和本地名称定位。前后端分开注册，前端只能同步查询其他前端，后端只能同步查询其他后端。跨端使用本包 RPC。组件、回调函数和 Vue 代理不要放进查询结果或过滤器输入。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `api.provide` | 两端，扩展激活时 | 发布同步数据查询，如 `api.provide('summary', read)` | 结果用普通可复制数据。公开给同端其他扩展的字段应尽量少 | `agent-core/src/mods/codeInstance.js`、`web-ui/src/stores/modInterfaces.js` |
| `api.query` | 两端，业务运行时 | `api.query(owner, name, params)` 读指定提供方当前返回值。前端在 `computed` 内读取能跟随响应式更新 | 缺失、失败或递归时可能返回 `undefined`。初始化时其他扩展未必就绪，不能缓存对方实例 | `agent-core/src/mods/codeBus.js`、`web-ui/src/stores/modInterfaces.js` |
| `api.hook` | 两端，由本包声明并主动调用 | `api.hook(name, accepts)` 返回处理函数。在业务代码中调用 `处理函数(initial, context)` 得到最终值 | 自己负责提供有效初值。校验器同步返回严格的 `true` 才接受替换，同名递归保留输入 | `agent-core/src/shared/modHooks.js` |
| `api.extend` | 两端，参与其他 Mod 的处理链 | `api.extend(owner, name, fn)` 接收上一步和上下文，按扩展执行顺序加工 | 每包对同一个目标注册一次。提供方缺失时没有调用，不能用它接管原生过滤点 | `agent-core/src/shared/modHooks.js` |
| `api.outlet` | 前端，在自己组件树内决定摆放位置 | `api.outlet(name, version)` 返回一个 Vue 组件。传 `context` 和空状态默认插槽 | 版本默认 1，必须为正安全整数。仅渲染同版本贡献，避免同一插槽递归嵌套 | `web-ui/src/stores/modInterfaces.js` |
| `api.contribute` | 前端，其他 Mod 暴露的可视位置 | `api.contribute(owner, name, Component, {id,version})`。组件收到提供方传入的只读上下文 | 默认 `id` 为 `main`。同包同目标有多个组件时给不同 ID。停用、缺失或版本不符时不展示 | `web-ui/src/stores/modInterfaces.js`、`web-ui/src/components/mods/ModMount.vue` |
| `api.emit` | 后端，通知监听 `extension` 的扩展 | 发送 `api.emit(name, detail)`，由宿主附上来源 | 异步监听不会阻塞发送。发送者也可能订阅，避免互相重复触发 | `agent-core/src/mods/codeInstance.js` |

### 模型、只读数据与受控操作

下表均为代码扩展后端接口。API 1 的只读字段按 [SDK 声明](../mods/sdk/extensions.d.ts) 保持兼容，新增字段允许忽略。返回值为独立快照。列表以数字 ID 倒序返回，传 `{ before, limit }` 可继续读取，before 不含该 ID，limit 默认 30、范围 1–100。私聊与群聊二选一传 `characterId` 或 `groupId`。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `api.llm.generate` | 后端主动调用模型 | 传 `featureId` 和 `prompt` 或 `messages`，返回正文、结束原因、用量 | 单次文本生成，支持超时与取消，默认关闭 | `agent-core/src/mods/modelApi.js`、`agent-core/src/llm/llm-client.js` |
| `api.llm.quota` | 申请模型前 | 读取 UTC 日期、已用次数和每日上限 | 查询不会预留额度 | `agent-core/src/mods/modelApi.js` |
| `api.context.register` | 激活时注册，生成前按场景读取 | 人设、记忆、情绪按角色或成员注入动态尾部 | 各层预算独立，同步返回，超限整块跳过 | `agent-core/src/mods/contextLayers.js`、`agent-core/src/mods/codeBindings.js` |
| `api.read.characters` | 角色列表 | 分页读取名称、头像与主立绘 | 完整人设按需单独查询 | `agent-core/src/mods/readApi.js` |
| `api.read.character` | 读取角色卡 | 传角色 ID，取人设、短人设、版本与角色级开关 | 不存在返回 null | `agent-core/src/mods/readApi.js` |
| `api.read.standings` | 读取立绘 | 传角色 ID，取主图、场景、表情槽及 URL | 不触发生图或下载 | `agent-core/src/mods/readApi.js` |
| `api.read.player` | 读取玩家资料 | 取昵称、性别、外观、人设、头像与参与开关 | 不含连接参数 | `agent-core/src/mods/readApi.js` |
| `api.read.features` | 读取原生开关 | 功能布尔值、主动聊天模式与频率、发帖及奇遇频率、生图模式 | 角色级限制再查角色卡 | `agent-core/src/mods/readApi.js` |
| `api.read.history` | 私聊或群聊历史 | 按会话分页取原始消息 ID、角色、正文及时间 | 跳过空占位，和模型当轮可见窗口有别 | `agent-core/src/mods/readApi.js` |
| `api.read.memories` | 长期记忆 | 按会话分页取有效记忆、标签、重要度、memoryId 和版本 | 记忆关闭返回空数组 | `agent-core/src/mods/readApi.js` |
| `api.read.emotion` | 原生情绪 | 传角色 ID，取最近的情绪与心境快照 | 未记录或情绪关闭返回 null | `agent-core/src/mods/readApi.js` |
| `api.read.moments` | 朋友圈 | 分页取已完成动态，可按 characterId 筛选 | 含玩家帖子时作者角色 ID 可为空 | `agent-core/src/mods/readApi.js` |
| `api.read.comments` | 动态评论 | 按 postId 分页读取作者、正文和时间 | 限已完成动态 | `agent-core/src/mods/readApi.js` |
| `api.actions.propose` | 申请写回角色卡人设或长期记忆 | 提交变更与原因，返回票号 | 本机逐条确认，可拒绝或按快照回退 | `agent-core/src/mods/reviewChanges.js` |
| `api.actions.status` | 查询写回结果 | 传本包票号，返回当前状态 | 不会确认或重复写入 | `agent-core/src/mods/reviewChanges.js` |
| `api.actions.requestProactive` | 申请主动聊天 | 传角色 ID，异步返回是否实际发送 | 需单独开启。防打扰、原生开关、忙碌、冷却、未回复上限、智能到期或全局间隔均生效。返回 false 时不排队 | `agent-core/src/mods/hostServices.js`、`agent-core/src/services/proactiveChatScheduler.js` |

### 宿主服务与生命周期

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `api.rpc` | 前后端，本包内部调用 | 服务端 `api.rpc('read', handler)`，客户端 `await api.rpc('read', params)`。支持异步，传 JSON | 请求跟随当前扩展与令牌。验证参数和修订号，停用后旧令牌失效，不回滚已完成写入 | `agent-core/src/mods/codeHost.js`、`web-ui/src/stores/modCode.js` |
| `api.store` | 后端，以扩展 ID 为范围保存 JSON | `get(key, fallback)`、`set(key, value)`、`delete(key)`。可保存偏好、收藏或笔记 | 键 1–160 字，每条不超过 1 MiB。停用和移除保留标准存储。换机只导出声明的备份键 | `agent-core/src/mods/codeInstance.js` |
| `api.interval` | 后端，扩展激活后定时运行 | `api.interval(fn, ms)`，前次未结束会跳过此次，停用自动清理 | 最短 250 毫秒。跨进程、跨重启的一致性由作者处理 | `agent-core/src/mods/codeInstance.js` |
| `api.signal` | 两端，扩展本次激活生命周期 | 给异步工作传 `AbortSignal`，写入前复核是否中止 | 切页面未必停用扩展，组件任务还要跟随卸载与选人变化取消 | `web-ui/src/stores/modCode.js`、`agent-core/src/mods/codeInstance.js` |
| `api.dispose` | 两端，停用、替换或启动失败时 | 登记清理函数，或从 `activate` 返回清理函数。按注册逆序调用 | 宿主不保证等待任意异步清理完成。自行申请的资源由作者释放 | `agent-core/src/mods/codeInstance.js`、`web-ui/src/stores/modCode.js` |
| `api.host.sceneTime` | 后端，读取场景时刻 | 传可选真实日期，返回投影后的 `Date` | 不要把投影后的时间再次传回真实时间入口 | `agent-core/src/mods/codeBindings.js` |
| `api.host.getActivity` | 后端，查询角色此刻或指定真实时间的日程 | `getActivity(characterId, realDate?)`，宿主应用一次场景偏移 | 调用日程处理链，避免从相同过滤器内递归查询 | `agent-core/src/services/scheduleManager.js` |
| `api.host.getSceneActivity` | 后端，预览已投影的场景时间 | `getSceneActivity(id, sceneDate)`，不重复偏移，不写预览日程快照 | 可选服务，先判断是否存在。仍经过活动过滤器 | `agent-core/src/services/scheduleManager.js` |
| `api.host.featureEnabled` | 后端，重用宿主功能开关 | 查询 `memory` 或 `schedule`，根据用户选择跳过处理 | 可选服务。试装台仅模拟这两个功能 | `agent-core/app.js`、`agent-core/scripts/modSandbox.mjs` |
| `api.host.worldHidden` | 后端，读取世界观前 | 检查是否隐藏世界观，先遵守用户选择 | 试装台缺少该服务。未知时不读取正文 | `agent-core/app.js` |
| `api.host.worldText` | 正式后端，有需要且允许时 | 读取当前世界观文字 | 与世界书词条分开。避免默认写日志或打入分享包 | `agent-core/app.js` |
| `api.host.service` | 正式后端，需要重用宿主服务时 | 例如 `await api.host.service('outfitService')`，服务名相对 `src/services` 且省略扩展名 | 属于版本相关实现。试装台无此接口。不要接受外部输入决定服务名 | `agent-core/app.js` |
| `api.db` | 后端，确实需要关系型数据时 | 使用当前 SQLite 连接，表名前缀独有，参数化查询，幂等迁移 | 正式与试装驱动及表结构不同。自建表需独立备份，清除扩展存储不处理这些表 | `agent-core/src/mods/codeInstance.js` |
| `api.request` | 前端，访问已有宿主业务接口 | `await api.request('/photo-studio/catalog')`，路径相对 `/api`，可传取消信号 | 正式业务接口可能变更。试装台没有完整业务服务。扩展自己的操作优先用 RPC | `web-ui/src/api/index.js` |
| `api.onEvent` | 前端，已接入的统一事件流 | `api.onEvent(name, fn)` 接收相应事件并刷新状态 | 停用自动解除。与后端 `api.on` 和 `api.emit` 是不同通道 | `web-ui/src/stores/unifiedStream.js`、`web-ui/src/stores/modCode.js` |
| `api.router` | 前端，主动跳转 | 调用宿主路由，例如 `api.router.push('/extensions/local.counter/notes')` | 试装台只包含管理与扩展页面。路由参数需要校验 | `web-ui/src/stores/modCode.js` |
| `api.vue` | 前端，复用宿主同一份 Vue | 使用 `h/ref/computed` 等。编译版也可从 `vue` 导入 | 响应式代理先整理成普通数据再进查询或处理链 | `web-ui/src/stores/modCode.js`、`web-ui/scripts/build-mod-code.mjs` |
| `api.ui` | 前端，构建组件界面 | 复用 `Button/Input/Select/Switch/Tabs/Modal`，编译版可从 `@linshe/ui` 导入 | 样式用宿主变量和局部作用域，照顾暖色、暗夜、窄屏与键盘操作 | `web-ui/src/stores/modCode.js` |

### QuickJS 工具

工具通过 `tool.json` 声明命令和权限，只有本机单独登记并启用后才运行。可复制[开发工具手册中的计次器](./mod-tools.md#写一个工具)。这一层没有 Vue、宿主 SQLite 或 Node 服务接口。

| 注入点 | 生效位置 | 可做的事 | 边界 | 源码定位 |
| --- | --- | --- | --- | --- |
| `commands` | 用户在工具面板主动执行 | 读取命令、可选文字和获准的上下文，返回消息或获准的草稿 | 使用同步纯 JS，受时间、内存、输出上限约束 | `agent-core/src/mods/toolHost.js`、`agent-core/src/mods/toolRunner.mjs` |
| `storage` | 工具命令或清单通知 | 读取 `ctx.storage`，返回新对象替换私有记录 | 以工具 ID 与摘要区分，上限 8 KiB。区别于代码扩展的 `api.store` | `agent-core/src/mods/toolHost.js` |
| `draft` | 工具命令执行结束后 | 提交同 ID 的有效内容清单供用户预览 | 不自动安装，仍需确认、校验依赖与冲突 | `agent-core/src/mods/toolHost.js` |
| `loadout.changed` | 内容清单成功保存后 | 读 `activeCount/conflictCount`，可按权限保存工具记录 | 不能弹出消息或返回内容草稿 | `agent-core/src/mods/toolHost.js` |

## 导航和排序

### 新增一级模块与子页

在前端 `activate(api)` 内注册。下面的 `Book`、`Starred` 代表作者自己的 Vue 组件。

```js
const parent = api.navbar.add({
  id: 'book',
  title: '灵感簿',
  icon: 'book',
  component: Book,
  after: 'gallery',
  wide: true,
  homeTitle: '笔记',
  allowSections: true
})
api.navbar.addSection(parent, {
  id: 'starred', title: '收藏', icon: 'star', component: Starred
})
```

- 本例的扩展 ID 是 `linshe.inspiration`。一级键为 `linshe.inspiration/book`，URL 为 `#/extensions/linshe.inspiration/book`。收藏页的键为 `linshe.inspiration/starred`，有自己的地址。注册键稳定，改显示名不影响已有排序和书签。
- 页面 `id` 在同一扩展内唯一，以小写字母开头，后续可用小写字母、数字或短横线，最多 40 字符。模块与子页标题、主页签名称最多 40 字。`homeTitle` 默认「概览」。`wide: true` 在桌面收起角色列表，手机可用页面左上角按钮打开侧栏。
- 默认不允许其他扩展加子页。启用 `allowSections` 后，对方可传完整父键。主页签固定第一，其他页签单独排序。停用正在浏览的子页后优先返回可用父页，停用整个模块则回退到扩展管理或聊天。
- `before` 与 `after` 二选一。可指向原生键或其他扩展的完整页面键。子页只能定位同组页签。目标不存在时一级入口默认放到 `games` 前，子页排在本组末尾。相对定位形成环也会保留入口并稳定排列。定位提示不能代替程序依赖。
- 桌面原生键依次是 `chat`、`moments`、`events`、`media`、`town`、`schedule`、`gallery`、`tavern`、`games`、`settings`。这些键仅用于定位。手机保留固定聊天入口、朋友圈和媒体，其他模块在「更多」，背包与信箱仍在设置附近。试装台顶部只显示新增模块。
- `icon` 可选 `grid/compass/book/note/palette/camera/star/layers/music/coffee/chart/box`，或 `{path: 'M…'}`，只传 24 × 24 画布的 SVG 路径数据，最多 2048 字符。不要传整段 SVG、HTML 或 URL。
- 快捷入口 `shortcuts` 可列 `sidebar/character/chat.private/chat.group/studio/moments/settings`。也可以把已有 `api.page` 的第四个参数写成 `['navbar', 'sidebar']`。快捷弹窗复用同一个组件，务必兼容没有选中角色的独立路由。
- 只能同时使用已实现的接口。支持旧宿主时检查 `api.navbar?.add`、`typeof api.outlet` 等，并回退到普通页面。

### 多个 Mod 修改同一处

| 想改变什么 | 从哪里调 | 相互影响 |
| --- | --- | --- |
| 内容包修改同一个目标的同一字段 | 「已安装 → 对应 Mod → 查看冲突」 | 默认最后一个有效写入生效，指定来源后优先使用它。不同字段可以来自不同包。追加型条目按各自的规则和预算合并 |
| 多个组件同时挂进聊天区、同一插槽 | 「Mod 详情 → 来源与接口 → 扩展组合」 | 所有匹配组件按执行顺序出现。停用某项只移除对应组件 |
| 多个过滤器或 `extend` 处理同一值 | 「扩展组合 → 预览组合 → 最终执行顺序」 | A 收到原值，B 收到 A 的合法返回值。B 写死完整结果可能覆盖 A。用展开语法或追加保留上一步 |
| 只改导航图标排列 | 桌面拖动主栏立即保存，或「Mod 详情 → 来源与接口 → 导航排序 → 一级导航」 | 原生和 Mod 入口一起调。只影响当前浏览器与站点，执行顺序保持原样 |
| 只改一个模块的页签 | 「导航排序」选择「模块名 · 子页」 | 保存后只改变该组。可置顶、用箭头按钮、拖动，或聚焦按钮后按 Alt 加上下方向键 |

程序排序先满足 `dependencies` 的版本约束，再遵从生效的 `loadAfter`，可选前置缺席时允许独立运行。`conflicts` 表示互斥，循环和互斥组合需修正。内容包与代码扩展各算各的顺序。命令行固定登记的扩展排在本机库偏好之前。单纯重排会复用运行实例，不能指望 `activate` 再执行一次。

同一锚点的默认导航顺序跟随扩展执行顺序。一旦保存某组排序，已记住的入口优先采用用户位置。停用后暂时隐藏，重开时恢复。新装入口再按锚点加入。未保存的其他组继续使用默认值。

「导出布局」导出当前预览可见的各组键序列到 `linshe-navbar.json`，格式为 `linshe-navbar/1`。「导入布局」只调整本机当前匹配的入口，一组至少匹配两项，其他位置保留。确认后点「保存顺序」。文件上限 256 KiB，不含程序、授权、路由内容或偏好数据。换机建议先导入并启用 Mod，再导入布局。不同浏览器、域名、端口的本地存储分开。试装台换端口也要重新导入。「恢复全部默认」预览后需保存才生效。

## 扩展其他 Mod

### 核对其他 Mod 开放的接口

查提供方的说明和源码。前端看 `client.mjs`，后端看 `server.mjs`。搜 `api.provide`、`api.hook`、`api.outlet` 以及 `allowSections`。同名查询与处理点可以共存，前后端也各自独立。要找接入方，按包 ID 和接口名查 `query`、`extend`、`contribute`、`addSection`。不要为了列出接口而调用别人的查询函数。

以下用一组假设的笔记和配色模块说明如何约定接口。请换成实际的模块 ID、版本和 Vue 组件，处理函数应保留已有结果。

| 提供方与接口 | 接入写法 | 实际约定与缺失处理 |
| --- | --- | --- |
| 灵感簿 · 前端查询 `selection` | `api.query('linshe.inspiration', 'selection')` | 有选中笔记时返回 `{ title, text }`，正文包含处理后的预览。未选择时返回 `null`，提供方缺席时返回 `undefined`。两种情况都应停用摘录动作 |
| 灵感簿 · 前端处理点 `caption` | `api.extend('linshe.inspiration', 'caption', (text, ctx) => text)` | `ctx.title` 是笔记标题。返回最多 1800 个字符的字符串，只影响预览和摘录。色彩盒和取景器依次追加描述 |
| 灵感簿 · 前端插槽 `tools` | `api.contribute('linshe.inspiration', 'tools', Component, { version: 1 })` | 组件通过 `context.title` 读取标题，未选择时为空串。版本须为 1。没有匹配的组件时，灵感簿显示默认提示 |
| 灵感簿 · 开放子页 `book` | `api.navbar.addSection('linshe.inspiration/book', { id: 'panel', title: '工具', component: Component })` | 父模块显式允许加页。配色、构图、摘录各占一页。父模块不可用时子页隐藏，独立模块仍可保留自己的路由 |
| 灵感簿 · 后端查询 `summary` | `api.query('linshe.inspiration', 'summary')` | 返回 `{ count, starred, labels }`，不含笔记原文。前端需要摘要时由自己的后端 RPC 转发。查询不可用时跳过摘要 |
| 灵感簿 · 后端处理点 `labels` | `api.extend('linshe.inspiration', 'labels', items => [...items, '夜景'])` | 生成摘要时从空数组开始，最多 12 个字符串，每项最多 80 个字符。追加前检查剩余名额 |
| 色彩盒 · 前端查询 `colors` | `api.query('linshe.swatches', 'colors')` | 返回当前色卡的五个十六进制色值。取景器会在色彩盒停用时恢复自己的默认配色 |

**判断谁先执行**　核对处理器登记在哪一端、是否启用及依赖是否满足，再按「扩展组合」中的最终执行顺序逐个对照。前后端过滤器传递上一步的合法结果，插槽按顺序渲染。查询按需调用，无法从提供方清单推断所有调用方。页签位置还会受用户保存的导航布局影响。用同一笔记分别启用、停用和交换两个参与方，可验证处理顺序和回退行为。

### 选择合适的接口

只查信息用 `provide/query`。要让多个 Mod 按次序加工结果用 `hook/extend`。要在对方页面的指定位置摆组件用 `outlet/contribute`。需要单独的完整工作区用 `navbar.addSection`。异步操作走本包 RPC，后端只发通知时用 `emit`。

**提供方**在自己的前端 `activate` 声明接口，再在渲染或业务函数中实际调用。下面是可直接使用的最小组合，假设包 ID 为 `local.board`。

```js
export function activate(api) {
  const { h, ref, computed } = api.vue
  const tools = api.outlet('tools', 1)
  const caption = api.hook('caption', text => typeof text === 'string' && text.length <= 300)
  const raw = ref('雨后的小站')
  const preview = computed(() => caption(raw.value, { scene: 'station' }))
  api.provide('selection', () => ({ text: preview.value }))
  const Board = {
    props: ['context'],
    setup: () => () => h('section', [
      h('p', preview.value),
      h(tools, { context: { scene: 'station' } }, {
        default: () => '还没有加入工具'
      })
    ])
  }
  api.navbar.add({ id: 'book', title: '画面草稿', icon: 'book', component: Board, allowSections: true })
}
```

**参与方**另建一个包，如 `local.tint`。它把色彩建议接入同一处理链，提供工具和独立子页，也能在扩展详情显示查询结果。

```js
export function activate(api) {
  const { h, ref, computed } = api.vue
  const owner = 'local.board'
  const warm = ref(true)
  const selected = computed(() => api.query(owner, 'selection'))
  const Tint = {
    props: ['context'],
    setup: () => () => h(api.ui.Button, {
      onClick: () => { warm.value = !warm.value }
    }, () => warm.value ? '切换到冷光' : '切换到暖光')
  }
  api.extend(owner, 'caption', text => text + (warm.value ? '，暖光' : '，冷光'))
  api.contribute(owner, 'tools', Tint, { id: 'tint', version: 1 })
  api.navbar.addSection(owner + '/book', { id: 'light', title: '光线', component: Tint })
  api.mount('workspace', {
    props: ['context'],
    setup: () => () => h('p', selected.value?.text || '等待画面草稿')
  })
}
```

两个包分别使用上面「随手记」的清单结构，替换 `id/name/description` 并去掉 `backupKeys`。各自只需 `extension.json` 和 `client.mjs`。一起启用后，主页面显示「雨后的小站，暖光」。点击切换，文本和扩展详情都会更新。停用参与方后，主页面恢复原文与空状态。想让参与方在缺前置时直接暂停，就在它的清单中声明 `"dependencies": {"local.board": "^1.0.0"}`。

接口名用小写字母开头，总长 1–48，后续可用英文字母、数字、下划线、点和短横线。公开约定应写明维护方 ID、类型、版本、可空值、顺序、失败回退、读写副作用和停用后的行为。插槽按版本匹配，查询和自定义处理链需要自行约定版本，可用新名称并行兼容。只传必要数据，别把整个 store、会话对象或任意数据库执行函数交给其他包。

## 构建与验证

### 先做最小改写

例如把下面逻辑放进 `server.mjs`。它只为包含「借伞」的私聊追加一行，并尊重其他 Mod 的文本和预算。清单沿用前面的扩展结构，给它新的 ID、名称和说明，只留需要的字段。

```js
export function activate(api) {
  api.filter('chat.prompt', (lines, ctx) => {
    if (ctx.channel !== 'private' || !ctx.text.includes('借伞')) return
    const note = '提醒对方门口有备用雨伞，是否借用由对方决定。'
    if (lines.includes(note) || lines.length >= 32) return
    const next = [...lines, note]
    if (next.join('\n').length <= 4096) return next
  })
}
```

要验证命中和回退，在试装台「试一次对话和配图」输入「可以借伞吗」，切换私聊和群聊，查看追加提示。再把它与另一条提示一起启用并交换执行顺序。验证的是请求里出现了什么，模型输出还取决于实际服务。

**沿链路定位问题**

- **私聊与群聊**　先按 `chat.omit` 读取该轮历史。内容规则先匹配 `chat.prompts`，再执行 `chat.prompt`。宿主继续处理预算、叙事与世界书。模型侧看 `llm.request`，展示分段看 `chat.split`，实际保存后看 `chat.saved`。群聊按 `memberIds` 和 `speakerLines` 判断归属。
- **生图**　选定供应商，准备提示，执行 `image.prompt` 和适用的 `image.loras`，发出 `image.prepared`。ComfyUI 在组图后执行 `image.workflow`，随后提交。常规结束看 `image.done`。试装台可以模拟提示、LoRA 和通知，真实节点图需在可控环境单独验收。
- **时间**　只改界面看 `chat.timeOffset`。要改变接入方看到的时刻用 `scene.time`。要改变某角色此刻的活动用 `schedule.activity`。三个点混用时检查是否重复偏移。
- **页面**　先核对后端运行状态，再看前端激活错误、父键、子页开放标记、插槽版本和当前路由。在 Mod 详情展开「来源与接口」可查看已登记项目。等待提供方、版本不符、父模块未开放都会影响可见性。

### 选择正确的打包命令

下面用 `my-mod` 代表内容包目录，`my-extension` 代表需要编译的扩展源码目录。先创建 `mods/local/`，按实际内容替换测试文本，输出使用新路径。`pack-code` 只适合已整理成独立入口的扩展。编译 Vue 单文件组件或引用相对路径的模块时，用完整源码项目和已安装的前后端依赖，运行 `build-mod-code.mjs`。离线工具箱没有 Vue 编译环境，可直接验证你构建的成品包。

```powershell
node agent-core/scripts/mod.mjs check my-mod
node agent-core/scripts/mod.mjs probe my-mod --hour 21 --channel private --text "触发关键词"
node agent-core/scripts/mod.mjs pack my-mod content.zip
node web-ui/scripts/build-mod-code.mjs my-extension mods/local/my-extension.zip
node agent-core/scripts/mod.mjs inspect-code mods/local/my-extension.zip
node agent-core/scripts/mod.mjs collection pack creation.zip content.zip mods/local/my-extension.zip
node agent-core/scripts/mod.mjs collection inspect creation.zip
node agent-core/scripts/mod.mjs collection split creation.zip creation-parts
```

- 内容包只发 `mod.json` 或它的 ZIP。单包最大 256 KiB，可装 80 个，已装内容合计不超过 4 MiB。代码包只发扁平发布文件。单包 ZIP 最大 2500000 字节，清单最大 8 KiB，前后端入口各 1 MiB，样式 256 KiB，许可 16 KiB。样式必须配客户端入口。代码扩展登记上限 64 个。
- 标识至少两段，用点分隔，总长不超过 64，第一段以小写字母开头，段内使用小写字母、数字或短横线。版本用 `x.y.z`。不要借用示例或他人 ID。部署前核对程序内容摘要，ZIP 文件本身的摘要用于校验传输。
- 单独分享在「已安装」直接点「导出」。分享整套搭配用「更多操作 → 导出与备份 → 分享 Mod」，包含勾选项目、开关、顺序和内容字段来源。CLI 在 `collection pack` 的输出文件名后加 `--code-off` 可让打包的代码默认停用。导入不会携带本机授权。换了程序字节应重新审阅。
- 私人备份另带用户选择保存的偏好。`backupKeys` 白名单最多 24 个键，每个扩展可携带的偏好合计最多 128 KiB。`backupMaps` 是其中可分记录合并的键。笔记正文可能在内，ZIP 没有加密。不要包含密钥、完整聊天或没有必要的个人信息。原始数据库、资产、自建表和浏览器导航布局要单独处理。完整流程见[导入、导出与换机](./mod-transfer.md)。

### 发布前的最小验收

1. 空白试装台只装自己的包，确认预览和仅安装时都不运行，启用后可见。核对名称、版本、依赖和本机代码。查看控制台及「来源与接口」。
2. 同一输入分别测试启用、停用、重启和重复刷新。过滤器测试不命中、坏返回、抛错、另一个 Mod 先写入后的结果。前置缺失和恢复均应有清晰行为。
3. 页面测试桌面和手机、暖色和暗夜、切换角色、旧请求晚到、停用当前页和重复开关。确认没有重复控件、残留样式、定时器或跨会话写入。
4. 导出分享包和私人备份，在另一个临时环境重新导入。分享包不能带上用户笔记或授权。检查安装顺序与布局文件分别恢复。
5. 需要真实宿主服务、模型、ComfyUI 节点、角色库或原生窗口的功能，在隔离副本单独验证。清楚标明哪些仅用模拟数据测过。必要时用 `LINSHE_DISABLE_MODS=1` 重新启动进入安全模式。已编译的源码变化需换回旧构建。

## 发布到 GitHub

只想把作品发给朋友时，按[本地开发与直接分享](#本地开发与直接分享)导出独立 ZIP 即可。以下流程用于发布到「市场」。

### 复制发布提示词

在本地 Mod 详情点「发布 Mod」或「发布更新」，再点「复制提示词」。提示词会带上包类型、ID、版本和已关联的仓库，粘贴给能访问项目或离线工具箱的 AI 编程助手即可。也可以从「更多操作 → 发布 Mod」复制通用提示词，附上 Mod 目录或分享 ZIP 的路径，以及目标 GitHub 公开仓库的 `owner/repo`。复制提示词不会上传文件。建议助手使用 `medium` 思考强度，需同时核对发布文件、仓库状态和提交范围。

1. **准备文件。** 核对包 ID、版本、依赖和分发许可。先构建代码扩展。检查正文、世界书和程序，移除私人记录、密钥和备份。更新已有 Mod 时沿用原仓库、包 ID 和发布格式，递增版本。
2. **预览发布。** 让助手在本机生成并校验发布文件，列出 GitHub 账号、仓库、默认分支、包版本、拟提交的文件和主题。核对后再确认提交。没有仓库时先创建公开仓库并初始化默认分支。
3. **提交和收录。** 只提交下面一套文件到默认分支根目录。在仓库首页 About 旁的齿轮中确认 Topics 含 `linshe-mod`。无需向邻舍.EXE 主仓库提交代码。
4. **验证结果。** 在「导入 Mod」粘贴仓库链接，点「读取仓库」，核对提交、包 ID、版本和摘要。再到「市场」点「刷新」。GitHub 收录有延迟，链接可用时可以先发给测试者。

### 选择仓库文件

| 想发布的内容 | 默认分支根目录 | 注意事项 |
| --- | --- | --- |
| 一个内容包 | `mod.json` | 和本地安装用同一份内容清单，适合直接浏览和维护 |
| 一个已构建的代码扩展 | `extension.json` 与至少一个 `client.mjs` 或 `server.mjs` | 可带 `style.css` 和 `LICENSE`。样式要配合客户端入口。工坊不执行构建脚本，Vue 源文件需先构建 |
| 一个包或可分选的组合 | `linshe-mod.json` 与 `mod.zip` | 由管理页或命令生成，两份文件一起提交。用户可以只装其中几项。新版仍用同一仓库、文件名和包 ID |

每仓库展示一张卡，优先读取 `linshe-mod.json`，其次 `mod.json`，最后 `extension.json`。只保留一套入口。优先级最高的清单损坏时会跳过该仓库。README、源码、GitHub Release 附件或单独一个 ZIP 都不能代替根目录清单。需要独立卡片或分开维护版本时，分别发到不同仓库。含敏感内容时勾选「包含 NSFW 内容」，直接放单包的作者可另加 `nsfw` 主题，工坊默认隐藏这些条目。

市场详情的「介绍」读取默认分支根目录的 `README.md`（UTF-8，最多 512 KiB）。可用 Markdown 写使用步骤、版本要求和示例。建议把截图一起提交，用 `![功能预览](./images/preview.png)` 引用，每张最多 8 MiB。仓库内图片在主站和试装台均可打开，试装台会拦截外站图片。未提供 README 时显示清单简介。

### 手动导出和上传

1. 对已经启用过的本地项目，先刷新再选「更多操作 → 导出与备份 → GitHub 文件」。只勾选有权公开的项目，检查自动带上的前置包。尚未启用的单包也可以直接从详情复制提示词，或直接用下方命令从目录或 ZIP 生成发布文件。
2. 按需填写工坊名称、简介和 NSFW 标记，点「下载仓库文件」。多包将保留相对顺序、开关与字段选择。下载操作只在本地生成文件。
3. **解压一次** `linshe-github.zip`，将 `linshe-mod.json` 与 `mod.zip` 一起上传到公开仓库的默认分支根目录。保留内层 `mod.zip` 原样。按上面的步骤添加主题并验证。

### 用命令生成和提交

在配套源码或解压后的工具箱根目录执行。把 `my-mod` 替换为你的内容包目录。下面的 `publish-mod` 必须不存在。前两行在本机完成，不需要 GitHub 账号。组合可以传入多个单包，也可以直接传分享组合 ZIP。不要把命令行示例中的 `owner/repo` 原样当作发布目标。

```powershell
node agent-core/scripts/mod.mjs github prepare publish-mod my-mod
node agent-core/scripts/mod.mjs github check publish-mod
```

若直接发布单包，可对含 `mod.json` 或已构建扩展的仓库目录运行 `github check`。双文件发布时，`prepare` 支持 `--name`、`--description` 和 `--nsfw`。已有「GitHub 文件」导出的 `linshe-github.zip` 时，跳过 `prepare`，将 `check` 和 `publish` 中的 `publish-mod` 替换为该 ZIP 路径。

**用命令提交双文件包。** 先安装 GitHub CLI，在本机用 `gh auth login` 登录 github.com，创建公开仓库时勾选初始化 README。以下命令默认只读。将 `owner/repo` 换成自己的仓库，将 `publish-mod` 换成发布目录或 `linshe-github.zip` 的路径。

```powershell
node agent-core/scripts/mod.mjs github publish owner/repo publish-mod
```

核对 `publisher`、目标仓库、默认分支、已有主题、将要写入的 `paths` 和完整包清单。确认有权公开后，在**原命令**末尾追加输出的 `--confirm` 和 64 位摘要再执行。发布时会重新核对计划。账号、分支头、主题或发布内容变化都要重新预览。程序仅提交指定发布文件，不上传工作区或 Git 暂存区，不强推。仓库的正常推送工作流仍会触发。已有同名文件不属于有效发布包时会停止。管理员可添加主题，若文件提交成功而主题写入失败，可在网页补主题，或再次预览后只补主题。保护分支要求走 PR 时，请把两份文件通过仓库正常流程合入默认分支。

```powershell
node agent-core/scripts/mod.mjs github inspect owner/repo --link
node agent-core/scripts/mod.mjs github discover 1
```

`github publish` 成功提交后，会把与本机文件一致的包关联到本次发布。手动上传、通过 PR 合并或在别处发布后，在开发目录所在项目执行上面的 `github inspect owner/repo --link`，再刷新「已安装」。只有包类型、ID 和内容摘要一致才会写入本机发布记录。若已开始下一轮开发，请用发布时的构建产物核对。关联不会安装、运行或覆盖本地文件，也不会授予代码权限。

去掉 `--link` 可只读校验默认分支的实际包。`discover` 只读公开列表和清单。命令行检查与试装台走直连。主站沿用工坊连接设置，仅在市场搜索时使用配置的 GitHub 令牌。预览、按链接安装和检查更新从公开仓库主页核对来源，再用 Git 浅拉取。仓库主页、Git、Raw 和镜像都不会收到该令牌。作者提交使用独立的 `gh` 登录。

### 扫描、更新与排错

- 工坊查询 `topic:linshe-mod is:public`，按仓库最近更新排序，每页 30 个候选。搜索框只筛当前页，成功结果缓存 20 分钟。「市场 → 刷新」跳过本地缓存。网络失败时若有旧结果会明确标注。标签索引延迟时仍可按地址读取。没有匹配仓库、清单不合规和网络错误会分别提示。
- 双文件协议为 `linshe-mod/1`。索引上限 64 KiB，含 `name`、`description`、`nsfw`、压缩包 `sha256` 和 `packages`。每项声明 `type`、`id`、`version`、`sha256`。分享 ZIP 总计最多 12 MiB。修改后请重新生成两份文件。清单里的包摘要与本机内容摘要、扩展程序摘要口径一致。
- 预览时重新确认公开仓库、固定提交并核对 Git 文件摘要。双文件还核对 ZIP 的 SHA-256 和逐项清单。如果列表在扫描后发生变化，请刷新。已读内容短暂保存在本机内存，10 分钟或超过最近 3 个预览时需重读。确认不会重新跟随分支下载。
- 选择「检查更新」只处理该项，保留本机加载位置、开关和仍适用的字段选择。组合有新成员时到工坊查看整套。相同版本也可能内容变化，旧版也可能被重新发布，建议每次都递增版本。确认更新即允许新版本在启用时运行。摘要可以比对字节，无法证明作者身份或代码安全。
- 来源按包类型、ID 与内容摘要记录在本机。不同仓库或来源不明的同 ID 包不会被工坊覆盖。要改用另一个来源，先核对差异、导出原包与私人备份，停用并移除对应项，再预览新包。同名仓库被重建后也需要重新确认来源。
- 只有运行时内容包和已构建扩展可以上架。源码补丁、开发工具、导航布局和个人迁移数据分别交付。发布前请在空白试装台演练按链接安装、仅更新单项、停用和恢复。

GitHub 参考资料见[设置仓库主题](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics)、[按主题查找仓库](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories#search-by-topic)和[GitHub CLI 的 API 命令](https://cli.github.com/manual/gh_api)。

## 边界与迁移

### 哪些改动还需要宿主配合

| 用户要改的东西 | 当前边界与可行路线 |
| --- | --- |
| 原生页面上任意按钮、消息气泡、相册卡片或设置项 | 原生挂载位置以表中 8 个为准。模块可加独立页面或自己的页签。要在原生列表逐项插入、替换或拦截动作，先提取对应插槽或专用处理点 |
| 在原生相册下加子页、隐藏聊天入口、替换设置路由 | 原生键支持排列和定位。`addSection` 只接入 Mod 根模块，没有通用的原生路由替换或隐藏 API |
| 群聊自动代发、截断所有发言、重写所有记忆与后台调度 | 草稿动作只追加，保存通知无法取消写入。历史遮罩和召回策略只影响指定读取。要改发送前决策或持久化流程，需单独设计动作和失败回退 |
| 替换任意模型网关、修改密钥、拦截所有网络或保存文件 | 公开过滤器只处理表中数据。复用内部服务、数据库、CSS 选择器等会耦合具体版本，不能当成稳定 SDK 承诺 |
| 改小镇玩法或游戏内逻辑 | 超出本版接入范围。主导航可移动现有图标，不开放内部玩法 |
| 回退一个已经写库、调用外部服务或改动源码的功能 | 停用解除注册。已写入的数据、已发出的请求和已经编译的代码需走专门的回退或备份恢复流程 |

### 从已有改版找实例

之前按真实用户改版拆分的 Sting255 运行包可作为二次参考。这些包单独分发，未内置到基础工具箱。在组合 ZIP 上运行 `collection inspect` 和 `collection split` 可以只读查看清单并拆出单包，再核对实际入口。下面列的是拆分后采用的接口，功能差异以迁移验收表为准。

| 改版中的需求 | 可对照的包 ID | 应先检查的注入点 |
| --- | --- | --- |
| 程序时间与界面时钟分开调 | `sting255.clock`、`sting255.display-time` | `scene.time`、`chat.timeOffset` |
| 休息期间的活动和会话提示 | `sting255.sleep`、`sting255.sleep-bar` | `schedule.activity`、后端查询、私聊和群聊挂载 |
| 场景衣橱与照相馆手动穿搭 | `sting255.wardrobe`、`sting255.studio-closet` | `outfit.active`、`image.prompt`、`studio` |
| 自定义角色立绘槽与表情 | `sting255.scene-portraits`、`sting255.expression` | `standing.scenes`、`standing.expression` |
| 群聊反重复、短句停顿和对话草稿保护 | `sting255.group-flow`、`sting255.speech-pause`、`sting255.dialog-send` | `llm.sampling`、`chat.prompt`、`chat.split`、`chat.restoreDraft` |
| 可撤销地隐藏部分历史、限制朋友圈召回 | `sting255.forget`、`sting255.reminisce` | `chat.omit`、`moments.recall` |
| 追踪出图来源、模型用量和 JSON 整理 | `sting255.provenance`、`sting255.usage`、`sting255.fix-json` | `image.prepared`、`image.done`、`llm.usage`、`llm.json` |

### 交给 Agent 的工作单

> 先按[本地改版迁移指南](./local-changes-to-mod.md)保持原目录只读，确定原版与改版的基线。按用户功能拆分差异，逐项执行 `node agent-core/scripts/mod.mjs points 关键词`，对照实际调用处和 SDK。能用条目、补丁、过滤器、事件、挂载或 Mod 自己开放的接口完成的功能，分别给出最小独立包。可选联动提供退路，真正必需才声明依赖。没有接口时标明缺口，在新工作树增加通用入口、参数校验、无包默认行为和清理逻辑。不要重复装入同一改动。输出功能对照、包、必要前置、顺序、测试证据、未验证项和回退方法。分享包与私人数据分开，导航布局单独导出。跳过小镇玩法和游戏。
