"""
主窗口 —— 无边框 + 左侧导航 + QStackedWidget 页面切换 + Toast。
"""
import os
import sys
import subprocess
import webbrowser
from PySide6.QtWidgets import (
    QWidget,
    QStackedWidget,
    QPushButton,
    QLabel,
    QVBoxLayout,
    QGraphicsOpacityEffect,
    QGraphicsDropShadowEffect,
    QApplication,
    QMenu,
    QSystemTrayIcon,
)
from PySide6.QtCore import Qt, QTimer, QPropertyAnimation, QEasingCurve, QPoint
from PySide6.QtGui import QColor, QPixmap, QPainterPath, QRegion

from .button_styles import title_btn_style
from .close_dialog import CloseDialog
from .config_manager import ConfigManager
from .background import BackgroundTask
from .comfy_environment import ComfyEnvironment, detect_comfy, import_stamp, sync_import
from .window_frame import LauncherWindow
from .git_manager import GitManager
from .build_manager import BuildManager
from .service_runner import ServiceRunner
from .network import get_local_ip
from .maibot_runner import MaiBotRunner
from .home_page import HomePage
from .log_page import LogPage
from .maibot_page import MaiBotPage, MAIBOT_ADMIN_URL, SNOWLUMA_ADMIN_URL
from .version_page import VersionPage
from .settings_page import SettingsPage
from .qa_page import QAPage


# 窗口尺寸
WINDOW_W = 990
WINDOW_H = 660
NAV_W = 72  # 左侧导航宽度
SHADOW_MARGIN = 12  # 窗口投影留白
RESIZE_MARGIN = 6  # 边缘缩放热区伸入内容区的宽度


def _exe_dir() -> str:
    if getattr(sys, "frozen", False):
        return os.path.dirname(sys.executable)
    return os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))


def _assets_dir() -> str:
    if getattr(sys, "frozen", False):
        return os.path.join(sys._MEIPASS, "assets")  # type: ignore
    return os.path.join(os.path.dirname(__file__), "..", "assets")


class Toast(QWidget):
    """半透明浮层通知，淡入 → 停留 → 淡出。"""

    def __init__(self, parent, text: str):
        super().__init__(parent)
        self.setAttribute(Qt.WA_TransparentForMouseEvents)
        self.setStyleSheet(
            "background: rgba(46,42,39,0.92); color: #FCFAF8; font-size: 14px; "
            "padding: 16px 28px; border-radius: 10px;"
        )
        label = QLabel(text, self)
        label.setAlignment(Qt.AlignCenter)
        layout = QVBoxLayout(self)
        layout.addWidget(label)
        layout.setContentsMargins(0, 0, 0, 0)

        self._opacity_effect = QGraphicsOpacityEffect(self)
        self._opacity_effect.setOpacity(0.0)
        self.setGraphicsEffect(self._opacity_effect)

    def show_toast(self, duration_ms: int = 3000):
        self.show()
        self.raise_()
        toast_w = min(self.parent().width() - 100, 600)
        self.resize(toast_w, 50)
        self.move(
            (self.parent().width() - toast_w) // 2,
            self.parent().height() - 130,
        )

        self._fade_in = QPropertyAnimation(self._opacity_effect, b"opacity")
        self._fade_in.setDuration(300)
        self._fade_in.setStartValue(0.0)
        self._fade_in.setEndValue(1.0)
        self._fade_in.setEasingCurve(QEasingCurve.OutCubic)

        self._fade_out = QPropertyAnimation(self._opacity_effect, b"opacity")
        self._fade_out.setDuration(300)
        self._fade_out.setStartValue(1.0)
        self._fade_out.setEndValue(0.0)
        self._fade_out.setEasingCurve(QEasingCurve.InCubic)
        self._fade_out.finished.connect(self.hide)

        self._fade_in.finished.connect(
            lambda: QTimer.singleShot(duration_ms, self._fade_out.start)
        )
        self._fade_in.start()


def _cursor_for_edges(edges: Qt.Edge) -> Qt.CursorShape:
    """根据边/角组合返回对应的缩放光标。"""
    has_h = bool(edges & Qt.LeftEdge) or bool(edges & Qt.RightEdge)
    has_v = bool(edges & Qt.TopEdge) or bool(edges & Qt.BottomEdge)
    if has_h and has_v:
        # 左上/右下为 ↘，右上/左下为 ↙
        return Qt.SizeFDiagCursor if bool(edges & Qt.LeftEdge) == bool(edges & Qt.TopEdge) else Qt.SizeBDiagCursor
    if has_h:
        return Qt.SizeHorCursor
    if has_v:
        return Qt.SizeVerCursor
    return Qt.ArrowCursor


class _EdgeGrip(QWidget):
    """优先原生缩放。无系统边框样式时才手动调整。"""

    def __init__(self, window, edges):
        super().__init__(window)
        self.edges = edges
        self.setCursor(_cursor_for_edges(edges))
        self._start_pos = None
        self._start_rect = None

    def mousePressEvent(self, event):
        if event.button() == Qt.LeftButton and self.edges:
            win = self.window()
            if win.native_frame and win.windowHandle().startSystemResize(self.edges):
                event.accept()
                return
            self._start_pos = event.globalPosition().toPoint()
            self._start_rect = self.window().geometry()
            event.accept()  # 不上抛，避免顶边按住时误触发标题栏拖动
            return
        super().mousePressEvent(event)

    def mouseMoveEvent(self, event):
        if self._start_pos is not None and event.buttons() & Qt.LeftButton:
            self._resize_to(event.globalPosition().toPoint())
            event.accept()
            return
        super().mouseMoveEvent(event)

    def mouseReleaseEvent(self, event):
        self._start_pos = None
        self._start_rect = None
        event.accept()

    def _resize_to(self, global_pos):
        """按手柄时的窗口几何加鼠标位移计算新几何，收缩时不超过 minimumSize。"""
        win = self.window()
        delta = global_pos - self._start_pos
        x, y, w, h = self._start_rect.getRect()
        min_w, min_h = win.minimumWidth(), win.minimumHeight()
        if self.edges & Qt.LeftEdge:
            dx = min(delta.x(), w - min_w)
            x += dx
            w -= dx
        if self.edges & Qt.TopEdge:
            dy = min(delta.y(), h - min_h)
            y += dy
            h -= dy
        if self.edges & Qt.RightEdge:
            w = max(min_w, w + delta.x())
        if self.edges & Qt.BottomEdge:
            h = max(min_h, h + delta.y())
        win.setGeometry(x, y, w, h)


class MainWindow(LauncherWindow):
    """邻舍.EXE 启动器主窗口。"""

    PAGE_HOME = 0
    PAGE_LOG = 1
    PAGE_MAIBOT = 2
    PAGE_VERSION = 3
    PAGE_SETTINGS = 4
    PAGE_QA = 5

    def __init__(self):
        super().__init__()

        self._exe_dir = _exe_dir()
        self._assets_dir = _assets_dir()

        self._config = ConfigManager(self._exe_dir)
        self._project_path = self._exe_dir
        self._git = GitManager(self._project_path, self._config.get("repo_url"))
        self._build = BuildManager(self._project_path, self._config)
        self._runner = ServiceRunner(self._project_path)
        self._maibot_runner = MaiBotRunner(self._project_path)

        self._building = False
        self._waiting_for_stop = False
        self._launch_after_build = False
        self._switching_version = False
        self._closing = False
        self._close_dialog: CloseDialog | None = None
        self._exit_requested = False
        self._comfy = ComfyEnvironment()
        self._detecting = False
        self._import_stamp = import_stamp()
        self._import_timer = QTimer(self)
        self._import_timer.timeout.connect(self._watch_comfy_import)
        self._import_timer.start(2000)
        self._launch_pending = False
        self._open_pending = False
        self._cached_tags: list[dict] = []
        self._cached_current_tag: str | None = None
        self._cached_has_updates: bool | None = None
        self._switch_timeout = QTimer(self)
        self._switch_timeout.setSingleShot(True)
        self._switch_timeout.timeout.connect(lambda: self._end_switch("等待服务退出超时，已中止切换。"))
        self._pending_fetch_is_auto = False  # 自动 fetch 静默模式，失败不报错给用户
        self._slide_anim: QPropertyAnimation | None = None
        self._animating = False
        self._setup_window()
        self._setup_title_bar()
        self._setup_pages()
        self._setup_nav()
        self._connect_signals()

        self._load_settings_to_form()
        # 首帧复用上次的精确标签，后台查询当前 HEAD 后校正。
        cached = self._config.get("current_tag") if os.path.exists(os.path.join(self._project_path, ".git")) else ""
        self._home_page.update_version_info(cached if isinstance(cached, str) else None)
        QTimer.singleShot(0, self._lazy_git_init)
        QTimer.singleShot(350, self._check_comfy)

        self._load_maibot_settings()
        self.prepare_window(self._config.get("window_placement"))
        self._setup_tray()

    # ==================================================================
    # 窗口
    # ==================================================================

    def _setup_window(self):
        self.setWindowTitle("邻舍.EXE")
        self.setMinimumSize(700, 500)
        self.resize(WINDOW_W + SHADOW_MARGIN * 2, WINDOW_H + SHADOW_MARGIN * 2)
        # FramelessWindowHint 去掉边框；WindowMinimizeButtonHint 告诉
        # Windows 此窗口支持最小化，恢复任务栏点击切换最小化/还原的行为。
        self.setWindowFlags(
            Qt.Window | Qt.FramelessWindowHint
            | Qt.WindowSystemMenuHint
            | Qt.WindowMinimizeButtonHint
        )
        self.setAttribute(Qt.WA_TranslucentBackground)

        # central: 透明背景，承载投影
        central = QWidget()
        central.setStyleSheet("background: transparent;")
        self.setCentralWidget(central)
        self._central = central

        # 窗口投影（暖色浅色主题用更柔和的阴影）
        self._window_shadow = QGraphicsDropShadowEffect(central)
        self._window_shadow.setBlurRadius(28)
        self._window_shadow.setOffset(0, 8)
        self._window_shadow.setColor(QColor(0, 0, 0, 50))
        central.setGraphicsEffect(self._window_shadow)

        # 内容容器：圆角遮罩 + 暖色奶油风背景，偏移 SHADOW_MARGIN 给投影留白
        self._content = QWidget(central)
        self._content.setObjectName("content")
        self._content.setStyleSheet("""
            #content {
                background: #F7F3F0;
                border-radius: 12px;
            }
        """)
        self._update_content_geometry()

        # 四边 + 四角透明手柄：鼠标移到任意边缘即可拖拽调整大小
        self._edge_grips: list[_EdgeGrip] = []
        for edges in (
            Qt.LeftEdge,
            Qt.RightEdge,
            Qt.TopEdge,
            Qt.BottomEdge,
            Qt.LeftEdge | Qt.TopEdge,
            Qt.RightEdge | Qt.TopEdge,
            Qt.LeftEdge | Qt.BottomEdge,
            Qt.RightEdge | Qt.BottomEdge,
        ):
            self._edge_grips.append(_EdgeGrip(self, edges))
        self._update_edge_grips_geometry()

    # ==================================================================
    # 标题栏按钮（右上角）
    # ==================================================================

    def _setup_title_bar(self):
        content = self._content

        # 给文字加阴影的按钮
        self._min_btn = QPushButton("—", content)
        self._min_btn.setStyleSheet(title_btn_style())
        self._min_btn.setAccessibleName("最小化到任务栏")
        self._min_btn.setToolTip("最小化到任务栏")
        self._min_btn.clicked.connect(self.showMinimized)
        self._min_btn.setFixedSize(36, 28)
        _add_text_shadow(self._min_btn)

        self._close_btn = QPushButton("✕", content)
        self._close_btn.setStyleSheet(title_btn_style())
        self._close_btn.setAccessibleName("关闭窗口")
        self._close_btn.setToolTip("关闭窗口")
        self._close_btn.clicked.connect(self.close)
        self._close_btn.setFixedSize(36, 28)
        _add_text_shadow(self._close_btn)

        self._update_title_buttons_position()

    def _update_title_buttons_position(self):
        w = self._content.width()
        self._close_btn.move(w - self._close_btn.width() - 10, 10)
        self._min_btn.move(self._close_btn.x() - self._min_btn.width() - 4, 10)

    # ==================================================================
    # 页面栈
    # ==================================================================

    def _setup_pages(self):
        content = self._content
        self._stack = QStackedWidget(content)
        self._stack.setStyleSheet("""
            QStackedWidget {
                background: transparent;
                border-top-right-radius: 12px;
                border-bottom-right-radius: 12px;
            }
        """)
        self._update_stack_geometry()

        self._home_page = HomePage(self._assets_dir, self._exe_dir)
        self._stack.addWidget(self._home_page)

        self._log_page = LogPage(
            agent_port=self._runner.agent_worker.port, vector_port=self._runner.vector_worker.port,
        )
        self._stack.addWidget(self._log_page)

        self._maibot_page = MaiBotPage(self._exe_dir)
        self._stack.addWidget(self._maibot_page)

        self._version_page = VersionPage()
        self._stack.addWidget(self._version_page)

        self._settings_page = SettingsPage()
        self._settings_page.set_project_path(self._exe_dir)
        self._settings_page.can_migrate = lambda: not (
            self._runner.any_active() or self._maibot_runner.any_active()
            or self._building or self._launch_pending or self._switching_version or self._closing
        )
        self._stack.addWidget(self._settings_page)

        self._qa_page = QAPage()
        self._stack.addWidget(self._qa_page)

        self._stack.setCurrentIndex(self.PAGE_HOME)

        # 标题栏按钮浮在页面之上
        self._min_btn.raise_()
        self._close_btn.raise_()

    # ==================================================================
    # 左侧导航
    # ==================================================================

    def _setup_nav(self):
        content = self._content
        self._nav = QWidget(content)
        self._nav.setObjectName("nav")
        self._nav.setStyleSheet("""
            #nav {
                background: #E07B6C;
                border-top-left-radius: 12px;
                border-bottom-left-radius: 12px;
            }
        """)
        self._update_nav_geometry()

        layout = QVBoxLayout(self._nav)
        layout.setContentsMargins(10, 10, 10, 24)
        layout.setSpacing(4)

        # --- Navbar 顶部标题图片 ---
        nav_title_path = os.path.join(self._assets_dir, "navbar-title.png")
        nav_title_pixmap = QPixmap(nav_title_path)
        img_max_w = NAV_W - 20  # 左右各 10px 留空
        if nav_title_pixmap.width() > img_max_w:
            nav_title_pixmap = nav_title_pixmap.scaledToWidth(img_max_w, Qt.SmoothTransformation)
        self._nav_title_img = QLabel(self._nav)
        self._nav_title_img.setPixmap(nav_title_pixmap)
        self._nav_title_img.setAlignment(Qt.AlignCenter)
        self._nav_title_img.setStyleSheet("background: transparent;")
        layout.addWidget(self._nav_title_img)
        layout.addSpacing(8)

        layout.addStretch()  # 把按钮推到底部

        self._nav_btns: list[QPushButton] = []
        labels = ["首页", "日志", "MaiBot", "版本", "设置", "Q&A"]

        for i, label in enumerate(labels):
            btn = QPushButton(label, self._nav)
            btn.setStyleSheet(_nav_btn_style(active=False))
            btn.setCursor(Qt.PointingHandCursor)
            btn.setFixedSize(NAV_W - 16, 40)
            idx = i
            btn.clicked.connect(lambda checked=False, p=idx: self._switch_page(p))
            layout.addWidget(btn)
            self._nav_btns.append(btn)

        self._update_nav_highlight(self.PAGE_HOME)

    # ==================================================================
    # 信号连接
    # ==================================================================

    def _connect_signals(self):
        self._home_page.launch_clicked.connect(self._on_launch)
        self._home_page.open_comfyui_clicked.connect(self._on_open_comfyui)
        self._home_page.open_directory.connect(self._on_open_directory)

        self._log_page.stop_all_clicked.connect(self._on_stop_all)
        self._log_page.start_clicked.connect(self._on_launch)

        self._version_page.check_update_clicked.connect(self._on_check_update)
        self._version_page.switch_tag_clicked.connect(self._on_switch_tag)
        self._version_page.force_rebuild_clicked.connect(self._on_force_rebuild)
        self._version_page.cancel_build_clicked.connect(self._on_cancel_build)
        self._version_page.tag_list.itemClicked.connect(
            lambda: self._version_page.on_tag_selection_changed()
        )

        self._settings_page.setting_changed.connect(self._save_setting)
        self._settings_page.open_comfyui_clicked.connect(self._on_open_comfyui)
        self._settings_page.lora_panel_toggled.connect(self._on_lora_panel_toggled)
        self._settings_page.migrate_panel_toggled.connect(self._on_migrate_panel_toggled)

        self._config.save_failed.connect(lambda msg: Toast(self._content, msg).show_toast())
        self._maibot_runner.all_stopped.connect(self._continue_checkout)
        self._git.output.connect(self._on_git_output)
        self._git.operation_done.connect(self._on_git_operation_done)

        self._build.step_changed.connect(self._on_build_step)
        self._build.output.connect(self._on_build_output)
        self._build.build_done.connect(self._on_build_done)

        self._runner.output.connect(self._on_service_output)
        self._runner.ports_selected.connect(self._on_ports_selected)
        self._port_notice_pending = False
        self._runner.status_summary.connect(self._on_service_status)
        self._maibot_autostart = QTimer(self)
        self._maibot_autostart.setSingleShot(True)
        self._maibot_autostart.setInterval(3000)
        self._maibot_autostart.timeout.connect(self._maybe_start_maibot_with_core)
        self._agent_ready = False

        self._maibot_page.start_clicked.connect(self._on_maibot_start)
        self._maibot_page.stop_clicked.connect(self._on_maibot_stop)
        self._maibot_page.open_admin_requested.connect(self._on_maibot_open_admin)
        self._maibot_page.setting_changed.connect(
            lambda key, value: self._config.set(key, value)
        )

        self._maibot_runner.output.connect(self._on_maibot_output)
        self._maibot_runner.status_changed.connect(self._on_maibot_status)
        self._maibot_runner.health_changed.connect(self._on_maibot_health)

    # ==================================================================
    # 页面切换
    # ==================================================================

    def _switch_page(self, index: int):
        if index == self._stack.currentIndex():
            return

        # 打断正在进行的动画，恢复位置
        if self._slide_anim is not None:
            self._slide_anim.stop()
            self._slide_anim = None
        self._animating = False
        self._stack.move(NAV_W, 0)

        self._update_nav_highlight(index)

        # 页面区域下移 20px → 切换 → 从下往上滑入 (20px → 0px, 300ms)
        self._stack.move(NAV_W, 20)
        self._stack.setCurrentIndex(index)
        self._min_btn.raise_()
        self._close_btn.raise_()

        self._animating = True
        self._slide_anim = QPropertyAnimation(self._stack, b"pos")
        self._slide_anim.setDuration(300)
        self._slide_anim.setStartValue(QPoint(NAV_W, 20))
        self._slide_anim.setEndValue(QPoint(NAV_W, 0))
        self._slide_anim.setEasingCurve(QEasingCurve.OutCubic)
        self._slide_anim.finished.connect(self._on_slide_done)
        self._slide_anim.start()

        if index == self.PAGE_SETTINGS:
            self._check_comfy()
        if index == self.PAGE_VERSION:
            self._version_page.set_current_tag(self._cached_current_tag)
            self._version_page.set_tags(self._cached_tags)
            self._version_page.set_remote_status(self._cached_has_updates)

    def _on_slide_done(self):
        """动画结束，确保位置精确归位。"""
        self._stack.move(NAV_W, 0)
        self._animating = False
        self._slide_anim = None

    def _update_nav_highlight(self, active: int):
        for i, btn in enumerate(self._nav_btns):
            btn.setStyleSheet(_nav_btn_style(active=(i == active)))

    # ==================================================================
    # 一键启动
    # ==================================================================

    def _migration_busy(self):
        if not self._settings_page.migrating():
            return False
        Toast(self._content, "数据迁移中，请等待完成").show_toast()
        return True

    def _on_launch(self):
        if self._closing or self._migration_busy():
            return
        if self._runner.any_active() or self._building or self._switching_version:
            self._switch_page(self.PAGE_LOG)
            return
        if self._launch_pending:
            return
        self._launch_pending = True
        self._home_page.set_launch_state("checking")
        self._log_page.set_busy_state(True, "正在检查环境")
        self._check_comfy()

    def _on_stop_all(self):
        self._maibot_autostart.stop()
        self._log_page.append_log("[系统] 正在停止邻舍服务...")
        self._home_page.set_launch_state("stopping")
        self._runner.stop_all()
        if not self._runner.any_active():
            self._home_page.set_launch_state(False)

    def _start_services(self):
        if (self._closing or self._migration_busy() or self._building or self._switching_version
                or self._runner.any_active()):
            return
        if (self._config.get("check_comfyui_before_start")
                and not self._comfy.port and not self._comfy.external):
            toast = Toast(self._content, "⚠ 请确认已经启动 ComfyUI")
            toast.show_toast(3000)
        self._log_page.append_log("[系统] 正在启动服务...")
        self._home_page.set_launch_state("starting")
        self._log_page.set_busy_state(True, "⏳ 启动中...")
        self._runner.start_all(self._comfy.url)

    # ==================================================================
    # 版本管理
    # ==================================================================

    def _on_check_update(self, automatic=False):
        if self._closing or self._building or self._launch_pending or self._switching_version or self._git.is_busy():
            return
        self._pending_fetch_is_auto = automatic
        self._version_page.set_checking(True)
        if not automatic:
            self._version_page.append_log("正在检查更新…")
        err = self._git.fetch_remote()
        if err:
            self._on_git_operation_done("fetch", False, err)

    def _on_switch_tag(self, tag):
        if (self._closing or self._building or self._launch_pending or self._switching_version or self._migration_busy()
                or self._git.is_busy()):
            return
        self._switching_version = True
        self._pending_checkout_tag = tag
        self._version_page.set_building(True, cancellable=False)
        self._version_page.append_log(f"正在检查 {tag}，确认本地文件可以安全切换…")
        err = self._git.prepare_checkout(tag)
        if err:
            self._end_switch(err)

    def _end_switch(self, message):
        self._waiting_for_stop = self._switching_version = False
        self._switch_timeout.stop()
        self._version_page.set_building(False)
        self._version_page.append_log(message)
        if not self._runner.any_active():
            self._home_page.set_launch_state(False)
            self._log_page.set_busy_state(False)

    def _stop_for_checkout(self):
        saved = self._config.get("runtime_signature")
        if not isinstance(saved, dict) and not self._config.set("runtime_signature", self._git.baseline):
            self._end_switch("无法保存当前依赖信息，已取消切换。")
            return
        previous = self._cached_current_tag or self._git.prepared[0][:10]
        self._config.set("previous_version", previous)
        self._version_page.append_log(f"当前版本 {previous}，目标版本 {self._pending_checkout_tag}")
        self._maibot_autostart.stop()
        self._agent_ready = False
        self._waiting_for_stop = True
        self._version_page.set_building(True)
        if self._runner.any_active() or self._maibot_runner.any_active():
            self._version_page.append_log("正在等待服务停止…")
            self._home_page.set_launch_state("stopping")
            self._switch_timeout.start(ServiceRunner.STOP_TIMEOUT_MS + 5000)
            self._runner.stop_all()
            self._maibot_runner.stop_all()
        self._continue_checkout()

    def _continue_checkout(self, *_):
        if (not self._waiting_for_stop or self._runner.any_active()
                or self._maibot_runner.any_active() or self._closing):
            return
        self._waiting_for_stop = False
        self._switch_timeout.stop()
        self._log_page.hide_mobile_banner()
        self._version_page.set_building(True, cancellable=False)
        self._version_page.append_log(f"正在切换到 {self._pending_checkout_tag}…")
        err = self._git.checkout_tag(self._pending_checkout_tag)
        if err:
            self._end_switch(err)

    def _on_force_rebuild(self):
        if (self._building or self._launch_pending or self._switching_version or self._migration_busy()
                or self._closing or self._git.is_busy()):
            return
        if self._runner.any_active() or self._maibot_runner.any_active():
            Toast(self._content, "请先停止服务再修复运行环境").show_toast()
            return
        self._begin_build(manual=True)

    def _begin_build(self, launch=False, manual=False):
        self._building = True
        self._launch_after_build = launch
        self._home_page.set_launch_state("checking")
        self._log_page.set_busy_state(True, "正在检查环境")
        self._version_page.set_building(True)
        self._build.use_mirror = self._config.get("use_mirror")
        self._build.start_build(manual=manual)

    def _on_cancel_build(self):
        if self._waiting_for_stop:
            self._end_switch("已取消切换版本")
        elif self._building:
            self._build.cancel()

    def _on_git_output(self, text: str):
        self._version_page.append_log(text)

    def _on_git_operation_done(self, operation: str, success: bool, message: str):
        if self._closing:
            return
        if operation == "prepare":
            if success:
                self._stop_for_checkout()
            else:
                self._end_switch(message)
            return
        if operation == "checkout" and not success:
            self._end_switch(f"切换未完成，请检查本地文件。{message}")
            self._git.refresh()  # 文件可能已切换，按实际 HEAD 重新校正。
            return
        if operation == "fetch":
            self._version_page.set_checking(False)
            if success:
                import datetime
                self._config.set("last_fetch_date", datetime.date.today().isoformat())
                self._version_page.append_log("检查完成")
            elif not self._pending_fetch_is_auto:
                self._version_page.append_log(message)
            self._pending_fetch_is_auto = False
        if not success:
            if operation == "refresh":
                self._home_page.update_version_info()
                self._version_page.append_log(message)
            return
        info = self._git.snapshot
        self._cached_current_tag = info["current"] or None
        self._cached_tags = info["tags"]
        self._cached_has_updates = self._git.has_updates()
        self._config.set("current_tag", self._cached_current_tag or "")
        self._config.set("version_display", self._cached_current_tag or info["branch"])
        self._home_page.update_version_info(self._cached_current_tag)
        # 首页启动期间只缓存数据，避免在后台检查完成时创建整页版本控件。
        if self._stack.currentIndex() == self.PAGE_VERSION:
            self._version_page.set_current_tag(self._cached_current_tag)
            self._version_page.set_tags(self._cached_tags)
            self._version_page.set_remote_status(self._cached_has_updates)
        self._log_page.show_update_hint(self._cached_has_updates is True)
        if operation == "checkout":
            self._version_page.append_log("版本文件已切换，正在检查运行环境…")
            self._begin_build()
        elif operation == "refresh" and os.path.isdir(os.path.join(self._project_path, "runtime")):
            self._maybe_daily_fetch()

    def _on_build_step(self, step_name: str):
        self._home_page.set_launch_state("building")
        self._log_page.set_busy_state(True, "正在修复环境")
        self._on_build_output(step_name)

    def _on_build_output(self, text: str):
        self._log_page.append_log(f"[环境] {text}")
        self._version_page.append_log(text)

    def _on_build_done(self, success: bool, message: str):
        launch, switching = self._launch_after_build, self._switching_version
        self._building = self._launch_after_build = self._switching_version = False
        self._version_page.set_building(False)
        self._log_page.set_busy_state(False)
        if self._closing:
            return
        if not success:
            if switching:
                message += f"。可重试修复，或在版本页选回之前的版本 {self._config.get('previous_version')}。"
            self._on_build_output(f"[ERROR] {message}")
            self._home_page.set_launch_state("error" if launch else False)
            return
        self._on_build_output(message)
        if switching:
            self._version_page.append_log("版本切换完成，可以启动。")
        if launch:
            self._start_services()
        else:
            self._home_page.set_launch_state(False)

    # ==================================================================
    # 服务信号
    # ==================================================================

    def _on_service_output(self, service_name: str, text: str):
        self._log_page.append_log(text)

    def _on_ports_selected(self, agent: int, vector: int):
        self._log_page.set_ports(agent, vector)
        self._port_notice_pending = agent != 3099 and "LINSHE_AGENT_PORT" not in os.environ

    def _on_service_status(self, v_status: str, a_status: str, overall: str):
        self._log_page.update_service_status(
            "vector", v_status,
            self._runner.vector_worker.pid if v_status == "running" else None,
        )
        self._log_page.update_service_status(
            "agent_core", a_status,
            self._runner.agent_worker.pid if a_status == "running" else None,
        )

        if self._closing:
            return
        if self._waiting_for_stop:
            self._continue_checkout()
            return

        # 只有主控就绪才能访问网页，向量服务可晚于主控恢复。
        if self._switching_version and self._building:
            return
        if "stopping" in (v_status, a_status):
            state = "stopping"
        elif overall == "start_failed" or a_status == "error":
            state = "error"
        elif a_status == "running":
            state = "running" if v_status == "running" else "partial"
        elif a_status == "timeout":
            state = "timeout"
        elif overall == "all_stopped":
            state = False
        else:
            state = "starting"
        self._home_page.set_launch_state(state)
        self._log_page.set_busy_state(state in ("starting", "stopping"), "请稍候…")
        just_ready = a_status == "running" and not self._agent_ready
        self._agent_ready = a_status == "running"
        if just_ready:
            self._maibot_autostart.start()
            if self._comfy.import_id:
                self._check_comfy()
        elif not self._agent_ready:
            self._maibot_autostart.stop()

        # 手机端访问条幅：agent_core 运行即常驻显示（仅日志页）
        if a_status == "running":
            self._log_page.show_mobile_banner()
            if self._port_notice_pending:
                self._port_notice_pending = False
                url = f"http://localhost:{self._runner.agent_worker.port}"
                message = f"端口 3099 不可用，本次请访问 {url}"
                self._log_page.append_log(f"[系统] {message}")
                Toast(self._content, message).show_toast(10000)
        else:
            self._log_page.hide_mobile_banner()

        if just_ready and self._config.get("auto_open_browser"):
            ip = get_local_ip()
            url = f"http://localhost:{self._runner.agent_worker.port}"
            if ip:
                url += f"?mobile_ip={ip}"
            webbrowser.open(url)
            self._log_page.append_log(f"[系统] 🌐 浏览器已打开 {url}")

    # ==================================================================
    # MaiBot 服务
    # ==================================================================

    def _load_maibot_settings(self):
        self._maibot_page.set_values(
            autostart=self._config.get("maibot_autostart"),
            browser_maibot=self._config.get("maibot_browser_maibot"),
            browser_snowluma=self._config.get("maibot_browser_snowluma"),
        )

    def _maybe_start_maibot_with_core(self):
        """主服务启动 3 秒后，按勾选状态拉起 MaiBot/SnowLuma。"""
        if self._closing or not self._agent_ready or self._switching_version:
            return
        if not self._config.get("maibot_autostart"):
            return
        if not self._maibot_page.is_installed():
            self._log_page.append_log(
                "[系统] 已勾选随邻舍自动启动 MaiBot，但未检测到 MaiBot-Container 文件夹，已跳过"
            )
            return
        self._maibot_page.append_log(
            "system", "[系统] 检测到「随邻舍自动启动 MaiBot」已开启，正在自动启动..."
        )
        self._start_maibot()

    def _start_maibot(self):
        if self._closing or self._settings_page.migrating() or self._building or self._switching_version:
            self._maibot_page.mark_launch_failed(["请等待当前操作完成"])
            return
        if not self._maibot_page.is_installed():
            self._switch_page(self.PAGE_MAIBOT)
            return
        ok, errors = self._maibot_runner.start_all()
        if not ok:
            self._maibot_page.mark_launch_failed(errors)
            if self._stack.currentIndex() != self.PAGE_MAIBOT:
                toast = Toast(self._content, "MaiBot 启动失败，请到 MaiBot 页面查看原因")
                toast.show_toast(3000)

    def _on_maibot_start(self):
        self._start_maibot()

    def _on_maibot_stop(self):
        self._maibot_autostart.stop()
        self._maibot_page.append_log("system", "[系统] 正在停止 MaiBot 与 SnowLuma ...")
        self._maibot_runner.stop_all()

    def _on_maibot_open_admin(self, service_key: str):
        url = SNOWLUMA_ADMIN_URL if service_key == "snowluma" else MAIBOT_ADMIN_URL
        webbrowser.open(url)
        self._maibot_page.append_log(service_key, f"[系统] 🌐 浏览器已打开 {url}")

    def _on_maibot_output(self, service_key: str, text: str):
        self._maibot_page.append_log(service_key, text)

    def _on_maibot_status(self, service_key: str, status: str, pid):
        self._maibot_page.update_status(service_key, status, pid)

    def _on_maibot_health(self, service_key: str, healthy: bool):
        """服务就绪后按勾选情况打开后台页面。

        替代 start.bat 中的 curl 轮询监听：在启动器内用健康检查静默完成，
        不产生任何命令行窗口。
        """
        if not healthy or self._closing:
            return
        if service_key == "snowluma":
            if self._config.get("maibot_browser_snowluma"):
                webbrowser.open(SNOWLUMA_ADMIN_URL)
                self._maibot_page.append_log(
                    "snowluma", f"[系统] 🌐 SnowLuma 已就绪，浏览器已打开 {SNOWLUMA_ADMIN_URL}"
                )
        else:
            if self._config.get("maibot_browser_maibot"):
                webbrowser.open(MAIBOT_ADMIN_URL)
                self._maibot_page.append_log(
                    "maibot", f"[系统] 🌐 MaiBot 已就绪，浏览器已打开 {MAIBOT_ADMIN_URL}"
                )

    # ==================================================================
    # 设置
    # ==================================================================

    def _on_save_settings(self, data: dict):
        for key, value in data.items():
            self._config.set(key, value)
        self._log_page.append_log("[系统] 设置已保存")

    def _on_lora_panel_toggled(self, expanded: bool):
        """LoRA文件夹面板展开/折叠时，调整窗口高度。"""
        delta = 80 if expanded else -80
        new_h = self.height() + delta
        new_h = max(500, min(new_h, 900))
        self.resize(self.width(), new_h)

    def _on_migrate_panel_toggled(self, expanded: bool):
        """数据迁移面板展开/折叠时，调整窗口高度。"""
        delta = 40 if expanded else -40
        new_h = self.height() + delta
        new_h = max(500, min(new_h, 900))
        self.resize(self.width(), new_h)

    def _on_open_directory(self, dir_path: str):
        """打开目录：不存在则自动创建，失败时 Toast 提示。"""
        try:
            os.makedirs(dir_path, exist_ok=True)
            os.startfile(dir_path)
        except Exception as e:
            toast = Toast(self._content, f"无法打开目录: {e}")
            toast.show_toast(3000)

    def _save_setting(self, key, value):
        if key == "comfyui_exe":
            self._config.set("detected_comfyui_exe", "")
            self._config.set("desktop_lora_folders", [])
            self._settings_page.set_comfy_status("")
        self._config.set(key, value)
        if key == "close_action":
            self._settings_page.set_close_action(self._config.get(key))

    def _on_open_comfyui(self):
        self._open_pending = True
        self._check_comfy()

    def _watch_comfy_import(self):
        # 安装器可能先于启动器运行，或在邻舍已启动时才完成。平时只看文件时间。
        if not self._closing and not self._detecting and import_stamp() != self._import_stamp:
            self._check_comfy()

    def _check_comfy(self):
        if self._closing or self._detecting:
            return
        self._detecting = True
        self._import_stamp = import_stamp()
        configured = self._config.get("comfyui_exe")
        auto = self._config.get("detected_comfyui_exe")
        applied = self._config.get("comfyui_import")
        agent = self._runner.agent_worker
        pid = agent.pid if self._agent_ready else None
        port = agent.port

        def done(result, error):
            self._detecting = False
            if self._closing:
                return
            if (configured != self._config.get("comfyui_exe") or import_stamp() != self._import_stamp
                    or (self._agent_ready and agent.pid != pid)):
                self._check_comfy()
                return
            self._comfy, saved = result or (ComfyEnvironment(), None)
            if error:
                self._log_page.append_log("[绘图] 自动识别失败，请检查绘图环境或服务地址")
            if saved:
                self._config.set("comfyui_import", saved)
                self._log_page.append_log(f"[绘图] 已自动连接安装助手验证的 ComfyUI（端口 {self._comfy.port}）")
            elif saved is False:
                self._log_page.append_log("[绘图] 本次未能更新运行中的服务，下次启动时会重新检测")
            self._apply_comfy(configured)

        def discover():
            # 手动路径失效时保留原值。只有先前自动识别的路径才随安装位置改变。
            missing = configured and configured == auto and not os.path.isfile(configured)
            env = detect_comfy(self._project_path, "" if missing else configured, applied)
            receipt = {"id": env.import_id, "url": env.url}
            if pid and env.import_id and applied != receipt:
                saved = sync_import(self._project_path, env, pid, port)
                return env, receipt if saved else False
            return env, None

        BackgroundTask(self, discover, done).start()

    def _apply_comfy(self, configured):
        env = self._comfy
        if env.exe and (not configured or (configured == self._config.get("detected_comfyui_exe")
                                           and configured != env.exe)):
            if self._config.set("comfyui_exe", env.exe):
                self._config.set("detected_comfyui_exe", env.exe)
                field = self._settings_page.comfy_path_input
                field.blockSignals(True)
                field.setText(env.exe)
                field.blockSignals(False)
        if env.loras or self._config.get("desktop_lora_folders"):
            self._config.set("desktop_lora_folders", list(env.loras))
        if env.port:
            self._settings_page.set_comfy_status(f"● 已连接 ComfyUI（端口 {env.port}）", True)
        elif env.import_offline:
            self._settings_page.set_comfy_status("请启动上次导入 Anima 的 ComfyUI，然后再启动邻舍")
        elif env.external:
            self._settings_page.set_comfy_status("使用已配置的绘图服务地址")
        elif configured and not env.exe:
            self._settings_page.set_comfy_status("启动程序已移动，请重新选择路径")
        else:
            self._settings_page.set_comfy_status("○ 绘图服务尚未就绪" if env.exe else "")
        if self._open_pending:
            self._open_pending = False
            if env.port:
                Toast(self._content, f"ComfyUI 已在端口 {env.port} 运行").show_toast()
            elif env.exe:
                try:
                    subprocess.Popen([env.exe], cwd=os.path.dirname(env.exe), shell=False)
                    QTimer.singleShot(3000, self._check_comfy)
                except OSError:
                    Toast(self._content, "启动失败，请检查 ComfyUI 启动程序").show_toast()
            else:
                self._switch_page(self.PAGE_SETTINGS)
                Toast(self._content, "请启动上次导入 Anima 的 ComfyUI" if env.import_offline
                      else "请先安装绘图环境，或选择 ComfyUI 启动程序").show_toast()
        if self._launch_pending:
            self._launch_pending = False
            if not (env.exe or env.port or env.external):
                self._home_page.set_launch_state(False)
                self._log_page.set_busy_state(False)
                self._switch_page(self.PAGE_SETTINGS)
                Toast(self._content, "请启动上次导入 Anima 的 ComfyUI" if env.import_offline
                      else "请先按下方说明安装绘图环境，已安装的请启动 ComfyUI").show_toast()
                return
            self._switch_page(self.PAGE_LOG)
            self._begin_build(launch=True)

    def _load_settings_to_form(self):
        self._settings_page.set_close_action(self._config.get("close_action"))
        self._settings_page.set_values(
            comfyui_exe=self._config.get("comfyui_exe"),
            auto_browser=self._config.get("auto_open_browser"),
            check_comfyui=self._config.get("check_comfyui_before_start"),
            use_mirror=self._config.get("use_mirror"),
            extra_lora_folders=self._config.get("extra_lora_folders"),
        )

    # ==================================================================
    # 状态
    # ==================================================================

    def _lazy_git_init(self):
        if self._closing or self._switching_version or self._git.is_busy():
            return
        project = os.path.isfile(os.path.join(self._project_path, "agent-core", "app.js"))
        if not project or os.path.isfile(os.path.join(self._project_path, ".git")):
            self._version_page.set_readonly()
            self._version_page.append_log("独立预览或开发工作树仅支持查看版本。")
            if not project:
                self._home_page.update_version_info()
                return
        self._git.refresh()

    def _maybe_daily_fetch(self):
        import datetime
        if (not os.path.isfile(os.path.join(self._project_path, ".git"))
                and self._config.get("last_fetch_date") != datetime.date.today().isoformat()):
            self._on_check_update(automatic=True)

    # ==================================================================
    # 窗口事件
    # ==================================================================

    def _update_content_geometry(self):
        """内容容器偏移 SHADOW_MARGIN，跟随窗口大小动态缩放。"""
        cw = self.width() - SHADOW_MARGIN * 2
        ch = self.height() - SHADOW_MARGIN * 2
        self._content.setGeometry(SHADOW_MARGIN, SHADOW_MARGIN, cw, ch)

    def _update_stack_geometry(self):
        w = self._content.width()
        h = self._content.height()
        if self._animating:
            self._stack.setGeometry(NAV_W, self._stack.y(), w - NAV_W, h)
        else:
            self._stack.setGeometry(NAV_W, 0, w - NAV_W, h)

    def _update_edge_grips_geometry(self):
        """边缘手柄铺在窗口四边/四角：覆盖投影留白并向内容区延伸 RESIZE_MARGIN。"""
        t = SHADOW_MARGIN + RESIZE_MARGIN
        w, h = self.width(), self.height()
        zones = {
            Qt.LeftEdge: (0, t, t, h - 2 * t),
            Qt.RightEdge: (w - t, t, t, h - 2 * t),
            Qt.TopEdge: (t, 0, w - 2 * t, t),
            Qt.BottomEdge: (t, h - t, w - 2 * t, t),
            Qt.LeftEdge | Qt.TopEdge: (0, 0, t, t),
            Qt.RightEdge | Qt.TopEdge: (w - t, 0, t, t),
            Qt.LeftEdge | Qt.BottomEdge: (0, h - t, t, t),
            Qt.RightEdge | Qt.BottomEdge: (w - t, h - t, t, t),
        }
        for grip in self._edge_grips:
            grip.setGeometry(*zones[grip.edges])
            grip.raise_()

    def _update_nav_geometry(self):
        h = self._content.height()
        self._nav.setGeometry(0, 0, NAV_W, h)

    def resizeEvent(self, event):
        super().resizeEvent(event)
        self._update_content_geometry()
        self._update_title_buttons_position()
        self._update_stack_geometry()
        self._update_nav_geometry()
        self._min_btn.raise_()
        self._close_btn.raise_()
        # 四边/四角缩放手柄
        self._update_edge_grips_geometry()
        self._apply_rounded_mask()

    def _apply_rounded_mask(self):
        """用 QPainterPath 生成 12px 圆角区域，裁剪内容容器。"""
        r = 12
        w, h = self._content.width(), self._content.height()
        path = QPainterPath()
        path.addRoundedRect(0, 0, w, h, r, r)
        self._content.setMask(QRegion(path.toFillPolygon().toPolygon()))

    def _setup_tray(self):
        # 托盘驻留时可以没有可见窗口，只有确认退出并清理完服务后才结束进程。
        QApplication.setQuitOnLastWindowClosed(False)
        self._tray = QSystemTrayIcon(self.windowIcon(), self)
        self._tray.setToolTip("邻舍.EXE")
        self._tray_menu = QMenu()
        self._tray_menu.addAction("打开主窗口", self.show_main_window)
        self._tray_menu.addSeparator()
        self._tray_menu.addAction("退出", self._request_exit)
        self._tray.setContextMenu(self._tray_menu)
        self._tray.activated.connect(self._on_tray_activated)
        if QApplication.platformName() == "windows" or QSystemTrayIcon.isSystemTrayAvailable():
            self._tray.show()

    def _on_tray_activated(self, reason):
        if reason in (QSystemTrayIcon.Trigger, QSystemTrayIcon.DoubleClick):
            self.show_main_window()

    def _hide_to_tray(self, remember=False):
        if not self._tray.isVisible() or self._tray.icon().isNull() or not QSystemTrayIcon.isSystemTrayAvailable():
            self.show_main_window()
            Toast(self._content, "系统托盘暂不可用，请稍后重试").show_toast()
            return
        if remember:
            self._save_setting("close_action", "minimize")
        self.hide()

    def show_main_window(self):
        """从托盘或重复启动唤醒，已有弹窗时把焦点交还给它。"""
        if self._closing:
            return
        if self.isMinimized() or not self.isVisible():
            self.showNormal()
        target = QApplication.activeModalWidget() or self
        target.raise_()
        target.activateWindow()

    def _request_exit(self):
        """显式退出只跳过关闭偏好，仍由 closeEvent 检查写入保护和清理服务。"""
        if self._close_dialog:
            self._close_dialog.remember.setChecked(False)
            self._close_dialog.choose("exit")
            return
        self._exit_requested = True
        try:
            return self.close()
        finally:
            self._exit_requested = False

    def _on_close_choice(self):
        dialog = self._close_dialog
        self._close_dialog = None
        remember = dialog.remember.isChecked()
        dialog.deleteLater()
        if dialog.action == "minimize":
            self._hide_to_tray(remember)
        elif dialog.action == "exit":
            if self._request_exit() and remember:
                self._save_setting("close_action", "exit")

    def closeEvent(self, event):
        """关闭可收进托盘，标题栏的最小化按钮仍由系统处理。"""
        if self._closing:
            event.accept()
            return
        if not self._exit_requested and not QApplication.instance().isSavingSession():
            action = self._config.get("close_action")
            if action == "minimize":
                event.ignore()
                self._hide_to_tray()
                return
            if action != "exit":
                event.ignore()
                self.show_main_window()
                if self._close_dialog is None:
                    self._close_dialog = CloseDialog(self)
                    self._close_dialog.finished.connect(self._on_close_choice)
                    self._close_dialog.open()
                return

        if (self.isMinimized() or self.isHidden()) and (
            self._building or self._switching_version or self._settings_page.migrating()
        ):
            self.show_main_window()
        if self._migration_busy():
            event.ignore()
            return

        if self._building or self._switching_version:
            event.ignore()
            Toast(self._content, "正在检查或写入项目文件，请等待完成或在版本页取消操作").show_toast()
            return

        self._closing = True
        self._tray.hide()
        self._config.set("window_placement", self.window_placement())
        self._maibot_autostart.stop()
        event.accept()
        if not self._runner.any_active() and not self._maibot_runner.any_active() and not self._git.is_busy() and not self._detecting:
            # 已在托盘时没有可关闭的可见窗口，也必须结束事件循环。
            QTimer.singleShot(0, QApplication.quit)
            return

        self._runner.stop_all()
        self._maibot_runner.stop_all()

        def on_maybe_all_stopped(*_args):
            if self._runner.any_active() or self._maibot_runner.any_active():
                return
            try:
                self._runner.status_summary.disconnect(on_maybe_all_stopped)
            except RuntimeError:
                pass
            try:
                self._maibot_runner.all_stopped.disconnect(on_maybe_all_stopped)
            except RuntimeError:
                pass
            self._final_quit()

        self._runner.status_summary.connect(on_maybe_all_stopped)
        self._maibot_runner.all_stopped.connect(on_maybe_all_stopped)
        # 立即检查一次（stop_all 时可能部分服务本就已停止）
        on_maybe_all_stopped()

        # 等待服务级兜底完成后，再退出启动器。
        QTimer.singleShot(ServiceRunner.STOP_TIMEOUT_MS + 5000, self._final_quit)

    def _final_quit(self):
        """强制清理并退出应用。"""
        # Git 可能还在写引用，查询线程也不能在运行中销毁。
        if self._git.is_busy() or self._detecting:
            QTimer.singleShot(150, self._final_quit)
            return
        try:
            self._runner.status_summary.disconnect()
        except RuntimeError:
            pass
        try:
            self._maibot_runner.all_stopped.disconnect()
        except RuntimeError:
            pass
        self._runner._force_kill_all()
        self._maibot_runner.force_kill_all()
        QApplication.quit()


# ==================================================================
# 样式
# ==================================================================


def _add_text_shadow(btn: QPushButton):
    """给按钮文字添加阴影（浅色主题下极淡）。"""
    shadow = QGraphicsDropShadowEffect(btn)
    shadow.setBlurRadius(4)
    shadow.setOffset(0, 1)
    shadow.setColor(QColor(0, 0, 0, 30))
    btn.setGraphicsEffect(shadow)


def _nav_btn_style(active: bool = False) -> str:
    if active:
        return """
            QPushButton {
                background: rgba(255,255,255,0.22);
                color: #FCFAF8;
                font-size: 13px;
                font-weight: bold;
                border: none;
                border-radius: 6px;
                text-align: center;
                padding: 0 2px;
            }
        """
    return """
        QPushButton {
            background: transparent;
            color: rgba(255,255,255,0.72);
            font-size: 13px;
            border: none;
            border-radius: 6px;
            text-align: center;
            padding: 0 2px;
        }
        QPushButton:hover {
            background: rgba(255,255,255,0.12);
            color: #FCFAF8;
        }
    """
