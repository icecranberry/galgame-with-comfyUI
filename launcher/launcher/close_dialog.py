"""关闭主窗口时选择保留服务或退出。"""
import ctypes

from PySide6.QtCore import Qt, QPropertyAnimation, QEasingCurve
from PySide6.QtGui import QColor
from PySide6.QtWidgets import (
    QApplication, QCheckBox, QDialog, QFrame, QGraphicsDropShadowEffect,
    QHBoxLayout, QLabel, QPushButton, QVBoxLayout,
)

from .button_styles import primary_btn_style, secondary_btn_style, title_btn_style


def _window_animations_enabled():
    if QApplication.platformName() != "windows":
        return False
    # SPI_GETANIMATION，远程桌面或系统关闭窗口动画时立即显示和关闭。
    info = (ctypes.c_uint * 2)()
    info[0] = ctypes.sizeof(info)
    ok = ctypes.windll.user32.SystemParametersInfoW(0x0048, info[0], ctypes.byref(info), 0)
    return bool(ok and info[1])


class CloseDialog(QDialog):
    def __init__(self, parent):
        super().__init__(parent, Qt.Dialog | Qt.FramelessWindowHint)
        self.setAttribute(Qt.WA_TranslucentBackground)
        self.setWindowTitle("关闭启动器")
        self.action = None
        self._finishing = False
        self._fade = QPropertyAnimation(self, b"windowOpacity", self)
        self._fade.setDuration(300)

        outer = QVBoxLayout(self)
        outer.setContentsMargins(14, 14, 14, 14)
        card = QFrame()
        card.setObjectName("closeCard")
        card.setStyleSheet("""
            #closeCard {
                background: #F7F3F0; border: 1px solid #E5D9D2; border-radius: 12px;
            }
            QCheckBox { color: #756B65; font-size: 13px; spacing: 7px; }
        """)
        shadow = QGraphicsDropShadowEffect(card)
        shadow.setBlurRadius(20)
        shadow.setOffset(0, 4)
        shadow.setColor(QColor(46, 42, 39, 55))
        card.setGraphicsEffect(shadow)
        outer.addWidget(card)
        body = QVBoxLayout(card)
        body.setContentsMargins(22, 16, 22, 20)
        body.setSpacing(12)

        header = QHBoxLayout()
        title = QLabel(self.windowTitle())
        title.setStyleSheet("color: #2E2A27; font-size: 17px; font-weight: bold;")
        header.addWidget(title, 1)
        cancel = QPushButton("×")
        cancel.setAccessibleName("取消")
        cancel.setFixedSize(28, 28)
        cancel.setStyleSheet(title_btn_style())
        cancel.clicked.connect(self.reject)
        header.addWidget(cancel)
        body.addLayout(header)

        description = QLabel("收起后服务继续运行，单击托盘图标即可恢复窗口。\n退出启动器将停止它管理的服务。")
        description.setStyleSheet("color: #756B65; font-size: 13px;")
        body.addWidget(description)
        self.remember = QCheckBox("记住选择，下次不再询问")
        self.remember.setCursor(Qt.PointingHandCursor)
        body.addWidget(self.remember)
        body.addSpacing(6)

        actions = QHBoxLayout()
        actions.setSpacing(10)
        actions.addStretch()
        exit_btn = QPushButton("退出启动器")
        exit_btn.setStyleSheet(secondary_btn_style())
        exit_btn.clicked.connect(lambda: self.choose("exit"))
        actions.addWidget(exit_btn)
        minimize = QPushButton("最小化到托盘")
        minimize.setStyleSheet(primary_btn_style())
        minimize.clicked.connect(lambda: self.choose("minimize"))
        actions.addWidget(minimize)
        body.addLayout(actions)
        for button in (cancel, exit_btn, minimize):
            button.setAutoDefault(False)
            button.setCursor(Qt.PointingHandCursor)
        minimize.setDefault(True)
        minimize.setFocus()
        self.setFixedSize(max(408, self.sizeHint().width()), self.sizeHint().height())

    def open(self):
        animate = _window_animations_enabled()
        if animate:
            self.setWindowOpacity(0)
        super().open()
        if animate:
            self._fade.setEasingCurve(QEasingCurve.OutCubic)
            self._fade.setStartValue(0.0)
            self._fade.setEndValue(1.0)
            self._fade.start()

    def reject(self):
        self.choose(None)

    def choose(self, action):
        if self._finishing:
            return
        self._finishing = True
        self.action = action
        self._fade.stop()
        if _window_animations_enabled() and self.windowOpacity() > 0:
            self._fade.setEasingCurve(QEasingCurve.InCubic)
            self._fade.setStartValue(self.windowOpacity())
            self._fade.setEndValue(0.0)
            self._fade.finished.connect(self._finish)
            self._fade.start()
        else:
            self._finish()

    def _finish(self):
        self.done(QDialog.Accepted if self.action else QDialog.Rejected)
