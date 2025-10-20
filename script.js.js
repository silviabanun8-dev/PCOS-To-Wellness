// ... (Kode sebelumnya: disclaimer, theme, dll. tetap)

// Data Quiz (5 pertanyaan edukasi PCOS)
const quizData = [
    {
        question: "Apa penyebab utama PCOS?",
        options: ["Gangguan hormonal ovarium", "Infeksi virus", "Kurang tidur saja", "Stres kerja"],
        correct: 0,
        feedback: "Benar! PCOS disebabkan ketidakseimbangan hormon seperti insulin dan androgen."
    },
    {
        question: "Diet apa yang direkomendasikan untuk PCOS?",
        options: ["Tinggi karbo sederhana", "Rendah indeks glikemik (GI)", "Hanya buah", "Fast food"],
        correct: 1,
        feedback: "Benar! Rendah GI (nasi merah, sayur) membantu kontrol insulin."
    },
    {
        question: "Apakah olahraga membantu PCOS?",
        options: ["Tidak perlu", "Ya, 150 menit/minggu", "Hanya gym berat", "Malah buruk"],
        correct: 1,
        feedback: "Benar! Olahraga seperti yoga/jalan kaki kurangi gejala seperti obesitas."
    },
    {
        question: "Makanan lokal apa yang baik untuk PCOS?",
        options: ["Gorengan", "Tempe & tahu", "Mie instan", "Es krim"],
        correct: 1,
        feedback: "Benar! Tempe kaya protein nabati, rendah lemak jenuh."
    },
    {
        question: "Gejala PCOS termasuk?",
        options: ["Haid teratur", "Jerawat & rambut berlebih", "Tidak ada", "Sakit gigi"],
        correct: 1,
        feedback: "Benar! Gejala: haid tidak teratur, jerawat, weight gain. Konsultasi dokter!"
    }
];

// Variabel global untuk quiz
let currentQuizIndex = 0;
let quizScore = 0;
let userAnswers = [];

// Mulai Quiz
function startQuiz() {
    currentQuizIndex = 0;
    quizScore = 0;
    userAnswers = [];
    document.getElementById('quiz-section').style.display = 'block';
    document.getElementById('result-section').style.display = 'none';
    document.getElementById('progress-fill').style.width = '0%';
    loadQuestion();
}

// Load Pertanyaan Quiz
function loadQuestion() {
    const q = quizData[currentQuizIndex];
    const container = document.getElementById('question-container');
    container.innerHTML = `
        <h3>Pertanyaan ${currentQuizIndex + 1}/5: ${q.question}</h3>
        ${q.options.map((opt, i) => `
            <label class="option">
                <input type="radio" name="quiz-opt" value="${i}" onchange="selectOption(${i})">
                ${opt}
            </label>
        `).join('')}
    `;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('submit-btn').style.display = currentQuizIndex === 4 ? 'inline' : 'none';
    updateProgress();
}

// Pilih Opsi
function selectOption(selected) {
    document.getElementById('next-btn').disabled = false;
    userAnswers[currentQuizIndex] = selected;
}

// Next Pertanyaan
function nextQuestion() {
    const selected = userAnswers[currentQuizIndex];
    if (selected === quizData[currentQuizIndex].correct) {
        quizScore++;
        showFeedback(true); // Animasi benar
    } else {
        showFeedback(false);
    }
    currentQuizIndex++;
    if (currentQuizIndex < quizData.length) {
        setTimeout(loadQuestion, 1500); // Delay untuk feedback
    }
}

// Feedback Animasi (sederhana)
function showFeedback(isCorrect) {
    const container = document.getElementById('question-container');
    const feedback = document.createElement('div');
    feedback.className = `feedback ${isCorrect ? 'correct' : 'wrong'}`;
    feedback.textContent = isCorrect ? '✅ Benar!' : '❌ Salah. Jawaban benar: ' + quizData[currentQuizIndex].options[quizData[currentQuizIndex].correct];
    feedback.style.cssText = 'padding: 1rem; margin: 1rem 0; border-radius: 5px; animation: pulse 0.5s;';
    container.appendChild(feedback);
}

// Submit Quiz
function submitQuiz() {
    nextQuestion(); // Proses pertanyaan terakhir
    setTimeout(() => {
        const percentage = (quizScore / quizData.length) * 100;
        document.getElementById('result-section').style.display = 'block';
        document.getElementById('quiz-section').style.display = 'none';
        document.getElementById('result-score').textContent = `Skor: ${quizScore}/5 (${percentage.toFixed(0)}%)`;
        document.getElementById('result-title').textContent = percentage >= 80 ? 'Selamat! Anda Paham PCOS' : 'Bagus! Pelajari lagi.';
        document.getElementById('result-feedback').innerHTML = `
            <p>${quizData[currentQuizIndex].feedback}</p>
            <p>Tips: Simpan skor ini di dashboard. Konsultasi ahli gizi untuk personalisasi.</p>
        `;
        
        // Simpan skor
        let quizScores = JSON.parse(localStorage.getItem('quizScores') || '[]');
        quizScores.push({ score: quizScore, date: new Date().toLocaleDateString() });
        localStorage.setItem('quizScores', JSON.stringify(quizScores));
    }, 1500);
}

function updateProgress() {
    const progress = ((currentQuizIndex) / quizData.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
}

function resetQuiz() {
    startQuiz();
}

// CSS tambahan untuk feedback (tambah ke style.css)
const style = document.createElement('style');
style.textContent = `
    .feedback.correct { background: #d4edda; color: #155724; }
    .feedback.wrong { background: #f8d7da; color: #721c24; }
    @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
    .option { display: block; margin: 0.5rem 0; padding: 0.5rem; background: var(--bg-color); border-radius: 5px; cursor: pointer; transition: background 0.3s; }
    .option:hover { background: #e8f5e8; }
`;
document.head.appendChild(style);

// --- GAME INTERAKTIF: PCOS Food Challenge ---
// Data Game (10 ronde, pilihan makanan Indonesia)
const gameData = [
    { question: "Pilih makanan sehat untuk sarapan PCOS? 🥑", options: ["Nasi goreng", "Oatmeal + pepaya", "Roti manis"], correct: 1, points: 10, tip: "Pepaya rendah GI, bantu kontrol gula darah." },
    { question: "Makanan camilan apa yang baik? 🌰", options: ["Keripik singkong", "Kacang almond", "Cokelat batang"], correct: 1, points: 10, tip: "Almond kaya serat, kurangi lapar." },
    { question: "Untuk makan siang, pilih? 🐟", options: ["Ayam goreng", "Ikan bakar + sayur", "Pizza"], correct: 1, points: 10, tip: "Ikan omega-3 anti-inflamasi untuk PCOS." },
    { question: "Hindari ini untuk PCOS: 🍟", options: ["Tempe rebus", "Kentang goreng", "Bayam"], correct: 1, points: 0, tip: "Gorengan tinggi lemak, tingkatkan resistensi insulin." },
    { question: "Minuman sehat? 🥛", options: ["Soda", "Yogurt rendah lemak", "Kopi manis"], correct: 1, points: 10, tip: "Yogurt probiotik bantu pencernaan." },
    { question: "Protein nabati terbaik? 🥜", options: ["Tahu/tempe", "Daging merah berlemak", "Pasta"], correct: 0, points: 10, tip: "Tahu rendah kalori, cocok wanita Indonesia