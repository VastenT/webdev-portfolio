document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 15, 13, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0, 255, 136, 0.1)';
            header.style.padding = '5px 0';
        } else {
            header.style.background = 'rgba(10, 15, 13, 0.8)';
            header.style.boxShadow = 'none';
            header.style.padding = '0';
        }
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-element {
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .fade-in-element.appear {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .cta-container');
    
    animatedElements.forEach(el => el.classList.add('fade-in-element'));

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    animatedElements.forEach(el => appearanceObserver.observe(el));

    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});