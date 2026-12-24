"""短时文件和子进程查询。工作线程只返回值，完成回调在界面线程执行。"""
from PySide6.QtCore import QThread, Slot


class BackgroundTask(QThread):
    def __init__(self, parent, work, done):
        super().__init__(parent)
        self.work = work
        self.done = done
        self.result = None
        self.error = ""
        self.finished.connect(self._deliver)

    def run(self):
        try:
            self.result = self.work()
        except Exception as exc:
            self.error = str(exc) or type(exc).__name__

    @Slot()
    def _deliver(self):
        self.deleteLater()
        self.done(self.result, self.error)
