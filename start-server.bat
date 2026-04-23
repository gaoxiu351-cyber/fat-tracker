@echo off
chcp 65001 >nul
echo ==========================================
echo    Fat-Tracker 启动脚本
echo ==========================================
echo.

echo [1/2] 启动本地服务器...
start "Local Server" cmd /k "cd /d C:\Users\Administrator\.qclaw\workspace-agent-09d55e8a\fat-tracker && npx serve . -p 3000"

timeout /t 3 /nobreak >nul

echo [2/2] 启动 Cloudflare 隧道...
echo.
echo 等待隧道创建，请稍候...
"C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:3000 --no-autoupdate

echo.
echo ==========================================
echo 按任意键关闭...
pause >nul
