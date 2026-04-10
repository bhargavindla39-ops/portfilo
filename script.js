// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openMenu() {
  mobileMenu.classList.add('open');
  menuOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  menuOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

// Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 1px 20px rgba(2,70,46,0.08)';
    navbar.style.borderBottom = '1px solid rgba(2,70,46,0.06)';
  } else {
    navbar.style.boxShadow = 'none';
    navbar.style.borderBottom = 'none';
  }
});

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib) => {
        if (sib === entry.target) {
          setTimeout(() => {
            entry.target.classList.add('active');
          }, delay);
        }
        delay += 100;
      });
      setTimeout(() => {
        entry.target.classList.add('active');
      }, 150);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// Toast
function showToast(title, msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

document.getElementById('toastClose').addEventListener('click', () => {
  document.getElementById('toast').classList.remove('show');
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  showToast('Message Sent!', `Thanks ${name}, I'll get back to you soon!`);
  this.reset();
});

// Resume button
document.getElementById('resumeBtn').addEventListener('click', function() {
  showToast('Download Started', 'Your resume PDF is being downloaded.');
});
