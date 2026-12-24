"""同一安装目录只允许一个进程持有配置和服务。"""
import ctypes
import hashlib
import os
import sys
import time

from PySide6.QtCore import QLockFile, QStandardPaths
from PySide6.QtNetwork import QLocalServer, QLocalSocket


class SingleInstance:
    def __init__(self, root):
        path = os.path.normcase(os.path.realpath(root))
        self._name = "Linshe-" + hashlib.sha256(os.fsencode(path)).hexdigest()[:32]
        temp = QStandardPaths.writableLocation(QStandardPaths.TempLocation)
        self._lock = QLockFile(os.path.join(temp, self._name + ".lock"))
        self._lock.setStaleLockTime(0)  # 按 PID 判断失效，不能按运行时长判断。
        self._server = QLocalServer()
        self._server.setSocketOptions(QLocalServer.UserAccessOption)

    def acquire(self):
        # Windows 命名管道允许多个监听者，用文件锁决定唯一服务端。
        for _ in range(20):
            if self._lock.tryLock(0):
                if sys.platform != "win32":
                    QLocalServer.removeServer(self._name)
                if not self._server.listen(self._name):
                    raise RuntimeError(self._server.errorString())
                return True
            if self._lock.error() != QLockFile.LockFailedError:
                raise RuntimeError("无法创建启动器实例锁，请检查临时目录权限。")
            sock = QLocalSocket()
            if sys.platform == "win32":
                info = self._lock.getLockInfo()
                pid = info[0] if info else 0
                if type(pid) is int and pid > 0:
                    ctypes.windll.user32.AllowSetForegroundWindow(pid)
            sock.connectToServer(self._name)
            if sock.waitForConnected(100):
                sock.disconnectFromServer()
                return False
            time.sleep(0.05)
        raise RuntimeError("此目录的启动器正在启动或退出，请稍后再试。")

    def attach(self, window):
        def activate():
            while self._server.hasPendingConnections():
                self._server.nextPendingConnection().deleteLater()
            window.show_main_window()

        self._server.newConnection.connect(activate)
        if self._server.hasPendingConnections():
            activate()

    def release(self):
        self._server.close()
        self._lock.unlock()
