/* AUREON Academy - Login ala Spotify (tanpa password)
   Data pengguna disimpan di sessionStorage */

/* ---------- Login ala Spotify (tanpa password) ---------- */
const SESSION_KEY = 'statistikaSmpUser';
function loadUser() { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { return null; } }
function saveUser(u) { try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(u)); } catch (e) {} }
function clearUser() { try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {} }

function greetWord() {
    const h = new Date().getHours();
    return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam';
}
function applyUser(u) {
    const first = (u.name || 'Tamu').trim().split(/\s+/)[0];
    document.getElementById('greeting').textContent = greetWord() + ', ' + first;
    document.getElementById('avatarBtn').textContent = first.charAt(0).toUpperCase();
    document.getElementById('menuName').textContent = u.name;
    document.getElementById('menuClass').textContent = u.cls || '';
    if (!u.guest) {
        document.getElementById('studentName').value = u.name;
        document.getElementById('studentClass').value = u.cls;
    }
    document.getElementById('loginGate').classList.add('hide');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
}
function doLogin(e) {
    e.preventDefault();
    const u = { name: document.getElementById('loginName').value.trim(), cls: document.getElementById('loginClass').value, guest: false };
    if (!u.name) return;
    saveUser(u); applyUser(u);
}
function guestLogin() {
    const u = { name: 'Tamu', cls: '', guest: true };
    saveUser(u); applyUser(u);
}
function doLogout() {
    clearUser();
    document.getElementById('avatarMenu').classList.remove('open');
    document.getElementById('loginName').value = '';
    document.getElementById('loginClass').value = '';
    document.getElementById('loginGate').classList.remove('hide');
    document.body.classList.add('locked');
}
function toggleAvatarMenu(e) { e.stopPropagation(); document.getElementById('avatarMenu').classList.toggle('open'); }
document.addEventListener('click', () => document.getElementById('avatarMenu').classList.remove('open'));

(function initUser() {
    const u = loadUser();
    if (u) applyUser(u);
})();
