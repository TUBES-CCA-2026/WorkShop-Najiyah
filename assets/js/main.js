// ==========================================================
// FUNGSI 1: SMOOTH SCROLLING SAAT MENU DIKLIK
// Tujuan: saat link navigasi diklik, halaman scroll dengan
// animasi halus menuju section yang dituju, bukan langsung
// "loncat" seperti perilaku default anchor link (#).
// ==========================================================
function aktifkanSmoothScroll() {
    // Ambil semua link navigasi (elemen dengan class "nav-link")
    const navLinks = document.querySelectorAll('.nav-link');

    // Ulangi (loop) untuk setiap link navigasi
    navLinks.forEach(function (link) {
        // Tambahkan event listener saat link diklik
        link.addEventListener('click', function (event) {
            // Hentikan perilaku default anchor (loncat langsung)
            event.preventDefault();

            // Ambil id target dari atribut href, contoh: "#tentang" -> "tentang"
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Jika section ditemukan, scroll halus menuju section tersebut
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================================
// FUNGSI 2: NAVBAR AKTIF SESUAI SECTION YANG SEDANG DIBUKA
// Tujuan: menambahkan class "active" pada menu navigasi yang
// section-nya sedang terlihat di layar saat user scroll.
// ==========================================================
function aktifkanNavAktif() {
    // Ambil semua section yang punya id (hero, tentang, skill, proyek, kontak)
    const sections = document.querySelectorAll('main section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    // Jalankan setiap kali user melakukan scroll
    window.addEventListener('scroll', function () {
        // Posisi scroll saat ini, ditambah sedikit offset agar lebih akurat
        let posisiScroll = window.scrollY + 120;

        // Cek setiap section, apakah posisi scroll sedang berada di dalamnya
        sections.forEach(function (section) {
            const tinggiSection = section.offsetTop;
            const batasBawah = tinggiSection + section.offsetHeight;
            const idSection = section.getAttribute('id');

            if (posisiScroll >= tinggiSection && posisiScroll < batasBawah) {
                // Hapus class "active" dari semua link dulu
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                });

                // Tambahkan class "active" hanya pada link yang sesuai section ini
                const linkAktif = document.querySelector('.nav-link[href="#' + idSection + '"]');
                if (linkAktif) {
                    linkAktif.classList.add('active');
                }
            }
        });
    });
}

// ==========================================================
// FUNGSI 3: TOMBOL BACK TO TOP
// Tujuan: menampilkan tombol "kembali ke atas" hanya saat
// halaman sudah discroll cukup jauh, dan membawa user kembali
// ke atas halaman dengan animasi halus saat tombol diklik.
// ==========================================================
function aktifkanBackToTop() {
    const tombolKeAtas = document.getElementById('backToTop');

    // Tampilkan/sembunyikan tombol berdasarkan posisi scroll
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            tombolKeAtas.style.display = 'block';
        } else {
            tombolKeAtas.style.display = 'none';
        }
    });

    // Saat tombol diklik, scroll halus kembali ke paling atas
    tombolKeAtas.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================================
// FUNGSI 4: TAMPILKAN TAHUN COPYRIGHT SECARA OTOMATIS
// Tujuan: agar tahun di footer selalu update sendiri tanpa
// perlu diubah manual setiap tahun.
// ==========================================================
function tampilkanTahunOtomatis() {
    const elemenTahun = document.getElementById('tahun');
    const tahunSekarang = new Date().getFullYear();
    elemenTahun.textContent = tahunSekarang;
}

// ==========================================================
// JALANKAN SEMUA FUNGSI SETELAH HALAMAN SELESAI DIMUAT
// ==========================================================
document.addEventListener('DOMContentLoaded', function () {
    aktifkanSmoothScroll();
    aktifkanNavAktif();
    aktifkanBackToTop();
    tampilkanTahunOtomatis();
});