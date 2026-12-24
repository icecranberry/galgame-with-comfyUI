"""
设置页 —— ComfyUI 路径、开关、镜像源、仓库信息、数据迁移。
"""
import os
import shutil
import tempfile

import psutil
from PySide6.QtWidgets import (
    QWidget,
    QVBoxLayout,
    QHBoxLayout,
    QLabel,
    QLineEdit,
    QComboBox,
    QStyle,
    QStyleOption,
    QPushButton,
    QFileDialog,
    QFrame,
    QMessageBox,
    QProgressBar,
)
from PySide6.QtCore import Qt, Signal, QSignalBlocker, QThread, QTimer
from PySide6.QtGui import QFont, QFontDatabase, QPainter
from . import __version__
from .button_styles import secondary_btn_style, primary_btn_style
from .footer import LauncherFooter
from .page_scroll import page_scroll_area
from .switch import Switch


# 需要迁移的数据项（相对于项目根目录）
# type: "dir" 递归复制整个目录, "file" 复制单个文件
MIGRATE_ITEMS = [
    ("dir",  "agent-core/data"),
    ("dir",  "vector-service/chroma_data"),
    ("file", "agent-core/.env"),
]

# 图片压缩 cursor 只对原安装有效；迁移后复制它会让新版本误以为旧 PNG 已处理完。
MIGRATE_EXCLUDE_RELATIVE_PATHS = {
    os.path.join("agent-core", "data", "image-compressor-state.json"),
}


# ==================================================================
# 后台迁移线程
# ==================================================================

class MigrateWorker(QThread):
    """在后台线程中执行数据迁移，通过信号报告进度。"""

    progress = Signal(int, int)        # (current, total) 文件计数
    current_item = Signal(str)         # 正在复制的项目名称
    item_done = Signal(str, bool, str) # (item_path, success, error_message)
    all_done = Signal(list, list)      # (success_items, failed_items)

    def __init__(self, source_root: str, target_root: str, items: list[tuple[str, str]]):
        super().__init__()
        self._source = source_root
        self._target = target_root
        self._items = items

    def run(self):
        try:
            self._copy_items()
        except Exception as exc:
            self.all_done.emit([], [f"迁移中断，旧版数据已保留（{exc}）"])

    def _copy_items(self):
        # 两边都可能有其他启动器启动的数据库服务。不能在服务写入时拷贝。
        service_dirs = {
            os.path.normcase(os.path.realpath(os.path.join(root, name)))
            for root in (self._source, self._target)
            for name in ("agent-core", "vector-service")
        }
        for proc in psutil.process_iter(["name"]):
            if (proc.info["name"] or "").lower() not in ("node.exe", "python.exe", "pythonw.exe", "node", "python", "python3"):
                continue
            try:
                if os.path.normcase(os.path.realpath(proc.cwd())) in service_dirs:
                    self.all_done.emit([], [f"请先停止新旧目录中的服务（PID {proc.pid}）"])
                    return
            except (psutil.NoSuchProcess, psutil.AccessDenied):
                continue

        files = []
        failures = []
        failed_groups = set()
        for kind, group in self._items:
            src = os.path.join(self._source, group)
            if not os.path.exists(src):
                continue
            if kind == "file":
                files.append((group, group))
                continue

            def on_error(exc):
                failed_groups.add(group)
                failures.append(f"{group}（{exc}）")

            for root, _, names in os.walk(src, onerror=on_error):
                for name in names:
                    rel = os.path.relpath(os.path.join(root, name), self._source)
                    if rel not in MIGRATE_EXCLUDE_RELATIVE_PATHS:
                        files.append((group, rel))

        if not files:
            self.all_done.emit([], failures or ["未找到任何可迁移的文件"])
            return

        copied = set()
        last_group = None
        for index, (group, rel) in enumerate(files, 1):
            if group != last_group:
                self.current_item.emit(group)
                last_group = group
            try:
                self._copy_file(os.path.join(self._source, rel), os.path.join(self._target, rel))
                copied.add(group)
            except Exception as exc:
                failed_groups.add(group)
                failures.append(f"{rel}（{exc}）")
            self.progress.emit(index, len(files))

        successful = [group for _, group in self._items if group in copied - failed_groups]
        self.all_done.emit(successful, failures)

    @staticmethod
    def _copy_file(src, dst):
        # 同目录拷贝完成后再原子替换，失败时原有目标文件保持可用。
        folder = os.path.dirname(dst)
        os.makedirs(folder, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=folder, prefix=".migrate-", delete=False) as tmp:
            staging = tmp.name
        try:
            shutil.copy2(src, staging)
            os.replace(staging, dst)
        finally:
            if os.path.exists(staging):
                os.unlink(staging)


class _CloseActionCombo(QComboBox):
    def __init__(self):
        super().__init__()
        self.setCursor(Qt.PointingHandCursor)
        self.addItem("每次询问", "ask")
        self.addItem("最小化到托盘", "minimize")
        self.addItem("退出启动器", "exit")
        self.setMinimumWidth(148)
        self.setStyleSheet("""
            QComboBox {
                background: #FCFAF8; color: #2E2A27; font-size: 13px;
                border: 1px solid #E5D9D2; border-radius: 6px; padding: 4px 10px;
            }
            QComboBox:hover, QComboBox:focus { border-color: #E07B6C; }
            QComboBox::drop-down { width: 26px; border: none; background: transparent; }
            QComboBox QAbstractItemView {
                background: #FCFAF8; color: #2E2A27;
                selection-background-color: #F7D7D1; selection-color: #2E2A27;
            }
        """)

    def paintEvent(self, event):
        super().paintEvent(event)
        # 去掉 Fusion 的方形边框后，单独绘制原生下拉箭头。
        option = QStyleOption()
        option.initFrom(self)
        option.rect.setRect(self.width() - 20, (self.height() - 12) // 2, 12, 12)
        with QPainter(self) as painter:
            self.style().drawPrimitive(QStyle.PE_IndicatorArrowDown, option, painter, self)

    def wheelEvent(self, event):
        # 滚动设置页时避免意外切换到直接退出。
        event.ignore()


class SettingsPage(QWidget):
    """设置页面。"""

    # 信号
    setting_changed = Signal(str, object)  # key, value — 实时自动保存
    open_comfyui_clicked = Signal()
    browse_comfyui_clicked = Signal()
    lora_panel_toggled = Signal(bool)  # 展开/折叠
    migrate_panel_toggled = Signal(bool)

    def __init__(self, parent=None):
        super().__init__(parent)
        self._target_project_path = ""  # 当前安装根目录（由 MainWindow 注入）
        self._migrate_source_path = ""  # 用户选择的旧版本目录
        self._migrate_worker: MigrateWorker | None = None
        self.can_migrate = lambda: True
        self._setup_ui()

    def _setup_ui(self):
        self.setStyleSheet("background: #F7F3F0;")

        outer = QVBoxLayout(self)
        outer.setContentsMargins(0, 44, 0, 12)
        outer.setSpacing(0)
        self._scroll = page_scroll_area()
        container = QWidget()
        layout = QVBoxLayout(container)
        layout.setContentsMargins(24, 0, 24, 0)
        layout.setSpacing(14)

        # --- ComfyUI 路径 ---
        comfy_label = QLabel("ComfyUI 启动器路径:")
        comfy_label.setStyleSheet("color: #2E2A27; font-size: 13px;")
        layout.addWidget(comfy_label)

        comfy_row = QHBoxLayout()
        self.comfy_path_input = QLineEdit()
        self.comfy_path_input.setStyleSheet(_input_style())
        self.comfy_path_input.setPlaceholderText("未自动识别时，点击「浏览」选择 ComfyUI 启动程序（.exe）")
        comfy_row.addWidget(self.comfy_path_input)

        browse_btn = QPushButton("浏览...")
        browse_btn.setStyleSheet(secondary_btn_style())
        browse_btn.clicked.connect(self._on_browse_comfyui)
        comfy_row.addWidget(browse_btn)

        open_btn = QPushButton("▸ 打开启动器")
        open_btn.setStyleSheet(secondary_btn_style())
        open_btn.clicked.connect(self.open_comfyui_clicked.emit)
        comfy_row.addWidget(open_btn)

        layout.addLayout(comfy_row)

        # --- 额外 LoRA 文件夹（可折叠） ---
        self.lora_header_btn = QPushButton("▶ 单独设置Lora文件夹")
        self.lora_header_btn.setStyleSheet(_collapsible_header_style())
        self.lora_header_btn.setCursor(Qt.PointingHandCursor)
        self.lora_header_btn.clicked.connect(self._on_toggle_lora)
        layout.addWidget(self.lora_header_btn)

        # 折叠内容区域
        self.lora_content = QWidget()
        self.lora_content.setStyleSheet("background: transparent;")
        self.lora_content.hide()
        lora_content_layout = QVBoxLayout(self.lora_content)
        lora_content_layout.setContentsMargins(0, 4, 0, 0)
        lora_content_layout.setSpacing(10)

        lora_desc = QLabel(
            "自动读取 Comfy Desktop 或整合包的 LoRA 目录，"
            "设置后会额外读取指定文件夹中的LoRA文件（多个文件夹用 ; 分隔）。"
        )
        lora_desc.setWordWrap(True)
        lora_desc.setStyleSheet("color: #756B65; font-size: 12px; background: transparent; border: none;")
        lora_content_layout.addWidget(lora_desc)

        self.lora_folders_input = QLineEdit()
        self.lora_folders_input.setStyleSheet(_input_style())
        self.lora_folders_input.setPlaceholderText(
            "多个文件夹用;分隔  例如: D:\\my_loras;E:\\extra_loras"
        )
        lora_content_layout.addWidget(self.lora_folders_input)

        layout.addWidget(self.lora_content)

        # ComfyUI 状态
        self.comfy_status_label = QLabel("")
        self.comfy_status_label.hide()
        self.comfy_status_label.setStyleSheet("color: #756B65; font-size: 12px;")
        layout.addWidget(self.comfy_status_label)

        download = (
            '<a href="https://pan.quark.cn/s/8ee40c22ccc6?pwd=SWwE" '
            'style="color: #E07B6C; text-decoration: none;">'
        )
        self.guide_label = QLabel(
            '<p style="margin: 0 0 6px;">• <b>初次使用</b>　'
            f'{download}下载绘图整合包</a>，完整解压后双击运行即可。</p>'
            '<p style="margin: 0 0 6px;">• <b>已有 ComfyUI</b>　'
            '底模选 Anima Turbo 1.1 或 Anima Base 1.0（Bedovyy INT8），'
            f'另需 anima_baseV10_txt 和 qwen_image_vae。{download}单独下载模型</a></p>'
            '<p style="margin: 0;">• <b>自定义工作流</b>　'
            '可直接修改 workflow 目录下的制图工作流.json（Turbo）或制图工作流-pro.json（Base）。<br>'
            '也可将额外的 .json 工作流放入同一目录，在网页「系统参数」→「当前工作流」→「自定义」中切换并保存。</p>'
        )
        self.guide_label.setOpenExternalLinks(True)
        self.guide_label.setWordWrap(True)
        self.guide_label.setTextFormat(Qt.RichText)
        self.guide_label.setStyleSheet(
            "color: #756B65; font-size: 13px; background: transparent; border: none;"
        )
        # ★ 显式加载 MiSans 字体并直接设到此标签
        _label_font = _load_misans_font()
        if _label_font:
            self.guide_label.setFont(_label_font)
        layout.addWidget(self.guide_label)

        # --- 分隔线 ---
        layout.addWidget(_separator())

        # --- 开关 ---
        self.auto_browser_check = Switch("启动后自动打开浏览器")
        window_row = QHBoxLayout()
        window_row.addWidget(self.auto_browser_check, 1)
        close_label = QLabel("关闭主窗口时")
        close_label.setStyleSheet("color: #2E2A27; font-size: 13px;")
        window_row.addWidget(close_label)
        self.close_action = _CloseActionCombo()
        self.close_action.setAccessibleName(close_label.text())
        self.close_action.currentIndexChanged.connect(
            lambda _: self.setting_changed.emit("close_action", self.close_action.currentData())
        )
        window_row.addWidget(self.close_action)
        layout.addLayout(window_row)

        self.toast_check = Switch("启动前提示确认 ComfyUI 已运行")
        layout.addWidget(self.toast_check)

        self.mirror_check = Switch("使用国内镜像源加速依赖下载 (npm+pip)")
        layout.addWidget(self.mirror_check)

        # --- 分隔线 ---
        layout.addWidget(_separator())

        # --- 数据迁移（可折叠） ---
        self.migrate_header_btn = QPushButton("▶ 数据迁移")
        self.migrate_header_btn.setStyleSheet(_collapsible_header_style())
        self.migrate_header_btn.setCursor(Qt.PointingHandCursor)
        self.migrate_header_btn.clicked.connect(self._on_toggle_migrate)
        layout.addWidget(self.migrate_header_btn)

        # 折叠内容区域
        self.migrate_content = QWidget()
        self.migrate_content.setStyleSheet("background: transparent;")
        self.migrate_content.hide()
        migrate_content_layout = QVBoxLayout(self.migrate_content)
        migrate_content_layout.setContentsMargins(0, 4, 0, 0)
        migrate_content_layout.setSpacing(10)

        migrate_desc = QLabel(
            "如果无法通过版本管理拉取新版本，可以下载最新版本安装包后，"
            "使用此功能将旧版本中的对话记录、角色数据、生成图片、记忆数据、API Key 等迁移到新版本。"
        )
        migrate_desc.setWordWrap(True)
        migrate_desc.setStyleSheet("color: #756B65; font-size: 12px; background: transparent; border: none;")
        migrate_content_layout.addWidget(migrate_desc)

        # 迁移内容说明
        migrate_items_label = QLabel(
            "迁移内容：agent-core/data（数据库/图片/头像）、"
            "vector-service/chroma_data（向量记忆库）、agent-core/.env（API Key 等配置）"
        )
        migrate_items_label.setWordWrap(True)
        migrate_items_label.setStyleSheet(
            "color: #B09890; font-size: 11px; background: transparent; border: none;"
        )
        migrate_content_layout.addWidget(migrate_items_label)

        # 选择旧版本文件夹
        select_row = QHBoxLayout()
        select_row.setSpacing(10)
        self.migrate_select_btn = QPushButton("选择旧版本文件夹")
        self.migrate_select_btn.setStyleSheet(secondary_btn_style())
        self.migrate_select_btn.clicked.connect(self._on_select_migrate_source)
        select_row.addWidget(self.migrate_select_btn)

        self.migrate_path_label = QLabel("未选择")
        self.migrate_path_label.setStyleSheet(
            "color: #B09890; font-size: 12px; background: transparent; border: none;"
        )
        self.migrate_path_label.setWordWrap(True)
        select_row.addWidget(self.migrate_path_label, 1)
        migrate_content_layout.addLayout(select_row)

        # 迁移按钮
        migrate_btn_row = QHBoxLayout()
        migrate_btn_row.setSpacing(10)
        self.migrate_start_btn = QPushButton("开始迁移")
        self.migrate_start_btn.setStyleSheet(primary_btn_style())
        self.migrate_start_btn.clicked.connect(self._on_start_migrate)
        self.migrate_start_btn.setEnabled(False)
        migrate_btn_row.addWidget(self.migrate_start_btn)

        self.migrate_status_label = QLabel("")
        self.migrate_status_label.setStyleSheet(
            "color: #756B65; font-size: 12px; background: transparent; border: none;"
        )
        self.migrate_status_label.setWordWrap(True)
        migrate_btn_row.addWidget(self.migrate_status_label, 1)
        migrate_content_layout.addLayout(migrate_btn_row)

        # 进度条（迁移进行中显示）
        self.migrate_progress = QProgressBar()
        self.migrate_progress.setMinimum(0)
        self.migrate_progress.setMaximum(100)
        self.migrate_progress.setValue(0)
        self.migrate_progress.setTextVisible(True)
        self.migrate_progress.setFormat("")
        self.migrate_progress.setFixedHeight(18)
        self.migrate_progress.setStyleSheet(_progress_bar_style())
        self.migrate_progress.hide()
        migrate_content_layout.addWidget(self.migrate_progress)

        layout.addWidget(self.migrate_content)

        layout.addStretch()
        self._scroll.setWidget(container)
        outer.addWidget(self._scroll)
        footer_row = QHBoxLayout()
        footer_row.setContentsMargins(24, 0, 24, 0)
        self._footer = LauncherFooter()
        self._footer.set_version(f"启动器 v{__version__}")
        footer_row.addWidget(self._footer)
        outer.addLayout(footer_row)

        # --- 实时自动保存：任何改动立即持久化 ---
        self.comfy_path_input.textChanged.connect(
            lambda text: self.setting_changed.emit("comfyui_exe", text)
        )
        self.auto_browser_check.toggled.connect(
            lambda checked: self.setting_changed.emit("auto_open_browser", checked)
        )
        self.toast_check.toggled.connect(
            lambda checked: self.setting_changed.emit("check_comfyui_before_start", checked)
        )
        self.mirror_check.toggled.connect(
            lambda checked: self.setting_changed.emit("use_mirror", checked)
        )
        self.lora_folders_input.textChanged.connect(
            lambda text: self.setting_changed.emit("extra_lora_folders", text)
        )

    def resizeEvent(self, event):
        super().resizeEvent(event)
        # 小窗优先收紧控件间距，展开面板后仍可滚动查看完整内容。
        self._scroll.widget().layout().setSpacing(5 if self.height() < 540 else 14)

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------

    def set_values(self, comfyui_exe: str, auto_browser: bool, check_comfyui: bool,
                   use_mirror: bool = True, extra_lora_folders: str = ""):
        # 阻断信号防止初始化时触发自动保存
        self.comfy_path_input.blockSignals(True)
        self.auto_browser_check.blockSignals(True)
        self.toast_check.blockSignals(True)
        self.mirror_check.blockSignals(True)
        self.lora_folders_input.blockSignals(True)

        self.comfy_path_input.setText(comfyui_exe)
        self.auto_browser_check.setChecked(auto_browser)
        self.toast_check.setChecked(check_comfyui)
        self.mirror_check.setChecked(use_mirror)
        self.lora_folders_input.setText(extra_lora_folders)

        self.comfy_path_input.blockSignals(False)
        self.auto_browser_check.blockSignals(False)
        self.toast_check.blockSignals(False)
        self.mirror_check.blockSignals(False)
        self.lora_folders_input.blockSignals(False)

    def set_close_action(self, action):
        with QSignalBlocker(self.close_action):
            self.close_action.setCurrentIndex(max(0, self.close_action.findData(action)))

    def set_comfy_status(self, message, connected=False):
        self.comfy_status_label.setVisible(bool(message))
        self.comfy_status_label.setText(message)
        color = "#4A9B4A" if connected else "#756B65"
        self.comfy_status_label.setStyleSheet(f"color: {color}; font-size: 12px;")

    def set_project_path(self, path: str):
        """设置当前安装根目录（用于数据迁移的目标路径）。"""
        self._target_project_path = path

    # ------------------------------------------------------------------
    # Slots
    # ------------------------------------------------------------------

    def _on_browse_comfyui(self):
        path, _ = QFileDialog.getOpenFileName(
            self,
            "选择 ComfyUI 启动器",
            "",
            "可执行文件 (*.exe);;所有文件 (*.*)",
        )
        if path:
            self.comfy_path_input.setText(path)

    # ------------------------------------------------------------------
    # 数据迁移
    # ------------------------------------------------------------------

    def _on_toggle_migrate(self):
        """展开/折叠数据迁移面板。"""
        if self.migrate_content.isVisible():
            self.migrate_content.hide()
            self.migrate_header_btn.setText("▶ 数据迁移")
            self.migrate_panel_toggled.emit(False)
        else:
            self.migrate_content.show()
            self.migrate_header_btn.setText("▼ 数据迁移")
            self.migrate_panel_toggled.emit(True)
            QTimer.singleShot(0, lambda: self._scroll.ensureWidgetVisible(self.migrate_content))

    def _on_toggle_lora(self):
        """展开/折叠额外LoRA文件夹设置面板。"""
        if self.lora_content.isVisible():
            self.lora_content.hide()
            self.lora_header_btn.setText("▶ 单独设置Lora文件夹")
            self.lora_panel_toggled.emit(False)
        else:
            self.lora_content.show()
            self.lora_header_btn.setText("▼ 单独设置Lora文件夹")
            self.lora_panel_toggled.emit(True)

    def _on_select_migrate_source(self):
        """用户选择旧版本文件夹。"""
        path = QFileDialog.getExistingDirectory(
            self,
            "选择旧版本的邻舍根目录",
            "",
        )
        if not path:
            return

        # 智能检测：用户可能选了旧版本根目录，也可能选了外层目录
        detected = self._detect_source_root(path)
        if detected is None:
            self.migrate_path_label.setText("❌ 未找到有效数据")
            self.migrate_path_label.setStyleSheet(
                "color: #C95F4F; font-size: 12px; background: transparent; border: none;"
            )
            self.migrate_start_btn.setEnabled(False)
            self._migrate_source_path = ""
            return

        self._migrate_source_path = detected
        display = detected
        if len(display) > 60:
            display = "..." + display[-57:]
        self.migrate_path_label.setText(f"✓ {display}")
        self.migrate_path_label.setStyleSheet(
            "color: #4A9B4A; font-size: 12px; background: transparent; border: none;"
        )
        self.migrate_start_btn.setEnabled(True)
        self.migrate_status_label.setText("")
        self.migrate_progress.hide()

    def _detect_source_root(self, selected_path: str) -> str | None:
        """智能检测旧版本根目录。

        用户可能：
        1. 直接选了旧版本根目录（如 D:\\邻舍-v1.0\\）
        2. 选了外层目录，旧版本在里面（如选了 D:\\，里面有邻舍-v1.0\\）

        检测逻辑：
        1. 先检查 selected_path 自身是否包含需要的数据
        2. 否则扫描 selected_path 下的一级子目录，找到第一个匹配的
        """
        if self._is_valid_source(selected_path):
            return selected_path

        try:
            candidates = []
            for name in os.listdir(selected_path):
                sub = os.path.join(selected_path, name)
                if os.path.isdir(sub) and self._is_valid_source(sub):
                    candidates.append(sub)
            if candidates:
                return candidates[0]
        except OSError:
            pass

        return None

    def _is_valid_source(self, path: str) -> bool:
        """检查路径是否包含需要迁移的数据（至少有一项存在即视为有效）。"""
        for item_type, rel_path in MIGRATE_ITEMS:
            full = os.path.join(path, rel_path)
            if item_type == "dir" and os.path.isdir(full):
                return True
            if item_type == "file" and os.path.isfile(full):
                return True
        return False

    def migrating(self):
        return self._migrate_worker is not None

    def _on_start_migrate(self):
        """启动后台迁移线程。"""
        if not self._migrate_source_path or self.migrating():
            return
        if not self.can_migrate():
            self._set_migrate_status("请先停止服务并等待构建结束", error=True)
            return

        target = self._target_project_path
        if not target:
            self._set_migrate_status("❌ 无法确定当前安装目录", error=True)
            return

        source = self._migrate_source_path

        # 安全检查：源和目标不能相同
        if os.path.normcase(os.path.realpath(source)) == os.path.normcase(os.path.realpath(target)):
            self._set_migrate_status("❌ 源目录和目标目录相同，无需迁移", error=True)
            return

        # 确认对话框
        item_lines = "\n".join(
            f"  • {rel}" for _, rel in MIGRATE_ITEMS
        )
        reply = QMessageBox.question(
            self,
            "确认数据迁移",
            f"即将从以下路径复制数据：\n\n"
            f"源 (旧版本):\n  {source}\n\n"
            f"目标 (当前版本):\n  {target}\n\n"
            f"将复制以下内容：\n"
            f"{item_lines}"
            f"\n\n目标目录中已有的文件将被覆盖。\n\n确定要执行迁移吗？",
            QMessageBox.Yes | QMessageBox.No,
            QMessageBox.No,
        )
        if reply != QMessageBox.Yes:
            return

        if not self.can_migrate():
            self._set_migrate_status("请先停止服务并等待构建结束", error=True)
            return
        self.migrate_progress.setStyleSheet(_progress_bar_style())
        self.migrate_status_label.setToolTip("")
        # 禁用按钮，显示进度条
        self.migrate_start_btn.setEnabled(False)
        self.migrate_select_btn.setEnabled(False)
        self.migrate_status_label.setText("⏳ 正在统计文件...")
        self.migrate_status_label.setStyleSheet(
            "color: #756B65; font-size: 12px; background: transparent; border: none;"
        )
        self.migrate_progress.setValue(0)
        self.migrate_progress.setFormat("")
        self.migrate_progress.show()

        # 启动后台线程
        self._migrate_worker = MigrateWorker(source, target, MIGRATE_ITEMS)
        self._migrate_worker.progress.connect(self._on_migrate_progress)
        self._migrate_worker.current_item.connect(self._on_migrate_current_item)
        self._migrate_worker.all_done.connect(self._on_migrate_done)
        self._migrate_worker.finished.connect(self._on_migrate_finished)
        self._migrate_worker.finished.connect(self._migrate_worker.deleteLater)
        self._migrate_worker.start()

    # ------------------------------------------------------------------
    # 迁移线程回调（主线程）
    # ------------------------------------------------------------------

    def _on_migrate_progress(self, current: int, total: int):
        """更新进度条。"""
        pct = int(current / total * 100) if total > 0 else 0
        self.migrate_progress.setValue(pct)
        self.migrate_progress.setFormat(f"{current}/{total} 个文件  ({pct}%)")

    def _on_migrate_current_item(self, item_name: str):
        """更新当前正在复制的项目名。"""
        self.migrate_status_label.setText(f"⏳ 正在迁移: {item_name} ...")
        self.migrate_status_label.setStyleSheet(
            "color: #756B65; font-size: 12px; background: transparent; border: none;"
        )

    def _on_migrate_finished(self):
        self._migrate_worker = None
        self.migrate_select_btn.setEnabled(True)
        self.migrate_start_btn.setEnabled(True)

    def _on_migrate_done(self, success_items: list[str], failed_items: list[str]):
        if failed_items:
            self.migrate_status_label.setToolTip("\n".join(failed_items))
            msg_parts = []
            if success_items:
                msg_parts.append(f"✓ 成功: {', '.join(success_items)}")
            more = f" 等 {len(failed_items)} 项" if len(failed_items) > 1 else ""
            msg_parts.append(f"❌ 失败：{failed_items[0]}{more}，请保留旧数据并重试")
            self._set_migrate_status("\n".join(msg_parts), error=True)
            self.migrate_progress.setFormat("⚠ 部分失败")
            self.migrate_progress.setStyleSheet(_progress_bar_style(error=True))
        else:
            self._set_migrate_status(
                f"✓ 迁移完成! 已复制 {len(success_items)} 项数据。\n"
                f"旧版本数据已保留。",
                error=False,
            )
            self.migrate_progress.setFormat("✓ 完成")
            self.migrate_progress.setStyleSheet(_progress_bar_style(done=True))

    def _set_migrate_status(self, text: str, error: bool = False):
        self.migrate_status_label.setText(text)
        if error:
            self.migrate_status_label.setStyleSheet(
                "color: #C95F4F; font-size: 12px; background: transparent; border: none;"
            )
        else:
            self.migrate_status_label.setStyleSheet(
                "color: #4A9B4A; font-size: 12px; background: transparent; border: none;"
            )


# ==================================================================
# Style Helpers
# ==================================================================


def _input_style() -> str:
    return """
        QLineEdit {
            background: #FCFAF8; color: #2E2A27; border: 1px solid #E5D9D2;
            border-radius: 6px; padding: 8px 12px; font-size: 13px;
        }
        QLineEdit:focus { border-color: #E07B6C; }
    """


def _collapsible_header_style() -> str:
    return """
        QPushButton {
            background: transparent;
            color: #2E2A27;
            font-size: 14px;
            font-weight: bold;
            border: none;
            text-align: left;
            padding: 6px 0px;
        }
        QPushButton:hover {
            color: #E07B6C;
        }
    """


def _progress_bar_style(error: bool = False, done: bool = False) -> str:
    """进度条样式，支持正常/完成/错误三种状态的颜色。"""
    if error:
        bar_color = "#C95F4F"
        bg_color = "#F5E0DC"
    elif done:
        bar_color = "#4A9B4A"
        bg_color = "#E0F0E0"
    else:
        bar_color = "#E07B6C"
        bg_color = "#F1ECE8"

    return f"""
        QProgressBar {{
            background: {bg_color};
            border: 1px solid #E5D9D2;
            border-radius: 6px;
            text-align: center;
            color: #756B65;
            font-size: 11px;
        }}
        QProgressBar::chunk {{
            background: {bar_color};
            border-radius: 5px;
        }}
    """


def _separator() -> QFrame:
    line = QFrame()
    line.setFrameShape(QFrame.HLine)
    line.setStyleSheet("background: #E5D9D2; max-height: 1px; border: none;")
    return line


def _load_misans_font() -> QFont | None:
    """加载 MiSans 字体并返回 QFont 对象。"""
    import sys

    if getattr(sys, "frozen", False):
        candidates = [os.path.join(sys._MEIPASS, "assets", "MiSans-Regular.ttf")]
    else:
        candidates = [
            os.path.join(os.path.dirname(__file__), "..", "assets", "MiSans-Regular.ttf"),
            os.path.join(os.path.dirname(__file__), "assets", "MiSans-Regular.ttf"),
        ]

    font_path = None
    for p in candidates:
        if os.path.exists(p):
            font_path = p
            break

    if not font_path:
        return None

    font_id = QFontDatabase.addApplicationFont(font_path)
    if font_id < 0:
        return None

    families = QFontDatabase.applicationFontFamilies(font_id)
    if not families:
        return None

    font = QFont(families[0])
    font.setPixelSize(13)
    return font
