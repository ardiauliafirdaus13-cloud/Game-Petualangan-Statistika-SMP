/* AUREON Academy - Fitur belajar
   State game, latihan acak, profil & wrapped, pencarian, lembar rumus,
 pintasan beranda, simulator boxplot + dot plot, XP kuis */

(function () {
    const SP = window.SP; if (!SP) return;
    const $ = (q, r) => (r || document).querySelector(q);
    const $$ = (q, r) => [...(r || document).querySelectorAll(q)];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ================= STATE GAME ================= */
    const LS = 'statistikaSmpGame';
    let G = { xp: 0, streak: 0, lastDay: '', badges: {}, daily: '', st: {} };
    try { const r = JSON.parse(localStorage.getItem(LS) || 'null'); if (r) G = Object.assign(G, r); } catch (e) {}
    G.badges = G.badges || {};
    G.st = Object.assign({ practiceOk: 0, practiceAll: 0, bestCombo: 0, sprintBest: 0, quizBest: 0, quizDone: 0, simRuns: 0, searches: 0 }, G.st || {});
    const save = () => { try { localStorage.setItem(LS, JSON.stringify(G)); } catch (e) {} };
    const dayStr = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    function touchDay() {
        const t = dayStr(); if (G.lastDay === t) return;
        const y = new Date(); y.setDate(y.getDate() - 1);
        G.streak = (G.lastDay === dayStr(y)) ? (G.streak || 0) + 1 : 1; G.lastDay = t; save();
    }
    const lvlOf = xp => Math.floor((1 + Math.sqrt(1 + 4 * xp / 50)) / 2);
    const xpAt = l => 50 * l * (l - 1);
    const LV_NAMES = ['Initiate', 'Apprentice', 'Scholar', 'Adept', 'Master', 'Grandmaster'], LV_MIN = [1, 3, 5, 7, 10, 14];
    const lvlName = l => { let r = 0; LV_MIN.forEach((m, i) => { if (l >= m) r = i; }); return LV_NAMES[r]; };
    const subsSeen = () => Object.keys(SP.seen).filter(k => SP.seen[k]).length;
    const subsTotal = () => SP.ORDER.reduce((a, id) => a + SP.SUBS[id].length, 0);

    const BADGES = [
        { id: 'first', icon: 'fa-seedling', name: 'Langkah Pertama', desc: 'Buka sub-bab pertamamu', ok: () => subsSeen() >= 1 },
        { id: 'half', icon: 'fa-book-open', name: 'Rajin Baca', desc: 'Buka 10 sub-bab', ok: () => subsSeen() >= 10 },
        { id: 'all', icon: 'fa-graduation-cap', name: 'Khatam Materi', desc: 'Buka semua sub-bab', ok: () => subsSeen() >= subsTotal() },
        { id: 'calc', icon: 'fa-calculator', name: 'Si Kalkulator', desc: 'Pakai simulator 3 kali', ok: () => G.st.simRuns >= 3 },
        { id: 'find', icon: 'fa-magnifying-glass', name: 'Detektif Materi', desc: 'Gunakan pencarian', ok: () => G.st.searches >= 1 },
        { id: 'p20', icon: 'fa-dumbbell', name: 'Latihan Rutin', desc: 'Benar 20 soal latihan', ok: () => G.st.practiceOk >= 20 },
        { id: 'c5', icon: 'fa-fire', name: 'Combo 5x', desc: '5 jawaban benar beruntun', ok: () => G.st.bestCombo >= 5 },
        { id: 'c10', icon: 'fa-fire-flame-curved', name: 'Combo 10x', desc: '10 jawaban benar beruntun', ok: () => G.st.bestCombo >= 10 },
        { id: 'sprint', icon: 'fa-bolt', name: 'Sprinter', desc: 'Skor 10+ di Sprint 60 detik', ok: () => G.st.sprintBest >= 10 },
        { id: 'daily', icon: 'fa-calendar-check', name: 'Tantangan Harian', desc: 'Selesaikan tantangan harian', ok: () => !!G.daily },
        { id: 'q75', icon: 'fa-medal', name: 'Lulus Kuis', desc: 'Skor kuis minimal 75', ok: () => G.st.quizBest >= 75 },
        { id: 'q100', icon: 'fa-trophy', name: 'Nilai Sempurna', desc: 'Skor kuis 100', ok: () => G.st.quizBest >= 100 },
        { id: 's3', icon: 'fa-calendar-days', name: 'Rajin 3 Hari', desc: 'Belajar 3 hari berturut-turut', ok: () => G.streak >= 3 }
    ];

    function toast(html, cls) {
        const box = $('#toasts'); if (!box) return;
        const t = document.createElement('div'); t.className = 'toast ' + (cls || ''); t.innerHTML = html; box.appendChild(t);
        requestAnimationFrame(() => t.classList.add('in'));
        setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 350); }, 2800);
        while (box.children.length > 4) box.firstChild.remove();
    }
    function confetti() {
        if (reduce) return;
        const cols = ['#ffc83d', '#ffffff', '#e11d2e', '#ff7a1a', '#ff9d00', '#ff4f5e'];
        for (let i = 0; i < 36; i++) {
            const e = document.createElement('i'); e.className = 'cf'; e.style.left = (8 + Math.random() * 84) + 'vw';
            e.style.background = cols[i % cols.length]; e.style.animationDelay = (Math.random() * .4) + 's';
            e.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); document.body.appendChild(e); setTimeout(() => e.remove(), 2600);
        }
    }
    function checkBadges() {
        BADGES.forEach(b => {
            if (!G.badges[b.id] && b.ok()) {
                G.badges[b.id] = Date.now(); save();
                toast('<i class="fa-solid ' + b.icon + '"></i> Lencana baru: <b>' + esc(b.name) + '</b>', 'bdg'); confetti();
            }
        });
    }
    function renderChip() { const a = $('#gStreak'), b = $('#gLv'); if (a) a.textContent = G.streak || 1; if (b) b.textContent = lvlOf(G.xp); }
    function addXP(n, why, quiet) {
        const before = lvlOf(G.xp); G.xp += n; touchDay(); save();
        if (!quiet) toast('<b>+' + n + ' XP</b> ' + esc(why || ''), 'xp');
        const after = lvlOf(G.xp);
        if (after > before) { toast('Naik ke <b>Level ' + after + '</b> &bull; ' + lvlName(after), 'lvl'); confetti(); }
        checkBadges(); renderChip();
    }
    touchDay(); renderChip();
    document.addEventListener('sp:subopen', () => addXP(10, 'Sub-bab baru dibuka'));

    /* ================= STATISTIK HELPER ================= */
    const med = a => { const n = a.length, m = n >> 1; return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
    const quart = a => { const n = a.length, h = n >> 1; return { q1: med(a.slice(0, h)), q2: med(a), q3: med(a.slice(n - h)) }; };
    const fmt = x => String(Math.round(x * 100) / 100).replace('.', ',');
    const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
    const shuffle = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

    /* ================= LATIHAN ACAK ================= */
    function genQ(r) {
        const type = ['mean', 'median', 'modus', 'range', 'iqr'][ri(r, 0, 4)];
        let data;
        if (type === 'mean') {
            const n = ri(r, 4, 7); data = Array.from({ length: n - 1 }, () => ri(r, 50, 100));
            const sum = data.reduce((a, b) => a + b, 0); data.push(50 + ((n - (sum + 50) % n) % n));
        } else if (type === 'modus') {
            const n = ri(r, 6, 9);
            for (let t = 0; t < 600; t++) {
                data = Array.from({ length: n }, () => ri(r, 5, 12)); const f = {};
                data.forEach(v => f[v] = (f[v] || 0) + 1); const mx = Math.max(...Object.values(f));
                if (mx >= 2 && Object.values(f).filter(v => v === mx).length === 1) break; data = null;
            }
            if (!data) data = [7, 9, 7, 10, 8, 7, 11];
        } else { const n = type === 'iqr' ? ri(r, 6, 9) : ri(r, 5, 8); data = Array.from({ length: n }, () => ri(r, 40, 100)); }
        data = shuffle(r, data);
        const so = data.slice().sort((a, b) => a - b), n = so.length, J = so.join(', ');
        let q, ans, steps;
        if (type === 'mean') {
            const sum = so.reduce((a, b) => a + b, 0); ans = sum / n; q = 'Hitung Mean (rata-rata) data berikut.';
            steps = 'Jumlah = ' + data.join(' + ') + ' = ' + sum + '<br>Mean = ' + sum + ' ÷ ' + n + ' = ' + fmt(ans);
        } else if (type === 'median') {
            ans = med(so); q = 'Tentukan Median (nilai tengah) data berikut.';
            steps = 'Urutkan: ' + J + ' (n = ' + n + ')<br>' + (n % 2 ? 'n ganjil → data ke-' + ((n + 1) / 2) + ' = ' + fmt(ans) : 'n genap → rata-rata data ke-' + (n / 2) + ' dan ke-' + (n / 2 + 1) + ' = (' + so[n / 2 - 1] + ' + ' + so[n / 2] + ') ÷ 2 = ' + fmt(ans));
        } else if (type === 'modus') {
            const f = {}; so.forEach(v => f[v] = (f[v] || 0) + 1); const mx = Math.max(...Object.values(f));
            ans = +Object.keys(f).find(k => f[k] === mx); q = 'Tentukan Modus (data yang paling sering muncul).';
            steps = 'Urutkan: ' + J + '<br>Angka ' + ans + ' muncul ' + mx + ' kali (paling sering) → Modus = ' + ans;
        } else if (type === 'range') {
            ans = so[n - 1] - so[0]; q = 'Tentukan Jangkauan (Range) data berikut.';
            steps = 'Urutkan: ' + J + '<br>Range = terbesar − terkecil = ' + so[n - 1] + ' − ' + so[0] + ' = ' + ans;
        } else {
            const Q = quart(so); ans = Q.q3 - Q.q1; q = 'Hitung Jangkauan Interkuartil (IQR) data berikut.';
            const h = n >> 1;
            steps = 'Urutkan: ' + J + ' (n = ' + n + ')<br>Q2 (median) = ' + fmt(Q.q2) + '<br>Bagian bawah: ' + so.slice(0, h).join(', ') + ' → Q1 = ' + fmt(Q.q1) +
                '<br>Bagian atas: ' + so.slice(n - h).join(', ') + ' → Q3 = ' + fmt(Q.q3) + '<br>IQR = Q3 − Q1 = ' + fmt(Q.q3) + ' − ' + fmt(Q.q1) + ' = ' + fmt(ans);
        }
        return { type, data, q, ans, steps };
    }
    const TYPE_LABEL = { mean: 'Mean', median: 'Median', modus: 'Modus', range: 'Jangkauan', iqr: 'IQR' };

    let P = { mode: 'santai', q: null, combo: 0, ok: 0, all: 0, answered: false, last: null, time: 60, timer: null, running: false, finished: false, dq: [], di: 0, dailyOk: 0, sprintXp: 0 };
    window.SP_pendingMode = null;
    const stopTimer = () => { if (P.timer) { clearInterval(P.timer); P.timer = null; } };
    function resetPractice(mode) {
        stopTimer(); const keep = G.st;
        P = { mode, q: null, combo: 0, ok: 0, all: 0, answered: false, last: null, time: 60, timer: null, running: false, finished: false, dq: [], di: 0, dailyOk: 0, sprintXp: 0 };
        if (mode === 'santai') { P.running = true; P.q = genQ(Math.random); }
        if (mode === 'harian') { let h = 7; for (const c of dayStr()) h = (h * 31 + c.charCodeAt(0)) | 0; const r = mulberry(h); P.dq = [genQ(r), genQ(r), genQ(r)]; }
    }
    function startMode() {
        if (P.mode === 'sprint') { P.running = true; P.time = 60; P.q = genQ(Math.random); P.timer = setInterval(tick, 1000); }
        if (P.mode === 'harian') { P.running = true; P.di = 0; P.q = P.dq[0]; }
        render();
    }
    function tick() {
        P.time--; const el = $('#prTime'); if (el) { el.textContent = P.time; el.parentElement.classList.toggle('low', P.time <= 10); }
        if (P.time <= 0) finishSprint();
    }
    function finishSprint() {
        stopTimer(); P.running = false; P.finished = true;
        const isBest = P.ok > G.st.sprintBest; if (isBest) G.st.sprintBest = P.ok; save();
        P.isBest = isBest; if (P.sprintXp) toast('<b>+' + P.sprintXp + ' XP</b> dari Sprint', 'xp'); checkBadges(); render();
    }
    function finishDaily() {
        P.running = false; P.finished = true; const first = G.daily !== dayStr();
        if (first) { G.daily = dayStr(); save(); addXP(20 + P.dailyOk * 5, 'Tantangan harian selesai'); confetti(); }
        P.firstToday = first; render();
    }
    function submitAnswer(raw) {
        if (P.answered || !P.q) return;
        const v = parseFloat(String(raw).trim().replace(',', '.')); if (isNaN(v)) { const i = $('#prInput'); if (i) i.focus(); return; }
        const ok = Math.abs(v - P.q.ans) < 0.011;
        P.answered = true; P.all++; G.st.practiceAll++; P.last = { ok, v };
        if (ok) {
            P.ok++; P.combo++; G.st.practiceOk++; G.st.bestCombo = Math.max(G.st.bestCombo, P.combo);
            if (P.mode === 'harian') P.dailyOk++;
            if (P.mode === 'sprint') { P.sprintXp += 3; addXP(3, '', true); }
            else addXP(5 + (P.combo % 5 === 0 ? 5 : 0), P.combo % 5 === 0 ? 'Bonus combo ' + P.combo + 'x!' : 'Jawaban benar', P.mode === 'harian');
        } else { P.combo = 0; }
        save(); checkBadges(); render();
        if (P.mode === 'sprint' && P.running) setTimeout(() => { if (P.running) nextQ(); }, ok ? 450 : 1400);
    }
    function nextQ() {
        if (P.mode === 'harian') { P.di++; if (P.di >= 3) { finishDaily(); return; } P.q = P.dq[P.di]; }
        else P.q = genQ(Math.random);
        P.answered = false; P.last = null; render();
    }
    function render() {
        const root = $('#practiceRoot'); if (!root) return;
        const dailyDone = G.daily === dayStr();
        const tabs = [['santai', 'Santai'], ['sprint', 'Sprint 60 detik'], ['harian', 'Tantangan Harian' + (dailyDone ? ' ✓' : '')]]
            .map(t => '<button type="button" class="pr-tab' + (P.mode === t[0] ? ' on' : '') + '" data-mode="' + t[0] + '">' + t[1] + '</button>').join('');
        let h = '<div class="pr-tabs">' + tabs + '</div>';
        const stats = '<div class="pr-stats"><div class="pr-stat hot"><small>Combo</small><b>' + P.combo + 'x</b></div><div class="pr-stat"><small>Benar</small><b>' + P.ok + '/' + P.all + '</b></div>' +
            (P.mode === 'sprint' ? '<div class="pr-stat time' + (P.time <= 10 && P.running ? ' low' : '') + '"><small>Waktu</small><b id="prTime">' + P.time + '</b></div>' :
                P.mode === 'harian' ? '<div class="pr-stat"><small>Soal</small><b>' + Math.min(P.di + 1, 3) + '/3</b></div>' : '<div class="pr-stat"><small>Rekor combo</small><b>' + G.st.bestCombo + 'x</b></div>') +
            '<div class="pr-stat"><small>' + (P.mode === 'sprint' ? 'Skor terbaik' : 'Akurasi total') + '</small><b>' + (P.mode === 'sprint' ? G.st.sprintBest : (G.st.practiceAll ? Math.round(G.st.practiceOk / G.st.practiceAll * 100) + '%' : '-')) + '</b></div></div>';
        if (P.finished) {
            if (P.mode === 'sprint') h += stats + '<div class="pr-center"><h3>Waktu habis!</h3><div class="pr-big">' + P.ok + '</div><p>soal benar dari ' + P.all + ' soal' + (P.isBest ? ' &mdash; <b style="color:#ffc83d">rekor baru!</b>' : '') + '. Kamu dapat +' + P.sprintXp + ' XP.</p><button class="pr-btn" data-act="again">Main lagi</button></div>';
            else h += stats + '<div class="pr-center"><h3>Tantangan selesai!</h3><div class="pr-big">' + P.dailyOk + '/3</div><p>' + (P.firstToday ? 'Mantap! Kamu dapat XP bonus harian. ' : 'Hari ini sudah diklaim, tapi kamu boleh latihan lagi. ') + 'Besok ada 3 soal baru.</p><button class="pr-btn" data-act="again">Ulangi latihan</button> <button class="pr-btn ghost" data-mode="santai">Ke mode santai</button></div>';
        } else if (!P.running) {
            const desc = P.mode === 'sprint' ? 'Jawab sebanyak mungkin soal dalam 60 detik. Setiap jawaban benar +3 XP. Skor terbaikmu: <b>' + G.st.sprintBest + '</b>.' :
                '3 soal yang sama untuk semua orang hari ini. ' + (dailyDone ? 'Kamu sudah menyelesaikannya hari ini &mdash; boleh diulang tanpa bonus XP.' : 'Selesaikan untuk bonus XP dan menjaga streak!');
            h += '<div class="pr-center"><h3>' + (P.mode === 'sprint' ? 'Sprint 60 Detik' : 'Tantangan Harian') + '</h3><p>' + desc + '</p><button class="pr-btn" data-act="start"><i class="fa-solid fa-play"></i> Mulai</button></div>';
        } else {
            const q = P.q;
            h += stats + '<div class="pr-q"><span class="tag">' + TYPE_LABEL[q.type] + '</span><h3>' + esc(q.q) + '</h3><div class="pr-data">' + q.data.map(v => '<span>' + v + '</span>').join('') + '</div>';
            h += '<form class="pr-form" id="prForm" autocomplete="off"><input id="prInput" type="text" inputmode="decimal" placeholder="Jawabanmu (pakai koma jika desimal)" aria-label="Jawaban"' + (P.answered ? ' disabled value="' + esc(P.last.v) + '"' : '') + '><button type="submit"' + (P.answered ? ' disabled style="opacity:.4"' : '') + '>Cek</button></form>';
            if (P.answered) {
                const ok = P.last.ok;
                h += '<div class="pr-fb ' + (ok ? 'ok' : 'no') + '"><b class="h">' + (ok ? 'Benar! ' + (P.combo >= 3 ? P.combo + 'x combo' : '') : 'Belum tepat. Jawaban yang benar: ' + fmt(q.ans)) + '</b><div class="steps">' + q.steps + '</div>' +
                    (P.mode === 'sprint' ? '' : '<div class="nx"><button class="pr-btn" data-act="next">' + (P.mode === 'harian' && P.di >= 2 ? 'Selesai' : 'Soal berikutnya') + ' <i class="fa-solid fa-forward-step"></i></button></div>') + '</div>';
            }
            h += '</div>';
        }
        root.innerHTML = h;
        const inp = $('#prInput'); if (inp && !P.answered) inp.focus({ preventScroll: true });
    }
    document.addEventListener('click', e => {
        const t = e.target.closest('[data-mode],[data-act]'); if (!t || !$('#practiceRoot') || !$('#practiceRoot').contains(t)) return;
        if (t.dataset.mode) { resetPractice(t.dataset.mode); render(); }
        else if (t.dataset.act === 'start') startMode();
        else if (t.dataset.act === 'again') { resetPractice(P.mode); if (P.mode !== 'santai') startMode(); else render(); }
        else if (t.dataset.act === 'next') nextQ();
    });
    document.addEventListener('submit', e => { if (e.target.id === 'prForm') { e.preventDefault(); submitAnswer($('#prInput').value); } });

    /* ================= PROFIL & WRAPPED ================= */
    function userInfo() { try { return (typeof loadUser === 'function' && loadUser()) || { name: 'Tamu', cls: '' }; } catch (e) { return { name: 'Tamu', cls: '' }; } }
    function wrappedPNG() {
        const u = userInfo(), c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
        const g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, '#ffc83d'); g.addColorStop(.45, '#0f5c2e'); g.addColorStop(1, '#0a0a0a');
        x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
        x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(150 + i * 110, 1180 - (i % 4) * 80, 26 + (i % 3) * 14, 0, 7); x.fill(); }
        const F = 'Inter, Segoe UI, Arial, sans-serif'; x.fillStyle = '#fff';
        x.font = '800 40px ' + F; x.fillText('AUREON ACADEMY', 80, 110);
        x.font = '800 118px ' + F; x.fillText('Wrapped', 80, 270); x.font = '600 38px ' + F; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText('Perjalanan belajarmu', 84, 330);
        x.fillStyle = '#000'; x.font = '800 60px ' + F; const nm = (u.name || 'Tamu').slice(0, 22); x.fillText(nm, 80, 470);
        x.font = '600 34px ' + F; x.fillStyle = 'rgba(0,0,0,.7)'; x.fillText('Level ' + lvlOf(G.xp) + ' • ' + lvlName(lvlOf(G.xp)) + (u.cls ? ' • ' + u.cls : ''), 80, 520);
        const rows = [['XP terkumpul', G.xp], ['Streak harian', G.streak + ' hari'], ['Sub-bab dibuka', subsSeen() + '/' + subsTotal()], ['Soal latihan benar', G.st.practiceOk], ['Rekor combo', G.st.bestCombo + 'x'], ['Skor kuis terbaik', G.st.quizBest || '-'], ['Lencana', Object.keys(G.badges).length + '/' + BADGES.length]];
        rows.forEach((r, i) => {
            const y = 620 + i * 90; x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.roundRect ? x.roundRect(80, y - 52, 920, 74, 18) : x.rect(80, y - 52, 920, 74); x.fill();
            x.fillStyle = 'rgba(255,255,255,.8)'; x.font = '600 32px ' + F; x.fillText(r[0], 110, y);
            x.fillStyle = '#fff'; x.font = '800 38px ' + F; x.textAlign = 'right'; x.fillText(String(r[1]), 970, y); x.textAlign = 'left';
        });
        x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '600 28px ' + F; x.fillText(new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 80, 1290);
        return c.toDataURL('image/png');
    }
    function renderProfil() {
        const root = $('#profilRoot'), u = userInfo(), L = lvlOf(G.xp), a = xpAt(L), b = xpAt(L + 1), pct = Math.round((G.xp - a) / (b - a) * 100);
        const got = Object.keys(G.badges).length;
        root.innerHTML =
            '<div class="crumb"><a class="crumb-back" href="#home" aria-label="Kembali"><i class="fa-solid fa-chevron-left"></i></a><span class="path"><a href="#home">Beranda</a> / <b>Profil</b></span></div>' +
            '<div class="prof-head"><div class="prof-av">' + esc((u.name || 'T').charAt(0).toUpperCase()) + '</div><div class="prof-info"><div class="kind">Profil</div><h2>' + esc(u.name || 'Tamu') + '</h2>' +
            '<div class="xpbar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>' +
            '<div class="xl">Level ' + L + ' &bull; ' + lvlName(L) + ' &bull; ' + (G.xp - a) + ' / ' + (b - a) + ' XP menuju Level ' + (L + 1) + (u.cls ? ' &bull; ' + esc(u.cls) : '') + '</div></div></div>' +
            '<div class="prof-stats">' +
            '<div class="pstat"><small>Total XP</small><b>' + G.xp + '</b></div>' +
            '<div class="pstat"><small>Streak harian</small><b><i class="fa-solid fa-fire" style="color:#ff9d00;font-size:1.2rem"></i> ' + (G.streak || 1) + '</b></div>' +
            '<div class="pstat"><small>Sub-bab dibuka</small><b>' + subsSeen() + '/' + subsTotal() + '</b></div>' +
            '<div class="pstat"><small>Akurasi latihan</small><b>' + (G.st.practiceAll ? Math.round(G.st.practiceOk / G.st.practiceAll * 100) + '%' : '-') + '</b></div>' +
            '<div class="pstat"><small>Rekor combo</small><b>' + G.st.bestCombo + 'x</b></div>' +
            '<div class="pstat"><small>Kuis terbaik</small><b>' + (G.st.quizBest || '-') + '</b></div></div>' +
            '<h3 class="sec-t">Lencana <span style="color:#b3b3b3;font-size:.9rem;font-weight:600">' + got + '/' + BADGES.length + '</span></h3><div class="badge-grid">' +
            BADGES.map(b => '<div class="bdg' + (G.badges[b.id] ? ' got' : '') + '"><div class="bi"><i class="fa-solid ' + (G.badges[b.id] ? b.icon : 'fa-lock') + '"></i></div><b>' + esc(b.name) + '</b><small>' + esc(b.desc) + '</small></div>').join('') + '</div>' +
            '<h3 class="sec-t">Progres materi</h3><div class="mprog">' + SP.ORDER.filter(id => id !== 'kuis' || true).map(id => {
                const n = SP.SUBS[id].length; let d = 0; for (let i = 0; i < n; i++) if (SP.seen[id + '/' + i]) d++;
                return '<a class="mprog-row" href="#m/' + id + '" style="color:inherit;text-decoration:none"><span class="n">' + esc(SP.TITLES[id]) + '</span><div class="xpbar"><i style="width:' + Math.round(d / n * 100) + '%"></i></div><span style="text-align:right;color:#b3b3b3">' + d + '/' + n + '</span></a>';
            }).join('') + '</div>' +
            '<h3 class="sec-t">Statistika Wrapped</h3><div class="wr-box"><div class="wr-act"><p>Rangkuman belajarmu dalam satu kartu, ala Spotify Wrapped. Unduh dan bagikan ke teman sekelas!</p>' +
            '<button class="pr-btn" id="wrapBtn" type="button"><i class="fa-solid fa-wand-magic-sparkles"></i> Buat kartu Wrapped</button><a class="pr-btn ghost" id="wrapDl" download="statistika-wrapped.png" style="display:none;text-align:center;text-decoration:none">Unduh PNG</a></div><div id="wrapPrev"></div></div>' +
            '<button class="danger-link" id="resetBtn" type="button">Reset semua progres</button>';
        $('#wrapBtn').onclick = () => { const url = wrappedPNG(); $('#wrapPrev').innerHTML = '<img alt="Kartu Statistika Wrapped" src="' + url + '">'; const d = $('#wrapDl'); d.href = url; d.style.display = 'block'; };
        $('#resetBtn').onclick = () => {
            if (!confirm('Hapus semua XP, lencana, dan progres belajar di perangkat ini?')) return;
            try { localStorage.removeItem(LS); localStorage.removeItem('statistikaSmpSeen'); localStorage.removeItem('statistikaSmpLast'); } catch (e) {} location.reload();
        };
    }

    /* ================= PENCARIAN ================= */
    let sIdx = null, sSel = 0, sRes = [];
    function buildIdx() {
        const rows = [];
        SP.ORDER.forEach(id => SP.SUBS[id].forEach((s, k) => rows.push({
            title: s.title, mt: SP.TITLES[id], href: '#m/' + id + '/' + k, color: SP.COVERS[id].c1, icon: s.icon,
            text: (id === 'latihan' || id === 'kuis') ? '' : (s.el.textContent || '').replace(/\s+/g, ' ').trim()
        })));
        rows.push({ title: 'Profil & Lencana', mt: 'Halaman', href: '#profil', color: '#535353', icon: 'fa-user', text: 'xp level streak lencana wrapped' });
        rows.push({ title: 'Lembar Rumus', mt: 'Alat', action: 'fx', color: '#ffc83d', icon: 'fa-square-root-variable', text: 'rumus mean median modus jangkauan kuartil iqr pencilan sudut juring' });
        return rows;
    }
    function hl(txt, toks) { let o = esc(txt); toks.forEach(t => { if (t.length > 1) o = o.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return o; }
    function doSearch(q) {
        sIdx = sIdx || buildIdx(); const toks = q.toLowerCase().split(/\s+/).filter(Boolean); const list = $('#srchList');
        if (!toks.length) { sRes = sIdx.map(r => ({ r, sn: '' })); }
        else {
            sRes = [];
            sIdx.forEach(r => {
                const T = r.title.toLowerCase(), M = r.mt.toLowerCase(), X = r.text.toLowerCase(); let sc = 0, ok = true;
                toks.forEach(t => { if (T.includes(t)) sc += 10; else if (M.includes(t)) sc += 4; else if (X.includes(t)) sc += 2; else ok = false; });
                if (!ok) return; let sn = '';
                const i = X.indexOf(toks.find(t => X.includes(t)) || '\u0000'); if (i >= 0) sn = (i > 40 ? '…' : '') + r.text.slice(Math.max(0, i - 40), i + 110) + '…';
                sRes.push({ r, sc, sn });
            });
            sRes.sort((a, b) => b.sc - a.sc);
        }
        sRes = sRes.slice(0, 9); sSel = 0;
        if (!sRes.length) { list.innerHTML = '<div class="srch-empty">Tidak ada hasil untuk &ldquo;' + esc(q) + '&rdquo;. Coba kata lain, misalnya <b>median</b> atau <b>kuartil</b>.</div>'; return; }
        list.innerHTML = '<div class="srch-h">' + (toks.length ? 'Hasil' : 'Jelajahi') + '</div>' + sRes.map((o, i) =>
            '<a class="srch-it' + (i === 0 ? ' sel' : '') + '" role="option" data-i="' + i + '" href="' + (o.r.href || '#') + '"><span class="si" style="background:' + o.r.color + '"><i class="fa-solid ' + o.r.icon + '"></i></span><span class="st"><b>' + hl(o.r.title, toks) + '</b><small>' + esc(o.r.mt) + (o.sn ? ' &bull; ' + hl(o.sn, toks) : '') + '</small></span></a>').join('');
    }
    function openSearch() { const m = $('#srch'); m.classList.remove('off'); const i = $('#srchInput'); i.value = ''; sIdx = null; doSearch(''); setTimeout(() => i.focus(), 20); }
    function closeSearch() { $('#srch').classList.add('off'); }
    function pick(i) {
        const o = sRes[i]; if (!o) return; G.st.searches++; save(); closeSearch(); checkBadges();
        if (o.r.action === 'fx') openFx(); else location.hash = o.r.href;
    }
    $('#searchBtn').onclick = openSearch;
    $('#srchInput').addEventListener('input', e => doSearch(e.target.value));
    $('#srch').addEventListener('click', e => { if (e.target.id === 'srch') closeSearch(); const a = e.target.closest('.srch-it'); if (a) { e.preventDefault(); pick(+a.dataset.i); } });
    document.addEventListener('keydown', e => {
        const typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '');
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!$('#loginGate').classList.contains('hide')) return; openSearch(); return; }
        if (e.key === '/' && !typing && $('#loginGate').classList.contains('hide')) { e.preventDefault(); openSearch(); return; }
        if (e.key === 'Escape') { closeSearch(); closeFx(); }
        if (!$('#srch').classList.contains('off')) {
            const items = $$('.srch-it'); if (!items.length) return;
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sSel = (sSel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((x, i) => x.classList.toggle('sel', i === sSel)); items[sSel].scrollIntoView({ block: 'nearest' }); }
            if (e.key === 'Enter') { e.preventDefault(); pick(sSel); }
        }
    });

    /* ================= LEMBAR RUMUS ================= */
    const FX = [
        ['Mean (rata-rata)', String.raw`$$\bar{x}=\frac{\sum x}{n}$$`, 'Jumlahkan semua data, bagi dengan banyak data.'],
        ['Median (nilai tengah)', String.raw`$$Me=x_{\frac{n+1}{2}}\quad(n\text{ ganjil})$$$$Me=\frac{x_{n/2}+x_{n/2+1}}{2}\quad(n\text{ genap})$$`, 'Urutkan data dulu dari yang terkecil.'],
        ['Modus', '', 'Data dengan frekuensi paling besar (paling sering muncul). Bisa lebih dari satu, atau tidak ada.'],
        ['Jangkauan (Range)', String.raw`$$R=x_{\max}-x_{\min}$$`, 'Selisih data terbesar dan terkecil.'],
        ['Kuartil & IQR', String.raw`$$IQR=Q_3-Q_1$$`, 'Q2 = median. Q1 = median bagian bawah, Q3 = median bagian atas (median tidak ikut dihitung jika n ganjil).'],
        ['Pencilan (outlier)', String.raw`$$x<Q_1-1{,}5\,IQR\ \ \text{atau}\ \ x>Q_3+1{,}5\,IQR$$`, 'Data yang terlalu jauh dari kelompoknya.'],
        ['Diagram lingkaran', String.raw`$$\text{sudut}=\frac{f}{\text{total}}\times 360^\circ$$$$\text{banyak}=\frac{\text{sudut}}{360^\circ}\times\text{total}$$`, 'Mengubah frekuensi menjadi sudut juring dan sebaliknya.']
    ];
    let fxBuilt = false;
    function openFx() {
        if (!fxBuilt) {
            $('#fxBody').innerHTML = FX.map(f => '<div class="fx-card"><h4>' + f[0] + '</h4>' + (f[1] ? '<div class="eq-line">' + f[1] + '</div>' : '') + '<p>' + f[2] + '</p></div>').join('');
            if (window.renderMathInElement) { try { renderMathInElement($('#fxBody'), { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }] }); } catch (e) {} }
            fxBuilt = true;
        }
        $('#fxDrawer').classList.add('open');
    }
    function closeFx() { $('#fxDrawer').classList.remove('open'); }
    $('#fxBtn').onclick = () => $('#fxDrawer').classList.contains('open') ? closeFx() : openFx();
    $('#fxClose').onclick = closeFx;

    /* ================= HOME: PINTASAN ================= */
    window.SP_afterHome = function () {
        const box = $('#homeQuick'); if (!box) return;
        let last = null; try { last = localStorage.getItem('statistikaSmpLast'); } catch (e) {}
        let id = SP.ORDER[0], k = 0; if (last && last.includes('/')) { const p = last.split('/'); if (SP.SUBS[p[0]] && SP.SUBS[p[0]][+p[1]]) { id = p[0]; k = +p[1]; } }
        const sub = SP.SUBS[id][k], cv = SP.COVERS[id], L = lvlOf(G.xp), dd = G.daily === dayStr();
        const tile = (href, bg, icon, t, sm, extra) => '<a class="quick" href="' + href + '" ' + (extra || '') + '><span class="qa" style="background:' + bg + '"><i class="fa-solid ' + icon + '"></i></span><span class="qt"><b>' + esc(t) + '</b><small>' + esc(sm) + '</small></span></a>';
        box.innerHTML =
            tile('#m/' + id + '/' + k, 'linear-gradient(145deg,' + cv.c1 + ',' + cv.c2 + ')', 'fa-play', (last ? 'Lanjutkan: ' : 'Mulai: ') + sub.title, SP.TITLES[id]) +
            tile('#m/latihan', 'linear-gradient(145deg,#ff9d2e,#7a2d00)', 'fa-calendar-check', 'Tantangan Harian', dd ? 'Selesai hari ini ✓' : '3 soal • bonus XP', 'data-pm="harian"') +
            tile('#m/latihan', 'linear-gradient(145deg,#f59e0b,#b91c1c)', 'fa-bolt', 'Sprint 60 Detik', 'Rekor: ' + G.st.sprintBest + ' soal', 'data-pm="sprint"') +
            tile('#profil', 'linear-gradient(145deg,#ffc83d,#8a5a00)', 'fa-user', 'Level ' + L + ' • ' + G.xp + ' XP', (G.streak || 1) + ' hari beruntun • ' + Object.keys(G.badges).length + ' lencana') +
            '<button type="button" class="quick" id="qSearch"><span class="qa" style="background:#3a3a3a"><i class="fa-solid fa-magnifying-glass"></i></span><span class="qt"><b>Cari materi</b><small>Tekan Ctrl+K atau /</small></span></button>' +
            '<button type="button" class="quick" id="qFx"><span class="qa" style="background:linear-gradient(145deg,#ff4f5e,#5c0a1a)"><i class="fa-solid fa-square-root-variable"></i></span><span class="qt"><b>Lembar Rumus</b><small>Semua rumus di satu tempat</small></span></button>';
        $$('[data-pm]', box).forEach(a => a.addEventListener('click', () => { window.SP_pendingMode = a.dataset.pm; }));
        $('#qSearch').onclick = openSearch; $('#qFx').onclick = openFx;
    };

    /* ================= ROUTE EVENTS ================= */
    document.addEventListener('sp:route', e => {
        const id = e.detail.id;
        if (id !== 'latihan') stopTimer();
        if (id === 'latihan') { const pm = window.SP_pendingMode; window.SP_pendingMode = null; resetPractice(pm || P.mode || 'santai'); render(); }
        if (id === 'profil') renderProfil();
        closeFx();
    });

    /* ================= SIMULATOR: BOXPLOT + DOT PLOT ================= */
    const simIn = $('#simInput');
    if (simIn && typeof runSimulator === 'function') {
        const unit = simIn.closest('.sub-unit') || simIn.parentElement;
        const viz = document.createElement('div'); viz.className = 'viz'; viz.id = 'simViz';
        viz.innerHTML = '<h4>Visualisasi Otomatis</h4><p>Boxplot dan dot plot dari datamu: terlihat sebaran, kuartil, dan pencilan sekaligus.</p>' +
            '<div class="viz-bar"><button type="button" data-v="rand">Data acak</button><button type="button" data-v="out">Contoh dengan pencilan</button><button type="button" data-v="reset">Kembalikan contoh awal</button></div>' +
            '<div id="vizSvg"></div><div class="viz-chips" id="vizChips"></div><div class="viz-note" id="vizNote"></div>';
        unit.appendChild(viz);
        const parse = () => simIn.value.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n)).sort((a, b) => a - b);
        const niceStep = r => { const p = Math.pow(10, Math.floor(Math.log10(r || 1))), m = r / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; };
        function drawViz() {
            const a = parse(), svg = $('#vizSvg'), chips = $('#vizChips'), note = $('#vizNote');
            if (a.length < 4) { svg.innerHTML = ''; chips.innerHTML = ''; note.textContent = 'Masukkan minimal 4 angka (pisahkan dengan koma) untuk melihat boxplot.'; return; }
            const n = a.length, Q = quart(a), iqr = Q.q3 - Q.q1, lf = Q.q1 - 1.5 * iqr, hf = Q.q3 + 1.5 * iqr;
            const inl = a.filter(v => v >= lf && v <= hf), wl = inl[0], wh = inl[inl.length - 1], outs = a.filter(v => v < lf || v > hf);
            const mean = a.reduce((x, y) => x + y, 0) / n, lo = a[0], hi = a[n - 1], span = (hi - lo) || 1, W = 640, PAD = 34;
            const X = v => PAD + (v - lo) / span * (W - 2 * PAD);
            const cnt = {}; let maxS = 1; const dots = a.map(v => { cnt[v] = (cnt[v] || 0) + 1; maxS = Math.max(maxS, cnt[v]); return { v, i: cnt[v] - 1 }; });
            const bc = 40, dotBase = 92 + (maxS - 1) * 13, axY = dotBase + 16, H = axY + 28, step = niceStep(span / 6);
            let o = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Boxplot dan dot plot data">';
            o += '<line x1="' + X(wl) + '" y1="' + bc + '" x2="' + X(Q.q1) + '" y2="' + bc + '" stroke="#b3b3b3" stroke-width="2"/><line x1="' + X(Q.q3) + '" y1="' + bc + '" x2="' + X(wh) + '" y2="' + bc + '" stroke="#b3b3b3" stroke-width="2"/>';
            o += '<line x1="' + X(wl) + '" y1="' + (bc - 10) + '" x2="' + X(wl) + '" y2="' + (bc + 10) + '" stroke="#b3b3b3" stroke-width="2"/><line x1="' + X(wh) + '" y1="' + (bc - 10) + '" x2="' + X(wh) + '" y2="' + (bc + 10) + '" stroke="#b3b3b3" stroke-width="2"/>';
            o += '<rect x="' + X(Q.q1) + '" y="' + (bc - 20) + '" width="' + Math.max(2, X(Q.q3) - X(Q.q1)) + '" height="40" rx="4" fill="rgba(255,200,61,.25)" stroke="#ffc83d" stroke-width="2"><title>Q1 sampai Q3 (IQR = ' + fmt(iqr) + ')</title></rect>';
            o += '<line x1="' + X(Q.q2) + '" y1="' + (bc - 20) + '" x2="' + X(Q.q2) + '" y2="' + (bc + 20) + '" stroke="#fff" stroke-width="3"><title>Median = ' + fmt(Q.q2) + '</title></line>';
            o += '<path d="M' + X(mean) + ' ' + (bc - 7) + ' l7 7 l-7 7 l-7 -7 z" fill="#ff9d00" stroke="#121212" stroke-width="1.5"><title>Mean = ' + fmt(mean) + '</title></path>';
            outs.forEach(v => { o += '<circle cx="' + X(v) + '" cy="' + bc + '" r="5" fill="none" stroke="#ff4d6d" stroke-width="2"><title>Pencilan: ' + v + '</title></circle>'; });
            dots.forEach(d => { const out = d.v < lf || d.v > hf; o += '<circle cx="' + X(d.v) + '" cy="' + (dotBase - d.i * 13) + '" r="5" fill="' + (out ? '#ff4d6d' : '#ffc83d') + '" fill-opacity=".9"><title>' + d.v + '</title></circle>'; });
            o += '<line x1="' + PAD + '" y1="' + axY + '" x2="' + (W - PAD) + '" y2="' + axY + '" stroke="#4d4d4d"/>';
            for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-9; t += step) { o += '<line x1="' + X(t) + '" y1="' + axY + '" x2="' + X(t) + '" y2="' + (axY + 5) + '" stroke="#6a6a6a"/><text x="' + X(t) + '" y="' + (axY + 19) + '" text-anchor="middle">' + fmt(t) + '</text>'; }
            svg.innerHTML = o + '</svg>';
            const chip = (l, v) => '<span>' + l + '<b>' + v + '</b></span>';
            chips.innerHTML = chip('n', n) + chip('Min', fmt(lo)) + chip('Q1', fmt(Q.q1)) + chip('Median', fmt(Q.q2)) + chip('Q3', fmt(Q.q3)) + chip('Maks', fmt(hi)) + chip('IQR', fmt(iqr)) + chip('Pencilan', outs.length ? outs.join(', ') : 'tidak ada');
            const d = mean - Q.q2; let txt;
            if (Math.abs(d) <= 0.05 * span) txt = 'Mean (' + fmt(mean) + ') hampir sama dengan median (' + fmt(Q.q2) + '), jadi datamu cenderung <b>simetris</b>.';
            else if (d > 0) txt = 'Mean (' + fmt(mean) + ') lebih besar dari median (' + fmt(Q.q2) + '): ada nilai besar yang menarik rata-rata ke kanan (condong ke kanan).';
            else txt = 'Mean (' + fmt(mean) + ') lebih kecil dari median (' + fmt(Q.q2) + '): ada nilai kecil yang menarik rata-rata ke kiri (condong ke kiri).';
            if (outs.length) txt += ' Nilai <b>' + outs.join(', ') + '</b> termasuk pencilan, karena di luar batas ' + fmt(lf) + ' sampai ' + fmt(hf) + '.';
            note.innerHTML = txt;
        }
        const _rs = window.runSimulator; let simXp = false;
        window.runSimulator = function () { _rs(); drawViz(); G.st.simRuns++; save(); if (!simXp) { simXp = true; addXP(5, 'Mencoba simulator'); } else checkBadges(); };
        let db; simIn.addEventListener('input', () => { clearTimeout(db); db = setTimeout(() => { _rs(); drawViz(); }, 250); });
        viz.addEventListener('click', e => {
            const b = e.target.closest('button[data-v]'); if (!b) return;
            if (b.dataset.v === 'rand') { const n = 7 + Math.floor(Math.random() * 6); simIn.value = Array.from({ length: n }, () => 50 + Math.floor(Math.random() * 51)).join(', '); }
            if (b.dataset.v === 'out') simIn.value = '72, 75, 78, 80, 80, 82, 85, 88, 90, 30';
            if (b.dataset.v === 'reset') simIn.value = '70, 85, 90, 75, 80, 85, 95';
            window.runSimulator();
        });
        _rs(); drawViz();
    }

    /* ================= KUIS: XP ================= */
    if (typeof selectQuizAnswer === 'function') {
        const _sel = window.selectQuizAnswer;
        window.selectQuizAnswer = function (i) { let ok = false; try { ok = i === quizQuestions[currentQIndex].correct; } catch (e) {} _sel(i); if (ok) addXP(10, 'Jawaban kuis benar'); };
        const _cert = window.showCertificate;
        window.showCertificate = function () {
            try { if (quizScore > 100) quizScore = 100; } catch (e) {}
            _cert(); let sc = 0; try { sc = quizScore; } catch (e) {}
            G.st.quizDone++; G.st.quizBest = Math.max(G.st.quizBest, sc); save(); addXP(20, 'Kuis selesai');
            if (sc >= 75) confetti();
        };
    }
    window.__SPX = { G, addXP, toast, confetti, BADGES, checkBadges, save };
    checkBadges();
    window.dispatchEvent(new Event('hashchange'));
})();
