@echo off
title Word Climb - keep this window open
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Word Climb needs Node.js, a free program. It is not installed on this computer.
  echo   1. Go to https://nodejs.org and download the LTS version for Windows.
  echo   2. Install it ^(click Next until it finishes^).
  echo   3. Double-click this Start file again.
  echo.
  pause
  exit /b
)
for /f "tokens=1 delims=." %%v in ('node -p "process.versions.node"') do set NODEMAJOR=%%v
if %NODEMAJOR% LSS 18 (
  echo.
  echo   This computer has an old Node.js. Word Climb needs version 18 or newer.
  echo   Download the LTS version from https://nodejs.org, install it, then start again.
  echo.
  pause
  exit /b
)
node server.js
echo.
echo Word Climb has stopped.
pause
