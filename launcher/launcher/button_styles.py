"""启动器标题栏、设置页和关闭选择框共用的按钮样式。"""


def secondary_btn_style() -> str:
    return """
        QPushButton {
            background: #E5D9D2; color: #756B65; font-size: 12px;
            padding: 8px 14px; border-radius: 6px; border: none;
        }
        QPushButton:hover { background: #DDD0C8; color: #2E2A27; }
    """


def primary_btn_style() -> str:
    return """
        QPushButton {
            background: #E07B6C; color: #FCFAF8; font-size: 12px;
            font-weight: bold; padding: 8px 18px; border-radius: 6px; border: none;
        }
        QPushButton:hover { background: #D96D5D; }
        QPushButton:pressed { background: #C95F4F; }
    """


def title_btn_style() -> str:
    return """
        QPushButton {
            background: transparent;
            color: #756B65;
            font-size: 14px;
            font-weight: bold;
            border: none;
            border-radius: 4px;
            padding: 4px 8px;
        }
        QPushButton:hover {
            background: rgba(224,123,108,0.12);
            color: #E07B6C;
        }
    """
