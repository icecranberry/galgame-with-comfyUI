"""只在安装根目录查询版本。所有同步调用均由后台任务执行。"""
import os
from pathlib import Path
import subprocess
import shutil

from .service_runner import find_bundled_git


def git_executable(root):
    bundled = find_bundled_git(root)
    if bundled:
        return bundled
    path = shutil.which("git")
    if path:
        return path
    for base in ("%ProgramFiles%", r"%LOCALAPPDATA%\Programs"):
        for sub in ("cmd", "bin"):
            exe = Path(os.path.expandvars(base), "Git", sub, "git.exe")
            if exe.is_file():
                return str(exe)
    return None


class Repository:
    def __init__(self, root):
        self.root = Path(root).resolve()
        self.git = git_executable(root)

    def run(self, *args, data=None, optional=False):
        if not self.git:
            raise RuntimeError("找不到 Git，请检查整包内的运行环境。")
        result = subprocess.run(
            [self.git, "--no-optional-locks", *args], cwd=self.root, input=data,
            capture_output=True, timeout=15, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        if result.returncode:
            if optional:
                return ""
            raise RuntimeError(result.stderr.decode("utf-8", "replace").strip() or "Git 查询失败")
        return result.stdout.decode("utf-8", "strict").rstrip("\r\n")

    def check_root(self, write=False):
        meta = self.root / ".git"
        if not meta.exists():
            raise RuntimeError("此目录没有版本信息，请使用包含 .git 的完整运行包。")
        if Path(self.run("rev-parse", "--show-toplevel")).resolve() != self.root:
            raise RuntimeError("版本仓库与安装目录不一致。")
        if not write:
            return
        if (not meta.is_dir() or meta.resolve() != meta
                or Path(self.run("rev-parse", "--absolute-git-dir")).resolve() != meta
                or not (self.root / "agent-core/app.js").is_file()):
            raise RuntimeError("开发工作树或独立预览目录仅支持查看版本。")
        for name in ("index.lock", "HEAD.lock", "config.lock", "packed-refs.lock",
                     "shallow.lock", "MERGE_HEAD", "rebase-merge", "rebase-apply", "CHERRY_PICK_HEAD"):
            if (meta / name).exists():
                raise RuntimeError(f"检测到 Git 操作未完成（{name}），请先处理后再试。")

    def snapshot(self):
        self.check_root()
        tags = []
        refs = self.run("for-each-ref", "--sort=-creatordate",
                        "--format=%(refname:strip=2)%00%(subject)%00%(creatordate:short)", "refs/tags/")
        for line in refs.splitlines():
            name, message, date = line.split("\0")
            tags.append(dict(name=name, message=message, date=date))
        current = self.run("describe", "--tags", "--exact-match", optional=True)
        # 分发快照没有上游的历史对象，也不能抢占远端的同名 tag。
        # 只在 HEAD 仍是随包快照时使用构建时记录的版本。
        if not current:
            snapshot = self.run("config", "--local", "--get", "linshe.snapshot", optional=True)
            if snapshot and snapshot == self.run("rev-parse", "HEAD"):
                current = self.run("config", "--local", "--get", "linshe.version", optional=True)
        return dict(tags=tags, current=current,
                    branch=self.run("rev-parse", "--abbrev-ref", "HEAD"))

    def prepare_checkout(self, tag):
        self.check_root(write=True)
        ref = "refs/tags/" + tag
        target = self.run("rev-parse", "--verify", ref + "^{commit}")
        old = self.run("rev-parse", "HEAD")
        self.run("cat-file", "-e", target + ":agent-core/app.js")
        status = self.run("status", "--porcelain=v1", "-z", "--untracked-files=no")
        if status:
            files = [item[3:] for item in status.split("\0") if item]
            raise RuntimeError("有未保存到 Git 的修改，请先备份并处理后再切换。涉及 " + "、".join(files[:4]))
        # 不用 --force。额外检查即将覆盖的未跟踪文件，提前给出可操作的提示。
        added = self.run("diff", "--no-renames", "--diff-filter=A", "--name-only", "-z", old, target)
        for name in added.split("\0"):
            if name and os.path.lexists(self.root / name):
                raise RuntimeError(f"本地已有同名文件，请先备份并移开 {name}")
        return old, target

    def restore_missing_public(self):
        # 只填补索引中仍有记录、工作区已缺失的网页文件，绝不强制覆盖本地内容。
        self.check_root()
        missing = self.run("ls-files", "--deleted", "-z", "--", "agent-core/public/")
        if missing:
            self.check_root(write=True)
            self.run("checkout-index", "-z", "--stdin", data=missing.encode("utf-8"))
        return missing.count("\0")
