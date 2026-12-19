const projects = [
  {
    id: 'odoo', name: 'Odoo CRM Automation', short: 'Odoo CRM', category: 'ERP / Automation',
    description: 'Custom Odoo CRM modules connect VoIP events and lead capture with sales workflows. Zapier automation reduced manual CRM operations by approximately 40%, and PostgreSQL query tuning reduced ERP response time by approximately 25%. Production source is private.',
    highlights: ['Connected Gupshup WhatsApp and web chatbots to Odoo APIs.', 'Configured HRM and Website modules for multi-company ERP environments.'],
    tags: ['Odoo', 'Python', 'PostgreSQL', 'Webhooks']
  },
  {
    id: 'banking', name: 'Banking API Integration', short: 'Banking APIs', category: 'Fintech / Integration',
    description: 'Integrated UK and Indian banking services into Laravel workflows, including webhook-based processing for thousands of transactions monthly. Client implementation details remain private.',
    highlights: ['Built transaction processing around bank API events.', 'Delivered backend integration work for financial workflows.'],
    tags: ['Laravel', 'PHP', 'REST APIs', 'Webhooks']
  },
  {
    id: 'rabbit', name: 'Rabbit Food Delivery', short: 'Rabbit Delivery', category: 'Freelance / Food delivery',
    description: 'A full-stack food delivery application with a Laravel backend, Flutter mobile app and API connectivity. I worked on the project as a freelancer.',
    highlights: ['Connected the mobile experience to Laravel REST APIs.', 'The Rabbit Karaikal website is also listed among my live freelance projects.'],
    tags: ['Laravel', 'Flutter', 'REST APIs'], link: 'https://rabbitfooddelivery.in/', linkLabel: 'Visit live site'
  },
  {
    id: 'city', name: 'Ramchand City Developers', short: 'Ramchand City', category: 'Freelance / Real estate',
    description: 'A real estate agency website for property developments in Trichy, with CRM and map integrations. Completed as a freelance collaboration with V Kode Infotech, Trichy.',
    highlights: ['Integrated CRM workflows for property enquiries.', 'Added map integration to the property website.'],
    tags: ['CRM integration', 'Maps', 'Web development'], link: 'https://ramchandcity.com/', linkLabel: 'Visit live site'
  },
  {
    id: 'logistics', name: 'LogisticsPro Backend', short: 'LogisticsPro', category: 'Logistics / Backend',
    description: 'Laravel backend services for logistics workflows, with database-backed business logic and SAP integration.',
    highlights: ['Organized logistics business logic in Laravel services.', 'Used MySQL for application data.'],
    tags: ['Laravel', 'PHP', 'MySQL', 'SAP'], link: 'https://github.com/ijazdcm/LogisticsProBackEnd', linkLabel: 'View repository'
  },
  {
    id: 'logger', name: 'Odoo API Request Logger', short: 'Odoo API Logger', category: 'Developer tooling',
    description: 'A Chrome extension for inspecting Odoo requests and responses, filtering traffic and exporting logs during integration work. Source is private.',
    highlights: ['Displayed request and response details in the browser.', 'Included filtering and log export for integration development.'],
    tags: ['JavaScript', 'Odoo', 'Chrome MV3']
  }
];

const cards = document.querySelector('#showcase-cards');
const showcaseOrder = [0, 2, 3, 4, 5, 1];
const dialog = document.querySelector('#project-dialog');
const pauseButton = document.querySelector('#pause');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let paused = reducedMotion.matches;
let interacting = false;
let focusWithin = false;
let timer;
let lastTrigger;

function showProject(project, trigger) {
  lastTrigger = trigger;
  document.querySelector('#dialog-image').src = 'assets/' + project.id + '.svg';
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-title').textContent = project.name;
  document.querySelector('#dialog-description').textContent = project.description;
  const highlights = document.querySelector('#dialog-highlights');
  highlights.replaceChildren(...project.highlights.map(highlight => {
    const item = document.createElement('li');
    item.textContent = highlight;
    return item;
  }));
  const tags = document.querySelector('#dialog-tags');
  tags.replaceChildren(...project.tags.map(tag => {
    const span = document.createElement('span');
    span.textContent = tag;
    return span;
  }));
  const linkArea = document.querySelector('#dialog-link');
  linkArea.replaceChildren();
  if (project.link) {
    const link = document.createElement('a');
    link.className = 'button dark-button';
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = project.linkLabel + ' ↗';
    linkArea.append(link);
  }
  dialog.showModal();
  stopTimer();
}

function renderShowcase() {
  cards.replaceChildren();
  for (const [offset, position] of [[-1, 'left'], [0, 'center'], [1, 'right']]) {
    const index = (current + offset + projects.length) % projects.length;
    const project = projects[showcaseOrder[index]];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'show-card ' + position;
    button.setAttribute('aria-label', 'View ' + project.name + ' details');
    button.innerHTML = '<img src="assets/' + project.id + '.svg" alt="">' +
      '<span class="art-label"><span>Ijaz.dev</span><span>0' + (showcaseOrder[index] + 1) + '</span></span>' +
      '<span class="art-foot"><span>' + project.short + '</span><span aria-hidden="true">↗</span></span>';
    button.addEventListener('click', () => showProject(project, button));
    cards.append(button);
  }
  document.querySelector('#showcase-label').textContent = projects[showcaseOrder[current]].short;
}

function stopTimer() {
  window.clearInterval(timer);
}
function startTimer() {
  stopTimer();
  if (!paused && !interacting && !focusWithin && !document.hidden && !dialog.open) {
    timer = window.setInterval(() => changeProject(1), 6500);
  }
}
function updatePause() {
  pauseButton.textContent = paused ? '▶' : 'Ⅱ';
  pauseButton.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
  pauseButton.setAttribute('aria-pressed', String(paused));
}
function changeProject(direction) {
  current = (current + direction + projects.length) % projects.length;
  renderShowcase();
  startTimer();
}

document.querySelectorAll('.project-card').forEach(button => {
  const project = projects.find(item => item.id === button.dataset.project);
  if (project) button.addEventListener('click', () => showProject(project, button));
});

document.querySelector('#prev').addEventListener('click', () => changeProject(-1));
document.querySelector('#next').addEventListener('click', () => changeProject(1));
pauseButton.addEventListener('click', () => {
  paused = !paused;
  updatePause();
  startTimer();
});
const showcase = document.querySelector('.showcase');
showcase.addEventListener('pointerenter', () => { interacting = true; stopTimer(); });
showcase.addEventListener('pointerleave', () => { interacting = false; startTimer(); });
showcase.addEventListener('focusin', () => { focusWithin = true; stopTimer(); });
showcase.addEventListener('focusout', event => {
  if (!showcase.contains(event.relatedTarget)) { focusWithin = false; startTimer(); }
});
document.addEventListener('visibilitychange', startTimer);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) paused = true;
  updatePause();
  startTimer();
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  startTimer();
});

const floatingNav = document.querySelector('.floating-nav');
const navLinks = [...floatingNav.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let scrollPending = false;
function updateNavigation() {
  const heroBottom = document.querySelector('.hero').getBoundingClientRect().bottom;
  floatingNav.hidden = heroBottom > 80;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top < window.innerHeight * .42) active = index;
  });
  navLinks.forEach((link, index) => {
    link.classList.toggle('active', index === active);
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollPending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollPending) {
    scrollPending = true;
    window.requestAnimationFrame(updateNavigation);
  }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
document.querySelector('#year').textContent = new Date().getFullYear();
renderShowcase();
updatePause();
updateNavigation();
startTimer();

// Configure the public WhatsApp number in index.html using international digits only.
const whatsappButton = document.querySelector('[data-whatsapp-number]');
const whatsappNumber = whatsappButton?.dataset.whatsappNumber.trim();
if (whatsappButton && /^[1-9]\d{7,14}$/.test(whatsappNumber)) {
  const link = document.createElement('a');
  link.className = whatsappButton.className;
  link.href = 'https://wa.me/' + whatsappNumber;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'Contact me on WhatsApp');
  link.innerHTML = whatsappButton.innerHTML;
  whatsappButton.replaceWith(link);
}
