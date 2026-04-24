// Initialize Lucide Icons
lucide.createIcons();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle (Simplified for demo)
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
mobileMenuBtn.addEventListener('click', () => {
    alert('Mobile menu functionality would open a side drawer here.');
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Counter Animation for Stats (Optional)
const stats = document.querySelectorAll('.stat-item strong');
const animateStats = () => {
    stats.forEach(stat => {
        const target = parseInt(stat.innerText.replace('+', '').replace('%', ''));
        const suffix = stat.innerText.includes('+') ? '+' : (stat.innerText.includes('%') ? '%' : '');
        let count = 0;
        const speed = 2000 / target;
        
        const updateCount = () => {
            if (count < target) {
                count++;
                stat.innerText = count + suffix;
                setTimeout(updateCount, speed);
            } else {
                stat.innerText = target + suffix;
            }
        };
        updateCount();
    });
};

// Intersection Observer for Animations
const sections = document.querySelectorAll('.section, .hero');
const options = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, options);

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "all 0.6s ease-out";
    observer.observe(section);
});

// Simple animation class handler
document.addEventListener('DOMContentLoaded', () => {
    // Add custom styles for intersection observer if not in CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
