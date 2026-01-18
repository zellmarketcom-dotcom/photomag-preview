(function(){
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  const year = document.getElementById('year');
  const contactForm = document.getElementById('contact');
  const formNote = document.getElementById('formNote');

  // Year
  if (year) year.textContent = String(new Date().getFullYear());

  // Theme
  const saved = localStorage.getItem('pm_theme');
  if (saved === 'light') root.setAttribute('data-theme','light');
  themeBtn?.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem('pm_theme','dark');
    } else {
      root.setAttribute('data-theme','light');
      localStorage.setItem('pm_theme','light');
    }
  });

  // Mobile menu
  burger?.addEventListener('click', () => {
    const isOpen = mobileNav.style.display === 'block';
    mobileNav.style.display = isOpen ? 'none' : 'block';
    mobileNav.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
  });

  // Gallery filters
  const filters = document.querySelectorAll('.filter');
  const shots = document.querySelectorAll('.shot');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const tag = btn.getAttribute('data-filter');

      shots.forEach(card => {
        const ctag = card.getAttribute('data-tag');
        const show = (tag === 'all' || tag === ctag);
        card.style.display = show ? 'block' : 'none';
      });
    });
  });

  // Image fallback (prevents broken-image icons)
  const fallback = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='700'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
    "<stop offset='0' stop-color='#0f1a2f'/>" +
    "<stop offset='1' stop-color='#0b1220'/>" +
    "</linearGradient></defs>" +
    "<rect width='100%' height='100%' fill='url(#g)'/>" +
    "<g fill='rgba(255,255,255,.75)' font-family='Inter,Arial,sans-serif'>" +
    "<text x='60' y='110' font-size='42' font-weight='700'>PhotoMag</text>" +
    "<text x='60' y='170' font-size='20'>Image placeholder</text>" +
    "</g>" +
    "</svg>"
  );

  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = fallback;
    });
  });

  // Contact form (demo)
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formNote) {
      formNote.textContent = 'Demo template: form submission is disabled. Connect your backend/email service.';
    }
  });
})();
