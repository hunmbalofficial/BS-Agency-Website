// Mobile Hamburger Menu
document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    }
    
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            if (mobileNav) {
                mobileNav.classList.toggle('active');
            }
            // Toggle body scroll
            document.body.style.overflow = mobileNav && mobileNav.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Close mobile menu when clicking on a link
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

    // Team Cards Scroll Animation
    const teamCards = document.querySelectorAll('.team-member-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    teamCards.forEach(card => {
        observer.observe(card);
    });

    // Stats Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = parseInt(target.textContent);
                animateCounter(target, finalNumber);
                statsObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    function animateCounter(element, finalNumber) {
        let current = 0;
        const increment = finalNumber / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= finalNumber) {
                element.innerHTML = finalNumber + '<span>+</span>';
                clearInterval(timer);
            } else {
                element.innerHTML = Math.floor(current) + '<span>+</span>';
            }
        }, 30);
    }

    // Back to Top
    const backToTopTeam = document.querySelector('.back-to-top');
    if (backToTopTeam) {
        backToTopTeam.addEventListener('click', (e) => {
            e.preventDefault();
            gsap.to(window, {
                duration: 1.5,
                scrollTo: { y: 0 },
                ease: 'power3.inOut'
            });
        });
    }
});
