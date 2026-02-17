@echo off
echo ========================================
echo    Installing Ngrok for Website Sharing
echo ========================================
echo.

echo Creating ngrok directory...
if not exist "C:\ngrok" mkdir "C:\ngrok"

echo Downloading ngrok...
powershell -Command "Invoke-WebRequest -Uri 'https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip' -OutFile 'C:\ngrok\ngrok.zip'"

echo Extracting ngrok...
powershell -Command "Expand-Archive -Path 'C:\ngrok\ngrok.zip' -DestinationPath 'C:\ngrok' -Force"

echo Cleaning up...
del "C:\ngrok\ngrok.zip"

echo Adding ngrok to PATH...
setx PATH "%PATH%;C:\ngrok" /M

echo.
echo ========================================
echo    Ngrok Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Close and reopen your terminal
echo 2. Run: ngrok version (to test)
echo 3. Run: ngrok http 3000 (to share)
echo.
echo Press any key to continue...
pause >nul
