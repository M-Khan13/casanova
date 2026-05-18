/* Casanova spec build — JS */

const revealEls = document.querySelectorAll(
  '.hero__title, .hero__sub, .hero__cta-row, .hero__stats, .story__title, .story__body, .menu__title, .menu-item, .paywall__inner, .parties__title, .parties__sub, .visit__title, .visit__address, .visit__contacts'
);
revealEls.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// smooth scroll with sticky nav offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.querySelector('.nav')?.offsetHeight || 80;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
