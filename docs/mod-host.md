# Mod 宿主维护说明

接口总表见 [MOD 开发指南](./mod-development.md)。新增接口时同步维护类型声明和指南。`node agent-core/scripts/mod.mjs points` 直接读取总表，核对内容贡献、前后端过滤器、前端挂载位和后端事件与注册表是否一致。工具箱构建还核对表中的源码路径并输出 `points.json`。

该分支基于邻舍.EXE 4.9.0。玩家和作者入口见[内容手册](./mods.md)、[全栈扩展手册](./mod-extensions.md)、[本地迁移指南](./local-changes-to-mod.md)和[受限工具](./mod-tools.md)。小镇玩法和游戏模块不作为扩展目标，旧预览包含退役内容时整包暂停，允许保留、导出和替换。

## 交付和运行

- 使用 Node.js 22.16 或更新的 22.x。完整宿主按锁文件安装 `agent-core` 生产依赖及 `web-ui` 开发依赖。静态页面先在项目根目录运行 `npm --prefix web-ui run build`，再按原项目流程启动。前后端来自相同提交。仅更新前端不会使旧后端认识扩展协议。
- 仅试装用 `node agent-core/scripts/mod.mjs sandbox`。它复用管理页和后端加载器，临时角色与 SQLite 存在内存中。默认不加载可执行扩展。正式服务器会运行定时任务，测试时隔离端口、环境、外连和数据，不使用真实用户存档。
- 离线工具箱从仓库根目录运行 `node web-ui/scripts/build-mod-kit.mjs "D:\Exports\linshe-mod-kit.zip"` 构建。选择不存在的新路径。使用 `START-EMPTY.cmd` 启动空白试装台，只监听本机。
- 分发前在另一空目录里解压，核实无 `node_modules`、个人路径配置、日志、密钥、数据库、模型和修改过的私有代码。把 `extensions/examples.json` 的字节摘要和启动参数对照，逐一用 `inspect-code` 核实包内容摘要，检查 `licenses`。不要用提交来源不明的构建机自动批准程序。
- 试装和主站都在本机管理路由下核对 ZIP。预览代码只以文本展示。确认安装会把所选代码的 ID 和内容摘要登记到本机。运行时逐项核对，预览和同版重复导入不会授予权限。由启动者显式提供的本机固定指纹清单或命令行参数也可登记受信程序。上传目录、设置记录、数据库和外部 URL 均不能自行授予执行权限。局域网用户可能使用受后端扩展影响的业务接口，不应取得管理权。

### GitHub 工坊

`mods/githubWorkshop.js` 只读 GitHub。主站通过 `app.js` 注入工坊连接设置，试装台默认直连。市场列表用搜索 API 发现公开仓库，经 Raw 或镜像读取清单，按页缓存 20 分钟。NSFW 开关只筛选本页，浏览器记住选择。

打开市场详情才从 Raw 或镜像读取默认分支根目录的 `README.md`。仓库内图片按需读取，两者均不使用 GitHub API 或令牌。`mods/githubReadme.js` 按仓库、分支、文件和市场版本信息合并并发请求，内存缓存最多 128 项、共 32 MiB。说明缓存 30 分钟，仓库图片 6 小时，缺失文件 5 分钟。浏览器按剩余有效期私有缓存。上游临时故障时可返回同版本的旧内容。前端过滤 Markdown 生成的 HTML，主站的外部 HTTPS 图片由浏览器直接加载。说明和图片不参与安装校验。

预览、按链接安装和检查更新均不调用 GitHub API。Git 协议不提供仓库数字 ID 和主题，每次打开都从 GitHub 公开主页的嵌入数据核对仓库、主题、默认分支和提交。无法确认时停止。与游戏工坊共用 `services/githubGit.js`，匿名浅拉取默认分支到临时裸仓库，核对 HEAD 后只读白名单内的根目录普通文件。逐项校验大小及 Git 对象摘要，不检出文件、不执行仓库脚本。主站在数据目录下暂存，读取完成或失败后清理。

同一仓库和来源的并发预览合并拉取。已验证的包在内存中最多保存 3 份、每份 10 分钟。仓库名、数字 ID、分支、敏感标记和提交全部一致才复用。每次仍核对市场清单指纹，并根据当前安装状态重新计算冲突和更新方案。

`mods/githubPackage.js` 负责生成和验证双文件及单包格式。`mods/routes.js` 的 `/api/mods/github/*` 沿用本机管理限制。`inspect` 将校验过的包暂存，`discard` 释放，`transfer/preview` 与 `transfer/apply` 共用同一份内容。`mods/githubOrigins.js` 只在确认写入时记录来源，与内容和代码库共享保存点。`mod_github_sources` 按类型、ID 和摘要找回历史版本，启动时仍逐项核对本机记录的摘要。`export` 只生成本机下载文件。

作者命令在 `scripts/modGithub.mjs` 和 `scripts/modGithubPublish.mjs`，不挂到 HTTP 路由。发布使用 gh 当前账号，只处理已初始化的公开仓库。在提交前校验计划，用 GitHub 的 `createCommitOnBranch` 和 `expectedHeadOid` 写入变化的文件。主题更新单独进行。若主题未确认，先核对已存在的提交，再补主题。完整操作见[开发指南](./mod-development.md#发布到-github)。

## 模块与契约

`agent-core/scripts/modPoints.mjs` 从开发指南提取宿主能力索引。表头保持「注入点、生效位置、可做的事、边界、源码定位」五列，以三级标题作为分类，同一格的多个源码路径以顿号分开。其他 Mod 自己定义的接口单列在[接入示例](./mod-development.md#核对其他-mod-开放的接口)，随示例一起维护。正式前端和试装台无需加载开发文档。

核对工具箱内的开发指南、SDK、接口索引和空白启动器，不分发预装 Mod。试装台只预览扩展入口。正式应用需另测桌面和手机、禁用当前页、关闭提供方、导航与执行顺序分别变化。

以下后端位置相对于 `agent-core/src/`。

| 位置 | 职责与验收条件 |
| --- | --- |
| `mods/hostServices.js`、`mods/modelApi.js`、`mods/readApi.js` | 正式后端为每一次激活绑定读接口、模型和动作，保留单独的本机管理入口。模型配置只向管理端返回名称和 ID。默认 low，适合单轮文本处理。检查自选连接失效、限额、取消、停用与只读快照 |
| `mods/contextLayers.js`、`mods/codeBindings.js` | 业务层传 modContext，工具续轮沿用同一引用。在原 user 动态区追加，不触碰原卡和工具消息。旧版过滤器在附加层之后执行。按角色、特性和共享上限核对丢弃行为 |
| `mods/reviewChanges.js`、`services/memory/memoryRepository.js` | 本机审核使用票号及服务端快照。立即事务内核验内容版本，写入或回退时同步人设派生字段、记忆索引与前驱关系。检查并发申请、旧票、角色删除和重复回退 |
| `services/proactiveChatScheduler.js` | Mod 请求使用自动候选与固定间隔时段，保留角色锁、到期及提交前复核。草稿和终稿按真实保存结果发布 |
| `mods/packages.js`、`mods/schema.js` | 内容包只接收受限 JSON，直接校验 ZIP 中的数据，不向静态目录解压。类型、长度、重复项、标签及依赖都要校验 |
| `mods/resolver.js` | 使用原版目录的副本。按依赖及首选顺序编译，按字段记录来源。列表值以内容比较，禁用包后从干净目录重算。服装分类可声明、共享和调整顺序，分类引用需来自原版、本包或显式前置 |
| `mods/manager.js`、`mods/runtime.js` | 预览和提交共用转换，按修订号条件写入，成功后才发布快照。整批安装只占一步撤销 |
| `mods/routes.js`、`../app.js` | `GET /api/mods/active` 返回配色、内容数和管理资格。本机才返回已登记扩展。管理检查核对连接来源、Host、Origin、代理头及写操作请求类型和自定义头。反向代理必须保留原始来源，不要把外部请求都改写成本机 |
| `mods/lore.js`、`services/lorebook/`、`db/lorebookRepository.js` | 保持个人原书优先、关闭和世界范围规则。轮次快照包含叠加签名，防止切包后提交过期结果。跳过指定游戏、小镇和跑团作用域 |
| `mods/prompts.js`、`services/privateChatPrompt.js`、`services/groupChatEngine.js` | 当轮用户输入字面匹配，预算共享。私聊工具回合复用一次计算。主动发言不套用户回合规则。保留 low 推理强度，不增加模型请求 |
| `services/clothingLibrary.js`、照相馆目录和主题 | 共享生效快照、按稳定标签解析。角色页和照相馆检索别名，提交实际标签。关闭后保留已产生的数据 |
| `mods/collection.js`、`mods/transfer.js` | 读取独立包和 `linshe-collection/1` 组合，预览后按修订号、输入摘要和相关偏好原值复核。内容、扩展和偏好共同使用一个 SQLite 保存点，新代码需在提交时携带 `allowCode: true` 并匹配预览摘要，事务完成后才启动 |
| `mods/localLibrary.js`、`mods/codeLayouts.js` | 负责本机程序字节、白名单、按记录恢复和本机代码组合。切换必须按已有摘要核对，不导入授权 |
| `mods/modelRecovery.js`、`mods/sleepQueue.js` | 限制额外模型请求，处理自定义睡眠与真实队列时间。日期投影不改变真实计时器、凭据或存储时间 |
| `mods/codeSpec.js`、`mods/codeHost.js`、`mods/codeInstance.js` | 只从已复核的内存字节装载程序。单项错误隔离，依赖者暂停。停用使令牌失效、触发取消和逆序清理。服务端程序仍然拥有完整 Node 权限 |
| `mods/codeBus.js`、`mods/codeBindings.js` | 同步过滤器逐个复制并验证，坏结果跳过。跨会话需隔离，工具流保持成对的结构，原图工作流保持原有输入。事件监听只用于通知 |
| `web-ui/src/stores/modCode.js` 与 `components/mods/` | Vue 组件、侧栏页面、原生窗口、样式、RPC 和清理。切换会话后旧组件不得向新草稿写入。试装台只提供通用控件，正式应用通过 `App.vue` 提供业务窗口。原有窗口不复制到工具箱 |
| `agent-core/src/shared/modHooks.js`、`web-ui/src/stores/modInterfaces.js` | 包命名空间处理链、同步查询、版本匹配插槽。停用后不保留对方实例，递归、失败和无效值应保持降级行为 |
| `web-ui/src/utils/modNavigation.js`、`web-ui/src/stores/modNavigation.js` | 原生键、相对定位、父页开放检查及本地 `linshe.navbar.v1`。布局只保存 ID 和顺序，不参与执行清单或权限 |
| `web-ui/scripts/mod-migration/` | 静态数据提取、Git 或目录盘点、明确选取的源码捕获、三方复核和快照组装。只写新文件，不执行改版程序。冲突返回 2，禁止产生宿主快照 |
| `mods/toolHost.js`、`mods/toolRunner.mjs` | 单独登记的 QuickJS 候选内容工具，遵循独立的资源、调用及授权规则。不要与全权限扩展共用票据 |

## 存档和恢复

| 位置 | 用途 |
| --- | --- |
| `mod_loadout` | 当前和上一步内容包、开关、优先级、指定来源和世界书偏好。损坏时原版回退并在管理页恢复或重置 |
| `world_lorebook_runs.mod_signature` | 原有轮次记录识别本轮使用的叠加内容。不改写个人词条正文 |
| `mod_tool_storage` | QuickJS 工具按 ID 和审批摘要管理的私有存储 |
| `mod_code_library` | 导入的扩展 ZIP 与顺序。读取时验证归档、ID 和摘要，固定启动项优先。仅有数据库副本不足以让新程序运行 |
| `mod_code_switches` | 每个 ID 最近显式保存的开关和对应摘要。启动时本机库只运行已获本机授权、开关打开且前置满足的代码 |
| `mod_code_layouts` | 16 套仅含本机库 ID、摘要、开关与顺序的命名组合。删除组合不改运行状态 |
| `agent-core/.mod-library/` | `approved.json` 保存本机确认的扩展 ID 与 SHA-256。作者明确启用的开发项目还会记录 `mods/local/` 下的直接子项名称。`published-*.json` 仅记录本机核对过的公开版本。部署时不要挂在公共目录，不加入 Git、分发包、数据备份或跨机复制 |
| `mod_code_data` | 标准扩展存储按 ID 和键隔离。跨版本复用。作者负责兼容与迁移，清空该存储不影响其他表或外部文件 |
| `mod_host_settings`、`mod_model_usage` | 配置绑定 ID 与代码摘要，每日使用量按 ID 计。单独清除扩展存储不刷新额度 |
| `mod_change_history` | 已应用变更的本机版本快照，可能含私人角色和记忆正文。随角色删除，禁止加入 Mod 分享或偏好包。待确认申请仅保存在当前进程 |
| `SOURCE-MODS.lock.json` | 本机构建快照记录目标 Git 提交、包顺序、版本与散列、每一步输入输出摘要。保留原始包和可信基线才能重建 |

正常升级前做可恢复的独立备份。内容包可撤销上一步或从备份重新导入。启动时设置 `LINSHE_DISABLE_MODS=1` 会跳过运行时内容、受限工具和代码扩展。本机库在「Mod 详情 → 来源与接口」撤销授权，命令行登记需要去掉相应启动参数和 `LINSHE_MOD_PROFILE` 后重启。**已合并源码必须切回旧构建。** 若程序直接写过主表或外部文件，应同步恢复匹配的备份。

## 每次扩充接口时的最小核对

1. 先明确使用场景、稳定标识、输入输出、读写时机、预算、失效点和卸载效果。保持无包路径行为。更新校验、类型、帮助、示例、手册和打包白名单。
2. 对照原版、单包、组合、缺前置、顺序与字段冲突。覆盖禁用、热切换、重启、异步过期、错摘要、失败回退和旧数据。真实业务路径与离线试算分别核实。
3. 本机管理接口验证来源限制、过期修订号与令牌。检查拒绝把代码包当内容安装、预览不运行、参数变更导致旧批准失效。全权限程序可绕开自律约定，不能把页面开关宣称为进程隔离。
4. 用不同版本的真实差异核验迁移覆盖和遗漏。目录模式、暂存与工作区分歧、删除意图、冲突、语义重复、非法路径和隐私必须有可解释的处理结果。
5. 发布时单列桌面、窄屏、Android 实机、局域网、真实模型与生图服务、正式升级及恢复的验证状态。不要把离线试装当作全部环境已验收。
