@echo off
echo Starting Backend...
cd backend
start cmd /k "npm run dev"

timeout /t 3 >nul

echo Starting Frontend...
cd ../frontend
start cmd /k "npm run dev"

timeout /t 3 >nul

echo Opening browser...
start http://localhost:5173