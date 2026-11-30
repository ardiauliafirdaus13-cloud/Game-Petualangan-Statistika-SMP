/* AUREON Academy - Audio
   3. Efek suara (Web Audio) + BGM (lagu latar: assets/bgm.m4a)
 Volume awal lagu: BGM_VOLUME_DEFAULT */

/* --------------------------------------------------------------------------
   3. AUDIO SYNTHESIZER ENGINE (Web Audio API)
   -------------------------------------------------------------------------- */
let audioCtx = null;
let isBgmPlaying = false;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playCorrectSound() {
    const ctx = getAudioContext();
    duckBGM(900);
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);

        gain.gain.setValueAtTime(0.2, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.3);
    });
}

function playWrongSound() {
    const ctx = getAudioContext();
    duckBGM(700);
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.setValueAtTime(120, now + 0.15);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.4);
}

/* ---- BGM: lagu asli (disematkan di file ini, jadi tetap bunyi tanpa internet) ---- */
const BGM_VOLUME_DEFAULT = 0.9;   // keras & jelas
let bgm = null;
let userPausedBgm = false;

function getBgm() {
    if (bgm) return bgm;
    bgm = new Audio('assets/bgm.m4a');   // file lagu di folder assets/
    bgm.loop = true;
    bgm.preload = 'auto';
    bgm.volume = BGM_VOLUME_DEFAULT;
    return bgm;
}

function renderBgmUI() {
    const btn = document.getElementById('bgmBtn');
    const icon = document.getElementById('bgmIcon');
    const text = document.getElementById('bgmText');
    btn.classList.remove('attention');
    if (isBgmPlaying) {
        icon.className = "fa-solid fa-pause";
        text.innerText = "Sedang diputar";
    } else {
        icon.className = "fa-solid fa-play";
        text.innerText = "Dijeda";
    }
}

async function startBGM() {
    try {
        await getBgm().play();
        isBgmPlaying = true;
    } catch (err) {
        isBgmPlaying = false;   // diblokir browser sampai ada interaksi
    }
    renderBgmUI();
}

function toggleBGM() {
    getAudioContext();
    if (isBgmPlaying) {
        getBgm().pause();
        isBgmPlaying = false;
        userPausedBgm = true;
        renderBgmUI();
    } else {
        userPausedBgm = false;
        startBGM();
    }
}

function setBgmVolume(v) {
    getBgm().volume = Math.max(0, Math.min(1, v / 100));
}

/* Saat efek jawaban benar/salah bunyi, lagu direndahkan sebentar supaya efeknya tetap jelas */
let duckTimer = null;
function duckBGM(ms) {
    if (!bgm || !isBgmPlaying) return;
    const target = parseFloat(document.getElementById('bgmVol').value) / 100;
    bgm.volume = target * 0.35;
    clearTimeout(duckTimer);
    duckTimer = setTimeout(() => { bgm.volume = target; }, ms);
}

/* Browser memblokir autoplay: lagu otomatis mulai pada interaksi pertama (klik / ketuk / tombol keyboard) */
function firstGestureStartBgm(e) {
    if (e.target && e.target.closest && e.target.closest('#bgmBtn, #bgmVol')) return;
    ['pointerdown', 'keydown', 'touchend'].forEach(ev => window.removeEventListener(ev, firstGestureStartBgm, true));
    if (!userPausedBgm && !isBgmPlaying) startBGM();
}
['pointerdown', 'keydown', 'touchend'].forEach(ev => window.addEventListener(ev, firstGestureStartBgm, true));
window.addEventListener('load', () => { if (!userPausedBgm) startBGM(); });  // jika browser mengizinkan autoplay
