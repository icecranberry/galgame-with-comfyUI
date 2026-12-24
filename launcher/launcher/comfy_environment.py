"""后台识别本机绘图环境。仅探测本地回环，保留用户选择和远程服务地址。"""
from dataclasses import dataclass
import http.client
import json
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


def _ready(port):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=0.7)
    try:
        conn.request("GET", "/system_stats")
        response = conn.getresponse()
        if response.status == 200:
            info = json.loads(response.read(512 * 1024))
            return isinstance(info, dict) and isinstance(info.get("system"), dict)
    except (OSError, ValueError, http.client.HTTPException):
        pass
    finally:
        conn.close()
    return False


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


def detect_comfy(project, configured):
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
    if address:
        parsed = urlsplit(address)
        if (parsed.hostname not in ("localhost", "127.0.0.1") or parsed.scheme != "http"
                or parsed.path.strip("/") or parsed.username):
            env.external = True
            env.loras = ()
            env.url = address if os.environ.get("COMFYUI_URL") else ""
            return env
        if parsed.port != 8188 or os.environ.get("COMFYUI_URL"):
            target = parsed.port or 80
            env.port = target if _ready(target) else 0
            env.external = True
            env.url = address if os.environ.get("COMFYUI_URL") else ""
            return env

    for candidate in dict.fromkeys((port, 8188)):
        if candidate and _ready(candidate):
            env.port = candidate
            if candidate != 8188:
                env.url = f"http://127.0.0.1:{candidate}"
            break
    return env
