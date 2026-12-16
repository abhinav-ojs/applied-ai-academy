@echo off
cd /d "%~dp0"
echo Starting Applied AI Academy at http://localhost:8000
start "Applied AI Academy server" /min cmd /c "py -m http.server 8000"
timeout /t 2 >nul
start "" http://localhost:8000
