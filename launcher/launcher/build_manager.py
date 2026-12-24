"""整包优先。启动和切版只检查、修复缺失项，完整依赖修复需用户主动选择。"""
import os
from pathlib import Path
import shutil
import sys

import psutil
from PySide6.QtCore import QObject, Signal, QProcess, QTimer
from .background import BackgroundTask
from .process_env import ensure_system_env
from .runtime_check import inspect_runtime
from .service_runner import find_bundled_node, find_bundled_python, find_bundled_npm


class BuildManager(QObject):
    step_changed = Signal(str)
    output = Signal(str)
    build_done = Signal(bool, str)

    def __init__(self, project_path, config, parent=None):
        super().__init__(parent)
        self._project_path = project_path
        self._config = config
        self._proc = None
        self._busy = False
        self._timeout = QTimer(self)
        self._timeout.setSingleShot(True)
        self._timeout.timeout.connect(lambda: self._stop("步骤超时"))
        self.use_mirror = True

    def start_build(self, manual=False):
        if self._busy:
            return
        self._busy = True
        self._stopping = ""
        self._manual = manual
        self._steps = []
        self._check()

    def _check(self, verify=False):
        previous = self._config.get("runtime_signature")
        previous = previous if isinstance(previous, dict) else {}
        manual = self._manual and not verify

        def checked(result, error):
            if error or self._stopping:
                self._finish(False, self._stopping or error)
                return
            signature, needs, restored = result
            if restored:
                self.output.emit(f"已从本地 Git 补回 {restored} 个网页文件")
            if not needs:
                self._config.set("runtime_signature", signature)
                self._finish(True, "修复完成" if verify else "运行环境已就绪")
                return
            try:
                self._steps = self._plan(needs)
                if not self._steps:
                    raise RuntimeError("未能生成修复步骤")
                # 中断时保留待修复标记，重启后继续核对，不能只看目录是否已创建。
                pending = dict(previous)
                for key in needs & {"node", "python"}:
                    pending[key] = "pending"
                if not self._config.set("runtime_signature", pending):
                    raise RuntimeError("无法记录修复进度")
            except Exception as exc:
                self._finish(False, f"无法准备修复步骤（{exc}）")
                return
            self._run_next_step()

        BackgroundTask(self, lambda: inspect_runtime(
            self._project_path, previous, manual=manual, verify=verify
        ), checked).start()

    def _plan(self, needs):
        root = Path(self._project_path)
        core, web, vector = root / "agent-core", root / "web-ui", root / "vector-service"
        node = find_bundled_node(root)
        npm = find_bundled_npm(root) or (str(Path(node).with_name("npm.cmd")) if node else "npm.cmd")
        python = find_bundled_python(root)
        steps = []

        def add(name, cwd, cmd, args, timeout=600000):
            steps.append(dict(name=name, cwd=str(cwd), cmd=str(cmd), args=args, timeout=timeout))

        npm_args = ["install", "--no-save", "--no-audit", "--no-fund"]
        if self.use_mirror:
            npm_args.append("--registry=https://registry.npmmirror.com")
        if "node" in needs:
            add("修复后端依赖", core, npm, npm_args)
        if "web" in needs:
            add("准备网页构建工具", web, npm, npm_args)
            add("重新生成网页", web, npm, ["run", "build"], 180000)
        if "venv" in needs:
            cmd = "python.exe" if getattr(sys, "frozen", False) else sys.executable
            add("创建本地 Python 环境", vector, cmd, ["-m", "venv", "venv"], 60000)
        python = python or vector / "venv/Scripts/python.exe"
        if "python" in needs:
            args = ["-m", "pip", "install", "-r", "requirements.txt"]
            if self.use_mirror:
                args += ["-i", "https://pypi.tuna.tsinghua.edu.cn/simple"]
            add("修复向量服务依赖", vector, python, args)
        if "model" in needs:
            add("补全向量模型", vector, python, ["download_model.py"])
        return steps

    def _finish(self, success, message):
        if not self._busy:
            return
        self._busy = False
        self._timeout.stop()
        self.build_done.emit(success, message)

    def cancel(self):
        self._stop("已取消修复")

    def _stop(self, reason):
        if not self._busy or self._stopping:
            return
        self._stopping = reason
        proc = self._proc
        if proc and proc.state() != QProcess.NotRunning:
            # npm.cmd 会创建子进程，只处理当前步骤的后代。
            if proc.processId():
                try:
                    for child in reversed(psutil.Process(proc.processId()).children(recursive=True)):
                        try:
                            child.kill()
                        except psutil.Error:
                            pass
                except psutil.Error:
                    pass
            proc.kill()

    def _run_next_step(self):
        if self._stopping:
            self._finish(False, self._stopping)
            return
        if not self._steps:
            self._check(verify=True)
            return
        step = self._steps.pop(0)
        self._name = step["name"]
        self.step_changed.emit(self._name)
        cmd_path = _resolve_executable(step["cmd"], step["cwd"])
        if not cmd_path or not os.path.isfile(cmd_path):
            self._finish(False, f"找不到 {step['cmd']}，请从完整运行包补回对应工具。")
            return

        self._proc = QProcess(self)
        self._proc.setWorkingDirectory(step["cwd"])
        self._proc.setProcessChannelMode(QProcess.SeparateChannels)
        self._proc.readyReadStandardOutput.connect(self._on_stdout)
        self._proc.readyReadStandardError.connect(self._on_stderr)
        self._proc.finished.connect(self._on_step_finished)

        # 设置环境变量确保 UTF-8 输出 + 路径不丢失
        env = self._proc.processEnvironment()
        env.insert("PYTHONUNBUFFERED", "1")
        env.insert("FORCE_COLOR", "0")
        env.insert("PIP_DISABLE_PIP_VERSION_CHECK", "1")  # embeddable Python 加速
        ensure_system_env(env)

        # 将捆绑的 Node.js 注入 PATH，确保 npm postinstall 脚本（esbuild 的
        # node install.js 等）能通过 cmd.exe 找到 node 命令
        bundled_node_exe = find_bundled_node(self._project_path)
        if bundled_node_exe:
            node_bin_dir = os.path.dirname(bundled_node_exe)
            current_path = env.value("PATH", "")
            if node_bin_dir not in current_path:
                env.insert("PATH", f"{node_bin_dir};{current_path}")

        # 同样将捆绑的 Python 注入 PATH（部分 pip 包 postinstall 可能需要）
        bundled_py = find_bundled_python(self._project_path)
        if bundled_py:
            py_bin_dir = os.path.dirname(bundled_py)
            # Scripts 目录也加入（pip 安装的可执行文件在此），但 embeddable 可能没有
            scripts_dir = os.path.join(os.path.dirname(py_bin_dir), "Scripts")
            current_path2 = env.value("PATH", "")
            for extra in (py_bin_dir, scripts_dir):
                if os.path.isdir(extra) and extra not in current_path2:
                    env.insert("PATH", f"{extra};{env.value('PATH', '')}")

        self._proc.setProcessEnvironment(env)

        self._proc.errorOccurred.connect(self._on_error)
        self._timeout.start(step["timeout"])
        self._proc.start(cmd_path, step["args"])

    def _on_stdout(self):
        data = self._proc.readAllStandardOutput()
        text = _decode_output(data.data())
        if text.strip():
            self.output.emit(text.strip())

    def _on_stderr(self):
        data = self._proc.readAllStandardError()
        text = _decode_output(data.data())
        if text.strip():
            self.output.emit(f"[warn] {text.strip()}")

    def _on_error(self, error):
        if error == QProcess.FailedToStart and self.sender() is self._proc:
            proc, self._proc = self._proc, None
            proc.deleteLater()
            self._finish(False, f"{self._name}无法启动（{proc.errorString()}）")

    def _on_step_finished(self, exit_code, exit_status):
        if self.sender() is not self._proc:
            return
        self._timeout.stop()
        self._proc.deleteLater()
        self._proc = None
        if self._stopping:
            self._finish(False, self._stopping)
        elif exit_code or exit_status != QProcess.NormalExit:
            self._finish(False, f"{self._name}失败（退出码 {exit_code}）")
        else:
            self.output.emit(f"✓ {self._name}完成")
            self._run_next_step()


def _decode_output(data: bytes) -> str:
    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        try:
            return data.decode("gbk")
        except UnicodeDecodeError:
            return data.decode("utf-8", errors="replace")


def _resolve_executable(cmd: str, cwd: str) -> str | None:
    """解析可执行文件路径。

    - 如果是绝对路径 → 直接返回（存在性由调用方检查）
    - 如果是相对路径 → 拼接 cwd 后返回
    - 如果是裸命令名（如 "npm.cmd"）→ 搜索 PATH + 常见安装位置

    返回 None 表示完全找不到（系统未安装该工具）。
    返回路径不代表文件一定存在（调用方需 os.path.isfile 验证）。
    """
    # 绝对路径：直接返回
    if os.path.isabs(cmd):
        return cmd

    # 相对路径：拼接工作目录
    if "/" in cmd or "\\" in cmd:
        return os.path.normpath(os.path.join(cwd, cmd))

    # 裸命令名：搜索 PATH
    import shutil
    found = shutil.which(cmd)
    if found:
        return found

    # PATH 中找不到 → 搜索常见安装位置
    if sys.platform == "win32":
        name_lower = cmd.lower()
        if name_lower in ("npm.cmd", "npm", "node.exe", "node"):
            for base in [
                os.path.expandvars(r"%ProgramFiles%\nodejs"),
                os.path.expandvars(r"%ProgramFiles(x86)%\nodejs"),
                os.path.expandvars(r"%LOCALAPPDATA%\Programs\nodejs"),
            ]:
                candidate = os.path.join(base, "npm.cmd" if "npm" in name_lower else "node.exe")
                if os.path.isfile(candidate):
                    return candidate
        elif name_lower in ("python.exe", "python", "python3"):
            for base in [
                os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python313"),
                os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python312"),
                os.path.expandvars(r"%ProgramFiles%\Python313"),
                os.path.expandvars(r"%ProgramFiles%\Python312"),
            ]:
                candidate = os.path.join(base, "python.exe")
                if os.path.isfile(candidate):
                    return candidate

    # 完全找不到 → 返回 None
    return None
