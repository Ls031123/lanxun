document.addEventListener('DOMContentLoaded', () => {
  if (typeof Router !== 'undefined' && Router && typeof Router.init === 'function') {
    Router.init();
  }
  initScrollEffects();
  initBackToTop();
});

function initScrollEffects() {
  window.addEventListener('scroll', () => {
    const header = document.getElementById('site-header');
    if (header) {
      header.classList.toggle('scrolled', window.pageYOffset > 50);
    }
  }, { passive: true });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.pageYOffset > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
