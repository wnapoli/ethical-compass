@echo off
echo Starting Ethical Compass...

cd /d "%~dp0"
if not exist node_modules (
    echo Installing dependencies (first run only)...
    call npm install
)

echo.
echo Opening http://localhost:5175
echo Close this window to stop the app.
echo.

call npm run dev
