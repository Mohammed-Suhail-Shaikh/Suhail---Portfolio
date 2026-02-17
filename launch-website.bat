@echo off
echo ========================================
echo    Launching Portfolio Website
echo ========================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d "%~dp0backend" && npm start"

echo Waiting 10 seconds for backend to start...
timeout /t 10 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d "%~dp0frontend" && npm start"

echo.
echo ========================================
echo    Launch Complete!
echo ========================================
echo.
echo Your website will be available at:
echo - Local: http://localhost:3000
echo - Public: https://fb1481079e92.ngrok-free.app
echo.
echo Keep all terminal windows open!
echo.
pause
