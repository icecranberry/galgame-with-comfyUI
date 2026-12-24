"""
服务运行器 —— 管理 2 个生产服务进程（vector-service + agent-core）。
包括端口清理、启动、健康检查、优雅停止。

运行时发现顺序:
  1. runtime/ 目录下捆绑的 Node.js / Python（预构建 release）
  2. 系统已安装的 Node.js / Python（开发环境）
"""
import errno
import os
import socket
import sys
from PySide6.QtCore import QObject, Signal, QProcess, QTimer, QUrl, QByteArray, QThread
from PySide6.QtNetwork import QNetworkAccessManager, QNetworkRequest, QNetworkReply

from .process_env import ensure_system_env


# ── 捆绑运行时发现 ──

def find_bundled_node(project_path: str) -> str | None:
    """在 runtime/nodejs*/ 中查找捆绑的 Node.js，返回 node.exe 路径。"""
    runtime_dir = os.path.join(project_path, "runtime")
    if not os.path.isdir(runtime_dir):
        return None
    for entry in sorted(os.listdir(runtime_dir), reverse=True):
        if entry.startswith("nodejs") or entry.startswith("node-v"):
            node_exe = os.path.join(runtime_dir, entry, "node.exe")
            if os.path.isfile(node_exe):
                return node_exe
    return None


def find_bundled_python(project_path: str) -> str | None:
    """在 runtime/python/ 中查找捆绑的 Python，返回 python.exe 路径。"""
    python_exe = os.path.join(project_path, "runtime", "python", "python.exe")
    if os.path.isfile(python_exe):
        return python_exe
    return None


def find_bundled_npm(project_path: str) -> str | None:
    """查找捆绑 Node.js 附带的 npm.cmd。"""
    node_exe = find_bundled_node(project_path)
    if node_exe:
        npm_cmd = os.path.join(os.path.dirname(node_exe), "npm.cmd")
        if os.path.isfile(npm_cmd):
            return npm_cmd
    return None


def find_bundled_git(project_path: str) -> str | None:
    """在 runtime/git/ 中查找捆绑的 Git，返回 git.exe 路径。"""
    for sub in ("cmd", "bin"):
        candidate = os.path.join(project_path, "runtime", "git", sub, "git.exe")
        if os.path.isfile(candidate):
            return candidate
    return None


# ── 服务定义 ──

def _resolve_node(project_path: str) -> str:
    """获取 Node.js 可执行文件路径。"""
    bundled = find_bundled_node(project_path)
    if bundled:
        return bundled
    return "node.exe" if sys.platform == "win32" else "node"


def _resolve_python(project_path: str) -> str:
    """获取 Python 可执行文件路径。

    优先级: 捆绑 Python > venv > 系统 Python 已知路径 > PATH
    """
    # 1. 捆绑 Python（预构建 release）
    bundled = find_bundled_python(project_path)
    if bundled:
        return bundled

    # 2. venv（开发环境或启动器构建的）
    venv_py = os.path.join(project_path, "vector-service", "venv", "Scripts", "python.exe")
    if os.path.isfile(venv_py):
        return venv_py

    # 3. 系统已知安装路径
    for candidate in [
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python313\python.exe"),
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Python\Python312\python.exe"),
        os.path.expandvars(r"%ProgramFiles%\Python313\python.exe"),
        os.path.expandvars(r"%ProgramFiles%\Python312\python.exe"),
    ]:
        if os.path.isfile(candidate):
            return candidate

    # 4. 开发环境兜底
    if not getattr(sys, "frozen", False):
        return sys.executable

    return "python.exe"


def _service_definitions(agent_port: int, vector_port: int):
    launcher_dir = sys._MEIPASS if getattr(sys, "frozen", False) else os.path.dirname(os.path.dirname(__file__))
    vector_entry = os.path.join(launcher_dir, "assets", "vector_worker.py")
    return {
        "vector": {
            "name": "vector",
            "display": "向量服务",
            "port": vector_port,
            "health_path": "/health",
            "shutdown_via_stdin": True,
            "cwd": "vector-service",
            "get_cmd": _resolve_python,
            "get_args": lambda: [vector_entry, str(vector_port)],
        },
        "agent_core": {
            "name": "agent_core",
            "display": "主控后端",
            "port": agent_port,
            "health_path": "/api/health",
            "shutdown_path": "/api/shutdown",
            "cwd": "agent-core",
            "get_cmd": _resolve_node,
            "get_args": lambda: ["app.js"],
            "env": {"PORT": str(agent_port), "VECTOR_SERVICE_URL": f"http://127.0.0.1:{vector_port}"},
        },
    }


def _available_port(preferred: int, used: set[int], *, dual_stack=False, fixed=False) -> int:
    """在与服务相同的地址上试绑，包括没有 LISTEN 进程的 Windows 排除端口。"""
    ipv6 = dual_stack and socket.has_dualstack_ipv6()
    host = "::" if ipv6 else "0.0.0.0"
    if fixed and preferred in used:
        raise RuntimeError(f"指定端口 {preferred} 已被占用")
    candidates = [preferred] if fixed else [preferred, preferred + 10000, 0, 0, 0]
    for port in candidates:
        if port in used or port > 65535:
            continue
        with socket.socket(socket.AF_INET6 if ipv6 else socket.AF_INET) as sock:
            if ipv6:
                sock.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
            if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
                sock.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            try:
                sock.bind((host, port))
                sock.listen()
            except OSError as exc:
                if fixed or exc.errno not in (errno.EADDRINUSE, errno.EACCES):
                    raise
                continue
            actual = sock.getsockname()[1]
            if actual not in used:
                return actual
    raise RuntimeError(f"无法为端口 {preferred} 找到可用的替代端口")


class PortCleaner(QObject):
    """仅清理由当前目录启动的残留服务，其他应用占用的端口自动避开。"""

    output = Signal(str, str)
    finished = Signal(int, int)

    def __init__(self, ports, project_path, fixed):
        super().__init__()
        self._ports = ports
        self._project_path = project_path
        self._fixed = fixed

    def _clean_residuals(self):
        import psutil

        def local_path(*parts):
            return os.path.normcase(os.path.realpath(os.path.join(*parts)))

        core = local_path(self._project_path, "agent-core")
        vector = local_path(self._project_path, "vector-service")
        for proc in psutil.process_iter(["name"]):
            try:
                name = (proc.info["name"] or "").lower()
                if name not in ("node.exe", "python.exe", "node", "python", "python3"):
                    continue
                cwd = local_path(proc.cwd())
                if cwd not in (core, vector):
                    continue
                args = proc.cmdline()
                if len(args) < 2:
                    continue
                entry = local_path(cwd, args[1])
                if cwd == core and entry == local_path(core, "app.js"):
                    parent = proc.parent()
                    if parent and any(os.path.basename(arg) == "dev-nodemon.mjs" for arg in parent.cmdline()):
                        raise RuntimeError("本项目开发服务正在运行，请先停止开发服务")
                elif cwd != vector or os.path.basename(entry) != "vector_worker.py":
                    continue
                # 有启动器管理的实例仍在使用同一份数据，不能换端口再开一份。
                if proc.ppid() == os.getpid() or proc.parent() is not None:
                    raise RuntimeError(f"本目录已有服务运行（PID {proc.pid}），请先停止")
                proc.kill()
                proc.wait(timeout=5)
                self.output.emit("system", f"已清理残留服务 {name}（PID {proc.pid}）")
            except (psutil.NoSuchProcess, psutil.AccessDenied):
                continue

    def run(self):
        try:
            if not any(self._fixed):
                self._clean_residuals()
            import psutil
            used = {c.laddr.port for c in psutil.net_connections(kind="tcp") if c.status == "LISTEN"}
            agent, vector = self._ports
            agent = _available_port(agent, used | {vector}, dual_stack=True, fixed=self._fixed[0])
            vector = _available_port(vector, used | {agent}, fixed=self._fixed[1])
        except Exception as exc:
            self.output.emit("system", f"[ERROR] 启动检查失败: {exc}")
            self.finished.emit(0, 0)
            return
        self.finished.emit(agent, vector)


class ServiceWorker(QObject):
    """单个服务的 QProcess 包装。"""

    output = Signal(str, str)  # (service_name, text)
    status_changed = Signal(str, str)  # (service_name, status)
    health_changed = Signal(str, bool)  # (service_name, healthy)

    STATUS_STOPPED = "stopped"
    STATUS_STARTING = "starting"
    STATUS_RUNNING = "running"
    STATUS_STOPPING = "stopping"
    STATUS_ERROR = "error"
    STATUS_TIMEOUT = "timeout"

    def __init__(self, svc_def: dict, project_path: str, parent=None):
        super().__init__(parent)
        self._def = svc_def
        self._project_path = project_path
        self._proc: QProcess | None = None
        self._status = self.STATUS_STOPPED
        self._pid: int | None = None
        self._health_timer = QTimer(self)
        self._health_timer.setSingleShot(True)
        self._health_timer.setInterval(2000)
        self._health_timer.timeout.connect(self._health_check)
        self._shutdown_timer = QTimer(self)
        self._shutdown_timer.setSingleShot(True)
        self._shutdown_timer.timeout.connect(self._kill_process)

    @property
    def name(self) -> str:
        return self._def["name"]

    @property
    def display(self) -> str:
        return self._def["display"]

    @property
    def port(self) -> int:
        return self._def["port"]

    @property
    def status(self) -> str:
        return self._status

    @property
    def pid(self) -> int | None:
        return self._pid

    # ------------------------------------------------------------------
    # Public
    # ------------------------------------------------------------------

    def configure(self, definition):
        self._def = definition

    def active(self) -> bool:
        """健康检查超时不代表进程已退出。"""
        return self._status in (
            self.STATUS_STARTING, self.STATUS_RUNNING, self.STATUS_STOPPING, self.STATUS_TIMEOUT,
        ) or (self._proc is not None and self._proc.state() != QProcess.NotRunning)

    def start(self):
        if self.active():
            return
        self._set_status(self.STATUS_STARTING)
        self._launch_process()

    def stop(self):
        if self._status == self.STATUS_STOPPING:
            return
        was_running = self._status == self.STATUS_RUNNING
        self._set_status(self.STATUS_STOPPING)

        shutdown_url = self._def.get("shutdown_path")
        if shutdown_url and was_running:
            self._graceful_shutdown(shutdown_url)
        elif (
            self._def.get("shutdown_via_stdin")
            and self._proc and self._proc.state() != QProcess.NotRunning
        ):
            self._proc.closeWriteChannel()
            # 向量请求可能仍在执行本地推理，预留时间退出线程池。
            self._shutdown_timer.start(20000)
        else:
            self._kill_process()

    # ------------------------------------------------------------------
    # Internal — Launch
    # ------------------------------------------------------------------

    def _launch_process(self):
        self._health_reply = None
        self._proc = QProcess(self)
        cwd = os.path.join(self._project_path, self._def["cwd"])

        # 以系统环境为底，补全关键变量（尤其是 chromadb 需要的 HOME/USERPROFILE）
        env = self._proc.processEnvironment()
        env.insert("PYTHONUNBUFFERED", "1")
        env.insert("NODE_ENV", "production")
        # 服务定义中的额外环境变量（如 MaiBot 的 PYTHONUTF8）
        for _key, _value in self._def.get("env", {}).items():
            env.insert(_key, _value)
        # 确保路径、用户目录和系统变量存在（收窄环境可能缺 PATHEXT 等）
        ensure_system_env(env)
        # 捆绑 Git 目录前置进 PATH：子进程（如 MaiBot 插件安装）只通过
        # shutil.which("git") 按 PATH 找 git，不会走 launcher 的显式路径解析
        bundled_git = find_bundled_git(self._project_path)
        if bundled_git:
            env.insert("PATH", os.path.dirname(bundled_git) + os.pathsep + env.value("PATH"))
        self._proc.setProcessEnvironment(env)

        self._proc.setWorkingDirectory(cwd)
        self._proc.setProcessChannelMode(QProcess.SeparateChannels)
        self._proc.readyReadStandardOutput.connect(self._on_stdout)
        self._proc.readyReadStandardError.connect(self._on_stderr)
        self._proc.finished.connect(self._on_finished)

        cmd = self._def["get_cmd"](self._project_path)
        args = self._def["get_args"]()

        self.output.emit(self.name, f"[{self.display}] 启动: {cmd} {' '.join(args)}")
        self._proc.started.connect(self._on_started)
        self._proc.errorOccurred.connect(self._on_process_error)
        self._proc.start(cmd, args)

    def _on_started(self):
        if self._status != self.STATUS_STARTING:
            return
        self._pid = self._proc.processId()
        self._health_retries = 0
        self._health_timer.start(2000)

    def _on_process_error(self, error):
        if error == QProcess.FailedToStart:
            self.output.emit(self.name, f"[ERROR] [{self.display}] {self._proc.errorString()}")
            self._set_status(self.STATUS_STOPPED if self._status == self.STATUS_STOPPING else self.STATUS_ERROR)

    def _health_check(self):
        if self._status not in (self.STATUS_STARTING, self.STATUS_TIMEOUT):
            return
        self._health_retries += 1
        url = f"http://localhost:{self.port}{self._def['health_path']}"
        if not hasattr(self, "_health_manager"):
            self._health_manager = QNetworkAccessManager(self)
        req = QNetworkRequest(QUrl(url))
        req.setTransferTimeout(2000)
        reply = self._health_manager.get(req)
        reply.finished.connect(lambda: self._on_health_reply(reply))
        self._health_reply = reply

    def _on_health_reply(self, reply):
        reply.deleteLater()
        if self._health_reply is not reply:
            return
        self._health_reply = None
        if self._status not in (self.STATUS_STARTING, self.STATUS_TIMEOUT):
            return
        if reply.error() == QNetworkReply.NoError:
            self._set_status(self.STATUS_RUNNING)
            self.health_changed.emit(self.name, True)
            self.output.emit(self.name, f"[{self.display}] ✓ :{self.port} healthy")
            return
        if self._health_retries >= 30:
            if self._status != self.STATUS_TIMEOUT:
                self.output.emit(self.name, f"[WARN] [{self.display}] 等待就绪超时，继续后台检测")
                self._set_status(self.STATUS_TIMEOUT)
            if self._status == self.STATUS_TIMEOUT:
                self._health_timer.start(10000)
        else:
            self._health_timer.start(2000)

    # ------------------------------------------------------------------
    # Internal — Stop
    # ------------------------------------------------------------------

    def _graceful_shutdown(self, shutdown_path: str):
        """POST /api/shutdown 优雅关闭（非阻塞，使用 Qt 网络栈）。"""
        url = f"http://localhost:{self.port}{shutdown_path}"
        manager = QNetworkAccessManager(self)
        req = QNetworkRequest(QUrl(url))
        req.setHeader(QNetworkRequest.ContentTypeHeader, "application/json")
        req.setTransferTimeout(3000)
        reply = manager.post(req, QByteArray())
        reply.finished.connect(manager.deleteLater)
        self.output.emit(self.name, f"[{self.display}] 已发送关闭请求")
        self._shutdown_timer.start(6000)

    def _kill_process(self):
        """强制终止进程（非阻塞：terminate → 3s → kill → 等待 finished）。"""
        if self._proc and self._proc.state() != QProcess.NotRunning:
            self._proc.terminate()
            # 非阻塞：3 秒后检查是否仍在运行，若在则强制 kill
            proc = self._proc
            QTimer.singleShot(3000, lambda: self._check_terminate_timeout(proc))
        else:
            self._pid = None
            self._set_status(self.STATUS_STOPPED)
            self.health_changed.emit(self.name, False)

    def _check_terminate_timeout(self, proc):
        # 延迟回调仅作用于原进程，不能误杀之后启动的实例。
        if proc is self._proc and proc.state() != QProcess.NotRunning:
            proc.kill()

    # ------------------------------------------------------------------
    # Internal — Output
    # ------------------------------------------------------------------

    def _on_stdout(self):
        if self._proc:
            data = self._proc.readAllStandardOutput()
            text = _decode_output(data.data())
            if text.strip():
                self.output.emit(self.name, f"[{self.display}] {text.strip()}")

    def _on_stderr(self):
        if self._proc:
            data = self._proc.readAllStandardError()
            text = _decode_output(data.data())
            if text.strip():
                self.output.emit(self.name, f"[{self.display}] {text.strip()}")

    def _on_finished(self, exit_code, exit_status):
        self._shutdown_timer.stop()
        self._health_timer.stop()
        self._health_reply = None
        self._pid = None
        if self._status == self.STATUS_STOPPING:
            self._set_status(self.STATUS_STOPPED)
        else:
            # 意外退出
            self._set_status(self.STATUS_ERROR)
            self.output.emit(self.name, f"[ERROR] [{self.display}] 意外退出 (code: {exit_code})")
        self.health_changed.emit(self.name, False)

    # ------------------------------------------------------------------
    # Internal — Status
    # ------------------------------------------------------------------

    def _set_status(self, status: str):
        if self._status != status:
            self._status = status
            self.status_changed.emit(self.name, status)


class ServiceRunner(QObject):
    """管理 2 个服务的启停和端口清理。"""

    STOP_TIMEOUT_MS = 30000

    status_summary = Signal(str, str, str)  # (vector_status, agent_status, overall)
    output = Signal(str, str)  # (service_name, text) — 转发给日志
    ports_selected = Signal(int, int)
    startup_started = Signal()  # 清理成功，已进入服务启动链

    def __init__(self, project_path: str, parent=None):
        super().__init__(parent)
        self._project_path = project_path
        self._workers: dict[str, ServiceWorker] = {}
        self._startup_cancelled = False
        self._startup_connections = []
        self._stop_timer = QTimer(self)
        self._stop_timer.setSingleShot(True)
        self._stop_timer.timeout.connect(self._force_kill_all)

        # 显式指定的端口仍严格使用；每次完整启动都从原始配置开始。
        agent_port = int(os.environ.get("LINSHE_AGENT_PORT", "3099"))
        vector_port = int(os.environ.get("LINSHE_VECTOR_PORT", "8765"))
        self._ports = (agent_port, vector_port)
        if not all(1 <= port <= 65535 for port in self._ports) or agent_port == vector_port:
            raise ValueError("LINSHE_AGENT_PORT 和 LINSHE_VECTOR_PORT 必须是不同的有效端口")
        self._fixed = ("LINSHE_AGENT_PORT" in os.environ, "LINSHE_VECTOR_PORT" in os.environ)
        services = _service_definitions(agent_port, vector_port)
        for key, svc_def in services.items():
            worker = ServiceWorker(svc_def, project_path, self)
            worker.output.connect(self.output)
            worker.status_changed.connect(self._on_worker_status)
            self._workers[key] = worker

    @property
    def vector_worker(self) -> ServiceWorker:
        return self._workers["vector"]

    @property
    def agent_worker(self) -> ServiceWorker:
        return self._workers["agent_core"]

    # ------------------------------------------------------------------
    # Public
    # ------------------------------------------------------------------

    def set_project_path(self, path: str):
        self._project_path = path

    def start_all(self, comfy_url=None):
        """顺序启动：端口清理（后台线程） → vector → agent_core。"""
        if self.any_active():
            self.output.emit("system", "[!] 服务正在运行或启停中，已忽略重复启动")
            return

        self._comfy_url = comfy_url
        self._startup_cancelled = False
        self._clear_startup_connections()
        self.output.emit("system", "正在清理端口...")

        # 在后台线程中执行 psutil 端口清理，避免阻塞 GUI
        self._cleaner_thread = QThread(self)
        self._cleaner_worker = PortCleaner(self._ports, self._project_path, self._fixed)
        self._cleaner_worker.moveToThread(self._cleaner_thread)
        self._cleaner_worker.output.connect(self.output)
        self._cleaner_thread.started.connect(self._cleaner_worker.run)
        self._cleaner_worker.finished.connect(self._on_ports_cleaned)
        self._cleaner_worker.finished.connect(self._cleaner_thread.quit)
        self._cleaner_thread.finished.connect(self._on_cleanup_finished)
        self._cleaner_thread.start()

    def _clear_startup_connections(self):
        connections, self._startup_connections = self._startup_connections, []
        for signal, callback in connections:
            signal.disconnect(callback)

    def _on_cleanup_finished(self):
        if self._startup_cancelled:
            # 关闭窗口时要等清理线程结束，再通知已有停止流程退出应用。
            self._on_worker_status("cleanup", ServiceWorker.STATUS_STOPPED)

    def _on_ports_cleaned(self, agent: int, vector: int):
        """端口清理完成 → 启动服务链。"""
        if self._startup_cancelled:
            return
        if not agent or not vector:
            self.status_summary.emit(
                self.vector_worker.status, self.agent_worker.status, "start_failed"
            )
            return
        definitions = _service_definitions(agent, vector)
        if self._comfy_url:
            definitions["agent_core"]["env"]["COMFYUI_URL"] = self._comfy_url
        for key, definition in definitions.items():
            self._workers[key].configure(definition)
        self.ports_selected.emit(agent, vector)
        self.output.emit("system", f"主控端口 {agent}，向量服务端口 {vector}")

        # vector 健康后启 agent_core
        def on_vector_healthy(name, is_healthy):
            if is_healthy and name == "vector":
                self._clear_startup_connections()
                self._workers["agent_core"].start()

        # 如果 vector 已经超时/失败，仍然尝试启动 agent_core
        def on_vector_status(name, status):
            if name == "vector" and status in (
                ServiceWorker.STATUS_TIMEOUT,
                ServiceWorker.STATUS_ERROR,
            ):
                self._clear_startup_connections()
                self.output.emit("system", "[!] 向量服务启动异常，继续启动主控后端...")
                self._workers["agent_core"].start()

        self._startup_connections = [
            (self.vector_worker.health_changed, on_vector_healthy),
            (self.vector_worker.status_changed, on_vector_status),
        ]
        for signal, callback in self._startup_connections:
            signal.connect(callback)
        # 先注册回调，避免同步启动失败的信号遗漏。
        self._workers["vector"].start()
        self.startup_started.emit()

    def stop_all(self):
        """优雅停止：agent_core 先 stop → vector 后 stop。"""
        if self._stop_timer.isActive() or not self.any_active():
            return
        self._startup_cancelled = True
        self._clear_startup_connections()
        self._stop_timer.start(self.STOP_TIMEOUT_MS)
        if self.agent_worker.status == ServiceWorker.STATUS_STOPPED:
            self.vector_worker.stop()
        else:
            self.agent_worker.stop()

    def _force_kill_all(self):
        self._startup_cancelled = True
        self._clear_startup_connections()
        self._stop_timer.stop()
        for w in self._workers.values():
            if w.status not in (ServiceWorker.STATUS_STOPPED,):
                w._kill_process()

    def is_any_running(self) -> bool:
        return any(
            w.status == ServiceWorker.STATUS_RUNNING for w in self._workers.values()
        )

    def any_active(self) -> bool:
        if hasattr(self, "_cleaner_thread") and self._cleaner_thread.isRunning():
            return True
        return any(w.active() for w in self._workers.values())

    def is_all_running(self) -> bool:
        return all(
            w.status == ServiceWorker.STATUS_RUNNING for w in self._workers.values()
        )

    # ------------------------------------------------------------------
    # Internal
    # ------------------------------------------------------------------

    def _on_worker_status(self, name: str, status: str):
        if (self._startup_cancelled and name == "agent_core"
                and status == ServiceWorker.STATUS_STOPPED
                and self.vector_worker.status != ServiceWorker.STATUS_STOPPED):
            self.vector_worker.stop()
            return
        v = self._workers["vector"].status
        a = self._workers["agent_core"].status

        if status == ServiceWorker.STATUS_RUNNING and self.is_all_running():
            self.status_summary.emit(v, a, "all_running")
            self.output.emit("system", "🎉 全部启动完成")
        elif all(
            s == ServiceWorker.STATUS_STOPPED for s in [v, a]
        ):
            self._stop_timer.stop()
            self.status_summary.emit(v, a, "all_stopped")
        else:
            self.status_summary.emit(v, a, "partial")


# ------------------------------------------------------------------
# Helper
# ------------------------------------------------------------------


def _decode_output(data: bytes) -> str:
    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        try:
            return data.decode("gbk")
        except UnicodeDecodeError:
            return data.decode("utf-8", errors="replace")
