// Initialize Particles.js for magical background
particlesJS('particles-js', {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: ['#fadadd', '#d4af37', '#fffdd0'] },
        shape: { type: 'circle' },
        opacity: {
            value: 0.5,
            random: true,
            anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
        },
        size: {
            value: 3,
            random: true,
            anim: { enable: true, speed: 2, size_min: 0.1, sync: false }
        },
        line_linked: { enable: false },
        move: {
            enable: true,
            speed: 1,
            direction: 'top',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'bubble' },
            onclick: { enable: false },
            resize: true
        },
        modes: {
            bubble: { distance: 100, size: 6, duration: 2, opacity: 0.8 }
        }
    },
    retina_detect: true
});

window.addEventListener('load', () => {
    // Hide loader
    gsap.to('#loader', { opacity: 0, duration: 1, onComplete: () => document.getElementById('loader').style.display = 'none' });

    const box = document.getElementById('giftBox');
    const cube = document.querySelector('.cube');
    const topFace = document.querySelector('.face.top');
    const instruction = document.querySelector('.instruction-text');
    const music = document.getElementById('bgMusic');

    let isOpen = false;

    // Initial Cube Rotation Animation (Idle)
    gsap.to(cube, {
        rotationY: 405, // 360 + 45
        duration: 20,
        repeat: -1,
        ease: "linear"
    });

    box.addEventListener('click', () => {
        if (isOpen) return;
        isOpen = true;

        // Play Music
        music.volume = 0.5;
        music.play().catch(e => console.log("Audio needs user interaction first", e));

        // Create Timeline
        const tl = gsap.timeline();

        // 1. Stop Floating and Idle Rotation
        box.style.animation = 'none';
        gsap.killTweensOf(cube);

        // 2. Hide Instruction
        tl.to(instruction, { opacity: 0, duration: 0.5 });

        // 3. Orient Box to Front
        tl.to(cube, {
            rotationX: -20,
            rotationY: 0,
            duration: 1.5,
            ease: "power2.out"
        });

        // 4. Open Lid
        tl.to(topFace, {
            y: -200,
            rotationX: 120,
            opacity: 0,
            duration: 1,
            ease: "back.in(1.7)"
        }, "-=0.5");

        // 5. Expand other faces
        tl.to('.face:not(.top)', {
            opacity: 0,
            scale: 1.5,
            duration: 1,
            stagger: 0.1
        }, "-=0.8");

        // 6. Celebration Container Visible
        tl.to('.gift-box-container', { display: 'none' });
        tl.to('.celebration-container', { opacity: 1, pointerEvents: 'auto', duration: 0.1 });

        // 7. Light Burst
        tl.to('.light-burst', {
            scale: 2,
            opacity: 0.8,
            duration: 1.5,
            ease: "expo.out"
        }, "<"); // start with previous

        // 8. Reveal Photo directly (Magic Burst + Slide Up)
        // Starts scale=0.8, y=50, fades in and slides up
        tl.fromTo('.baby-photo-container',
            { scale: 0.5, y: 100, opacity: 0 },
            {
                scale: 1,
                y: 0,
                opacity: 1,
                duration: 2,
                ease: "power3.out",
                onComplete: () => {
                    // Initialize Tilt
                    VanillaTilt.init(document.querySelector(".baby-photo-container"), {
                        max: 10,
                        speed: 400,
                        glare: true,
                        "max-glare": 0.3
                    });

                    // Continuous confetti rain
                    var duration = 5 * 1000;
                    var animationEnd = Date.now() + duration;
                    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
                    var random = function (min, max) { return Math.random() * (max - min) + min; };

                    var interval = setInterval(function () {
                        var timeLeft = animationEnd - Date.now();
                        if (timeLeft <= 0) return clearInterval(interval);
                        var particleCount = 50 * (timeLeft / duration);
                        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
                        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
                    }, 250);

                    // Fade in stars and butterflies
                    gsap.to('.stars-container', { opacity: 1, duration: 2 });
                    gsap.to('.butterfly-container', { opacity: 1, duration: 3, delay: 0.5 });
                }
            }, "-=1.2");

        // 9. Text Stagger (Updated Order for Arabic First)
        tl.to('.baby-name-arabic', { opacity: 1, scale: 1.05, duration: 1.3, ease: "back.out" }, "-=0.5");
        tl.to('.baby-name', { opacity: 1, scale: 1.1, duration: 1.5, ease: "back.out" }, "-=1.0"); // Overlap slightly with Arabic
        tl.to('.arabic-dua', { opacity: 1, y: -5, duration: 1 }, "-=0.5");
        tl.to('.sparkle-line', { opacity: 1, scaleX: 1, duration: 1 }, "-=0.5");
        tl.to('.birth-date', { opacity: 1, duration: 1 }, "-=0.8");
        tl.to('.message', { opacity: 1, y: -5, duration: 1 }, "-=0.5");
        tl.to('.parents-names', { opacity: 1, duration: 1 }, "-=0.5");

    });
});
