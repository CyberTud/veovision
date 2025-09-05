// VeoVision Agency - Optimized Performance JS
(function() {
    'use strict';
    
    // Debounce utility for performance
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    function init() {
        // Smooth scroll with offset for fixed nav
        initSmoothScroll();
        
        // Form handler
        initFormHandler();
        
        // Lazy load animations with Intersection Observer
        initScrollAnimations();
        
        // Optimize parallax with RAF
        initOptimizedParallax();
    }
    
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (!target) return;
                
                e.preventDefault();
                const offset = 80;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: elementPosition,
                    behavior: 'smooth'
                });
            });
        });
    }
    
    function initFormHandler() {
        const form = document.getElementById('contact-form');
        const toast = document.getElementById('toast');
        
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            console.log('Form submission:', data);
            
            // Show toast
            if (toast) {
                toast.style.transform = 'translateX(0)';
                setTimeout(() => {
                    toast.style.transform = 'translateX(100%)';
                }, 5000);
            }
            
            form.reset();
        });
    }
    
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('.group, .service-card, .pricing-card');
        
        if (!animateElements.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        });
        
        animateElements.forEach(el => observer.observe(el));
    }
    
    function initOptimizedParallax() {
        const heroSection = document.querySelector('.min-h-screen');
        if (!heroSection) return;
        
        let ticking = false;
        
        function updateParallax() {
            const scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                heroSection.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick, { passive: true });
    }
    
    // Alpine.js component for better performance
    document.addEventListener('alpine:init', () => {
        Alpine.data('navigation', () => ({
            mobileMenu: false,
            scrolled: false,
            init() {
                window.addEventListener('scroll', debounce(() => {
                    this.scrolled = window.pageYOffset > 20;
                }, 10));
            }
        }));
    });
    
})();