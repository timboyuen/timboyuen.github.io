@echo off
REM Start the timboyuen.com preview server (Windows). Double-click this file.
REM Opens http://localhost:4321 in your browser. Close this window (or press Ctrl+C) to stop.
cd /d "%~dp0"
title timboyuen.com - local preview

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get the LTS version from https://nodejs.org and run this again.
  pause
  exit /b 1
)

if not exist node_modules (
  echo First run: installing packages, this takes a minute...
  call npm install
  if errorlevel 1 ( echo npm install failed. & pause & exit /b 1 )
)

echo.
echo  Starting preview at http://localhost:4321  (Ctrl+C to stop)
echo  Edit files in src\ and the page reloads. New pictures in media\: restart this.
echo.
call npm run dev -- --open
pause
