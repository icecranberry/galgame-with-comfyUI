# 把本地改动迁成邻舍.EXE Mod

**给用户**　把这份文件交给你的编程 Agent，附上改版所在目录和你记得的原版版本。没有 Git 也可以做。请保留原安装和存档，等候选包在副本里验证完毕后再决定是否切换。

> 给 Agent 的任务
>
> 按本指南只读盘点我的改版，找出我真正在用的功能。尽量按功能拆成能独立开关的内容包或代码扩展，缺少共用接口时在新工作树补齐，保留其他源码差异并做三方试算。汇总成支持勾选导入的组合 ZIP，再从管理页实际导出和换机验证。小镇玩法和游戏模块跳过并标记范围外。所有新文件放在独立的私人工作区。严禁改写我正在使用的项目、存档和 Git 暂存区，严禁将私人资料上传。用模拟数据验证，给我一个差异去向表、可用的包、验证结果、安装和回退步骤。没有明确同意时，不运行来源不明的代码，不切换我的正式环境。

下面是给 Agent 的可执行流程。命令按 Windows PowerShell 编写。路径是示例，应从本机确认后替换。不要把命令中的示例版本直接当成用户基线。

**先对照[MOD 开发指南](./mod-development.md)逐项定位。** 在新版宿主或工具箱根目录运行 `node agent-core/scripts/mod.mjs points 草稿`、`node agent-core/scripts/mod.mjs points image.prompt` 等命令。结果同时给出触发位置、允许的动作、限制、文档行号和源码。查询输出里的源码路径相对完整项目根目录。遇到只有通知的接口，先查修改发生前的过滤器，别在「已保存」事件里重复写入。

| 改版原先怎么做 | 迁移到哪 | 最小验收 |
| --- | --- | --- |
| 修改 NavBar、路由表、图标和手机菜单来增加完整模块 | `api.navbar.add` 注册稳定页面键。完整页面需要宽屏时设 `wide: true` | 桌面与手机均能打开，刷新地址、停用当前页、重新启用与恢复默认布局 |
| 几个功能共享一个自建页面或在同一区域塞按钮 | 由主包声明 `allowSections`、`api.outlet`，其他包用 `addSection` 或 `api.contribute` 加入。原生页优先检查 `api.mount` | 先后安装均可，关闭主包没有孤立链接，子包缺席时主包有合理空态 |
| 直接引用另一个扩展的内部对象或拼装同一结果 | 同端使用 `provide/query`、`hook/extend`，跨端由自己的 `rpc` 转接，区分必需前置和可选联动 | 交换执行顺序，验证异常、非法值和缺少提供方的退路。再改导航顺序，验证业务结果不变 |

原用户自定义的菜单顺序另存为导航布局。安装并启用对应包后，从「Mod 详情 → 来源与接口 → 导航排序 → 导入布局」预览并保存。不要为了重现菜单位置而更改程序依赖。只在用户希望带走原布局时附上该 JSON。

## 1　先保护原件

1. 确认三个位置。`$Local` 是用户改过的项目根目录，`$Base` 或 `$Clean` 是用户开始改动时的原版，`$HostRepo` 是准备使用的、带 Mod 支持的可信宿主 Git 仓库。三者版本可以不同。**先用同版基线提取用户改动，再与新版宿主合并。** 直接拿最新原版和旧改版做差异会把大量上游升级误作个人修改。
2. 找到可信的新工具箱或宿主分支。用其中的 `agent-core/scripts/mod.mjs`，不要运行改版中的同名脚本。Node.js 使用 22.16 或更新的 22.x。工具箱不需要安装 npm 依赖。源码工具需要安装项目依赖。按提交读取、重叠区段三方合并和源码组装需要本机 Git 及完整对象。
3. 建一个全新的私人工作目录，位于用户安装、干净基线、工具箱和目标宿主之外。保留已有备份，先对照版本号、提交和启动方式。正式启用前用程序支持的备份方法，或停服后对数据库和关联文件做一致性备份，并在副本验证恢复。不要直接复制运行中的单个 SQLite 文件当作完整备份。
4. 不执行 `reset`、`clean`、`stash`、切换原分支、强制覆盖、自动更新、启动原后端或接入真实账号。排除密钥、Cookie、聊天记录、角色私稿、图片、语音、日志、缓存、模型、数据库、打包产物、签名文件和用户未授权再分发的材料。涉及网络、写库、执行第三方代码、替换正式版或公开分享时分别核对授权。
5. 只有安装包、压缩混淆的前端或数据库时，不把缺少的源码解释成大批删除。优先找原项目快照、修改记录或能演示差异的合成样例。找不到可靠的原版时输出待核对清单，保留个人数据。不得凭目录时间猜基线。

```powershell
$Kit   = 'D:\Tools\LinsheModKit'
$Local = 'D:\MyCopy\Generate-image-agent'
$HostRepo = 'D:\Clean\Generate-image-agent'
$Work = 'D:\ModWork\private-001'
if (Test-Path -LiteralPath $Work) { throw '另选一个新的私有工作目录' }
New-Item -ItemType Directory -Path $Work | Out-Null
Set-Location -LiteralPath $Kit
$Cli = Join-Path $Kit 'agent-core\scripts\mod.mjs'
node $Cli help
```

检查帮助包含 `source inventory`、`source capture`、`inspect-code`、`collection personalize` 和 `--code-off`，否则换用同批次的工具箱。旧版没有本手册中的完整交换功能。

**需要补宿主接口时**，从可信宿主的明确提交建立新工作树并复核基线。用户的原目录始终只读。下面示例会在可信宿主的 Git 元数据中登记新工作树，适用于获准在该仓库开展改造的情况。改版和可信宿主是同一个目录且需要完全只读时，改用独立仓库副本。不要自动执行用户改版的依赖安装或构建脚本。

```powershell
$HostCommit = (git -C $HostRepo rev-parse --verify HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or !$HostCommit) { throw '核实宿主提交' }
$BuildRepo = Join-Path $Work 'mod-host'
git -C $HostRepo worktree add -b local/my-mod-migration $BuildRepo $HostCommit
if ($LASTEXITCODE -ne 0) { throw '请检查工作树位置和分支名是否已占用' }
git -C $BuildRepo status --short --branch
```

## 2　盘点改动，先看清版本再拆功能

**有 Git 的工作区**　核实分支历史、合并点、版本和用户描述。以下命令只查看状态与文件名。若仓库不可信，应先在受控的离线副本中检查其配置、过滤器、子模块和钩子。不要自动拉取、执行仓库脚本或更改全局 Git 设置。

```powershell
git -C $Local --no-optional-locks -c core.fsmonitor=false status --short --untracked-files=all
git -C $Local log -12 --oneline --decorate
git -C $Local diff --no-ext-diff --no-textconv --name-status
git -C $Local diff --cached --no-ext-diff --no-textconv --name-status
git -C $Local ls-files --unmerged
$Base = '填入已核实的原版提交'
$Compare = @('--source', $Local, '--base-ref', $Base)
node $Cli source inventory @Compare --out "$Work\inventory.json"
```

默认比较基线与磁盘最终内容，包含允许路径内未跟踪的新代码。**暂存版本可能不同。** 对同一文件同时有暂存和未暂存改动的情况，分别核对 `git diff --cached` 和 `git diff`。若暂存版本有独立意图，单独保存在受控副本中再迁移。不要为方便而重置暂存区。发生未解决的 Git 冲突，先保留各方内容，在独立副本解决。

**比较两个已提交版本**　可用于公开分支、本地 fork 或只读裸仓库。将上面 `$Compare` 替换为以下值，再运行 `source inventory`。这条路径不含未提交改动。合并过上游或摘取过后续提交时，逐功能核对哪些差异已由上游实现。

```powershell
$Modified = '填入改版提交'
$Compare = @('--source', $Local, '--base-ref', $Base, '--modified-ref', $Modified)
```

**没有 Git**　准备同版本的干净源码目录和改版副本，两者互不包含。使用这一组参数。目录对比和捕获可以不依赖 Git。

```powershell
$Clean = 'D:\Original\SameVersion'
$Compare = @('--source', $Local, '--base-dir', $Clean)
node $Cli source inventory @Compare --out "$Work\inventory.json"
```

**再与目标宿主对照。** 基线仍然使用第 2 步确认的同版原件。指定目标仓库时只读取给定提交，无 Git 时将 `--host $HostRepo --ref HEAD` 换成 `--host-dir $TargetDirectory`。

```powershell
node $Cli source inventory @Compare --host $HostRepo --ref HEAD --out "$Work\target-review.json"
```

检查 `comparison` 的合计和每个文件的 `target`。全 Git 且对象格式一致时比较文件对象，含目录时对 UTF-8 文本统一换行后比较。

| 提示 | 含义 | 应对 |
| --- | --- | --- |
| `present` | 目标内容与改版相同 | 检查调用关系后避免重复迁移 |
| `direct` | 目标仍与旧基线相同，或新增路径为空 | 可作为直接移植候选，仍需检查依赖和行为 |
| `review` | 目标与两者都不同 | 进入三方试算。它不等于已经发生冲突 |
| `unknown` | 文件被跳过、不可读或仅大小写不一致 | 回到受控副本核实，不可当成删除或已迁移 |

要提前估算真实冲突量，可以在指定目标后加 `--try-merge`。该选项会读三方源码，临时创建本机合并文件，结束时清理。它只输出统计和文件名，不输出合并正文，不执行项目代码。需要完整 Git 对象和本机 Git。请使用可信的私人临时目录。

```powershell
node $Cli source inventory @Compare --host $HostRepo --ref HEAD --try-merge --out "$Work\merge-assessment.json"
```

查看 `comparison.merge` 与各行 `merge`。 `clean` 表示文件文本可合并，`overlap` 表示有重叠区段，`structural` 表示同名新增、目标缺失或删除与编辑碰撞，`unknown` 表示读不到完整文本或合并未完成。`hunks` 为 Git 返回的重叠区段计数，单文件最多报告 127。此处一次只对比一个改版，真正多包叠加还需第 6 步试算。

每个流程单独使用新的输出文件。打开 `inventory.json`，核对 `original`、`modified`、`compared`、`changed`、`skipped` 及 `groups[].files`。按路径的分组只是线索。文件数量不能代表独立功能数量。扫描前后端源码、部分资源、包清单与锁文件、构建配置，以及允许的向量、语音、启动器 Python 和 Android 应用源码。受文本类型、路径、大小、链接、深度与总量限制，未列出的文件仍需对照 Git 状态或用户说明。不会迁移签名密钥或二进制素材。普通无 Git 目录只比对能读到的文件。

先为每个意图填写一行，按同一功能串起入口、界面、状态、后端、数据库、定时任务及失败处理。一个文件可能要分给多个包。暂存与未跟踪文件都要有去向。

| 用户行为和验收例 | 改动位置 | 推荐形式 | 需要人判断的地方 |
| --- | --- | --- | --- |
| 换色、换服装名称、追加拍摄场景 | 主题、衣服库、背景库 | 内容包 | 原有标识、类别与素材授权 |
| 私聊时谈到咖啡馆才提示，世界书按世界观开启 | 对话上下文、世界书 | `chat.prompts` 或 `lorebook.entries` | 触发顺序、预算、私聊和群聊差异 |
| 每个角色独立衣橱，日程换装，专属负面词不串人 | 角色页、日程、服装、生图 | 通过全栈扩展连接换装和生图处理点 | 合照、跨日、旧状态、不同图像提供方 |
| 反重复、额外按钮、互动统计、模型调用耗时 | 聊天界面、上下文、事件 | 用组件、过滤器、事件、存储 | 隔离会话，避免追加真实请求、重复发送或重复记账 |
| 修改程序时钟、记忆算法、备份格式、模型传输层、重排原有页面 | 多处已有控制流 | 能走扩展接口的部分先拆出，其余用源码 Mod | 全部调用方、跨日唤醒、迁移顺序、协议和降级 |
| Python 服务、启动器或手机端改动 | 每个独立进程 | 独立源码包另行编译部署 | 版本与端口协议、签名和部署要求 |
| 存档、密钥、私有设定、素材或原版已实现 | 个人数据或重复实现 | 留在本机、排除或标记已内置 | 禁止默认发布或重复加载 |

小镇玩法和游戏模块一律跳过。共享文件中的相关代码也要人工剔除，不能根据文件名推断所有行都在范围内。

## 3　自动提取配色、服装、照相馆背景

对照 `web-ui/src/styles/tokens.css`、`agent-core/resources/clothing-library.json`、`agent-core/resources/photo-studio-backgrounds.json`。服装支持新增分类、分类顺序、别名和成员关系。若条目引用分类但目录没登记，候选会使用分类原值作为临时显示名，并在 `review` 中标明，请人工确认。自动提取只认识已支持的字段变化和合法条目。删除、重命名、任意 CSS、业务逻辑和其他文件都要另审。先用短且稳定的 ID。

```powershell
node $Cli migrate @Compare --id local.my-edits --name "我的调整" --split --out "$Work\content"
$MigrationExit = $LASTEXITCODE
Get-Content -LiteralPath "$Work\content\REPORT.json" -Raw -Encoding UTF8 | ConvertFrom-Json
```

若指定了 `--modified-ref`，报告中的 `baseline.modifiedCommit` 为改版提交，提取器不读工作区内容。目录模式可加 `--scan-source` 补查常见 JS、Vue 和样式差异，独立的 `source inventory` 覆盖面更宽。

输出状态 `candidate` 对应 0。`partial` 或 `no-package` 对应 2，应继续检查 `review` 和 `baseline`，不能把部分成功交成全部完成。返回 1 先解决输入或校验问题。报告中的 `sources`、`converted`、`packages`、`info` 逐项核对。`divergentIndexCount` 提示暂存与工作区不同。仅为有实际变化的类别生成 `theme`、`clothing`、`studio` 子目录中的 `mod.json`。保留基础 ID 和拆分方式便于下次升级。

```powershell
$Report = Get-Content -LiteralPath "$Work\content\REPORT.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$Packs = @($Report.packages | ForEach-Object { Join-Path "$Work\content" $_.file })
if ($Packs.Count -gt 0) {
  node $Cli check @Packs
  if ($LASTEXITCODE -ne 0) { throw '先解决候选包与前置问题' }
  node $Cli probe @Packs --channel private --hour 21 --text "今晚去咖啡馆借伞"
}
```

人工审查通过后，每个包分别运行 `node $Cli pack <候选目录或文件> <新路径.zip>`，再对最终 ZIP 整组 `check`。不要压缩整个报告目录。新增对话提示或世界书请按[内容手册](./mods.md)手写，并使用虚构材料验证。

## 4　把可复用的功能写成代码扩展

1. 阅读[全栈扩展手册](./mod-extensions.md)。从[开发指南](./mod-development.md#写一个能跑的模块)复制需要的代码，在独立作者目录中设置自己的唯一 ID、版本和说明。发布文件包含 `extension.json` 和至少一个入口。不要把旧项目或依赖目录整个塞进扩展。
2. 界面改动优先挂在现有角色、设置、聊天和照相馆位置，需要完整界面时用扩展页面。后端通过已定义的过滤器、事件及 RPC 处理，状态放 `api.store`。对话草稿只追加不发送。按角色、会话和用户边界分键。保持原模型强度和工具协议，不额外调用真实模型。
3. 原版已有的数据优先只读。涉及读写主表或自建表时先写出旧数据兼容、备份、迁移、降级和停用后的处理。迁移器不会自动转换个人数据库。未经用户授权不要导出真实记录、运行改版脚本或打开持有真实密钥的主程序。
4. 在可信完整源码项目内用 `node web-ui/scripts/build-mod-code.mjs <已审查作者目录> <新路径.zip>` 编译 Vue。已有自包含的平铺 ESM 可用工具箱的 `node $Cli pack-code <发布目录> <新路径.zip>`。用 `inspect-code` 复核包内摘要并检查实际输出代码。不要仅根据作者名、截图或散列信任第三方代码。
5. 只有代码确已审查且获授权时才可在隔离环境中启动。试装台虽使用临时数据库，代码仍拥有当前系统用户权限。停用、测试或关闭页面无法撤回任意程序的副作用。没有授权就交付离线审查结果和待验证清单。

### 4.1　先按用户开关拆，再按源码找接口

建一张私人表，每一行写清用户会在哪里发现变化、怎么关闭、保存了什么、依赖哪个已有模块、关闭后什么仍会留下。一个文件可能应拆成多个开关，一个开关也可能跨前后端十个文件。把文件盘点数、可安装包数、已验证行为数分开报告。

| 改动线索 | 可优先尝试的接入点 | 单独停用时要检查 |
| --- | --- | --- |
| 各角色衣橱、共用类型、按时间换装、单人反向词 | `outfit.active`、`scene.time`、`image.prompt`、`image.loras`、`standing.scenes`、`studio` 位置的 `context.applyOutfit` | 关掉共用类型不丢个人数据，手选造型不被重写，合照不套单人词 |
| 程序时间、睡眠、短句停顿 | `scene.time`、`schedule.activity`、`chat.timeOffset`、`chat.split` | 真实计时器不加速，唤醒与队列不重复，半句切包不漏字。分别核对私聊、群聊和侧栏标签 |
| 画幅默认值、材质、角色资产 | `studio.frame`、`applyFrame`、`applyOutfit`、`useDialog` | 从冷启动直接打开照相馆，用户已动过的滑条不被迟到的扩展覆盖。主角与搭档分别应用，先用假任务核对缺项和提交次数 |
| 对话推进、群聊和私聊互通、局部遗忘 | `chat.prompt`、`chat.saved`、`chat.omit`、`moments.recall` | 两个互通方向分别选择，退出群后停用对应引用，失败或截断不消耗一次性动作 |
| 面板与操作入口 | `api.page`、`sidebar` 快捷入口、`api.mount`、`api.rpc`、前端 `chat.restoreDraft` | 切换角色后旧请求不能写到新草稿，关闭后没有残留窗口和监听。在窄屏弹窗中实际点选下拉项 |
| 诊断、格式兼容、重试 | `llm.usage`、`llm.json`、`llm.recovery`、`image.prepared`、`image.done` | 并发请求用 `requestId` 配对，日志不含正文和凭据，额外付费调用默认关闭，零重试和工具调用约束继续生效 |

宿主的 `getActivity(id)` 读取当前活动，传入第二项时应使用现实时间。若需预演角色看到的另一个时刻，使用 `getSceneActivity(id, sceneDate)`。把已偏移的时刻再传给 `getActivity` 会重复偏移。可在模拟库里把场景推进一天，给一位角色设置 40 分钟睡眠，分别核对其当前状态、五分钟临时唤醒和到期后的状态，同时检查没有写入次日日程快照。

优先复制经审查的纯函数到自己的扩展目录，保留适用的许可和来源。将读写表、路由和 DOM 操作改成有范围的接口。多个包的可选协作用 `provide/query` 和 `extension` 通知，协作者关闭时返回空态。真正不能独立工作才声明 `dependencies`。如果接口缺失，在独立工作树补通用参数、校验、默认回退、类型声明和最小试装入口。禁用全部包后重放原输入，确认默认行为仍然成立。不要把特定改版的包 ID、角色名或数据库列硬编码进宿主。

**实作示例**　对照 [Sting255 改版的固定版本](https://github.com/Sting255/galgame-with-comfyUI-Re/tree/695e3317e1b0528de16e6bf97b95777a5073111a) 时，共同祖先为 `4731ebd4872cf9eb876376aa96866e1080c43b25`。中间已吸收多次上游改动。反向词只接到明确标记单人的请求，服装分类走内容包，原始群相册与当前版本逐文件对照后保留宿主实现。另有改版删除了双背景选择、缩小了立绘适配参数范围、绕过了提示音音量控制。这三处都需要先判断原意，不能因为能自动合并就直接覆盖。**这些提交只适用于这个样例。**

### 4.2　打成一个可直接导入的组合

把已审查的独立 ZIP 逐个列入数组。不要递归收集工作目录。使用稳定 ID 和明确顺序，选入依赖。下面假定两份独立包已经打好。替换路径后执行。

```powershell
$Packages = @("$Work\local.colors.zip", "$Work\local.wardrobe.zip")
$Combined = Join-Path $Work 'my-mods.zip'
node $Cli collection pack $Combined --code-off @Packages
if ($LASTEXITCODE -ne 0) { throw '先查明打包或依赖问题，重做时换新输出名' }
node $Cli collection inspect $Combined
if ($LASTEXITCODE -ne 0) { throw '复核组合成员和依赖' }
node $Cli collection split $Combined "$Work\review-only"
Get-FileHash -LiteralPath $Combined -Algorithm SHA256
```

核对 `INDEX.json` 和独立文件摘要。默认关闭代码的组合还需在隔离环境启用所选项，验证其真实依赖。核对后用空白试装台测试「导入 → 选择 → 预览 → 确认」。确认安装将允许所选版本在启用时运行。**不要替用户在正式机预置授权或自动运行陌生代码**。再从界面「导出 → 分享 Mod」，在另一空白试装台重新导入，对比 ID、摘要、顺序、开关、前置以及内容字段来源。传输不迁移本机授权。详见[导入导出指南](./mod-transfer.md)。

### 4.3　把已有个人偏好和可分享程序分开

只在用户要求保留个人设置时读取一致性离线副本。先列出经用户允许的表、列和目标扩展，仅读取必需字段。通过不随改名变化的标识，或已核实的名称、创建时间等多项信息建立映射。跳过重名和歧义项，提供人工映射表。不得把同编号当成同一角色。设置不足时保留旧数据和不含正文的跳过原因。

普通用户优先直接使用「私人备份」。旧改版需编写一次性映射器时，只输出以下结构。示意值需要替换，`sha256` 取 `collection inspect` 中的程序摘要。`backupKeys` 由作者声明，`backupMaps` 仅选按标识合并的独立记录。键名、字段类型、长度、许可、版本和默认值均与接收扩展对齐。未声明键、自建表、图片、聊天、密钥、自动付费和跨会话许可不迁出。

```json
{
  "format": "linshe-preferences/1",
  "entries": [
    {
      "id": "local.wardrobe",
      "sha256": "替换为经审阅的程序摘要",
      "settings": { "profiles": { "测试角色唯一标识": { "color": "blue" } } }
    }
  ]
}
```

对每个必需前置也显式给出 ID 与摘要，没有偏好时省略 `settings`。原料必须是普通分享组合。工具只保留选中偏好和必需前置，全部关闭，既不读取也不写入正式存档。文件方案仅用于已获授权的私人暂存区，也可将下方的偏好路径换成 `-`，从映射器直接送入 UTF-8 标准输入。不要把私人值放到命令行、共享报告或日志。

```powershell
node $Cli collection personalize $Combined "$Work\private-prefs.json" "$Work\private-only.zip"
if ($LASTEXITCODE -ne 0) { throw '检查所选程序摘要、必需前置和字段范围' }
node $Cli collection inspect "$Work\private-only.zip"
```

先在副本上选「恢复个人偏好 → 保留本机」。对照新增、保留、覆盖、移除数量，再决定是否采用备份。未声明分项合并的对象按整个键处理。不要用多批整项替换覆盖前批结果。确认再次导出分享包不含设置。完成后核对原库、副本和 Git 状态，保留用户所需的独立备份，清理本次产生的临时明文。

## 5　保留必须改源码的部分

**源码包保存每个选中文件的完整新旧正文。** 仅限私人迁移，可能同时含个人信息、第三方代码和不相关功能。内置敏感值检查不能代替人工审查。分包之前在独立副本中分离混合修改，只保留这个功能需要的行。不要把同一处逻辑既做成代码扩展，又用源码包加载。

下面的 `chatTimeDividers.js` 是演示路径。实际运行必须换成已核对且确有差异的文件。`$Compare` 可使用第 2 步任一组参数。

```powershell
$Pick = @('--file', 'web-ui/src/utils/chatTimeDividers.js')
$Patch = Join-Path $Work 'local.chat-clock.json'
node $Cli source capture @Compare @Pick --id local.chat-clock --name "聊天时间分段" --version 1.0.0 --out $Patch
if ($LASTEXITCODE -ne 0) { throw '先排查所选文件和基线' }
node $Cli source inspect $Patch
```

- 多文件可重复 `--file`，也可用 `--files 路径.json` 指向仅含项目相对路径的 UTF-8 JSON 数组。使用 `/`，不能含绝对路径、上级跳转、链接或保留设备名。单文件最多 4 MiB，每份 1–512 个文本文件，JSON 总量最多 32 MiB。统一为 LF，不保留原始换行和文件模式。
- 改版缺少某文件默认中止。只有确认用户有意删除时才在选中该文件之外再加 `--confirm-delete 同一路径`。重命名按新增和删除分别核对。不要为消除错误批量确认删除。
- 可重复指定 `--requires 'local.common@^1.0.0'`、`--after local.extra` 或 `--conflicts local.incompatible`。加载顺序只解决顺序，不覆盖同区段冲突。须手动检查 import、库依赖、数据库和接口。包内新增脚本、依赖清单、锁文件和构建钩子都必须审查。
- 没有宿主 Git 时可先运行 `node $Cli source compose --host-dir $Clean $Patch`。它只做试算。目录模式中若需三方合并同一文件的不同版本，仍需 Git。

## 6　组装自己的源码包

先用上一步生成的 `$Patch` 试算。需要合并多个包时，按顺序把已审核的源码包路径加入 `$Stack`，再核对依赖和 `loadAfter` 决定的实际顺序。

```powershell
$Stack = @($Patch)
$Target = (git -C $HostRepo rev-parse --verify HEAD).Trim()
$Against = @('--host', $HostRepo, '--ref', $Target)
$RawPlan = node $Cli source compose @Against --review "$Work\private-review.zip" @Stack
$PlanExit = $LASTEXITCODE
if ($PlanExit -eq 1) { throw '检查命令参数、版本、包路径和 Git 对象' }
$Plan = ($RawPlan -join [Environment]::NewLine) | ConvertFrom-Json
$Plan.stack
$Plan.results
$Plan.conflicts
```

只使用目标仓库的指定提交，不读该仓库的未提交改动。`--review` 可省略，显式指定时会生成含私人源码的复核 ZIP。打开其中 `index.json`。逐条对照 `base.txt` 旧基线、`current.txt` 目标加前序包、`incoming.txt` 个人期望、`result.txt` 合并结果。空路径表示文件不存在或没有合并结果。冲突的 `lines` 定位 `result.txt` 中的三方标记。不要执行这些文本。

| 结果 | Agent 应做什么 |
| --- | --- |
| `present` | 目标已有相同内容，核实是否应移除重复功能 |
| `add / edit / delete` | 确认基线匹配、文件用途和删除意图 |
| `merge` | 文本自动合并成功，逐段复核逻辑和调用方，仍可能存在语义冲突 |
| `conflict`、退出 2 | 停止组装。检查缺前置、路径/删除冲突和重叠区段，不能静默选择任意一侧 |
| 退出 1 | 文件、命令、循环、互斥或环境校验失败。解决原因后换新输出名重试 |

**冲突处理。** 不修改原版或原包。在两个全新副本 A 和 B 中把 `current.txt` 还原到原相对路径，按缺失语义处理新增和删除。在 B 逐段移植仍需要的意图，以当前宿主的调用签名、权限和数据协议为准，保留前序包的功能。复核同一包里未冲突的文件也一并带上。去掉冲突标记，比较 A 和 B，用 `--source B --base-dir A` 重新捕获该包，递增版本并保留 ID 和依赖。若依赖前序包才成立，显式声明。替换栈中的旧版本再试算。不得把含三方标记的结果交给运行时。

**全部核对后才生成新的源码快照。** 以下代码单独执行。确保 `$Stack` 指向用户自己的目标组合。

```powershell
if ($PlanExit -ne 0 -or $Plan.status -ne 'ready') { throw '仍有未解决的问题' }
node $Cli source compose @Against --expect $Plan.sha256 --out "$Work\reviewed-source.zip" @Stack
if ($LASTEXITCODE -ne 0) { throw '计划变化或组装失败，请重新复核' }
```

这个 ZIP 是带 `SOURCE-MODS.lock.json` 的选定宿主源码快照。它不包含个人安装、数据库、Node 依赖、模型、签名或完整发布设施。源码层仅在改到相应辅助进程时带上允许的辅助源码，Android、启动器、语音等还需各自的可信构建环境。原宿主跟踪的未修改模块可保留以便构建。**源码 ZIP 不能从 Mod 管理页安装。** 解压到独立目录，审查实际变更、锁文件和生命周期脚本，按目标宿主流程构建。不要在含原存档或真实密钥的目录执行。以后更新先用新宿主提交重做试算，不能直接覆盖新版文件。

## 7　验收与交付

1. 用未加包的目标版、只启一个包、整套启用、停用或移除、重启五种状态，重放同一组虚构输入。核对私聊与群聊、角色切换、跨日、单人与合照、异常和慢请求。必要时用本机替身检查发往模型或图像服务的参数，记录哪些未实连。
2. 实测内容包前置暂停、排序、冲突选择与撤销。授权的代码扩展要测摘要不符、过期请求、不同角色存储、停用清理与安全模式。源码包要在独立副本构建和试跑受影响路径。若当前环境不能验证某个系统，明确标为未验证。
3. 回退时先关应用。内容包可撤销上一步或从备份重新导入。本机库扩展先停用，按需撤销授权。命令行登记的扩展移除启动参数、清理相应环境变量后再启动。`LINSHE_DISABLE_MODS=1` 可临时跳过运行时加载。源码改动要换回原构建，必要时同步恢复匹配的数据库和文件备份。禁止将新版数据库直接喂给不兼容的旧版。
4. 交付一份表格，逐个写明**原意图、原文件或证据、目标包与版本、等价或差异、验证结果、残余风险、回退方法**。区分「已迁移」「已由新版提供」「仅在本机保留」「待补接口」「范围外」。同时交付审核后的包、启动方法、复核摘要和未完成事项。不要公开交付 `REPORT.json`、复核 ZIP、整仓快照、个人绝对路径或原始源码包。
5. 用户要求分发到工坊时，只把获准公开的运行时包传给 `node agent-core/scripts/mod.mjs github prepare 新发布目录 包文件.zip`，然后用 `github check 新发布目录` 验证。交付目录内的 `linshe-mod.json` 和 `mod.zip`，附包 ID、版本、仓库主题 `linshe-mod` 与复核结果。先检查代码、素材许可、正文及前置，排除私人备份、个人迁移设置、源码补丁和授权。公开提交需要用户授权并核对发布账号与仓库。上架后用 `github inspect owner/repo` 和空白试装台确认按链接安装、按主题发现、分项更新和回退，区分真实验证与模拟结果。详见[开发指南](./mod-development.md#发布到-github)。

**完成标准**　原工作区、暂存区和真实存档未被改动。每项用户意图均有去向，目标组合可复现，未验证的项目有明确边界，用户能恢复原样。仅生成一个能被加载的 ZIP 还不够。
