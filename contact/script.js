// Premium Contact Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    
    // Mobile Hamburger Menu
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
    
    // Hero Section Animations
    const heroTl = gsap.timeline();
    
    heroTl.from('.hero-badge', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    })
    .from('.hero-title', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.4')
    .from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6');
    
    // Info Cards Animation
    gsap.from('.info-card', {
        scrollTrigger: {
            trigger: '.contact-info-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });
    
    // Form Container Animation
    gsap.from('.form-container', {
        scrollTrigger: {
            trigger: '.contact-form-section',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 80,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Form Input Focus Effects
    const formInputs = document.querySelectorAll('.input-wrapper input, .input-wrapper select, .input-wrapper textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input.parentElement.querySelector('i'), {
                color: '#5aaee0',
                scale: 1.1,
                duration: 0.3
            });
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                gsap.to(input.parentElement.querySelector('i'), {
                    color: 'rgba(255, 255, 255, 0.5)',
                    scale: 1,
                    duration: 0.3
                });
            }
        });
    });
    
    // Form Submission Handler
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const originalText = btnText.textContent;
            
            // Animate button
            gsap.to(submitBtn, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1
            });
            
            // Change button text
            btnText.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                btnText.textContent = 'Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';
                
                gsap.fromTo(submitBtn, 
                    { scale: 1 },
                    { scale: 1.05, duration: 0.3, yoyo: true, repeat: 1 }
                );
                
                // Reset form after delay
                setTimeout(() => {
                    contactForm.reset();
                    btnText.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    
                    // Reset icons
                    document.querySelectorAll('.input-wrapper i').forEach(icon => {
                        gsap.to(icon, {
                            color: 'rgba(255, 255, 255, 0.5)',
                            scale: 1,
                            duration: 0.3
                        });
                    });
                }, 2000);
            }, 1500);
        });
    }
    
    // Parallax Effect for Hero Glow Circles
    gsap.to('.glow-circle', {
        scrollTrigger: {
            trigger: '.contact-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -100,
        rotation: 10
    });
    
    gsap.to('.glow-circle-2', {
        scrollTrigger: {
            trigger: '.contact-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 50,
        rotation: -5
    });
    
    // Smooth Scroll for Back to Top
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
    
    // Card Hover Animation Enhancement
    const infoCards = document.querySelectorAll('.info-card');
    
    infoCards.forEach(card => {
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
});
