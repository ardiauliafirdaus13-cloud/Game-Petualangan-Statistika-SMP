@echo off
cd /d "%~dp0"
if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo File .env dibuat dari .env.example.
) else (
  echo File .env sudah ada; tidak ditimpa.
)
echo.
echo Buka .env dan isi AI_API_KEY dengan API key BARU yang sudah dirotasi.
echo Jangan kirim atau unggah file .env ke siapa pun.
notepad .env
