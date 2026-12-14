@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo 需要先安装 Node.js 才能让灵识接上本地模型：https://nodejs.org
  echo 也可以直接双击 index.html 游玩，灵识会使用本地对白。
  pause
  exit /b 1
)
node "serve.mjs"
pause
