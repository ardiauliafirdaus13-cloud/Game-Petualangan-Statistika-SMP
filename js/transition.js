/* Transisi halaman: dipicu event 'sp:route' dari router lama (back/forward tetap normal). */
(function () {
  const m = document.querySelector('main'); if (!m) return;
  let first = true, t;
  document.addEventListener('sp:route', () => {
    if (first) { first = false; return; }
    m.classList.remove('pt-in'); void m.offsetWidth; m.classList.add('pt-in');
    clearTimeout(t); t = setTimeout(() => m.classList.remove('pt-in'), 650);
  });
})();
