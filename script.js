document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle (simple version)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // In a full implementation, you'd toggle a class to show/hide the menu
            // For now, it's just an visual indicator that a menu exists
            alert('Menú móvil (En una versión completa, esto abriría un menú de navegación)');
        });
    }

    // Scroll to section smoothly
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Form submission prevent default
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Enviando...';
            
            // Redirect to WhatsApp
            const nameInput = form.querySelector('input[type="text"]').value;
            const emailInput = form.querySelector('input[type="email"]').value;
            const messageText = `Hola, mi nombre es ${nameInput} (${emailInput}). Me gustaría empezar un proyecto con Magnolia.`;
            const whatsappUrl = `https://wa.me/5491168342700?text=${encodeURIComponent(messageText)}`;

            setTimeout(() => {
                btn.textContent = '¡Redirigiendo...!';
                btn.style.background = '#25D366'; // WhatsApp Green color
                btn.style.color = '#fff';
                
                window.open(whatsappUrl, '_blank');
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                    form.reset();
                }, 2000);
            }, 500);
        });
    }

    // Navbar background change on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(3, 3, 3, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(3, 3, 3, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });
});
