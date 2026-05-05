// ── Navigation scroll effect ──
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}, { passive: true });

// ── Reveal on scroll ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => observer.observe(el));

// ── Menu tabs ──
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-grid').forEach(g => g.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.target);
    if (target) target.classList.add('active');
  });
});

// ── Reservation form ──
const form = document.getElementById('reservationForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Réservation envoyée !', 'Nous vous confirmerons par téléphone sous 24h.');
    form.reset();
  });
}

// ── Toast ──
function showToast(title, msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('.toast-title').textContent = title;
  t.querySelector('.toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}

// ── Mobile nav toggle ──
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    if (!open) {
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'fixed';
      navLinks.style.top = '72px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(250,247,242,0.98)';
      navLinks.style.padding = '24px 32px 32px';
      navLinks.style.gap = '20px';
      navLinks.style.zIndex = '999';
      navLinks.style.borderBottom = '1px solid rgba(184,145,58,0.15)';
    }
  });
}

// ── Parallax hero ──
const heroBg = document.querySelector('.hero-image-overlay');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.35;
    heroBg.style.transform = `translateY(${y}px)`;
  }, { passive: true });
}
