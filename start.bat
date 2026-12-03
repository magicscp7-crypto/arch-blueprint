@echo off
setlocal
title Arch Lab - Byte-Sized Architecture (CSE341)
pushd "%~dp0"

echo ==================================================
echo   Arch Lab - Byte-Sized Architecture (CSE341)
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found. Please install Node.js from https://nodejs.org/
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\vite\bin\vite.js" (
  echo [1/2] Installing dependencies via npm install...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    echo.
    pause
    exit /b 1
  )
)

echo [INFO] Starting local server and opening browser...
echo [INFO] Keep this window open while studying. Press Ctrl+C to stop.
echo.

node "node_modules\vite\bin\vite.js" --port 5173 --open

echo.
echo [INFO] Server stopped.
pause
popd
