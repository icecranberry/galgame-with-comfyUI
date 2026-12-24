"""保留 Qt 的自绘外观，窗口移动、调整大小和任务栏状态交给系统。"""
import ctypes
from ctypes import wintypes
import sys

from PySide6.QtCore import Qt, QEvent, QRect, QPoint, QTimer
from PySide6.QtWidgets import QApplication, QMainWindow


_WINDOWS = sys.platform == "win32"
_WM_NCCALCSIZE = 0x0083


def _install_frame(hwnd):
    # Qt 的 FramelessWindowHint 默认生成 WS_POPUP，保留系统动画和缩放所需的
    # 窗口样式。WM_NCCALCSIZE 由下方接管，避免出现第二套标题栏和边框。
    user32 = ctypes.windll.user32
    hwnd = wintypes.HWND(hwnd)
    style = user32.GetWindowLongW(hwnd, -16)
    caption, thick_frame, popup = 0x00C00000, 0x00040000, 0x80000000
    style = (style & ~popup) | caption | thick_frame
    if not user32.SetWindowLongW(hwnd, -16, ctypes.c_long(style)):
        return False
    # SWP_FRAMECHANGED | NOMOVE | NOSIZE | NOZORDER | NOACTIVATE
    user32.SetWindowPos(hwnd, None, 0, 0, 0, 0, 0x0037)
    return True


class LauncherWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.native_frame = False
        self._drag_anchor = None
        self._fit_timer = QTimer(self)
        self._fit_timer.setSingleShot(True)
        self._fit_timer.setInterval(100)
        self._fit_timer.timeout.connect(self._fit_after_display_change)

    def prepare_window(self, saved):
        app = QApplication.instance()
        for screen in app.screens():
            self._watch_screen(screen)
        app.screenAdded.connect(self._watch_screen)
        app.screenRemoved.connect(self._queue_fit)

        saved = saved if isinstance(saved, dict) else {}
        screen = next((s for s in app.screens() if s.name() == saved.get("screen")), None)
        area = (screen or app.primaryScreen()).availableGeometry()
        rect = QRect(self.rect())
        rect.moveCenter(area.center())
        if all(type(saved.get(k)) is int and abs(saved[k]) < 100000 for k in ("x", "y", "w", "h")):
            rect.setWidth(max(self.minimumWidth(), saved["w"]))
            rect.setHeight(max(self.minimumHeight(), saved["h"]))
            if screen:
                rect.moveTopLeft(area.topLeft() + QPoint(saved["x"], saved["y"]))
            else:
                rect.moveCenter(area.center())
        self._fit_rect(rect, area)

        if _WINDOWS and app.platformName() == "windows":
            hwnd = int(self.winId())
            self.native_frame = True
            self.native_frame = _install_frame(hwnd)

    def nativeEvent(self, event_type, message):
        if self.native_frame and event_type == b"windows_generic_MSG":
            msg = wintypes.MSG.from_address(int(message))
            if msg.message == _WM_NCCALCSIZE:
                return True, 0
        return super().nativeEvent(event_type, message)

    def changeEvent(self, event):
        super().changeEvent(event)
        if event.type() != QEvent.WindowStateChange:
            return
        was_minimized = bool(event.oldState() & Qt.WindowMinimized)
        if was_minimized == self.isMinimized():
            return
        self._drag_anchor = None
        # 最小化和还原均由 Windows 处理，系统动画开关在运行期间也能生效。
        if was_minimized:
            self._queue_fit()

    def window_placement(self):
        rect = self.normalGeometry() if self.isMinimized() or self.isMaximized() else self.geometry()
        screen = self.screen()
        pos = rect.topLeft() - screen.availableGeometry().topLeft()
        return dict(screen=screen.name(), x=pos.x(), y=pos.y(), w=rect.width(), h=rect.height())

    def _watch_screen(self, screen):
        screen.availableGeometryChanged.connect(self._queue_fit)
        screen.geometryChanged.connect(self._queue_fit)

    def _queue_fit(self, *_):
        self._fit_timer.start()

    def _fit_after_display_change(self):
        if self.isMinimized() or self.isMaximized():
            return
        rect = self.geometry()
        title = QRect(rect.x(), rect.y(), rect.width(), 52)
        if not any(s.availableGeometry().intersected(title).width() >= 100
                   and s.availableGeometry().intersected(title).height() >= 32
                   for s in QApplication.screens()):
            self._fit_rect(rect, self.screen().availableGeometry())

    def _fit_rect(self, rect, area):
        rect.setSize(rect.size().boundedTo(area.size()).expandedTo(self.minimumSize()))
        rect.moveLeft(max(area.left(), min(rect.x(), area.right() + 1 - rect.width())))
        rect.moveTop(max(area.top(), min(rect.y(), area.bottom() + 1 - rect.height())))
        self.setGeometry(rect)

    def mousePressEvent(self, event):
        # 交互控件与边缘手柄先消费鼠标，只处理剩余的标题栏空白区域。
        if event.button() == Qt.LeftButton and event.position().y() < 54:
            handle = self.windowHandle()
            if not handle or not handle.startSystemMove():
                self._drag_anchor = event.position()
            event.accept()
            return
        super().mousePressEvent(event)

    def mouseMoveEvent(self, event):
        if self._drag_anchor is not None and event.buttons() & Qt.LeftButton:
            self.move((event.globalPosition() - self._drag_anchor).toPoint())
            event.accept()
            return
        super().mouseMoveEvent(event)

    def mouseReleaseEvent(self, event):
        self._drag_anchor = None
        super().mouseReleaseEvent(event)
