// Registrar los plugins de GSAP
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Animación inicial del hero
window.addEventListener('DOMContentLoaded', () => {
    // Animación del título del hero
    gsap.from('.hero-title .title-line', {
        duration: 1.2,
        y: 100,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.hero-subtitle', {
        duration: 1,
        y: 50,
        opacity: 0,
        delay: 0.6,
        ease: 'power2.out'
    });

    gsap.from('.hero-description', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.8,
        ease: 'power2.out'
    });

    gsap.from('.cta-button', {
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        delay: 1,
        ease: 'back.out(1.7)'
    });

    // Efecto de zoom en el paisaje al hacer scroll
    const landscapeContainer = document.querySelector('.landscape-container');
    if (landscapeContainer) {
        gsap.to(landscapeContainer, {
            scale: 1.5,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
                pin: false
            }
        });

        // Efecto parallax adicional en las capas individuales para profundidad
        gsap.to('.landscape-sky', {
            y: -50,
            scale: 1.1,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to('.landscape-mountain-3', {
            y: -80,
            scale: 1.15,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to('.landscape-mountain-2', {
            y: -100,
            scale: 1.2,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to('.landscape-mountain-1', {
            y: -120,
            scale: 1.25,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to('.landscape-person', {
            y: -80,
            scale: 1.2,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }
});

// Efectos parallax en las imágenes de las secciones
document.querySelectorAll('.parallax-img').forEach((img, index) => {
    const speed = parseFloat(img.getAttribute('data-speed')) || 0.2;
    
    gsap.to(img, {
        y: -100 * speed,
        scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
});

// Animaciones de entrada para las secciones
const sections = document.querySelectorAll('.parallax-section');

sections.forEach((section, index) => {
    const sectionHeader = section.querySelector('.section-header');
    const contentText = section.querySelector('.content-text');
    const contentImages = section.querySelector('.content-images');

    // Animación del header
    gsap.from(sectionHeader, {
        scrollTrigger: {
            trigger: sectionHeader,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // Animación del contenido de texto
    if (contentText) {
        gsap.from(contentText.children, {
            scrollTrigger: {
                trigger: contentText,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });
    }

    // Animación de las imágenes
    if (contentImages) {
        const images = contentImages.querySelectorAll('.image-card');
        gsap.from(images, {
            scrollTrigger: {
                trigger: contentImages,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
        });
    }
});

// Animación de la sección de reserva
gsap.from('.reservation-content', {
    scrollTrigger: {
        trigger: '.reservation-section',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
});

gsap.from('.reservation-form', {
    scrollTrigger: {
        trigger: '.reservation-form',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: 'power3.out'
});

// Animación de la sección de contacto
gsap.from('.contact-content', {
    scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 80%',
        toggleActions: 'play none none none'
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
});

// Efecto sutil en el navbar al hacer scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Efecto muy sutil: solo cambia ligeramente la opacidad y el blur
    if (currentScroll > 50) {
        gsap.to(navbar, {
            duration: 0.3,
            background: 'rgba(10, 10, 10, 0.95)',
            boxShadow: '0 4px 25px rgba(0, 0, 0, 0.4)',
            ease: 'power2.out'
        });
    } else {
        gsap.to(navbar, {
            duration: 0.3,
            background: 'rgba(10, 10, 10, 0.85)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            ease: 'power2.out'
        });
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1.5,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power2.inOut'
            });
        }
    });
});

// Efecto parallax adicional en las imágenes al hacer hover
document.querySelectorAll('.image-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) / 10;
        const moveY = (y - centerY) / 10;
        
        gsap.to(card, {
            duration: 0.3,
            x: moveX,
            y: moveY,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            duration: 0.5,
            x: 0,
            y: 0,
            ease: 'power2.out'
        });
    });
});

// Animación de números en las secciones
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionNumber = entry.target.querySelector('.section-number');
            if (sectionNumber) {
                gsap.from(sectionNumber, {
                    duration: 0.8,
                    scale: 0,
                    rotation: -180,
                    ease: 'back.out(1.7)'
                });
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Efecto de parallax en scroll para el contenido de texto
gsap.utils.toArray('.content-text').forEach((text, index) => {
    gsap.to(text, {
        y: -30,
        scrollTrigger: {
            trigger: text,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
        }
    });
});

// Animación de entrada para los elementos de la lista
document.querySelectorAll('.feature-list li').forEach((li, index) => {
    gsap.from(li, {
        scrollTrigger: {
            trigger: li,
            start: 'top 90%',
            toggleActions: 'play none none none'
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'power2.out'
    });
});

// Efecto de parallax en el footer
gsap.to('.footer', {
    y: -50,
    scrollTrigger: {
        trigger: '.footer',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

// Función para hacer scroll al formulario de reserva
function scrollToReserva() {
    const reservaSection = document.querySelector('#reserva');
    if (reservaSection) {
        gsap.to(window, {
            duration: 1.5,
            scrollTo: {
                y: reservaSection,
                offsetY: 80
            },
            ease: 'power2.inOut'
        });
    }
}

// Manejo del formulario de reserva
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Aquí puedes agregar la lógica para enviar el formulario
        // Por ejemplo, enviar a un servidor o mostrar un mensaje de confirmación
        
        alert('¡Gracias por tu reserva! Nos pondremos en contacto contigo pronto.');
        reservationForm.reset();
    });
}

// Menú Hamburguesa
const hamburgerMenu = document.getElementById('hamburgerMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-list a');

if (hamburgerMenu && mobileMenu) {
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        // Prevenir scroll del body cuando el menú está abierto
        if (mobileMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Cerrar menú al hacer clic en un enlace
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            // Smooth scroll al elemento
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    setTimeout(() => {
                        gsap.to(window, {
                            duration: 1.5,
                            scrollTo: {
                                y: target,
                                offsetY: 80
                            },
                            ease: 'power2.inOut'
                        });
                    }, 300);
                }
            }
        });
    });

    // Cerrar menú al hacer clic fuera
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            hamburgerMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

console.log('GSAP Parallax Effects Initialized');
