@echo off
title Zerodha Clone
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install it from nodejs.org and try again.
  pause
  exit /b 1
)
if not exist backend\node_modules\.installed (
  echo First run: installing backend packages...
  cd backend
  call npm ci --omit=dev --no-audit --no-fund
  if errorlevel 1 goto failed
  echo ok> node_modules\.installed
  cd ..
)
for %%D in (frontend dashboard) do (
  if not exist %%D\build\index.html (
    echo First run: building %%D, this can take a few minutes...
    cd %%D
    call npm ci --no-audit --no-fund
    if errorlevel 1 goto failed
    call npm run build
    if errorlevel 1 goto failed
    cd ..
  )
)
cd backend
node local.js
pause
exit /b 0

:failed
echo Setup failed. Check the error above and your internet connection, then try again.
pause
exit /b 1
