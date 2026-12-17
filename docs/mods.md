# 邻舍.EXE Mod 玩家与内容作者手册

想按功能查可修改的模块和注入点，请看 [MOD 开发指南](./mod-development.md)。想把常用模块移到前面，请在桌面主栏直接拖动，或到带导航的 Mod 详情中展开「来源与接口 → 导航排序」调整一级入口与子页。切换设备时，按[换机指南](./mod-transfer.md)单独带上布局。

在运行邻舍的电脑上用 `localhost` 或 `127.0.0.1` 打开「设置 → Mod 管理」。旧版客户端没有加载器，需要先使用带此入口的宿主。**离线工具箱可单独试装，不修改旧安装或原存档。** 本版不为小镇玩法或游戏模块提供扩展入口。

「已安装」列出内容包和代码扩展，点击卡片可查看详情，右侧开关可直接启停。点「导出」可将单个 Mod 打包为 ZIP 发给朋友。[本地开发的 Mod](./mod-development.md#本地开发与直接分享) 也会直接出现在这里。首次启用后可直接修改文件并刷新调试。发布后作者继续使用本地项目，其他人通过市场或仓库链接安装并检查更新。右上角「⋯」打开「更多操作」。在「市场」浏览 GitHub 上带 `linshe-mod` 主题的公开仓库，或在「导入 Mod」粘贴仓库链接预览。工坊和按仓库检查更新需要联网。安装与更新见[导入导出指南](./mod-transfer.md)，发布规则见[开发指南](./mod-development.md#发布到-github)。

| 手里的文件 | 适合做什么 | 怎么使用 |
| --- | --- | --- |
| `mod.json` 或只含这一个文件的 ZIP | 配色、衣服库、照相馆背景、世界书、本轮对话提示 | 「导入 Mod」或拖入管理页 |
| 含 `extension.json` 的 ZIP | 页面、角色逻辑和生图处理 | 预览时核对所含程序，确认安装即允许该版本在启用时运行。详见[全栈扩展手册](./mod-extensions.md) |
| 含 `collection.json` 的 ZIP | 分享整套搭配、更新或换机 | 可拖到管理页并逐项勾选。详见[导入导出和换机](./mod-transfer.md) |
| `linshe-source/1` JSON | 改写组件、服务、数据结构及其他源码 | 先[逐个差异复核和组装](./local-changes-to-mod.md)，另行构建 |
| `tool.json` 与 `index.js` | 生成候选内容的受限开发工具 | [QuickJS 开发工具](./mod-tools.md)单独登记 |

旧用户可直接把[本地修改转 Mod 指南](./local-changes-to-mod.md)交给自己的 Agent。不要把整个安装目录、数据库或工具箱 ZIP 放进「导入 Mod」。

## 五分钟试装

用 Node.js 22.16 或更新的 22.x，完整解压工具箱。在 Windows 上双击 `START-EMPTY.cmd`，或从工具箱根目录运行以下命令。源码用户先安装 `agent-core` 和 `web-ui` 的项目依赖。

```powershell
node agent-core/scripts/mod.mjs sandbox
```

打开终端打印的本机地址，试装台从空清单开始。点击「导入 Mod」选择自己的文件，核对内容后确认安装。点击卡片查看具体改动，用右侧开关切换启用状态。仅离线试装台提供「更多操作 → 试运行」，可按关键词、会话和时段预览世界书及对话提示，不调用模型。

试装台使用内存数据库，浏览器刷新保留当前组合，Ctrl+C 退出进程后清空。请先导出要保留的包。代码扩展仍拥有本机权限，启用前请检查源码与来源。

## 内容包管理和恢复

- 「导入 Mod」可以多选 JSON 或 ZIP，也可从组合里挑选。普通导入采用包中内容开关和排列，已有同摘要代码沿用本机开关。只想更新时用「仅更新已安装、内容有变化的 Mod」保留当前开关、顺序和有效字段选择。只处理内容补丁时也可点「逐项查看内容补丁」。同一次导入不能出现两个同类同 ID 的包。确认前请核对前置、暂停范围和冲突。
- 可在内容包详情的「查看完整内容 → 加载顺序」调整多个包的顺序。多个包对同一项设置写入不同值时，「已安装」会提示未处理的冲突。点开相关 Mod 的「查看冲突」可单独指定或取消指定。必需前置优先。缺失、停用或版本不符时依赖包会暂停。加载循环和显式互斥会阻止同时启用。同一项设置默认采用最后加载的值。手工指定的来源被暂停时，自动退回可用来源，重新启用后恢复指定。文字设定若在语义上互相矛盾，需要手动取舍。
- 在「已安装」点开内容包，为它的世界书指定适用世界观，展开「选择词条」逐条停用。个人原书优先使用预算，原书明确关闭时不叠加。没有原书时使用临时词条。世界观选择只限制世界书，其他内容如 `chat.prompts` 仍对整台宿主生效。
- 分享完整内容或备份个人设置，请用「更多操作 → 导出与备份」。
- 「撤销上一步」只保留一次内容管理历史。衣服库等已打开的界面可能需要重开。停用影响后续读取，不撤回已发送的消息、生成的图片或已经保存的数据。
- 旧预览版若装有已退役的小镇内容，整包暂停并保留原件供导出。可以导出备份后换用作者提供的兼容版本。自行改过的包请在副本里去掉退出支持的字段，再用 `check` 校验。
- 配色影响阅读时点「更多操作 → 暂用原色」，或打开 `#/settings/mods?original=1`。清单损坏时先备份，再用管理页恢复或重置。
- 紧急停用时关闭原后端，在独立 PowerShell 中设置 `$env:LINSHE_DISABLE_MODS='1'` 并重新启动带 Mod 支持的宿主。该进程跳过内容包、QuickJS 工具和代码扩展，管理操作锁定。关闭该终端即可丢弃临时环境变量。**已编译的源码修改仍在，需要换回未改动的构建。** 不要同时启动两个操作同一存档的后端。

## 写第一个内容包

把下面的内容保存为 UTF-8 的 `mod.json`。它只在私聊提到「散步」时补一条参考，不增加模型调用。

```json
{
  "id": "local.river-walk",
  "name": "河岸散步",
  "version": "1.0.0",
  "apiVersion": 1,
  "type": "content",
  "contributes": {
    "chat.prompts": [
      {
        "id": "light",
        "channel": "private",
        "keys": ["散步"],
        "text": "如果谈到傍晚散步，可以提到河边刚亮起的灯。"
      }
    ]
  }
}
```

包 ID 由至少两段小写英文、数字和短横线组成，首段以字母开始，用点分隔，总长不超过 64。保留 ID 和条目标识便于升级，修改内容时递增 `x.y.z` 版本。可加 `author` 和 `description`。声明依赖可用 `"dependencies": {"local.base": "^2.0.0"}`。`loadAfter` 仅在所列包存在且启用时排序，`conflicts` 声明不能同时加载的包。三类包的依赖分开计算。

| 内容字段 | 用法与限制 |
| --- | --- |
| `chat.prompts` | 每包 24 条。`channel` 可为 `private`、`group`、`both`。可选 `keys` 按当前输入做不区分大小写的字面包含匹配，可选 `hours` 为 0–23 的整点数组。两种条件同时填写时都要满足。`text` 最多 360 个字符。全体启用包合计最多 128 条，每轮按顺序最多取 8 条，连同换行最多 720 个字符，私聊还会受现有提示预算限制。 |
| `lorebook.entries` | 每包 48 条，合计 256 条。必填 `id`、关键词数组 `key` 和 `content`，可选 `comment`、`order`。不启用正则、宏或递归。仅在接入的世界书入口生效。 |
| `clothing.entries` | 每包 256 条。必填全局唯一的 `tag`、`label`、`description`、类别数组 `categories`。可加 `subcategories` 和最多 32 个搜索别名 `aliases`。只增加衣服库选项，不强制换装。 |
| `clothing.categories` | 每包最多 24 个 `{ "value": "书房系列", "label": "书房系列" }`，含原版最多 64 个分类。条目用分类的 `value`。可使用本包或必需前置声明的分类。同名同显示名共享，显示名冲突需先统一。 |
| `studio.backgrounds` | 每包 48 条，合计 256 个新增背景。必填 `id`、`category`、`label`、`description` 和英文单行 `prompt`。完整背景 ID 为 `mod.包ID.局部ID`。 |
| `patches` | 每包最多 256 项。仅支持 `replace`。主题可替换列出的六位十六进制色值，衣服可改 `label / description / aliases / categories / subcategories`。`catalog.clothing` 的 `order` 字段用分类值数组调整排列，其余分类保持相对顺序。背景可改 `label / description / prompt`。同包不能重复改一个字段，修改其他包新增的条目时声明必需依赖。 |

补丁例子为 `{"target":"theme.warm","field":"--accent","op":"replace","value":"#347D70"}`。其他目标使用 `theme.dark`、`clothing.<tag>` 或 `background.<完整背景ID>`。先运行 `targets` 查看可用的原版标识和类别。

单包最多 256 KiB，ZIP 允许一层外部目录。不要混入脚本、说明或图片。最多安装 80 个内容包，已安装内容总量上限 4 MiB。内容会进入模型上下文，审查文案时也应排除隐私和诱导性指令。不要把密钥、聊天和个人档案放进包。

内容包可以将来源与许可正文放入 `licenseText`，最多 8192 个字符。会保留在独立包和组合包中，可在「Mod 详情」中查看。代码扩展则使用单独的 `LICENSE` 文件。

## 作者命令

在可信项目或完整解压的工具箱根目录执行。将上文的文件保存到 `my-mod/mod.json`，或把 `my-mod` 换成你的内容包目录。输出使用新路径。`pack` 只打包 `mod.json`。

```powershell
node agent-core/scripts/mod.mjs help
node agent-core/scripts/mod.mjs schema
node agent-core/scripts/mod.mjs targets
node agent-core/scripts/mod.mjs check my-mod
node agent-core/scripts/mod.mjs probe my-mod --text "去河边散步吧" --hour 21 --channel private
node agent-core/scripts/mod.mjs pack my-mod content.zip
node agent-core/scripts/mod.mjs check content.zip
```

`check` 和 `probe` 用命令中的顺序表达偏好，前置优先。返回 0 表示组合可加载，2 表示有包暂停，1 表示校验失败。同一字段的合法覆盖不会导致非零状态。`schema.json`、`targets.json` 也随工具箱提供。维护者见[宿主说明](./mod-host.md)。
