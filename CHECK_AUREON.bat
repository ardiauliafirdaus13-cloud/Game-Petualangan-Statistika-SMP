@echo off
cd /d "%~dp0"
echo ================================
echo AUREON Academy - pemeriksaan
echo ================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terdeteksi. Instal Node.js lalu coba lagi.
  pause
  exit /b 1
)
node -v
echo.
if exist ".env" (
  echo File .env ditemukan.
) else (
  echo File .env belum ada. Jalankan SETUP_AI.bat.
)
echo.
powershell -NoProfile -Command "try { $r=Invoke-WebRequest 'http://127.0.0.1:3000/api/health' -UseBasicParsing -TimeoutSec 3; Write-Host 'Server aktif:' $r.StatusCode; Write-Host $r.Content } catch { Write-Host 'Server belum aktif di port 3000. Jalankan START_AUREON.bat.' }"
echo.
pause
