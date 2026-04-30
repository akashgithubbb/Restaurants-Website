// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity = '0';
    spans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => s.removeAttribute('style'));
  }
});

function closeMobileMenu() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  hamburger.querySelectorAll('span').forEach(s => s.removeAttribute('style'));
}

// ── SCROLL FADE IN ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── RESERVATION FORM ──
function submitReservation() {
  const name = document.getElementById('resName').value.trim();
  const phone = document.getElementById('resPhone').value.trim();
  const date = document.getElementById('resDate').value;
  const guests = document.getElementById('resGuests').value;

  if (!name || !phone || !date || !guests) {
    showToast('⚠ Please fill in all required fields.', '#e8600a');
    return;
  }

  showToast('🎉 Reservation confirmed! See you soon, ' + name.split(' ')[0] + '!');

  // Clear fields
  document.getElementById('resName').value = '';
  document.getElementById('resPhone').value = '';
  document.getElementById('resDate').value = '';
  document.getElementById('resGuests').value = '';
  document.getElementById('resNote').value = '';
}

function addToast() { showToast('🍽 Added to your order!'); }

let toastTimer;
function showToast(msg, color) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  if (color) t.style.background = color;
  else t.style.background = 'var(--orange)';
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ── SET MIN DATE ──
const dateInput = document.getElementById('resDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);