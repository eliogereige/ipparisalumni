@echo off
REM Double-click to run a security-checked local preview and open your browser.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-preview.ps1"
if errorlevel 1 (
  echo.
  echo Preview failed. See messages above.
  pause
)
