document.addEventListener('DOMContentLoaded', () => {
    // Comprehensive Scroll Reveal
    const observerOptions = { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // The transition delay is handled via CSS data-delay attributes
                entry.target.classList.add('active');
                // Once revealed, we can unobserve if we want it to only happen once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => {
        observer.observe(el);
    });
});
