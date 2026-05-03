// Initialize AOS
AOS.init({ duration: 1000, once: true, offset: 100 });

// ===== DARK MODE =====
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const toggleIcon = document.getElementById('toggle-icon');
    const body = document.body;
    const html = document.documentElement;

    if (!darkModeToggle || !toggleIcon) return;

    const currentTheme = localStorage.getItem('theme') || 'light';

    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark');
            html.classList.add('dark');
            darkModeToggle.classList.add('active');
            toggleIcon.className = 'fas fa-moon';
        } else {
            body.classList.remove('dark');
            html.classList.remove('dark');
            darkModeToggle.classList.remove('active');
            toggleIcon.className = 'fas fa-sun';
        }
    }

    applyTheme(currentTheme);

    darkModeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const isDark = body.classList.contains('dark');
        if (isDark) {
            applyTheme('light');
            localStorage.setItem('theme', 'light');
        } else {
            applyTheme('dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDarkMode);
} else {
    initDarkMode();
}

// ===== NAVBAR AUTO-HIDE =====
let lastScrollTop = 0;
const navbar = document.getElementById('navbar');
const heroSection = document.getElementById('home');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const heroHeight = heroSection ? heroSection.offsetHeight : 300;
    if (scrollTop > heroHeight * 0.3) {
        navbar.classList.add('nav-visible');
    } else {
        navbar.classList.remove('nav-visible');
    }
    lastScrollTop = scrollTop;
});

// ===== MOBILE MENU =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
}

// ===== TYPEWRITER =====
const typewriter = document.getElementById('typewriter');
if (typewriter) {
    const texts = ['Fullstack Developer', 'Frontend Developer', 'Backend Developer'];
    let textIndex = 0, charIndex = 0, isDeleting = false;

    function typeEffect() {
        const currentText = texts[textIndex];
        if (isDeleting) {
            typewriter.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriter.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        let typeSpeed = isDeleting ? 30 : 80;
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 1500; isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 300;
        }
        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();
}

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.counter');
const animateCounters = () => {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const count = parseInt(counter.innerText);
        const increment = target / 100;
        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(animateCounters, 20);
        } else {
            counter.innerText = target;
        }
    });
};
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounters(); counterObserver.unobserve(entry.target); }
    });
});
counters.forEach(counter => counterObserver.observe(counter));

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (mobileMenu) mobileMenu.classList.add('hidden');
        }
    });
});

// ===== CONTACT FORM =====
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        this.reset();
    });
}

// ===== TOGGLE PROJECTS =====
const toggleProjectsBtn = document.getElementById('toggleProjectsBtn');
if (toggleProjectsBtn) {
    toggleProjectsBtn.addEventListener('click', function() {
        const hiddenProjects = document.querySelectorAll('.hidden-project');
        const btnText = document.getElementById('projectsBtnText');
        const btnIcon = document.getElementById('projectsBtnIcon');
        if (hiddenProjects.length === 0) return;
        const isHidden = hiddenProjects[0].style.display === 'none' || hiddenProjects[0].style.display === '';
        if (isHidden) {
            hiddenProjects.forEach((project, index) => {
                project.style.display = 'block';
                project.style.opacity = '0';
                project.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    project.style.transition = 'all 0.5s ease';
                    project.style.opacity = '1';
                    project.style.transform = 'translateY(0)';
                }, index * 100);
            });
            if (btnText) btnText.textContent = 'Show Less Projects';
            if (btnIcon) btnIcon.className = 'fas fa-chevron-up ml-2';
        } else {
            hiddenProjects.forEach((project, index) => {
                setTimeout(() => {
                    project.style.transition = 'all 0.3s ease';
                    project.style.opacity = '0';
                    project.style.transform = 'translateY(-20px)';
                }, index * 50);
            });
            setTimeout(() => {
                hiddenProjects.forEach(p => { p.style.display = 'none'; });
                if (btnText) btnText.textContent = 'Show More Projects';
                if (btnIcon) btnIcon.className = 'fas fa-chevron-down ml-2';
            }, 500);
        }
    });
}

// ===== TOGGLE CERTIFICATES =====
const toggleCertificatesBtn = document.getElementById('toggleCertificatesBtn');
if (toggleCertificatesBtn) {
    toggleCertificatesBtn.addEventListener('click', function() {
        const hiddenCerts = document.querySelectorAll('.hidden-certificate');
        const btnText = document.getElementById('certificatesBtnText');
        const btnIcon = document.getElementById('certificatesBtnIcon');
        if (hiddenCerts.length === 0) return;
        const isHidden = hiddenCerts[0].style.display === 'none' || hiddenCerts[0].style.display === '';
        if (isHidden) {
            hiddenCerts.forEach((cert, index) => {
                cert.style.display = 'block';
                cert.style.opacity = '0';
                cert.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    cert.style.transition = 'all 0.5s ease';
                    cert.style.opacity = '1';
                    cert.style.transform = 'translateY(0)';
                }, index * 100);
            });
            if (btnText) btnText.textContent = 'Show Less Certificates';
            if (btnIcon) btnIcon.className = 'fas fa-chevron-up ml-2';
        } else {
            hiddenCerts.forEach((cert, index) => {
                setTimeout(() => {
                    cert.style.transition = 'all 0.3s ease';
                    cert.style.opacity = '0';
                    cert.style.transform = 'translateY(-20px)';
                }, index * 50);
            });
            setTimeout(() => {
                hiddenCerts.forEach(c => { c.style.display = 'none'; });
                if (btnText) btnText.textContent = 'Show More Certificates';
                if (btnIcon) btnIcon.className = 'fas fa-chevron-down ml-2';
            }, 500);
        }
    });
}

// ===== TOGGLE EXPERIENCE =====
const toggleExperienceBtn = document.getElementById('toggleExperienceBtn');
if (toggleExperienceBtn) {
    let isAnimating = false;
    toggleExperienceBtn.addEventListener('click', function() {
        if (isAnimating) return;
        const hiddenExps = document.querySelectorAll('.hidden-experience');
        const btnText = document.getElementById('experienceBtnText');
        const btnIcon = document.getElementById('experienceBtnIcon');
        if (hiddenExps.length === 0) return;
        const isHidden = hiddenExps[0].style.display === 'none' || hiddenExps[0].style.display === '';
        isAnimating = true;
        if (isHidden) {
            hiddenExps.forEach((exp, index) => {
                exp.style.display = 'block';
                exp.style.opacity = '0';
                exp.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    exp.style.transition = 'all 0.6s ease';
                    exp.style.opacity = '1';
                    exp.style.transform = 'translateY(0)';
                }, index * 150 + 100);
            });
            if (btnText) btnText.textContent = 'Show Less Experience';
            if (btnIcon) btnIcon.className = 'fas fa-chevron-up';
            setTimeout(() => { isAnimating = false; }, hiddenExps.length * 150 + 600);
        } else {
            hiddenExps.forEach((exp, index) => {
                setTimeout(() => {
                    exp.style.transition = 'all 0.4s ease';
                    exp.style.opacity = '0';
                    exp.style.transform = 'translateY(-20px)';
                }, index * 100);
            });
            setTimeout(() => {
                hiddenExps.forEach(e => { e.style.display = 'none'; });
                if (btnText) btnText.textContent = 'Show More Experience';
                if (btnIcon) btnIcon.className = 'fas fa-chevron-down';
                isAnimating = false;
            }, hiddenExps.length * 100 + 500);
        }
    });
}

// ===== CERTIFICATE MODAL =====
function openCertificateModal(imageSrc, title, issuer, year) {
    const modal = document.getElementById('certificateModal');
    const modalImage = document.getElementById('certificateModalImage');
    modalImage.src = imageSrc;
    modalImage.alt = title + ' - ' + issuer + ' (' + year + ')';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCertificateModal() {
    const modal = document.getElementById('certificateModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

const certModal = document.getElementById('certificateModal');
if (certModal) {
    certModal.addEventListener('click', function(e) {
        if (e.target === this) closeCertificateModal();
    });
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeCertificateModal();
});

// ===== BACK TO TOP =====
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
