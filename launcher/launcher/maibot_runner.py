"""
MaiBot 运行器 —— 管理 MaiBot 与 SnowLuma 两个外部服务进程。

目录结构（项目根目录下的一键包）:
  MaiBot-Container/
    MaiBot/            # MaiBot 本体（自带 python/ 便携环境）
      bot.py
    Snowluma/          # SnowLuma 连接器（自带 node.exe）
      index.mjs
    start.bat          # 独立启动脚本（用户也可手动双击）

两个服务端口:
  MaiBot    → 8001（后台页面 http://127.0.0.1:8001/）
  SnowLuma  → 5099（后台页面 http://127.0.0.1:5099/）
"""
import os
import re
import shutil

import psutil

from PySide6.QtCore import QObject, QProcess, Signal, QThread, QTimer

from .service_runner import ServiceWorker, _available_port, _decode_output, find_bundled_python
from .process_env import ensure_system_env

MAIBOT_PORT = 8001
SNOWLUMA_PORT = 5099


def maibot_root(project_path: str) -> str:
    return os.path.join(project_path, "MaiBot-Container")


def maibot_installed(project_path: str) -> bool:
    return os.path.isdir(maibot_root(project_path))


MAIBOT_SOURCE_DIR = os.path.join("MaiBot-Container", "MaiBot")
MAIBOT_VENV_PY = os.path.join(MAIBOT_SOURCE_DIR, ".venv", "Scripts", "python.exe")
MAIBOT_REQUIREMENTS = os.path.join(MAIBOT_SOURCE_DIR, "requirements.txt")
MAIBOT_EMBEDDED_PY = os.path.join(MAIBOT_SOURCE_DIR, "python", "python.exe")

_MAIBOT_DEPS_CHECK = (
    "import aiohttp, fastapi, numpy, pydantic, "
    "maim_message, maibot_dashboard, faiss, pyarrow, playwright"
)


def maibot_python(project_path: str) -> str | None:
    """优先使用 MaiBot 包内便携 Python，其次邻舍捆绑 Python，最后回退 venv。"""
    embedded = os.path.join(project_path, MAIBOT_EMBEDDED_PY)
    if os.path.isfile(embedded):
        return embedded
    venv_py = os.path.join(project_path, MAIBOT_VENV_PY)
    if os.path.isfile(venv_py) and _venv_base_ready(venv_py):
        return venv_py
    bundled = find_bundled_python(project_path)
    if bundled:
        return bundled
    return None


def _venv_base_ready(venv_py: str) -> bool:
    """检查旧 venv 指向的 Python 是否真的存在，兼容老用户已装 C:\\Python313 的情况。"""
    cfg = os.path.join(os.path.dirname(os.path.dirname(venv_py)), "pyvenv.cfg")
    try:
        with open(cfg, "r", encoding="utf-8") as f:
            for line in f:
                if line.lower().startswith("home"):
                    home = line.split("=", 1)[1].strip()
                    return os.path.isfile(os.path.join(home, "python.exe"))
    except Exception:
        return False
    return False


def maibot_uv_available() -> bool:
    return shutil.which("uv") is not None


def maibot_launch_command(project_path: str) -> tuple[str | None, list[str]]:
    """返回 MaiBot 启动命令与参数；没有本地 Python 时用官方 uv 兜底。"""
    python_exe = maibot_python(project_path)
    if python_exe:
        return python_exe, ["bot.py"]
    if maibot_uv_available():
        return shutil.which("uv"), ["run", "python", "bot.py"]
    return None, ["bot.py"]


def maibot_source_dir(project_path: str) -> str:
    return os.path.join(project_path, MAIBOT_SOURCE_DIR)


def maibot_requirements(project_path: str) -> str:
    return os.path.join(project_path, MAIBOT_REQUIREMENTS)


def maibot_deps_ready(python_exe: str) -> bool:
    """快速检查 MaiBot 关键依赖是否已装入指定 Python。"""
    try:
        import subprocess as _sp
        _kwargs = {}
        if os.name == "nt":
            _kwargs["creationflags"] = getattr(_sp, "CREATE_NO_WINDOW", 0)
        result = _sp.run(
            [python_exe, "-c", _MAIBOT_DEPS_CHECK],
            capture_output=True,
            timeout=30,
            **_kwargs,
        )
        return result.returncode == 0
    except Exception:
        return False


def _maibot_services(project_path: str) -> dict:
    return {
        "maibot": {
            "name": "maibot",
            "display": "MaiBot",
            "port": MAIBOT_PORT,
            "health_path": "/",
            "cwd": MAIBOT_SOURCE_DIR,
            "get_cmd": lambda p: maibot_launch_command(p)[0],
            "get_args": lambda: maibot_launch_command(project_path)[1],
            "env": {"PYTHONUTF8": "1", "MAIBOT_WEBUI_USE_LOCAL_DASHBOARD": "1"},
        },
        "snowluma": {
            "name": "snowluma",
            "display": "SnowLuma",
            "port": SNOWLUMA_PORT,
            "health_path": "/",
            "cwd": os.path.join("MaiBot-Container", "Snowluma"),
            "get_cmd": lambda p: os.path.join(p, "MaiBot-Container", "Snowluma", "node.exe"),
            "get_args": lambda: ["index.mjs"],
        },
    }


# ── 输出清洗 ──

_ANSI_RE = re.compile(
    r"\x1b\[[0-9;?]*[ -/]*[@-~]"      # CSI 序列（颜色/光标控制）
    r"|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)"  # OSC 序列（窗口标题等）
)


def sanitize_output(text: str) -> str:
    """去掉 ANSI 颜色/控制序列，处理 \\r 覆盖行（进度条取最后一段）。"""
    text = _ANSI_RE.sub("", text)
    lines = []
    for seg in text.split("\n"):
        seg = seg.rstrip("\r")  # \r\n 拆分后的行尾残留
        if "\r" in seg:  # 行内 \r 覆盖（进度条）→ 取最后一段
            seg = seg.split("\r")[-1]
        lines.append(seg)
    return "\n".join(lines)


def _check_ports() -> str | None:
    """独立启动的 MaiBot 也属于外部进程。占用时提示用户，绝不按端口杀进程。"""
    for port in (MAIBOT_PORT, SNOWLUMA_PORT):
        try:
            _available_port(port, set(), fixed=True)
        except OSError:
            return f"端口 {port} 已占用或不可用，请先检查其他运行中的服务"
    return None


class _MaiBotEnvCheckWorker(QObject):
    """后台线程执行 MaiBot 依赖检查，避免阻塞 GUI。"""

    result = Signal(bool)

    def __init__(self, python_exe: str):
        super().__init__()
        self._python_exe = python_exe

    def run(self):
        self.result.emit(maibot_deps_ready(self._python_exe))


class MaiBotRunner(QObject):
    """MaiBot + SnowLuma 双服务的启停与输出转发。"""

    output = Signal(str, str)                  # (service_key, text)
    status_changed = Signal(str, str, object)  # (service_key, status, pid)
    health_changed = Signal(str, bool)         # (service_key, healthy)
    all_stopped = Signal()

    def __init__(self, project_path: str, parent=None):
        super().__init__(parent)
        self._project_path = project_path
        self._workers: dict[str, ServiceWorker] = {}
        self._env_check_thread: QThread | None = None
        self._install_proc: QProcess | None = None
        self._cancelled = False
        self._children: list[psutil.Process] = []
        self._child_timer = QTimer(self)
        self._child_timer.setSingleShot(True)
        self._child_timer.timeout.connect(self._stop_children)

        for key, svc_def in _maibot_services(project_path).items():
            worker = ServiceWorker(svc_def, project_path, self)
            worker.output.connect(self._on_worker_output)
            worker.status_changed.connect(self._on_worker_status)
            worker.health_changed.connect(self.health_changed)
            self._workers[key] = worker

    @property
    def maibot_worker(self) -> ServiceWorker:
        return self._workers["maibot"]

    @property
    def snowluma_worker(self) -> ServiceWorker:
        return self._workers["snowluma"]

    # ------------------------------------------------------------------
    # Public
    # ------------------------------------------------------------------

    def check_prerequisites(self) -> list[str]:
        """返回缺失项描述（空列表 = 可以启动）。"""
        missing = []
        source_dir = maibot_source_dir(self._project_path)
        bot_py = os.path.join(source_dir, "bot.py")
        if not os.path.isfile(bot_py):
            missing.append(f"MaiBot 源码缺失: {bot_py}")
        maibot_py = maibot_python(self._project_path)
        if not maibot_py and not maibot_uv_available():
            missing.append(
                "未找到可用 Python 或 uv：既没有 MaiBot 自带环境，也没有邻舍 runtime\\python 或系统 uv"
            )
        return missing

    def start_all(self) -> tuple[bool, list[str]]:
        """确认端口可用后启动两个服务。返回 (是否成功, 缺失项列表)。"""
        missing = self.check_prerequisites()
        if missing:
            for item in missing:
                self.output.emit("system", f"[ERROR] {item}")
            self.output.emit("system", "[ERROR] 请确认 MaiBot 一键包已完整解压，或重新下载安装")
            return False, missing

        if self.any_active():
            self.output.emit("system", "[!] MaiBot 服务已在运行中")
            return True, []

        error = _check_ports()
        if error:
            self.output.emit("system", f"[ERROR] {error}")
            return False, [error]

        self._cancelled = False
        if self._env_check_needed():
            self.output.emit("maibot", "[MaiBot] 正在检查依赖环境 ...")
            self._start_env_check()
        else:
            self._start_services()
        return True, []

    def stop_all(self):
        self._cancelled = True
        self._kill_install_process()
        self._capture_children()
        for worker in self._workers.values():
            if worker.status != ServiceWorker.STATUS_STOPPED:
                worker.stop()
        if self._children:
            self._child_timer.start(1500)

    def force_kill_all(self):
        self._cancelled = True
        self._kill_install_process()
        self._capture_children()
        for worker in self._workers.values():
            if worker.active():
                worker._kill_process()
        self._stop_children()

    def is_any_running(self) -> bool:
        return any(
            w.status == ServiceWorker.STATUS_RUNNING for w in self._workers.values()
        )

    def any_active(self) -> bool:
        return (self._env_check_thread is not None
                or self._install_proc is not None
                or bool(self._children)
                or any(w.active() for w in self._workers.values()))

    def _env_check_needed(self) -> bool:
        """是否需要后台检查 MaiBot 依赖（仅文件判断，不阻塞 GUI）。"""
        if not find_bundled_python(self._project_path):
            if not os.path.isfile(os.path.join(self._project_path, MAIBOT_EMBEDDED_PY)):
                return False
        python_exe = maibot_python(self._project_path)
        req = maibot_requirements(self._project_path)
        if not python_exe:
            return False
        venv_py = os.path.join(self._project_path, MAIBOT_VENV_PY)
        if os.path.normcase(python_exe) == os.path.normcase(venv_py):
            return False
        return os.path.isfile(req)

    def _start_env_check(self):
        python_exe = maibot_python(self._project_path)
        thread = QThread(self)
        worker = _MaiBotEnvCheckWorker(python_exe)
        worker.moveToThread(thread)
        thread.started.connect(worker.run)
        worker.result.connect(self._record_env_result)
        thread.finished.connect(self._on_env_check_done)
        thread.finished.connect(worker.deleteLater)
        thread.finished.connect(thread.deleteLater)
        worker.result.connect(thread.quit)
        self._env_check_thread = thread
        self._env_check_worker = worker
        thread.start()

    def _record_env_result(self, ready: bool):
        self._env_ready = ready

    def _on_env_check_done(self):
        self._env_check_thread = None
        self._env_check_worker = None
        if self._cancelled:
            self.all_stopped.emit()
            return
        if self._env_ready:
            self.output.emit("maibot", "[MaiBot] 依赖环境正常，正在启动 ...")
            self._start_services()
        else:
            self.output.emit(
                "maibot",
                "[MaiBot] 首次运行：正在向邻舍捆绑 Python 安装 MaiBot 依赖，请稍候 ...",
            )
            self._install_maibot_deps()

    def _install_maibot_deps(self):
        python_exe = maibot_python(self._project_path)
        req = maibot_requirements(self._project_path)
        if not python_exe or not os.path.isfile(req):
            self.output.emit("maibot", "[ERROR] [MaiBot] 缺少 Python 或 requirements.txt")
            self._workers["maibot"]._set_status(ServiceWorker.STATUS_ERROR)
            self.health_changed.emit("maibot", False)
            return
        proc = QProcess(self)
        self._install_cancelled = False
        env = proc.processEnvironment()
        env.insert("PYTHONUTF8", "1")
        env.insert("PYTHONUNBUFFERED", "1")
        ensure_system_env(env)
        proc.setProcessEnvironment(env)
        proc.setWorkingDirectory(maibot_source_dir(self._project_path))
        proc.setProcessChannelMode(QProcess.SeparateChannels)
        proc.readyReadStandardOutput.connect(self._on_install_stdout)
        proc.readyReadStandardError.connect(self._on_install_stderr)
        proc.finished.connect(self._on_install_finished)
        proc.errorOccurred.connect(self._on_install_error)
        self._install_proc = proc
        self._workers["maibot"]._set_status(ServiceWorker.STATUS_STARTING)
        self.status_changed.emit("maibot", ServiceWorker.STATUS_STARTING, None)
        proc.start(
            python_exe,
            [
                "-m", "pip", "install", "-r", req,
                "-i", "https://pypi.tuna.tsinghua.edu.cn/simple",
                "--trusted-host", "pypi.tuna.tsinghua.edu.cn",
            ],
        )

    def _on_install_stdout(self):
        if self._install_proc:
            self._forward_install_output(self._install_proc.readAllStandardOutput())

    def _on_install_stderr(self):
        if self._install_proc:
            self._forward_install_output(self._install_proc.readAllStandardError())

    def _forward_install_output(self, data):
        text = _decode_output(data.data())
        if text.strip():
            self.output.emit("maibot", f"[MaiBot] {text.strip()}")

    def _on_install_error(self, error):
        if error == QProcess.FailedToStart:
            self._on_install_finished(-1, QProcess.CrashExit)

    def _on_install_finished(self, exit_code, exit_status):
        self._install_proc = None
        if self._cancelled or getattr(self, "_install_cancelled", False):
            self._install_cancelled = False
            self._workers["maibot"]._set_status(ServiceWorker.STATUS_STOPPED)
            if not self.any_active():
                self.all_stopped.emit()
            self.health_changed.emit("maibot", False)
            return
        if exit_code == 0 and exit_status == QProcess.NormalExit:
            self.output.emit("maibot", "[MaiBot] 依赖安装完成，正在启动 ...")
            self._start_services()
        else:
            self.output.emit(
                "maibot",
                f"[ERROR] [MaiBot] 依赖安装失败 (code: {exit_code})，请检查网络后重试",
            )
            self._workers["maibot"]._set_status(ServiceWorker.STATUS_ERROR)
            self.status_changed.emit("maibot", ServiceWorker.STATUS_ERROR, None)
            self.health_changed.emit("maibot", False)

    def _start_services(self):
        self._workers["maibot"].start()
        self._workers["snowluma"].start()

    def _on_worker_output(self, name: str, text: str):
        text = sanitize_output(text)
        if text.strip():
            self.output.emit(name, text)

    def _on_worker_status(self, name: str, status: str):
        worker = self._workers[name]
        self.status_changed.emit(name, status, worker.pid)
        if self._cancelled and not self.any_active():
            self.all_stopped.emit()

    def _capture_children(self):
        # 在受管父进程退出前保留子进程身份，避免端口匹配和 PID 复用。
        for worker in self._workers.values():
            if not worker.pid:
                continue
            try:
                parent = psutil.Process(worker.pid)
                if parent.ppid() == os.getpid() and parent.is_running():
                    self._children.extend(parent.children(recursive=True))
            except psutil.Error:
                continue

    def _stop_children(self):
        self._child_timer.stop()
        children, self._children = self._children, []
        for child in children:
            try:
                if child.is_running():
                    child.kill()
            except psutil.Error:
                continue
        if children and not self.any_active():
            self.all_stopped.emit()

    def _kill_install_process(self):
        proc = getattr(self, "_install_proc", None)
        if proc and proc.state() != QProcess.NotRunning:
            self._install_cancelled = True
            proc.kill()
