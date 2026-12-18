document.documentElement.classList.add('enhanced');

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');
const themeButton = document.querySelector('.theme-button');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
}

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

function applyTheme(theme) {
  const dark = theme === 'dark';
  document.body.classList.toggle('dark', dark);
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeButton.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
}

try {
  applyTheme(localStorage.getItem('portfolio-theme') || 'light');
} catch {
  applyTheme('light');
}

themeButton.addEventListener('click', () => {
  const theme = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(theme);
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // The theme still works for this visit when storage is unavailable.
  }
});

document.getElementById('year').textContent = String(new Date().getFullYear());

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const cards = document.querySelectorAll('.project, .expertise-grid article');
const scene = document.querySelector('.mascot-scene');

// Pointer effects are limited to devices with a precise pointing device.
function canAnimatePointer() {
  return finePointer.matches && !reducedMotion.matches;
}

cards.forEach(card => {
  card.addEventListener('pointermove', event => {
    if (!canAnimatePointer()) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty('--pointer-x', `${x * 100}%`);
    card.style.setProperty('--pointer-y', `${y * 100}%`);
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`);
  });
  card.addEventListener('pointerleave', () => {
    ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y'].forEach(name => card.style.removeProperty(name));
  });
});

scene.addEventListener('pointermove', event => {
  if (!canAnimatePointer()) return;
  const bounds = scene.getBoundingClientRect();
  scene.style.setProperty('--scene-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 14}px`);
  scene.style.setProperty('--scene-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`);
});
scene.addEventListener('pointerleave', () => {
  scene.style.removeProperty('--scene-x');
  scene.style.removeProperty('--scene-y');
});

// Only content below the initial viewport is hidden for a scroll reveal.
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      entry.target.classList.remove('awaiting-reveal');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.section-heading, .project, .expertise-grid article, .questions-grid article, .contact-inner').forEach((item, index) => {
    if (item.getBoundingClientRect().top > window.innerHeight) {
      item.style.setProperty('--reveal-delay', `${(index % 3) * 65}ms`);
      item.classList.add('awaiting-reveal');
      revealObserver.observe(item);
    }
  });
}

const progress = document.querySelector('.scroll-progress');
const sectionLinks = [...navigation.querySelectorAll('a')];
const sections = [...document.querySelectorAll('main section[id]')];
let scrollFrame = 0;

function updateScroll() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
  const current = sections.filter(section => section.getBoundingClientRect().top <= 120).at(-1);
  sectionLinks.forEach(link => {
    if (current && link.hash === `#${current.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  scrollFrame = 0;
}

window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
}, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();
