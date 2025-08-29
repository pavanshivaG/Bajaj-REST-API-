@echo off
echo 🚀 BAJAJ REST API Quick Start
echo ==============================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install dependencies
echo 📦 Installing dependencies...
npm install

REM Start the server in background
echo 🚀 Starting the server...
start /B npm start

REM Wait for server to start
echo ⏳ Waiting for server to start...
timeout /t 3 /nobreak >nul

REM Test the API
echo 🧪 Testing the API...
node test.js

REM Stop the server (find and kill node process)
echo 🛑 Stopping the server...
taskkill /f /im node.exe >nul 2>&1

echo.
echo ✅ Quick start completed!
echo 📝 To run the server manually: npm start
echo 📝 To test the API: node test.js
echo 📝 To deploy: Follow instructions in deploy.md
pause
