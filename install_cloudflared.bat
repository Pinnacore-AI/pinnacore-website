@echo off
echo Installing Cloudflare Tunnel Service...
cloudflared.exe service install eyJhIjoiNzYwYTM1YzFmMTdjZWRiNjdlMmQ2MmMxZDA3ZmUyNjEiLCJ0IjoiOWE3MzBjYTEtZTVhNi00YTA5LTkxMzktNzBkY2FkNWExMzFhIiwicyI6Ik5qTTNZVE5oTm1ZdE9XRTFOUzAwWXprMExUaGlZamt0TlRFME5tWTJOV1ppTjJJeSJ9
if %errorlevel% neq 0 (
    echo.
    echo Installation failed. Please ensure you are running this script as Administrator.
) else (
    echo.
    echo Installation successful.
)
pause
firebase login 
firebase init
firebase deploy
Nvm use 16
Node --version
Nvm use 14
Node --version
Nvm install 12
Node --version
Npm install -g firebase-tools
