// Menu Toggle untuk Mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    // Toggle menu saat tombol diklik
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }

    // Tutup menu saat link diklik
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mainNav.classList.remove('active');
        });
    });

    // Form Contact Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ambil data form
            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            const telepon = document.getElementById('telepon').value;
            const kendaraan = document.getElementById('kendaraan').value;
            const tujuan = document.getElementById('tujuan').value;
            const pesan = document.getElementById('pesan').value;

            // Validasi
            if (!nama || !email || !telepon || !tujuan || !pesan) {
                alert('Mohon lengkapi semua field yang wajib diisi');
                return;
            }

            // Buat pesan WhatsApp
            const whatsappMessage = `Halo OtoCare, saya ingin menghubungi Anda.

Nama: ${nama}
Email: ${email}
Telepon: ${telepon}
Jenis Kendaraan: ${kendaraan || 'Tidak disebutkan'}
Keperluan: ${tujuan}
Pesan: ${pesan}`;

            // Encode pesan untuk WhatsApp URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappURL = `https://wa.me/6212345678?text=${encodedMessage}`;

            // Opsi 1: Buka WhatsApp
            // window.open(whatsappURL, '_blank');

            // Opsi 2: Tampilkan pesan sukses lokal
            showSuccessMessage(nama);

            // Reset form
            contactForm.reset();
        });
    }

    // Function untuk menampilkan pesan sukses
    function showSuccessMessage(nama) {
        const message = `Terima kasih ${nama}! Pesan Anda telah kami terima. Tim OtoCare akan menghubungi Anda dalam waktu 24 jam.`;
        alert(message);
        
        // Opsional: Log pesan untuk development
        console.log('Form submitted:', {
            nama: document.getElementById('nama').value,
            email: document.getElementById('email').value,
            telepon: document.getElementById('telepon').value,
            kendaraan: document.getElementById('kendaraan').value,
            tujuan: document.getElementById('tujuan').value,
            pesan: document.getElementById('pesan').value,
            timestamp: new Date()
        });
    }

    // Smooth scroll untuk link anchor
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll animation class
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe inventory cards dan service cards
    document.querySelectorAll('.inventory-card, .service-card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Active menu indicator
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });
});

// Lazy loading images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}
