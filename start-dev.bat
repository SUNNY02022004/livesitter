@echo off
echo Starting Livesitter Development Environment...
echo.

echo [1/3] Starting MongoDB (if not already running)...
REM Check if MongoDB is running, start if needed
tasklist /fi "imagename eq mongod.exe" 2>NUL | find /i "mongod.exe" >NUL
if errorlevel 1 (
    echo MongoDB not running, attempting to start...
    start "MongoDB" mongod
    timeout /t 3
) else (
    echo MongoDB already running.
)

echo.
echo [2/3] Starting Flask Backend...
cd backend
start "Flask Backend" cmd /k "venv\Scripts\activate && python app.py"

echo.
echo [3/3] Starting React Frontend...
cd ..\frontend
start "React Frontend" cmd /k "npm start"

echo.
echo Development environment started!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
