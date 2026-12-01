// Scroll reveal and the client count animation
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
    const n = e.target.querySelector('[data-count]');
    if (!n) return;
    const end = Number(n.dataset.count);
    let v = 0;
    n.textContent = v;
    const timer = setInterval(() => { n.textContent = ++v; if (v >= end) clearInterval(timer); }, 180);
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
