# Gemma 管理器通用版 1.0.0 · Windows x64

在单张 NVIDIA 显卡上管理 PolyStrata 的纯文本 Gemma 服务。解压到当前用户可写的独立目录。首次使用先阅读下方快速配置，或把同包的 **AGENT.txt** 和解压路径交给本机编程助手。程序不会自行安装驱动、下载模型、注册服务或开启登录自启。

**需要立即停机时，双击同一目录的 EmergencyStop.exe。** 它会锁定暂停，取消本目录注册的当前用户登录项，通知守护和管理器退出，仅对路径、PID 和启动时刻均匹配的本目录实例执行超时停止。管理器的专属 Windows 作业对象会一同释放其模型进程树。程序不按名称结束进程，不更改其他安装的自启项。查看 logs/EmergencyStop.exe.log 确认是否完成。处理故障后手动打开管理器，在托盘选择「恢复自动管理」。普通重启不会解除锁定。

## 快速配置

1. 需要 64 位 Windows 10/11、.NET Framework 4.8、可用的 nvidia-smi、已验证的 PolyStrata terminal 环境（Python 3.10+、serve/server.py、strata-poly.exe、单文件 Gemma GGUF）。使用独立的文本配置。不要将本包覆盖在其他版本上，避免两个管理器管理同一个引擎。发行包不含模型、引擎、API 密钥或自用版的改版引擎。
2. 先单独跑通本地普通对话、流式对话和 JSON 生成。等待现有任务结束后，退出要交给本工具管理的那一份测试服务，释放显存。不要关闭其他人的服务。
3. 在解压目录复制 setup.example.json 为 setup.json，按下表修改。路径可用正斜杠。引擎文件与 Python 必须可信，配置会决定启动的本机程序。
4. 在该目录的 PowerShell 中执行以下命令。将示例中的 Python 换成实际环境。第一条命令只预览，确认识别的游戏路径和资源预算后才应用。

~~~powershell
$python = 'E:/PolyStrata/terminal/.venv/Scripts/python.exe'
& $python -I -B -X utf8 .\configure.py .\setup.json
& $python -I -B -X utf8 .\configure.py .\setup.json --apply
& $python -I -B -X utf8 .\configure.py --check
~~~

5. 成功后双击 GemmaManager.exe。右键系统托盘 G 图标查看状态、资源方案和日志。检查实际模型地址和加载状态，测试邻舍连接。默认端口的 API 基础地址为 http://127.0.0.1:18080/v1 。已使用 Magpie 时只更新本地上游，邻舍仍指向网关。修改配置前退出托盘。重新执行 --apply 会备份原 config.json 到 backup，setup.json 是下一次生成配置的依据。

## setup.json 字段

| 字段 | 填法 |
| --- | --- |
| Terminal | 已安装的 PolyStrata terminal 绝对目录 |
| EngineConfig | 原始引擎 JSON 名称或绝对路径。留空只在目录中有唯一 strata-*gemma*.json 时自动选择 |
| Python | 留空使用 Terminal 下的 .venv/Scripts/python.exe。也可指定同环境解释器绝对路径 |
| Port | 专用模型服务端口，默认 18080。只监听 127.0.0.1，端口被占用时暂停 |
| ComfyPort | 本机 ComfyUI 端口，默认 8188。没有生图服务可填 0，禁用启动前队列检查 |
| ImageControlPort | 默认 0，关闭邻舍生图通知。可选独立本机端口，见下文 |
| GpuIndex | 按 nvidia-smi 顺序的单个 GPU 编号，默认 0 |
| ContextCap / BatchCap | 上下文和提示批量上限，默认 16384 / 512。不得高于实际验证的值 |
| MinReserveMiB | 0 为自动预留，正数只提高最低预留量，不指定模型占用 |
| GameRequests | 用户指定的游戏名称、主程序文件名或 exe 绝对路径数组。空数组表示不监听 |
| GameRoots | 可选游戏库子目录数组。不要填盘符根目录。每个目录搜索最多七层、8000 个目录 |
| AutoRetry | 是否恢复已经就绪后意外退出的模型，默认 false |
| WatchEnabled | 是否由管理器启动 GemmaWatch 守护托盘，默认 false。无需单独运行 GemmaWatch |

例如填写 "GameRequests": ["GameDemo.exe", "E:/Games/Other/bin/Other.exe"] 和 "GameRoots": ["D:/Games"]。配置器查找同名运行进程、Steam 库、Epic 清单、Windows 安装记录和指定目录，生成 Games 中的主程序完整路径。找不到或匹配不唯一时不会写入。核对路径后再应用，避免把启动器作为游戏。游戏搬家后重新生成。若游戏受保护而无法读取路径，运行时按已确认的完整文件名避让。

## 资源与游戏

每次加载前读取显存总量与空闲量、物理内存总量与可用量、GGUF 大小。对系统和计算缓存预留空间，按 GPU 与主存两者的余量降低上下文和批量，写入 state/plan.json。8、12、16 GB 级别常用起点分别为 4096/128、8192/256、16384/512。余量很小时降至 2048/64，仍不足就暂停。32K 只在明确设定上限且余量充足时尝试。参数为保守估算，实际显存需求取决于引擎、量化和输入。程序不替换权重，不承诺 8 GB 可运行 Q8。资源不足时释放占用或另行验证较低量化。返回码 75 表示资源不足，78 表示配置或探测失败。

程序仅改写安装目录内的运行副本，保留原始模型、引擎 JSON 和启动脚本。state、logs、setup.json、config.json、backup 和引擎原有日志都应留在本机，可能含路径、模型数据或服务凭据。不要把使用过的目录重新压缩发布。

支持 Windows 进程事件，权限不足时每 5 秒轮询。任一指定游戏启动会关闭本工具的模型进程树，可能中断当前文字回复。最后一个游戏退出后等待 5 分钟，再检查队列和资源。手动「立即加载」可跳过冷却，不能绕过正在运行的游戏。登录自启时同样等待登录满 5 分钟。

## 邻舍生图通知（可选）

配合本机 ComfyUI 8188 和支持生图通知的邻舍版本使用。在 setup.json 中为 ImageControlPort 分配单独空闲端口。将 agent-core/.env 的 LLM_IMAGE_PRIORITY_MANAGER_PORT 设为相同值并重启后端。启用前确认 PolyStrata 的 /v1/status 无需凭据且能报告 loaded 和 activity.in_flight。仅接受带约定标头的本机通知。等待推理空闲后卸载专属 Gemma，为生图提交保留 15 秒，之后检查 ComfyUI 队列与资源再加载。生图控制只接收事件，不接收聊天正文。它和自用版的动态专家调度不同，采用整模型分时卸载。

手动提交到 ComfyUI 前，请先「暂停并卸载」。本工具不调用 /free，不会主动释放其他工作流的模型。队列空闲但显存仍不足时先手动释放再恢复。若通知功能不兼容，移除对应环境变量并将 ImageControlPort 设为 0，继续手动切换。

## 故障保护与回滚

- 先验证无守护的手动运行，之后才按需启用 AutoRetry、WatchEnabled。托盘的登录自启开关独立控制。不要再创建计划任务或第二个守护。
- 两层共享 state/retry 计数，等待 10、30、90 秒，三次仍失败即锁定。服务持续就绪 5 分钟才自动清零。手动暂停、正常退出、启动失败、显存不足和端口冲突不会触发反复拉起。
- 查看 logs/GemmaManager.exe.log、logs/GemmaWatch.exe.log、logs/server.log、logs/engine.log。若需停用，运行 EmergencyStop.exe，核对日志，恢复邻舍或网关原连接和环境变量，再按需从 backup 恢复配置。先停用再移动目录。
- CLI 支持 GemmaManager.exe --pause 和 GemmaManager.exe --resume。恢复会解除锁定和清除失败计数，仅在处理完故障后手动使用。不要把 --resume 写进自启。
- 发布人员在源码目录用 PowerShell 运行 .\build.ps1 -Output <新的输出目录>。脚本使用系统 .NET Framework 编译器，仅打包白名单文件，生成 ZIP、包外 SHA256 和包内 SHA256SUMS.txt。校验值用于检查文件一致性，不能代替来源验证或代码签名。
