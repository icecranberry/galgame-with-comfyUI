"""首页和设置页共用的版本信息与外部链接。"""
from PySide6.QtCore import Qt, QTimer, QUrl
from PySide6.QtGui import QColor, QDesktopServices
from PySide6.QtWidgets import (
    QApplication, QGraphicsDropShadowEffect, QHBoxLayout, QLabel, QPushButton,
    QSizePolicy, QWidget,
)


class LauncherFooter(QWidget):
    QQ = "1056624274"
    BILI = "https://space.bilibili.com/632137"
    REPO = "https://github.com/icecranberry/galgame-with-comfyUI"

    def __init__(self, parent=None, *, on_image=False):
        super().__init__(parent)
        self.setSizePolicy(QSizePolicy.Ignored, QSizePolicy.Fixed)
        self.setFixedHeight(22)
        self.setStyleSheet("background: transparent;")
        color = "#FFFFFF" if on_image else "#B09890"
        hover = "#F7D7D1" if on_image else "#E07B6C"
        link_font = "font-size: 12px; font-weight: bold;" if on_image else "font-size: 11px;"
        row = QHBoxLayout(self)
        row.setContentsMargins(0, 0, 0, 0)
        row.setSpacing(8)

        self.version = QLabel()
        self.version.setTextFormat(Qt.PlainText)
        self.version.setSizePolicy(QSizePolicy.Ignored, QSizePolicy.Preferred)
        self.version.setStyleSheet(
            "color: #FFFFFF; font-size: 16px; font-weight: bold; font-style: italic;"
            if on_image else "color: #B09890; font-size: 11px;"
        )
        row.addWidget(self.version, 1)
        self._version_text = ""

        def link(label, tooltip, action):
            button = QPushButton(label)
            button.setFlat(True)
            button.setToolTip(tooltip)
            button.setCursor(Qt.PointingHandCursor)
            button.setStyleSheet(
                "QPushButton {background: transparent; border: none; padding: 0; "
                f"color: {color}; {link_font}}}"
                f"QPushButton:hover, QPushButton:focus {{color: {hover}; text-decoration: underline;}}"
            )
            button.clicked.connect(action)
            row.addWidget(button)
            return button

        def separator():
            dot = QLabel("·")
            dot.setStyleSheet(f"color: {color}; font-size: 11px;")
            row.addWidget(dot)

        self._qq = link("Q群：" + self.QQ, "点击复制群号", self._copy_qq)
        self._reset = QTimer(self)
        self._reset.setSingleShot(True)
        self._reset.timeout.connect(lambda: self._qq.setText("Q群：" + self.QQ))
        separator()
        self._bili = link("B站 @琪猫猫来了全秒了", self.BILI,
                          lambda: QDesktopServices.openUrl(QUrl(self.BILI)))
        separator()
        self._repo = link("GitHub", self.REPO, lambda: QDesktopServices.openUrl(QUrl(self.REPO)))
        if on_image:
            shadow = QGraphicsDropShadowEffect(self)
            shadow.setBlurRadius(2.5)
            shadow.setOffset(0, 1)
            shadow.setColor(QColor(36, 31, 32, 250))
            self.setGraphicsEffect(shadow)

    def _copy_qq(self):
        QApplication.clipboard().setText(self.QQ)
        self._qq.setText("已复制群号 ✓")
        self._reset.start(1500)

    def set_version(self, text):
        self._version_text = text
        self.version.setToolTip(text)
        self._fit()

    def resizeEvent(self, event):
        super().resizeEvent(event)
        self._fit()

    def _fit(self):
        # 图上只用一行。优先收短仓库地址，超长标签仍可悬停查看全名。
        self._qq.setFixedWidth(self._qq.fontMetrics().horizontalAdvance("Q群：" + self.QQ) + 4)
        repo = self.REPO.removeprefix("https://")
        metrics = self._repo.fontMetrics()
        version = self.version.fontMetrics()
        available = self.width() - self._qq.width() - self._bili.sizeHint().width() - 64
        if version.horizontalAdvance(self._version_text) + metrics.horizontalAdvance(repo) > available:
            repo = "GitHub"
        self._repo.setText(repo)
        room = max(0, available - self._repo.sizeHint().width())
        self.version.setText(version.elidedText(self._version_text, Qt.ElideMiddle, room))
