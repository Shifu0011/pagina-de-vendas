// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animação de contadores
function animateCounters() {
    const stats = document.querySelectorAll('.hero-stats div strong');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let count = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(count);
            }
        }, 20);
    });
}

// Scroll animations
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        document.querySelector('.navbar').style.background = 'rgba(0,0,0,0.2)';
    } else {
        document.querySelector('.navbar').style.background = 'rgba(0,0,0,0.1)';
    }
});

// Iniciar animações quando hero estiver visível
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
});

observer.observe(document.querySelector('.hero'));
