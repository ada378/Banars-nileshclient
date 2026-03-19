document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
    });

    lenis.on('scroll', (e) => {
        ScrollTrigger.update;
        // Navbar scroll effect
        if (e.scroll > 50) {
            document.querySelector('header').classList.add('scrolled');
        } else {
            document.querySelector('header').classList.remove('scrolled');
        }
    });

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // 2. Custom Cursor Logic
    const cursor = document.querySelector('.custom-cursor');
    const cursorInner = document.querySelector('.cursor-inner');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        gsap.to(cursorInner, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
    });

    // Expand cursor on hover
    const links = document.querySelectorAll('a, .cta-btn, .primary-btn, .secondary-btn, .icon, .project-card');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 3, backgroundColor: 'transparent', border: '1px solid #f7deab', duration: 0.3 });
            gsap.to(cursorInner, { scale: 0.5, opacity: 0, duration: 0.3 });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, backgroundColor: '#f7deab', border: 'none', duration: 0.3 });
            gsap.to(cursorInner, { scale: 1, opacity: 1, duration: 0.3 });
        });
    });

    // 3. Loader Animation
    const tlLoader = gsap.timeline();
    tlLoader.to('.loader-bar', { width: '100%', duration: 1.5, ease: 'power4.inOut' })
            .to('.loader-text', { y: -20, opacity: 0, duration: 0.5 })
            .to('.loader', { yPercent: -100, duration: 0.8, ease: 'power4.inOut', delay: 0.2 })
            .from('header nav', { y: -100, opacity: 0, duration: 1, ease: 'power4.out' }, "-=0.2")
            .from('.hero-content h1, .hero-content h2, .hero-content p, .hero-cta-group', {
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: 'power4.out'
            }, "-=0.8")
            .to('.hero-building', {
                scale: 1,
                opacity: 1,
                duration: 1.5,
                ease: 'power4.out'
            }, "-=1");

    // 4. Building Multi-Section Timeline (The Traveling Object)
    const tlBuilding = gsap.timeline({
        scrollTrigger: {
            trigger: 'main',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2.5, 
        }
    });

    tlBuilding
        .to('.hero-building', { y: '15vh', scale: 0.6, x: '-20vw', rotationZ: -5, opacity: 1, duration: 1 }) // To About
        .to('.hero-building', { y: '5vh', x: '25vw', scale: 0.7, rotationZ: 10, opacity: 1, duration: 1.5 })    // Land in Architecture
        .to('.hero-building', { y: '-10vh', x: '-25vw', scale: 0.9, rotationZ: -5, opacity: 1, duration: 1.5 }) // Land in Sustainability
        .to('.hero-building', { y: '15vh', x: '15vw', scale: 0.5, rotationZ: 5, opacity: 0.9, duration: 1.2 })  // To Projects
        .to('.hero-building', { y: '5vh', x: '-25vw', scale: 0.8, rotationZ: -10, opacity: 1, duration: 1.5 }) // Land in Smart Tech
        .to('.hero-building', { y: '20vh', x: '30vw', scale: 0.4, rotationZ: 0, opacity: 0.8, duration: 1 })    // To Stats
        .to('.hero-building', { y: '-10vh', x: '0vw', scale: 1.3, rotationZ: 0, opacity: 0.2, duration: 1.5 })   // Testimonials Bg
        .to('.hero-building', { opacity: 0, duration: 0.5 }); // Final fade

    // 5. Stats Counter Animation
    const stats = document.querySelectorAll('.stat-num');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-val'));
        gsap.to(stat, {
            scrollTrigger: {
                trigger: '#stats',
                start: 'top 80%',
            },
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            ease: 'power3.out'
        });
    });

    // 6. Global Scroll-Based Text Animations (Enhanced From Left Reveal)
    const animSections = ['#about', '#architecture', '#sustainability', '#projects', '#smart-living', '#stats', '#testimonials', '#services', '#contact'];
    
    animSections.forEach(sec => {
        const section = document.querySelector(sec);
        if (!section) return;

        // Animate Titles & Tags from Left (Longer travel)
        gsap.from(`${sec} .section-tag, ${sec} .section-title`, {
            scrollTrigger: {
                trigger: sec,
                start: 'top 100%',
                end: 'top 20%',
                scrub: 2,
            },
            x: -400, // Now coming from much further left
            opacity: 0,
            skewX: 10,
            filter: 'blur(5px)',
            ease: 'power2.out'
        });

        // Animate Descriptions & Items from Left
        gsap.from(`${sec} .section-desc, ${sec} .stat-item, ${sec} .project-card, ${sec} .testimonial-content, ${sec} .footer-nav-col, ${sec} .footer-cta-box`, {
            scrollTrigger: {
                trigger: sec,
                start: 'top 95%',
                end: 'top 10%',
                scrub: 2.5,
            },
            x: -300, 
            opacity: 0,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Animate Buttons from Left
        gsap.from(`${sec} .primary-btn, ${sec} .secondary-btn`, {
            scrollTrigger: {
                trigger: sec,
                start: 'top 90%',
                end: 'top 30%',
                scrub: 1.5,
            },
            x: -200,
            opacity: 0,
            scale: 0.8,
            ease: 'back.out(2)'
        });
    });

    // 7. Hero Content Entrance (Staggered Intro)
    const heroTl = gsap.timeline({ delay: 1.2 });
    heroTl.from('.sub-headline', { x: -300, opacity: 0, duration: 1.5, ease: 'power4.out' })
          .from('.main-headline', { x: -400, opacity: 0, duration: 1.8, ease: 'power4.out' }, '-=1')
          .from('.hero-para', { x: -250, opacity: 0, duration: 1.5, ease: 'power4.out' }, '-=1.2')
          .from('.hero-btns', { x: -200, opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=1');

    // 8. Hero Content Parallax (Scroll Driven)
    gsap.to('.hero-content', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
        },
        x: 500, // More dramatic exit to right
        opacity: 0,
        scale: 0.8,
        filter: 'blur(10px)'
    });

});
