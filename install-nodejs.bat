@echo off
echo ========================================
echo    Node.js Installation Helper
echo ========================================
echo.
echo This script will help you install Node.js
echo.
echo Step 1: Downloading Node.js installer...
echo Please wait while we download the installer...
echo.

REM Download Node.js LTS installer
powershell -Command "& {Invoke-WebRequest -Uri 'https://nodejs.org/dist/v20.11.0/node-v20.11.0-x64.msi' -OutFile 'nodejs-installer.msi'}"

if exist "nodejs-installer.msi" (
    echo.
    echo Step 2: Installing Node.js...
    echo The installer will now open. Please follow the installation wizard.
    echo.
    start /wait nodejs-installer.msi
    
    echo.
    echo Step 3: Verifying installation...
    echo.
    
    REM Refresh environment variables
    call refreshenv 2>nul
    
    REM Check if Node.js is installed
    node --version >nul 2>&1
    if %errorlevel% equ 0 (
        echo ✅ Node.js installed successfully!
        echo.
        echo Step 4: Installing project dependencies...
        echo.
        cd "Suhail Portfolio Website\frontend"
        npm install
        echo.
        echo Step 5: Starting the development server...
        echo.
        npm start
    ) else (
        echo ❌ Node.js installation failed or needs restart
        echo Please restart your computer and try again
    )
) else (
    echo ❌ Failed to download Node.js installer
    echo Please check your internet connection and try again
)

echo.
echo ========================================
echo Installation process completed!
echo ========================================
pause
