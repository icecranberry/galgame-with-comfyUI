"""后台识别本机绘图环境。仅探测本地回环，保留用户选择和远程服务地址。"""
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
import http.client
import json
import ntpath
import os
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

import psutil


_DESKTOP = "Comfy Desktop.exe"
_LEGACY = ("绘世启动器.exe", "ComfyUI.exe")


@dataclass
class ComfyEnvironment:
    exe: str = ""
    port: int = 0
    url: str = ""
    external: bool = False
    loras: tuple = ()
    import_id: str = ""
    configured_url: str = ""
    import_offline: bool = False


def _read(path, fallback):
    try:
        value = json.loads(path.read_text(encoding="utf-8-sig"))
        if isinstance(value, type(fallback)):
            return value
    except (OSError, ValueError):
        pass
    return fallback


def _registry_candidates():
    if sys.platform != "win32":
        return
    import winreg
    key = r"Software\Microsoft\Windows\CurrentVersion\Uninstall"
    for hive in (winreg.HKEY_CURRENT_USER, winreg.HKEY_LOCAL_MACHINE):
        for view in (winreg.KEY_WOW64_64KEY, winreg.KEY_WOW64_32KEY):
            try:
                with winreg.OpenKey(hive, key, 0, winreg.KEY_READ | view) as base:
                    for i in range(winreg.QueryInfoKey(base)[0]):
                        try:
                            with winreg.OpenKey(base, winreg.EnumKey(base, i)) as item:
                                name = winreg.QueryValueEx(item, "DisplayName")[0]
                                if not str(name).startswith("Comfy Desktop"):
                                    continue
                                for field in ("DisplayIcon", "InstallLocation"):
                                    try:
                                        raw = str(winreg.QueryValueEx(item, field)[0])
                                    except OSError:
                                        continue
                                    file = Path(raw.rsplit(",", 1)[0].strip('"'))
                                    if field == "InstallLocation":
                                        file /= _DESKTOP
                                    if file.name.lower() == _DESKTOP.lower():
                                        yield file
                        except OSError:
                            continue
            except OSError:
                continue


def _candidates(root):
    for proc in psutil.process_iter(["name"]):
        if proc.info["name"] in (_DESKTOP, *_LEGACY):
            try:
                yield Path(proc.exe())
            except psutil.Error:
                continue
    yield from _registry_candidates()
    for folder in (r"%LOCALAPPDATA%\Programs", "%ProgramFiles%"):
        yield Path(os.path.expandvars(folder), "Comfy Desktop", _DESKTOP)
    for base in (root, root.parent):
        for folder in ("ComfyUI-aki-v3", "ComfyUI-aki", "ComfyUI"):
            yield base / folder / _LEGACY[0]


def _local_endpoint(address):
    """仅接受无路径、凭据、查询参数的本机 HTTP 地址。"""
    if not isinstance(address, str) or not re.fullmatch(
            r"http://(?:127\.0\.0\.1|localhost|\[::1\]):[0-9]{1,5}/?", address, re.I):
        return None
    try:
        parsed = urlsplit(address)
        if parsed.port:
            return ("::1" if parsed.hostname == "::1" else "127.0.0.1", parsed.port)
    except ValueError:
        pass
    return None


def _url(endpoint):
    host, port = endpoint
    return f"http://{'[::1]' if host == '::1' else '127.0.0.1'}:{port}"


def import_file():
    local = os.environ.get("LOCALAPPDATA")
    return Path(local, "Linshe", "comfyui.json") if local else None


def import_stamp():
    path = import_file()
    try:
        return path.stat().st_mtime_ns if path else 0
    except OSError:
        return 0


def _imported():
    path = import_file()
    data = _read(path, {}) if path else {}
    if (data.get("version") == 1 and isinstance(data.get("id"), str)
            and re.fullmatch("[0-9a-f]{32}", data["id"])
            and _local_endpoint(data.get("url")) and _local_dir(data.get("models"))):
        return data
    return {}


def _get_local(endpoint, path):
    conn = http.client.HTTPConnection(*endpoint, timeout=1.2)
    try:
        conn.request("GET", path)
        response = conn.getresponse()
        if response.status == 200:
            info = json.loads(response.read(1024 * 1024))
            if isinstance(info, dict):
                return info
    except (OSError, ValueError, http.client.HTTPException):
        pass
    finally:
        conn.close()
    return {}


def _ready(endpoint):
    info = _get_local(endpoint, "/system_stats")
    system = info.get("system")
    return bool(isinstance(system, dict) and system.get("python_version")
                and (system.get("comfyui_version") or system.get("pytorch_version"))
                and isinstance(info.get("devices"), list))


def _listeners():
    """只查当前用户已有的候选监听进程，不遍历端口号或访问局域网。"""
    try:
        user = psutil.Process().username().casefold()
        sockets = psutil.net_connections(kind="tcp")
    except (OSError, psutil.Error):
        return
    seen = set()
    for sock in sockets:
        if not sock.pid or sock.status != psutil.CONN_LISTEN or not sock.laddr:
            continue
        ip, port = sock.laddr.ip, sock.laddr.port
        if ip not in ("127.0.0.1", "0.0.0.0", "::1", "::"):
            continue
        try:
            proc = psutil.Process(sock.pid)
            name = proc.name().casefold()
            if not (name.startswith("python") or "comfyui" in name or port == 8188):
                continue
            if proc.username().casefold() != user:
                continue
        except (OSError, psutil.Error):
            continue
        endpoint = ("::1" if ":" in ip else "127.0.0.1", port)
        if endpoint not in seen:
            seen.add(endpoint)
            yield endpoint


def _library_matches(endpoint, models):
    # 进程重启后端口可能变化。仅比较服务报告的路径，不读取或执行它指向的文件。
    paths = _get_local(endpoint, "/internal/folder_paths")
    if not paths:
        return None  # 老版本缺少此接口，只允许复用上次验证的地址。
    # 与安装助手的目录规则保持一致，旧整合包也可能沿用 unet / clip。
    for names in (("vae",), ("diffusion_models", "unet"), ("text_encoders", "clip")):
        dirs = next((paths[key] for key in names if key in paths), None)
        expected = {ntpath.normcase(ntpath.normpath(ntpath.join(models, key))) for key in names}
        if not isinstance(dirs, list) or not any(
                _local_dir(d) and ntpath.normcase(ntpath.normpath(d)) in expected for d in dirs):
            return False
    return True


def _configured_url(root):
    if os.environ.get("COMFYUI_URL"):
        return os.environ["COMFYUI_URL"].strip()
    try:
        for line in (root / "agent-core/.env").read_text(encoding="utf-8-sig").splitlines():
            match = re.match(r"^\s*(?:export\s+)?COMFYUI_URL\s*=\s*([^#]+)", line)
            if match:
                return match[1].strip().strip('"\'').rstrip("/")
    except (OSError, UnicodeError):
        pass
    return ""


def _local_dir(path):
    return isinstance(path, str) and bool(re.match(r"^[A-Za-z]:[\\/]", path))


def _desktop(state, exe):
    cfg = _read(state / "settings.json", {})
    builds = {b["id"]: b for b in _read(state / "installations.json", [])
              if isinstance(b, dict) and isinstance(b.get("id"), str) and _local_dir(b.get("installPath"))}
    preferred = cfg.get("autoLaunchOnStartup")
    sessions = {}
    for file in (state / "comfy-procs").glob("*.json"):
        record = _read(file, {})
        key = record.get("installationId")
        port = record.get("port")
        if (not isinstance(key, str) or key not in builds or record.get("stopRequestedAt") is not None
                or type(port) is not int or not 0 < port <= 65535
                or record.get("installPath") != builds[key]["installPath"]):
            continue
        try:
            if (Path(psutil.Process(int(record["desktopPid"])).exe()) == exe
                    and psutil.Process(int(record["childPid"])).name().lower() == "python.exe"):
                sessions[key] = port
        except (KeyError, ValueError, TypeError, psutil.Error):
            continue
    selected = preferred
    if preferred not in sessions and len(sessions) == 1:
        selected = next(iter(sessions))
    if not selected and len(builds) == 1:
        selected = next(iter(builds))
    build = builds.get(selected, {})
    roots = [build.get("modelDirsPrimary"), *(build.get("modelDirs") or [])]
    if build.get("useSharedModels") is not False:
        roots.extend(cfg.get("modelsDirs") or [])
    if build:
        folder = Path(build["installPath"])
        roots.extend([str(folder / "ComfyUI/models"), str(folder / "models")])
    dirs = [str(Path(path, "loras")) for path in roots
            if _local_dir(path) and Path(path, "loras").is_dir() and ";" not in path]
    return sessions.get(selected), tuple(dict.fromkeys(dirs))


def detect_comfy(project, configured, applied=None):
    root = Path(project)
    env = ComfyEnvironment()
    if configured:
        path = Path(configured.strip().strip('"'))
        if path.is_file():
            env.exe = str(path)
    else:
        env.exe = next((str(p) for p in _candidates(root)
                        if p.is_absolute() and _local_dir(str(p)) and p.is_file()), "")

    port = None
    if Path(env.exe).name.lower() == _DESKTOP.lower() and os.environ.get("APPDATA"):
        port, env.loras = _desktop(Path(os.environ["APPDATA"], "Comfy Desktop"), Path(env.exe))

    address = _configured_url(root)
    env.configured_url = address
    explicit = _local_endpoint(address)
    # 外部服务、含路径的代理和进程环境变量优先，绝不发起自动回填。
    if address and (not explicit or os.environ.get("COMFYUI_URL")):
        env.external = True
        env.loras = ()
        env.url = address if os.environ.get("COMFYUI_URL") else ""
        if explicit and _ready(explicit):
            env.port = explicit[1]
        return env

    applied = applied if isinstance(applied, dict) else {}
    receipt = _imported()
    new_import = receipt and receipt["id"] != applied.get("id")
    default = ("127.0.0.1", 8188)
    desktop = ("127.0.0.1", port) if port else None
    previous = _local_endpoint(applied.get("url"))
    # 用户在上次回填后手动选择了另一个本机地址，后续启动尊重这次选择。
    manual = explicit and explicit != (previous or default)
    target = _local_endpoint(receipt.get("url"))
    if receipt and not new_import and manual:
        target = None

    def select(endpoint, imported=False):
        env.port = endpoint[1]
        env.url = _url(endpoint)
        if endpoint != desktop:
            env.loras = ()
        if imported:
            env.import_id = receipt["id"]
        return env

    checked = {}

    def ready(endpoint):
        if endpoint and endpoint not in checked:
            checked[endpoint] = _ready(endpoint)
        return endpoint and checked[endpoint]

    if target:
        # 安装助手核验过的实例优先于 Desktop 默认实例和 8188。
        for endpoint in dict.fromkeys((target, previous, desktop, default)):
            if ready(endpoint):
                matches = _library_matches(endpoint, receipt["models"])
                if matches or (matches is None and endpoint == target):
                    return select(endpoint, imported=True)
    elif manual:
        if ready(explicit):
            return select(explicit)
        env.external = True
        env.loras = ()
        return env
    else:
        for endpoint in (desktop, default):
            if ready(endpoint):
                return select(endpoint)

    candidates = sorted(set(_listeners()) - checked.keys())
    if candidates:
        with ThreadPoolExecutor(max_workers=4) as pool:
            checked.update(zip(candidates, pool.map(_ready, candidates)))
    if target:
        for endpoint in candidates:
            if checked[endpoint] and _library_matches(endpoint, receipt["models"]):
                return select(endpoint, imported=True)
        # 原实例离线时不把已回填的地址改指到另一个模型库。
        if manual and ready(explicit):
            return select(explicit)
        env.import_offline = True
        env.loras = ()
        return env
    for endpoint in candidates:
        if checked.get(endpoint):
            return select(endpoint)
    return env


def sync_import(project, env, agent_pid, agent_port):
    """仅向当前启动器管理的后端写入已验证的新地址，复用设置页的保存与重连流程。"""
    if not env.import_id or not agent_pid or not _local_endpoint(env.url):
        return False
    before = env.configured_url
    if _imported().get("id") != env.import_id or _configured_url(Path(project)) != before:
        return False
    if os.environ.get("COMFYUI_URL") or (before and not _local_endpoint(before)):
        return False
    conn = http.client.HTTPConnection("127.0.0.1", agent_port, timeout=3)
    try:
        listeners = psutil.net_connections(kind="tcp")
        if not any(s.pid == agent_pid and s.status == psutil.CONN_LISTEN and s.laddr.port == agent_port
                   and s.laddr.ip in ("127.0.0.1", "0.0.0.0", "::") for s in listeners):
            return False
        conn.request("PUT", "/api/config/comfy", json.dumps({"url": env.url}),
                     {"Content-Type": "application/json"})
        response = conn.getresponse()
        if response.status == 200:
            result = json.loads(response.read(256 * 1024))
            return isinstance(result, dict) and result.get("ok") and result.get("url") == env.url
    except (OSError, ValueError, psutil.Error, http.client.HTTPException):
        pass
    finally:
        conn.close()
    return False
