"""
配置管理器 —— JSON 文件的读写和变更通知。
配置文件与 exe 同目录（项目根目录），名为 launcher_config.json。
"""
import json
import os
from PySide6.QtCore import QIODevice, QObject, QSaveFile, Signal


DEFAULT_CONFIG = {
    "repo_url": "https://github.com/icecranberry/galgame-with-comfyUI.git",
    "comfyui_exe": "",
    "auto_open_browser": True,
    "close_action": "ask",  # ask / minimize / exit，沿用旧版 minimize 值表示收进托盘
    "check_comfyui_before_start": True,
    "current_tag": "",
    "last_fetch_date": "",
    "version_display": "",  # 持久化版本信息，启动即可显示
    "use_mirror": True,  # 使用国内镜像源加速 npm/pip 依赖下载
    "extra_lora_folders": "",  # 额外 LoRA 文件夹路径，多个用;分隔；留空则仅从 ComfyUI/models/loras 读取
    # --- MaiBot ---
    "maibot_autostart": False,  # 点击一键启动邻舍时同时启动 MaiBot
    "maibot_browser_maibot": True,  # MaiBot 就绪后自动打开后台 (8001)
    "maibot_browser_snowluma": True,  # SnowLuma 就绪后自动打开后台 (5099)
}


class ConfigManager(QObject):
    """JSON 配置读写，变更时发射 config_changed 信号。"""

    config_changed = Signal(str)  # key
    save_failed = Signal(str)

    def __init__(self, exe_dir: str):
        super().__init__()
        self._path = os.path.join(exe_dir, "launcher_config.json")
        self._data = {}
        self._load()

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------

    def get(self, key: str):
        return self._data.get(key, DEFAULT_CONFIG.get(key))

    def set(self, key: str, value):
        """写入并自动保存，发射 config_changed 信号。"""
        if self._data.get(key) == value:
            return True
        original = self._data
        self._data = {**original, key: value}
        if not self._save():
            self._data = original
            self.save_failed.emit("设置未保存，请检查安装目录的写入权限和磁盘空间")
            return False
        self.config_changed.emit(key)
        return True

    def get_all(self) -> dict:
        return {**DEFAULT_CONFIG, **self._data}

    # ------------------------------------------------------------------
    # Internal
    # ------------------------------------------------------------------

    def _load(self):
        if os.path.exists(self._path):
            try:
                with open(self._path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    self._data = data if isinstance(data, dict) else {}
                    auto = self._data.get("desktop_lora_folders")
                    if isinstance(auto, list) and auto and all(isinstance(p, str) for p in auto):
                        merged = self._data.get("extra_lora_folders", "")
                        suffix = ";".join(auto)
                        if merged == suffix or merged.endswith(";" + suffix):
                            self._data["extra_lora_folders"] = merged[:-len(suffix)].removesuffix(";")
                    else:
                        self._data.pop("desktop_lora_folders", None)
            except (json.JSONDecodeError, OSError):
                self._data = {}
        else:
            self._data = {}
            self._save()  # 写默认配置

    def _save(self):
        # 保存窗口位置时也会写入配置。临时文件提交失败时保留原有设置。
        # 旧版后端只识别 extra_lora_folders。落盘时合并，界面始终只编辑用户填写的目录。
        payload = dict(self._data)
        auto = payload.get("desktop_lora_folders") or []
        if auto:
            manual = payload.get("extra_lora_folders") or ""
            seen = {os.path.normcase(p.strip()) for p in manual.split(";")}
            auto = [p for p in auto if os.path.normcase(p) not in seen]
            payload["desktop_lora_folders"] = auto
            payload["extra_lora_folders"] = ";".join(filter(None, [manual, *auto]))
        data = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
        file = QSaveFile(self._path)
        if not file.open(QIODevice.WriteOnly):
            return False
        if file.write(data) != len(data):
            file.cancelWriting()
            return False
        return file.commit()
