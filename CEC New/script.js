// ========================================
// HAMBURGER MENU TOGGLE
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlides() {
    slides.forEach(slide => slide.classList.remove("active"));

    index++;
    if (index >= slides.length) index = 0;

    slides[index].classList.add("active");
}

setInterval(showSlides, 4000);

// ========================================
// TESTIMONIES CAROUSEL
// ========================================
let currentTestimonyIndex = 0;
const testimonyCards = document.querySelectorAll('.testimony-card');
const totalTestimonies = testimonyCards.length;

function showTestimony(index) {
    // Remove active class from all cards and dots
    testimonyCards.forEach(card => card.classList.remove('active'));
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach(dot => dot.classList.remove('active'));

    // Add active class to current card and dot
    if (index >= totalTestimonies) {
        currentTestimonyIndex = 0;
    } else if (index < 0) {
        currentTestimonyIndex = totalTestimonies - 1;
    } else {
        currentTestimonyIndex = index;
    }

    testimonyCards[currentTestimonyIndex].classList.add('active');
    if (dots[currentTestimonyIndex]) {
        dots[currentTestimonyIndex].classList.add('active');
    }
}

// Auto-rotate testimonies every 8 seconds
if (totalTestimonies > 0) {
    setInterval(() => {
        showTestimony(currentTestimonyIndex + 1);
    }, 8000);

    // Show first testimony on load
    showTestimony(0);
}

// ========================================
// FORM SUBMISSIONS
// ========================================

// Connect Form
const connectForm = document.getElementById('connectForm');
if (connectForm) {
    connectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(connectForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.fullName || !data.phone || !data.email) {
            alert('Please fill in all fields');
            return;
        }

        // Show success message
        alert(`Thank you ${data.fullName}! We'll contact you at ${data.phone} or ${data.email} soon.`);
        connectForm.reset();
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.fullName || !data.email || !data.phone || !data.message) {
            alert('Please fill in all fields');
            return;
        }

        // Show success message
        alert(`Thank you ${data.fullName}! Your message has been received. We'll get back to you shortly.`);
        contactForm.reset();
    });
}

// Prayer Form
const prayerForm = document.getElementById('prayerForm');
if (prayerForm) {
    prayerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(prayerForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.fullName || !data.email || !data.prayerRequest) {
            alert('Please fill in all fields');
            return;
        }

        // Show success message
        alert(`Thank you for your prayer request, ${data.fullName}. Our prayer team will be interceding for you.`);
        prayerForm.reset();
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.card, .service-card, .group-card, .program-card, .ministry-card, .benefit-card, .schedule-item, .event-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// BACK TO TOP BUTTON
// ========================================
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '↑';
backToTopButton.id = 'backToTop';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: var(--accent-gold);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.5rem;
    z-index: 999;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

document.body.appendChild(backToTopButton);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.transform = 'translateY(0)';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.transform = 'translateY(20px)';
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

backToTopButton.addEventListener('mouseenter', function() {
    this.style.background = 'var(--accent-gold)';
    this.style.color = 'var(--primary-color)';
});

backToTopButton.addEventListener('mouseleave', function() {
    this.style.background = 'var(--primary-color)';
    this.style.color = 'var(--accent-gold)';
});
