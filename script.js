document.addEventListener('DOMContentLoaded', () => {
            
    // 1. PRELOADER
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1000);
        }, 1500); // Cinematic delay
    });

    // 2. NAVBAR SCROLL EFFECT
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. DARK / LIGHT MODE TOGGLE
    const themeBtn = document.querySelector('.theme-toggle');
    const themeIcon = themeBtn.querySelector('i');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.replace('ph-moon', 'ph-sun');
        } else {
            themeIcon.classList.replace('ph-sun', 'ph-moon');
        }
    });

    // 4. MOBILE MENU TOGGLE
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isOp = navLinks.classList.contains('active');
        mobileBtn.innerHTML = isOp ? '<i class="ph ph-x"></i>' : '<i class="ph ph-list"></i>';
    });
    // Close menu on click link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.innerHTML = '<i class="ph ph-list"></i>';
        });
    });

    // 5. HERO SLIDESHOW
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 6000); // Ganti foto tiap 6 detik

    // 6. SCROLL REVEAL ANIMATION (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

    // 7. PARALLAX SCROLL EFFECT
    const parallaxImages = document.querySelectorAll('.parallax');
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        parallaxImages.forEach(img => {
            let speed = img.getAttribute('data-speed');
            img.style.transform = `translateY(${(scrollY * speed) - 10}%)`;
        });
    });

    // 8. PORTFOLIO FILTER
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => { item.style.display = 'none'; }, 400); // match transition
                }
            });
        });
    });

    // 9. LIGHTBOX GALLERY
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').getAttribute('src');
            // Ganti kualitas gambar ke lebih tinggi jika perlu (hilangkan &w=600 dan ganti)
            const hdSrc = imgSrc.replace(/w=\d+/, 'w=1920'); 
            lightboxImg.setAttribute('src', hdSrc);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // cegah scroll background
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if(e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // 10. INTERACTIVE BEFORE/AFTER SLIDER
    const baSlider = document.getElementById('ba-slider');
    const baAfterImg = document.getElementById('ba-after-img');
    const baLine = document.getElementById('ba-line');

    baSlider.addEventListener('input', (e) => {
        const sliderPos = e.target.value;
        baAfterImg.style.clipPath = `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`;
        baLine.style.left = `${sliderPos}%`;
    });

    // 11. TESTIMONIAL SLIDER
    const testiWrapper = document.getElementById('testi-wrapper');
    const dots = document.querySelectorAll('.dot');
    let testiIndex = 0;

    function updateTestimonial(index) {
        testiWrapper.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
        testiIndex = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => updateTestimonial(index));
    });

    // Auto slide testimonials
    setInterval(() => {
        let nextIndex = (testiIndex + 1) % dots.length;
        updateTestimonial(nextIndex);
    }, 5000);

    // 12. SET COPYRIGHT YEAR
    document.getElementById('year').textContent = new Date().getFullYear();

    // 13. FORM VALIDATION
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        
        // Simulasi pengiriman form cinematic
        setTimeout(() => {
            btn.textContent = 'Message Sent Successfully!';
            btn.style.background = 'green';
            btn.style.color = '#fff';
            btn.style.borderColor = 'green';
            form.reset();
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 3000);
        }, 1500);
    });

});