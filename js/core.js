/* AUREON Academy - Inti tampilan
   1. Konstelasi simbol matematika (canvas background)
 2. Inisialisasi KaTeX (rumus matematika) */

/* --------------------------------------------------------------------------
   1. DYNAMIC MATH CONSTELLATION CANVAS
   -------------------------------------------------------------------------- */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = 'rgba(255, 200, 61, 0.35)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
}

function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
                ctx.strokeStyle = `rgba(255, 200, 61, ${(1 - dist / 120) * 0.30})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
}

function animateCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateCanvas);
}
animateCanvas();


/* --------------------------------------------------------------------------
   2. KATEX ENGINE INITIALIZATION
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function() {
    renderMathInElement(document.body, {
        delimiters: [
            {left: "$$", right: "$$", display: true},
            {left: "$", right: "$", display: false}
        ]
    });
    initCharts();
    runSimulator();
    buildHeroPixels();
});

/* Kotak-kotak pixel dekoratif di hero (ala banner Intel) */
function buildHeroPixels() {
    const box = document.getElementById('pixels');
    if (!box) return;
    const spots = [[3,12,22],[8,70,14],[14,30,30],[22,88,18],[34,6,16],[46,94,26],[58,18,12],[66,80,20],[78,4,28],[86,60,14],[92,40,22],[40,48,10]];
    spots.forEach(([top, left, size], i) => {
        const d = document.createElement('div');
        d.className = 'pixel';
        d.style.cssText = `top:${top}%;left:${left}%;width:${size}px;height:${size}px;opacity:${(0.10 + (i % 4) * 0.06).toFixed(2)}`;
        box.appendChild(d);
    });
}
