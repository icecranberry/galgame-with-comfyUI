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


def normalize_executable_integrity(executable):
    if os.name != "nt":
        return
    # 构建目录可能带可继承的 Low 标签；只修正最终 EXE，不改项目目录权限。
    subprocess.run(
        [os.path.join(os.environ.get("SystemRoot", r"C:\Windows"), "System32", "icacls.exe"),
         os.path.abspath(executable), "/setintegritylevel", "M"],
        check=True,
        creationflags=subprocess.CREATE_NO_WINDOW,
    )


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
