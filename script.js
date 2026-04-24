document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve if you only want the animation once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards with fade-in class
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    // Subtly track mouse movement to shift background gradient focus
    document.addEventListener('mousemove', (e) => {
        const bg = document.querySelector('.background-animation');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // Very subtle background shifting effect
        bg.style.transform = `translate(${x * -20}px, ${y * -20}px) scale(1.1)`;
    });
});
