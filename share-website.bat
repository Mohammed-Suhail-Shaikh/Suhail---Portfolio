@echo off
echo ========================================
echo    Portfolio Website Sharing Script
echo ========================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d "%~dp0backend" && npm start"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d "%~dp0frontend" && npm start"

echo Waiting for frontend to start...
timeout /t 10 /nobreak >nul

echo.
echo ========================================
echo    Servers Started Successfully!
echo ========================================
echo.
echo To share your website:
echo 1. Install ngrok from https://ngrok.com
echo 2. Run: ngrok http 3000
echo 3. Share the https://xxx.ngrok.io URL
echo.
echo Press any key to open ngrok website...
pause >nul
start https://ngrok.com/download

echo.
echo Script completed! Your servers are running.
echo Keep these terminal windows open while sharing.
pause
