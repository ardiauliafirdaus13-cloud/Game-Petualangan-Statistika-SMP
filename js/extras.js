/* AUREON Academy - Fitur tambahan
   Progres baca, kartu hafalan, lencana, catatan pribadi,
 peta aktivitas 12 minggu, sertifikat premium, pintasan keyboard */

(function () {
    const X = window.__SPX; if (!X) return;
    const $ = (q, r) => (r || document).querySelector(q);
    const $$ = (q, r) => [...(r || document).querySelectorAll(q)];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
    const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const ds = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const DK = 'statistikaSmpDays', NK = 'statistikaSmpNotes', CK = 'statistikaSmpCards';

    /* ===== 1. Progres baca (garis hijau tipis di atas layar) ===== */
    const bar = document.createElement('div'); bar.id = 'readBar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    function upd() { const h = document.documentElement, m = h.scrollHeight - h.clientHeight; bar.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, h.scrollTop / m) : 0) + ')'; }
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);

    /* ===== 2. Kartu hafalan (flashcard 3D) ===== */
    const CARDS = [
        ['Statistika', 'Ilmu yang mempelajari cara mengumpulkan, menyusun, menyajikan, dan menarik kesimpulan dari data.'],
        ['Data', 'Kumpulan keterangan atau fakta hasil pengamatan.'],
        ['Datum', 'Satu fakta tunggal dari sekumpulan data.'],
        ['Data kuantitatif', 'Data berupa angka atau ukuran, misalnya nilai ulangan, berat badan, dan jumlah siswa.'],
        ['Data kualitatif', 'Data berupa kategori atau sifat, misalnya warna favorit atau jenis olahraga.'],
        ['Populasi', 'Keseluruhan objek yang menjadi sasaran penelitian.'],
        ['Sampel', 'Sebagian anggota populasi yang diteliti dan mewakili populasinya.'],
        ['Mean (rata-rata)', 'Jumlah seluruh data dibagi banyaknya data.'],
        ['Median', 'Nilai tengah data setelah diurutkan dari yang terkecil.'],
        ['Modus', 'Data yang paling sering muncul atau berfrekuensi tertinggi.'],
        ['Jangkauan (range)', 'Selisih antara data terbesar dan data terkecil.'],
        ['Kuartil', 'Nilai yang membagi data terurut menjadi empat bagian sama banyak: Q1, Q2 (median), dan Q3.'],
        ['IQR', 'Jangkauan interkuartil, yaitu Q3 dikurangi Q1. Menunjukkan sebaran separuh data di tengah.'],
        ['Pencilan (outlier)', 'Data yang nilainya terlalu jauh dari sebagian besar data lainnya.'],
        ['Sudut juring', 'Sudut pada diagram lingkaran: frekuensi dibagi total, lalu dikali 360 derajat.']
    ];
    let cm = jget(CK, {}), order = [], pos = 0;
    const mastered = () => CARDS.filter((_, i) => cm[i]).length;
    const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    function deck() { const all = CARDS.map((_, i) => i), left = all.filter(i => !cm[i]); order = shuf(left.length ? left : all); pos = 0; }

    const fcm = document.createElement('div'); fcm.id = 'fcm'; fcm.className = 'fcm off'; fcm.setAttribute('role', 'dialog'); fcm.setAttribute('aria-modal', 'true'); fcm.setAttribute('aria-label', 'Kartu hafalan istilah');
    fcm.innerHTML = '<div class="fcm-box"><div class="fcm-h"><div><b>Kartu Hafalan</b><small id="fcCount"></small></div><button type="button" data-fc="close" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></div>' +
        '<div class="fcm-bar"><i id="fcBar"></i></div><div id="fcBody"></div><div class="fc-hint"><kbd>Spasi</kbd> balik kartu &bull; <kbd>&larr;</kbd> masih lupa &bull; <kbd>&rarr;</kbd> sudah hafal</div></div>';
    document.body.appendChild(fcm);

    function fc() {
        const m = mastered(), box = $('#fcBody');
        $('#fcCount').textContent = m + '/' + CARDS.length + ' hafal'; $('#fcBar').style.width = Math.round(m / CARDS.length * 100) + '%';
        if (pos >= order.length) {
            const all = m === CARDS.length;
            box.innerHTML = '<div class="pr-center"><h3>' + (all ? 'Semua kartu sudah kamu hafal!' : 'Satu putaran selesai') + '</h3><p>' + (all ? 'Keren, istilah statistika sudah menempel di kepalamu.' : (CARDS.length - m) + ' kartu masih perlu diulang.') + '</p><button type="button" class="pr-btn" data-fc="restart">' + (all ? 'Ulangi semua' : 'Ulangi yang belum hafal') + '</button></div>';
            return;
        }
        const c = CARDS[order[pos]];
        box.innerHTML = '<div class="fc-scene"><div class="fc-card" data-fc="flip" role="button" aria-label="Balik kartu"><div class="fc-face fc-front"><small>Istilah ' + (pos + 1) + ' dari ' + order.length + '</small><b>' + esc(c[0]) + '</b><em>Ketuk kartu untuk melihat arti</em></div>' +
            '<div class="fc-face fc-back"><small>' + esc(c[0]) + '</small><p>' + esc(c[1]) + '</p></div></div></div>' +
            '<div class="fc-act"><button type="button" class="pr-btn ghost" data-fc="again">Masih lupa</button><button type="button" class="pr-btn" data-fc="know">Sudah hafal</button></div>';
    }
    function openFc() { deck(); fc(); fcm.classList.remove('off'); }
    function closeFc() { fcm.classList.add('off'); const h = $('#homeQuick'); if (h && window.SP_afterHome && document.body.classList.contains('route-home')) window.SP_afterHome(); }
    function fcAct(a) {
        if (a === 'flip') { const c = $('.fc-card'); if (c) c.classList.toggle('flip'); }
        else if (a === 'close') closeFc();
        else if (a === 'restart') { deck(); fc(); }
        else if (a === 'again' && pos < order.length) { order.push(order[pos]); pos++; fc(); }
        else if (a === 'know' && pos < order.length) {
            const i = order[pos]; if (!cm[i]) { cm[i] = 1; jset(CK, cm); X.addXP(3, '', true); if (mastered() === CARDS.length) { X.addXP(25, 'Semua kartu dihafal'); X.confetti(); } }
            pos++; fc(); X.checkBadges();
        }
    }
    fcm.addEventListener('click', e => { if (e.target === fcm) { closeFc(); return; } const t = e.target.closest('[data-fc]'); if (t) fcAct(t.dataset.fc); });

    /* ===== 3. Lencana tambahan (otomatis tampil di Profil & Wrapped) ===== */
    const notesCount = () => Object.values(jget(NK, {})).filter(v => v && String(v).trim()).length;
    X.BADGES.push(
        { id: 'cards', icon: 'fa-clone', name: 'Hafal Istilah', desc: 'Hafalkan semua kartu istilah', ok: () => mastered() >= CARDS.length },
        { id: 'note', icon: 'fa-note-sticky', name: 'Pencatat Rapi', desc: 'Tulis catatan di 3 sub-bab', ok: () => notesCount() >= 3 },
        { id: 's7', icon: 'fa-sun', name: 'Rajin Seminggu', desc: 'Belajar 7 hari berturut-turut', ok: () => X.G.streak >= 7 }
    );

    /* ===== 4. Pintasan: tile di beranda + menu akun ===== */
    const _ah = window.SP_afterHome;
    window.SP_afterHome = function () {
        if (_ah) _ah();
        const box = $('#homeQuick'); if (!box) return;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'quick'; b.id = 'qFc';
        b.innerHTML = '<span class="qa" style="background:linear-gradient(145deg,#e11d2e,#6b0f1a)"><i class="fa-solid fa-clone"></i></span><span class="qt"><b>Kartu Hafalan</b><small>' + mastered() + '/' + CARDS.length + ' istilah hafal &bull; tekan F</small></span>';
        b.onclick = openFc; box.appendChild(b);
    };
    const menu = $('#avatarMenu');
    if (menu) { const mb = document.createElement('button'); mb.type = 'button'; mb.innerHTML = '<i class="fa-solid fa-clone mr-2"></i>Kartu Hafalan'; mb.onclick = openFc; menu.insertBefore(mb, menu.lastElementChild); }

    /* ===== 5. Catatan pribadi per sub-bab ===== */
    document.addEventListener('sp:route', e => {
        $$('.note-box').forEach(n => n.remove()); upd();
        const id = e.detail.id, k = e.detail.k;
        if (id && k !== null && k !== undefined) {
            const sec = document.getElementById(id), nav = sec && $('[data-slot=nav]', sec); if (!nav) return;
            const key = id + '/' + k, b = document.createElement('div'); b.className = 'note-box sub-only';
            b.innerHTML = '<div class="nb-h"><span><i class="fa-regular fa-note-sticky"></i>Catatanku</span><small class="nbs">Tersimpan otomatis di perangkat ini</small></div><textarea rows="4" maxlength="1500" placeholder="Tulis ringkasan, rumus, atau pertanyaan untuk sub-bab ini..." aria-label="Catatan pribadi"></textarea>';
            sec.insertBefore(b, nav);
            const ta = $('textarea', b); ta.value = jget(NK, {})[key] || ''; let t;
            ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => {
                const n = jget(NK, {}); if (ta.value.trim()) n[key] = ta.value; else delete n[key]; jset(NK, n);
                $('.nbs', b).textContent = 'Tersimpan ✓'; X.checkBadges();
            }, 500); });
        }
        if (id === 'profil') { heat(); certList(); }
    });

    /* ===== 6. Peta aktivitas belajar 12 minggu (di Profil) ===== */
    const days = jget(DK, {}); const bump = () => { const t = ds(new Date()); days[t] = (days[t] || 0) + 1; jset(DK, days); };
    if (!days[ds(new Date())]) bump();
    const tb = $('#toasts'); if (tb) new MutationObserver(m => { if (m.some(r => r.addedNodes.length)) bump(); }).observe(tb, { childList: true });
    function heat() {
        const root = $('#profilRoot'); if (!root || $('#hmSec')) return;
        const now = new Date(); now.setHours(0, 0, 0, 0);
        const start = new Date(now); start.setDate(now.getDate() - ((now.getDay() + 6) % 7) - 77);
        let cells = '', act = 0;
        for (let i = 0; i < 84; i++) {
            const d = new Date(start); d.setDate(start.getDate() + i); const c = days[ds(d)] || 0;
            if (d > now) { cells += '<i class="fut"></i>'; continue; }
            if (c) act++;
            cells += '<i class="' + (c ? 'l' + (c > 9 ? 4 : c > 5 ? 3 : c > 2 ? 2 : 1) : '') + '" title="' + d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long' }) + ': ' + c + ' aktivitas"></i>';
        }
        const sec = document.createElement('div'); sec.id = 'hmSec';
        sec.innerHTML = '<h3 class="sec-t">Aktivitas belajar <span style="color:#b3b3b3;font-size:.9rem;font-weight:600">' + act + ' hari aktif dalam 12 minggu</span></h3><div class="hm-wrap"><div class="hm" role="img" aria-label="Peta aktivitas belajar 12 minggu terakhir">' + cells + '</div>' +
            '<div class="hm-leg">Sedikit <i style="background:#2a2a2a"></i><i style="background:rgba(255,200,61,.28)"></i><i style="background:rgba(255,200,61,.5)"></i><i style="background:rgba(255,200,61,.75)"></i><i style="background:#ffc83d"></i> Banyak</div></div>';
        const dl = $('.danger-link', root); root.insertBefore(sec, dl || null);
    }

    /* ===== 7. Sertifikat premium (hitam & emas): pratinjau, ubah nama, unduh PNG / PDF ===== */
    const fmtTgl = d => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const rnd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const CERTS = {
        quiz: s => ({ sub: s >= 75 ? 'PENGHARGAAN' : 'PARTISIPASI', role: s >= 90 ? 'SANGAT MEMUASKAN' : s >= 75 ? 'MEMUASKAN' : 'PESERTA EVALUASI',
            desc: 'Atas keberhasilan menyelesaikan Evaluasi Kuis Statistika Matematika SMP dengan perolehan skor ' + s + ' dari 100.' }),
        khatam: () => ({ sub: 'PENGHARGAAN', role: 'KHATAM MATERI', desc: 'Atas ketekunan mempelajari seluruh materi Statistika Matematika SMP pada platform AUREON Academy.' }),
        hafal: () => ({ sub: 'PENGHARGAAN', role: 'AHLI ISTILAH STATISTIKA', desc: 'Atas keberhasilan menghafal seluruh istilah penting statistika melalui Kartu Hafalan.' })
    };
    async function drawCert(sp, name, cls) {
        try { await Promise.all([document.fonts.load('700 100px Cinzel'), document.fonts.load('150px "Great Vibes"'), document.fonts.load('italic 600 30px "Cormorant Garamond"')]); } catch (e) {}
        const W = 1600, H = 1131, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), R = rnd(7);
        const gold = (a, b, cc, d) => { const g = x.createLinearGradient(a, b, cc, d); [[0, '#8a6a1f'], [.25, '#f5d77a'], [.5, '#c9a23a'], [.75, '#fff1b8'], [1, '#a67c1a']].forEach(s => g.addColorStop(s[0], s[1])); return g; };
        const sp_ = (v, t) => { try { x.letterSpacing = v + 'px'; } catch (e) {} };
        /* latar sutra hitam */
        x.fillStyle = '#050505'; x.fillRect(0, 0, W, H);
        for (let i = 0; i < 8; i++) {
            const y = i * 150 - 60, g = x.createLinearGradient(0, y, W, y + 300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(80,80,80,' + (.1 + .04 * (i % 3)) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
            x.fillStyle = g; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(400, y + 180, 900, y - 180, W, y + 90); x.lineTo(W, y + 240); x.bezierCurveTo(900, y + 40, 400, y + 280, 0, y + 170); x.closePath(); x.fill();
        }
        const vg = x.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 950); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
        /* debu emas */
        for (let i = 0; i < 320; i++) {
            const px = R() * W, py = R() * H, d = Math.min(Math.hypot(px, py - H), Math.hypot(px - W, py));
            if (R() < Math.max(0, 1 - d / 700)) { x.fillStyle = 'rgba(245,215,122,' + (.4 + R() * .6) + ')'; x.beginPath(); x.arc(px, py, .6 + R() * 1.8, 0, 7); x.fill(); }
        }
        /* bingkai emas */
        x.strokeStyle = gold(0, 0, W, H); x.lineWidth = 10; x.strokeRect(40, 40, W - 80, H - 80); x.lineWidth = 3; x.strokeRect(66, 66, W - 132, H - 132);
        x.setLineDash([2, 11]); x.lineCap = 'round'; x.lineWidth = 4; x.strokeRect(92, 92, W - 184, H - 184); x.setLineDash([]);
        const corner = (tx, ty, sx, sy, k) => {
            x.save(); x.translate(tx, ty); x.scale(sx * k, sy * k); x.fillStyle = gold(0, 0, 300, 300);
            x.beginPath(); x.moveTo(0, 300); x.bezierCurveTo(20, 150, 150, 20, 300, 0); x.bezierCurveTo(170, 50, 70, 150, 42, 300); x.closePath(); x.fill();
            x.beginPath(); x.moveTo(62, 300); x.bezierCurveTo(80, 190, 190, 80, 300, 62); x.bezierCurveTo(200, 100, 110, 190, 90, 300); x.closePath(); x.globalAlpha = .6; x.fill(); x.globalAlpha = 1;
            x.strokeStyle = gold(0, 0, 300, 300); x.lineWidth = 3; x.beginPath(); x.moveTo(120, 300); x.bezierCurveTo(130, 230, 230, 130, 300, 120); x.stroke();
            [[316, 8, 7], [8, 316, 7], [330, 6, 4]].forEach(p => { x.beginPath(); x.arc(p[0], p[1], p[2], 0, 7); x.fill(); }); x.restore();
        };
        corner(40, 40, 1, 1, .5); corner(W - 40, 40, -1, 1, 1); corner(40, H - 40, 1, -1, 1); corner(W - 40, H - 40, -1, -1, .5);
        /* teks */
        x.textAlign = 'center'; x.fillStyle = '#f4f4f4'; x.font = '700 104px Cinzel, Georgia, serif'; sp_(10); x.fillText('SERTIFIKAT', W / 2, 235);
        x.fillStyle = gold(560, 0, 1040, 0); x.font = '600 44px Cinzel, Georgia, serif'; sp_(16); x.fillText(sp.sub, W / 2, 305);
        sp_(0); x.fillStyle = '#d8d8d8'; x.font = 'italic 600 34px "Cormorant Garamond", Georgia, serif'; x.fillText('Dengan bangga diberikan kepada :', W / 2, 395);
        let fs = 150; x.font = fs + 'px "Great Vibes", cursive'; while (x.measureText(name).width > 1150 && fs > 60) { fs -= 4; x.font = fs + 'px "Great Vibes", cursive'; }
        x.fillStyle = gold(300, 0, 1300, 0); x.fillText(name, W / 2, 545);
        const lg = x.createLinearGradient(330, 0, 1270, 0); lg.addColorStop(0, 'rgba(201,162,58,0)'); lg.addColorStop(.5, '#f5d77a'); lg.addColorStop(1, 'rgba(201,162,58,0)'); x.fillStyle = lg; x.fillRect(330, 575, 940, 3);
        if (cls) { x.fillStyle = '#b8b8b8'; x.font = '600 28px "Cormorant Garamond", Georgia, serif'; x.fillText(cls, W / 2, 618); }
        x.fillStyle = '#d8d8d8'; x.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif'; x.fillText('Sebagai', W / 2, 676);
        x.fillStyle = gold(450, 0, 1150, 0); x.font = '700 58px Cinzel, Georgia, serif'; sp_(4); x.fillText(sp.role, W / 2, 745); sp_(0);
        x.fillStyle = '#d0d0d0'; x.font = '600 30px "Cormorant Garamond", Georgia, serif';
        let line = '', ly = 805; sp.desc.split(' ').forEach(w => { if (x.measureText(line + w).width > 1000) { x.fillText(line.trim(), W / 2, ly); ly += 38; line = ''; } line += w + ' '; }); x.fillText(line.trim(), W / 2, ly);
        /* medali */
        const cx = W / 2, cy = 945;
        x.fillStyle = gold(cx - 50, cy, cx + 50, cy + 90);
        [[-1], [1]].forEach(s => { const k = s[0]; x.beginPath(); x.moveTo(cx + k * 38, cy + 20); x.lineTo(cx + k * 4, cy + 30); x.lineTo(cx + k * 16, cy + 92); x.lineTo(cx + k * 30, cy + 76); x.lineTo(cx + k * 46, cy + 84); x.closePath(); x.fill(); });
        x.fillStyle = gold(cx - 60, cy - 60, cx + 60, cy + 60); x.beginPath();
        for (let i = 0; i <= 360; i++) { const a = i * Math.PI / 180, r = 56 + 4 * Math.cos(a * 20); i ? x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : x.moveTo(cx + r, cy); } x.fill();
        x.strokeStyle = '#7a5a12'; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, 44, 0, 7); x.stroke();
        const rg = x.createRadialGradient(cx - 10, cy - 10, 4, cx, cy, 40); rg.addColorStop(0, '#fff1b8'); rg.addColorStop(1, '#b88a22'); x.fillStyle = rg; x.beginPath(); x.arc(cx, cy, 40, 0, 7); x.fill();
        x.fillStyle = '#5a3f08'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 11 : 25; x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } x.closePath(); x.fill();
        /* tanggal & nomor */
        const now = new Date(); let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
        const no = 'SMP-STAT-' + ds(now).replace(/-/g, '') + '-' + (1000 + h % 9000);
        x.fillStyle = '#b8b8b8'; x.font = '600 24px "Cormorant Garamond", Georgia, serif'; x.textAlign = 'left'; x.fillText('Diterbitkan: ' + fmtTgl(now), 190, 985); x.textAlign = 'right'; x.fillText('No. ' + no, W - 190, 985);
        return { c, no };
    }
    function pdfBlob(dataUrl, w, h) {
        const bin = atob(dataUrl.split(',')[1]), img = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) img[i] = bin.charCodeAt(i);
        const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
        const add = d => { const u = typeof d === 'string' ? enc.encode(d) : d; parts.push(u); len += u.length; };
        const obj = (n, b) => { offs[n] = len; add(n + ' 0 obj\n' + b + '\nendobj\n'); };
        add('%PDF-1.4\n'); obj(1, '<< /Type /Catalog /Pages 2 0 R >>'); obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
        obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
        const cs = 'q 842 0 0 595 0 0 cm /Im0 Do Q'; obj(4, '<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream');
        offs[5] = len; add('5 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n'); add(img); add('\nendstream\nendobj\n');
        const xr = len; let t = 'xref\n0 6\n0000000000 65535 f \n'; for (let i = 1; i <= 5; i++) t += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
        add(t + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF'); return new Blob(parts, { type: 'application/pdf' });
    }
    const save = (href, fn) => { const a = document.createElement('a'); a.href = href; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); };
    const cm2 = document.createElement('div'); cm2.id = 'certm'; cm2.className = 'fcm off'; cm2.setAttribute('role', 'dialog'); cm2.setAttribute('aria-modal', 'true'); cm2.setAttribute('aria-label', 'Sertifikat digital');
    cm2.innerHTML = '<div class="fcm-box cert-box"><div class="fcm-h"><div><b>Sertifikat Digital</b><small>Pratinjau</small></div><button type="button" data-ct="close" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></div>' +
        '<img id="certPrev" class="cert-prev" alt="Pratinjau sertifikat"><label class="sp-label" for="certNm" style="margin-top:14px">Nama di sertifikat</label><input id="certNm" class="sp-input" maxlength="40" autocomplete="off" placeholder="Tulis namamu">' +
        '<div class="cert-row"><button type="button" class="pr-btn" data-ct="png"><i class="fa-solid fa-image"></i> Unduh PNG</button><button type="button" class="pr-btn" data-ct="pdf"><i class="fa-solid fa-file-pdf"></i> Unduh PDF</button><button type="button" class="pr-btn ghost" data-ct="close">Tutup</button></div></div>';
    document.body.appendChild(cm2);
    let CC = { spec: null, name: '', cls: '', c: null, no: '' }, ct;
    async function renderCert() { const nm = ($('#certNm').value || '').trim() || 'Nama Peserta'; const r = await drawCert(CC.spec, nm, CC.cls); CC.c = r.c; CC.no = r.no; CC.name = nm; $('#certPrev').src = r.c.toDataURL('image/jpeg', .9); }
    function openCert(kind, score, name, cls) {
        CC.spec = CERTS[kind](score); CC.cls = cls || ''; $('#certNm').value = name || ''; cm2.classList.remove('off'); renderCert();
    }
    cm2.addEventListener('click', e => {
        if (e.target === cm2) { cm2.classList.add('off'); return; } const t = e.target.closest('[data-ct]'); if (!t || !CC.c) return; const fn = 'sertifikat-' + CC.name.replace(/\s+/g, '-').toLowerCase();
        if (t.dataset.ct === 'close') cm2.classList.add('off');
        else if (t.dataset.ct === 'png') save(CC.c.toDataURL('image/png'), fn + '.png');
        else if (t.dataset.ct === 'pdf') { const u = URL.createObjectURL(pdfBlob(CC.c.toDataURL('image/jpeg', .95), CC.c.width, CC.c.height)); save(u, fn + '.pdf'); setTimeout(() => URL.revokeObjectURL(u), 4000); }
    });
    $('#certNm').addEventListener('input', () => { clearTimeout(ct); ct = setTimeout(renderCert, 350); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') cm2.classList.add('off'); });
    const who = () => { try { return (typeof loadUser === 'function' && loadUser()) || {}; } catch (e) { return {}; } };
    const _sc = window.showCertificate;
    if (typeof _sc === 'function') window.showCertificate = function () {
        _sc();
        const p = $('#quizCertificateStep button[onclick^="window.print"]');
        if (p && !$('#certDl')) {
            const b = document.createElement('button'); b.id = 'certDl'; b.type = 'button'; b.className = 'pr-btn'; b.style.cssText = 'border-radius:16px;font-size:.75rem;padding:14px 24px';
            b.innerHTML = '<i class="fa-solid fa-award mr-2"></i> Lihat & Unduh Sertifikat';
            b.onclick = () => openCert('quiz', parseInt(($('#certScore').textContent || '0'), 10) || 0, ($('#certName').textContent || '').trim(), ($('#certClass').textContent || '').trim());
            p.parentElement.insertBefore(b, p);
        }
    };
    /* Sertifikat Saya (di Profil) */
    function certList() {
        const root = $('#profilRoot'); if (!root || $('#ctSec')) return;
        const best = X.G.st.quizBest || 0, L = [
            ['quiz', 'fa-award', 'Evaluasi Kuis', best >= 75 ? 'Skor terbaik ' + best : 'Raih skor kuis minimal 75', best >= 75, best],
            ['khatam', 'fa-graduation-cap', 'Khatam Materi', X.G.badges.all ? 'Semua sub-bab dibuka' : 'Buka semua sub-bab', !!X.G.badges.all, 0],
            ['hafal', 'fa-clone', 'Ahli Istilah', mastered() >= CARDS.length ? 'Semua kartu dihafal' : 'Hafalkan semua Kartu Hafalan', mastered() >= CARDS.length, 0]];
        const sec = document.createElement('div'); sec.id = 'ctSec';
        sec.innerHTML = '<h3 class="sec-t">Sertifikat saya</h3><div class="badge-grid">' + L.map(l => '<div class="bdg' + (l[4] ? ' got' : '') + '"' + (l[4] ? ' data-cert="' + l[0] + '" data-sc="' + l[5] + '" role="button" tabindex="0"' : '') + '><div class="bi"><i class="fa-solid ' + (l[4] ? l[1] : 'fa-lock') + '"></i></div><b>' + l[2] + '</b><small>' + l[3] + (l[4] ? ' &bull; ketuk untuk unduh' : '') + '</small></div>').join('') + '</div>';
        sec.addEventListener('click', e => { const t = e.target.closest('[data-cert]'); if (!t) return; const u = who(); openCert(t.dataset.cert, +t.dataset.sc, u.guest ? '' : (u.name || ''), u.cls || ''); });
        const dl = $('.danger-link', root); root.insertBefore(sec, dl || null);
    }

    /* ===== 8. Pintasan keyboard: F = kartu hafalan, panah = sub-bab sebelumnya / berikutnya ===== */
    document.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
        if (!$('#loginGate').classList.contains('hide')) return;
        if (!fcm.classList.contains('off')) {
            if (e.key === 'Escape') closeFc();
            else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fcAct('flip'); }
            else if (e.key === 'ArrowRight') fcAct('know'); else if (e.key === 'ArrowLeft') fcAct('again');
            return;
        }
        if (!$('#srch').classList.contains('off')) return; if (!$('#certm').classList.contains('off')) return;
        if (e.key === 'f' || e.key === 'F') { openFc(); return; }
        if (document.body.classList.contains('in-sub') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
            const sec = $('main > section.mode-sub'); if (!sec) return;
            const a = $$('[data-slot=nav] a', sec).find(x => x.classList.contains(e.key === 'ArrowRight' ? 'sp-btn-green' : 'sp-btn-ghost'));
            if (a) location.hash = a.getAttribute('href');
        }
    });

    X.checkBadges(); upd();
    window.dispatchEvent(new Event('hashchange'));
})();
