"""发布包的离线完整性检查。仅在后台调用。"""
import hashlib
import json
from pathlib import Path
import re
import sys

from .repository import Repository
from .service_runner import find_bundled_node, find_bundled_python


def signatures(root):
    root = Path(root)
    core = root / "agent-core"
    package = json.loads((core / "package.json").read_text(encoding="utf-8-sig"))
    lock = core / "package-lock.json"
    node = hashlib.sha256(json.dumps(package.get("dependencies", {}), sort_keys=True).encode())
    if lock.is_file():
        node.update(lock.read_bytes())
    req = (root / "vector-service/requirements.txt").read_bytes()
    return {"node": node.hexdigest(), "python": hashlib.sha256(req).hexdigest()}


def _web_ready(public):
    index = public / "index.html"
    if not index.is_file():
        return False
    html = index.read_text(encoding="utf-8-sig")
    assets = re.findall(r'''(?:src|href)=["']\.?/?(assets/[^"'?#]+)''', html)
    return any(asset.endswith(".js") for asset in assets) and all(
        (public / name).is_file() and (public / name).stat().st_size for name in assets
    )


def inspect_runtime(path, previous, *, manual=False, verify=False):
    root = Path(path)
    core = root / "agent-core"
    vector = root / "vector-service"
    if not (core / "app.js").is_file() or not vector.is_dir():
        raise RuntimeError("这里仅有启动器，请将 EXE 和 _linshe_launcher 一起放到完整运行包根目录。")
    node, python = find_bundled_node(path), find_bundled_python(path)
    release = (root / "runtime").is_dir() or getattr(sys, "frozen", False)
    if release and not (node and python):
        raise RuntimeError("整包中的 Node 或 Python 已缺失，请从同版本运行包补回 runtime 目录。")

    current = signatures(root)
    needs = set()
    if not verify:
        for key in current:
            if previous.get(key, current[key]) != current[key] or manual:
                needs.add(key)
    modules = core / "node_modules"
    deps = json.loads((core / "package.json").read_text(encoding="utf-8-sig"))["dependencies"]
    if any(not (modules / name / "package.json").is_file() for name in deps):
        needs.add("node")
    python_root = Path(python).parent if python else vector / "venv"
    if not python and not (python_root / "Scripts/python.exe").is_file():
        needs.update(("venv", "python"))
    site = python_root / "Lib/site-packages"
    if any(not (site / name / "__init__.py").is_file()
           for name in ("fastapi", "uvicorn", "chromadb", "onnxruntime", "transformers", "numpy")):
        needs.add("python")
    model = vector / "models/jina-embeddings-v2-base-zh"
    if any(not (model / name).is_file() for name in (
        "onnx/model_int8.onnx", "tokenizer.json", "vocab.json", "merges.txt",
        "config.json", "tokenizer_config.json", "special_tokens_map.json",
    )):
        needs.add("model")

    public = core / "public"
    restored = 0
    web_ready = _web_ready(public)
    # 完整运行包的启动不依赖本地仓库可用，也不必启动 Git。
    if not verify and (manual or not web_ready) and (root / ".git").is_dir():
        repo = Repository(root)
        if repo.git:
            restored = repo.restore_missing_public()
            web_ready = _web_ready(public)
    if not web_ready:
        if not manual and not verify and release:
            raise RuntimeError("网页文件不完整，请从同版本整包补回 agent-core/public，或到版本页手动修复。")
        # Vite 配置会先清空 outDir，不能用它覆盖尚有文件的目录。
        if not verify and public.is_dir() and any(public.iterdir()):
            raise RuntimeError("网页目录仍有文件，已避免覆盖。请备份后从同版本整包补回 agent-core/public。")
        needs.add("web")
    if verify and needs:
        raise RuntimeError("修复后仍缺少必要文件（" + "、".join(sorted(needs)) + "），请补回同版本整包。")
    return current, needs, restored
