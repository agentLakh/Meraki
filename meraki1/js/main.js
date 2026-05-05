// ===== MERAKI BRUNCH HOUSE — JS =====

// NAV SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// MOBILE MENU
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// MENU TABS
function showCategory(id) {
  document.querySelectorAll('.menu-category').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.target.classList.add('active');
}

// GUESTS PICKER
let guests = 2;
function changeGuests(delta) {
  guests = Math.max(1, Math.min(20, guests + delta));
  document.getElementById('guestCount').textContent = guests;
}

// RESERVATION FORM
function handleReservation(e) {
  e.preventDefault();
  document.querySelector('.res-form').style.display = 'none';
  document.getElementById('resSuccess').style.display = 'block';
}

function resetForm() {
  document.querySelector('.res-form').style.display = 'block';
  document.querySelector('.res-form').reset();
  guests = 2;
  document.getElementById('guestCount').textContent = '2';
  document.getElementById('resSuccess').style.display = 'none';
}

// SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.menu-card, .value-item, .info-block, .amb-img').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

// SET MIN DATE FOR RESERVATION
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

// CLOSE MOBILE MENU ON OUTSIDE CLICK
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  if (menu.classList.contains('open') && !navbar.contains(e.target)) {
    menu.classList.remove('open');
  }
});
