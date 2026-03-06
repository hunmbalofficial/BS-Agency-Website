document.addEventListener('DOMContentLoaded', () => {

    // 0. REGISTER GSAP PLUGIN
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin); 

    // --- UTILITY: Scroll-triggered animation function ---
    function animateOnScroll(element, animationProps) {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
            ...animationProps,
            stagger: animationProps.stagger || 0,
            duration: animationProps.duration || 1,
            ease: animationProps.ease || 'power3.out',
        });
    }

    // Hero Section Animation
    gsap.from('.portfolio-hero-content', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.portfolio-hero h1', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.portfolio-hero p', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.4,
        ease: 'power3.out'
    });

    // Ensure all portfolio items are visible first
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.style.opacity = '1';
        item.style.visibility = 'visible';
        item.style.display = 'block';
    });

    // Portfolio Section Animations
    animateOnScroll('.portfolio-section .section-title', { y: 50, opacity: 0 });
    
    // Animate portfolio items from visible state
    gsap.fromTo('.portfolio-item', 
        { y: 40, opacity: 1 },
        {
            scrollTrigger: {
                trigger: '.portfolio-grid',
                start: 'top 85%',
                toggleActions: 'play none none none',
                once: true
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        }
    );

    // Ensure all stat boxes are visible first
    const statBoxes = document.querySelectorAll('.stat-box');
    statBoxes.forEach(box => {
        box.style.opacity = '1';
        box.style.visibility = 'visible';
    });

    // Stats Animation
    gsap.fromTo('.stat-box', 
        { y: 30, opacity: 1 },
        {
            scrollTrigger: {
                trigger: '.portfolio-stats',
                start: 'top 85%',
                toggleActions: 'play none none none',
                once: true
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        }
    );

    // Animate stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        const numericValue = parseInt(finalValue);
        
        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 85%',
                toggleActions: 'play none none none',
                once: true
            },
            textContent: 0,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            stagger: 0.1,
            onUpdate: function() {
                stat.textContent = Math.ceil(this.targets()[0].textContent) + '+';
            }
        });
    });

    // Project Modal
    const modal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const viewProjectBtns = document.querySelectorAll('.view-project-btn');

    const projectData = {
        deenforce: {
            title: 'DEENFORCE Brand Design',
            description: 'A comprehensive brand identity project for DEENFORCE, featuring a modern logo design, complete brand guidelines, color palette, typography system, and visual assets. The project focused on creating a strong, memorable brand presence in the market.'
        },
        vezenra: {
            title: 'VEZENRA Luxury Brand',
            description: 'Premium brand identity design for VEZENRA, a luxury fashion brand. The project included elegant logo design, sophisticated packaging concepts, and a refined visual identity that communicates luxury and exclusivity.'
        },
        planb: {
            title: 'PLANB E-commerce Platform',
            description: 'Modern e-commerce website design for PLANB with a focus on user experience, seamless navigation, and conversion optimization. Features include responsive design, product filtering, and secure checkout process.'
        },
        social: {
            title: 'Social Media Campaign',
            description: 'Strategic social media campaign designed to increase brand awareness and engagement. The campaign included content creation, posting schedule, community management, and detailed analytics tracking.'
        },
        video: {
            title: 'Corporate Video Production',
            description: 'Professional corporate video production featuring high-quality filming, motion graphics, and post-production editing. The video effectively communicates the company\'s values and services.'
        },
        ecommerce: {
            title: 'E-commerce Website',
            description: 'Full-featured online store with modern UI/UX design, product management system, payment integration, and inventory tracking. Built with performance and scalability in mind.'
        },
        tech: {
            title: 'Tech Startup Branding',
            description: 'Minimalist brand identity for an innovative tech startup. The design emphasizes simplicity, innovation, and forward-thinking through clean typography and geometric elements.'
        },
        instagram: {
            title: 'Instagram Growth Strategy',
            description: 'Organic Instagram growth strategy that increased followers by 300%. The project included content planning, hashtag research, engagement tactics, and performance analytics.'
        },
        product: {
            title: 'Product Video Showcase',
            description: 'Cinematic product showcase video with 3D animations, professional lighting, and engaging storytelling. The video highlights product features and benefits in an visually appealing way.'
        }
    };

    viewProjectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectKey = btn.dataset.project;
            const project = projectData[projectKey];
            
            if (project) {
                modalTitle.textContent = project.title;
                modalDescription.textContent = project.description;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Animate modal content
                gsap.from('.modal-content', {
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.4,
                    ease: 'back.out(1.7)'
                });
            }
        });
    });

    modalClose.addEventListener('click', () => {
        gsap.to('.modal-content', {
            scale: 0.8,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modalClose.click();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modalClose.click();
        }
    });

    // Mobile Hamburger Menu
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

    // Parallax effect for portfolio items
    const items = document.querySelectorAll('.portfolio-item');
    if (window.matchMedia('(pointer: fine)').matches) {
        items.forEach(item => {
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;
                
                item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
});

// Back to Top
const backToTopPortfolio = document.querySelector('.back-to-top');
if (backToTopPortfolio) {
    backToTopPortfolio.addEventListener('click', (e) => {
        e.preventDefault();
        gsap.to(window, {
            duration: 1.5,
            scrollTo: { y: 0 },
            ease: 'power3.inOut'
        });
    });
}
