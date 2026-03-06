// Premium Landing Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // ============================
    // PREMIUM INTRO ANIMATION
    // ============================
    const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    introTl
        .from('.main-header', { y: -100, opacity: 0, duration: 1, delay: 0.2 })
        .from('.hero-badge', { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from('.hero-title', { y: 50, opacity: 0, duration: 1 }, "-=0.6")
        .from('.hero-description', { y: 30, opacity: 0, duration: 0.8 }, "-=0.7")
        .from('.hero-buttons', { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from('.slider-container', { scale: 0.8, opacity: 0, duration: 1.2, ease: "back.out(1.7)" }, "-=0.8")
        .from('.floating-card', { scale: 0, opacity: 0, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" }, "-=0.5");

    // ============================
    // SCROLL TRIGGERED ANIMATIONS
    // ============================
    
    // Stats Section
    gsap.from('.stats-header', {
        scrollTrigger: {
            trigger: '.stats-section',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 30,
        duration: 0.8
    });

    gsap.from('.stat-card', {
        scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 40,
        duration: 0.6,
        stagger: 0.1
    });

    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(number => {
        const target = parseInt(number.dataset.target);
        
        ScrollTrigger.create({
            trigger: number,
            start: 'top 85%',
            onEnter: () => {
                gsap.to(number, {
                    innerHTML: target,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { innerHTML: 1 },
                    onUpdate: function() {
                        number.innerHTML = Math.round(this.targets()[0].innerHTML);
                    }
                });
            },
            once: true
        });
    });

    // Services Section
    gsap.from('.services-header', {
        scrollTrigger: {
            trigger: '.services-section',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 30,
        duration: 0.8
    });

    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 50,
        duration: 0.6,
        stagger: 0.1
    });

    // Collaborations Section
    gsap.from('.collab-header', {
        scrollTrigger: {
            trigger: '.collab-section',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 30,
        duration: 0.8
    });

    gsap.from('.logo-item', {
        scrollTrigger: {
            trigger: '.logos-container',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 20,
        duration: 0.5,
        stagger: 0.05
    });

    // Portfolio Section
    gsap.from('.portfolio-header', {
        scrollTrigger: {
            trigger: '.portfolio-section',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 30,
        duration: 0.8
    });

    gsap.from('.portfolio-item', {
        scrollTrigger: {
            trigger: '.portfolio-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 40,
        duration: 0.6,
        stagger: 0.1
    });

    // Team Section
    gsap.from('.team-header', {
        scrollTrigger: {
            trigger: '.team-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 50,
        duration: 0.8
    });

    gsap.from('.team-card', {
        scrollTrigger: {
            trigger: '.team-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        immediateRender: false
    });

    // CTA Section
    gsap.from('.cta-container', {
        scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 90%',
            toggleActions: 'play none none none'
        },
        y: 80,
        opacity: 0,
        duration: 1,
        immediateRender: false
    });

    // Footer
    gsap.from('.footer-section', {
        scrollTrigger: {
            trigger: '.main-footer',
            start: 'top 95%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        immediateRender: false
    });

    // ============================
    // PARALLAX EFFECTS
    // ============================
    
    gsap.to('.orb-1', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -100,
        rotation: 10
    });

    gsap.to('.orb-2', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 80,
        rotation: -5
    });

    // ============================
    // MOBILE HAMBURGER MENU
    // ============================
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            if (mobileNav) {
                mobileNav.classList.toggle('active');
            }
            document.body.style.overflow = mobileNav && mobileNav.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    if (mobileNav) {
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================
    // SMOOTH SCROLL
    // ============================
    
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            gsap.to(window, {
                duration: 1.5,
                scrollTo: { y: 0 },
                ease: 'power3.inOut'
            });
        });
    }

    // ============================
    // HOVER EFFECTS ENHANCEMENT
    // ============================
    
    // Service Cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });

    // Portfolio Items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item.querySelector('.portfolio-overlay'), {
                opacity: 1,
                y: 0,
                duration: 0.4
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item.querySelector('.portfolio-overlay'), {
                opacity: 0,
                y: 20,
                duration: 0.4
            });
        });
    });

    // Team Cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });

    // ============================
    // HEADER SCROLL EFFECT
    // ============================
    
    let lastScroll = 0;
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'var(--brand-black)';
            header.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Refresh ScrollTrigger after everything is loaded
    ScrollTrigger.refresh();
});
