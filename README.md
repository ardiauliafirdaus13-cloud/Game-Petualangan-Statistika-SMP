# AUREON Academy — Statistika SMP: The Golden Trials

Website pembelajaran statistika interaktif dengan tema hitam-merah-emas, materi, latihan, game, lab simulator, profil/sertifikat, musik, transisi, dan Aureon AI.

## Menjalankan website di Windows (cara paling mudah)

1. Ekstrak ZIP ke folder biasa (jangan jalankan langsung dari ZIP).
2. Pastikan Node.js sudah terpasang (`node -v`). Node 18+ dibutuhkan; Node 20+ direkomendasikan.
3. Klik dua kali `SETUP_AI.bat` satu kali. File `.env` akan dibuat dan terbuka di Notepad.
4. Isi `AI_API_KEY` dengan API key yang baru dan masih aktif. Simpan file lalu tutup Notepad.
5. Klik dua kali `START_AUREON.bat`.
6. Tunggu sampai terminal menampilkan `AUREON Academy aktif: http://127.0.0.1:3000`.
7. Biarkan terminal tetap terbuka. Buka browser ke **http://127.0.0.1:3000**.
8. Untuk menghentikan server, fokuskan terminal lalu tekan `Ctrl+C`.

**Jangan buka `index.html` memakai Live Server saat ingin menggunakan chatbot.** Chatbot mengirim request ke backend Node.js `/api/chat`; Live Server tidak menjalankan backend itu.

## Jika website tidak terbuka

- Pastikan jendela `START_AUREON.bat` masih terbuka dan belum kembali ke prompt.
- Buka `http://127.0.0.1:3000/api/health`. Respons `ok: true` berarti server merespons. `configured: false` berarti file `.env` belum berisi API key.
- Jika terminal menyebut port 3000 sedang dipakai, tutup server AUREON lain atau ubah `PORT` di `.env` dan alamat browser sesuai port itu.
- Jika status server hidup tetapi chat gagal, baca pesan error yang tampil di chatbot; periksa API key, kuota, model, dan koneksi internet. Jika chatbot menunjukkan jawaban kosong, versi ini menampilkan error provider secara eksplisit agar masalahnya bisa ditelusuri.

## Konfigurasi AI

Proyek ini menggunakan endpoint OpenAI-compatible. Konfigurasi contoh saat ini diarahkan ke Gemini:

```env
AI_API_KEY=API_KEY_BARU_ANDA
AI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
AI_MODEL=gemini-2.5-flash
PORT=3000
HOST=127.0.0.1
```

Server membaca `.env` secara otomatis (tanpa package tambahan). Environment variable Windows yang sudah diatur tetap memiliki prioritas. API key hanya digunakan di backend dan tidak dikirim ke JavaScript frontend.

## Keamanan

File `.env` tidak disertakan dalam ZIP untuk mencegah kebocoran key. Buat dengan `SETUP_AI.bat`. Jangan unggah `.env`, jangan menaruh API key di `js/chat.js` atau `index.html`, dan segera revoke/rotate key jika pernah dibagikan.

## Fitur dan struktur

Fitur lama dipertahankan: materi statistika, latihan, game Golden Trials, simulator, login lokal, progres, musik, UI, dan transisi. Chatbot memiliki chat history lokal, upload gambar, copy/regenerate/edit, feedback, export, dan endpoint AI backend. Respons AI menggunakan JSON non-stream agar kompatibel dengan lebih banyak provider OpenAI-compatible dan tidak gagal karena parser SSE.

Script frontend pada `index.html` harus tetap dalam urutan aslinya. File `server.js` menyajikan website dan mem-proxy AI; `js/chat.js` adalah UI chatbot.

## Tampilan rumus

Chatbot mendukung rumus LaTeX dengan delimiter `\(...\)`, `$...$`, `\[...\]`, atau `$$...$$`. Rumus display sebaiknya ditulis dalam `$$...$$` agar tampil di baris tersendiri. KaTeX dimuat dari CDN; koneksi internet diperlukan agar rendering visual KaTeX tersedia. Jika CDN tidak dapat dimuat, rumus ditampilkan sebagai teks fallback yang tetap terbaca.

## Batasan saat ini

- Tidak ada web search langsung pada chatbot.
- Chat history tersimpan di localStorage browser, bukan sinkron antarperangkat.
- Upload gambar bergantung pada dukungan vision dari model/provider yang dipilih.
- API provider dapat membutuhkan kuota/billing dan konfigurasi yang valid.
