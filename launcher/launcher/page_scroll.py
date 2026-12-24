"""设置和帮助页共用的滚动区域。"""
from PySide6.QtWidgets import QScrollArea


def page_scroll_area():
    scroll = QScrollArea()
    scroll.setWidgetResizable(True)
    scroll.setStyleSheet("""
        QScrollArea { background: transparent; border: none; }
        QScrollBar:vertical { background: #F1ECE8; width: 6px; margin: 0; }
        QScrollBar::handle:vertical {
            background: #C9C0BB;
            border-radius: 3px;
            min-height: 30px;
        }
        QScrollBar::handle:vertical:hover { background: #B0A8A3; }
        QScrollBar::add-line:vertical, QScrollBar::sub-line:vertical { height: 0; }
    """)
    return scroll
