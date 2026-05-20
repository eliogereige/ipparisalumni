@echo off
REM Dev server (hot reload) with security preflight — opens http://localhost:3000
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-preview.ps1" -Dev
if errorlevel 1 (
  echo.
  echo Dev preview failed. See messages above.
  pause
)
