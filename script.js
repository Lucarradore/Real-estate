const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const header = document.getElementById('contenedor');
const heroSection = document.getElementById('portada');
const menuToggle = document.getElementById('menu-toggle');
const revealTargets = document.querySelectorAll(
  '#nosotros .section-heading, #nosotros .nosotros-panel, #propiedades .section-heading, .catalog-cta-card, #servicios .section-heading, .service-card, #proceso .section-heading, .process-step, #testimonios .section-heading, .testimonial-card, #faq .section-heading, .faq-item, #contacto .contact-panel, #contacto .contacto-side, footer .footer-shell, footer .footer-bottom'
);

function setActiveLinkById(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', isActive);
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');

    if (window.innerWidth <= 768 && menuToggle) {
      menuToggle.checked = false;
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLinkById(entry.target.id);
      }
    });
  },
  {
    threshold: 0.4,
  }
);

sections.forEach((section) => observer.observe(section));

const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!header) return;
      header.classList.toggle('scrolled', !entry.isIntersecting);
    });
  },
  {
    threshold: 0.15,
  }
);

if (heroSection) {
  heroObserver.observe(heroSection);
}

revealTargets.forEach((element, index) => {
  element.classList.add('reveal-on-scroll');
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 0.1}s`;
});

const revealObserver = new IntersectionObserver(
  (entries, observerInstance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observerInstance.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: '0px 0px -8% 0px',
  }
);

revealTargets.forEach((element) => revealObserver.observe(element));

setActiveLinkById('portada');
