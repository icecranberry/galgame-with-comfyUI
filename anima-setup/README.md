# 邻舍绘图环境安装助手

Windows 10/11 x64，使用系统 .NET Framework 4.8。首次使用时，点「开始安装/导入Anima」，按向导联网安装 Comfy Desktop，再在里面安装并启动画图引擎 ComfyUI。保持助手运行，它会导入包内的 Anima 模型及配套文件（Base、Turbo、文本编码器和 VAE，共 4 个文件），并为邻舍保存连接地址。看到「绘图环境已就绪」后，保持 ComfyUI 运行，打开邻舍即可画图。已有 ComfyUI 时，提前启动它可跳过软件安装。

## 分发

每个版本均含同名的 ZIP、EXE 和 SHA-256 清单。只发一个文件时，发完整 ZIP。请用户完整解压到单独的文件夹，保留解压后的目录结构，运行根目录的安装助手。

| 版本 | 发行目录 | ZIP 内的入口 | 资源目录 | 使用说明与声明 |
| --- | --- | --- | --- | --- |
| 中文版 | 中文版 | 邻舍绘图环境安装.exe | 安装资源 | Licenses/使用说明与声明.txt |
| 国际版 | International | Linshe Anima Setup.exe | Resources | Licenses/NOTICE.txt |

中文版固定简体中文。国际版按 Windows 显示语言自动选择英语、简体中文、日语、俄语、德语或法语。未匹配时使用英语。开始安装前可从右上角切换语言。语言选择仅影响本次助手界面，官方向导、原版许可和模型文件名保持原样。

- 免解压方式为同目录放置同名的 EXE 与 ZIP，双击 EXE。也可只从原名 ZIP 中提取安装程序到压缩包旁边。助手优先使用同级资源目录中的官方安装包，其次读同名 ZIP，最后读原名 ZIP。不能只发小 EXE。请不要混用不同版本的安装助手和资源。
- 当前 8 GB 以上的单个 Windows 可执行文件在 Windows 10 无法启动，且超出 Authenticode 的 4 GB 签名限制。请使用小安装程序加独立数据的结构。
- 发布前可使用受信任的发布者代码签名证书和时间戳对小 EXE 签名。安装助手未签名时，即使内含的官方安装程序签名正确，SmartScreen 也可能警告。Anima 受 CircleStone Labs 非商业许可约束。
- 保留 Licenses 下的两份许可和本版声明文件。按 [AGPL 第 6(d) 条](https://github.com/Comfy-Org/Comfy-Desktop/blob/v1.3.0/LICENSE#L1950-L1970) 在线分发时，在下载页面的安装包旁同步提供 [Comfy Desktop 1.3.0 对应源码](https://github.com/Comfy-Org/Comfy-Desktop/archive/refs/tags/v1.3.0.zip)，确保持续免费可用。若上游失效，请及时补充对应版本镜像。

## 运行逻辑

### 使用 Comfy Desktop

参考官方的 [Windows 首次安装](https://docs.comfy.org/zh/installation/desktop/install) 和 [构建管理](https://docs.comfy.org/zh/installation/desktop/usage/instance-management)。首次启动可能直接进入「在此 PC 上安装 ComfyUI」，也可能已到主页。若已在设置窗口，直接核对硬件、版本与可用空间，按需选择安装位置，自行阅读并决定是否接受条款，联网点击「安装」。若在主页，先从主页或「构建」页打开「新建构建」。有本地构建时直接启动，无需新建。

助手每轮读取 Desktop 的构建和进程记录。需要手动操作时使用珊瑚色标题并隐藏滚动进度条。只有云端或远程构建时提示本地安装；安装或更新期间引导查看进度；已安装但未检测到进程时引导启动；安装失败时引导查看错误。检测到本地进程后开始检查服务，持续 90 秒未就绪会提示查看日志并继续探测。

顶部步骤固定为「准备引擎 → 导入模型 → 配置完成」。卡片显示重启引擎、核对模型等当前操作，检查通过并保存地址后第三步才显示绿色对勾。首次安装软件和画图引擎需要联网，包内的 Anima 模型及配套文件（约 7.71 GiB）无需另行下载。

窗口标题同步显示当前任务。各阶段单独计时，等待时显示「已等待」，导入和检查文件时显示「已用时」。运行期间主按钮只会最小化助手，右上角关闭保留退出确认。检测到 Desktop 正在安装或更新本地构建时不设等待上限，离开构建阶段后重新给本地服务 60 分钟启动时间。官方程序安装向导仍限 60 分钟，模型写入后的重启单独等待原构建，最长 6 分钟。

构建失败时，助手会在进入失败状态时发送一次 Windows 通知，后台窗口同时闪烁任务栏图标。重试后继续检测。若等待手动启动超过 15 秒且助手在后台，也会提醒一次。Windows 通知设置可能影响横幅显示。

1. 通过卸载信息、现有进程及默认安装目录识别 Desktop。只在找不到时打开包内经哈希校验的官方安装向导。启动前通过 Windows 信任检查并确认发布者。由用户自行接受官方条款和选择环境。
2. 读取当前用户的 Desktop 实例记录，交叉核对进程、启动时间、监听端口和本地服务。若未启用自动启动，用户需要在 Desktop 启动一次本地实例。多个运行实例由用户选择。
3. 使用本地 /internal/folder_paths 和 Desktop 目录设置的交集，查找本机固定磁盘上的模型目录。按邻舍工作流文件名校验，冲突时停止，不替换已有文件。新增文件先写临时文件并核对 SHA-256，全部通过后再改为正式名称。中断后可重试。
4. 仅实际新增文件时等待当前队列清空，通过本地 Manager 的 /v2/manager/reboot 请求 Desktop 重启当前实例，并用三个加载器的 /object_info 确认模型。重启失败需要手动重启实例，不强杀进程。安装前应保存工作流并暂停新任务。
5. 解压模式会复核目标模型和同名源文件。仅清理本版资源目录中与发行版哈希一致、且不属于活动模型库的四个模型副本。保留只读文件、占用中的文件、重解析路径和其他文件。ZIP 模式不清理原始压缩包。再次启动时优先核对已安装模型，若需要修复已清理的文件，请重新解压。
6. 退出前按本次核验结果提示。未确认就绪时需确认两次，返回等待不会取消安装。就绪后只需确认一次。退出助手不会代替用户关闭官方安装向导。
7. Desktop 的 comfy-procs 记录和 ComfyUI 内部接口可能随版本变动。更换官方版本时需复查进程记录、发布者及重启流程。

### 已有 ComfyUI

先用原来的方式启动本机 ComfyUI，然后再点「开始安装/导入Anima」。助手检测当前 Windows 账户下通过回环地址访问的服务，支持便携版、整合包和自定义端口。若有多套，按浏览器里的地址选择，取消选择不会写入。未找到运行中的服务时，助手会直接打开 Comfy Desktop 或它的官方安装向导。

便携版和整合包不依赖 Desktop 的实例记录或 Manager。助手核对进程、启动时间、监听端口、系统信息和三个加载器，再交叉检查当前模型路径与本机安装目录。常规的 python_embeded、python 和虚拟环境目录可以自动识别。独立 Python、定制模型库或没有目录接口的旧版本可能需要手选当前实例的 models 文件夹。无法确认目录时不会猜测写入位置，目录接口不可用时保留解压副本。

导入后直接确认 ComfyUI 是否已经识别模型，不自动重启第三方程序。若模型还没有出现在列表中，保存工作流，用原启动器重启后点「重试」。

### 自动连接邻舍

安装助手 1.6.1 在模型校验通过后，将本机地址、模型根目录和本次导入标识写入当前用户的 `%LOCALAPPDATA%\Linshe\comfyui.json`。若发生重启，使用重启后的端口。安装助手不直接修改项目配置。

邻舍启动器 1.3.0 会在启动时和导入记录更新后检查本机服务。优先连接导入时验证的实例，端口变动时通过模型目录重新识别。若邻舍服务已由启动器启动，启动器会通过该服务的设置接口更新地址并重连。尚未启动时在下次启动时自动接入。已指定的远程服务和外部环境变量 `COMFYUI_URL` 保持不变。完成页的「复制地址」仅供需要另用地址时使用。

## 重建

使用 Windows PowerShell 或 PowerShell 7、Python 3.13 及以上和系统 .NET Framework 4.8 编译器。工作目录放在项目外，准备以下原文件，文件名及哈希见 build.py。

- [官方 Windows x64 更新清单](https://download.todesktop.com/241130tqe9q3y/latest.yml) 中的 1.3.0 x64 安装程序，重命名为 Comfy Desktop Setup 1.3.0 x64.exe。核对清单中的 SHA-512 与 Authenticode。
- [Desktop v1.3.0 许可](https://raw.githubusercontent.com/Comfy-Org/Comfy-Desktop/v1.3.0/LICENSE)，保存为 LICENSE。无需下载源码压缩包。
- [Anima 许可](https://huggingface.co/circlestone-labs/Anima/raw/main/LICENSE.md)，保存为 Anima-LICENSE.md。保留原始字节。
- 模型根目录包含 diffusion_models、text_encoders 和 vae。可以按顺序传入多个根目录。使用 [Bedovyy 的 Anima Base v1.0 INT8 ConvRot](https://huggingface.co/Bedovyy/Anima-INT8) 以及 [CircleStone 的 Anima Turbo v1.1 BF16、Qwen 3 0.6B 和 VAE](https://huggingface.co/circlestone-labs/Anima/tree/main/split_files)。后两类权重沿用邻舍文件名。

在仓库根目录执行下列命令。使用干净的工作目录，避免覆盖旧版本。

~~~powershell
$work = 'D:\Build\Anima'
$models = 'D:\Comfy-Desktop\ComfyUI-Shared\models'
python anima-setup/build.py resources $work $models
python anima-setup/build.py compile $work $models
# 如有代码签名证书，在此处签署工作目录下 zh-CN 和 en 两个子目录里的安装助手
python anima-setup/build.py finish $work $models
~~~

默认构建两个版本。若只需要一个版本，每条命令末尾都加上同一参数，中文版用 `--lang zh-CN`，国际版用 `--lang en`。也可通过 `all` 一次构建未签名版。

在 `strings.json` 维护助手界面译文。只修改界面文案和样式时，可在 finish 前重新执行 compile。修改 `NOTICE.txt` 或 `NOTICE.en.txt` 后需要在干净的工作目录重新打包，因为发行包和助手会同时校验这些文件。

产物位于工作目录上一级的“中文版”和 International 目录，分别以 `-r6-zh-CN` 和 `-r6-en` 结尾。finish 自动生成 EXE 和 ZIP 的 SHA-256 清单。运行小 EXE 时传入 --verify 可以只校验完整发行包，退出码 0 表示全部匹配，1 表示包不可用，2 表示已有助手运行。模型副本已清理的解压目录不再是完整发行包，请使用原始 ZIP 校验。
