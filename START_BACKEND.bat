@echo off
REM Quick Start Script for AapkiZameen Backend
REM This script will help you set up and run the backend server

setlocal enabledelayedexpansion

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     AapkiZameen Backend Quick Start Script                 ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed!
    echo Please install Node.js which includes npm
    pause
    exit /b 1
)

echo ✅ npm found: 
npm --version
echo.

REM Navigate to backend folder
if not exist "backend" (
    echo ❌ Backend folder not found!
    echo Make sure you're running this script from the project root directory
    pause
    exit /b 1
)

cd backend
echo ✅ Navigated to backend folder
echo.

REM Check if .env file exists
if not exist ".env" (
    echo ⚠️  .env file not found!
    echo Creating .env from .env.example...
    copy .env.example .env
    echo.
    echo 📝 IMPORTANT: Edit backend\.env with your email credentials!
    echo.
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ Failed to install dependencies
        pause
        exit /b 1
    )
    echo ✅ Dependencies installed successfully
    echo.
) else (
    echo ✅ Dependencies already installed
    echo.
)

REM Display instructions
echo ╔════════════════════════════════════════════════════════════╗
echo ║            Setup Instructions                              ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 1️⃣  CONFIGURE EMAIL (REQUIRED)
echo    - Edit backend\.env with your email credentials
echo    - Gmail users: Use App Password (not regular password)
echo    - See BACKEND_SETUP_GUIDE.md for detailed instructions
echo.
echo 2️⃣  START THE SERVER
echo    npm run dev     (development mode with auto-reload)
echo    npm start       (production mode)
echo.
echo 3️⃣  TEST THE SERVER
echo    Open browser: http://localhost:5000/api/health
echo    Should see: {"status":"Server is running"...}
echo.
echo 4️⃣  SERVE FRONTEND
echo    From public folder: python -m http.server 5000
echo    Or use any other local server
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║            Starting Backend Server...                      ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Start the development server
call npm run dev

pause
