"""
版本管理页 —— Git tags 列表 + 版本切换 + 强制构建。
"""
from PySide6.QtWidgets import (
    QWidget,
    QVBoxLayout,
    QHBoxLayout,
    QLabel,
    QPushButton,
    QListWidget,
    QListWidgetItem,
    QMessageBox,
    QScroller,
)
from PySide6.QtCore import Qt, Signal, QPropertyAnimation, QEasingCurve
from .log_widget import LogWidget


class SmoothListWidget(QListWidget):
    """带平滑滚动动画的 QListWidget。"""

    def __init__(self, parent=None):
        super().__init__(parent)
        self._anim: QPropertyAnimation | None = None

    def wheelEvent(self, event):
        """滚轮事件：使用动画平滑滚动。"""
        scrollbar = self.verticalScrollBar()
        # 每次滚轮步进像素数，currentTick 可获取高精度触控板增量
        delta = event.angleDelta().y()
        if event.pixelDelta().y() != 0:
            delta = event.pixelDelta().y()
        target = scrollbar.value() - delta
        target = max(scrollbar.minimum(), min(scrollbar.maximum(), target))
        self._animate_to(target)
        event.accept()

    def scroll_to_item(self, index: int):
        """平滑滚动到指定索引的项（目标项显示在可视区偏上位置）。"""
        item = self.item(index)
        if item is None:
            return
        target = self.visualItemRect(item).top() + self.verticalScrollBar().value()
        target -= self.viewport().height() // 3
        target = max(
            self.verticalScrollBar().minimum(),
            min(self.verticalScrollBar().maximum(), target),
        )
        self._animate_to(target)

    def _animate_to(self, target: int):
        """QPropertyAnimation 驱动滚动条到目标位置。"""
        scrollbar = self.verticalScrollBar()
        if target == scrollbar.value():
            return

        if self._anim and self._anim.state() == QPropertyAnimation.Running:
            self._anim.stop()

        self._anim = QPropertyAnimation(scrollbar, b"value", self)
        self._anim.setDuration(200)
        self._anim.setStartValue(scrollbar.value())
        self._anim.setEndValue(target)
        self._anim.setEasingCurve(QEasingCurve.OutCubic)
        self._anim.start()


class VersionPage(QWidget):
    """版本管理页面。"""

    # 信号
    check_update_clicked = Signal()
    switch_tag_clicked = Signal(str)  # tag
    force_rebuild_clicked = Signal()
    cancel_build_clicked = Signal()

    def __init__(self, parent=None):
        super().__init__(parent)
        self._current_tag: str | None = None
        self._building = False
        self._displayed = None
        self._checking = False
        self._readonly = False
        self._setup_ui()

    def _setup_ui(self):
        self.setStyleSheet("background: #F7F3F0;")

        layout = QVBoxLayout(self)
        layout.setContentsMargins(16, 44, 16, 12)
        layout.setSpacing(10)

        # --- 版本信息 ---
        info_layout = QHBoxLayout()
        self.version_info_label = QLabel("当前: ---   远程: --")
        self.version_info_label.setStyleSheet("color: #2E2A27; font-size: 14px;")
        info_layout.addWidget(self.version_info_label)
        info_layout.addStretch()

        self.check_update_btn = QPushButton("检查更新")
        self.check_update_btn.setStyleSheet(_btn_style())
        self.check_update_btn.clicked.connect(self.check_update_clicked.emit)
        info_layout.addWidget(self.check_update_btn)

        layout.addLayout(info_layout)

        # --- 版本列表 ---
        list_label = QLabel("可用版本:")
        list_label.setStyleSheet("color: #756B65; font-size: 12px;")
        layout.addWidget(list_label)

        self.tag_list = SmoothListWidget()
        self.tag_list.setVerticalScrollMode(QListWidget.ScrollPerPixel)
        self.tag_list.setStyleSheet("""
            QListWidget {
                background: #FCFAF8; color: #2E2A27; border: 1px solid #E5D9D2;
                border-radius: 6px; font-size: 13px;
            }
            QListWidget::item {
                border-bottom: 1px solid #F1ECE8;
            }
            QListWidget::item:hover {
                background: #F1ECE8;
            }
            QListWidget::item:selected {
                background: #F7D7D1;
            }
        """)
        # 平滑滚动：像素级滚动 + 触控惯性
        QScroller.grabGesture(
            self.tag_list.viewport(),
            QScroller.LeftMouseButtonGesture,
        )
        self.tag_list.itemDoubleClicked.connect(self._on_item_double_clicked)
        self.tag_list.currentItemChanged.connect(
            lambda: self.on_tag_selection_changed()
        )
        layout.addWidget(self.tag_list, stretch=1)
        layout.addSpacing(20)

        # --- 操作按钮 ---
        btn_layout = QHBoxLayout()

        self.switch_btn = QPushButton("切换到选中版本")
        self.switch_btn.setStyleSheet(_btn_style())
        self.switch_btn.clicked.connect(self._on_switch_clicked)
        self.switch_btn.setEnabled(False)
        btn_layout.addWidget(self.switch_btn)

        btn_layout.addStretch()

        self.rebuild_btn = QPushButton("修复运行环境")
        self.rebuild_btn.setStyleSheet("""
            QPushButton {
                background: #E5D9D2; color: #756B65; font-size: 12px;
                padding: 8px 16px; border-radius: 6px; border: none;
            }
            QPushButton:hover { background: #DDD0C8; color: #2E2A27; }
        """)
        self.rebuild_btn.clicked.connect(self._on_rebuild_clicked)
        btn_layout.addWidget(self.rebuild_btn)

        layout.addLayout(btn_layout)

        # --- 警告 ---
        warn_label = QLabel("切换版本时优先使用包内网页，仅在需要时补齐依赖。")
        warn_label.setStyleSheet("color: #C88700; font-size: 12px;")
        layout.addWidget(warn_label)

        # --- 操作日志 ---
        self.log_widget = LogWidget(self, max_lines=2000)
        self.log_widget.setMaximumHeight(120)
        layout.addWidget(self.log_widget)

    # ------------------------------------------------------------------
    # Public API
    # ------------------------------------------------------------------

    def set_current_tag(self, tag: str | None):
        self._current_tag = tag
        self._refresh_info_label()

    def _refresh_info_label(self):
        """根据当前 _current_tag 刷新顶部版本信息标签。"""
        tag = self._current_tag
        self.version_info_label.setText(f"当前: {tag or '--'}   远程: --")

    def set_tags(self, tags: list[dict]):
        if self._displayed == (self._current_tag, tags):
            return
        self._displayed = self._current_tag, tags
        self.tag_list.clear()
        current = self._current_tag
        if current and not current.startswith("v"):
            current = "v" + current

        for tag in tags:
            name = tag["name"]
            message = tag.get("message", "")
            date = tag.get("date", "")
            display = name if name.startswith("v") else f"v{name}"
            is_current = (name == self._current_tag) or (display == current)

            # 自定义 item widget：tag 名 + 注释 + 日期
            widget = _TagItemWidget(display, message, date, is_current)
            item = QListWidgetItem()
            item.setData(Qt.UserRole, name)
            item.setSizeHint(widget.sizeHint())
            self.tag_list.addItem(item)
            self.tag_list.setItemWidget(item, widget)

    def set_remote_status(self, has_updates: bool | None):
        if has_updates is True:
            self.version_info_label.setText(
                f"当前: {self._current_tag or '--'}   远程: ○ 有新版本"
            )
        elif has_updates is False:
            self.version_info_label.setText(
                f"当前: {self._current_tag or '--'}   远程: ● 已是最新"
            )
        else:
            self.version_info_label.setText(
                f"当前: {self._current_tag or '--'}   远程: -- (离线)"
            )

    def set_readonly(self):
        self._readonly = True
        self.set_checking(False)

    def set_building(self, building: bool, *, cancellable=True):
        self._building = building
        self.rebuild_btn.setText(("取消操作" if cancellable else "正在切换") if building else "修复运行环境")
        self.rebuild_btn.setEnabled(not self._readonly and not self._checking and (not building or cancellable))
        self.check_update_btn.setEnabled(not self._readonly and not self._checking and not building)
        self.on_tag_selection_changed()

    def set_checking(self, checking: bool):
        self._checking = checking
        self.check_update_btn.setEnabled(not self._readonly and not checking and not self._building)
        self.check_update_btn.setText("检查中..." if checking else "检查更新")
        if not self._building:
            self.rebuild_btn.setEnabled(not self._readonly and not checking)
        self.on_tag_selection_changed()

    def append_log(self, text: str):
        self.log_widget.append_line(text)

    # ------------------------------------------------------------------
    # Slots
    # ------------------------------------------------------------------

    def _on_item_double_clicked(self, item):
        tag = item.data(Qt.UserRole)
        if self._building or self._checking or self._readonly or tag == self._current_tag:
            return
        reply = QMessageBox.question(
            self,
            "切换版本",
            f"确定切换到 {tag}？\n\n检查通过后将停止服务并切换版本，仅在需要时补齐依赖。",
            QMessageBox.Yes | QMessageBox.No,
        )
        if reply == QMessageBox.Yes:
            self.switch_tag_clicked.emit(tag)

    def _on_switch_clicked(self):
        item = self.tag_list.currentItem()
        if item:
            self._on_item_double_clicked(item)

    def _on_rebuild_clicked(self):
        if self._building:
            self.cancel_build_clicked.emit()
        elif QMessageBox.question(
            self, "修复运行环境",
            "将重新安装后端和向量服务依赖，可能需要联网。仅在网页文件缺失且无法从本地恢复时重新生成网页。继续吗？",
            QMessageBox.Yes | QMessageBox.No, QMessageBox.No,
        ) == QMessageBox.Yes:
            self.force_rebuild_clicked.emit()

    def on_tag_selection_changed(self):
        """list 选中变更时启用切换按钮。"""
        item = self.tag_list.currentItem()
        if item:
            tag = item.data(Qt.UserRole)
            self.switch_btn.setEnabled(not (self._building or self._checking or self._readonly) and tag != self._current_tag)
        else:
            self.switch_btn.setEnabled(False)


# ------------------------------------------------------------------
# Tag 列表项控件
# ------------------------------------------------------------------


class _TagItemWidget(QWidget):
    """单个 tag 项：左侧名称 + 注释，右侧日期。"""

    def __init__(self, tag_name: str, message: str, date: str, is_current: bool, parent=None):
        super().__init__(parent)

        # 主布局：水平，左右分布
        root = QHBoxLayout(self)
        root.setContentsMargins(20, 6, 16, 6)
        root.setSpacing(12)

        # ── 左侧：名称 + 注释 ──
        left = QVBoxLayout()
        left.setSpacing(2)

        name_color = "#E07B6C" if is_current else "#2E2A27"
        name_weight = "bold" if is_current else "normal"
        self._name_label = QLabel(tag_name)
        self._name_label.setStyleSheet(
            f"color: {name_color}; font-size: 13px; font-weight: {name_weight};"
            "background: transparent; border: none;"
        )
        left.addWidget(self._name_label)

        if message:
            msg_label = QLabel(message)
            msg_label.setStyleSheet(
                "color: #756B65; font-size: 11px; background: transparent; border: none;"
            )
            msg_label.setWordWrap(True)
            left.addWidget(msg_label)

        root.addLayout(left, 1)

        # ── 右侧：日期 ──
        if date:
            date_label = QLabel(date)
            date_label.setStyleSheet(
                "color: #B09890; font-size: 11px; background: transparent; border: none;"
            )
            date_label.setAlignment(Qt.AlignRight | Qt.AlignVCenter)
            root.addWidget(date_label)


# ------------------------------------------------------------------
# Style
# ------------------------------------------------------------------


def _btn_style() -> str:
    return """
        QPushButton {
            background: #E5D9D2; color: #756B65; font-size: 12px;
            padding: 8px 16px; border-radius: 6px; border: none;
        }
        QPushButton:hover { background: #DDD0C8; color: #2E2A27; }
        QPushButton:disabled { background: #F1ECE8; color: #C9C0BB; }
    """
