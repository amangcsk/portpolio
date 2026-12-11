@echo off
cd /d "%~dp0"
echo Scanning folders... please wait.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0update-portfolio.ps1"
echo.
echo Making storybook covers...
where python >nul 2>nul
if errorlevel 1 (
  echo [skip] Python not found - covers were not made.
) else (
  python "%~dp0make-covers.py" || echo [skip] Cover step failed - is Pillow installed? ^(pip install pillow^)
)
echo.
pause
