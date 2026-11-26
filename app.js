document.addEventListener('DOMContentLoaded', () => {
    // --- Mobil Menü İşlemleri ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if(menuToggle) {
        const toggleIcon = menuToggle.querySelector('i');
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if(navLinks.classList.contains('active')) {
                toggleIcon.classList.remove('fa-bars');
                toggleIcon.classList.add('fa-times');
            } else {
                toggleIcon.classList.remove('fa-times');
                toggleIcon.classList.add('fa-bars');
            }
        });
    }

    // Navigasyon linklerine tıklandığında menüyü kapat (Mobil için)
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('active')){
                navLinks.classList.remove('active');
                if(menuToggle) {
                    const toggleIcon = menuToggle.querySelector('i');
                    if(toggleIcon) {
                        toggleIcon.classList.remove('fa-times');
                        toggleIcon.classList.add('fa-bars');
                    }
                }
            }
        });
    });

    // Dışarıya tıklandığında menüyü kapat (Mobil için)
    document.addEventListener('click', (event) => {
        if (navLinks && navLinks.classList.contains('active')) {
            const isClickInsideMenu = navLinks.contains(event.target);
            const isClickOnToggle = menuToggle && menuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle) {
                navLinks.classList.remove('active');
                if (menuToggle) {
                    const toggleIcon = menuToggle.querySelector('i');
                    if (toggleIcon) {
                        toggleIcon.classList.remove('fa-times');
                        toggleIcon.classList.add('fa-bars');
                    }
                }
            }
        }
    });

    // --- Arka Plan Yıldız Efekti ---
    const canvas = document.getElementById('starfield-canvas');
    if (canvas) {
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const ctx = canvas.getContext('2d');
        const stars = [];
        const numStars = 200; 

        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random(),
                speed: Math.random() * 0.1 + 0.05,
                twinkleSpeed: Math.random() * 0.02
            });
        }

        function drawStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            stars.forEach(star => {
                star.y -= star.speed;
                if (star.y < 0) {
                    star.y = canvas.height;
                    star.x = Math.random() * canvas.width;
                }

                star.alpha += star.twinkleSpeed;
                if (star.alpha > 1 || star.alpha < 0) {
                    star.twinkleSpeed = -star.twinkleSpeed;
                }

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(240, 230, 140, ${star.alpha})`;
                ctx.fill();
            });

            requestAnimationFrame(drawStars);
        }

        drawStars();
    }

    // Bilingual Switcher Logic
    const langToggleBtn = document.getElementById('lang-toggle');
    const currentLangSpan = document.getElementById('current-lang');
    
    // Check saved language or default to TR
    const defaultLang = 'TR'; // Varsayılan dil Türkçe (SEO uyumu). Ziyaretçi EN seçerse localStorage'da hatırlanır.
    let currentLang = localStorage.getItem('ayascell_lang') || defaultLang;
    
    function applyLanguage(lang) {
        if (lang === 'EN') {
            document.body.classList.add('show-en');
            document.body.classList.remove('show-tr');
            document.documentElement.lang = 'en';
            if (currentLangSpan) currentLangSpan.textContent = 'EN';
        } else {
            document.body.classList.remove('show-en');
            document.body.classList.add('show-tr');
            document.documentElement.lang = 'tr';
            if (currentLangSpan) currentLangSpan.textContent = 'TR';
        }
        localStorage.setItem('ayascell_lang', lang);
    }

    applyLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'TR' ? 'EN' : 'TR';
            applyLanguage(currentLang);
        });
    }

    // --- Dinamik Telif Hakkı (Copyright) Yılı ---
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('.current-year').forEach(el => {
        el.textContent = currentYear;
    });
    document.querySelectorAll('.copyright-text').forEach(el => {
        if (!el.querySelector('.current-year')) {
            el.innerHTML = `&copy; ${currentYear} AYASCELL`;
        }
    });

    // --- Görsel Büyütme (Lightbox Modal) ---
    const lightboxModal = document.getElementById('image-lightbox');
    if (lightboxModal) {
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const closeBtn = document.getElementById('lightbox-close-btn');
        const backdrop = lightboxModal.querySelector('.lightbox-backdrop');

        function openLightbox(src, alt) {
            if (!lightboxImg || !src) return;
            lightboxImg.src = src;
            lightboxImg.alt = alt || 'Görsel Önizleme';
            if (lightboxCaption) {
                lightboxCaption.textContent = alt || '';
                lightboxCaption.style.display = alt ? 'inline-block' : 'none';
            }
            lightboxModal.classList.add('active');
            lightboxModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightboxModal.classList.remove('active');
            lightboxModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            setTimeout(() => {
                if (!lightboxModal.classList.contains('active') && lightboxImg) {
                    lightboxImg.src = '';
                }
            }, 300);
        }

        // Tıklanabilir görsel konteynerleri ve resimleri bağla
        document.querySelectorAll('.os-screenshot-wrapper, .setup-image-frame, .lightbox-trigger').forEach(wrapper => {
            wrapper.addEventListener('click', (e) => {
                const img = wrapper.querySelector('img') || (wrapper.tagName === 'IMG' ? wrapper : null);
                if (img && img.src) {
                    openLightbox(img.src, img.alt);
                }
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (backdrop) backdrop.addEventListener('click', closeLightbox);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

});
