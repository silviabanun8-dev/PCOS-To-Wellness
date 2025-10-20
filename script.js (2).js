// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    // Tampilkan disclaimer pertama kali
    if (!localStorage.getItem('disclaimerSeen')) {
        document.getElementById('disclaimer-popup').style.display = 'flex';
        localStorage.setItem('disclaimerSeen', 'true');
    }
    
    // Load tema
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggle(savedTheme);
    
    console.log('PCOS Sehat Indonesia v2 loaded!');
});

// Fungsi disclaimer
function closeDisclaimer() {
    document.getElementById('disclaimer-popup').style.display = 'none';
}

// Fungsi tema gelap
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
    const button = document.getElementById('theme-toggle');
    button.textContent = theme === 'dark' ? '☀️ Tema Terang' : '🌙 Tema Gelap';
}

// Fungsi clear data lokal
function clearAllData() {
    if (confirm('Hapus semua data lokal (profil, log pelacakan)?')) {
        localStorage.clear();
        alert('Data dihapus!');
        location.reload();
    }
}

// Fungsi untuk diet (diperluas)
function generateDiet() {
    const usia = parseInt(document.getElementById('usia').value);
    const berat = parseFloat(document.getElementById('berat').value);
    const tinggi = parseFloat(document.getElementById('tinggi').value);
    const aktivitas = document.getElementById('aktivitas').value;
    const preferensi = document.getElementById('preferensi').value; // Baru: preferensi makanan

    if (!usia || !berat || !tinggi) {
        alert('Isi semua field wajib!');
        return;
    }

    // Kalkulator BMI sederhana
    const bmi = berat / Math.pow(tinggi / 100, 2);
    let statusBMI = bmi < 18.5 ? 'Kurang' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Lebih' : 'Obesitas';

    // Kalori harian (rumus Harris-Benedict sederhana untuk wanita)
    let bmr = 655 + (9.6 * berat) + (1.8 * tinggi) - (4.7 * usia);
    let kaloriHarian = aktivitas === 'Sedentari' ? bmr * 1.2 : aktivitas === 'Aktif' ? bmr * 1.55 : bmr * 1.9;

    // Rekomendasi personal
    let tips = '';
    if (preferensi === 'Nabati') tips = 'Fokus tempe, tahu, kacang hijau.';
    else if (preferensi === 'Ikan') tips = 'Tambah ikan tongkol atau salmon untuk omega-3.';

    document.getElementById('rekomendasi').innerHTML = `
        <h3>Rekomendasi Personal untuk Anda:</h3>
        <p><strong>BMI:</strong> ${bmi.toFixed(2)} (${statusBMI})</p>
        <p><strong>Kalori Harian:</strong> ${Math.round(kaloriHarian)} kcal. Kurangi 500 kcal jika ingin turun berat.</p>
        <p><strong>Diet PCOS:</strong> Rendah karbo (nasi merah <100g/hari), tinggi serat (sayur 300g/hari), protein 1.2g/kg BB. ${tips}</p>
        <p><strong>Menu Harian Contoh:</strong></p>
        <ul>
            <li>Sarapan: Smoothie pepaya + yogurt (200 kcal)</li>
            <li>Makan Siang: Tempe goreng + sayur bayam + quinoa (400 kcal)</li>
            <li>Camilan: Kacang almond (150 kcal)</li>
            <li>Makan Malam: Ikan bakar + kangkung (300 kcal)</li>
        </ul>
        <p>Gaya Hidup: Olahraga 150 menit/minggu (jalan kaki, yoga).</p>
    `;

    // Simpan profil
    const profil = { usia, berat, tinggi, aktivitas, preferensi, bmi, tanggal: new Date().toLocaleDateString() };
    let profiles = JSON.parse(localStorage.getItem('profiles') || '[]');
    profiles.push(profil);
    localStorage.setItem('profiles', JSON.stringify(profiles));
}

// Fungsi quiz edukasi (diperluas dengan lebih banyak pertanyaan)
function hitungSkorQuiz() {
    let score = 0;
    const total = 4; // 4 pertanyaan sekarang
    const answers = [
        document.querySelector('input[name="q1"]:checked')?.value,
        document.querySelector('input[name="q2"]:checked')?.value,
        document.querySelector('input[name="q3"]:checked')?.value,
        document.querySelector('input[name="q4"]:checked')?.value
    ];

    const correct = ['benar', 'benar', 'salah', 'benar']; // Jawaban benar
    answers.forEach((ans, i) => { if