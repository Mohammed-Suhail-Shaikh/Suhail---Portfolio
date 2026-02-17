@echo off
echo ========================================
echo    Testing Ngrok Installation
echo ========================================
echo.

echo Checking if ngrok exists in C:\ngrok...
if exist "C:\ngrok\ngrok.exe" (
    echo Ngrok found! Testing direct execution...
    echo.
    echo Running: C:\ngrok\ngrok.exe version
    C:\ngrok\ngrok.exe version
    echo.
    echo If you see version info above, ngrok is working!
    echo.
    echo To share your website, run:
    echo C:\ngrok\ngrok.exe http 3000
    echo.
) else (
    echo Ngrok not found in C:\ngrok
    echo Please download and extract ngrok first
    echo.
    echo Download from: https://ngrok.com/download
    echo Extract to: C:\ngrok
)

echo.
echo Press any key to continue...
pause >nul
