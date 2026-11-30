# AUREON — perbaikan server dan chatbot

## Yang diperbaiki
- Bug penting diperbaiki: pesan error sebelumnya sempat dihapus saat render ulang sehingga chat tampak diam; sekarang error tersimpan dan tampil di percakapan.
- Chatbot tidak lagi memakai parser SSE yang berpotensi mengabaikan potongan jawaban; frontend menerima JSON utuh dan menampilkan pesan error provider secara eksplisit.
- Renderer Markdown/LaTeX melindungi kode dan rumus sebelum formatting, mendukung empat bentuk delimiter LaTeX, dan memiliki fallback saat KaTeX tidak tersedia.
- Jika halaman dibuka melalui `file://`, chatbot menampilkan instruksi yang tepat untuk menjalankan server, bukan error fetch yang membingungkan.
- Server sekarang membaca file `.env` otomatis, jadi tidak perlu mengetik API key ke terminal setiap kali membuka terminal baru.
- Konfigurasi `.env` mempertahankan prioritas environment variable yang sudah tersedia.
- Disediakan `SETUP_AI.bat` untuk membuat/mengedit konfigurasi dan `START_AUREON.bat` untuk menjalankan server dengan benar di Windows.
- Log startup memberi status AI, model, alamat server, dan petunjuk agar terminal tidak ditutup.
- Pesan error provider dibuat lebih mudah dipahami; detail error provider ditampilkan jika tersedia.
- System prompt chatbot diperkuat untuk matematika, pengetahuan umum, konteks, jawaban nonkosong, dan kejujuran tentang akses web.
- Validasi request, batas ukuran, rate limit, timeout, MIME type, dan pemeriksaan jalur file diperketat.
- API key tidak disertakan dalam ZIP; `.env` masuk `.gitignore`.

## Pengujian lokal
- `node --check server.js`: lulus.
- `node --check js/chat.js`: lulus.
- GET `/`: HTTP 200.
- GET `/api/health`: HTTP 200.
- POST `/api/chat` tanpa key: HTTP 503 dengan pesan konfigurasi yang jelas (sesuai harapan).
- POST `/api/chat` dengan mock OpenAI-compatible provider: jawaban JSON berhasil diteruskan ke frontend.
- Server dan frontend tidak menggunakan API key di browser; key hanya dibaca backend dari `.env`/environment.
