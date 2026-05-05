/* ============================================
   MERAKI BRUNCH HOUSE — SHARED JAVASCRIPT
   ============================================ */

// === NAV SCROLL EFFECT ===
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

// === ACTIVE NAV LINK ===
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// === MOBILE MENU ===
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-menu-close');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

if (mobileClose && mobileMenu) {
  mobileClose.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
}

if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// === FADE IN ON SCROLL ===
const fadeElements = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

fadeElements.forEach(el => observer.observe(el));

// === CURSOR EFFECT (subtle) ===
const cursor = document.createElement('div');
cursor.style.cssText = `
  position: fixed;
  width: 6px;
  height: 6px;
  background: #B8912A;
  border-radius: 50%;
  pointer-events: none;
  z-index: 99999;
  transition: transform 0.15s ease;
  mix-blend-mode: multiply;
`;
cursor.id = 'custom-cursor';
document.body.appendChild(cursor);

const cursorOuter = document.createElement('div');
cursorOuter.style.cssText = `
  position: fixed;
  width: 32px;
  height: 32px;
  border: 1px solid rgba(184, 145, 42, 0.4);
  border-radius: 50%;
  pointer-events: none;
  z-index: 99998;
  transition: all 0.3s ease;
`;
cursorOuter.id = 'custom-cursor-outer';
document.body.appendChild(cursorOuter);

let mouseX = 0, mouseY = 0;
let outerX = 0, outerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 3 + 'px';
  cursor.style.top = mouseY - 3 + 'px';
});

function animateCursor() {
  outerX += (mouseX - outerX) * 0.12;
  outerY += (mouseY - outerY) * 0.12;
  cursorOuter.style.left = outerX - 16 + 'px';
  cursorOuter.style.top = outerY - 16 + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2)';
    cursorOuter.style.transform = 'scale(1.5)';
    cursorOuter.style.borderColor = 'rgba(184, 145, 42, 0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    cursorOuter.style.transform = 'scale(1)';
    cursorOuter.style.borderColor = 'rgba(184, 145, 42, 0.4)';
  });
});

// Smooth parallax for elements with data-parallax
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  document.querySelectorAll('[data-parallax]').forEach(el => {
    const speed = parseFloat(el.dataset.parallax) || 0.3;
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
});
