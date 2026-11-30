/* AUREON Academy - Asisten AI (aditif; tidak mengubah fitur lama). Backend: server.js (/api/chat) */
(function () {
  const KEY = 'aureonChats', $ = (q, r) => (r || document).querySelector(q);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let chats = []; try { chats = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  let cur = null, busy = false, ctrl = null, pendingImg = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(chats.slice(0, 40).map(c => ({ ...c, messages: c.messages.map(m => ({ role: m.role, content: m.content, fb: m.fb, error: !!m.error, hadImg: !!(m.img || m.hadImg) })) })))); } catch (e) {} };
  const newChat = () => { cur = { id: Date.now(), title: 'Chat baru', messages: [] }; chats.unshift(cur); save(); render(); };

  /* Markdown + LaTeX: protect code and formulas before HTML/Markdown processing. */
  function md(src) {
    src = String(src || '');
    const code = [], math = [];
    const token = (kind, i) => '\uE000' + kind + i + '\uE001';
    // Protect fenced and inline code first, so dollar signs inside code are not math.
    src = src.replace(/```([\w-]*)\n?([\s\S]*?)```/g, (m, lang, body) => {
      const i = code.push('<pre><code' + (lang ? ' class="language-' + esc(lang) + '"' : '') + '>' + esc(body.replace(/\n$/, '')) + '</code></pre>') - 1;
      return token('C', i);
    });
    src = src.replace(/`([^`\n]+)`/g, (m, body) => {
      const i = code.push('<code>' + esc(body) + '</code>') - 1;
      return token('C', i);
    });
    // Auto-wrap standalone equations that the model accidentally emitted without delimiters.
    src = src.split('\n').map(line => {
      const t = line.trim();
      const looksMath = t.length > 0 && t.length < 220 && !/^(#{1,6} |[-*] |\d+\. |>|`)/.test(t) &&
        /(?:\\(?:frac|dfrac|tfrac|sqrt|sum|int|lim|begin|alpha|beta|theta|pi|cdot|times|pm|infty|left|right)|[=^_])/.test(t) &&
        /^[A-Za-z0-9\s+\-*/=<>^_{}().,\\|\[\]]+$/.test(t) && !/\$/.test(t);
      return looksMath ? '$$' + t + '$$' : line;
    }).join('\n');
    // Display math first, then inline math. Supports $$...$$, \[...\], \(...\), and $...$.
    src = src.replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|(?<!\\)\$([^\n$]+?)(?<!\\)\$/g,
      (m, a, b, c, d) => {
        const display = a !== undefined || b !== undefined;
        const tex = (a ?? b ?? c ?? d).trim();
        let html;
        try {
          html = window.katex
            ? window.katex.renderToString(tex, { displayMode:display, throwOnError:false, strict:'ignore', trust:false, output:'htmlAndMathml' })
            : '<span class="math-fallback"' + (display ? ' data-display="true"' : '') + '>' + esc(tex) + '</span>';
        } catch (e) {
          html = '<span class="math-fallback">' + esc(tex) + '</span>';
        }
        const i = math.push(display ? '<div class="math-block">' + html + '</div>' : html) - 1;
        return token('M', i);
      });

    let h = esc(src)
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
      .replace(/^### (.+)$/gm, '<h5>$1</h5>')
      .replace(/^## (.+)$/gm, '<h4>$1</h4>')
      .replace(/^# (.+)$/gm, '<h3>$1</h3>')
      .replace(/^(?:[-*] .+(?:\n|$))+/gm, m => '<ul>' + m.trim().split('\n').map(l => '<li>' + l.slice(2) + '</li>').join('') + '</ul>')
      .replace(/^(?:\d+\. .+(?:\n|$))+/gm, m => '<ol>' + m.trim().split('\n').map(l => '<li>' + l.replace(/^\d+\. /, '') + '</li>').join('') + '</ol>')
      .replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
    h = h.replace(/\uE000C(\d+)\uE001/g, (m, i) => code[Number(i)] || '')
         .replace(/\uE000M(\d+)\uE001/g, (m, i) => math[Number(i)] || '');
    return h;
  }
  /* ---------- UI ---------- */
  const root = document.createElement('div'); root.id = 'aiRoot';
  root.innerHTML = `<button id="aiFab" aria-label="Buka asisten AI" title="Tanya Aureon AI"><i class="fa-solid fa-wand-magic-sparkles"></i></button>
  <section id="aiPanel" aria-label="Asisten AI Aureon" hidden>
    <aside id="aiSide"><button id="aiNew"><i class="fa-solid fa-plus"></i> Chat baru</button><div id="aiList"></div></aside>
    <div id="aiMain">
      <header><button id="aiHist" aria-label="Riwayat"><i class="fa-solid fa-clock-rotate-left"></i></button><b>Aureon AI</b><span id="aiStatus"></span>
        <button id="aiExp" aria-label="Ekspor" title="Ekspor chat"><i class="fa-solid fa-download"></i></button>
        <button id="aiDel" aria-label="Hapus" title="Hapus chat"><i class="fa-solid fa-trash"></i></button>
        <button id="aiClose" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button></header>
      <div id="aiMsgs" aria-live="polite"></div>
      <div id="aiSug"></div>
      <footer><div id="aiPrev"></div>
        <div class="row"><label class="ico" title="Unggah gambar soal"><i class="fa-solid fa-image"></i><input id="aiFile" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>
        <textarea id="aiIn" rows="1" placeholder="Tanya matematika atau apa saja..." maxlength="4000"></textarea>
        <button id="aiSend" aria-label="Kirim"><i class="fa-solid fa-paper-plane"></i></button></div></footer>
    </div></section>`;
  document.body.appendChild(root);
  const panel = $('#aiPanel'), msgsEl = $('#aiMsgs'), inp = $('#aiIn');
  const SUG = ['Jelaskan mean, median, modus dengan contoh', 'Buktikan rumus abc: $ax^2+bx+c=0$', 'Hitung $\\int x^2\\,dx$ langkah demi langkah', 'Apa itu machine learning?'];

  function render() {
    $('#aiList').innerHTML = chats.map(c => `<div class="it${c === cur ? ' on' : ''}" data-id="${c.id}">${esc(c.title)}</div>`).join('');
    msgsEl.innerHTML = '';
    if (!cur.messages.length) msgsEl.innerHTML = '<div class="hello"><img src="assets/aureon-face.webp" alt=""><h3>Halo, aku Aureon!</h3><p>Tanya matematika (dengan rumus yang rapi) atau pengetahuan umum.</p></div>';
    cur.messages.forEach((m, i) => addBubble(m, i));
    $('#aiSug').innerHTML = cur.messages.length ? '' : SUG.map(s => `<button>${esc(s)}</button>`).join('');
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }
  function addBubble(m, i) {
    const d = document.createElement('div'); d.className = 'm ' + m.role; d.dataset.i = i;
    const body = m.role === 'user' ? esc(m.content).replace(/\n/g, '<br>') + (m.img ? '<br><img class="up" src="' + m.img + '" alt="gambar">' : m.hadImg ? '<br><small>[gambar]</small>' : '') : (m.error ? '<span class="err">' + esc(m.content) + '</span>' : md(m.content));
    d.innerHTML = '<div class="b">' + body + '</div>' + (m.role === 'user' ? '<div class="act"><button data-a="edit">Edit</button></div>'
      : '<div class="act"><button data-a="copy">Salin</button><button data-a="regen">Ulangi</button><button data-a="up" class="' + (m.fb === 1 ? 'on' : '') + '">👍</button><button data-a="down" class="' + (m.fb === -1 ? 'on' : '') + '">👎</button></div>');
    msgsEl.appendChild(d); return d;
  }
  const apiMsgs = () => cur.messages.filter(m => !m.error).map(m => m.role === 'user' && m.img ? { role: 'user', content: [{ type: 'text', text: m.content || 'Tolong analisis gambar ini.' }, { type: 'image_url', image_url: { url: m.img } }] } : { role: m.role, content: m.content });

  async function ask() {
    busy = true; $('#aiSend').innerHTML = '<i class="fa-solid fa-stop"></i>'; $('#aiStatus').textContent = 'mengetik...';
    const m = { role: 'assistant', content: '' }; cur.messages.push(m);
    const el = addBubble(m, cur.messages.length - 1); const bub = $('.b', el); bub.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    msgsEl.scrollTop = msgsEl.scrollHeight; ctrl = new AbortController();
    try {
      if (location.protocol === 'file:') throw new Error('Website dibuka langsung dari file index.html. Tutup tab ini, jalankan START_AUREON.bat, lalu buka http://127.0.0.1:3000.');
      const r = await fetch('/api/chat', {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body:JSON.stringify({ messages:apiMsgs().slice(0, -1) }), signal:ctrl.signal
      });
      let payload = {};
      try { payload = await r.json(); } catch (e) {}
      if (!r.ok) throw new Error([payload.error, payload.detail].filter(Boolean).join(' — ') || 'Server error ' + r.status);
      if (typeof payload.content !== 'string' || !payload.content.trim()) throw new Error('AI mengirim jawaban kosong. Coba lagi atau periksa konfigurasi model.');
      m.content = payload.content;
      bub.innerHTML = md(m.content);
    } catch (e) {
      if (e.name === 'AbortError') {
        m.content = m.content || '(Permintaan dihentikan.)';
      } else {
        m.error = true;
        m.content = e.message && e.message.toLowerCase().includes('failed to fetch')
          ? 'Tidak bisa terhubung ke server. Pastikan START_AUREON.bat berjalan dan buka http://127.0.0.1:3000.'
          : (e.message || 'Terjadi kesalahan saat meminta jawaban AI.');
      }
      bub.innerHTML = m.error ? '<span class="err">' + esc(m.content) + '</span>' : md(m.content);
    }
    if (cur.title === 'Chat baru') { const f = cur.messages[0]; cur.title = (f.content || 'Gambar').slice(0, 34); }
    busy = false; ctrl = null; $('#aiSend').innerHTML = '<i class="fa-solid fa-paper-plane"></i>'; $('#aiStatus').textContent = ''; save(); render();
  }
  function send(text) {
    text = (text ?? inp.value).trim(); if (busy || (!text && !pendingImg)) return;
    cur.messages.push({ role: 'user', content: text, img: pendingImg }); pendingImg = null; $('#aiPrev').innerHTML = ''; inp.value = ''; inp.style.height = ''; render(); ask();
  }
  /* ---------- events ---------- */
  $('#aiFab').onclick = () => { panel.hidden = false; $('#aiFab').hidden = true; if (!cur) cur = chats[0] || (newChat(), cur); render(); inp.focus(); };
  $('#aiClose').onclick = () => { panel.hidden = true; $('#aiFab').hidden = false; };
  $('#aiNew').onclick = () => { if (!busy) { newChat(); root.classList.remove('side'); } };
  $('#aiHist').onclick = () => root.classList.toggle('side');
  $('#aiList').onclick = e => { const it = e.target.closest('.it'); if (it && !busy) { cur = chats.find(c => c.id == it.dataset.id); root.classList.remove('side'); render(); } };
  $('#aiDel').onclick = () => { if (busy || !confirm('Hapus percakapan ini?')) return; chats = chats.filter(c => c !== cur); cur = null; if (!chats.length) newChat(); else { cur = chats[0]; save(); render(); } };
  $('#aiExp').onclick = () => { const t = cur.messages.map(m => (m.role === 'user' ? 'Kamu: ' : 'Aureon: ') + m.content).join('\n\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); a.download = 'aureon-chat.txt'; a.click(); };
  $('#aiSend').onclick = () => busy ? ctrl && ctrl.abort() : send();
  $('#aiSug').onclick = e => { if (e.target.tagName === 'BUTTON') send(e.target.textContent); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  inp.addEventListener('input', () => { inp.style.height = 'auto'; inp.style.height = Math.min(inp.scrollHeight, 120) + 'px'; });
  $('#aiFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!/^image\/(png|jpe?g|webp)$/.test(f.type) || f.size > 3e6) return alert('Gambar harus PNG/JPG/WEBP, maksimal 3 MB.');
    const r = new FileReader(); r.onload = () => { pendingImg = r.result; $('#aiPrev').innerHTML = '<img src="' + pendingImg + '" alt=""><button aria-label="Hapus">×</button>'; $('#aiPrev button').onclick = () => { pendingImg = null; $('#aiPrev').innerHTML = ''; }; }; r.readAsDataURL(f); };
  msgsEl.onclick = e => { const b = e.target.closest('button[data-a]'); if (!b || busy) return; const i = +b.closest('.m').dataset.i, m = cur.messages[i], a = b.dataset.a;
    if (a === 'copy') navigator.clipboard && navigator.clipboard.writeText(m.content).then(() => { b.textContent = 'Tersalin'; setTimeout(() => b.textContent = 'Salin', 1200); });
    else if (a === 'regen') { cur.messages.splice(i); render(); ask(); }
    else if (a === 'up' || a === 'down') { const v = a === 'up' ? 1 : -1; m.fb = m.fb === v ? 0 : v; save(); render(); }
    else if (a === 'edit') { inp.value = m.content; cur.messages.splice(i); render(); inp.focus(); } };
  if (location.protocol === 'file:') { $('#aiStatus').textContent = 'Buka melalui START_AUREON.bat'; }
  else fetch('/api/health').then(r => r.json()).then(h => { if (!h.configured) $('#aiStatus').textContent = 'AI belum dikonfigurasi'; else $('#aiStatus').textContent = 'AI siap · ' + (h.model || ''); }).catch(() => { $('#aiStatus').textContent = 'server tidak terhubung'; });
})();
