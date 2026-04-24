const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const header = document.getElementById('contenedor');
const heroSection = document.getElementById('portada');
const menuToggle = document.getElementById('menu-toggle');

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

setActiveLinkById('portada');
