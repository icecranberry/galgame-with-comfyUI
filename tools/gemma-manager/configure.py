"""Read-only preflight by default. --apply only writes the portable installation."""
import argparse
import ctypes
import json
import os
from pathlib import Path
import re
import sys
import winreg
from datetime import datetime

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "src"))
from launch import load, save, prepare, integer


def registry(hive, path, value):
    try:
        with winreg.OpenKey(hive, path) as key:
            return winreg.QueryValueEx(key, value)[0]
    except OSError:
        return ""


def libraries():
    steam = registry(winreg.HKEY_CURRENT_USER, r"Software\Valve\Steam", "SteamPath")
    if steam:
        roots = [Path(steam)]
        vdf = roots[0] / "steamapps/libraryfolders.vdf"
        if vdf.is_file():
            text = vdf.read_text(encoding="utf-8-sig", errors="replace")
            roots += [Path(p.replace("\\\\", "\\")) for p in re.findall(r'"path"\s*"([^"]+)"', text)]
        for root in set(roots):
            for acf in (root / "steamapps").glob("appmanifest_*.acf"):
                try:
                    slots = dict(re.findall(r'"(name|installdir)"\s*"([^"]+)"', acf.read_text(encoding="utf-8-sig")))
                    yield slots["name"], acf.parent / "common" / slots["installdir"], None
                except (OSError, KeyError, UnicodeError):
                    continue
    epic = Path(os.environ["ProgramData"]) / "Epic/EpicGamesLauncher/Data/Manifests"
    for item in epic.glob("*.item"):
        try:
            game = load(item)
            folder = Path(game["InstallLocation"])
            yield game["DisplayName"], folder, folder / game["LaunchExecutable"]
        except (KeyError, OSError, ValueError, TypeError):
            continue
    for hive in (winreg.HKEY_CURRENT_USER, winreg.HKEY_LOCAL_MACHINE):
        for prefix in ("SOFTWARE", r"SOFTWARE\WOW6432Node"):
            key = prefix + r"\Microsoft\Windows\CurrentVersion\Uninstall"
            try:
                with winreg.OpenKey(hive, key) as h:
                    for i in range(winreg.QueryInfoKey(h)[0]):
                        entry = key + "\\" + winreg.EnumKey(h, i)
                        name = registry(hive, entry, "DisplayName")
                        loc = registry(hive, entry, "InstallLocation")
                        if name and isinstance(loc, str) and loc:
                            yield name, Path(loc.strip('"')), None
            except OSError:
                continue


def key(s):
    return re.sub(r"[\W_]+", "", s.casefold())


def candidate(path):
    return path.suffix.lower()==".exe" and not re.search(
        "launcher|unins|crash|redist|anticheat|updater|webhelper|bootstrap|setup|reporter",
        path.stem, re.I)


def running_matches(wanted):
    """Consider running programs only for the requested executable stem."""
    from ctypes import wintypes as w
    kernel = ctypes.WinDLL("kernel32")
    kernel.OpenProcess.restype = w.HANDLE
    kernel.CloseHandle.argtypes = [w.HANDLE]
    kernel.QueryFullProcessImageNameW.argtypes = [w.HANDLE, w.DWORD, w.LPWSTR, ctypes.POINTER(w.DWORD)]
    pids = (w.DWORD * 8192)()
    size = w.DWORD()
    if not kernel.K32EnumProcesses(pids, ctypes.sizeof(pids), ctypes.byref(size)):
        return
    buf = ctypes.create_unicode_buffer(4096)
    for pid in pids[:size.value // ctypes.sizeof(w.DWORD)]:
        handle = kernel.OpenProcess(0x1000, False, pid)
        if not handle:
            continue
        try:
            count = w.DWORD(len(buf))
            if kernel.QueryFullProcessImageNameW(handle, 0, buf, ctypes.byref(count)):
                path = Path(buf.value)
                if key(path.stem)==wanted and candidate(path) and path.is_file():
                    yield path.resolve()
        finally:
            kernel.CloseHandle(handle)


def executables(root):
    if not root.is_absolute() or root == Path(root.anchor) or str(root).startswith("\\\\"):
        raise ValueError("请给出本地游戏库子目录，不扫描整盘和网络路径")
    if not root.is_dir():
        return
    for i, (here, dirs, files) in enumerate(os.walk(root)):
        if i >= 8000:
            raise ValueError("游戏库过大，请缩小搜索目录或提供主程序路径")
        p = Path(here)
        dirs[:] = [d for d in dirs if d.lower() not in {"redist","_commonredist","support","cache","logs"}
                   and not (p/d).is_symlink() and not getattr(p/d, "is_junction", lambda:False)()]
        if len(p.relative_to(root).parts) >= 7:
            dirs.clear()
        for f in files:
            if candidate(p / f):
                yield p / f


def discover(requests, roots):
    if not isinstance(requests, list) or not isinstance(roots, list):
        raise ValueError("GameRequests 与 GameRoots 应为数组")
    if not requests:
        return []
    found = {}
    installed = None
    for request in requests:
        raw = Path(request)
        if raw.is_absolute():
            if not raw.is_file() or raw.suffix.lower()!=".exe":
                raise ValueError(f"游戏主程序无效：{raw}")
            found[raw.resolve()] = raw.stem
            continue
        title = raw.stem if raw.suffix.lower()==".exe" else request
        wanted = key(title)
        if not wanted or raw.name != request:
            raise ValueError("请输入游戏名、进程文件名或绝对路径")
        if installed is None:
            installed = list(libraries())
        matches, hints = set(running_matches(wanted)), set()
        for name, folder, exe in installed:
            if wanted not in (key(name), key(folder.name)) and not (exe and key(exe.stem)==wanted):
                continue
            if exe and candidate(exe) and exe.is_file():
                matches.add(exe.resolve())
            elif folder.is_absolute() and folder != Path(folder.anchor):
                hints.update(p.resolve() for p in executables(folder))
        for folder in roots:
            for p in executables(Path(folder)):
                if wanted in [key(x) for x in p.relative_to(folder).parts[:-1]] or key(p.stem)==wanted:
                    hints.add(p.resolve())
        matches.update(p for p in hints if key(p.stem)==wanted)
        if not matches and len(hints)==1:
            matches = hints
        if len(matches)!=1:
            choices = " | ".join(map(str, sorted(matches or hints)[:10])) or "没有匹配的主程序"
            raise ValueError(f"{title} 需要确认，改填游戏主程序绝对路径。{choices}")
        found[matches.pop()] = title
    return [{"Name": name, "Path": str(path)} for path, name in found.items()]


def validate(cfg):
    integer(cfg, "ComfyPort", 0, 65535)
    ctl = integer(cfg, "ImageControlPort", 0, 65535)
    if ctl and (ctl < 1024 or ctl in (cfg["ComfyPort"],cfg["Port"]) or cfg["ComfyPort"]!=8188):
        raise ValueError("生图控制需要独立的 1024 以上端口以及本机 ComfyUI 8188")
    if cfg["ComfyPort"]==cfg["Port"]:
        raise ValueError("服务与 ComfyUI 端口不能相同")
    for name in ("AutoRetry", "WatchEnabled"):
        if not isinstance(cfg[name], bool):
            raise ValueError(f"{name} 应为布尔值")
    for g in cfg["Games"]:
        p = Path(g["Path"])
        if not g["Name"] or not p.is_absolute() or not p.is_file() or p.suffix.lower()!=".exe":
            raise ValueError("无效的游戏主程序路径")
    return prepare(cfg)[0]


def expand(request):
    cfg = load(ROOT / "setup.example.json")
    if set(request)-set(cfg):
        raise ValueError("请使用 setup.example.json 中的字段")
    cfg.update(request)
    terminal = Path(cfg["Terminal"])
    if not terminal.is_absolute() or not (terminal/"serve/server.py").is_file():
        raise ValueError("Terminal 应指向已安装的 PolyStrata terminal 绝对目录")
    if not cfg["EngineConfig"]:
        options = list(terminal.glob("strata-*gemma*.json"))
        if len(options)!=1:
            raise ValueError("请明确填写 EngineConfig，找不到唯一的 Gemma 配置")
        cfg["EngineConfig"] = str(options[0])
    cfg["EngineConfig"] = str((terminal / cfg["EngineConfig"]).resolve())
    cfg["Python"] = str((terminal / (cfg["Python"] or ".venv/Scripts/python.exe")).resolve())
    cfg["Games"] = discover(cfg.pop("GameRequests"), cfg.pop("GameRoots"))
    return cfg


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("request", nargs="?", default="setup.json")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--apply", action="store_true", help="备份并写入本目录配置")
    mode.add_argument("--check", action="store_true", help="验证已生成的 config.json")
    opt = parser.parse_args()
    dest = ROOT / "config.json"
    cfg = load(dest) if opt.check else expand(load(Path(opt.request)))
    preview = validate(cfg)
    print(json.dumps({"Config":cfg,"Plan":preview}, ensure_ascii=False, indent=2))
    if not preview["Ready"]:
        return 75
    if opt.apply:
        if dest.exists():
            backup = ROOT / "backup" / datetime.now().strftime("config-%Y%m%d-%H%M%S-%f.json")
            save(backup, load(dest))
        save(dest, cfg)
        save(ROOT / "state/plan.json", preview)
        print("配置已写入。未启动服务、启用自启或清除暂停。")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, KeyError, TypeError, ValueError, IndexError, RuntimeError) as ex:
        print(f"配置未完成：{ex}", file=sys.stderr)
        sys.exit(78)
