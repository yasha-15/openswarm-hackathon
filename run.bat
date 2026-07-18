@echo off
echo ===================================================
echo   Echo (AI Meeting Secretary) — Startup Launcher
echo ===================================================
echo.

:: Check for virtual environment
if not exist .venv (
    echo [ERROR] Virtual environment (.venv) not found!
    echo Please set up the environment first.
    pause
    exit /b
)

:: Start FastAPI Backend Server
echo [1/2] Starting FastAPI multi-agent backend server...
start /B .venv\Scripts\python -m uvicorn server:app --host 127.0.0.1 --port 8000
timeout /t 3 >nul

:: Start Frontend Server (Python built-in http.server)
echo [2/2] Starting frontend web server on port 5500...
start http://localhost:5500/index.html
.venv\Scripts\python -m http.server 5500

pause
