/* NYC DSSG — Main JS */

// --- Nav scroll effect ---
const header = document.getElementById('site-header');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- Mobile nav toggle ---
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
// Close on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});
// Close on outside click
document.addEventListener('click', e => {
  if (!header.contains(e.target)) {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// --- Active nav link on scroll ---
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

// --- Toast notification ---
const toast = document.getElementById('form-toast');
let toastTimer;
function showToast(msg, type = 'success') {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className = `form-toast ${type} visible`;
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 4500);
}

// --- Form handling ---
function handleFormSubmit(form, successMsg) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.classList.remove('field-error');
      if (!field.value.trim()) {
        field.classList.add('field-error');
        field.style.borderColor = 'oklch(55% 0.22 20)';
        field.style.boxShadow = '0 0 0 3px oklch(55% 0.22 20 / 0.15)';
        valid = false;
      } else {
        field.style.borderColor = '';
        field.style.boxShadow = '';
      }
    });
    if (!valid) {
      showToast('Please fill in all required fields.', 'error');
      form.querySelector('[required]')?.focus();
      return;
    }
    // Simulate submit (replace with real endpoint)
    const btn = form.querySelector('[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      btn.textContent = originalText;
      btn.disabled = false;
      showToast(successMsg, 'success');
    }, 1200);
  });
}

const volunteerForm = document.getElementById('volunteer-form');
const meetingForm   = document.getElementById('meeting-form');
if (volunteerForm) handleFormSubmit(volunteerForm, 'Thanks! We\'ll be in touch within 5 business days.');
if (meetingForm)   handleFormSubmit(meetingForm,   'Request received! Expect a reply within 3 business days.');

// --- Scroll-reveal animation ---
const revealEls = document.querySelectorAll(
  '.service-card, .project-card, .focus-card, .process-step, .about-stat-card, .about-meetup-card'
);
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s`;
  revealObs.observe(el);
});
document.addEventListener('DOMContentLoaded', () => {
  // Trigger already-visible elements on load
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('revealed');
  });
});
// Apply revealed state
const style = document.createElement('style');
style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);
