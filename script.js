// Sélectionne le bouton
const btn = document.querySelector('.btn-login');

// Ajoute une petite animation au survol via JS
btn.addEventListener('mouseover', () => {
    btn.style.transform = 'scale(1.1)';
    btn.style.transition = '0.3s';
});

btn.addEventListener('mouseout', () => {
    btn.style.transform = 'scale(1)';
});

const handleNavbar = () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 20) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
};

const setActiveLink = () => {
    // Récupère le nom de la page actuelle (ex: index.html)
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        // Si le href du lien correspond à la page actuelle
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 50) {
            element.classList.add('visible');
        }
    });
};

// Événements
window.addEventListener('scroll', () => {
    handleNavbar();
    revealElements();
});

window.addEventListener('DOMContentLoaded', () => {
    handleNavbar();
    revealElements();
    setActiveLink(); // Allume le lien de la page actuelle
});