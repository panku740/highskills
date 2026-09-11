const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const counters = document.querySelectorAll('.count');
const counterObserver = new IntersectionObserver((entries, currentObserver) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.floor(target * eased).toLocaleString()}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
    currentObserver.unobserve(counter);
  });
}, { threshold: 0.45 });

counters.forEach((counter) => counterObserver.observe(counter));

const formModal = document.querySelector('#enquiry-modal');
const formTriggers = document.querySelectorAll('.form-trigger');
const closeFormControls = document.querySelectorAll('[data-close-form]');

const closeEnquiryForm = () => {
  formModal.classList.remove('open');
  formModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

formTriggers.forEach((trigger) => trigger.addEventListener('click', () => {
  formModal.classList.add('open');
  formModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.querySelector('#visitor-name').focus();
}));

closeFormControls.forEach((control) => control.addEventListener('click', closeEnquiryForm));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && formModal.classList.contains('open')) closeEnquiryForm();
});

const enquiryForm = document.querySelector('#enquiry-form');
enquiryForm.addEventListener('submit', (event) => {
  if (window.location.protocol !== 'file:') return;
  event.preventDefault();
  const details = new FormData(enquiryForm);
  const subject = `Skills Crafter enquiry from ${details.get('name')}`;
  const body = [
    `Name: ${details.get('name')}`,
    `Email: ${details.get('email')}`,
    `Enquiring as: ${details.get('audience')}`,
    '',
    'Query:',
    details.get('query'),
  ].join('\n');
  window.location.href = `mailto:swatisingh6362@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
