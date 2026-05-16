// Kita nunggu semua halaman ke-load dulu baru jalanin scriptnya
document.addEventListener('DOMContentLoaded', function() {

    // 1. Navbar transparan kalau di scroll jadi putih
    var navbar = document.getElementById('navbar');
    window.onscroll = function() {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    // 2. Buat buka tutup menu di tampilan HP
    var hamburger = document.getElementById('hamburger');
    var mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', function() {
        mobileMenu.classList.toggle('open');
    });

    // Kalau link di dalam menu mobile diklik, langsung tutup menunya
    var mobileLinks = mobileMenu.querySelectorAll('a');
    for (var i = 0; i < mobileLinks.length; i++) {
        mobileLinks[i].addEventListener('click', function() {
            mobileMenu.classList.remove('open');
        });
    }

    // 3. Efek animasi munculin elemen pas di-scroll ke bawah
    var revealElements = document.querySelectorAll('.reveal-up');
    var observer = new IntersectionObserver(function(entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.classList.add('visible');
            }
        }
    }, { threshold: 0.1 });

    for (var j = 0; j < revealElements.length; j++) {
        observer.observe(revealElements[j]);
    }

    // 4. Buka tutup bagian FAQ
    window.toggleFaq = function(button) {
        var answer = button.nextElementSibling;
        
        // kalau masih kebuka, tutup aja
        if (button.classList.contains('open')) {
            button.classList.remove('open');
            answer.classList.remove('open');
        } else {
            // tutup yang lain dulu biar rapi
            var allQuestions = document.querySelectorAll('.faq-q');
            var allAnswers = document.querySelectorAll('.faq-a');
            for (var k = 0; k < allQuestions.length; k++) {
                allQuestions[k].classList.remove('open');
                allAnswers[k].classList.remove('open');
            }
            
            // baru buka yang diklik
            button.classList.add('open');
            answer.classList.add('open');
        }
    };

    // 5. Scroll halus kalau nge-klik link navbar yang ada hashtagnya
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    for (var l = 0; l < anchorLinks.length; l++) {
        anchorLinks[l].addEventListener('click', function(event) {
            var targetId = this.getAttribute('href');
            var targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                event.preventDefault();
                var posisiY = targetElement.getBoundingClientRect().top + window.scrollY - 80; // dikurangi 80 biar gak ketutup navbar
                window.scrollTo({ top: posisiY, behavior: 'smooth' });
            }
        });
    }

    // 6. Efek miring-miringin kartu (Card Tilt)
    var cards = document.querySelectorAll('.why-card, .pricing-card, .testi-card');
    cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var ukuran = card.getBoundingClientRect();
            var sumbuX = e.clientX - ukuran.left;
            var sumbuY = e.clientY - ukuran.top;
            var tengahX = ukuran.width / 2;
            var tengahY = ukuran.height / 2;
            
            var rotasiX = ((sumbuY - tengahY) / tengahY) * -5;
            var rotasiY = ((sumbuX - tengahX) / tengahX) * 5;
            
            card.style.transform = "perspective(800px) rotateX(" + rotasiX + "deg) rotateY(" + rotasiY + "deg) translateY(-5px)";
        });

        card.addEventListener('mouseleave', function() {
            card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
        });
    });

    // 7. Sidebar mockup ganti kategori
    var menuKategori = document.querySelectorAll('.mock-nav-item');
    var kartumock = document.querySelectorAll('.mock-card');
    
    // Data produk buatan buat dipanggil pas filter
    var dataProduk = [
        { icon: '🍄', tag: 'Zero-Waste', title: 'Mycelium Pack', warna: '#d1fae5' },
        { icon: '🌾', tag: 'Upcycled', title: 'Recycled Cotton', warna: '#fde68a' },
        { icon: '🌿', tag: 'Bio-Material', title: 'Cassava Plastic', warna: '#bfdbfe' },
        { icon: '🪵', tag: 'Natural', title: 'Bamboo Composite', warna: '#fbcfe8' },
        { icon: '🧵', tag: 'Textile', title: 'Hemp Fabric', warna: '#ddd6fe' }
    ];

    menuKategori.forEach(function(menu, index) {
        menu.addEventListener('click', function() {
            // matiin tombol aktif yang lain
            menuKategori.forEach(function(m) { m.classList.remove('active'); });
            menu.classList.add('active');

            // ganti tampilan isinya sedikit biar kerasa gerak
            kartumock.forEach(function(kartu, i) {
                // ambil acak dari dataProduk sesuai index yg ditekan biar beda
                var produk = dataProduk[(index + i) % dataProduk.length];
                kartu.querySelector('.mock-img').textContent = produk.icon;
                kartu.querySelector('.mock-img').style.background = produk.warna;
                kartu.querySelector('.mock-tag').textContent = produk.tag;
                kartu.querySelector('.mock-title').textContent = produk.title;
            });
        });
    });

    // 8. Angka gerak dari 0 pas di-scroll
    var angkaElements = document.querySelectorAll('.stat-num, .mcs-num');
    var angkaObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var elemen = entry.target;
                var tulisanAwal = elemen.textContent;
                var cumaAngka = parseFloat(tulisanAwal.replace(/[^0-9.]/g, ''));
                
                if (cumaAngka > 0) {
                    animasiAngka(elemen, cumaAngka, tulisanAwal);
                    angkaObserver.unobserve(elemen); // biar dijalanin sekali aja
                }
            }
        });
    }, { threshold: 0.5 });

    angkaElements.forEach(function(el) { angkaObserver.observe(el); });

    function animasiAngka(elemen, targetAngka, teksAsli) {
        var tambahannya = teksAsli.replace(/[0-9.]/g, ''); // misalnya huruf '+' atau 'x'
        var adaKoma = teksAsli.includes('.');
        var awalMulai = null;
        var waktu = 1500; // durasinya 1.5 detik

        function hitung(waktuSekarang) {
            if (!awalMulai) awalMulai = waktuSekarang;
            var progres = waktuSekarang - awalMulai;
            var persen = Math.min(progres / waktu, 1);
            
            var angkaSekarang = targetAngka * persen;
            
            if (adaKoma) {
                elemen.textContent = angkaSekarang.toFixed(1) + tambahannya;
            } else {
                elemen.textContent = Math.floor(angkaSekarang) + tambahannya;
            }

            if (progres < waktu) {
                window.requestAnimationFrame(hitung);
            } else {
                elemen.textContent = teksAsli; // pastiin angkanya balik utuh pas selesai
            }
        }
        window.requestAnimationFrame(hitung);
    }

});