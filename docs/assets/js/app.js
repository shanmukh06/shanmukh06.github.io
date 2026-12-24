const body = document.body;
const themeButton = document.querySelector('.theme-toggle');
let savedTheme;
try { savedTheme = localStorage.getItem('portfolio-theme'); } catch { /* Storage unavailable. */ }
if (savedTheme === 'light') body.classList.add('light');
themeButton?.addEventListener('click', () => { body.classList.toggle('light'); try { localStorage.setItem('portfolio-theme', body.classList.contains('light') ? 'light' : 'dark'); } catch { /* Theme still works. */ } themeButton.textContent = body.classList.contains('light') ? '☾' : '☀' });
if (themeButton) themeButton.textContent = body.classList.contains('light') ? '☾' : '☀';
const menu = document.querySelector('.main-nav');
const menuButton = document.querySelector('.menu-toggle');
const closeMenu = () => {
  menu?.classList.remove('open');
  body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
};
if (menuButton) {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.addEventListener('click', () => {
    const open = menu?.classList.toggle('open') ?? false;
    body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });
}
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMenu();
    menuButton?.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu();
});

document.querySelectorAll('[data-year]').forEach(year => { year.textContent = new Date().getFullYear(); });
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .08 });
  body.classList.add('motion-ready');
  document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
}
window.addEventListener('pageshow', () => body.classList.remove('leaving'));
document.querySelectorAll('a[href]').forEach(link => link.addEventListener('click', event => {
  const href = link.getAttribute('href');
  if (event.defaultPrevented || !href || !href.startsWith('/') || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank' || link.hasAttribute('download')) return;
  const destination = new URL(href, location.href);
  if (destination.pathname === location.pathname && destination.hash) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();
  body.classList.add('leaving');
  setTimeout(() => { location.href = href; }, 120);
}));
