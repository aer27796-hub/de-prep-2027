// бургер-меню (все страницы)
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  const setOpen = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}
