"""构建和复制 Windows 启动器及其同级依赖目录。"""
import os
import shutil
import subprocess
import sys
from pathlib import Path
from uuid import uuid4

LAUNCHER_DIR = Path(__file__).resolve().parent
NAME = "邻舍.EXE"
EXE_NAME = f"{NAME}.exe"
SUPPORT_DIR = "_linshe_launcher"
ASSETS = ("launchHeader.jpg", "icon.ico", "MiSans-Regular.ttf", "navbar-title.png", "vector_worker.py")


def prepare_build_environment():
    if os.name != "nt":
        return
    system_root = os.environ.get("SystemRoot", r"C:\Windows")
    # PyInstaller 按 PATH 顺序解析 DLL。开发工具可能提前放入 Poppler、
    # Git 等程序的同名 ICU DLL；Qt 依赖的是 Windows 的无版本后缀接口。
    # 仅调整本次构建进程，避免把第三方 icuuc.dll 错收进发布包。
    os.environ["PATH"] = os.pathsep.join([
        os.path.join(system_root, "System32"),
        system_root,
        os.environ.get("PATH", ""),
    ])


def has_low_integrity(executable):
    """只读取强制完整性标签，不需要读取整份审计 ACL，也不依赖系统语言。"""
    import ctypes
    from ctypes import wintypes

    security = ctypes.WinDLL("advapi32", use_last_error=True)
    label_info = 0x10  # LABEL_SECURITY_INFORMATION
    descriptor = ctypes.c_void_p()
    text = wintypes.LPWSTR()
    error = security.GetNamedSecurityInfoW(
        os.path.abspath(executable), 1, label_info, None, None, None, None,
        ctypes.byref(descriptor),
    )
    if error:
        raise ctypes.WinError(error)
    try:
        if not security.ConvertSecurityDescriptorToStringSecurityDescriptorW(
            descriptor, 1, label_info, ctypes.byref(text), None,
        ):
            raise ctypes.WinError(ctypes.get_last_error())
        # 未显式标记的普通文件按 Medium 处理。LW / UN 分别为 Low / Untrusted。
        return any(f";;;{sid})" in text.value for sid in ("LW", "UN", "S-1-16-4096", "S-1-16-0"))
    finally:
        if text:
            ctypes.windll.kernel32.LocalFree(text)
        ctypes.windll.kernel32.LocalFree(descriptor)


def normalize_executable_integrity(executable):
    # 普通账户可以创建和运行 EXE，却未必能重写它已有的 Medium 标签。
    if os.name != "nt" or not has_low_integrity(executable):
        return
    subprocess.run(
        [os.path.join(os.environ.get("SystemRoot", r"C:\Windows"), "System32", "icacls.exe"),
         os.path.abspath(executable), "/setintegritylevel", "M"],
        check=True,
        creationflags=subprocess.CREATE_NO_WINDOW,
    )
    if has_low_integrity(executable):
        raise RuntimeError(f"启动器仍继承了低完整性标签，请更换构建目录：{executable}")


def install_bundle(destination: Path):
    bundle = LAUNCHER_DIR / "dist" / NAME
    destination = destination.resolve()
    destination.mkdir(parents=True, exist_ok=True)
    support = destination / SUPPORT_DIR
    if support.resolve() != support:
        raise ValueError(f"启动器依赖目录不能指向其他位置: {support}")

    # 先准备完整的新包，再替换依赖目录，避免旧 DLL 残留或复制失败破坏旧包。
    staging = destination / f".launcher-build-{uuid4().hex}"
    staging.mkdir()
    try:
        new_support = staging / SUPPORT_DIR
        new_executable = staging / EXE_NAME
        previous_support = staging / "previous"
        shutil.copytree(bundle / SUPPORT_DIR, new_support, symlinks=True)
        shutil.copyfile(bundle / EXE_NAME, new_executable)
        normalize_executable_integrity(new_executable)

        if support.exists():
            support.rename(previous_support)
        try:
            new_support.rename(support)
            new_executable.replace(destination / EXE_NAME)
        except OSError:
            if support.exists():
                support.rename(new_support)
            if previous_support.exists():
                previous_support.rename(support)
            raise
    finally:
        if staging.resolve() == staging:
            shutil.rmtree(staging)


def main():
    args = sys.argv[1:]
    if len(args) == 2 and args[0] == "--install-to":
        install_bundle(Path(args[1]))
        return
    if args:
        raise SystemExit("用法: build_launcher.py [--install-to <目录>]")

    os.chdir(LAUNCHER_DIR)
    prepare_build_environment()
    from PyInstaller.__main__ import run
    build_args = [
        "--onedir", "--contents-directory", SUPPORT_DIR, "--windowed",
        "--name", NAME, "--icon", "assets/icon.ico",
        "--hidden-import", "PySide6.QtCore", "--hidden-import", "PySide6.QtGui",
        "--hidden-import", "PySide6.QtWidgets", "--hidden-import", "PySide6.QtNetwork",
        "--clean", "--noconfirm",
    ]
    for asset in ASSETS:
        build_args.extend(["--add-data", f"assets/{asset}{os.pathsep}assets"])
    run([*build_args, "main.py"])


if __name__ == "__main__":
    main()
