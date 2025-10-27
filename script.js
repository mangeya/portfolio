// Create simple cursor-following grid
const body = document.body;

const canvas = document.createElement('canvas');
canvas.id = 'bg-canvas';
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-2';
canvas.style.pointerEvents = 'none';
body.prepend(canvas);

const ctx = canvas.getContext('2d');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Track mouse
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Draw grid
function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gridSize = 60;
    const influenceRadius = 250;

    // Vertical lines
    for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();

        for (let y = 0; y <= canvas.height; y += 5) {
            const dx = x - mouseX;
            const dy = y - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            let offsetX = x;
            if (distance < influenceRadius) {
                const influence = 1 - (distance / influenceRadius);
                const displacement = influence * 25;
                offsetX = x + (dx / distance) * displacement;
            }

            if (y === 0) {
                ctx.moveTo(offsetX, y);
            } else {
                ctx.lineTo(offsetX, y);
            }
        }

        const distanceFromMouse = Math.abs(x - mouseX);
        let opacity = 0.12;

        if (distanceFromMouse < influenceRadius) {
            const influence = 1 - (distanceFromMouse / influenceRadius);
            opacity = 0.12 + (influence * 0.25);
        }

        ctx.strokeStyle = `rgba(74, 158, 255, ${opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Glow
        if (distanceFromMouse < influenceRadius) {
            const glowInfluence = 1 - (distanceFromMouse / influenceRadius);
            ctx.strokeStyle = `rgba(74, 158, 255, ${glowInfluence * 0.15})`;
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }

    // Horizontal lines
    for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();

        for (let x = 0; x <= canvas.width; x += 5) {
            const dx = x - mouseX;
            const dy = y - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            let offsetY = y;
            if (distance < influenceRadius) {
                const influence = 1 - (distance / influenceRadius);
                const displacement = influence * 25;
                offsetY = y + (dy / distance) * displacement;
            }

            if (x === 0) {
                ctx.moveTo(x, offsetY);
            } else {
                ctx.lineTo(x, offsetY);
            }
        }

        const distanceFromMouse = Math.abs(y - mouseY);
        let opacity = 0.12;

        if (distanceFromMouse < influenceRadius) {
            const influence = 1 - (distanceFromMouse / influenceRadius);
            opacity = 0.12 + (influence * 0.25);
        }

        ctx.strokeStyle = `rgba(74, 158, 255, ${opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Glow
        if (distanceFromMouse < influenceRadius) {
            const glowInfluence = 1 - (distanceFromMouse / influenceRadius);
            ctx.strokeStyle = `rgba(74, 158, 255, ${glowInfluence * 0.15})`;
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }

    requestAnimationFrame(drawGrid);
}
drawGrid();

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 0) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Active nav link highlighting
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const fadeElements = document.querySelectorAll('.timeline-item, .project-card, .education-card, .leadership-card');
fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Dynamic year in footer
const footer = document.querySelector('.footer p');
const currentYear = new Date().getFullYear();
footer.innerHTML = `&copy; ${currentYear} Manya Kaushik. Built with curiosity and code.`;
