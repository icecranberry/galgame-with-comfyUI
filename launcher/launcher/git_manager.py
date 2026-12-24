"""
Git 管理器 —— 本地检查在后台线程执行，网络和切换操作使用 QProcess。
"""
import json
import os
import re
import shutil
from urllib.parse import urlsplit
from PySide6.QtCore import QObject, Signal, QProcess, QTimer
from .background import BackgroundTask
from .repository import Repository
from .runtime_check import signatures

from .process_env import ensure_system_env

# 部分 Windows 网络环境（防火墙/杀软/代理拦截）无法访问 CRL/OCSP 服务器，
# schannel 证书吊销检查失败会导致 TLS 握手报错 CRYPT_E_NO_REVOCATION_CHECK。
# 通过单次调用参数禁用该检查，不写入用户全局配置。
_TLS_NO_REVOKE_ARGS = ["-c", "http.schannelCheckRevoke=false"]
# 不在用户仓库自动删除标签。
_FETCH_ARGS = ["fetch", "--update-shallow", "origin", "--tags"]
_PROXY_ENV_KEYS = ("HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "NO_PROXY",
                   "http_proxy", "https_proxy", "all_proxy", "no_proxy")


def _is_proxy_connection_error(stderr_lines: list[str]) -> bool:
    """自动代理的传输失败可以在本次操作中降级为直连。"""
    joined = " ".join(stderr_lines).lower()
    return any(message in joined for message in (
        "failed to connect", "could not connect", "could not resolve proxy",
        "connection timed out", "connection was reset", "connect tunnel failed",
        "proxy connect aborted", "empty reply from server",
    ))


def _is_github_remote(url: str | None) -> bool:
    try:
        parsed = urlsplit(url or "")
        return parsed.scheme in ("http", "https") and parsed.hostname in ("github.com", "www.github.com")
    except ValueError:
        return False


def _read_github_proxy(project_path: str) -> tuple[str, str] | None:
    for mode, filename in (("manual", "github-proxy.json"), ("auto", "github-proxy-auto.json")):
        try:
            path = os.path.join(project_path, "agent-core", "data", filename)
            with open(path, encoding="utf-8") as file:
                url = json.load(file).get("proxyUrl")
            if isinstance(url, str) and (url or mode == "manual"):
                return mode, url
        except (OSError, ValueError, AttributeError):
            continue
    return None


def _git_proxy_args(url: str) -> list[str]:
    return ["-c", f"http.proxy={url}", "-c", f"remote.origin.proxy={url}"]


def _is_schannel_revocation_error(stderr_lines: list[str]) -> bool:
    """检测是否为 Windows schannel 后端的证书吊销检查失败。

    典型 stderr:
      fatal: unable to access 'https://github.com/.../': schannel: next
      InitializeSecurityContext failed: CRYPT_E_NO_REVOCATION_CHECK (0x80092012)
    """
    joined = " ".join(stderr_lines).lower()
    return ("schannel" in joined or "revocation check" in joined
            or "no_revocation_check" in joined)


def _find_ca_bundle(git_exe: str) -> str:
    """定位随 Git 分发的 ca-bundle.crt（切换 OpenSSL 后端时依赖）。

    从 git.exe 位置向上探测常见布局，找不到返回空字符串
    （此时交给 git 使用其编译内置路径）。
    """
    base = os.path.dirname(os.path.abspath(git_exe))   # .../Git/cmd 或 .../Git/bin
    roots = [base, os.path.dirname(base)]              # cmd/、Git/
    rels = [
        ("ucrt64", "etc", "ssl", "certs", "ca-bundle.crt"),
        ("mingw64", "etc", "ssl", "certs", "ca-bundle.crt"),
        ("mingw32", "etc", "ssl", "certs", "ca-bundle.crt"),
        ("usr", "ssl", "certs", "ca-bundle.crt"),
        ("etc", "ssl", "certs", "ca-bundle.crt"),
        ("mingw64", "share", "ca-bundle.crt"),
    ]
    for root in roots:
        for rel in rels:
            candidate = os.path.join(root, *rel)
            if os.path.isfile(candidate):
                return candidate
    return ""


class GitManager(QObject):
    """Git 操作：fetch、tags、checkout、检测更新。"""

    # 信号
    output = Signal(str)  # 操作输出（逐行）
    operation_done = Signal(str, bool, str)  # (operation_name, success, message)

    def __init__(self, project_path: str, repo_url: str = "", parent=None):
        super().__init__(parent)
        self._project_path = project_path
        self._repo_url = repo_url
        self._proc: QProcess | None = None
        self._proxy_probe: QProcess | None = None
        self._pending_op = ""
        self._stderr_lines = []
        self._timeout = QTimer(self)
        self._timeout.setSingleShot(True)
        self._timeout.timeout.connect(self._on_timeout)
        self._expired = False
        self.snapshot = {}
        self.prepared = None
        self._remote = ""

    def is_busy(self):
        return bool(self._pending_op)

    def _finish(self, ok, message):
        self._timeout.stop()
        operation, self._pending_op = self._pending_op, ""
        if operation:
            self.operation_done.emit(operation, ok, message)

    def _query(self, work, callback):
        def done(value, error):
            if error:
                self._finish(False, error)
            else:
                callback(value)
        BackgroundTask(self, work, done).start()

    def _read_snapshot(self):
        def loaded(info):
            self.snapshot = info
            self._finish(True, "版本信息已刷新")
        self._query(lambda: Repository(self._project_path).snapshot(), loaded)

    def refresh(self):
        if not self.is_busy():
            self._pending_op = "refresh"
            self._read_snapshot()

    def has_updates(self):
        current = self.snapshot.get("current")
        tags = self.snapshot.get("tags", [])
        if not current or not tags:
            return None
        return any(_version_greater(t["name"], current) for t in tags
                   if re.fullmatch(r"[vV]?\d+(?:\.\d+)+", t["name"]))

    def fetch_remote(self):
        if self.is_busy():
            return "正在查询版本，请稍后再试"
        self._pending_op = "fetch"
        self._proxy_retried = self._auto_proxy_tried = self._ssl_backend_retried = False

        def check():
            repo = Repository(self._project_path)
            repo.check_root(write=True)
            if shutil.disk_usage(repo.root).free < 300 * 1024 * 1024:
                raise RuntimeError("磁盘剩余空间不足 300 MB，请先清理空间。")
            return repo.git, repo.run("remote", "get-url", "origin")

        def fetch(result):
            self._git_exe, self._remote = result
            args = list(_FETCH_ARGS)
            # 旧整包可能残留构建机路径。仅本次使用发布地址，绝不改写 remote。
            if os.path.isabs(self._remote) and self._repo_url:
                self._remote = self._repo_url
                args[2] = self._remote
            self._run_git(args)

        self._query(check, fetch)

    def prepare_checkout(self, tag):
        if self.is_busy():
            return "请等待版本查询完成"
        self._pending_op = "prepare"
        self.prepared = None

        def ready(result):
            self.prepared, self.baseline = result
            self._finish(True, "版本检查通过")
        self._query(lambda: (Repository(self._project_path).prepare_checkout(tag),
                             signatures(self._project_path)), ready)

    def checkout_tag(self, tag):
        if self.is_busy():
            return "请等待版本查询完成"
        self._pending_op = "checkout"

        def check():
            repo = Repository(self._project_path)
            return repo.git, repo.prepare_checkout(tag)

        def checkout(result):
            self._git_exe, pair = result
            if not self.prepared or pair != self.prepared:
                self._finish(False, "等待期间版本发生了变化，请重新选择。")
                return
            self._run_git(["checkout", "--detach", "--no-overwrite-ignore", pair[1]])

        self._query(check, checkout)

    def _on_timeout(self):
        if self._proxy_probe is not None:
            self._proxy_probe.kill()
        elif self._proc and self._pending_op == "fetch":
            self._expired = True
            self._proc.kill()

    def _proxy_probe_command(self) -> list[str] | None:
        from .service_runner import find_bundled_node
        node = find_bundled_node(self._project_path) or shutil.which("node")
        script = os.path.join(self._project_path, "scripts", "github-proxy.mjs")
        return [node, script] if node and os.path.isfile(script) else None

    def _start_proxy_probe(self, args: list[str], ssl_backend: str) -> bool:
        command = self._proxy_probe_command()
        if not command:
            return False
        probe = QProcess(self)
        self._proxy_probe = probe

        def resume():
            if self._proxy_probe is not probe:
                return
            self._proxy_probe = None
            probe.deleteLater()
            self._run_git(args, ssl_backend=ssl_backend)

        probe.finished.connect(lambda *_: resume())
        probe.errorOccurred.connect(lambda error: resume() if error == QProcess.FailedToStart else None)
        self.output.emit("[proxy] 正在探测本机 GitHub 代理...")
        self._timeout.start(8000)
        probe.start(command[0], command[1:])
        return True

    def _run_git(self, args: list[str], ssl_backend: str = ""):
        proxy_url = None
        self._using_auto_proxy = False
        if args[0] == "fetch" and _is_github_remote(self._remote):
            saved = _read_github_proxy(self._project_path)
            if saved is None and not self._auto_proxy_tried:
                self._auto_proxy_tried = True
                if self._start_proxy_probe(args, ssl_backend):
                    return
            mode, proxy_url = saved or ("direct", "")
            if self._proxy_retried:
                proxy_url = ""
            self._using_auto_proxy = mode == "auto" and bool(proxy_url)
        if self._proc is not None:
            self._proc.deleteLater()

        self._stderr_lines.clear()
        self._current_git_args = args
        args = _TLS_NO_REVOKE_ARGS + args
        if ssl_backend:
            # 切换 TLS 后端（如 openssl）；显式指定 CA 包，兼容便携版 Git
            args = ["-c", f"http.sslBackend={ssl_backend}"] + args
            ca_bundle = _find_ca_bundle(self._git_exe)
            if ca_bundle:
                args = ["-c", f"http.sslCAInfo={ca_bundle}"] + args

        self._proc = QProcess(self)
        self._proc.setWorkingDirectory(self._project_path)
        self._proc.setProcessChannelMode(QProcess.SeparateChannels)
        self._proc.readyReadStandardOutput.connect(self._on_stdout)
        self._proc.readyReadStandardError.connect(self._on_stderr)
        self._proc.finished.connect(self._on_finished)

        # 注入关键环境变量，避免 git 因找不到 HOME/.gitconfig 而崩溃
        env = self._proc.processEnvironment()
        ensure_system_env(env)
        if "SSH_AUTH_SOCK" in os.environ and "SSH_AUTH_SOCK" not in env.keys():
            env.insert("SSH_AUTH_SOCK", os.environ["SSH_AUTH_SOCK"])
        # 禁止 git 弹出交互式认证窗口（否则 QProcess 无法处理会导致挂死）
        env.insert("GIT_TERMINAL_PROMPT", "0")

        if proxy_url is not None:
            for proxy_key in _PROXY_ENV_KEYS:
                env.remove(proxy_key)
            args = _git_proxy_args(proxy_url) + args

        self._proc.setProcessEnvironment(env)

        self._proc.errorOccurred.connect(self._on_process_error)
        self._expired = False
        if self._pending_op == "fetch":
            self._timeout.start(120000)
        self._proc.start(self._git_exe, args)

    def _on_process_error(self, error):
        if error == QProcess.FailedToStart:
            self._finish(False, self._proc.errorString())

    def _on_stdout(self):
        data = self._proc.readAllStandardOutput()
        text = _decode_output(data.data())
        if text.strip():
            self.output.emit(text.strip())

    def _on_stderr(self):
        data = self._proc.readAllStandardError()
        text = _decode_output(data.data())
        if text.strip():
            self._stderr_lines.append(text.strip())
            self.output.emit(text.strip())

    def _on_finished(self, exit_code, exit_status):
        self._timeout.stop()
        if self._expired:
            self._finish(False, "检查更新超时，请稍后重试。")
            return
        ok = exit_code == 0 and exit_status == QProcess.NormalExit

        # TLS 错误沿用当前代理，先重试 OpenSSL。
        if (not ok and exit_status == QProcess.NormalExit and self._current_git_args[0] == "fetch"
                and not self._ssl_backend_retried
                and _is_schannel_revocation_error(self._stderr_lines)):
            self._ssl_backend_retried = True
            self.output.emit("[tls] 检测到 Windows 证书吊销检查失败，自动切换 OpenSSL 后端重试...")
            self._run_git(self._current_git_args, ssl_backend="openssl")
            return

        if (not ok and exit_status == QProcess.NormalExit and self._using_auto_proxy
                and _is_proxy_connection_error(self._stderr_lines)):
            self._proxy_retried = True
            self.output.emit("[proxy] 自动代理不可用，本次改用直连...")
            self._run_git(self._current_git_args, ssl_backend="openssl" if self._ssl_backend_retried else "")
            return

        if ok:
            self._read_snapshot()
            return
        else:
            stderr_tail = ""
            if self._stderr_lines:
                joined = "; ".join(self._stderr_lines[-3:])
                stderr_tail = f" | stderr: {joined}"

            # 区分失败场景给出小白也能看懂的提示
            hint = ""
            stderr_lower = stderr_tail.lower()
            if "empty reply from server" in stderr_lower:
                hint = " — 无法连接 GitHub（可能被网络拦截），请尝试开启 VPN"
            elif "could not resolve host" in stderr_lower:
                hint = " — 域名解析失败，请检查网络是否正常，或开启 VPN"
            elif "connection timed out" in stderr_lower:
                if self._proxy_retried:
                    hint = " — 直连超时，请关闭代理后重试"
                else:
                    hint = " — 连接超时，请检查网络或开启 VPN"
            elif "rpc failed" in stderr_lower or "connection was reset" in stderr_lower:
                if self._proxy_retried:
                    hint = " — 直连被断开（可能网络不稳定），请开启 VPN 后重试"
                else:
                    hint = " — 连接被断开（可能是网络干扰），请开启 VPN"
            # 证书/TLS 拦截类错误必须排在通用 "unable to access" 之前：
            # 所有 HTTPS 错误都含该字符串，放后面会导致专属提示永远匹配不到
            elif ("revocation check" in stderr_lower or "no_revocation_check" in stderr_lower
                  or "schannel" in stderr_lower):
                hint = (" — 加密连接被安全软件或网络设备扫描拦截，"
                        "请关闭杀毒软件的「加密连接扫描 / HTTPS 检查」功能后重试，"
                        "也可用手机热点对照测试")
            elif ("peer certificate" in stderr_lower or "remote key was not ok" in stderr_lower
                  or "ssl certificate" in stderr_lower or "certificate verify" in stderr_lower
                  or "unable to get local issuer certificate" in stderr_lower
                  or "self signed certificate" in stderr_lower):
                hint = (" — GitHub 安全证书校验未通过（网络中存在解密拦截设备，"
                        "常见于杀毒软件的 HTTPS 扫描），"
                        "请关闭相关扫描功能，或改用手机热点重试")
            elif "unable to access" in stderr_lower:
                if self._proxy_retried:
                    hint = " — 直连不上 GitHub，请检查网络或开启 VPN"
                else:
                    hint = " — 无法连接 GitHub，请检查网络或开启 VPN"
            elif "gnutls_handshake" in stderr_lower:
                hint = " — 连接方式不兼容，请将 Git 更新到最新版本"
            elif "the remote end hung up" in stderr_lower or "early eof" in stderr_lower or "transfer closed" in stderr_lower:
                hint = " — 网络不稳定导致下载中断，请尝试开启 VPN 后重试"
            elif "repository not found" in stderr_lower or "could not read from remote repository" in stderr_lower:
                hint = " — 远程仓库不存在或无访问权限，请联系开发者"
            elif "unable to create file" in stderr_lower or "filename too long" in stderr_lower:
                hint = " — 文件写入失败，请尝试用管理员身份运行启动器"
            elif "bad object" in stderr_lower or "object file is" in stderr_lower:
                hint = " — 本地数据异常，可能需要重新下载完整版本"
            elif "unable to update" in stderr_lower:
                hint = " — 文件被占用无法更新，请先关闭其他程序后重试"
            crash_hint = ""
            if exit_status != QProcess.NormalExit:
                crash_hint = "（程序意外崩溃）"
            msg = f"操作失败{crash_hint}: {stderr_tail}{hint}"
        self._finish(False, msg)


# ------------------------------------------------------------------
# Helper
# ------------------------------------------------------------------


def _decode_output(data: bytes) -> str:
    """Windows 兼容解码：UTF-8 → GBK → 替换模式。"""
    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        try:
            return data.decode("gbk")
        except UnicodeDecodeError:
            return data.decode("utf-8", errors="replace")


def _version_greater(a: str, b: str) -> bool:
    """语义化版本比较。返回 a > b。

    例如: _version_greater("v1.0.22", "v1.0.21") → True
          _version_greater("v1.0.9", "v1.0.21")  → False

    预发布版本规则（避免给用户推送 rc/beta 更新提示）:
      a 为预发布、b 为正式版  → 永远不算更新（等正式版再推）
      a 为正式版、b 为预发布  → 数字相同也算更新（正式版覆盖同号 rc）
    """
    import re

    def parse(v: str):
        # 只取主版本号部分，避免 "-rc1" 等预发布后缀的数字污染比较
        core = v.split("-", 1)[0]
        nums = re.findall(r"\d+", core.lstrip("vV"))
        return tuple(int(n) for n in nums)

    def is_prerelease(v: str) -> bool:
        # v1.0.2-rc1 / v1.0.2-beta.1 等带连字符后缀的视为预发布
        return "-" in v

    try:
        pa = parse(a)
        pb = parse(b)
        if not pa or not pb:
            return a != b
        if pa != pb:
            if is_prerelease(a) and not is_prerelease(b):
                return False  # 预发布不作为正式更新推送
            return pa > pb
        # 数字部分相同：正式版 > 预发布
        return not is_prerelease(a) and is_prerelease(b)
    except Exception:
        return a != b
