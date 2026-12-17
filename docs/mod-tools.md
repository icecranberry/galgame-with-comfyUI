# 开发者试点 · 邻舍.EXE 工具 API 1

先用 [MOD 开发指南](./mod-development.md) 核对你的需求是否只涉及生成内容草稿。要查询工具能收到的事件和能返回的数据，可运行 `node agent-core/scripts/mod.mjs points QuickJS`。

本文描述受限的 QuickJS 内容创作工具。编写 Vue 页面、后端事件或生图处理时请看[全栈代码扩展](./mod-extensions.md)，两者不共用授权。

**适合自己写工具或能独立审阅代码的开发者。** 普通玩家只需 [内容 Mod](./mods.md)。工具由本机启动参数单独登记，普通 ZIP、网页上传和数据库记录都不能登记脚本。旧版程序没有这个入口。

先按下文[写一个工具](#写一个工具)创建 `local.counter` 目录，将两段代码分别保存为 `tool.json` 和 `index.js`。

## 先在离线试装台体验

使用 Node.js 22.16 或更新的 22.x。在可信源码或离线工具箱的根目录执行。先查看这两个文本文件，核对实际逻辑、输入、返回值、申请的权限和依赖。不要把来自网上的工具当成普通 Mod 安装。

```powershell
$Tool = 'local.counter'
Get-Content -LiteralPath "$Tool/tool.json" -Encoding utf8
Get-Content -LiteralPath "$Tool/index.js" -Encoding utf8
node agent-core/scripts/mod.mjs inspect-tool $Tool
```

`inspect-tool` 仅静态检查清单、读取入口和计算摘要，不执行脚本。**审阅通过后**，手动将刚才的 64 位 `sha256` 填入下方命令，保留引号。请勿把未知程序输出自动拼接成启动命令。摘要只能确认核对过的字节没有变动。

```powershell
$Digest = '替换为刚才核实的64位摘要'
node agent-core/scripts/mod.mjs sandbox "--mod-tool=$Digest@$Tool"
```

1. 打开终端显示的本机地址。在「更多操作 → 开发工具」核对名称、权限与摘要，点「本次启用」。没有启动参数时，菜单隐藏这个入口。
2. 点击两次「记一次」，应依次看到「第 1 次」「第 2 次」。停用后可清除该摘要的记录。退出试装台会丢弃全部内存状态。

需要接入正式后端时，只在已备份、已停止的独立实例上给原启动命令追加同样的参数。例子从源码根目录运行 `node agent-core/app.js "--mod-tool=$Digest@$Tool"`。正式程序会启动它正常的后台服务。路径相对于进程启动目录，也可用已审阅的绝对目录。最多重复四个参数，每个工具 ID 必须唯一。正式程序遇到无效授权会跳过这批工具，试装台会报告错误。移除参数再启动即可撤销登记。`LINSHE_DISABLE_MODS=1` 下不会加载工具。

## 写一个工具

为自己的工具创建独立目录并使用唯一 ID。仅使用 `tool.json`（最多 8 KiB）和 `index.js`（最多 64 KiB），均为 UTF-8 普通文件。入口是同步函数 `handle(ctx)`，返回可 JSON 序列化的对象。脚本可复用纯计算函数，不接受模块加载、异步任务、文件路径或依赖安装指令。

```json
{
  "id": "local.counter",
  "name": "计次器",
  "apiVersion": 1,
  "type": "tool",
  "version": "1.0.0",
  "permissions": ["storage"],
  "commands": [{ "id": "plus", "label": "记一次" }]
}
```

```js
function handle(ctx) {
  const n = Number(ctx.storage.n || 0) + 1
  return { message: '第 ' + n + ' 次', storage: { n } }
}
```

每个工具可声明 1 至 5 个命令。命令 ID 以小写字母开头，只用小写字母、数字、下划线或短横线，最多 32 字符。`label` 最长 28 字符，`prompt` 可选，最长 64 字符。只有声明 `prompt` 的命令有文本输入框。输入、显示消息、清单与存储均使用普通数据，不渲染工具提供的 HTML。

类型提示见 [SDK 声明](../mods/sdk/index.d.ts)。可以在 JS 里通过 JSDoc 引用 `ToolHandler`，或在 TS 中写 `type Handler = import('相对路径/sdk/index').ToolHandler` 与 `const handle: Handler = ctx => …`，用 `tsc --target es2020 --module none` 编译到单个脚本。不要引入运行时模块。以最终发布的 JS 和 JSON 为审阅对象。改动代码、权限、版本甚至换行都会产生新摘要，重启后需要重新核对。

### 可见数据和权限

每次调用都有 `apiVersion: 1`、`toolId` 和 `kind`。命令的 `kind` 是 `"command"`，另外提供 `command` 和 `text`（最多 256 个 UTF-16 代码单元）。没有输入时传空串。命令可返回 `message`，最多 400 个 UTF-16 代码单元。每项额外能力需在 `permissions` 中显式列出。

| 权限 | 输入 | 可返回的内容 |
| --- | --- | --- |
| `storage` | 仅当前工具 ID 和摘要对应的 `ctx.storage`，初始为 `{}` | `storage` 整体替换该记录，必须是 JSON 对象，最多 8 KiB。不返回时保留原值 |
| `loadout.changed` | 清单成功保存后，收到 `kind: "loadout.changed"`、`activeCount`、`conflictCount` | 只可返回 `{}` 或已授权的 `storage`，不能弹消息或提交内容 |
| `draft` | 不增加输入 | 命令可返回一份 `draft`，必须是同 ID 的有效 API 1 内容清单。由玩家再次预览和确认，正常检查依赖、冲突与版本 |

不提供聊天、用户存档、环境变量、密钥、模型调用、网络、数据库、文件读写、定时器或任意界面挂载接口。事件仅作参考，可能被更新的组合取代，不能用它做结算。工具记录按摘要隔离，版本变化后不会自动继承。保留旧版本原件，若要清空旧记录，请用相应原件和摘要启动后再操作。

### 执行和恢复

- 每次调用都开一个独立进程，使用 [QuickJS 的 WebAssembly 版本](https://github.com/justjake/quickjs-emscripten) 执行纯 JS。仅传入数据，不把 Node 对象交给脚本。解释器内存限额为 8 MiB，栈限额 256 KiB，脚本约 200 毫秒触发中断。主进程在 2.5 秒后强制结束尚未完成的调用，返回总量不超过 64 KiB。
- 这些限制用于减少意外影响。包括 [Node 权限模型](https://nodejs.org/docs/latest-v22.x/api/permissions.html) 在内的限制都不能当作运行恶意程序的安全保证。仅运行自己写的、或已审计且信任的工具。
- 每个工具同时只运行一次。退出、停用、清单发生变化时取消未完成的结果。子进程退出、全部输出校验通过、工具仍启用且清单版本一致时，宿主才写入私有记录。超时、异常、未授权返回或格式错误会停用该工具。检查源文件和权限后再启用。
- 「更多操作 → 停用所有内容包」会同时停止正在运行的工具。全权限代码扩展另行管理。撤销清单操作只恢复内容，不会执行脚本或回滚工具存储。重启后即使保留原启动参数，也要手动点「本次启用」。
