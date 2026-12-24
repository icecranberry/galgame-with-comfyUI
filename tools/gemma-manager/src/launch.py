"""PolyStrata adapter for the Windows portable build. Never edit the source engine JSON."""
import ctypes
import datetime
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT / "state"
LOGS = ROOT / "logs"
MIB = 1024 ** 2


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def save(path, value):
    path.parent.mkdir(exist_ok=True, parents=True)
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=path.parent, delete=False) as f:
        json.dump(value, f, indent=2, ensure_ascii=False)
        f.flush()
        os.fsync(f.fileno())
    try:
        os.replace(f.name, path)
    finally:
        Path(f.name).unlink(missing_ok=True)


def measure(index):
    class Memory(ctypes.Structure):
        _fields_ = [("length", ctypes.c_uint32), ("load", ctypes.c_uint32)] + [
            (k, ctypes.c_uint64) for k in ("total", "available", "page", "freePage", "virtual", "freeVirtual", "ext")]
    mem = Memory()
    mem.length = ctypes.sizeof(mem)
    if not ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(mem)):
        raise OSError("无法读取物理内存")
    candidates = [Path(os.environ["SystemRoot"]) / "System32/nvidia-smi.exe",
                  Path(os.environ["ProgramFiles"]) / "NVIDIA Corporation/NVSMI/nvidia-smi.exe"]
    tool = next((p for p in candidates if p.is_file()), None)
    if not tool:
        raise ValueError("未找到 nvidia-smi。当前版本需 Windows NVIDIA 驱动，停止加载。")
    result = subprocess.run([str(tool), "-i", str(index), "--query-gpu=memory.total,memory.free",
                             "--format=csv,noheader,nounits"], capture_output=True, timeout=10,
                            creationflags=subprocess.CREATE_NO_WINDOW)
    if result.returncode:
        raise ValueError("无法读取指定 GPU，请核对驱动和编号")
    total, free = map(int, result.stdout.strip().split(b","))
    return dict(GpuIndex=index, VramTotalMiB=total, VramFreeMiB=free,
                RamTotalMiB=mem.total // MIB, RamAvailableMiB=mem.available // MIB)


def integer(cfg, key, low, high):
    n = cfg.get(key)
    if type(n) is not int or not low <= n <= high:
        raise ValueError(f"{key} 应为 {low} 到 {high} 的整数")
    return n


def plan(cfg, hw, weight):
    """Conservative preflight estimates, not an allocation guarantee. No synthetic free memory."""
    total, free = hw["VramTotalMiB"], hw["VramFreeMiB"]
    ram, available = hw["RamTotalMiB"], hw["RamAvailableMiB"]
    if not (0 < free <= total and 0 < available <= ram):
        raise ValueError("硬件读数异常")
    reserve = max(integer(cfg, "MinReserveMiB", 0, 131072), min(2048, max(768, total // 12)))
    budget = max(0, free - reserve)
    # Keep part of the GPU for compute/KV and leave Windows some non-model RAM.
    ram_floor = max(3072, min(8192, ram // 8))
    host_weights = max(0, weight - max(0, budget - 2560))
    margin = available - ram_floor - host_weights
    tier = 0
    if total >= 11264 and budget >= 8704 and ram >= 23552 and margin >= 2048:
        tier = 1
    if total >= 15360 and budget >= 12288 and ram >= 31744 and margin >= 4096:
        tier = 2
    ctx, batch = [(4096, 128), (8192, 256), (16384, 512)][tier]
    if margin < 1024 or budget < 5632:
        ctx, batch = 2048, 64
    max_ctx = integer(cfg, "ContextCap", 2048, 32768)
    if tier == 2 and margin >= 8192 and budget >= 13312 and max_ctx == 32768:
        ctx = 32768
    errors = []
    if total < 7680 or budget < 5120:
        errors.append("独占显存不足，请先释放占用，检查预留值")
    if margin < 0:
        errors.append("可用内存不足，请释放内存或改用验证过的较小量化")
    return dict(**hw, WeightMiB=weight, ReserveMiB=reserve, GpuBudgetMiB=budget,
                EstimatedHostWeightMiB=host_weights, RamReserveMiB=ram_floor,
                Context=min(ctx, max_ctx), PromptBatch=min(batch, integer(cfg, "BatchCap", 32, 512)),
                Ready=not errors, Issues=errors)


def replace_option(args, name, value):
    out = []
    i = 0
    while i < len(args):
        if args[i] == name:
            i += 2
            continue
        if not args[i].startswith((name+"=", name+" ")):
            out.append(args[i])
        i += 1
    if value is not None:
        out += [name, str(value)]
    return out


def prepare(cfg):
    terminal = Path(cfg["Terminal"])
    source = Path(cfg["EngineConfig"])
    for p in (source, Path(cfg["Python"]), terminal / "serve/server.py"):
        if not p.is_absolute() or not p.is_file():
            raise ValueError(f"找不到文件或路径不是绝对路径：{p}")
    engine = load(source)
    args = engine["args"]
    if engine.get("vision") or not isinstance(args, list) or args.count("--model") != 1:
        raise ValueError("请使用纯文本、单个 --model 路径的 PolyStrata 配置")
    if engine.get("backend") in ("hip", "sycl") or engine.get("before_load"):
        raise ValueError("需要标准 NVIDIA 单卡配置，不接受额外的启动命令")
    cwd = (terminal / engine.get("cwd", ".")).resolve()
    exe = (cwd / engine["exe"]).resolve()
    if not exe.is_file() or exe.name.lower() != "strata-poly.exe":
        raise ValueError("未找到标准 strata-poly.exe")
    model = (cwd / args[args.index("--model")+1]).resolve()
    if model.suffix.lower() != ".gguf" or "gemma" not in (model.name+str(engine.get("model_name",""))).lower():
        raise ValueError("需要 Gemma GGUF 权重")
    with model.open("rb") as f:
        if f.read(4) != b"GGUF" or model.stat().st_size < MIB:
            raise ValueError("权重文件不完整")
    if "-of-" in model.name.lower():
        raise ValueError("请使用单文件 GGUF，分片模型无法按单文件估算")
    hw = measure(integer(cfg, "GpuIndex", 0, 64))
    report = plan(cfg, hw, (model.stat().st_size+MIB-1)//MIB)
    report["Model"] = engine["model_name"]
    report["Port"] = integer(cfg, "Port", 1024, 65535)
    report["MeasuredAt"] = datetime.datetime.now().isoformat(timespec="seconds")
    if not report["Ready"]:
        return report, None
    # Keep the generator's files and arguments intact; only alter a private runtime copy.
    opts = {"--model": model, "--max-context": report["Context"], "--prompt-batch": report["PromptBatch"],
            "--vram-reserve-mib": report["ReserveMiB"]}
    user = engine.get("user_args") or []
    if not isinstance(user, list):
        raise ValueError("无法识别 user_args")
    for option, value in opts.items():
        args = replace_option(args, option, value)
        user = replace_option(user, option, None)
    engine.pop("gpu_roles", None)
    engine.update(exe=str(exe), cwd=str(cwd), args=args, args_written=args, user_args=user,
                  gpu=hw["GpuIndex"], gpus_asked=True, parallel=1, host="127.0.0.1", port=report["Port"],
                  open_browser=False, drafting="off", mtp=False, reasoning_effort="none", warm_start=False,
                  log=str(LOGS / "engine.log"))
    return report, engine


def launch(log):
    ctl = load(ROOT / "config.json")
    report, engine = prepare(ctl)
    save(STATE / "plan.json", report)
    print(json.dumps(report, ensure_ascii=False), file=log, flush=True)
    if not engine:
        return 75
    if (STATE / "pause.txt").exists():
        return 78
    terminal = Path(ctl["Terminal"])
    # A private runtime file, including any server auth, never belongs in a release.
    runtime = STATE / "engine.runtime.json"
    save(runtime, engine)
    env = dict(os.environ, PYTHONUTF8="1", PYTHONNOUSERSITE="1", PYTHONUNBUFFERED="1",
               STRATA_COLD_POOL="0")
    for key in ("PYTHONPATH", "PYTHONHOME", "VIRTUAL_ENV", "CONDA_PREFIX",
                "STRATA_POLY_INCREMENTAL_VRAM", "GEMMA_Q8_EXPERT_SAMPLES"):
        env.pop(key, None)
    try:
        return subprocess.call([sys.executable, "-X", "utf8", "-u", str(terminal/"serve/server.py"),
            "--engine", "strata", "--config", str(runtime), "--host", "127.0.0.1", "--port", str(ctl["Port"])],
            cwd=terminal, env=env, stdin=subprocess.DEVNULL, stdout=log, stderr=log,
            creationflags=subprocess.CREATE_NO_WINDOW)
    finally:
        runtime.unlink(missing_ok=True)


if __name__ == "__main__":
    ctypes.windll.kernel32.SetErrorMode(0x8003)
    LOGS.mkdir(exist_ok=True)
    for name in ("server.log", "engine.log"):
        logfile = LOGS / name
        if logfile.exists() and logfile.stat().st_size > 4 * MIB:
            logfile.replace(logfile.with_suffix(".old.log"))
    with (LOGS / "server.log").open("a", encoding="utf-8", buffering=1) as log:
        try:
            sys.exit(launch(log))
        except Exception as e:
            print(datetime.datetime.now(), type(e).__name__, str(e), file=log)
            sys.exit(78)
