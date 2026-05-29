// --- Starfield Canvas Background ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
const numStars = 400; // Adjust for density

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * canvas.width;
        this.radius = Math.random() * 1.5;
    }

    update(speed) {
        this.z -= speed;
        if (this.z <= 0) {
            this.reset();
            this.z = canvas.width; // Push to back
        }
    }

    draw() {
        const x = (this.x - canvas.width / 2) * (canvas.width / this.z) + canvas.width / 2;
        const y = (this.y - canvas.height / 2) * (canvas.width / this.z) + canvas.height / 2;
        
        const size = this.radius * (canvas.width / this.z);

        // Don't draw if outside screen
        if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) {
            return;
        }

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        
        // Dynamic color based on depth
        const alpha = 1 - (this.z / canvas.width);
        
        // Some stars are purple/blue, most are white
        const colorVal = Math.random();
        if(colorVal > 0.9) {
            ctx.fillStyle = `rgba(138, 43, 226, ${alpha})`; // Purple
        } else if (colorVal > 0.8) {
            ctx.fillStyle = `rgba(0, 255, 255, ${alpha})`; // Cyan
        } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`; // White
        }

        ctx.fill();
    }
}

function initStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        stars.push(new Star());
    }
}

let speed = 2;

function animateStars() {
    ctx.fillStyle = 'rgba(3, 0, 20, 0.3)'; // Trail effect background
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        star.update(speed);
        star.draw();
    });

    requestAnimationFrame(animateStars);
}

window.addEventListener('resize', () => {
    resizeCanvas();
    initStars();
});

// Interactive speed based on scroll
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    speed = Math.abs(currentScrollY - lastScrollY) * 0.1 + 2; // Speed up on scroll
    
    // Clamp speed
    if(speed > 20) speed = 20;
    
    lastScrollY = currentScrollY;
    
    // Gradual slowdown
    setTimeout(() => {
        speed = 2;
    }, 100);
});


// Initialize
resizeCanvas();
initStars();
animateStars();

// --- Intersection Observer for Scroll Animations ---
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// --- Mouse move glow effect on glass cards ---
const glassCards = document.querySelectorAll('.glass-card');

glassCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
        // Optional subtle tilt
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const tiltX = (y - centerY) / 20;
        const tiltY = (centerX - x) / 20;
        
        // Tilt effect removed to keep cards still
        // card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
        // card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
});

// --- Mobile Menu Toggle ---
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('is-active');
        navLinks.classList.toggle('active');
    });
}

// Close menu when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (mobileMenu && mobileMenu.classList.contains('is-active')) {
            mobileMenu.classList.remove('is-active');
            navLinks.classList.remove('active');
        }
    });
});

// Close menu when clicking outside of it
document.addEventListener('click', (e) => {
    if (mobileMenu && mobileMenu.classList.contains('is-active')) {
        if (!navLinks.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.remove('is-active');
            navLinks.classList.remove('active');
        }
    }
});
