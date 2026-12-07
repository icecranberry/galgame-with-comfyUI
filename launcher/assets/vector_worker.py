"""运行向量服务，并在启动器关闭子进程输入管道时正常退出。"""
import os
import sys
from threading import Thread

import uvicorn


def main(port: int):
    # 工作目录由启动器设为 vector-service，兼容发布包使用的内嵌 Python。
    sys.path.insert(0, ".")
    from server import app

    server = uvicorn.Server(uvicorn.Config(
        app, host="0.0.0.0", port=port, access_log=False, timeout_graceful_shutdown=15,
    ))

    def stop_when_launcher_closes_pipe():
        # 避免后台读取持有 sys.stdin 的缓冲锁，影响服务库检查终端状态。
        while os.read(sys.stdin.fileno(), 4096):
            pass
        server.should_exit = True

    Thread(target=stop_when_launcher_closes_pipe, daemon=True).start()
    server.run()


if __name__ == "__main__":
    main(int(sys.argv[1]))
