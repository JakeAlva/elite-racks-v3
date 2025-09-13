// Mobile drawer
const drawer = document.getElementById('drawer');
const btn = document.querySelector('.mobile-menu');
btn.addEventListener('click', () => {
  const open = drawer.style.display === 'flex';
  drawer.style.display = open ? 'none' : 'flex';
  drawer.setAttribute('aria-hidden', open ? 'true' : 'false');
});
document.querySelectorAll('.drawer a, .drawer .drawer-sublink').forEach(a => a.addEventListener('click', () => {
  drawer.style.display = 'none';
  drawer.setAttribute('aria-hidden', 'true');
}));

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// On-scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });
document.querySelectorAll('.aos').forEach(el => observer.observe(el));
