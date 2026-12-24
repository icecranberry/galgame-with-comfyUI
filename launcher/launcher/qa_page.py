"""
Q&A 页面 —— 常见问题与解答。
"""
from PySide6.QtWidgets import (
    QWidget,
    QVBoxLayout,
    QLabel,
)
from PySide6.QtCore import Qt
from .page_scroll import page_scroll_area


QA_DATA = [
    {
        "q": "安装绘图环境，还需要单独下载模型吗？",
        "a": (
            "不用。安装包里已经有 Anima 模型及配套文件（约 7.71 GiB）。"
            "第一次安装软件和画图引擎需要联网。引擎启动后，安装助手会自动导入模型并填好地址。"
        ),
    },
    {
        "q": "出图慢，卡顿怎么办？",
        "a": (
            "显存 ≤ 8G 可以考虑ComfyUI启动器高级选项页面打开使用共享显存，"
            "内存 ≥ 32G 可以打开智能显存优化"
        ),
    },
    {
        "q": "ComfyUI 跑图的时候卡到晃鼠标都卡怎么办？",
        "a": (
            "主包也不知道为什么，主包也会偶发，但是等它一分钟关闭再启动 ComfyUI 就好了，"
            "正常来说系统自动调度，一边跑图一边打游戏都没事"
        ),
    },
    {
        "q": "ComfyUI 出图失败怎么办？",
        "a": (
            "在网页「系统参数」中查看「当前工作流」，把 workflow 目录中对应的 JSON 文件拖入 ComfyUI，"
            "点击运行，查看报错的节点和缺少的模型。"
        ),
    },
    {
        "q": "主包主包我有鬼点子怎么办？",
        "a": (
            '欢迎来 B 站 @琪猫猫来了全秒了，'
            '<a href="https://www.bilibili.com/video/BV1uH7q6vEQ9/"'
            ' style="color: #E07B6C; text-decoration: none;">'
            '我好像让纸片人「活」过来了【邻舍.EXE】</a>'
            '视频底下畅所欲言'
        ),
    },
]


class QAPage(QWidget):
    """Q&A 页面。"""

    def __init__(self, parent=None):
        super().__init__(parent)
        self._setup_ui()

    def _setup_ui(self):
        self.setStyleSheet("background: #F7F3F0;")

        outer = QVBoxLayout(self)
        outer.setContentsMargins(0, 0, 0, 0)

        scroll = page_scroll_area()

        container = QWidget()
        container.setStyleSheet("background: transparent;")
        layout = QVBoxLayout(container)
        layout.setContentsMargins(24, 44, 24, 24)
        layout.setSpacing(20)

        # 标题
        title = QLabel("常见问题 · Q&A")
        title.setStyleSheet("color: #2E2A27; font-size: 18px; font-weight: bold;")
        layout.addWidget(title)

        for item in QA_DATA:
            # Q — 主题色
            q_label = QLabel(f"Q：{item['q']}")
            q_label.setWordWrap(True)
            q_label.setStyleSheet(
                "color: #E07B6C; font-size: 14px; font-weight: bold;"
            )
            layout.addWidget(q_label)

            # A — 次文字色
            a_label = QLabel(f"A：{item['a']}")
            a_label.setWordWrap(True)
            a_label.setTextFormat(Qt.RichText)
            a_label.setOpenExternalLinks(True)
            a_label.setStyleSheet(
                "color: #756B65; font-size: 13px; line-height: 1.6;"
            )
            layout.addWidget(a_label)

        layout.addStretch()
        scroll.setWidget(container)
        outer.addWidget(scroll)
