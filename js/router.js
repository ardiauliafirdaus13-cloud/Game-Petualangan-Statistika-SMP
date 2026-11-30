/* AUREON Academy - Router halaman
   #home | #m/<materi> | #m/<materi>/<n>  (membuat window.SP) */

/* =====================================================
   ROUTER: #home  |  #m/<materi>  |  #m/<materi>/<n>
   ===================================================== */
(function () {
    const COVERS = {
        pengertian: { c1: '#e11d2e', c2: '#6b0f1a', icon: 'fa-brain', tag: 'Konsep dasar',
            desc: 'Apa itu statistika, data vs datum, jenis data, serta populasi dan sampel.',
            art: '<circle cx="72" cy="150" r="64" fill="rgba(255,255,255,.14)"/><g fill="rgba(255,255,255,.55)"><circle cx="40" cy="120" r="5"/><circle cx="62" cy="138" r="5"/><circle cx="90" cy="118" r="5"/><circle cx="108" cy="146" r="5"/><circle cx="76" cy="164" r="5"/><circle cx="50" cy="162" r="5"/><circle cx="96" cy="176" r="5"/></g><g fill="#fff"><circle cx="62" cy="138" r="7"/><circle cx="90" cy="118" r="7"/><circle cx="76" cy="164" r="7"/></g><circle cx="160" cy="60" r="34" fill="rgba(255,255,255,.18)"/>' },
        penyajian: { c1: '#ff7a1a', c2: '#7a2a05', icon: 'fa-chart-column', tag: 'Diagram & grafik',
            desc: 'Diagram batang, garis, lingkaran, dan piktogram untuk menyajikan data.',
            art: '<g fill="rgba(255,255,255,.85)"><rect x="34" y="132" width="26" height="60" rx="3"/><rect x="70" y="102" width="26" height="90" rx="3"/><rect x="106" y="70" width="26" height="122" rx="3" fill="#fff"/><rect x="142" y="112" width="26" height="80" rx="3"/></g><polyline points="30,100 66,78 104,44 150,80 186,40" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' },
        pemusatan: { c1: '#ff9d00', c2: '#9a3412', icon: 'fa-bullseye', tag: 'Mean, median, modus',
            desc: 'Menemukan nilai pusat data lewat rata-rata, nilai tengah, dan yang paling sering muncul.',
            art: '<path d="M10 190 C 50 190 60 60 100 60 C 140 60 150 190 190 190 Z" fill="rgba(255,255,255,.22)"/><path d="M10 190 C 50 190 60 60 100 60 C 140 60 150 190 190 190" fill="none" stroke="#fff" stroke-width="3"/><line x1="100" y1="40" x2="100" y2="192" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><circle cx="100" cy="60" r="7" fill="#fff"/>' },
        penyebaran: { c1: '#ff4f5e', c2: '#5c0a1a', icon: 'fa-arrows-left-right', tag: 'Jangkauan & kuartil',
            desc: 'Seberapa menyebar datanya? Jangkauan, kuartil, dan jangkauan interkuartil.',
            art: '<line x1="24" y1="140" x2="176" y2="140" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-linecap="round"/><rect x="64" y="112" width="74" height="56" rx="4" fill="rgba(255,255,255,.28)" stroke="#fff" stroke-width="3"/><line x1="100" y1="112" x2="100" y2="168" stroke="#fff" stroke-width="3"/><line x1="24" y1="126" x2="24" y2="154" stroke="#fff" stroke-width="3"/><line x1="176" y1="126" x2="176" y2="154" stroke="#fff" stroke-width="3"/><path d="M24 90 H176" stroke="rgba(255,255,255,.7)" stroke-width="2"/><path d="M24 84 v12 M176 84 v12" stroke="rgba(255,255,255,.7)" stroke-width="2"/>' },
        simulator: { c1: '#ffc83d', c2: '#8a5a00', icon: 'fa-calculator', tag: 'Hitung otomatis',
            desc: 'Masukkan datamu sendiri dan lihat semua ukuran statistik terhitung langsung.',
            art: '<g fill="rgba(255,255,255,.9)"><rect x="40" y="96" width="120" height="8" rx="4" fill="rgba(255,255,255,.35)"/><rect x="40" y="130" width="120" height="8" rx="4" fill="rgba(255,255,255,.35)"/><rect x="40" y="164" width="120" height="8" rx="4" fill="rgba(255,255,255,.35)"/><circle cx="76" cy="100" r="11"/><circle cx="130" cy="134" r="11"/><circle cx="98" cy="168" r="11"/></g>' },
        latihan: { c1: '#ff9d2e', c2: '#7a2d00', icon: 'fa-dice', tag: 'Soal acak tanpa batas',
            desc: 'Soal baru tiap kali: santai, Sprint 60 detik, atau Tantangan Harian. Kumpulkan XP dan lencana.',
            art: '<rect x="40" y="70" width="84" height="84" rx="16" fill="rgba(255,255,255,.92)" transform="rotate(-10 82 112)"/><g fill="#7a2d00" transform="rotate(-10 82 112)"><circle cx="62" cy="92" r="7"/><circle cx="82" cy="112" r="7"/><circle cx="102" cy="132" r="7"/><circle cx="102" cy="92" r="7"/><circle cx="62" cy="132" r="7"/></g><path d="M158 40 l-18 34 h16 l-10 30 l30 -40 h-18 l12 -24 z" fill="rgba(255,255,255,.8)"/>' },
        kuis: { c1: '#f59e0b', c2: '#b91c1c', icon: 'fa-pen-to-square', tag: 'Evaluasi + sertifikat',
            desc: 'Uji pemahamanmu, lihat pembahasan tiap soal, lalu dapatkan sertifikat digital.',
            art: '<text x="100" y="168" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="150" fill="rgba(255,255,255,.28)">?</text><circle cx="152" cy="62" r="22" fill="#fff"/><path d="M142 62 l8 8 l14 -16" fill="none" stroke="#b91c1c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' }
    };
    const SUBICO = ['#e6a100','#e11d2e','#ff7a1a','#ff9d00','#ff4f5e','#ffd54a'];
    const ORDER = ['pengertian','penyajian','pemusatan','penyebaran','simulator','latihan','kuis'];
    const TITLES = { pengertian: 'Pengertian Dasar Statistika', penyajian: 'Penyajian Data', pemusatan: 'Ukuran Pemusatan Data',
                     penyebaran: 'Ukuran Penyebaran Data', simulator: 'Simulator Statistika', latihan: 'Latihan Acak & Tantangan', kuis: 'Battle Arena: Evaluasi Kuis Interaktif' };
    const SUBOVERRIDE = { simulator: [{ title: 'Simulator Statistika Real-time', desc: 'Ketik data, hasilnya langsung dihitung.', icon: 'fa-calculator' }],
                          latihan: [{ title: 'Latihan Acak, Sprint & Tantangan Harian', desc: 'Soal baru setiap kali, kumpulkan XP dan lencana.', icon: 'fa-dice' }],
                          kuis: [{ title: 'Kuis Evaluasi & Sertifikat', desc: 'Kerjakan soal, lihat pembahasan, unduh hasilnya.', icon: 'fa-pen-to-square' }] };

    const $ = (q, r) => (r || document).querySelector(q);
    const $$ = (q, r) => [...(r || document).querySelectorAll(q)];
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* ----- progres (sub-bab yang sudah dibuka) ----- */
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem('statistikaSmpSeen') || '{}'); } catch (e) {}
    const saveSeen = () => { try { localStorage.setItem('statistikaSmpSeen', JSON.stringify(seen)); } catch (e) {} };

    /* ----- bangun daftar sub-bab dari konten yang sudah ada ----- */
    const SUBS = {};
    ORDER.forEach(id => {
        const sec = document.getElementById(id);
        const head = sec.firstElementChild;           // header lama (nomor + judul)
        head.classList.add('orig-head');
        const units = [];
        [...sec.children].slice(1).forEach(ch => {
            if (ch.classList.contains('pl-only') || ch.classList.contains('sub-only')) return;
            const kids = [...ch.children];
            if (ch.classList.contains('grid') && kids.length > 1 && kids.every(k => k.classList.contains('glass-panel'))) {
                ch.classList.add('sub-grid');
                kids.forEach(k => { k.classList.add('sub-unit'); units.push(k); });
            } else { ch.classList.add('sub-unit'); units.push(ch); }
        });
        const ov = SUBOVERRIDE[id];
        SUBS[id] = units.map((u, i) => {
            const h = $('h3, h4', u), p = $('p', u), ic = $('h3 i, h4 i', u);
            const o = ov && ov[i];
            let icon = o ? o.icon : 'fa-book-open';
            if (!o && ic) { const m = (ic.className.match(/fa-(?!solid|regular|brands)[a-z0-9-]+/) || [])[0]; if (m) icon = m; }
            let title = o ? o.title : (h ? h.textContent.replace(/\s+/g, ' ').trim() : 'Sub-bab ' + (i + 1));
            let desc = o ? o.desc : (p ? p.textContent.replace(/\s+/g, ' ').trim() : '');
            if (desc.length > 90) desc = desc.slice(0, 87).trim() + '…';
            return { el: u, title, desc, icon };
        });
        sec.classList.add('materi');
        // wadah judul & navigasi
        const slot = document.createElement('div'); slot.className = 'pl-only'; slot.dataset.slot = 'pl'; sec.insertBefore(slot, sec.children[1]);
        const sslot = document.createElement('div'); sslot.className = 'sub-only'; sslot.dataset.slot = 'sub'; sec.insertBefore(sslot, sec.children[2]);
        const nav = document.createElement('div'); nav.className = 'sub-only sub-nav'; nav.dataset.slot = 'nav'; sec.appendChild(nav);
    });

    window.SP = { SUBS, ORDER, TITLES, COVERS, get seen() { return seen; }, saveSeen };
    const prog = id => { const n = SUBS[id].length; let d = 0; for (let i = 0; i < n; i++) if (seen[id + '/' + i]) d++; return [d, n]; };

    function coverHTML(id, idx, big) {
        const c = COVERS[id];
        return '<div class="cover-art" style="background:linear-gradient(145deg,' + c.c1 + ',' + c.c2 + ')">' +
            '<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + c.art + '</svg>' +
            '<span class="cover-no">' + (id === 'kuis' ? '<i class="fa-solid ' + c.icon + '" style="font-size:2rem"></i>' : String(idx + 1).padStart(2, '0')) + '</span>' +
            '<span class="cover-title">' + esc(TITLES[id]) + '</span></div>';
    }

    /* ----- home: kartu cover ----- */
    function renderHome() {
        $('#coverGrid').innerHTML = ORDER.map((id, i) => {
            const c = COVERS[id], [d, n] = prog(id), pct = Math.round(d / n * 100);
            return '<a href="#m/' + id + '" class="cover-card" aria-label="Buka materi ' + esc(TITLES[id]) + '">' +
                coverHTML(id, i) +
                '<span class="cover-play"><i class="fa-solid fa-play" style="margin-left:3px"></i></span>' +
                '<span class="cover-meta"><b>' + esc(TITLES[id]) + '</b><small>' + esc(c.desc) + '</small></span>' +
                '<span class="cover-prog" aria-hidden="true"><i style="width:' + pct + '%"></i></span></a>';
        }).join('');
        $('#shelfCount').textContent = ORDER.length + ' materi';
        if (window.SP_afterHome) window.SP_afterHome();
    }

    /* ----- halaman materi (playlist) ----- */
    function renderPlaylist(id) {
        const sec = document.getElementById(id), i = ORDER.indexOf(id), c = COVERS[id], subs = SUBS[id], [d, n] = prog(id);
        const first = Math.max(0, subs.findIndex((_, k) => !seen[id + '/' + k]));
        $('[data-slot=pl]', sec).innerHTML =
            '<div class="crumb"><a class="crumb-back" href="#home" aria-label="Kembali ke beranda"><i class="fa-solid fa-chevron-left"></i></a>' +
            '<span class="path"><a href="#home">Beranda</a> / <b>' + esc(TITLES[id]) + '</b></span></div>' +
            '<div class="pl-head" style="background:linear-gradient(180deg,' + c.c1 + ' 0%,' + c.c2 + ' 100%)">' +
            '<div class="pl-art">' + coverHTML(id, i) + '</div>' +
            '<div class="pl-info"><div class="kind">Materi ' + (i + 1) + ' &bull; ' + esc(c.tag) + '</div>' +
            '<h2>' + esc(TITLES[id]) + '</h2><p>' + esc(c.desc) + '</p>' +
            '<div class="stat">AUREON Academy &bull; ' + n + ' sub-bab &bull; ' + d + ' selesai dibuka</div></div></div>' +
            '<div class="pl-bar"><a class="pl-play" href="#m/' + id + '/' + first + '" aria-label="Mulai belajar"><i class="fa-solid fa-play" style="margin-left:3px"></i></a>' +
            '<span class="lbl">' + (d ? 'Lanjutkan belajar' : 'Mulai belajar') + '</span></div>' +
            '<div class="track-cols"><span style="text-align:center">#</span><span>Sub-bab</span><span style="text-align:right">Status</span></div>' +
            subs.map((s, k) => {
                const ok = seen[id + '/' + k];
                return '<a class="track' + (ok ? ' seen' : '') + '" href="#m/' + id + '/' + k + '"><span class="no"><span class="n">' + (k + 1) + '</span><span class="p"><i class="fa-solid fa-play"></i></span></span>' +
                    '<span class="ttl"><span class="ico" style="background:' + SUBICO[(i + k) % SUBICO.length] + '"><i class="fa-solid ' + s.icon + '"></i></span>' +
                    '<span class="tx"><b>' + esc(s.title) + '</b><small>' + esc(s.desc) + '</small></span></span>' +
                    '<span class="st">' + (ok ? '<i class="fa-solid fa-circle-check"></i> <span class="lbl-t">Dibuka</span>' : '<span class="lbl-t">Belum</span>') + '</span></a>';
            }).join('');
    }

    /* ----- halaman sub-bab ----- */
    function renderSub(id, k) {
        const sec = document.getElementById(id), subs = SUBS[id], s = subs[k], i = ORDER.indexOf(id), single = subs.length === 1;
        $('[data-slot=sub]', sec).innerHTML =
            '<div class="crumb"><a class="crumb-back" href="' + (single ? '#home' : '#m/' + id) + '" aria-label="Kembali"><i class="fa-solid fa-chevron-left"></i></a>' +
            '<span class="path"><a href="#home">Beranda</a> / ' + (single ? '' : '<a href="#m/' + id + '">' + esc(TITLES[id]) + '</a> / ') + '<b>' + esc(s.title) + '</b></span></div>' +
            '<h2 class="sub-title"><small>Materi ' + (i + 1) + (single ? '' : ' &bull; Sub-bab ' + (k + 1) + ' dari ' + subs.length) + '</small>' + esc(s.title) + '</h2>';
        let nav = '';
        if (k > 0) nav += '<a class="sp-btn sp-btn-ghost" href="#m/' + id + '/' + (k - 1) + '"><i class="fa-solid fa-backward-step"></i> Sebelumnya</a>'; else nav += '<span></span>';
        if (k < subs.length - 1) nav += '<a class="sp-btn sp-btn-green" href="#m/' + id + '/' + (k + 1) + '">Berikutnya <i class="fa-solid fa-forward-step"></i></a>';
        else if (i < ORDER.length - 1) nav += '<a class="sp-btn sp-btn-green" href="#m/' + ORDER[i + 1] + '">Materi berikutnya <i class="fa-solid fa-forward-step"></i></a>';
        else nav += '<a class="sp-btn sp-btn-green" href="#home"><i class="fa-solid fa-house"></i> Ke beranda</a>';
        $('[data-slot=nav]', sec).innerHTML = single ? '' : nav;
    }

    function fixCharts() { if (window.Chart) $$('canvas').forEach(cv => { const ch = Chart.getChart(cv); if (ch) ch.resize(); }); }

    /* ----- router ----- */
    function route() {
        const h = (location.hash || '#home').replace(/^#/, '');
        const HUB = { belajar: 'v-belajar', game: 'v-game', lat: 'v-lat', lab: 'v-lab' };
        if (HUB[h]) {
            renderHome();
            $$('main > section').forEach(s => s.classList.remove('view-on', 'mode-pl', 'mode-sub', 'sub-mode'));
            $$('.sub-on, .sub-show').forEach(e => e.classList.remove('sub-on', 'sub-show'));
            document.body.classList.remove('route-home', 'in-sub');
            document.getElementById(HUB[h]).classList.add('view-on'); window.scrollTo(0, 0);
            document.dispatchEvent(new CustomEvent('sp:route', { detail: { id: 'hub-' + h, k: null } }));
            return;
        }
        if (h === 'profil') {
            $$('main > section').forEach(s => s.classList.remove('view-on', 'mode-pl', 'mode-sub', 'sub-mode'));
            document.body.classList.remove('route-home', 'in-sub');
            $$('.sp-chip').forEach(c => c.classList.remove('active'));
            $('#profil').classList.add('view-on'); window.scrollTo(0, 0);
            document.dispatchEvent(new CustomEvent('sp:route', { detail: { id: 'profil', k: null } }));
            return;
        }
        const parts = h.split('/');
        let id = null, k = null;
        if (parts[0] === 'm' && ORDER.includes(parts[1])) { id = parts[1]; if (parts[2] !== undefined && /^\d+$/.test(parts[2]) && +parts[2] < SUBS[id].length) k = +parts[2]; }
        if (h === 'daftar-materi') { id = null; }
        if (id && k === null && SUBS[id].length === 1) k = 0;   // materi 1 sub-bab: langsung buka isinya

        $$('main > section').forEach(s => s.classList.remove('view-on', 'mode-pl', 'mode-sub', 'sub-mode'));
        $$('.sub-on, .sub-show').forEach(e => e.classList.remove('sub-on', 'sub-show'));
        document.body.classList.toggle('route-home', !id);
        document.body.classList.toggle('in-sub', k !== null);
        $$('.sp-chip').forEach(c => c.classList.toggle('active', c.dataset.target === id));

        if (!id) {
            renderHome();
            $('#home').classList.add('view-on');
            if (h === 'daftar-materi') setTimeout(() => $('#daftar-materi').scrollIntoView({ behavior: 'smooth' }), 30); else window.scrollTo(0, 0);
            document.dispatchEvent(new CustomEvent('sp:route', { detail: { id: null, k: null } }));
            return;
        }
        const sec = document.getElementById(id);
        sec.classList.add('view-on');
        if (k === null) { renderPlaylist(id); sec.classList.add('mode-pl'); }
        else {
            renderSub(id, k); sec.classList.add('mode-sub', 'sub-mode');
            SUBS[id][k].el.classList.add('sub-on');
            let top = SUBS[id][k].el; while (top.parentElement !== sec) top = top.parentElement; top.classList.add('sub-show');
            sec.classList.remove('mode-pl');
            const isNew = !seen[id + '/' + k]; seen[id + '/' + k] = 1; saveSeen();
            try { localStorage.setItem('statistikaSmpLast', id + '/' + k); } catch (e) {}
            if (isNew) document.dispatchEvent(new CustomEvent('sp:subopen', { detail: { id, k } }));
        }
        const row = $('#chipRow'), c = $('.sp-chip.active');
        if (row && c) row.scrollTo({ left: c.offsetLeft - row.clientWidth / 2 + c.clientWidth / 2 });
        window.scrollTo(0, 0);
        requestAnimationFrame(() => { fixCharts(); setTimeout(fixCharts, 120); });
        document.dispatchEvent(new CustomEvent('sp:route', { detail: { id, k } }));
    }
    window.addEventListener('hashchange', route);
    route();
})();
