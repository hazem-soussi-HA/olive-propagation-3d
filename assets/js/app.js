/* ============================================================
   Page shell — navigation, language, guide, varieties, calendar
   ============================================================ */
import {
  initI18n,
  getLang,
  setLang,
  t,
  tArray,
  formatNumber
} from './i18n/index.js';
import { initSimulation } from './simulation.js';

const state = {
  phase: 0,
  varietyFilter: 'all',
  month: new Date().getMonth(),
  lang: getLang()
};

let sim = null;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = value => String(value).replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

const VARIETY_REGIONS = [
  ['center', 'south'],
  ['north'],
  ['south'],
  ['north'],
  ['center'],
  ['north']
];
const VARIETY_USE = ['oil', 'oil', 'oil', 'table', 'oil', 'table'];
const MONTH_SEASONS = [
  'winter', 'winter', 'spring', 'spring', 'spring', 'summer',
  'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'
];
const GALLERY_IMAGES = [
  { src: 'ancient-olive-tree.jpg', w: 1440, h: 1920 },
  { src: 'harvest-culture.jpg', w: 1600, h: 1200 },
  { src: 'olive-oil-bread.jpg', w: 1600, h: 1600 },
  { src: 'olive-varieties.jpg', w: 1600, h: 1200 },
  { src: 'nursery-trees.jpg', w: 1600, h: 1200 },
  { src: 'hero-olive-grove.jpg', w: 1920, h: 1080 },
  { src: 'cutting-hands.jpg', w: 1600, h: 1067 },
  { src: 'nursery-rows.jpg', w: 1336, h: 1002 },
  { src: 'olive-branch.jpg', w: 1600, h: 1119 },
  { src: 'young-sapling.jpg', w: 1600, h: 2400 }
];

/* ---------- Guide ---------- */
function renderGuideRail() {
  const rail = $('#guideRail');
  if (!rail) return;
  const phases = tArray('guide.phases');
  rail.innerHTML = phases.map((phase, i) => `
    <button type="button" class="step-chip${i === state.phase ? ' active' : ''}${i < state.phase ? ' done' : ''}"
      data-phase="${i}" aria-pressed="${i === state.phase}">
      <span class="num">${esc(formatNumber(i + 1))}</span>
      <span>${esc(phase.name)}</span>
    </button>
  `).join('');
  $$('.step-chip', rail).forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.phase);
      state.phase = index;
      updateGuideUI(index);
      if (sim) sim.goToPhase(index);
    });
  });
}

function updateGuideUI(index) {
  const phases = tArray('guide.phases');
  const phase = phases[index] || phases[0];
  if (!phase) return;
  state.phase = index;

  $$('#guideRail .step-chip').forEach((chip, i) => {
    chip.classList.toggle('active', i === index);
    chip.classList.toggle('done', i < index);
    chip.setAttribute('aria-pressed', String(i === index));
  });

  const kicker = $('#stepKicker');
  const title = $('#stepTitle');
  const weeks = $('#stepWeeks');
  const desc = $('#stepDesc');
  const needs = $('#stepNeeds');
  const tip = $('#stepTip');
  const sceneLabel = $('#sceneStageLabel');

  if (kicker) kicker.textContent = `${t('guide.stepLabel')} ${formatNumber(index + 1)}`;
  if (title) title.textContent = phase.name;
  if (weeks) weeks.textContent = phase.weeks;
  if (desc) desc.textContent = phase.desc;
  if (needs) needs.innerHTML = (phase.needs || []).map(item => `<li>${esc(item)}</li>`).join('');
  if (tip) tip.textContent = phase.tip;
  if (sceneLabel) sceneLabel.textContent = t('guide.phaseOf', {
    n: formatNumber(index + 1),
    total: formatNumber(phases.length)
  });

  const prev = $('#prevStep');
  const next = $('#nextStep');
  if (prev) prev.disabled = index <= 0;
  if (next) next.disabled = index >= phases.length - 1;
}

/* ---------- Varieties ---------- */
function renderVarieties() {
  const grid = $('#varietyGrid');
  if (!grid) return;
  const items = tArray('varieties.items');
  const filtered = items.map((item, i) => ({ item, i })).filter(({ i }) => {
    if (state.varietyFilter === 'all') return true;
    return (VARIETY_REGIONS[i] || []).includes(state.varietyFilter);
  });

  grid.innerHTML = filtered.map(({ item, i }) => {
    const use = VARIETY_USE[i] || 'oil';
    const useLabel = use === 'table' ? t('varieties.useTable') : t('varieties.useOil');
    return `
      <article class="variety-card">
        <div class="variety-top">
          <div>
            <h3 class="variety-name">${esc(item.name)}</h3>
            <p class="variety-latin">${esc(item.latin)}</p>
          </div>
          <span class="badge badge--${use}">${esc(useLabel)}</span>
        </div>
        <p class="variety-desc">${esc(item.desc)}</p>
        <div class="traits">${(item.traits || []).map(trait => `<span class="trait">${esc(trait)}</span>`).join('')}</div>
        <p class="variety-best"><strong>${esc(item.region)}</strong> · ${esc(item.best)}</p>
      </article>
    `;
  }).join('');

  $$('#varietyFilters .filter-btn').forEach(button => {
    const active = button.dataset.filter === state.varietyFilter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

/* ---------- Calendar ---------- */
function renderCalendar() {
  const strip = $('#monthStrip');
  const panel = $('#calendarPanel');
  if (!strip || !panel) return;
  const months = tArray('calendar.months');
  if (!months.length) return;
  const current = new Date().getMonth();
  state.month = Math.min(Math.max(state.month, 0), months.length - 1);

  strip.innerHTML = months.map((month, i) => `
    <button type="button" class="month-btn${i === state.month ? ' active' : ''}${i === current ? ' current' : ''}"
      data-month="${i}" aria-pressed="${i === state.month}" title="${esc(month.name)}">${esc(month.name)}</button>
  `).join('');

  const month = months[state.month];
  const seasonKey = `calendar.season${MONTH_SEASONS[state.month].charAt(0).toUpperCase()}${MONTH_SEASONS[state.month].slice(1)}`;
  panel.innerHTML = `
    <div class="calendar-month">
      <span class="season">${esc(t(seasonKey))}</span>
      <h3>${esc(month.name)}</h3>
      ${state.month === current ? `<p class="current-label">${esc(t('calendar.current'))}</p>` : ''}
      <p class="calendar-tip"><strong>${esc(t('calendar.tipLabel'))}</strong>${esc(month.tip)}</p>
    </div>
    <div class="calendar-tasks">
      <h4>${esc(t('calendar.tasksLabel'))}</h4>
      <ul class="task-list">${(month.tasks || []).map(task => `<li>${esc(task)}</li>`).join('')}</ul>
    </div>
  `;

  $$('#monthStrip .month-btn').forEach(button => {
    button.addEventListener('click', () => {
      state.month = Number(button.dataset.month);
      renderCalendar();
    });
  });
}

/* ---------- Field advice ---------- */
function renderFaq() {
  const grid = $('#faqGrid');
  if (!grid) return;
  const items = tArray('advice.items');
  grid.innerHTML = items.map(item => `
    <details class="faq-item">
      <summary>${esc(item.q)}</summary>
      <div class="faq-body">
        <h4>${esc(t('advice.symptomsLabel'))}</h4>
        <p>${esc(item.symptoms)}</p>
        <h4>${esc(t('advice.actionsLabel'))}</h4>
        <ul>${(item.actions || []).map(action => `<li>${esc(action)}</li>`).join('')}</ul>
      </div>
    </details>
  `).join('');
}

/* ---------- Culture ---------- */
function renderGallery() {
  const gallery = $('#cultureGallery');
  if (!gallery) return;
  const items = tArray('culture.gallery');
  gallery.innerHTML = items.map((item, i) => {
    const image = GALLERY_IMAGES[i];
    if (!image) return '';
    return `
      <figure>
        <img src="assets/img/${image.src}" alt="${esc(item.alt)}" width="${image.w}" height="${image.h}" loading="lazy">
        <figcaption>${esc(item.caption)}</figcaption>
      </figure>
    `;
  }).join('');
}

function renderCredits() {
  const list = $('#creditsList');
  if (!list) return;
  const credits = tArray('credits');
  list.innerHTML = credits.map(item => `
    <li>
      <a href="${esc(item.url)}" target="_blank" rel="noopener">${esc(item.title)}</a>
      — ${esc(item.author)} · ${esc(item.license)}
    </li>
  `).join('');
}

/* ---------- Language ---------- */
function updateLangButtons() {
  $$('.lang-switch button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === state.lang));
  });
}

function renderAll() {
  renderGuideRail();
  updateGuideUI(state.phase);
  renderVarieties();
  renderCalendar();
  renderFaq();
  renderGallery();
  renderCredits();
  updateLangButtons();
}

/* ---------- Navigation ---------- */
function initNavigation() {
  const header = $('#siteHeader');
  const toggle = $('#menuToggle');
  const nav = $('#mainNav');
  if (!header || !toggle || !nav) return;

  const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', t(open ? 'nav.menuClose' : 'nav.menuOpen'));
    const use = toggle.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
  };

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(link => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('click', event => {
    if (!nav.classList.contains('open')) return;
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('a[href^="#"]', nav);
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
}

/* ---------- Reveal ---------- */
function initReveal() {
  const items = $$('.reveal');
  if (!items.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(item => observer.observe(item));
}

/* ---------- Guide navigation ---------- */
function initGuideNav() {
  const prev = $('#prevStep');
  const next = $('#nextStep');
  const phases = tArray('guide.phases');
  if (prev) {
    prev.addEventListener('click', () => {
      const index = Math.max(0, state.phase - 1);
      state.phase = index;
      updateGuideUI(index);
      if (sim) sim.goToPhase(index);
    });
  }
  if (next) {
    next.addEventListener('click', () => {
      const index = Math.min(phases.length - 1, state.phase + 1);
      state.phase = index;
      updateGuideUI(index);
      if (sim) sim.goToPhase(index);
    });
  }
}

/* ---------- Variety filters ---------- */
function initVarietyFilters() {
  $$('#varietyFilters .filter-btn').forEach(button => {
    button.addEventListener('click', () => {
      state.varietyFilter = button.dataset.filter || 'all';
      renderVarieties();
    });
  });
}

/* ---------- Start ---------- */
function start() {
  initI18n();
  state.lang = getLang();
  renderAll();
  initNavigation();
  initReveal();
  initGuideNav();
  initVarietyFilters();

  try {
    sim = initSimulation({
      onPhaseChange(index) {
        if (index === state.phase) {
          updateGuideUI(index);
          return;
        }
        state.phase = index;
        updateGuideUI(index);
      }
    });
  } catch (error) {
    console.warn('Interactive scene unavailable:', error);
    const stage = $('#stage');
    if (stage) {
      stage.insertAdjacentHTML('beforeend', `<p style="position:absolute;inset:auto 16px 16px;color:#3c4a2a;font-size:.8rem">${esc(t('guide.sceneHint'))}</p>`);
    }
  }

  $$('.lang-switch button').forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      if (!lang || lang === state.lang) return;
      state.lang = lang;
      setLang(lang);
    });
  });

  document.addEventListener('langchange', event => {
    state.lang = event.detail.lang;
    renderAll();
    if (sim) sim.setLanguage(state.lang);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
