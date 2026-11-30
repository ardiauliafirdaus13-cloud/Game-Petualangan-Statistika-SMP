@echo off
cd /d "%~dp0"
if not exist ".env" (
  echo File .env belum ada.
  echo Jalankan SETUP_AI.bat satu kali, isi API key, simpan, lalu jalankan lagi.
  pause
  exit /b 1
)
echo Menjalankan AUREON Academy...
echo Setelah muncul alamat localhost, biarkan jendela ini terbuka.
echo Tekan Ctrl+C untuk menghentikan server.
echo.
node server.js
if errorlevel 1 (
  echo.
  echo Server gagal berjalan. Baca pesan error di atas.
  pause
)
