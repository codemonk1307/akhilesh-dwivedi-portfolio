/* ========================================
   AKHILESH DWIVEDI - PORTFOLIO SCRIPTS
   Ultra Premium Aviation Theme with 3D Graphics
   ======================================== */

// ===== GLOBAL VARIABLES =====
let scene, camera, renderer, particles, planeModel;
let mouseX = 0, mouseY = 0;
const clock = new THREE.Clock();

// ===== LOADING SCREEN =====
document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.classList.add('hidden');

        // Initialize all components after loading
        initThreeJS();
        initParticles();
        initAOS();
        initTypingEffect();
        initNavigation();
        initScrollEffects();
        initCounters();
        initSkillBars();
        initContactForm();
        initGSAPAnimations();
    }, 2500);
});

// ===== THREE.JS 3D AVIATION BACKGROUND (Light Theme) =====
function initThreeJS() {
    const canvas = document.getElementById('aviation-canvas');

    // Scene Setup - Light theme
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfaf9f6, 0.001);

    // Camera Setup
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    // Renderer Setup
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xfaf9f6, 0);

    // Create Aviation Elements - Subtle for light theme
    createSubtleParticles();
    createFloatingPlanes();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xd4a855, 1, 100);
    pointLight1.position.set(20, 20, 20);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x1a365d, 0.8, 100);
    pointLight2.position.set(-20, -20, 20);
    scene.add(pointLight2);

    // Mouse Movement Effect
    document.addEventListener('mousemove', onMouseMove);

    // Window Resize
    window.addEventListener('resize', onWindowResize);

    // Animation Loop
    animate();
}

// Create Subtle Particles for Light Theme
function createSubtleParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesMaterial = new THREE.PointsMaterial({
        color: 0xc9a227,
        size: 1.5,
        transparent: true,
        opacity: 0.3
    });

    const particlesVertices = [];
    for (let i = 0; i < 500; i++) {
        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 200;
        const z = (Math.random() - 0.5) * 100 - 50;
        particlesVertices.push(x, y, z);
    }

    particlesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particlesVertices, 3));

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    particles = particlesMesh;
    scene.add(particlesMesh);
}

// Create Floating Airplane Shapes
function createFloatingPlanes() {
    const planeGroup = new THREE.Group();

    // Create multiple stylized airplane shapes
    for (let i = 0; i < 5; i++) {
        const airplane = createAirplaneShape();
        airplane.position.set(
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 60,
            (Math.random() - 0.5) * 50 - 30
        );
        airplane.rotation.z = Math.random() * Math.PI * 0.25;
        airplane.scale.setScalar(0.3 + Math.random() * 0.3);
        airplane.userData = {
            speed: 0.001 + Math.random() * 0.002,
            rotationSpeed: 0.001 + Math.random() * 0.001,
            amplitude: Math.random() * 5
        };
        planeGroup.add(airplane);
    }

    scene.add(planeGroup);
    planeModel = planeGroup;
}

// Create Stylized Airplane Shape - Light Theme
function createAirplaneShape() {
    const group = new THREE.Group();

    // Fuselage - Subtle gold tones
    const fuselageGeometry = new THREE.CylinderGeometry(0.5, 0.3, 6, 8);
    const fuselageMaterial = new THREE.MeshPhongMaterial({
        color: 0xc9a227,
        transparent: true,
        opacity: 0.25,
        emissive: 0xc9a227,
        emissiveIntensity: 0.1
    });
    const fuselage = new THREE.Mesh(fuselageGeometry, fuselageMaterial);
    fuselage.rotation.z = Math.PI / 2;
    group.add(fuselage);

    // Wings - Light gray
    const wingGeometry = new THREE.BoxGeometry(8, 0.1, 1);
    const wingMaterial = new THREE.MeshPhongMaterial({
        color: 0x2c5282,
        transparent: true,
        opacity: 0.15
    });
    const wing = new THREE.Mesh(wingGeometry, wingMaterial);
    group.add(wing);

    // Tail
    const tailGeometry = new THREE.BoxGeometry(0.1, 1.5, 0.8);
    const tail = new THREE.Mesh(tailGeometry, wingMaterial);
    tail.position.set(-2.5, 0.75, 0);
    group.add(tail);

    // Cockpit Glow
    const cockpitGeometry = new THREE.SphereGeometry(0.4, 8, 8);
    const cockpitMaterial = new THREE.MeshPhongMaterial({
        color: 0xc9a227,
        emissive: 0xc9a227,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.3
    });
    const cockpit = new THREE.Mesh(cockpitGeometry, cockpitMaterial);
    cockpit.position.set(2.5, 0.2, 0);
    group.add(cockpit);

    return group;
}

// Create Cloud Particles
function createCloudParticles() {
    const cloudGeometry = new THREE.BufferGeometry();
    const cloudMaterial = new THREE.PointsMaterial({
        color: 0x1a365d,
        size: 3,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    });

    const cloudVertices = [];
    for (let i = 0; i < 500; i++) {
        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 100;
        const z = (Math.random() - 0.5) * 100 - 50;
        cloudVertices.push(x, y, z);
    }

    cloudGeometry.setAttribute('position', new THREE.Float32BufferAttribute(cloudVertices, 3));

    const clouds = new THREE.Points(cloudGeometry, cloudMaterial);
    particles = clouds;
    scene.add(clouds);
}

// Create Runway Lights Effect
function createRunwayLights() {
    const lightsGroup = new THREE.Group();

    for (let i = 0; i < 30; i++) {
        const lightGeometry = new THREE.SphereGeometry(0.2, 8, 8);
        const lightMaterial = new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0xd4a855 : 0x1a365d,
            transparent: true,
            opacity: 0.8
        });
        const light = new THREE.Mesh(lightGeometry, lightMaterial);

        light.position.set(
            -40 + i * 3,
            -25,
            -30
        );

        light.userData = {
            originalOpacity: lightMaterial.opacity,
            pulseSpeed: 0.5 + Math.random() * 0.5,
            pulseOffset: Math.random() * Math.PI * 2
        };

        lightsGroup.add(light);
    }

    scene.add(lightsGroup);
}

// Mouse Movement Handler
function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

// Window Resize Handler
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Rotate camera based on mouse
    camera.position.x += (mouseX * 10 - camera.position.x) * 0.02;
    camera.position.y += (mouseY * 5 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    // Animate particles
    if (particles) {
        particles.rotation.y = elapsedTime * 0.02;
        particles.rotation.x = Math.sin(elapsedTime * 0.1) * 0.05;
    }

    // Animate floating planes
    if (planeModel) {
        planeModel.children.forEach((plane, index) => {
            const userData = plane.userData;
            plane.position.x += Math.sin(elapsedTime * userData.speed * 10) * 0.02;
            plane.position.y += Math.sin(elapsedTime * userData.speed * 8 + index) * 0.01;
            plane.rotation.y += userData.rotationSpeed;
            plane.rotation.x = Math.sin(elapsedTime * 0.5) * 0.1;
        });
    }

    // Animate runway lights
    scene.children.forEach(child => {
        if (child.type === 'Group') {
            child.children.forEach(light => {
                if (light.userData && light.userData.pulseSpeed) {
                    const pulse = Math.sin(elapsedTime * light.userData.pulseSpeed + light.userData.pulseOffset);
                    if (light.material) {
                        light.material.opacity = 0.4 + pulse * 0.4;
                    }
                }
            });
        }
    });

    renderer.render(scene, camera);
}

// ===== PARTICLES.JS INITIALIZATION - Light Theme =====
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 40,
                    density: {
                        enable: true,
                        value_area: 1000
                    }
                },
                color: {
                    value: '#c9a227'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.15,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 0.5,
                        minimumValue: 0.05,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 1,
                        minimumValue: 1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 200,
                    color: '#c9a227',
                    opacity: 0.08,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 0.5,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.2
                        }
                    },
                    push: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// ===== AOS INITIALIZATION =====
function initAOS() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
        delay: 100
    });
}

// ===== TYPING EFFECT =====
function initTypingEffect() {
    const typedText = document.getElementById('typed-text');
    const roles = [
        'Aircraft Maintenance Engineer',
        'Python Developer',
        'Technical Content Creator',
        'Aviation Enthusiast',
        'Classical Percussionist'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typedText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typedText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Smooth Scroll for Nav Links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }

            // Close mobile menu
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
    const backToTopBtn = document.getElementById('back-to-top');

    // Back to Top Button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-count'));
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Easing function
                    const easeOutQuad = 1 - (1 - progress) * (1 - progress);

                    const currentValue = target * easeOutQuad;

                    if (Number.isInteger(target)) {
                        counter.textContent = Math.floor(currentValue);
                    } else {
                        counter.textContent = currentValue.toFixed(2);
                    }

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

// ===== SKILL CIRCLES ANIMATION =====
function initSkillBars() {
    const skillCircles = document.querySelectorAll('.skill-circle');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const progressCircle = circle.querySelector('.skill-circle-progress');
                if (progressCircle) {
                    progressCircle.classList.add('animated');
                }
                observer.unobserve(circle);
            }
        });
    }, observerOptions);

    skillCircles.forEach(circle => observer.observe(circle));
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Create mailto link
        const mailtoLink = `mailto:akhileshdwvd26@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;

        window.location.href = mailtoLink;

        // Show success message
        showNotification('Opening email client...', 'success');

        // Reset form
        contactForm.reset();
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? 'rgba(16, 185, 129, 0.9)' : 'rgba(212, 168, 85, 0.9)'};
        color: white;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== GSAP ANIMATIONS =====
function initGSAPAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Animation
    gsap.from('.hero-content .badge', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.3
    });

    gsap.from('.hero-content h1', {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.5
    });

    gsap.from('.hero-content .typing-container', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.7
    });

    gsap.from('.hero-content p', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.9
    });

    gsap.from('.hero-content .btn-primary, .hero-content .btn-secondary', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 1.1,
        stagger: 0.2
    });

    gsap.from('.hero-content .social-links', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 1.3
    });

    // Profile Card Animation
    gsap.from('.profile-card', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 0.8
    });

    // Floating Badges
    gsap.from('.badge-item', {
        opacity: 0,
        scale: 0,
        duration: 0.5,
        stagger: 0.2,
        delay: 1.5
    });

    // Section Animations with ScrollTrigger
    gsap.utils.toArray('section').forEach(section => {
        const sectionTitle = section.querySelector('.section-title');
        const sectionTag = section.querySelector('.section-tag');

        if (sectionTitle) {
            gsap.from(sectionTitle, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 30,
                duration: 0.8
            });
        }

        if (sectionTag) {
            gsap.from(sectionTag, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 20,
                duration: 0.6
            });
        }
    });

    // Grade Bars Animation
    gsap.utils.toArray('.grade-fill').forEach(bar => {
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            width: bar.style.getPropertyValue('--grade-width'),
            duration: 1.5,
            ease: 'power2.out'
        });
    });

    // Achievement Cards Hover Effect
    const achievementCards = document.querySelectorAll('.achievement-card');
    achievementCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Parallax Effect on Scroll
    gsap.to('.card-glow', {
        scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 100,
        opacity: 0.3
    });
}

// ===== ADD ANIMATION KEYFRAMES =====
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(styleSheet);

// ===== SMOOTH SCROLL POLYFILL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== PRELOAD IMAGES =====
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const preloadImg = new Image();
            preloadImg.src = src;
        }
    });
}

preloadImages();

// ===== INTERSECTION OBSERVER FOR LAZY ANIMATIONS =====
const lazyAnimationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.exp-card, .skill-category, .achievement-card').forEach(el => {
    lazyAnimationObserver.observe(el);
});

// ===== CONSOLE EASTER EGG =====
console.log(`
%c✈️ Akhilesh Dwivedi's Portfolio ✈️
%c
Aircraft Maintenance Engineer | Python Developer
Designed by Sachin Mishra

"Precision in engineering, creativity in code"

🛫 Welcome aboard!
`,
'color: #d4a855; font-size: 20px; font-weight: bold;',
'color: #c9d1d9; font-size: 12px;'
);
