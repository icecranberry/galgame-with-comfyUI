@echo off
chcp 65001 >nul
echo ========================================
echo   邻舍.EXE 打包脚本
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 安装依赖...
pip install PySide6 psutil "pyinstaller>=6.1"
if %errorlevel% neq 0 (
    echo [ERROR] 依赖安装失败
    exit /b 1
)

echo.
echo [2/3] PyInstaller 打包...
python build_launcher.py

if %errorlevel% neq 0 (
    echo [ERROR] 打包失败
    exit /b 1
)

echo.
echo [3/3] 复制启动器和依赖到项目根目录...
python build_launcher.py --install-to ".."
if %errorlevel% neq 0 (
    echo [ERROR] 复制失败
    exit /b 1
)
echo.
echo ========================================
echo   打包完成!
echo   输出: ..\邻舍.EXE.exe
echo ========================================
pause
