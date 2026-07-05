// 1. Ambil semua elemen yang kita butuhkan
const btnBuka = document.getElementById('btn-buka');
const halamanAwal = document.getElementById('halaman-awal');
const halamanUtama = document.getElementById('halaman-main'); // Sesuaikan id jika di HTML tertulis halaman-utama
const musikLatar = document.getElementById('musik-latar');
const teksUcapan = document.getElementById('teks-ucapan');
const semuaFoto = document.querySelectorAll('.foto');

// 2. Tulis teks ucapan yang ingin kamu sampaikan (Bisa kamu ubah sesukamu!)
const pesanUltah = "Selamat ulang tahun ya! 🥳✨ Semoga di usia yang baru ini kamu selalu diberikan kesehatan, kebahagiaan, dan kelancaran dalam segala urusan. Terima kasih sudah menjadi orang yang luar biasa. Ini kado digital kecil buat kamu, semoga suka ya! ❤️";

let indeksKarakter = 0;
let indeksFoto = 0;

// 3. Fungsi untuk efek mengetik otomatis (Typing Effect)
function mulaiKetikUcapan() {
    if (indeksKarakter < pesanUltah.length) {
        teksUcapan.innerHTML += pesanUltah.charAt(indeksKarakter);
        indeksKarakter++;
        setTimeout(mulaiKetikUcapan, 50); // Kecepatan mengetik (50ms per karakter)
    }
}

// 4. Fungsi untuk menjalankan slider foto otomatis
function putarFotoOtomatis() {
    if (semuaFoto.length > 1) {
        semuaFoto[indeksFoto].classList.remove('active');
        indeksFoto = (indeksFoto + 1) % semuaFoto.length;
        semuaFoto[indeksFoto].classList.add('active');
        setTimeout(putarFotoOtomatis, 3000); // Foto berganti setiap 3 detik
    }
}

// 5. Fungsi utama ketika tombol "Buka Kado" diklik
btnBuka.addEventListener('click', () => {
    // Jalankan musik
    musikLatar.play().catch(error => {
        console.log("Musik gagal berputar otomatis karena aturan browser, tapi aman tetap lanjut.");
    });

    // Jalankan efek ledakan konfeti pesta durasi 3 detik
    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Transisi perpindahan halaman
    halamanAwal.classList.add('hidden');
    
    // Sedikit trik agar transisinya mulus (ganti id menjadi halaman-utama sesuai HTML kita)
    const containerUtama = document.getElementById('halaman-utama');
    containerUtama.classList.remove('hidden');

    // Mulai jalankan animasi teks dan slider foto
    setTimeout(mulaiKetikUcapan, 500);
    setTimeout(putarFotoOtomatis, 2000);
});