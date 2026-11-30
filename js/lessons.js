/* AUREON Academy - Materi interaktif
   4. Grafik (Chart.js)
 5. Simulator statistik
 6. Sistem kuis + langkah penyelesaian */

/* --------------------------------------------------------------------------
   4. VISUAL CHARTS (Chart.js)
   -------------------------------------------------------------------------- */
function initCharts() {
    Chart.defaults.color = '#c9ced6';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.08)';

    new Chart(document.getElementById('barChartCanvas'), {
        type: 'bar',
        data: {
            labels: ['Sepak Bola', 'Bulu Tangkis', 'Basket', 'Renang'],
            datasets: [{
                data: [16, 12, 8, 6],
                backgroundColor: ['#ffc83d', '#e6a100', '#F5A623', '#8b8b8b'],
                borderRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });

    new Chart(document.getElementById('lineChartCanvas'), {
        type: 'line',
        data: {
            labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
            datasets: [{
                data: [27, 29, 28, 31, 30],
                borderColor: '#ffc83d',
                backgroundColor: 'rgba(255, 200, 61, 0.14)',
                fill: true,
                tension: 0.4,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });

    new Chart(document.getElementById('pieChartCanvas'), {
        type: 'pie',
        data: {
            labels: ['Padi (40%)', 'Jagung (30%)', 'Kedelai (20%)', 'Kacang (10%)'],
            datasets: [{
                data: [40, 30, 20, 10],
                backgroundColor: ['#ffc83d', '#169c46', '#F5A623', '#b3b3b3'],
            borderColor: '#181818', borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}


/* --------------------------------------------------------------------------
   5. INTERACTIVE STATISTICS SIMULATOR
   -------------------------------------------------------------------------- */
function runSimulator() {
    const raw = document.getElementById('simInput').value;
    const arr = raw.split(',')
                   .map(n => parseFloat(n.trim()))
                   .filter(n => !isNaN(n));

    if (arr.length === 0) return;

    arr.sort((a, b) => a - b);
    document.getElementById('simSorted').innerText = arr.join(', ');

    // Mean
    const sum = arr.reduce((a, b) => a + b, 0);
    document.getElementById('simMean').innerText = (sum / arr.length).toFixed(2);

    // Median
    let median = 0;
    const mid = Math.floor(arr.length / 2);
    if (arr.length % 2 === 0) {
        median = (arr[mid - 1] + arr[mid]) / 2;
    } else {
        median = arr[mid];
    }
    document.getElementById('simMedian').innerText = median;

    // Modus
    const freq = {};
    let maxF = 0;
    arr.forEach(n => {
        freq[n] = (freq[n] || 0) + 1;
        if (freq[n] > maxF) maxF = freq[n];
    });

    const modes = [];
    for (let k in freq) {
        if (freq[k] === maxF && maxF > 1) modes.push(k);
    }
    document.getElementById('simModus').innerText = modes.length > 0 ? modes.join(', ') : 'Tidak Ada';

    // Range
    const range = arr[arr.length - 1] - arr[0];
    document.getElementById('simRange').innerText = range;
}


/* --------------------------------------------------------------------------
   6. QUIZ SYSTEM WITH STUDENT IDENTITY & STEP SOLUTIONS
   -------------------------------------------------------------------------- */
let studentData = { name: '', class: '' };
let currentQIndex = 0;
let quizScore = 0;
let countCorrect = 0;
let countWrong = 0;

const quizQuestions = [
    {
        question: "1. Nilai ulangan harian 5 siswa SMP adalah 70, 80, 85, 90, dan 75. Berapakah nilai Mean (rata-rata) ulangan mereka?",
        options: ["78", "80", "82", "85"],
        correct: 1,
        explanation: "<strong>Rumus Mean:</strong><br>$$\\bar{x} = \\frac{\\sum x}{n}$$" +
                     "1. Jumlahkan seluruh data: $70 + 80 + 85 + 90 + 75 = 400$<br>" +
                     "2. Bagi dengan banyaknya siswa ($n=5$):<br>$$\\bar{x} = \\frac{400}{5} = 80$$"
    },
    {
        question: "2. Data tinggi badan 6 pemain basket SMP (dalam cm): 165, 170, 168, 175, 162, 172. Berapakah nilai Median data tinggi tersebut?",
        options: ["168 cm", "169 cm", "170 cm", "168.5 cm"],
        correct: 1,
        explanation: "<strong>Langkah Hitung Median:</strong><br>" +
                     "1. Urutkan data dari terkecil: <span class='font-mono text-yellow-400'>162, 165, 168, 170, 172, 175</span> ($n=6$, genap).<br>" +
                     "2. Rata-rata 2 nilai tepat di tengah (data ke-3 dan ke-4):<br>" +
                     "$$\\text{Median} = \\frac{168 + 170}{2} = \\frac{338}{2} = 169\\text{ cm}$$"
    },
    {
        question: "3. Penjualan jenis minuman di kantin sekolah: Es Teh (15 gelas), Jus Alpukat (8 gelas), Boba (25 gelas), Kopi (10 gelas). Modus penjualan minuman adalah...",
        options: ["Es Teh", "Jus Alpukat", "Boba", "Kopi"],
        correct: 2,
        explanation: "<strong>Definisi Modus ($Mo$):</strong> Data yang paling sering muncul (frekuensi tertinggi).<br>" +
                     "Minuman Boba terjual paling banyak yaitu sebanyak <strong>25 gelas</strong>."
    },
    {
        question: "4. Diketahui data yang sudah terurut: 4, 6, 7, 8, 10, 12, 15. Berapakah nilai Jangkauan Interkuartil (IQR) data tersebut?",
        options: ["4", "6", "8", "10"],
        correct: 1,
        explanation: "<strong>Langkah Perhitungan IQR:</strong><br>" +
                     "1. Banyak data $n=7$ (ganjil). Median $Q_2 = 8$.<br>" +
                     "2. Kuartil Bawah ($Q_1$) dari (4, 6, 7) adalah <strong>6</strong>.<br>" +
                     "3. Kuartil Atas ($Q_3$) dari (10, 12, 15) adalah <strong>12</strong>.<br>" +
                     "4. Hitung Interkuartil:<br>$$\\text{IQR} = Q_3 - Q_1 = 12 - 6 = 6$$"
    },
    {
        question: "5. Hasil penjualan pensil di koperasi sekolah tercatat: Hari I (10), Hari II (15), Hari III (5), Hari IV (20). Jangkauan (Range) penjualan pensil adalah...",
        options: ["10", "12", "15", "25"],
        correct: 2,
        explanation: "<strong>Rumus Jangkauan (Range):</strong><br>" +
                     "$$R = x_{\\max} - x_{\\min}$$<br>" +
                     "Data terbesar $x_{\\max} = 20$, data terkecil $x_{\\min} = 5$.<br>" +
                     "$$R = 20 - 5 = 15$$"
    },
    {
        question: "6. Pada diagram lingkaran, sudut juring ekstrakurikuler Futsal adalah $108^\\circ$ dari total 60 siswa. Berapa banyak siswa yang mengikuti Futsal?",
        options: ["15 siswa", "18 siswa", "20 siswa", "24 siswa"],
        correct: 1,
        explanation: "<strong>Rumus Menghitung Jumlah Siswa dari Sudut Juring:</strong><br>" +
                     "$$\\text{Banyak Siswa} = \\frac{\\text{Sudut Juring}}{360^\\circ} \\times \\text{Total Siswa}$$<br>" +
                     "$$\\text{Banyak Siswa} = \\frac{108^\\circ}{360^\\circ} \\times 60 = 0.3 \\times 60 = 18\\text{ siswa}$$"
    }
];

function startQuiz(e) {
    e.preventDefault();
    studentData.name = document.getElementById('studentName').value;
    studentData.class = document.getElementById('studentClass').value;

    document.getElementById('quizIdentityStep').classList.add('hidden');
    document.getElementById('quizActiveStep').classList.remove('hidden');

    document.getElementById('displayStudentInfo').innerText = `${studentData.name} (${studentData.class})`;
    loadQuizQuestion();
}

function loadQuizQuestion() {
    document.getElementById('quizExplanationBox').classList.add('hidden');
    const q = quizQuestions[currentQIndex];

    document.getElementById('quizProgress').innerText = `Soal ${currentQIndex + 1} dari ${quizQuestions.length}`;
    document.getElementById('quizQuestionText').innerText = q.question;

    const optsBox = document.getElementById('quizOptionsContainer');
    optsBox.innerHTML = '';

    q.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = "w-full p-4 rounded-2xl border border-slate-700 bg-slate-900/80 hover:bg-indigo-950/60 hover:border-indigo-500/50 text-left font-semibold text-slate-200 transition flex items-center justify-between";
        btn.innerHTML = `<span>${optText}</span> <i class="fa-regular fa-circle text-slate-500"></i>`;
        btn.onclick = () => selectQuizAnswer(idx);
        optsBox.appendChild(btn);
    });

    renderMathInElement(document.getElementById('quizQuestionBox'), {
        delimiters: [
            {left: "$$", right: "$$", display: true},
            {left: "$", right: "$", display: false}
        ]
    });
}

function selectQuizAnswer(selectedIdx) {
    const q = quizQuestions[currentQIndex];
    const opts = document.getElementById('quizOptionsContainer').children;

    for (let btn of opts) {
        btn.disabled = true;
        btn.classList.add('cursor-not-allowed');
    }

    if (selectedIdx === q.correct) {
        playCorrectSound();
        quizScore += Math.round(100 / quizQuestions.length);
        countCorrect++;
        document.getElementById('quizScore').innerText = `Skor: ${quizScore}`;

        opts[selectedIdx].className = "w-full p-4 rounded-2xl border border-emerald-500/60 bg-emerald-950/60 text-left font-semibold text-emerald-200 transition flex items-center justify-between";
        opts[selectedIdx].querySelector('i').className = "fa-solid fa-circle-check text-emerald-400";

        setTimeout(() => {
            nextQuestion();
        }, 1000);
    } else {
        playWrongSound();
        countWrong++;
        opts[selectedIdx].className = "w-full p-4 rounded-2xl border border-rose-500/60 bg-rose-950/60 text-left font-semibold text-rose-200 transition flex items-center justify-between";
        opts[selectedIdx].querySelector('i').className = "fa-solid fa-circle-xmark text-rose-400";

        opts[q.correct].classList.add('border-emerald-500/50', 'bg-emerald-950/30');

        const expBox = document.getElementById('quizExplanationBox');
        const expText = document.getElementById('quizExplanationText');
        expText.innerHTML = q.explanation;
        expBox.classList.remove('hidden');

        renderMathInElement(expText, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false}
            ]
        });
    }
}

function nextQuestion() {
    currentQIndex++;
    if (currentQIndex < quizQuestions.length) {
        loadQuizQuestion();
    } else {
        showCertificate();
    }
}

function showCertificate() {
    document.getElementById('quizActiveStep').classList.add('hidden');
    document.getElementById('quizCertificateStep').classList.remove('hidden');

    document.getElementById('certName').innerText = studentData.name;
    document.getElementById('certClass').innerText = studentData.class;
    document.getElementById('certScore').innerText = `${quizScore} / 100`;
    document.getElementById('certCorrect').innerText = countCorrect;
    document.getElementById('certWrong').innerText = countWrong;

    const status = document.getElementById('certStatus');
    if (quizScore >= 75) {
        status.className = "inline-block px-4 py-1 rounded-full text-xs font-bold mt-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40";
        status.innerText = "LULUS (SANGAT BAIK)";
    } else {
        status.className = "inline-block px-4 py-1 rounded-full text-xs font-bold mt-2 bg-amber-500/20 text-amber-300 border border-amber-500/40";
        status.innerText = "PERLU LATIHAN LAGI";
    }
}

function restartQuiz() {
    currentQIndex = 0;
    quizScore = 0;
    countCorrect = 0;
    countWrong = 0;
    document.getElementById('quizScore').innerText = `Skor: 0`;
    document.getElementById('quizCertificateStep').classList.add('hidden');
    document.getElementById('quizIdentityStep').classList.remove('hidden');
}
