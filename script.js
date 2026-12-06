// Leila's portfolio interactions
const root = document.documentElement;
root.classList.add('js-reveal');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const menuButton = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-link');
const themeButton = document.querySelector('.theme-toggle');
const backTop = document.querySelector('.back-top');
const siteHeader = document.querySelector('.site-header');
const progressBar = document.querySelector('.scroll-progress span');
const pageMoon = document.querySelector('.page-moon');
const cursorGlow = document.querySelector('.cursor-glow');

// Responsive navigation
menuButton?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// Theme switcher (remembered between visits)
function applyTheme(isLight) {
  document.body.classList.toggle('light-theme', isLight);
  if (themeButton) {
    themeButton.innerHTML = isLight ? '<span>☀</span>' : '<span class="moon">☾</span>';
    themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isLight ? '#f8f4f4' : '#090607');
}

try {
  if (localStorage.getItem('leila-theme') === 'light') applyTheme(true);
} catch (error) {
  /* storage unavailable — ignore */
}

themeButton?.addEventListener('click', () => {
  const isLight = !document.body.classList.contains('light-theme');
  applyTheme(isLight);
  try {
    localStorage.setItem('leila-theme', isLight ? 'light' : 'dark');
  } catch (error) {
    /* storage unavailable — ignore */
  }
});

// Twinkling starfield for the animated background
const starField = document.querySelector('.page-stars');
if (starField) {
  const starCount = window.innerWidth < 760 ? 46 : 90;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('span');
    const size = (Math.random() * 2 + 1).toFixed(1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.setProperty('--dur', `${(Math.random() * 3 + 2.5).toFixed(2)}s`);
    star.style.setProperty('--delay', `${(Math.random() * 5).toFixed(2)}s`);
    fragment.appendChild(star);
  }
  starField.appendChild(fragment);
}

// Background parallax: mouse moves the moon, scroll slides it slowly
if (pageMoon && !prefersReducedMotion) {
  window.addEventListener('pointermove', event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 22;
    const y = (event.clientY / window.innerHeight - 0.5) * 22;
    root.style.setProperty('--mx', x.toFixed(2));
    root.style.setProperty('--my', y.toFixed(2));
  }, { passive: true });
}

// Cursor spotlight
if (cursorGlow) {
  window.addEventListener('pointermove', event => {
    cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  }, { passive: true });
}

function bindProjectCardGlow(scope = document) {
  scope.querySelectorAll('.project-card').forEach(card => {
    if (card.dataset.glowBound === 'true') return;
    card.dataset.glowBound = 'true';
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--px', `${event.clientX - rect.left}px`);
      card.style.setProperty('--py', `${event.clientY - rect.top}px`);
    });
  });
}

// Projects: centralized config drives repository links and rendering.
const PROJECT_PREVIEWS = {
  calculator: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-calc"><div class="preview-calc-screen">128.4</div><div class="preview-calc-grid"><i></i><i></i><i></i><i class="accent"></i><i></i><i></i><i></i><i class="accent"></i></div></div></div>',
  weather: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-weather-body"><div class="preview-sun"></div><div class="preview-weather-lines"><i></i><i></i><i></i></div></div></div>',
  ecommerce: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-shop"><div class="preview-product"></div><div class="preview-product"></div><div class="preview-product tall"></div></div></div>',
  finance: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-finance-body"><div class="preview-chart-bars"><i></i><i></i><i></i><i></i></div><div class="preview-line"></div></div></div>',
  learning: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-learning-body"><div class="preview-video"></div><div class="preview-progress"><i></i></div></div></div>',
  travel: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-travel-body"><div class="preview-map"></div><div class="preview-pin"></div></div></div>',
  analytics: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-analytics-body"><div class="preview-donut"></div><div class="preview-graph"><i></i><i></i><i></i></div></div></div>',
  planning: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-planning-body"><div class="preview-tasks"><i></i><i></i><i></i></div><div class="preview-ai"></div></div></div>',
  agency: '<div class="preview-ui"><div class="preview-bar"><span></span><span></span><span></span></div><div class="preview-agency-body"><div class="preview-hero-block"></div><div class="preview-cols"><i></i><i></i><i></i></div></div></div>'
};

function escapeHTML(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function repoButtonMarkup(project) {
  const label = `GitHub repository for ${project.name}`;
  return `<a class="project-repo" href="${escapeHTML(project.repo)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(label)} in a new tab"><span class="repo-icon" aria-hidden="true">GH</span> GitHub <span class="repo-arrow" aria-hidden="true">↗</span></a>`;
}

function renderProjects() {
  const grid = document.querySelector('#project-grid');
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : null;
  if (!grid || !projects || !projects.length) return;

  grid.innerHTML = projects.map(project => {
    const features = Array.isArray(project.features) ? project.features : [];
    const stack = Array.isArray(project.stack) ? project.stack : [];
    const preview = PROJECT_PREVIEWS[project.preview] || PROJECT_PREVIEWS.agency;
    return `
      <article class="project-card reveal" data-project="${escapeHTML(project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">
        <div class="project-preview preview-${escapeHTML(project.preview || 'agency')}" aria-hidden="true">${preview}</div>
        <div class="project-body">
          <div class="project-top">
            <span class="project-number">${escapeHTML(project.number)}</span>
            <span class="project-type">${escapeHTML(project.subtitle || '')}</span>
          </div>
          <h3>${escapeHTML(project.name)}</h3>
          <p class="project-desc">${escapeHTML(project.description)}</p>
          <div class="project-features">
            <p class="project-label">Main Features</p>
            <ul>${features.map(feature => `<li>${escapeHTML(feature)}</li>`).join('')}</ul>
          </div>
          <div class="tech-list">${stack.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div>
          <div class="project-actions">${repoButtonMarkup(project)}</div>
        </div>
      </article>`;
  }).join('');

  bindProjectCardGlow(grid);
}

renderProjects();
bindProjectCardGlow(document);

// Scroll reveal animations (IntersectionObserver)
function initReveal(rootScope = document) {
  const elements = [...rootScope.querySelectorAll('.reveal:not(.reveal-ready)')];
  if (!elements.length) return;

  elements.forEach(el => el.classList.add('reveal-ready'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  // Subtle stagger for siblings entering around the same time.
  const groups = new Map();
  elements.forEach(el => {
    const parent = el.parentElement;
    if (!parent) return;
    const list = groups.get(parent) || [];
    list.push(el);
    groups.set(parent, list);
  });
  groups.forEach(list => {
    list.forEach((el, index) => {
      if (!el.style.getPropertyValue('--reveal-delay')) {
        el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 70}ms`);
      }
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  elements.forEach(el => observer.observe(el));
}

initReveal(document);

// Active navigation
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}

// Scroll progress, header shadow, parallax and back-to-top
function onScroll() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;

  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
  siteHeader?.classList.toggle('scrolled', scrollY > 20);
  backTop?.classList.toggle('visible', scrollY > 500);

  if (pageMoon && !prefersReducedMotion) {
    const shift = Math.min(scrollY * 0.05, 40);
    root.style.setProperty('--scroll-shift', `${shift.toFixed(1)}px`);
  }
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(() => {
      onScroll();
      scrollTicking = false;
    });
  }
}, { passive: true });
onScroll();

backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Keep the footer year current
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

console.log("Leila's Crimson Moon portfolio is ready.");
