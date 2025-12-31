// ============================================
// Scroll Animations
// ============================================

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// ============================================
// Initialize Scroll Animations
// ============================================

function initScrollAnimations() {
    // Elements to animate
    const animateElements = document.querySelectorAll(`
        .skill-card,
        .service-card,
        .portfolio-item,
        .why-choose-card,
        .testimonial-card,
        .about-text,
        .about-image,
        .contact-info,
        .contact-form-wrapper
    `);
    
    animateElements.forEach((element, index) => {
        // Add animation classes
        element.classList.add('animate-on-scroll');
        
        // Determine animation direction based on index
        if (index % 3 === 0) {
            element.classList.add('fade-up');
        } else if (index % 3 === 1) {
            element.classList.add('fade-left');
        } else {
            element.classList.add('fade-right');
        }
        
        // Add stagger delay
        const delayClass = `delay-${(index % 5) + 1}`;
        element.classList.add(delayClass);
        
        // Observe element
        observer.observe(element);
    });
}

// ============================================
// Parallax Effect
// ============================================

function initParallax() {
    const parallaxElements = document.querySelectorAll('.hero-background, .floating-badge');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ============================================
// Typing Animation (Optional)
// ============================================

function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ============================================
// Counter Animation
// ============================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Animate stats counters
function initCounters() {
    const statNumbers = document.querySelectorAll('.stat-item h4');
    const statsSection = document.getElementById('about');
    
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(stat => {
                        const target = parseInt(stat.textContent);
                        if (!isNaN(target)) {
                            animateCounter(stat, target);
                        }
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }
}

// ============================================
// Portfolio Filter (if needed)
// ============================================

function initPortfolioFilter() {
    // This can be expanded if you want to add filtering functionality
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });
}

// ============================================
// Smooth Reveal Animation
// ============================================

function revealOnScroll() {
    const reveals = document.querySelectorAll('.section-header, .hero-text, .hero-image');
    
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('fade-in-up');
        }
    });
}

// ============================================
// Cursor Effect (Optional Enhancement)
// ============================================

function initCursorEffect() {
    // Create custom cursor effect if desired
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add hover effects
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
        });
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
        });
    });
}

// ============================================
// Initialize All Animations
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize parallax (optional, can be disabled for performance)
    // initParallax();
    
    // Initialize counters
    initCounters();
    
    // Initialize portfolio interactions
    initPortfolioFilter();
    
    // Reveal on scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
    
    // Optional: Initialize cursor effect (uncomment if desired)
    // initCursorEffect();
});

// ============================================
// Performance: Throttle Scroll Events
// ============================================

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttling to scroll-based animations
const throttledReveal = throttle(revealOnScroll, 100);
window.addEventListener('scroll', throttledReveal);

// ============================================
// Lazy Loading Images (Performance)
// ============================================

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if data-src attributes are used
if (document.querySelector('img[data-src]')) {
    initLazyLoading();
}

