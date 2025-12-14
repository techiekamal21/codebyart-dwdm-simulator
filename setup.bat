@echo off
echo ========================================
echo DWDM Network Simulator - Setup Script
echo ========================================
echo.

echo Installing dependencies...
call npm install

echo.
echo Setup complete!
echo.
echo Next steps:
echo 1. Copy .env.example to .env.local
echo 2. Add your Gemini API key to .env.local
echo 3. Run 'npm run dev' to start the development server
echo.
pause
