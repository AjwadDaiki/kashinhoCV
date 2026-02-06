// ===== Reveal on scroll =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== Stat bars animation =====
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.stat-bar-fill');
        bars.forEach((bar, i) => {
          const width = bar.getAttribute('data-width');
          bar.style.setProperty('--target-width', width + '%');
          setTimeout(() => bar.classList.add('animated'), i * 120);
        });
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.stat-group').forEach((g) => barObserver.observe(g));

// ===== Mobile nav toggle =====
const hudToggle = document.getElementById('hud-toggle');
const hudMenu = document.getElementById('hud-menu');

hudToggle.addEventListener('click', () => {
  hudMenu.classList.toggle('open');
  const spans = hudToggle.querySelectorAll('span');
  if (hudMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

hudMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    hudMenu.classList.remove('open');
    const spans = hudToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ===== Active nav tracking =====
const sections = document.querySelectorAll('section[id]');
const menuItems = document.querySelectorAll('.hud-menu-item');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        menuItems.forEach((item) => {
          item.classList.toggle('active', item.getAttribute('href') === '#' + id);
        });
      }
    });
  },
  { threshold: 0.3 }
);

sections.forEach((s) => navObserver.observe(s));

// ===== Smooth scroll =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
