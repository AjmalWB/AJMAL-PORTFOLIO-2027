@echo off
rem Double-click after adding photos / posters / videos. Optimises them and updates the website.
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is needed once to run this tool. Install the LTS version from https://nodejs.org and run this again.
  pause & exit /b 1
)
if not exist node_modules\sharp (
  echo Installing image tools ^(one time, needs internet^)...
  call npm install --no-audit --no-fund
)
node tools\update-assets.js
echo.
pause
