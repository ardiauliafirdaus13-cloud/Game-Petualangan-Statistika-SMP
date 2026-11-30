/* =====================================================
   AUREON ACADEMY — layer antarmuka (tanpa mengubah isi materi)
   ===================================================== */
(function () {
    const $ = (q, r) => (r || document).querySelector(q);
    const $$ = (q, r) => [...(r || document).querySelectorAll(q)];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const jget = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
    const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const fm = n => String(Math.round(n * 100) / 100).replace('.', ',');
    const X = () => window.__SPX, SPm = () => window.SP;
    const AU = {   // gambar maskot (lihat folder assets/)
        full: 'assets/aureon-full.webp',
        face: 'assets/aureon-face.webp'
    };

    /* ---------- gambar maskot ---------- */
    $$('img[data-a]').forEach(i => { i.src = AU[i.dataset.a]; });

    /* ---------- background bergerak: simbol matematika melayang ---------- */
    (function () {
        const box = $('#fxLayer'); if (!box) return;
        const sy = ['π', 'Σ', 'x̄', '√', '∞', 'Q₁', 'Q₃', '%', 'Δ', 'σ', '÷', '±', 'f(x)', 'n', 'Me', 'Mo'];
        for (let i = 0; i < 22; i++) {
            const e = document.createElement('i'); e.textContent = sy[i % sy.length];
            e.style.cssText = 'left:' + R(2, 96) + '%;font-size:' + R(18, 54) + 'px;animation-duration:' + R(18, 40) + 's;animation-delay:-' + R(0, 40) + 's';
            box.appendChild(e);
        }
        for (let i = 0; i < 7; i++) {
            const d = document.createElement('b'); d.style.cssText = 'left:' + R(3, 95) + '%;top:' + R(5, 90) + '%;animation-delay:-' + R(0, 5) + 's;width:' + R(10, 26) + 'px;height:' + R(10, 26) + 'px';
            box.appendChild(d);
        }
    })();

    /* ---------- AUREON Rank System ---------- */
    const RANKS = ['Initiate', 'Apprentice', 'Scholar', 'Adept', 'Master', 'Grandmaster'], RMIN = [1, 3, 5, 7, 10, 14];
    const lvlOf = xp => Math.floor((1 + Math.sqrt(1 + 4 * xp / 50)) / 2), xpAt = l => 50 * l * (l - 1);
    const rankIdx = l => { let r = 0; RMIN.forEach((m, i) => { if (l >= m) r = i; }); return r; };
    const rankOf = l => RANKS[rankIdx(l)];
    window.AUREON_RANKS = { RANKS, RMIN, rankOf };

    /* ---------- penyimpanan Trial & Latihan ---------- */
    const TK = 'aureonTrials', LK = 'aureonLatihan';
    let T = jget(TK, { tried: {}, best: {} }), L = jget(LK, { done: {}, clean: {}, hints: 0 });
    const markTried = id => { if (!T.tried[id]) { T.tried[id] = 1; jset(TK, T); } };

    /* ---------- HUD & sapaan ---------- */
    function userName() { try { const u = loadUser(); return (u && u.name) || 'Tamu'; } catch (e) { return 'Tamu'; } }
    function updHud() {
        const x = X(); if (!x) return; const xp = x.G.xp || 0, lv = lvlOf(xp), a = xpAt(lv), b = xpAt(lv + 1);
        const doneN = Object.keys(L.done).length, nm = userName();
        const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        set('hudLv', lv); set('hudName', nm); set('hudRank', '/ ' + rankOf(lv).toUpperCase());
        set('hudXpTx', (xp - a) + '/' + (b - a)); set('hudSpTx', doneN + '/' + PROBS.length);
        const xb = $('#hudXpBar'), sb = $('#hudSpBar');
        if (xb) xb.style.width = Math.round((xp - a) / (b - a) * 100) + '%';
        if (sb) sb.style.width = Math.round(doneN / PROBS.length * 100) + '%';
    }
    const _au = window.applyUser;
    if (typeof _au === 'function') window.applyUser = function (u) { _au(u); updHud(); };
    setInterval(updHud, 1500);

    /* ---------- BERANDA: menu ---------- */
    const CMD = ['Konsep, cara hitung, dan contoh lengkap seluruh materi', 'The Golden Trials: Battle Arena, Sprint, dan mini-game', 'Latihan bertahap dengan petunjuk, dari Mudah sampai Transfer', 'Geser angka, lihat data dan ukuran statistik berubah', 'AUREON Rank System: XP, lencana, dan sertifikat'];
    let selIdx = 0;
    function selectMenu(i) {
        selIdx = (i + 5) % 5; $$('.m-item').forEach((e, k) => e.classList.toggle('sel', k === selIdx));
        const c = $('#cmdT'); if (c) c.textContent = CMD[selIdx];
    }
    $$('.m-item').forEach((e, k) => { e.addEventListener('mouseenter', () => selectMenu(k)); e.addEventListener('focus', () => selectMenu(k)); });
    document.addEventListener('keydown', e => {
        if (!document.body.classList.contains('route-home') || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
        if (!$('#loginGate').classList.contains('hide')) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); selectMenu(selIdx + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); selectMenu(selIdx - 1); }
        else if (e.key === 'Enter') { const a = $$('.m-item')[selIdx]; if (a && document.activeElement === document.body) location.hash = a.getAttribute('href'); }
    });

    /* =====================================================
       BELAJAR
       ===================================================== */
    const BEL = ['pengertian', 'penyajian', 'pemusatan', 'penyebaran'];
    function back(to) { return '<a class="backbtn" href="' + (to || '#home') + '"><i class="fa-solid fa-caret-left"></i> KEMBALI</a>'; }
    function head(menu, title, sub) { return back() + '<div class="crumb2">// MENU / ' + menu + '</div><h1 class="hub-title">' + title + '</h1><div class="hub-sub">' + sub + '</div>'; }
    function renderBelajar() {
        const SP = SPm(); if (!SP) return;
        let tot = 0, done = 0, next = null;
        BEL.forEach(id => SP.SUBS[id].forEach((s, k) => { tot++; if (SP.seen[id + '/' + k]) done++; else if (!next) next = [id, k, s.title]; }));
        const pct = Math.round(done / tot * 100);
        const cards = BEL.map((id, i) => {
            const n = SP.SUBS[id].length; let d = 0; for (let k = 0; k < n; k++) if (SP.seen[id + '/' + k]) d++;
            return '<a class="hcard c' + (i + 1) + '" href="#m/' + id + '"><h3>' + esc(SP.TITLES[id]) + '</h3><p>' + esc(SP.COVERS[id].desc) + '</p><div class="pbar"><i style="width:' + Math.round(d / n * 100) + '%"></i></div><div class="st">' + d + '/' + n + ' bagian</div><span class="no">0' + (i + 1) + '</span><i class="go fa-solid fa-play"></i></a>';
        }).join('');
        const ring = '<button type="button" class="hcard c5" data-x="#fxBtn"><h3>Lembar Rumus</h3><p>Semua rumus statistika di satu tempat, bisa dibuka kapan saja.</p><div class="st">Tekan tombol fx</div><span class="no">05</span><i class="go fa-solid fa-play"></i></button>' +
            '<button type="button" class="hcard c6" data-x="#qFc"><h3>Kartu Hafalan</h3><p>Ulangi istilah dan rumus penting dengan kartu balik.</p><div class="st">Tekan F</div><span class="no">06</span><i class="go fa-solid fa-play"></i></button>' +
            '<button type="button" class="hcard c3" data-x="#searchBtn"><h3>Cari Materi</h3><p>Temukan sub-bab, rumus, atau istilah dengan cepat.</p><div class="st">Ctrl + K</div><span class="no">07</span><i class="go fa-solid fa-play"></i></button>';
        $('#rootBelajar').innerHTML = head('BELAJAR', 'BELAJAR', 'Pilih kelompok materi. Boleh urut, boleh loncat.') +
            '<div class="pcard"><div class="kk">// PROGRES BELAJAR</div><div class="big">' + pct + '%</div><span style="font-weight:800"> ' + done + '/' + tot + ' bagian &middot; ' + BEL.filter(id => { const n = SP.SUBS[id].length; for (let k = 0; k < n; k++) if (!SP.seen[id + '/' + k]) return false; return true; }).length + '/' + BEL.length + ' materi tuntas</span>' +
            '<div class="pbar"><i style="width:' + pct + '%"></i></div>' +
            '<a class="gobtn" href="#m/' + (next ? next[0] + '/' + next[1] : BEL[0]) + '">' + (next ? 'LANJUT: ' + esc(next[2]).toUpperCase() : 'ULANGI DARI AWAL') + ' &#9654;</a><span class="ghost">' + pct + '%</span></div>' +
            '<div class="crumb2" style="margin-top:6px">// MATERI</div>' + cards + '<div class="crumb2" style="margin-top:18px">// RINGKASAN &amp; ALAT BANTU</div>' + ring;
        $$('[data-x]', $('#rootBelajar')).forEach(b => b.onclick = () => { const t = $(b.dataset.x); if (t) t.click(); });
    }

    /* =====================================================
       THE GOLDEN TRIALS
       ===================================================== */
    const TYPES = ['Mean', 'Median', 'Modus', 'Jangkauan', 'Jangkauan Interkuartil'];
    const STORIES = [
        ['Jumlah nilai ulangan 7 siswa dijumlahkan, lalu dibagi 7.', 'Mean'], ['Toko ingin tahu ukuran sepatu yang paling banyak terjual.', 'Modus'],
        ['Nilai yang berada tepat di posisi tengah setelah data diurutkan.', 'Median'], ['Selisih tinggi badan paling tinggi dan paling rendah di satu kelas.', 'Jangkauan'],
        ['Selisih kuartil atas dan kuartil bawah suatu data.', 'Jangkauan Interkuartil'], ['Penjual kaos ingin menentukan ukuran terlaris untuk menambah stok.', 'Modus'],
        ['Pengeluaran per hari selama seminggu dibagi rata untuk tiap hari.', 'Mean'], ['Gaji "tipikal" karyawan agar tidak terpengaruh gaji direktur yang sangat besar.', 'Median'],
        ['Seberapa lebar sebaran suhu dalam seminggu, dari terendah sampai tertinggi.', 'Jangkauan'], ['Lebar sebaran 50% data bagian tengah.', 'Jangkauan Interkuartil'],
        ['Skor yang paling sering muncul dalam sebuah turnamen.', 'Modus'], ['Nilai tengah dari 8 data yang sudah diurutkan (rata-rata dua data tengah).', 'Median']
    ];
    function mkq(t, correct, wrongs, e) {
        const w = []; wrongs.forEach(x => { x = String(x); if (x !== String(correct) && !w.includes(x)) w.push(x); });
        const o = sh([String(correct)].concat(w.slice(0, 3))); return { t, o, c: o.indexOf(String(correct)), e };
    }
    function barSVG(lab, val) {
        const W = 340, H = 190, bw = 44, g = (W - 40 - bw * lab.length) / (lab.length + 1);
        let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lab-svg" style="max-width:420px" role="img" aria-label="Diagram batang"><line x1="30" y1="150" x2="' + (W - 8) + '" y2="150" stroke="#ffe08a"/><line x1="30" y1="10" x2="30" y2="150" stroke="#ffe08a"/>';
        [0, 20, 40, 60].forEach(v => { const y = 150 - v * 2.2; s += '<line x1="30" y1="' + y + '" x2="' + (W - 8) + '" y2="' + y + '" stroke="rgba(255,200,61,.18)"/><text x="24" y="' + (y + 4) + '" fill="#ffe08a" font-size="10" text-anchor="end">' + v + '</text>'; });
        lab.forEach((l, i) => { const x = 30 + g * (i + 1) + bw * i, h = val[i] * 2.2; s += '<rect x="' + x + '" y="' + (150 - h) + '" width="' + bw + '" height="' + h + '" fill="#ffc83d"/><text x="' + (x + bw / 2) + '" y="' + (144 - h) + '" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">' + val[i] + '</text><text x="' + (x + bw / 2) + '" y="168" fill="#fff" font-size="11" text-anchor="middle">' + l + '</text>'; });
        return s + '</svg>';
    }
    const TRIALS = {
        tebak: { name: 'Tebak Ukuran', icon: 'fa-lightbulb', tag: 'BARU', desc: '5 soal cerita acak. Tentukan ukuran statistik yang dibutuhkan sebelum menghitung.', gen() {
            return sh(STORIES).slice(0, 5).map(s => mkq('<b>Situasi:</b> ' + s[0] + '<br>Ukuran statistik apa yang tepat?', s[1], sh(TYPES.filter(t => t !== s[1])), 'Jawaban: ' + s[1] + '.'));
        } },
        hilang: { name: 'Data Hilang', icon: 'fa-puzzle-piece', tag: 'BARU', desc: 'Satu nilai hilang. Gunakan rata-rata untuk menemukannya kembali.', gen() {
            const out = [];
            while (out.length < 5) {
                const n = R(4, 6), m = R(70, 90), d = []; for (let i = 0; i < n - 1; i++) d.push(R(60, 100));
                const sum = d.reduce((a, b) => a + b, 0), x = n * m - sum; if (x < 0 || x > 100) continue;
                out.push(mkq('Rata-rata ' + n + ' nilai adalah <b>' + m + '</b>. ' + (n - 1) + ' nilai yang diketahui: <b>' + d.join(', ') + '</b>. Berapa nilai yang hilang?', x, [x + n, x + 5, Math.max(0, x - 10), x + 10], 'Total = ' + n + ' &times; ' + m + ' = ' + n * m + '. Jumlah yang diketahui = ' + sum + '. Nilai hilang = ' + n * m + ' &minus; ' + sum + ' = ' + x + '.'));
            }
            return out;
        } },
        diagram: { name: 'Baca Diagram', icon: 'fa-chart-column', tag: 'BARU', desc: 'Baca diagram batang, lalu tentukan nilai tertinggi, selisih, jumlah, atau rata-rata.', gen() {
            const out = [], lab = ['Senin', 'Selasa', 'Rabu', 'Kamis'];
            while (out.length < 5) {
                const v = sh([10, 15, 20, 25, 30, 35, 40, 45, 50]).slice(0, 4), sum = v.reduce((a, b) => a + b, 0), mx = Math.max(...v), mn = Math.min(...v), ty = R(0, 3), svg = barSVG(lab, v), pre = '<div style="margin:10px 0">' + svg + '</div>';
                if (ty === 0) out.push(mkq(pre + 'Pada hari apa penjualan paling tinggi?', lab[v.indexOf(mx)], lab.filter((_, i) => i !== v.indexOf(mx)), 'Batang tertinggi bernilai ' + mx + ', yaitu hari ' + lab[v.indexOf(mx)] + '.'));
                else if (ty === 1) out.push(mkq(pre + 'Berapa jangkauan (selisih tertinggi dan terendah) data ini?', mx - mn, [mx, mn, mx - mn + 10, mx - mn - 5], 'Jangkauan = ' + mx + ' &minus; ' + mn + ' = ' + (mx - mn) + '.'));
                else if (ty === 2) out.push(mkq(pre + 'Berapa total penjualan keempat hari?', sum, [sum + 5, sum - 5, sum + 10, sum - 10], 'Jumlahkan ' + v.join(' + ') + ' = ' + sum + '.'));
                else if (sum % 4 === 0) out.push(mkq(pre + 'Berapa rata-rata penjualan per hari?', sum / 4, [sum / 4 + 5, sum / 4 - 5, sum / 4 + 10, mx], 'Rata-rata = ' + sum + ' &divide; 4 = ' + sum / 4 + '.'));
            }
            return out;
        } }
    };
    const MAPMODES = [
        { id: 'arena', name: 'Battle Arena', icon: 'fa-pen-to-square', desc: 'Arena kuis evaluasi: kerjakan soal, lihat pembahasan, lalu dapatkan sertifikat digital.', href: '#m/kuis' },
        { id: 'sprint', name: 'Sprint 60 Detik', icon: 'fa-bolt', desc: 'Jawab sebanyak mungkin soal dalam 60 detik. Kumpulkan combo dan XP.', href: '#m/latihan', pm: 'sprint' },
        { id: 'harian', name: 'Tantangan Harian', icon: 'fa-calendar-check', desc: '3 soal baru setiap hari dengan bonus XP.', href: '#m/latihan', pm: 'harian' },
        { id: 'tebak', trial: 'tebak' }, { id: 'hilang', trial: 'hilang' }, { id: 'diagram', trial: 'diagram' }
    ];
    let GS = null;
    function renderGame() {
        if (GS && GS.qs) return renderTrial();
        const x = X(), xp = x ? x.G.xp : 0, lv = lvlOf(xp), tried = MAPMODES.filter(m => T.tried[m.id]).length;
        const cards = MAPMODES.map((m, i) => {
            const t = m.trial ? TRIALS[m.trial] : m, best = T.best[m.id];
            return '<' + (m.trial ? 'button type="button" data-t="' + m.trial + '"' : 'a href="' + m.href + '"' + (m.pm ? ' data-pm="' + m.pm + '"' : '')) + ' class="hcard c' + (i % 6 + 1) + '"><h3>' + esc(t.name) + (t.tag ? ' <span class="tag new">' + t.tag + '</span>' : '') + '</h3><p>' + esc(t.desc) + '</p><div class="st">' + (T.tried[m.id] ? 'Sudah dicoba' + (best != null ? ' &middot; terbaik ' + best + '/5' : '') : 'Belum dimainkan') + '</div><span class="no">0' + (i + 1) + '</span><i class="go fa-solid fa-play"></i></' + (m.trial ? 'button' : 'a') + '>';
        }).join('');
        $('#rootGame').innerHTML = head('GAME', 'THE GOLDEN TRIALS', 'Pilih trial-mu. Soal diacak, XP dan rank langsung bertambah.') +
            '<div class="pcard"><div class="kk">// PETA TRIAL</div><div class="big">' + tried + '<small style="font-size:1.6rem">/6</small></div><span style="font-weight:800"> TRIAL SUDAH DICOBA &middot; LV ' + lv + ' &middot; ' + rankOf(lv).toUpperCase() + '</span><span class="ghost">' + tried + '/6</span></div>' + cards;
        $$('[data-t]', $('#rootGame')).forEach(b => b.onclick = () => startTrial(b.dataset.t));
        $$('[data-pm]', $('#rootGame')).forEach(a => a.addEventListener('click', () => { window.SP_pendingMode = a.dataset.pm; markTried(a.dataset.pm); }));
    }
    function startTrial(k) { markTried(k); GS = { k, qs: TRIALS[k].gen(), i: 0, ok: 0, ans: null }; renderTrial(); }
    function renderTrial() {
        const root = $('#rootGame'), tr = TRIALS[GS.k];
        if (GS.i >= GS.qs.length) {
            const prev = T.best[GS.k] || 0; if (GS.ok > prev) { T.best[GS.k] = GS.ok; jset(TK, T); }
            const gr = GS.ok === 5 ? 'GRANDMASTER!' : GS.ok >= 3 ? 'Bagus sekali!' : 'Terus berlatih!';
            if (GS.ok === 5 && X()) X().addXP(10, 'Trial sempurna: ' + tr.name);
            root.innerHTML = back('#game') + '<div class="crumb2">// THE GOLDEN TRIALS / ' + esc(tr.name).toUpperCase() + '</div><div class="pcard"><div class="kk">// HASIL</div><div class="big">' + GS.ok + '/5</div><div style="font-weight:800;margin-top:6px">' + gr + ' Terbaikmu: ' + T.best[GS.k] + '/5</div><div style="display:flex;gap:10px;margin-top:14px"><button class="gobtn" id="again">MAIN LAGI</button><a class="gobtn" href="#game" id="toMap" style="background:var(--crim);color:#fff">KE PETA</a></div></div>';
            $('#again').onclick = () => startTrial(GS.k); $('#toMap').onclick = () => { GS = null; setTimeout(renderGame, 0); };
            return;
        }
        const q = GS.qs[GS.i];
        root.innerHTML = '<a class="backbtn" href="#game" id="quit"><i class="fa-solid fa-caret-left"></i> KEMBALI</a><div class="crumb2">// THE GOLDEN TRIALS / ' + esc(tr.name).toUpperCase() + ' &middot; SOAL ' + (GS.i + 1) + '/5</div>' +
            '<div class="stagebar">' + GS.qs.map((_, i) => '<i class="' + (i < GS.i ? 'd' : i === GS.i ? 'c' : '') + '"></i>').join('') + '</div>' +
            '<div class="panel2"><div style="font-size:1.05rem;line-height:1.7">' + q.t + '</div>' + q.o.map((o, i) => '<button type="button" class="opt" data-i="' + i + '">' + String.fromCharCode(65 + i) + '. ' + esc(o) + '</button>').join('') + '<div id="fb"></div></div>';
        $('#quit').onclick = () => { GS = null; setTimeout(renderGame, 0); };
        $$('.opt', root).forEach(b => b.onclick = () => {
            if (GS.ans !== null) return; const i = +b.dataset.i; GS.ans = i; const ok = i === q.c; if (ok) { GS.ok++; if (X()) X().addXP(5, 'Jawaban ' + tr.name + ' benar'); }
            $$('.opt', root).forEach((e, k) => { if (k === q.c) e.classList.add('ok'); else if (k === i) e.classList.add('no'); });
            $('#fb').innerHTML = '<div class="hintbox"><b>' + (ok ? 'Benar!' : 'Belum tepat.') + '</b> ' + q.e + '</div><button type="button" class="gobtn" id="nx" style="margin-top:12px">' + (GS.i < 4 ? 'LANJUT' : 'LIHAT HASIL') + ' &#9654;</button>';
            $('#nx').onclick = () => { GS.i++; GS.ans = null; renderTrial(); window.scrollTo(0, 0); };
        });
    }

    /* =====================================================
       LATIHAN BERTAHAP
       ===================================================== */
    const PROBS = [
        { id: 'p1', tier: 'mudah', tag: 'MEAN', title: 'Nilai Ulangan Rani', focus: 'Rata-rata', intro: 'Nilai ulangan Rani: 70, 80, 90, 60, 100. Tentukan rata-ratanya.', st: [
            { q: 'Berapa jumlah semua nilai?', o: ['380', '400', '410', '420'], c: 1, h: 'Jumlahkan satu per satu: 70 + 80 + 90 + 60 + 100.', e: '70 + 80 + 90 + 60 + 100 = 400.' },
            { q: 'Berapa banyak data (n)?', o: ['4', '5', '6', '400'], c: 1, h: 'Hitung berapa nilai yang ada.', e: 'Ada 5 nilai.' },
            { q: 'Berapa rata-ratanya?', o: ['70', '75', '80', '85'], c: 2, h: 'Rata-rata = jumlah dibagi banyak data.', e: '400 &divide; 5 = 80.' }] },
        { id: 'p2', tier: 'mudah', tag: 'MEDIAN', title: 'Tujuh Anak Menimbang', focus: 'Median data ganjil', intro: 'Data: 12, 7, 9, 15, 11, 8, 10. Tentukan mediannya.', st: [
            { q: 'Urutan data dari terkecil yang benar?', o: ['7, 8, 9, 10, 11, 12, 15', '7, 9, 8, 10, 11, 12, 15', '15, 12, 11, 10, 9, 8, 7', '7, 8, 9, 11, 10, 12, 15'], c: 0, h: 'Urutkan dari yang paling kecil ke paling besar.', e: 'Urutan: 7, 8, 9, 10, 11, 12, 15.' },
            { q: 'Karena n = 7 (ganjil), median ada di data ke berapa?', o: ['ke-3', 'ke-4', 'ke-5', 'ke-7'], c: 1, h: 'Posisi tengah = (n + 1) &divide; 2.', e: '(7 + 1) &divide; 2 = 4.' },
            { q: 'Berapa mediannya?', o: ['9', '10', '11', '12'], c: 1, h: 'Lihat data urut ke-4.', e: 'Data ke-4 adalah 10.' }] },
        { id: 'p3', tier: 'mudah', tag: 'MODUS', title: 'Ukuran Sepatu Terlaris', focus: 'Modus dan jangkauan', intro: 'Ukuran sepatu terjual: 38, 39, 40, 39, 41, 39, 40, 42.', st: [
            { q: 'Berapa modusnya?', o: ['38', '39', '40', '42'], c: 1, h: 'Modus adalah nilai yang paling sering muncul.', e: '39 muncul 3 kali, paling banyak.' },
            { q: 'Berapa kali ukuran 39 muncul?', o: ['2', '3', '4', '1'], c: 1, h: 'Hitung kemunculan angka 39.', e: '39 muncul 3 kali.' },
            { q: 'Berapa jangkauannya?', o: ['3', '4', '5', '42'], c: 1, h: 'Jangkauan = data terbesar &minus; data terkecil.', e: '42 &minus; 38 = 4.' }] },
        { id: 'p4', tier: 'menengah', tag: 'MEDIAN', title: 'Waktu Lari Enam Siswa', focus: 'Median data genap', intro: 'Waktu lari (detik): 14, 12, 16, 13, 15, 18.', st: [
            { q: 'Urutan data yang benar?', o: ['12, 13, 14, 15, 16, 18', '12, 14, 13, 15, 16, 18', '18, 16, 15, 14, 13, 12', '12, 13, 14, 16, 15, 18'], c: 0, h: 'Urutkan naik dulu.', e: '12, 13, 14, 15, 16, 18.' },
            { q: 'Karena n = 6 (genap), median adalah rata-rata data ke berapa?', o: ['ke-2 dan ke-3', 'ke-3 dan ke-4', 'ke-4 dan ke-5', 'ke-3 saja'], c: 1, h: 'Dua data yang mengapit posisi tengah.', e: 'Data ke-3 dan ke-4 mengapit tengah (n &divide; 2 dan n &divide; 2 + 1).' },
            { q: 'Berapa mediannya?', o: ['14', '14,5', '15', '15,5'], c: 1, h: 'Rata-rata 14 dan 15.', e: '(14 + 15) &divide; 2 = 14,5.' }] },
        { id: 'p5', tier: 'menengah', tag: 'MEAN', title: 'Dua Kelas, Satu Rata-rata', focus: 'Rata-rata gabungan', intro: 'Kelas A: 20 siswa, rata-rata 80. Kelas B: 30 siswa, rata-rata 70. Tentukan rata-rata gabungan.', st: [
            { q: 'Jumlah nilai kelas A?', o: ['100', '1.600', '1.400', '2.100'], c: 1, h: 'Jumlah = rata-rata &times; banyak siswa.', e: '80 &times; 20 = 1.600.' },
            { q: 'Jumlah nilai kelas B?', o: ['2.100', '1.600', '700', '2.400'], c: 0, h: '70 &times; 30.', e: '70 &times; 30 = 2.100.' },
            { q: 'Rata-rata gabungan?', o: ['72', '74', '75', '76'], c: 1, h: 'Jumlahkan kedua total, bagi 50 siswa.', e: '(1.600 + 2.100) &divide; 50 = 3.700 &divide; 50 = 74.' }] },
        { id: 'p6', tier: 'menengah', tag: 'DATA HILANG', title: 'Nilai yang Hilang', focus: 'Merumuskan model', intro: 'Rata-rata 5 nilai adalah 78. Empat nilai yang diketahui: 70, 75, 80, 85.', st: [
            { q: 'Berapa total kelima nilai?', o: ['380', '390', '400', '310'], c: 1, h: 'Total = rata-rata &times; n.', e: '78 &times; 5 = 390.' },
            { q: 'Berapa jumlah empat nilai yang diketahui?', o: ['300', '305', '310', '320'], c: 2, h: '70 + 75 + 80 + 85.', e: '70 + 75 = 145, + 80 = 225, + 85 = 310.' },
            { q: 'Berapa nilai kelima?', o: ['75', '80', '85', '90'], c: 1, h: 'Total dikurangi jumlah yang diketahui.', e: '390 &minus; 310 = 80.' }] },
        { id: 'p7', tier: 'sulit', tag: 'KUARTIL', title: 'Menguak Jangkauan Interkuartil', focus: 'Q1, Q3, IQR', intro: 'Data terurut (n = 8): 4, 6, 7, 9, 10, 12, 13, 15.', st: [
            { q: 'Berapa median (Q2)?', o: ['9', '9,5', '10', '8,5'], c: 1, h: 'n genap: rata-rata data ke-4 dan ke-5.', e: '(9 + 10) &divide; 2 = 9,5.' },
            { q: 'Berapa Q1 (median separuh bawah: 4, 6, 7, 9)?', o: ['6', '6,5', '7', '5'], c: 1, h: 'Rata-rata 6 dan 7.', e: '(6 + 7) &divide; 2 = 6,5.' },
            { q: 'Berapa Q3 (median separuh atas: 10, 12, 13, 15)?', o: ['12', '12,5', '13', '11'], c: 1, h: 'Rata-rata 12 dan 13.', e: '(12 + 13) &divide; 2 = 12,5.' },
            { q: 'Berapa jangkauan interkuartil (IQR)?', o: ['5', '6', '7', '11'], c: 1, h: 'IQR = Q3 &minus; Q1.', e: '12,5 &minus; 6,5 = 6.' }] },
        { id: 'p8', tier: 'sulit', tag: 'PENCILAN', title: 'Gaji dan Data Ekstrem', focus: 'Memilih ukuran yang tepat', intro: 'Gaji 5 karyawan (juta rupiah): 4, 5, 5, 6, 30.', st: [
            { q: 'Berapa rata-ratanya?', o: ['5', '8', '10', '12'], c: 2, h: 'Jumlah = 50, bagi 5.', e: '50 &divide; 5 = 10 juta.' },
            { q: 'Berapa mediannya?', o: ['5', '6', '10', '4'], c: 0, h: 'Data ke-3 dari data terurut.', e: 'Data ke-3 = 5 juta.' },
            { q: 'Ukuran mana yang lebih mewakili gaji kebanyakan karyawan?', o: ['Mean, karena memakai semua data', 'Median, karena tidak terpengaruh data ekstrem', 'Jangkauan', 'Tidak ada yang cocok'], c: 1, h: 'Gaji 30 jauh lebih besar dari yang lain.', e: 'Median (5 juta) tidak tertarik oleh nilai 30, sedangkan mean tertarik naik menjadi 10 juta.' }] },
        { id: 'p9', tier: 'transfer', tag: 'TERAPAN', title: 'Memilih Pembuat Kaos', focus: 'Penalaran dan modus', intro: 'Penjualan kaos: S = 5, M = 12, L = 20, XL = 8. Toko akan menambah stok.', st: [
            { q: 'Ukuran statistik apa yang paling tepat untuk menentukan ukuran terlaris?', o: ['Mean', 'Median', 'Modus', 'Jangkauan'], c: 2, h: 'Yang dicari adalah yang paling sering terjual.', e: 'Modus: nilai dengan frekuensi tertinggi.' },
            { q: 'Ukuran apa yang menjadi modus?', o: ['S', 'M', 'L', 'XL'], c: 2, h: 'Cari frekuensi terbesar.', e: 'L terjual 20, paling banyak.' },
            { q: 'Berapa total kaos terjual?', o: ['40', '45', '50', '55'], c: 1, h: '5 + 12 + 20 + 8.', e: '5 + 12 + 20 = 37, + 8 = 45.' },
            { q: 'Jika stok baru 90 kaos dibagi sesuai proporsi penjualan, berapa kaos L?', o: ['30', '36', '40', '45'], c: 2, h: 'Proporsi L = 20 dari 45.', e: '(20 &divide; 45) &times; 90 = 40.' }] },
        { id: 'p10', tier: 'transfer', tag: 'DIAGRAM', title: 'Penjualan Es Krim Empat Hari', focus: 'Membaca data', intro: 'Penjualan es krim: Senin 15, Selasa 25, Rabu 20, Kamis 40.', st: [
            { q: 'Berapa total penjualan empat hari?', o: ['90', '95', '100', '110'], c: 2, h: '15 + 25 + 20 + 40.', e: '15 + 25 + 20 + 40 = 100.' },
            { q: 'Berapa rata-rata per hari?', o: ['20', '25', '30', '35'], c: 1, h: 'Total dibagi 4.', e: '100 &divide; 4 = 25.' },
            { q: 'Hari mana yang penjualannya di atas rata-rata?', o: ['Selasa dan Kamis', 'Hanya Kamis', 'Rabu dan Kamis', 'Senin dan Kamis'], c: 1, h: 'Bandingkan tiap hari dengan 25 (sama dengan 25 bukan di atas).', e: 'Hanya Kamis (40). Selasa tepat 25, sama dengan rata-rata.' }] }
    ];
    const TIERS = [['mudah', 'MUDAH'], ['menengah', 'MENENGAH'], ['sulit', 'SULIT'], ['transfer', 'TRANSFER']];
    let LF = 'semua', LP = null;
    const trophies = () => Object.keys(L.done).length + Object.keys(L.clean).length;
    function renderLat() {
        if (LP) return renderProb();
        const x = X(), xp = x ? x.G.xp : 0, lv = lvlOf(xp), a = xpAt(lv), b = xpAt(lv + 1), nm = userName();
        const cnt = t => PROBS.filter(p => p.tier === t).length, dn = t => PROBS.filter(p => p.tier === t && L.done[p.id]).length;
        const cols = ['#ffc83d', '#ff9d2e', '#ff4f5e', '#ffe08a'];
        const path = '<div class="path">' + TIERS.map((t, i) => '<div><em style="border-color:' + cols[i] + '"><s>' + (i + 1) + '</s></em>' + t[1] + '<br><span style="color:' + cols[i] + '">' + dn(t[0]) + '/' + cnt(t[0]) + '</span></div>').join('') + '</div>';
        const chips = '<div class="tabs2" id="latChips"><button class="' + (LF === 'semua' ? 'on' : '') + '" data-f="semua">SEMUA ' + PROBS.length + '</button>' + TIERS.map(t => '<button class="' + (LF === t[0] ? 'on' : '') + '" data-f="' + t[0] + '">' + t[1] + ' ' + cnt(t[0]) + '</button>').join('') + '</div>';
        const list = PROBS.filter(p => LF === 'semua' || p.tier === LF).map((p, i) => {
            const d = L.done[p.id], ti = TIERS.findIndex(t => t[0] === p.tier);
            return '<button type="button" class="hcard c' + (ti + 1) + '" data-p="' + p.id + '"><div><span class="tag' + (ti === 2 ? ' red' : '') + '">' + p.tag + '</span><span class="tag red" style="background:' + cols[ti] + ';color:#2a1000">' + p.tier.toUpperCase() + '</span></div><h3 style="margin-top:4px">' + esc(p.title) + '</h3><p>Fokus: ' + esc(p.focus) + ' &middot; ' + p.st.length + ' tahap</p><div class="pbar"><i style="width:' + (d ? 100 : 0) + '%"></i></div><div class="st">' + (d ? (L.clean[p.id] ? 'SELESAI &middot; TANPA PETUNJUK &#9733;' : 'SELESAI') : 'BELUM DIMAINKAN') + '</div><span class="no">0' + (i + 1) + '</span><span class="go" style="font-family:var(--fp);font-style:italic;font-weight:900;font-size:.75rem;letter-spacing:.14em">MULAI &#9654;</span></button>';
        }).join('');
        $('#rootLat').innerHTML = back() + '<div class="crumb2">// MENU / LATIHAN</div><h1 class="hub-title">LATIHAN</h1>' +
            '<div class="pcard" style="margin-top:18px"><div class="trophy-row"><div><div class="nm" style="font-family:var(--fp);font-style:italic;font-weight:900;font-size:1.5rem">' + esc(nm) + '</div><div class="kk">LV ' + lv + ' &middot; ' + rankOf(lv).toUpperCase() + '</div><div class="pbar" style="width:min(420px,70vw)"><i style="width:' + Math.round((xp - a) / (b - a) * 100) + '%"></i></div></div><div style="text-align:right"><div class="big" style="font-size:2.6rem">' + trophies() + '<small style="font-size:1.2rem">/' + PROBS.length * 2 + '</small></div><div class="kk">TROPHY</div></div></div></div>' +
            '<div class="crumb2">// JALUR BELAJAR</div>' + path + '<p style="font-weight:700;margin-bottom:10px">Mulai dari Mudah, lalu naik ke Menengah dan Sulit. Tiap soal dipecah per tahap, dan petunjuk siap membantu.</p>' + chips +
            '<a class="hcard c5" href="#m/latihan"><h3>Latihan Acak, Sprint &amp; Tantangan Harian <span class="tag">ACAK</span></h3><p>Soal baru setiap kali: santai, Sprint 60 detik, atau Tantangan Harian. Kumpulkan XP dan lencana.</p><i class="go fa-solid fa-play"></i></a>' + list;
        $$('[data-f]', $('#rootLat')).forEach(b => b.onclick = () => { LF = b.dataset.f; renderLat(); });
        $$('[data-p]', $('#rootLat')).forEach(b => b.onclick = () => { LP = { p: PROBS.find(p => p.id === b.dataset.p), i: 0, hint: false, ans: null, clean: true }; renderLat(); window.scrollTo(0, 0); });
    }
    function renderProb() {
        const root = $('#rootLat'), p = LP.p, s = p.st[LP.i];
        if (LP.i >= p.st.length) {
            const first = !L.done[p.id]; L.done[p.id] = 1; if (LP.clean) L.clean[p.id] = 1; jset(LK, L);
            if (first && X()) X().addXP(20, 'Latihan selesai: ' + p.title);
            root.innerHTML = '<a class="backbtn" href="#lat" id="qb"><i class="fa-solid fa-caret-left"></i> KEMBALI</a><div class="pcard"><div class="kk">// MISI SELESAI</div><div class="big">&#127942;</div><h3 style="font-family:var(--fp);font-style:italic;font-weight:900;font-size:1.6rem">' + esc(p.title) + '</h3><p style="margin-top:6px">' + (LP.clean ? 'Tanpa petunjuk: trophy bonus didapat!' : 'Selesai dengan bantuan petunjuk. Coba lagi tanpa petunjuk untuk trophy bonus.') + '</p><button class="gobtn" id="done" style="margin-top:14px">KE DAFTAR LATIHAN</button></div>';
            $('#qb').onclick = $('#done').onclick = (ev) => { if (ev && ev.preventDefault) ev.preventDefault(); LP = null; renderLat(); };
            return;
        }
        root.innerHTML = '<a class="backbtn" href="#lat" id="qb"><i class="fa-solid fa-caret-left"></i> KEMBALI</a><div class="crumb2">// LATIHAN / ' + p.tier.toUpperCase() + ' &middot; ' + esc(p.title).toUpperCase() + '</div>' +
            '<div class="panel2"><h3>' + esc(p.title) + '</h3><p style="margin-top:6px;line-height:1.7">' + p.intro + '</p></div>' +
            '<div class="stagebar">' + p.st.map((_, i) => '<i class="' + (i < LP.i ? 'd' : i === LP.i ? 'c' : '') + '"></i>').join('') + '</div>' +
            '<div class="panel2"><div class="kk" style="font-family:var(--fp);font-style:italic;font-weight:900;letter-spacing:.2em;font-size:.72rem;color:var(--gold)">TAHAP ' + (LP.i + 1) + ' DARI ' + p.st.length + '</div><div style="font-size:1.1rem;line-height:1.7;margin-top:6px">' + s.q + '</div>' +
            s.o.map((o, i) => '<button type="button" class="opt" data-i="' + i + '">' + String.fromCharCode(65 + i) + '. ' + o + '</button>').join('') +
            '<div style="margin-top:12px"><button type="button" class="tag" id="hintBtn" style="border:0;cursor:pointer;font-size:.8rem;padding:6px 16px">&#128161; PETUNJUK</button></div><div id="hintOut"></div><div id="fb"></div></div>';
        $('#qb').onclick = (ev) => { ev.preventDefault(); LP = null; renderLat(); };
        $('#hintBtn').onclick = () => { if (LP.ans !== null) return; if (!LP.hint) { L.hints++; jset(LK, L); } LP.hint = true; LP.clean = false; $('#hintOut').innerHTML = '<div class="hintbox">&#128161; ' + s.h + '</div>'; };
        $$('.opt', root).forEach(b => b.onclick = () => {
            if (LP.ans !== null) return; const i = +b.dataset.i, ok = i === s.c; 
            if (!ok) { b.classList.add('no'); LP.clean = false; b.disabled = true; $('#fb').innerHTML = '<div class="hintbox">Belum tepat. Coba pilihan lain, atau buka petunjuk.</div>'; return; }
            LP.ans = i; b.classList.add('ok'); if (X() && !L.done[p.id]) X().addXP(5, 'Tahap benar');
            $$('.opt', root).forEach(e => e.disabled = true);
            $('#fb').innerHTML = '<div class="hintbox"><b>Benar!</b> ' + s.e + '</div><button type="button" class="gobtn" id="nx" style="margin-top:12px">' + (LP.i < p.st.length - 1 ? 'TAHAP BERIKUTNYA' : 'SELESAIKAN') + ' &#9654;</button>';
            $('#nx').onclick = () => { LP.i++; LP.ans = null; LP.hint = false; renderProb(); window.scrollTo(0, 0); };
        });
    }

    /* =====================================================
       LAB
       ===================================================== */
    const med = a => { const n = a.length, m = n >> 1; return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
    function stats(v) {
        const a = v.slice().sort((x, y) => x - y), n = a.length, mean = a.reduce((x, y) => x + y, 0) / n, f = {}; let mx = 0;
        a.forEach(z => { f[z] = (f[z] || 0) + 1; mx = Math.max(mx, f[z]); });
        const modes = Object.keys(f).filter(k => f[k] === mx).map(Number), h = n >> 1, q1 = med(a.slice(0, h)), q3 = med(a.slice(n - h));
        return { a, n, mean, med: med(a), modes: mx === 1 ? null : modes, range: a[n - 1] - a[0], q1, q3, iqr: q3 - q1 };
    }
    function labChart(v, mean, md, ymax) {
        const W = 640, H = 240, pad = 36, bw = Math.min(56, (W - pad * 2) / v.length - 12), step = (W - pad * 2) / v.length, Y = z => H - 34 - z / ymax * (H - 60);
        let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lab-svg" role="img" aria-label="Diagram batang data">';
        for (let t = 0; t <= ymax; t += ymax / 4) s += '<line x1="' + pad + '" x2="' + (W - 8) + '" y1="' + Y(t) + '" y2="' + Y(t) + '" stroke="rgba(255,200,61,.15)"/><text x="' + (pad - 6) + '" y="' + (Y(t) + 4) + '" fill="#ffe08a" font-size="10" text-anchor="end">' + Math.round(t) + '</text>';
        v.forEach((z, i) => { const x = pad + step * i + (step - bw) / 2; s += '<rect x="' + x + '" y="' + Y(z) + '" width="' + bw + '" height="' + (H - 34 - Y(z)) + '" fill="#ffc83d" opacity=".9"><animate attributeName="height" from="0" to="' + (H - 34 - Y(z)) + '" dur=".4s"/></rect><text x="' + (x + bw / 2) + '" y="' + (Y(z) - 5) + '" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">' + z + '</text>'; });
        s += '<line x1="' + pad + '" x2="' + (W - 8) + '" y1="' + Y(mean) + '" y2="' + Y(mean) + '" stroke="#ff4f5e" stroke-width="2.5"/><text x="' + (W - 10) + '" y="' + (Y(mean) - 5) + '" fill="#ff4f5e" font-size="12" font-weight="800" text-anchor="end">Mean ' + fm(mean) + '</text>';
        s += '<line x1="' + pad + '" x2="' + (W - 8) + '" y1="' + Y(md) + '" y2="' + Y(md) + '" stroke="#fff" stroke-width="2" stroke-dasharray="7 5"/><text x="' + (pad + 4) + '" y="' + (Y(md) + 15) + '" fill="#fff" font-size="12" font-weight="800">Median ' + fm(md) + '</text>';
        return s + '</svg>';
    }
    let LTAB = 'geser', LV = [6, 8, 8, 9, 10, 12, 15], LX = 6, labXp = {};
    function labXP(k) { if (!labXp[k] && X()) { labXp[k] = 1; X().addXP(3, 'Eksperimen Lab'); } }
    function renderLab() {
        const tabs = '<div class="tabs2">' + [['geser', 'GESER DATA'], ['outlier', 'EFEK DATA EKSTREM'], ['sim', 'SIMULATOR']].map(t => '<button data-tab="' + t[0] + '" class="' + (LTAB === t[0] ? 'on' : '') + '">' + t[1] + '</button>').join('') + '</div>';
        let body = '';
        if (LTAB === 'geser') {
            const s = stats(LV);
            body = '<div class="panel2"><h3>Geser Data</h3><p style="margin-top:4px">Tekan + dan &minus; pada tiap data. Lihat diagram dan ukuran statistik berubah. Perhatikan mana yang selalu bergerak dan mana yang bertahan.</p><div class="stepper">' +
                LV.map((z, i) => '<div class="stp"><button data-d="-1" data-i="' + i + '">&minus;</button><b>' + z + '</b><button data-d="1" data-i="' + i + '">+</button></div>').join('') + '</div>' + labChart(LV, s.mean, s.med, 30) +
                '<div class="chips"><span>Mean<b>' + fm(s.mean) + '</b></span><span>Median<b>' + fm(s.med) + '</b></span><span>Modus<b>' + (s.modes ? s.modes.join(', ') : 'tidak ada') + '</b></span><span>Jangkauan<b>' + s.range + '</b></span><span>Q1<b>' + fm(s.q1) + '</b></span><span>Q3<b>' + fm(s.q3) + '</b></span><span>IQR<b>' + fm(s.iqr) + '</b></span></div>' +
                '<div style="margin:6px 0 10px;font-size:.88rem;color:#ffe9c9">Data terurut: ' + s.a.join(', ') + '</div><button class="tag" id="rst" style="border:0;cursor:pointer;padding:6px 16px">&#8635; RESET DATA</button></div>';
        } else if (LTAB === 'outlier') {
            const v = [4, 5, 5, 6, LX], s = stats(v);
            body = '<div class="panel2"><h3>Efek Data Ekstrem</h3><p style="margin-top:4px">Empat data tetap: 4, 5, 5, 6. Geser data kelima. Mean ikut tertarik, median bertahan.</p><div class="stepper"><div class="stp"><b>Data ke-5: ' + LX + '</b></div></div><input type="range" class="range2" id="lx" min="1" max="60" value="' + LX + '" aria-label="Nilai data kelima">' + labChart(v, s.mean, s.med, 60) +
                '<div class="chips"><span>Mean<b>' + fm(s.mean) + '</b></span><span>Median<b>' + fm(s.med) + '</b></span><span>Selisih mean &minus; median<b>' + fm(s.mean - s.med) + '</b></span></div><div class="hintbox">' + (LX > 20 ? 'Data ekstrem menarik mean jauh ke atas, sementara median hampir tidak bergerak. Untuk data seperti ini, median lebih mewakili.' : 'Coba geser data kelima ke nilai besar (misalnya 40) dan perhatikan mean dibanding median.') + '</div></div>';
        } else {
            body = '<a class="hcard c5" href="#m/simulator"><h3>Simulator Statistika Real-time</h3><p>Ketik datamu sendiri dan lihat mean, median, modus, jangkauan, dan kuartil terhitung langsung, lengkap dengan boxplot.</p><div class="st">Buka simulator</div><span class="no">03</span><i class="go fa-solid fa-play"></i></a>';
        }
        $('#rootLab').innerHTML = head('LAB', 'LAB', 'Geser angkanya, lihat grafik dan tabelnya berubah. Cari nilai yang selalu bertahan.') + tabs + body;
        $$('[data-tab]', $('#rootLab')).forEach(b => b.onclick = () => { LTAB = b.dataset.tab; renderLab(); });
        $$('[data-d]', $('#rootLab')).forEach(b => b.onclick = () => { const i = +b.dataset.i; LV[i] = Math.max(0, Math.min(30, LV[i] + +b.dataset.d)); labXP('geser'); renderLab(); });
        const r = $('#rst'); if (r) r.onclick = () => { LV = [6, 8, 8, 9, 10, 12, 15]; renderLab(); };
        const lx = $('#lx'); if (lx) lx.oninput = () => { LX = +lx.value; labXP('out'); renderLab(); const n = $('#lx'); if (n) n.focus(); };
    }

    /* =====================================================
       PROGRES (ditambahkan di atas profil yang sudah ada)
       ===================================================== */
    function decorateProfil() {
        const root = $('#profilRoot'), SP = SPm(), x = X(); if (!root || !SP || !x || $('#aurOverall')) return;
        let tot = 0, seen = 0; SP.ORDER.forEach(id => SP.SUBS[id].forEach((_, k) => { tot++; if (SP.seen[id + '/' + k]) seen++; }));
        const tri = MAPMODES.filter(m => T.tried[m.id]).length, pct = Math.round((seen / tot * 60) + (Object.keys(L.done).length / PROBS.length * 25) + (tri / 6 * 15)), lv = lvlOf(x.G.xp), ri = rankIdx(lv);
        const nxt = ri < RANKS.length - 1 ? 'Level ' + RMIN[ri + 1] + ' &rarr; ' + RANKS[ri + 1] : 'Rank tertinggi tercapai';
        const rk = RANKS.map((r, i) => '<div style="display:flex;justify-content:space-between;padding:8px 14px;margin-top:6px;border-left:6px solid ' + (i === ri ? 'var(--crim)' : 'rgba(255,200,61,.4)') + ';background:' + (i === ri ? 'rgba(225,29,46,.3)' : 'rgba(255,255,255,.04)') + ';font-weight:800"><span>' + (i === RANKS.length - 1 ? '&#128081; ' : '') + r.toUpperCase() + '</span><span style="color:var(--gold)">Lv ' + RMIN[i] + '+' + (i === ri ? ' &middot; KAMU' : '') + '</span></div>').join('');
        const d = document.createElement('div'); d.id = 'aurOverall';
        d.innerHTML = '<div class="crumb2" style="margin-top:6px">// MENU / PROGRES</div><h1 class="hub-title">PROGRES</h1><div class="hub-sub">Skor, level, dan pencapaianmu di satu tempat.</div>' +
            '<div class="pcard"><div class="kk">// PROGRES KESELURUHAN</div><div class="big">' + pct + '%</div><div class="pbar"><i style="width:' + pct + '%"></i></div><span class="ghost">' + pct + '%</span>' +
            '<div class="overall-grid"><div><b>' + trophies() + '/' + PROBS.length * 2 + '</b><small>TROPHY</small></div><div><b>' + x.G.xp + '</b><small>TOTAL XP</small></div><div><b>' + L.hints + '</b><small>PETUNJUK</small></div><div><b>' + rankOf(lv).toUpperCase() + '</b><small>RANK &middot; LV ' + lv + '</small></div></div></div>' +
            '<div class="crumb2">// PROGRES TIAP MENU</div><a class="hcard c1" href="#belajar"><h3>Belajar</h3><p>' + seen + '/' + tot + ' bagian dibuka</p><div class="pbar"><i style="width:' + Math.round(seen / tot * 100) + '%"></i></div><i class="go fa-solid fa-play"></i></a>' +
            '<a class="hcard c2" href="#game"><h3>Game</h3><p>' + tri + '/6 trial sudah dicoba</p><div class="pbar"><i style="width:' + Math.round(tri / 6 * 100) + '%"></i></div><i class="go fa-solid fa-play"></i></a>' +
            '<a class="hcard c3" href="#lat"><h3>Latihan</h3><p>' + Object.keys(L.done).length + '/' + PROBS.length + ' misi selesai</p><div class="pbar"><i style="width:' + Math.round(Object.keys(L.done).length / PROBS.length * 100) + '%"></i></div><i class="go fa-solid fa-play"></i></a>' +
            '<a class="hcard c4" href="#lab"><h3>Lab</h3><p>Eksperimen Geser Data, Data Ekstrem, dan Simulator</p><i class="go fa-solid fa-play"></i></a>' +
            '<div class="panel2" style="margin-top:16px"><h3>AUREON Rank System</h3><p style="margin-top:4px;font-size:.9rem">Naik level dengan XP untuk membuka rank berikutnya. Berikutnya: ' + nxt + '</p>' + rk + '</div>';
        root.insertBefore(d, root.firstChild);
    }

    /* ---------- router hook ---------- */
    document.addEventListener('sp:route', e => {
        const id = e.detail.id, m = { pengertian: 'belajar', penyajian: 'belajar', pemusatan: 'belajar', penyebaran: 'belajar', simulator: 'lab', latihan: 'lat', kuis: 'game', profil: 'profil', 'hub-belajar': 'belajar', 'hub-game': 'game', 'hub-lat': 'lat', 'hub-lab': 'lab' };
        $$('#navTabs a').forEach(a => a.classList.toggle('on', m[id] === a.dataset.n));
        if (id === 'kuis') markTried('arena');
        if (id === 'hub-belajar') renderBelajar();
        if (id === 'hub-game') { GS = null; renderGame(); }
        if (id === 'hub-lat') { LP = null; renderLat(); }
        if (id === 'hub-lab') renderLab();
        if (id === 'profil') { T = jget(TK, T); L = jget(LK, L); setTimeout(decorateProfil, 0); }
        if (id === null) selectMenu(selIdx);
        updHud();
    });
    updHud();
})();
