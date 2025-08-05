@echo off
echo Starting local server for Birthday Post Maker...
echo.
echo This will start a local web server on port 8000
echo Open your browser and go to: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Starting Python HTTP server...
    python -m http.server 8000
) else (
    REM Check if Node.js is available
    node --version >nul 2>&1
    if %errorlevel% == 0 (
        echo Starting Node.js HTTP server...
        npx http-server -p 8000
    ) else (
        echo Neither Python nor Node.js found.
        echo Please install Python or Node.js to run a local server.
        echo.
        echo Alternative: Use VS Code Live Server extension
        pause
    )
)
