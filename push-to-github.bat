@echo off
echo ========================================
echo Push to GitHub
echo ========================================
echo.

echo Current status:
git status

echo.
set /p commit_msg="Enter commit message: "

echo.
echo Adding files...
git add .

echo Committing changes...
git commit -m "%commit_msg%"

echo Pushing to GitHub...
git push

echo.
echo Done! Your changes have been pushed to GitHub.
echo The site will automatically deploy in a few minutes.
echo.
pause
