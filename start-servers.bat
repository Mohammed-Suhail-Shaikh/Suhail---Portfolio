@echo off
echo ========================================
echo    Starting Portfolio Servers
echo ========================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d "%~dp0backend" && npm start"

echo Waiting 15 seconds for backend to start...
timeout /t 15 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d "%~dp0frontend" && npm start"

echo.
echo ========================================
echo    Servers Starting...
echo ========================================
echo.
echo Please wait for both servers to fully start.
echo.
echo You should see:
echo - Backend: "Server running on port 5000"
echo - Frontend: "Local: http://localhost:3000"
echo.
echo Once both are running, your ngrok URL will work!
echo.
pause
