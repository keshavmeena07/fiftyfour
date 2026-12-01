// Header state, mobile menu, active link, copy email, service preselect
(() => {
  const top = document.getElementById('top');
  const menu = top.querySelector('.menu');
  const links = [...document.querySelectorAll('#nav a')];
  const setOpen = open => { top.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
  menu.addEventListener('click', () => setOpen(!top.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // Smooth in-page scrolling (also works inside embedded previews)
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    setOpen(false);
    if (a.dataset.service) document.getElementById('service').value = a.dataset.service;
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (a.classList.contains('skip')) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
  }));

  const onScroll = () => {
    top.classList.toggle('scrolled', scrollY > 20);
    let current = 'home';
    links.forEach(l => { const s = document.getElementById(l.hash.slice(1)); if (s.getBoundingClientRect().top < 160) current = s.id; });
    links.forEach(l => l.hash === '#' + current ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch { b.textContent = 'Select the address to copy'; }
    setTimeout(() => { b.textContent = 'Copy email'; }, 2500);
  }));
})();
