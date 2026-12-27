# 邻舍.EXE 全栈代码扩展手册 · API 1

按模块查可改的行为、参数、限制、源码和完整示例，请从 [MOD 开发指南](./mod-development.md) 开始。离线可运行 `node agent-core/scripts/mod.mjs points 关键词`。协议版本相同的旧版宿主可能没有新增的导航与跨 Mod 接口，请检查能力或注明所需的宿主版本。

适合会审查 Node.js 与 Vue 源码的本机用户和作者。要改颜色、衣服库、背景或普通对话提示，先看[内容 Mod](./mods.md)。要替换完整页面、模型传输协议、已有数据库迁移，另看[源码 Mod 与迁移指南](./local-changes-to-mod.md)。

**信任边界**　代码扩展与应用在同一进程或同一浏览器页面运行。代码能读写文件、数据库、聊天、密钥和网络，可能阻塞程序。试装台换用内存中的演示数据，并不对代码实施操作系统隔离。只在审查来源、代码、依赖和构建产物之后运行。核对摘要可以检测版本被替换，不能判断程序是否安全。受限的 [QuickJS 工具](./mod-tools.md) 另有不同的授权方式。

## 在试装台运行自己的扩展

按[开发指南](./mod-development.md#写一个能跑的模块)创建扩展。在[本地开发目录](./mod-development.md#本地开发与直接分享)首次启用后，刷新会加载同一位置、同一 ID 的新代码，只应放入自己控制的文件。发布后仍可在原目录继续开发。用工具箱的 `START-EMPTY.cmd` 启动空白试装台，打开终端打印的本机地址，导入自己的 ZIP。关闭进程后试装数据会清空。正式版本的标准存储保留在所用数据库中。

## 登记与撤销

### 方式一　直接导入到本机库

打开「设置 → Mod 管理 → 导入 Mod」，选择或拖入独立 ZIP、多个包或整合包。预览会列出前端脚本、后端程序和界面样式。请核对来源、源码和摘要，确认安装即允许所选版本在启用时运行。开关已打开且满足依赖的扩展保存后会启动。想稍后再启用，请勾选「仅安装」。导出、更新、撤销、组合及紧急停用见[导入导出指南](./mod-transfer.md)。

本机库和启动参数共用上限 64。每个代码 ZIP 最多 2,500,000 字节。标准存储默认留在本机。作者可在 `extension.json` 中声明 `"backupKeys":["prefs","profiles"],"backupMaps":["profiles"]`。只有私人备份会读取这些键。`backupMaps` 必须是 `backupKeys` 的子集，表示其中的每个对象都是按稳定身份标识索引的独立记录，可以按人合并。不要把相互依赖的字段拆成记录。用独立身份校验防止异库同号串人，单纯使用行号不足以区分不同存档。每次写入时验证字段和记录版本。令牌、聊天、跨会话许可和付费许可均应留在本地。

### 方式二　在离线试装台生成启动清单

1. 启动离线试装台，打开终端显示的本机地址，选择「更多操作 → 试运行 → 核对扩展包」。
2. 选择一个或多个发布 ZIP。展开核对实际入口、样式、清单、依赖和摘要。可以上移、下移、移出，界面按希望的顺序和依赖试算。核对时不会导入模块、登记程序或自动启动。异地浏览器没有此管理权限。
3. 按界面提示把 ZIP 命名为 `扩展ID.zip`，下载启动清单，放在这些 ZIP 旁边。工具箱默认路径为 `extensions/`。避免覆盖旧文件，保留旧版和配套清单。清单引用同一目录的包，可以整套移动。
4. 确认信任后关闭原试装台，在工具箱根目录运行界面生成的命令。正式宿主使用下方命令行方式。清单校验按文件字节计算，改缩进、换行或编码都会使摘要失效。若移动清单，只更改命令中 `@` 后的路径。
5. 在「已安装」直接启停已授权的扩展。点开卡片可查看功能、权限和错误。运行时按已注册的接口显示功能，停用时只显示包内的程序类型。权限展示可访问的范围，不记录实际读写。展开「来源与接口」查看处理点与摘要。停用后可单独清除标准存储，该操作不可撤销。删除命令参数与相应环境变量再重启可撤销登记。**不要删除仍需回退的旧版本和备份。**

本机登记的后端处理会影响这台服务器经手的请求，包括其他客户端发来的普通对话。扩展的 Vue 页面、资源和 RPC 仅向本机管理环境开放。请提前考虑多人共用服务器时的隐私和权限。

### 方式三　命令行

以下命令假设位于解压后的工具箱根目录。需要 Node.js 22.16 或更新的 22.x。请将 ZIP 路径替换为自己打包的实际位置。`inspect-code` 只查验内容。

```powershell
$Cli = 'agent-core/scripts/mod.mjs'
$Archive = (Resolve-Path -LiteralPath 'local.counter.zip').Path
node $Cli inspect-code $Archive
```

**先独立复核输出与 ZIP 的实际文件。** 用已确认的内容摘要替换下面的提示文字。不要写成对未知包自动读取摘要并立即执行的脚本。

```powershell
$Extension = '经审查的内容摘要' + '@' + $Archive
node $Cli sandbox "--mod-code=$Extension"
```

正式源码项目从项目根目录运行 `node agent-core/app.js "--mod-code=$Extension"`。日常可改为固定清单。使用全新输出路径，`profile-code` 生成的本机清单含绝对路径，保持私有。

```powershell
node $Cli profile-code 'D:\ModWork\approved-local.json' $Extension
```

复制上述输出的整个 `startup` 参数作为一个字符串传给 `node agent-core/app.js`。也可将其中 `--mod-profile=` 后面的 `清单摘要@清单路径` 作为该后端进程的 `LINSHE_MOD_PROFILE`。命令行清单优先。试装台使用显式 `--mod-profile=`。不要让两个进程写同一数据库。最多登记 64 个扩展。

- 内容摘要由 `extension.json`、`server.mjs`、`client.mjs`、`style.css`、`LICENSE` 依此顺序计算。每个存在的文件先加入 UTF-8 的 `文件名:字节长度:`，再加入原始字节，最终取 SHA-256 小写十六进制。ZIP 文件自身的 SHA-256 只用于传输校验，不能用作代码摘要。
- 换包时重新审查并更新启动参数。摘要不符的代码项不执行，独立合格项仍可加载。整个清单的字节不符会阻止本次清单加载。开关按 ID 核对上次保存的摘要。命令行新登记的版本默认启用，界面导入的版本按照预览中的开关启动，旧版标准存储按 ID 复用，所以不要把同一 ID 交给不可信的作者。
- `dependencies`、`loadAfter` 和 `conflicts` 只在代码扩展之间生效。前置缺失或启动失败时连带暂停依赖者。循环和互斥会阻止组合同时运行。清单顺序是偏好，前置先加载。接口属于串行过滤，同一结果可能被多个包加工，不会像内容补丁一样自动判断语义冲突。
- 出问题先关应用，再于新终端设 `$env:LINSHE_DISABLE_MODS='1'` 启动可信宿主。安全模式跳过运行时 Mod。任意程序已修改的数据、外部文件、网络请求和源码构建不会自动还原。

## 从零编写一个扩展

新建作者目录，保存以下 `extension.json`。ID 需要至少两段，用小写字母开头，支持数字、短横线和点。`type` 必须为 `extension`。不支持未声明字段。

```json
{
  "type": "extension",
  "apiVersion": 1,
  "id": "local.turn-counter",
  "name": "本机回复计数",
  "version": "1.0.0",
  "description": "记录本机保存的回复总数，不保存消息正文。"
}
```

同目录新建 `server.mjs`。这段程序只计数，不发出模型请求。

```js
export function activate(api) {
  api.on('chat.saved', () => {
    api.store.set('count', api.store.get('count', 0) + 1)
  })
  api.rpc('read', () => api.store.get('count', 0))
}
```

同目录新建 `client.mjs`。纯 ESM 入口可以直接使用宿主的 Vue。试装台不会生成真实回复，初始读数应为 0。

```js
export function activate(api) {
  const { defineComponent, h, ref } = api.vue
  api.mount('workspace', defineComponent({
    setup() {
      const count = ref(null)
      const read = async () => { count.value = await api.rpc('read') }
      return () => h(api.ui.Button, { size: 'sm', onClick: read },
        () => count.value == null ? '读取回复数' : '已保存 ' + count.value + ' 条回复')
    },
  }))
}
```

已有自包含 ESM 的目录可直接查验或打包。平铺的发布目录和 ZIP 只允许下表中的文件。至少有一个入口，文件必须是非空 UTF-8，不能嵌套目录、带链接、加密、重复文件名或夹带依赖目录。

| 文件 | 上限 | 约定 |
| --- | --- | --- |
| `extension.json` | 8 KiB | 必需。API 1 元数据与可选依赖 |
| `server.mjs` | 1 MiB | Node ESM，导出 `activate(api)`。可用 `node:` 内置模块，其他依赖请打包。宿主从已经核对的字节载入，不能依赖相对文件导入 |
| `client.mjs` | 1 MiB | 浏览器 ESM，导出 `activate(api)`，客户端入口不能依赖宿主磁盘路径 |
| `style.css` | 256 KiB | 只和客户端入口一起发布。类名加扩展前缀，切换时宿主移除样式链接 |
| `LICENSE` | 16 KiB | 可选，随代码包分发，参与程序摘要计算 |

整个 ZIP 上限 2,500,000 字节。

```powershell
node agent-core/scripts/mod.mjs pack-code 'D:\Authors\turn-counter' 'D:\Exports\local.turn-counter.zip'
node agent-core/scripts/mod.mjs inspect-code 'D:\Exports\local.turn-counter.zip'
```

**编译 Vue 单文件组件**　用可信完整项目源码，安装前后端依赖。在源目录使用 `client.mjs` 引入 `.vue`、样式和本地模块。可从 `vue`、`@linshe/ui`、`@linshe/host` 导入宿主的 Vue、UI 组件与客户端 API。只引用自己需要的库，内联资源。以下命令只在完整源码项目中提供。

```powershell
node web-ui/scripts/build-mod-code.mjs local.counter 'D:\Exports\local.counter.zip'
```

打包器将服务端合成 Node ESM，客户端用 Vite 编译成宿主可加载的单入口。不假设构建过程能安全处理未知项目。核对新的构建结果，换行与工具版本都可能影响摘要。

## 接口速查

[类型声明](../mods/sdk/extensions.d.ts)给出属性及上下文类型。两端都提供 `id`、`apiVersion`、`signal`、`dispose(fn)`。`activate` 可以异步完成，最后可返回一个清理函数。注册阶段尽快完成。持续任务使用取消信号。清理按注册逆序调用，宿主不会强制等待任意异步清理完成。

### 后端

首次使用请看[模型与角色扩展](./mod-development.md#模型与角色扩展)及[逐项接口表](./mod-development.md#模型只读数据与受控操作)。本机在「已安装 → Mod 详情 → 模型与写回」配置。接口按 API 1 增量提供，兼容旧版时先检查属性。设置不会限制全信任扩展直接使用 Node、数据库或网络。

- `api.llm.generate({ featureId, prompt, signal, timeout, maxTokens })` 主动生成一次文本，返回 `content/finishReason/featureId/usage`。也能用纯文本消息数组 `messages` 替代 prompt。沿用默认 low，优先短任务响应速度。每包可指定已保存的模型连接，用 `api.llm.quota()` 查看每日额度，默认关闭。
- `api.read` 提供 `characters/character/standings/player/features/history/memories/emotion/moments/comments` 只读方法。按 [SDK](../mods/sdk/extensions.d.ts) 的字段读取，聊天和记忆查询明确指定会话，不依赖业务表或内部路由。
- `api.context.register({kind, features, budget}, fn)` 支持 `persona/memory/emotion` 三类附加层。单角色用 `characterId`，群聊和共同生活用 `memberIds`。同步读取扩展自己的状态，不改原卡。保留原有工具配对和稳定前缀，超预算时整块跳过。
- `api.actions.propose(change)` 返回申请票号，`api.actions.status(ticket)` 查询进度。用户核对角色人设或长期记忆的变更后确认，已有数据需带读取时的版本。可在详情内回退。主动聊天用 `await api.actions.requestProactive(characterId)`，只有原生调度允许且实际发送时才返回 true。
- 离线试装台可模拟角色附加层和回复事件。模型调用、正式只读快照、写回及调度仅在正式宿主提供。前端通过本包 RPC 调用需要的功能。

- `api.filter(name, fn)` 在激活期间注册同步过滤器。输入和上下文为副本。返回完整的新值，或返回 `undefined` 不改动。仅修改副本而无返回值不会生效。异常、异步结果、不可复制或不符合基本格式的返回值会记错并跳过该次处理。相同接口的同步递归会被跳过。不要阻塞主线程。
- `api.on(name, fn)` 监听事件。后端同一扩展对同一个过滤点、事件或 RPC 名只注册一次。事件处理不阻塞宿主等待异步结果，必须自己处理顺序、去重、取消和失败恢复。
- `api.rpc(name, handler)` 接收本机前端传入的 JSON，校验参数、所有权与状态版本。不要返回原始数据库、凭据或整份日志。错误提示对浏览器做了简化。停用会让旧 RPC 令牌失效，已发生的写入无法回滚。
- `api.store.get(key, fallback)`、`set(key, value)`、`delete(key)` 读写当前扩展 ID 下的 JSON。键最多 160 个字符，每条记录最多 1 MiB。扩展需自行管理版本、并发和降级。清除标准存储只处理这些记录。
- `api.interval(fn, ms)` 定时运行，最短 250 毫秒，前次未完会跳过，停用时解除定时器。不要在每次事件中重复创建任务。
- `api.host.getActivity(id, real?)` 接收真实时间，宿主会应用一次场景时间偏移。读取当前活动时只传角色 ID。如果已经拿到 `api.host.sceneTime()` 或 `schedule.activity` 的场景时间，预览其他时刻的活动请使用 `api.host.getSceneActivity(id, sceneDate)`。后者不重算时间偏移，也不写入日程快照。两个入口都会调用日程过滤器，避免在同一过滤器中递归调用。
- 正式版可用 `await api.host.service('outfitService')` 访问宿主已有服务。`api.db` 为当前 SQLite 连接。直接服务调用和真实表结构会随版本变化。优先使用声明过的接口。若必须建表，使用独有前缀、幂等迁移和单独备份，避免改动宿主表。
- `api.host.sandbox` 为真时，是精简的试装台。仅提供模拟角色、少量会话、模拟日程和标准存储，无正式服务导入。不要依赖两个 SQLite 驱动特有的 API。
- `api.host.sceneTime(real?)` 读取投影后的日期。正式宿主另有 `worldHidden()` 和 `worldText()`。优先判断是否隐藏世界观，不要绕过防打扰开关直接读取数据库正文。
- `api.provide('current', read)` 注册本扩展的同步查询，另一个扩展可以 `api.query('local.wardrobe','current',{id:1})`。只传可复制的数据，不保留对方实例。未启用、异常或递归时结果可能为 `undefined`。接收者必须提供降级路径或显式声明依赖。异步操作走 RPC。
- `api.emit('changed', {id: 1})` 发送给其他后端扩展。接收者用 `api.on('extension', ({source,name,detail}) => …)`，先核验来源和数据。通知只供观察，不能作为持久事务、授权凭据或必达消息。

| 同步过滤点 | 输入与处理时机 |
| --- | --- |
| `chat.prompt` | 用户触发的私聊与群聊，输入为本轮内容提示字符串数组。上下文含 `channel / conversationId / text / hour` 及角色或群组信息。最多 32 行、合并后 4096 个字符。私聊预算仍生效。保留原有 low 推理强度，不追加模型调用。 |
| `chat.split` | 私聊或群聊的分句策略，按回复创建时固定。`softLimit` 取 4 至 200，`shortPauses` 与 `beforePair` 是布尔值。不要丢失跨片段的标点或改变原始回答。 |
| `chat.omit` | 在会话窗口加上原始消息编号闭区间 `[start,end]`，最多 512 段。当前输入保留，受影响的滚动摘要在这次读取中隐藏。不会删除存档或清理长期记忆，群聊共享同一个窗口。 |
| `moments.recall` | 在朋友圈评论和回复的召回点调整 `source`（`default`、`self` 或 `off`）、`textOnly`、`limit`（1 至 5）、`chars`（80 至 2400）。遵守宿主的记忆开关。 |
| `scene.time` | 输入为毫秒时间戳，`context.real` 是未加工的值。只影响接入点读取的场景时间，定时器、数据库写入时间与服务期限沿用现实时间。 |
| `standing.scenes` | 按角色追加最多 96 个 `{key,label,description}`。使用 `mod_` 或 `custom_` 开头的固定键，后接 1 至 48 个英文字母、数字、短横线或下划线。忽略大小写后也不能重复。停用后隐藏槽位，资产保留。 |
| `standing.expression` | 读取角色编号、最多 1024 字的片段和可用的 `keys`。返回已有键名或 `null`，不触发生成。 |
| `outfit.active` | 当前服饰结果 `{ limited, exclusive }`，上下文 `characterId / hour`。只影响通过此服务读取的外观，保留角色基础设定。 |
| `schedule.activity` | 在日程缓存读取后处理活动或空值。上下文含角色、时间戳和整点。它只改变本次查询的结果，不会整体更改系统时钟或重写日程。 |
| `image.prompt` | 提示词准备后、提交前的 `{ prompt, negative }`。上下文含 `provider / scene / characterIds / solo / hour`。未标明单人的请求不应套个人负面词。 |
| `image.workflow` | ComfyUI 组图后、提交前的 GUI 工作流，含 `nodes / links`。原图重绘跳过当前加工。NovelAI 无此工作流。 |
| `image.loras` | 仅限 ComfyUI 当前请求的角色 LoRA。最多 64 项，字段为相对路径 `path`、可选 `weight`（绝对值不超过 5）和 `triggerWord`。遇到 `outfitLocked` 时优先保留手动选定的穿搭。 |
| `llm.request` | 模型请求前的 `{ messages, temperature }`。上下文为 `requestId / mode / featureId / label`，附加层场景带 `characterId` 或 `memberIds`。只在已核实的场景处理，保留工具调用配对、角色、缓存、凭据、信号和原推理强度。 |
| `llm.reply` | 同步请求的文本结果，不替换返回元数据。避免破坏要求 JSON 的功能。 |
| `llm.delta` | 普通文本流的字符串片段。词语可能跨片段，不能假定每次拿到完整一句。结构化 Agent 工具流不走文本替换。 |
| `llm.sampling` | 仅 `private.reply` 与 `group.reply`。可返回 `frequency_penalty` 和 `presence_penalty`，范围为 −2 到 2。需供应商支持。 |
| `llm.json` | 同步的 JSON 对象请求已正常结束但结果格式错误时，尝试本地整理，返回可解析为对象的字符串。 |
| `llm.recovery` | 符合条件的同步普通回复可选择一次额外调用，默认关闭。只接受空正文伴随推理用量，或已有结果的格式整理。前者可将额度增加到最多 8192，后者保持额度。宿主跳过工具调用、已取消和带零重试或预算限制的请求。必须提示费用并由用户在本机同意。 |

| 通知 | 内容 |
| --- | --- |
| `stream` | 宿主 SSE 广播的 `eventType / data`。可能包含私人信息，不要默认记正文或转发。 |
| `chat.saved` | 回复写入后的回执。包含会话、原始消息编号、文本、可用的 `turnId` 和 `userMessage`。`modBlock` 仅在整段参考保留时非空。群聊另看 `partial`、`trigger`、`memberIds` 与按角色编号归属的 `speakerLines`，别凭昵称认人。 |
| `standing.saved` | 角色、槽位与操作。`slot` 为空表示主立绘，`scene:键名` 表示场景图。删除也会通知。 |
| `image.prepared` | 工作流变换前的提示词、反向词及可用的画幅和角色 LoRA。可能涉及用户私人文本，默认不写日志。 |
| `image.done` | 常规生图完成或失败的状态、耗时与图片数。按需检查失败原因和可选的提示词字段。原工作流重绘和范围外场景没有该上下文。 |
| `llm.usage` | 功能、模式、状态、提示字符数与可用的令牌计数，统计缺失时为 `null`。可用 `requestId` 关联同次 `llm.request` 和结束事件，补正可能重复使用同一编号，缺号时不要猜配。试装台「模拟一轮回复」的状态为 `simulated`，不发模型请求。无法据此精确结算。 |
| `chat.draft / chat.final` | 私聊、群聊、延迟回复和主动聊天的助手生成文本与保存正文。用 featureId、conversationId、turnId 关联，终稿带 rawId。草稿可能无对应终稿，群聊可部分完成。仅通知，不提供用户编辑或拦截保存功能。 |
| `extension` | 其他扩展的命名通知，含 `source / name / detail`。 |
| `llm.done / llm.error` | 模式、功能、标签和耗时。错误另有错误类型与可用状态码。监控时避免收集实际输入和密钥。 |

### 客户端

#### 一级模块和子页

`api.navbar.add({id, title, icon, component, before, after, shortcuts, wide, homeTitle, allowSections})` 返回稳定的 `包ID/页面ID` 键。`before` 与 `after` 只能传一个。用 `api.navbar.addSection(parentKey, {id, title, icon, component})` 追加子页。其他包要先获得父模块的 `allowSections` 开放，未匹配时自动隐藏。`api.page` 第四个参数也支持 `['navbar']`。图标、定位键、布局导入导出和手机入口见[导航和排序](./mod-development.md#导航和排序)。

#### 两端的跨 Mod 接口

前端和后端分别支持 `api.provide(name, fn)`、`api.query(owner, name, params)` 及 `api.hook(name, accepts)`、`api.extend(owner, name, fn)`。提供方调用 `hook` 返回的函数时，依次应用参与方的同步返回值。两端互不共享注册表，需在实际使用时查询。前端 `api.outlet(name, version)` 返回可接收 `context` 的组件，`api.contribute(owner, name, component, {id, version})` 按版本和顺序加入。发布方可以在默认插槽提供空态。接口和示例见[扩展其他 Mod](./mod-development.md#扩展其他-mod)。

#### 原生页面的挂载和快捷入口

`api.mount(name, component)` 在下表位置挂载一个 Vue 组件。组件接收 `context` 属性。`api.page('closet', '随身衣橱', Component)` 增加独立页面 `#/extensions/<id>/closet`，组件收到 `context.query`。第四个参数可传快捷入口数组，例如 `['character','chat.private','studio']`，从这些位置进入时组件收到当前挂载位置的 `context`。需要兼容独立打开页面时没有选中角色的情况。同一扩展每个位置只能注册一个根组件，可在内部自由组织子组件。

| 位置 | 上下文 |
| --- | --- |
| `settings` | 设置页，可提供偏好控件 |
| `workspace` | 扩展详情，含 `sandbox` |
| `character` | 常规角色详情，含 `characterId / character` |
| `chat.private` | 私聊草稿、角色与 `appendDraft(text)` |
| `chat.group` | 群聊草稿、群组与 `appendDraft(text)` |
| `app` | 常规应用外层，含路由路径。独立立绘、小镇和游戏界面不作为本版挂载目标 |
| `studio` | 照相馆的 `slot / actorId / duo / hasCustomOutfit`。`applyOutfit({customPrompt})` 写本次草稿，`null` 用于清除。角色、槽位或原草稿已变时返回 `false`。`frame` 给出当前尺寸。用户确认后可调用 `applyFrame({width,height,aspectRatio})`。提交中、画幅或选人已变、尺寸不合法时返回 `false`。两个入口都不会开始出图。 |
| `moments` | 朋友圈入口，无专用参数。 |

`api.rpc(method, params?)` 自动使用当前扩展和激活令牌。`api.request('/路径', options?)` 使用宿主 JSON 客户端，路径相对于 `/api`。`api.onEvent(name, fn)` 随扩展停用解除监听。`api.router`、`api.vue` 和 `api.ui` 提供路由、Vue 和统一按钮、输入框、选择器、开关、页签及弹窗。组件内部事件与定时器也需要在卸载时清除。

经常使用的独立页面可写成 `api.page('board', '我的看板', Board, ['sidebar'])`。桌面侧栏与手机抽屉会随扩展开关显示、移除该链接。此处打开完整页面并使用 `context.query`，没有当前选人。相同标题会附带扩展 ID。多个页面来自同一个扩展时请用不同标题。

需要复用正式应用的窗口时，在 Vue 组件的 `setup` 中调用 `api.useDialog(name)`。返回组件后用 `<component :is="Dialog" … />` 挂载，关闭时按原组件的事件和过渡规则处理。试装台和未提供对应窗口的宿主返回 `null`，应隐藏入口或给出明确的模拟预览。不要从正式应用复制私有路由、脚本和整套弹窗。

| 窗口 | 传入和关闭方式 |
| --- | --- |
| `residence` | 宿舍安排。使用 `v-model` 控制，关闭后重新读取房间。 |
| `expressions` | 表情立绘管理。传入 `open` 和 `character`，监听 `close`。 |
| `emoji` | 表情包管理。传入 `characters`，在用户主动打开时挂载，监听 `close`。 |

前端过滤器按扩展顺序同步接收上一步的副本，返回 `undefined` 会保留当前值。异常、异步返回和非法值会跳过该次处理。回调可能随渲染多次触发，请在回调外刷新数据。

- `api.filter('chat.timeOffset', (ms, {surface, timestamp, now}) => …)` 调整私聊、群聊与侧栏的时间标签。`surface` 分别为 `private / group / sidebar`。返回总偏移毫秒整数，绝对值至多 10¹³。消息和当前时间会使用同一偏移。排序、分段、数据库和计时器沿用原时间。
- `api.filter('studio.frame', (frame, saved) => …)` 调整照相馆初始画幅。仅提供会话里的宽、高、比例和 `frameVersion`，不含提示词。宽高均为 512 至 2048、步长 8，比例需满足宿主取整规则或选 `custom`。用户已改过的当前画幅优先。会话会记住应用过的尺寸，停用后可在照相馆改回。
- `appendDraft` 只追加。对话模式发送失败时可用 `api.filter('chat.restoreDraft', (sent, context) => …)` 提供新的草稿文本。上下文含 `current / characterId / mode`。返回 `null` 保留当前草稿。不要在此发送消息或覆盖用户新输入。

异步回调必须确认仍是原来的会话。扩展停用会清理受宿主管理的面板、页面、样式、监听和定时器。自行修改全局对象、写库、发请求和文件操作均由作者负责回退。
