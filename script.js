// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');
if (toggle) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('show');
  });
}

// Active link on scroll
const links = document.querySelectorAll('.nav-list a[href^="#"]');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

function onScroll() {
  const pos = window.scrollY + 120;
  let current = links[0];
  sections.forEach((sec, i) => {
    if (sec.offsetTop <= pos) current = links[i];
  });
  links.forEach(a => a.classList.remove('active'));
  if (current) current.classList.add('active');
}
window.addEventListener('scroll', onScroll);

// Smooth focus year
document.getElementById('year').textContent = new Date().getFullYear();
