@echo off
title Start Development Server (LOCALHOST ONLY)
color 0A

:: Check if node_modules exists
if exist node_modules (
    echo =====================================
    echo    DEPENDENCIES FOUND - SKIPPING
    echo =====================================
    goto START_SERVER
)

echo =====================================
echo      INSTALLING DEPENDENCIES
echo =====================================
echo.

call npm install --legacy-peer-deps --no-audit --no-fund

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed!
    pause
    exit /b
)

:START_SERVER
echo.
echo =====================================
echo     STARTING LOCALHOST SERVER
echo =====================================
echo.
echo URL: http://localhost:5173
echo.

:: Force Vite to localhost only
call npm run dev -- --host localhost

pause