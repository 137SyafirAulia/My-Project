// ============================================
// FUNGSI RESERVASI
// ... (Kode reservasi tetap sama) ...
// ============================================
const form = document.getElementById("reservasiForm");
const msg = document.getElementById("reservasiMsg");

if (form && msg) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "Reservasi Anda berhasil dikirim! Kami akan menghubungi Anda via email.";
    // Bersihkan formulir
    form.reset(); 
    // Opsional: Sembunyikan pesan setelah beberapa detik
    setTimeout(() => {
      msg.textContent = "";
    }, 5000);
  });
}

function scrollToReservasi() {
  document.getElementById("reservasi").scrollIntoView({ behavior: "smooth" });
}


// ============================================
// EFEK SCROLL & FADE-IN UNTUK ABOUT
// ... (Kode scroll & fade-in tetap sama) ...
// ============================================
document.addEventListener("scroll", () => {
    const elems = document.querySelectorAll(".about-text, .about-img");

    elems.forEach(el => {
        const rect = el.getBoundingClientRect();
        // Tampilkan elemen saat 100px di atas batas bawah viewport
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});


// ============================================
// DARK/LIGHT MODE TOGGLE
// ... (Kode dark/light mode tetap sama) ...
// ============================================
const modeToggle = document.getElementById("modeToggle");
const body = document.body;
const currentMode = localStorage.getItem("theme");

// 1. Terapkan mode yang disimpan saat memuat halaman
if (currentMode === "dark") {
  body.classList.add("dark-mode");
  if (modeToggle) modeToggle.textContent = "🌙";
} else {
  // Pastikan ikon light mode jika tidak ada preferensi atau preferensi light
  if (modeToggle) modeToggle.textContent = "☀️";
}

// 2. Tambahkan event listener ke tombol
if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    // Toggle class dark-mode pada body
    body.classList.toggle("dark-mode");

    // Simpan preferensi mode ke Local Storage
    if (body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      modeToggle.textContent = "🌙"; // Ubah ikon ke bulan
    } else {
      localStorage.setItem("theme", "light");
      modeToggle.textContent = "☀️"; // Ubah ikon ke matahari
    }
  });
}


// ============================================
// FUNGSI PENDAFTARAN PENGGUNA (Diperbarui dengan Menyimpan Kode 2FA)
// ============================================
function registerUser() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const pass = document.getElementById("regPass").value;
    const confirmPass = document.getElementById("regConfirmPass").value;
    const role = document.getElementById("regRole").value;

    const SECRET_ADMIN_CODE = "ADMIN456"; 
    const DEFAULT_2FA_CODE = "123456"; // Kode 2FA yang akan disimpan dan digunakan saat login

    if (!name || !email || !pass || !confirmPass) {
        alert("Mohon isi semua kolom!");
        return;
    }

    if (pass !== confirmPass) {
        alert("Password dan Konfirmasi Password tidak cocok!");
        return;
    }

    let verificationCode = null;

    // --- LOGIKA VERIFIKASI ADMIN SAAT PENDAFTARAN ---
    if (role === "admin") {
        const authCode = prompt(`Anda memilih role Admin. Masukkan Kode Rahasia Otorisasi (Contoh: ${SECRET_ADMIN_CODE}):`);
        if (authCode !== SECRET_ADMIN_CODE) {
            alert("Kode Rahasia Otorisasi Admin salah. Pendaftaran dibatalkan.");
            return;
        }
        // Jika otorisasi berhasil, berikan dan simpan kode 2FA
        verificationCode = DEFAULT_2FA_CODE;
        alert(`Pendaftaran Admin berhasil diotorisasi. Kode Verifikasi Login Anda adalah: ${verificationCode}`);
    }
    // ------------------------------------------------

    // Pendaftaran Sederhana (Menggunakan Local Storage)
    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        alert("Email ini sudah terdaftar. Silakan login atau gunakan email lain.");
        return;
    }

    // Tambahkan verificationCode (hanya ada jika role = admin)
    const newUser = { name, email, pass, role, verificationCode };
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    alert(`Pendaftaran berhasil! Anda terdaftar sebagai ${role.toUpperCase()}.`);
    
    // Alihkan ke halaman login setelah pendaftaran berhasil
    window.location.href = "unser.html";
}


// ============================================
// FUNGSI MODAL (Dibiarkan sebagai komentar)
// ... (Kode modal tetap sama) ...
// ============================================
/*
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeModal = document.getElementById("closeModal");

if (loginBtn && loginModal && closeModal) {
    loginBtn.onclick = () => (loginModal.style.display = "flex");
    closeModal.onclick = () => (loginModal.style.display = "none");
    window.onclick = (e) => {
        if (e.target === loginModal) loginModal.style.display = "none";
    };
}
*/

// ============================================
// FUNGSI RESERVASI
// ... (Kode reservasi tetap sama) ...
// ============================================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("reservasiForm");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const nama = document.getElementById("nama").value;
            const telepon = document.getElementById("telepon").value;
            const tanggal = document.getElementById("tanggal").value;
            const waktu = document.getElementById("waktu").value;
            const jumlah = document.getElementById("jumlah").value;
            const area = document.getElementById("area").value;
            const hasil = document.getElementById("hasil");

            if (!nama || !telepon || !tanggal || !waktu || !jumlah || !area) {
                hasil.textContent = "❗ Mohon lengkapi semua data.";
                hasil.style.color = "red";
                return;
            }

            hasil.style.color = "#4b3621";
            hasil.textContent = 
                `✔ Reservasi berhasil! 
                Atas nama ${nama} untuk ${jumlah} orang 
                pada ${tanggal} pukul ${waktu} di area ${area}.`;
        });
    }
});

