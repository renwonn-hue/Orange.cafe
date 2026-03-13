// 1. Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. Smooth Scrolling untuk Menu Navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active'); // Tutup menu di mobile saat diklik
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 4. Efek Navbar Dinamis (Berubah saat di-scroll)
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 5. Scroll Reveal Animasi (Muncul perlahan saat di-scroll)
// Memilih elemen-elemen yang ingin dianimasikan
const revealElements = document.querySelectorAll('.menu-card, .review-card, .gallery-item, .section-title, .info-details, .info-chart');

// Menambahkan class 'reveal' ke semua elemen tersebut secara otomatis
revealElements.forEach(el => el.classList.add('reveal'));

// Konfigurasi Observer
const revealOptions = {
    threshold: 0.15, // Elemen akan muncul saat 15% bagiannya terlihat di layar
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active'); // Memicu animasi CSS
            observer.unobserve(entry.target); // Berhenti mengamati setelah animasi selesai agar ringan
        }
    });
}, revealOptions);

// Menerapkan observer ke setiap elemen
revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// 3. Konfigurasi Grafik (Chart.js) untuk "Jam Ramai"
document.addEventListener("DOMContentLoaded", function() {
    const ctx = document.getElementById('trafficChart').getContext('2d');

    // Membuat Gradasi untuk Grafik agar terlihat futuristik
    let gradientFill = ctx.createLinearGradient(0, 0, 0, 400);
    gradientFill.addColorStop(0, 'rgba(255, 122, 0, 0.6)'); // Orange terang
    gradientFill.addColorStop(1, 'rgba(255, 122, 0, 0.0)'); // Transparan

    const trafficChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
            datasets: [{
                label: 'Tingkat Keramaian (%)',
                data: [10, 30, 85, 90, 60, 50, 75, 80], // Data dummy simulasi keramaian
                backgroundColor: gradientFill,
                borderColor: '#FF7A00',
                borderWidth: 3,
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: '#FF7A00',
                pointBorderWidth: 2,
                pointRadius: 5,
                fill: true,
                tension: 0.4 // Membuat kurva melengkung (smooth)
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#ffffff' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    ticks: { color: '#a0a0b0' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#a0a0b0' }
                }
            }
        }
    });
});