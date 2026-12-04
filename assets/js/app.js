/* ============================================================
   Ardi — أرضي · platform application
   Hash routing, farm profile, setup wizard and personalised views
   ============================================================ */
import {
  initI18n, t, pick, setLang, getLang, formatNumber
} from './i18n/index.js';
import {
  buildPlan, normalizeProfile
} from './plan.js';
import { SPECIES_LIST, getSpecies, getVariety } from './data/species/index.js';
import {
  REGIONS, SOILS, IRRIGATIONS, METHODS, MONTH_SEASONS
} from './data/reference.js';

const PROFILE_KEY = 'ardi.profile.v1';
const TASKS_KEY = 'ardi.tasks.v1';

const app = document.getElementById('app');
const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const farmChip = document.getElementById('farm-chip');
const farmChipLabel = document.getElementById('farm-chip-label');
const toastEl = document.getElementById('toast');

let profile = loadProfile();
let plan = profile ? buildPlan(profile) : null;
let taskState = loadTasks();
let wizard = null;
let lastRoute = null;
let currentSim = null;
let simToken = 0;
let toastTimer = null;
let taskFilter = { status: 'pending', month: 'all', cat: 'all' };

/* ---------- storage ---------- */
function loadProfile() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return null;
    return normalizeProfile(raw);
  } catch {
    return null;
  }
}

function saveProfile(data) {
  profile = normalizeProfile(data);
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch { /* ignore */ }
  plan = buildPlan(profile);
  ensureTaskState();
}

function loadTasks() {
  try {
    const raw = JSON.parse(localStorage.getItem(TASKS_KEY) || 'null');
    if (raw && typeof raw === 'object' && raw.done && typeof raw.done === 'object') {
      return { key: String(raw.key || ''), done: raw.done };
    }
  } catch { /* ignore */ }
  return { key: '', done: {} };
}

function saveTasks() {
  try { localStorage.setItem(TASKS_KEY, JSON.stringify(taskState)); } catch { /* ignore */ }
}

function planTaskKey(p) {
  return [p.treeId, p.varietyId, p.plantingDate, p.treeCount].join('|');
}

function ensureTaskState() {
  if (!plan) return;
  const key = planTaskKey(plan.profile);
  if (taskState.key !== key) {
    taskState = { key, done: {} };
    saveTasks();
  }
}

function isDone(id) { return !!taskState.done[id]; }

function toggleTask(id) {
  if (!id) return;
  if (taskState.done[id]) delete taskState.done[id];
  else taskState.done[id] = true;
  saveTasks();
  updateProgressUI();
}

function doneCount() {
  if (!plan) return 0;
  return plan.tasks.reduce((n, task) => n + (isDone(task.id) ? 1 : 0), 0);
}

/* ---------- helpers ---------- */
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const icon = (name, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

function fmt(value, options = {}) {
  return formatNumber(value, options);
}

function pct(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function scoreKey(score) {
  if (score >= 80) return 'excellent';
  if (score >= 65) return 'good';
  if (score >= 50) return 'fair';
  return 'poor';
}

function scoreLabel(key) {
  return t(`common.scores.${key}`);
}

function monthName(index) {
  const list = t('common.monthsList');
  return Array.isArray(list) ? (list[index] || '') : '';
}

function seasonLabel(season) {
  return t(`common.seasons.${season}`);
}

function currentMonthIndex() {
  return new Date().getMonth();
}

function currentSeason() {
  return MONTH_SEASONS[currentMonthIndex()];
}

function currentYearMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function monthYearLabel(value) {
  const [year, month] = String(value || '').split('-').map(Number);
  if (!year || !month) return '';
  return `${monthName(month - 1)} ${year}`;
}

function catTag(cat) {
  return `<span class="cat-tag cat-${esc(cat)}">${esc(t(`common.categories.${cat}`) || cat)}</span>`;
}

function ageLabel(p) {
  if (p.planned) return t('dashboard.plannedFor', { date: monthYearLabel(p.profile.plantingDate) });
  const years = p.ageYears;
  if (years < 1) {
    const months = Math.max(1, Math.round(years * 12));
    return t('dashboard.ageMonths', { n: fmt(months) });
  }
  return t('dashboard.ageYears', { n: fmt(Math.round(years * 10) / 10) });
}

function warningText(key) {
  return t(`setup.warning${key.charAt(0).toUpperCase()}${key.slice(1)}`);
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
}

/* ---------- chrome ---------- */
function updateChrome() {
  const lang = getLang();
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  });

  if (farmChip && farmChipLabel) {
    const hasFarm = !!profile;
    farmChip.classList.toggle('is-empty', !hasFarm);
    farmChip.href = hasFarm ? '#/dashboard' : '#/setup';
    farmChipLabel.textContent = hasFarm
      ? (profile.farmName || t('nav.myFarm'))
      : t('nav.setup');
    farmChip.title = hasFarm ? t('nav.myFarm') : t('nav.setup');
  }

  if (menuToggle) {
    const expanded = header.classList.contains('menu-open');
    menuToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', expanded ? t('nav.menuClose') : t('nav.menuOpen'));
  }

  const { route } = parseRoute();
  const active = route === 'library' ? 'library' : route;
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { route: parts[0] || 'home', param: parts[1] || null };
}

/* ---------- router ---------- */
const VIEWS = {
  home: renderHome,
  setup: renderSetup,
  dashboard: renderDashboard,
  simulation: renderSimulation,
  calendar: renderCalendar,
  tasks: renderTasks,
  guidance: renderGuidance,
  library: renderLibrary,
  about: renderAbout
};

function render() {
  const { route, param } = parseRoute();
  const view = VIEWS[route] || renderHome;
  const isSetupRoute = route === 'setup';
  if (isSetupRoute && lastRoute !== 'setup') wizard = null;
  if (!isSetupRoute) wizard = null;

  if (currentSim && route !== 'simulation') {
    currentSim.dispose?.();
    currentSim = null;
  }
  simToken += 1;

  app.innerHTML = '';
  app.className = 'app-shell';
  view(param);
  lastRoute = route;
  updateChrome();
  if (route === 'home' || route === 'library' || route === 'about') {
    app.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.animationDelay = `${Math.min(i * 40, 240)}ms`;
    });
  }
}

window.addEventListener('hashchange', () => {
  if (header.classList.contains('menu-open')) header.classList.remove('menu-open');
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
});

/* ---------- shared fragments ---------- */
function pageHead(eyebrow, title, lead, actions = '') {
  return `
    <div class="page-head">
      <div class="page-head-row">
        <div>
          <span class="eyebrow">${esc(eyebrow)}</span>
          <h1 class="display-title">${esc(title)}</h1>
          <p class="lead">${esc(lead)}</p>
        </div>
        ${actions ? `<div class="page-head-actions">${actions}</div>` : ''}
      </div>
    </div>`;
}

function emptyState({ iconName = 'sprout', title, lead, cta, href = '#/setup' }) {
  return `
    <div class="empty-state reveal">
      <div class="empty-icon">${icon(iconName)}</div>
      <h2>${esc(title)}</h2>
      <p>${esc(lead)}</p>
      <a class="btn btn-primary" href="${href}">${icon('plus')}${esc(cta)}</a>
    </div>`;
}

function scorePill(planValue) {
  const key = planValue.suitabilityKey;
  return `<span class="score-pill"><span class="score-dot ${key}"></span>${esc(scoreLabel(key))} · ${fmt(planValue.suitability)}/100</span>`;
}

/* ============================================================
   HOME
   ============================================================ */
function renderHome() {
  const profileBand = profile ? `
    <div class="note-band reveal" style="margin-bottom:8px">
      <span class="note-icon">${icon('tree')}</span>
      <div style="flex:1">
        <h3>${esc(t('home.profileTitle'))}</h3>
        <p>${esc(profile.farmName || t('nav.myFarm'))} — ${esc(t('home.profileLead'))}</p>
      </div>
      <a class="btn btn-primary btn-sm" href="#/dashboard">${esc(t('home.profileCta'))}${icon('arrow')}</a>
    </div>` : '';

  const trees = SPECIES_LIST.map((s, i) => `
    <a class="tree-card reveal" href="#/library/${s.id}" style="animation-delay:${i * 45}ms">
      <div class="tree-thumb">
        <img src="${esc(s.image)}" alt="${esc(pick(s.name))}" loading="lazy">
        <span class="tree-badge">${esc(t('common.uses.' + s.uses[0]))}</span>
        <span class="tree-latin">${esc(s.latin)}</span>
      </div>
      <div class="tree-body">
        <h3>${esc(pick(s.name))}</h3>
        <p>${esc(pick(s.tagline))}</p>
        <div class="tree-tags">
          ${s.traits.slice(0, 2).map(tr => `<span class="tag">${esc(pick(tr))}</span>`).join('')}
        </div>
        <span class="link-arrow">${esc(t('common.details'))}${icon('arrow')}</span>
      </div>
    </a>`).join('');

  app.innerHTML = `
    ${profileBand}
    <section class="home-hero">
      <div class="hero-copy reveal">
        <span class="eyebrow">${esc(t('home.eyebrow'))}</span>
        <h1 class="display-title">${esc(t('home.titleLine1'))}<br>${esc(t('home.titleLine2'))}</h1>
        <p class="lead">${esc(t('home.lead'))}</p>
        <div class="hero-ctas">
          <a class="btn btn-primary" href="${profile ? '#/dashboard' : '#/setup'}">
            ${icon(profile ? 'chart' : 'sprout')}${esc(profile ? t('home.profileCta') : t('home.ctaPrimary'))}
          </a>
          <a class="btn btn-secondary" href="#/library">${icon('book')}${esc(t('home.ctaSecondary'))}</a>
        </div>
        <div class="hero-proof">
          <span class="avatars"><span>${icon('leaf')}</span><span>${icon('drop')}</span><span>${icon('sun')}</span></span>
          <span>${esc(t('home.featuresLead'))}</span>
        </div>
      </div>
      <div class="hero-visual reveal">
        <div class="hero-photo">
          <img src="assets/img/hero-olive-grove.jpg" alt="${esc(t('home.photoAlt'))}" fetchpriority="high">
          <div class="hero-photo-caption">
            <div><strong>${esc(t('common.brand'))}</strong><br><span>${esc(t('common.tagline'))}</span></div>
            <span>${esc(t('common.signature'))}</span>
          </div>
        </div>
        <div class="hero-float one">
          <span class="hero-float-icon">${icon('tree')}</span>
          <div><strong>${esc(t('home.statSpecies'))}</strong><span>${esc(t('home.treesTitle').split('،')[0].split(',')[0])}</span></div>
        </div>
        <div class="hero-float two">
          <span class="hero-float-icon">${icon('drop')}</span>
          <div><strong>${esc(t('home.statPlan'))}</strong><span>${esc(t('nav.guidance'))}</span></div>
        </div>
      </div>
    </section>

    <section class="reveal">
      <div class="hero-stats">
        <div class="hero-stat"><strong>6</strong><span>${esc(t('home.statSpecies'))}</span></div>
        <div class="hero-stat"><strong>6</strong><span>${esc(t('home.statStages'))}</span></div>
        <div class="hero-stat"><strong>10</strong><span>${esc(t('home.statRegions'))}</span></div>
        <div class="hero-stat"><strong>100%</strong><span>${esc(t('footer.privacy'))}</span></div>
      </div>
    </section>

    <section class="section">
      <div class="section-head center reveal">
        <span class="eyebrow">${esc(t('nav.dashboard'))}</span>
        <h2 class="display-title">${esc(t('home.featuresTitle'))}</h2>
        <p class="lead">${esc(t('home.featuresLead'))}</p>
      </div>
      <div class="grid grid-3">
        <article class="card feature-card reveal">
          <div class="feature-icon">${icon('tree')}</div>
          <h3>${esc(t('home.feature1Title'))}</h3>
          <p>${esc(t('home.feature1Desc'))}</p>
        </article>
        <article class="card feature-card reveal">
          <div class="feature-icon terra">${icon('calendar')}</div>
          <h3>${esc(t('home.feature2Title'))}</h3>
          <p>${esc(t('home.feature2Desc'))}</p>
        </article>
        <article class="card feature-card reveal">
          <div class="feature-icon gold">${icon('drop')}</div>
          <h3>${esc(t('home.feature3Title'))}</h3>
          <p>${esc(t('home.feature3Desc'))}</p>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="section-head reveal" style="display:flex;align-items:flex-end;justify-content:space-between;gap:20px;max-width:none">
        <div>
          <span class="eyebrow">${esc(t('nav.library'))}</span>
          <h2 class="display-title">${esc(t('home.treesTitle'))}</h2>
          <p class="lead">${esc(t('home.treesLead'))}</p>
        </div>
        <a class="btn btn-secondary" href="#/library">${esc(t('home.treesCta'))}${icon('arrow')}</a>
      </div>
      <div class="tree-grid">${trees}</div>
    </section>

    <section class="section">
      <div class="section-head center reveal">
        <span class="eyebrow">${esc(t('nav.about'))}</span>
        <h2 class="display-title">${esc(t('home.howTitle'))}</h2>
        <p class="lead">${esc(t('home.howLead'))}</p>
      </div>
      <div class="steps">
        <div class="step reveal"><span class="step-num">1</span><h3>${esc(t('home.how1Title'))}</h3><p>${esc(t('home.how1Desc'))}</p></div>
        <div class="step reveal"><span class="step-num">2</span><h3>${esc(t('home.how2Title'))}</h3><p>${esc(t('home.how2Desc'))}</p></div>
        <div class="step reveal"><span class="step-num">3</span><h3>${esc(t('home.how3Title'))}</h3><p>${esc(t('home.how3Desc'))}</p></div>
      </div>
    </section>

    <section class="section-tight reveal">
      <div class="note-band">
        <span class="note-icon">${icon('info')}</span>
        <div>
          <h3>${esc(t('home.noteTitle'))}</h3>
          <p>${esc(t('home.noteText'))}</p>
        </div>
      </div>
    </section>

    <section class="section-tight reveal">
      <div class="cta-band">
        <div>
          <h2 class="display-title">${esc(profile ? t('home.profileTitle') : t('home.ctaPrimary'))}</h2>
          <p>${esc(profile ? t('home.profileLead') : t('home.lead'))}</p>
        </div>
        <a class="btn btn-secondary" href="${profile ? '#/dashboard' : '#/setup'}">
          ${icon(profile ? 'chart' : 'sprout')}${esc(profile ? t('home.profileCta') : t('home.ctaPrimary'))}
        </a>
      </div>
    </section>`;
}

/* ============================================================
   SETUP WIZARD
   ============================================================ */
function defaultDraft() {
  const species = getSpecies('olive');
  return {
    farmName: '',
    treeId: species.id,
    varietyId: species.varieties[0].id,
    regionId: 'capbon',
    soilId: 'loam',
    irrigationId: 'drip',
    methodId: species.defaultMethod,
    plantingDate: currentYearMonth(),
    treeCount: 20,
    area: 1
  };
}

function ensureWizard(preselect) {
  if (!wizard) {
    wizard = {
      step: 1,
      draft: profile ? { ...profile } : defaultDraft()
    };
    if (preselect && getSpecies(preselect).id === preselect) {
      const species = getSpecies(preselect);
      wizard.draft.treeId = species.id;
      wizard.draft.varietyId = species.varieties[0].id;
      wizard.draft.methodId = species.defaultMethod;
    }
  }
}

function wizardSteps(current) {
  const labels = [t('setup.step1'), t('setup.step2'), t('setup.step3')];
  return `<div class="wizard-steps">
    ${labels.map((label, i) => {
      const num = i + 1;
      const cls = current === num ? 'active' : current > num ? 'done' : '';
      return `${i ? '<span class="wizard-line"></span>' : ''}
        <div class="wizard-step ${cls}">
          <i>${current > num ? '✓' : num}</i>
          <span>${esc(label)}</span>
        </div>`;
    }).join('')}
  </div>`;
}

function previewMarkup(p) {
  const key = p.suitabilityKey;
  const season = currentSeason();
  return `
    <div class="preview-score">
      <div class="growth-ring" style="--value:${p.suitability}">
        <div><strong>${fmt(p.suitability)}</strong><span>/100</span></div>
      </div>
      <div>
        <h4>${esc(scoreLabel(key))}</h4>
        <p>${esc(pick(p.species.name))} · ${esc(pick(p.region.name))}</p>
      </div>
    </div>
    <div class="preview-list">
      <div><span>${esc(t('setup.estimatedWater'))}</span><strong>${fmt(p.water[season])} ${esc(t('common.liter'))} / ${esc(t('common.perWeek'))}</strong></div>
      <div><span>${esc(t('setup.timeline'))}</span><strong>${fmt(p.timelineYears)} ${esc(t('common.years'))}</strong></div>
      <div><span>${esc(t('setup.firstHarvest'))}</span><strong>${esc(t('dashboard.ageYears', { n: fmt(p.firstHarvest) }))}</strong></div>
      <div><span>${esc(t('guidance.densityTitle'))}</span><strong>${esc(t('setup.densityHint', { n: fmt(p.density) }))}</strong></div>
    </div>
    ${p.warnings.length ? `<div class="warn-list">
      ${p.warnings.slice(0, 2).map(w => `<div class="warn-item">${icon('warning')}<span>${esc(warningText(w))}</span></div>`).join('')}
    </div>` : ''}`;
}

function setupChoice(type, value, title, subtitle, opts = {}) {
  const selected = String(wizard.draft[type]) === String(value);
  return `
    <button type="button" class="choice-card ${opts.tree ? 'tree-choice' : ''} ${selected ? 'is-selected' : ''}"
      data-choice="${esc(type)}" data-value="${esc(value)}" aria-pressed="${selected}">
      ${opts.tree ? `<span class="tree-choice-img"><img src="${esc(opts.image)}" alt="${esc(title)}" loading="lazy"></span>` : ''}
      ${!opts.tree && opts.iconName ? `<span class="choice-icon">${icon(opts.iconName)}</span>` : ''}
      <span class="choice-text ${opts.tree ? 'tree-choice-body' : ''}">
        <strong>${esc(title)}</strong>
        ${subtitle ? `<small>${esc(subtitle)}</small>` : ''}
      </span>
      <span class="choice-check">${icon('check')}</span>
    </button>`;
}

function renderSetup(param) {
  ensureWizard(param);
  const draft = wizard.draft;
  const species = getSpecies(draft.treeId);
  const variety = getVariety(species, draft.varietyId);
  draft.varietyId = variety.id;
  const p = buildPlan(draft);

  const treeChoices = SPECIES_LIST.map(s => setupChoice('treeId', s.id, pick(s.name), s.latin, {
    tree: true, image: s.image
  })).join('');

  const varietyChoices = species.varieties.map(v => `
    <button type="button" class="choice-card variety-card ${draft.varietyId === v.id ? 'is-selected' : ''}"
      data-choice="varietyId" data-value="${esc(v.id)}" aria-pressed="${draft.varietyId === v.id}">
      <span class="choice-text">
        <strong>${esc(pick(v.name))}</strong>
        <small>${esc(pick(v.note))}</small>
        <span class="tag ${v.region === 'south' ? 'terra' : 'neutral'}">${esc(t('common.uses.' + v.use))}</span>
      </span>
      <span class="choice-check">${icon('check')}</span>
    </button>`).join('');

  const regionChoices = Object.values(REGIONS).map(r => `
    <button type="button" class="region-chip ${draft.regionId === r.id ? 'is-selected' : ''}"
      data-choice="regionId" data-value="${esc(r.id)}" aria-pressed="${draft.regionId === r.id}">
      ${esc(pick(r.name))}
    </button>`).join('');

  const soilChoices = Object.values(SOILS).map(s => setupChoice('soilId', s.id, pick(s.name), pick(s.note), {
    iconName: 'layers'
  })).join('');

  const irrigationChoices = Object.values(IRRIGATIONS).map(s => setupChoice('irrigationId', s.id, pick(s.name), pick(s.note), {
    iconName: 'drop'
  })).join('');

  const methodChoices = Object.values(METHODS).map(m => {
    const rec = species.methods.includes(m.id);
    return `
      <button type="button" class="choice-card ${draft.methodId === m.id ? 'is-selected' : ''}"
        data-choice="methodId" data-value="${esc(m.id)}" aria-pressed="${draft.methodId === m.id}">
        <span class="choice-icon">${icon('sprout')}</span>
        <span class="choice-text">
          <strong>${esc(pick(m.name))} ${rec ? `<span class="tag" style="margin-inline-start:4px">${esc(t('setup.recommended'))}</span>` : ''}</strong>
          <small>${esc(pick(m.note))}</small>
        </span>
        <span class="choice-check">${icon('check')}</span>
      </button>`;
  }).join('');

  const region = REGIONS[draft.regionId] || REGIONS.capbon;
  const summaryRows = [
    [t('setup.summaryTree'), pick(species.name)],
    [t('setup.summaryVariety'), pick(variety.name)],
    [t('setup.summaryRegion'), pick(region.name)],
    [t('setup.summarySoil'), pick(SOILS[draft.soilId]?.name || SOILS.loam.name)],
    [t('setup.summaryIrrigation'), pick(IRRIGATIONS[draft.irrigationId]?.name || IRRIGATIONS.drip.name)],
    [t('setup.summaryMethod'), pick(METHODS[draft.methodId]?.name || METHODS.nursery.name)],
    [t('setup.summaryPlanting'), monthYearLabel(draft.plantingDate)],
    [t('setup.summaryCount'), `${fmt(draft.treeCount)} ${esc(t('common.trees'))}`],
    [t('setup.summaryArea'), `${fmt(draft.area)} ${esc(t('common.hectares'))}`]
  ];

  let stepBody = '';
  if (wizard.step === 1) {
    stepBody = `
      <div class="setup-panel card">
        <h2>${esc(t('setup.treeTitle'))}</h2>
        <p class="panel-lead">${esc(t('setup.treeLead'))}</p>
        <div class="choice-grid cols-3">${treeChoices}</div>
      </div>
      <div class="setup-panel card">
        <h2>${esc(t('setup.varietyTitle'))}</h2>
        <p class="panel-lead">${esc(t('setup.varietyLead'))}</p>
        <div class="variety-grid">${varietyChoices}</div>
        <div class="note-band" style="margin-top:18px;padding:14px 16px;grid-template-columns:auto 1fr">
          <span class="note-icon" style="width:36px;height:36px">${icon('info')}</span>
          <p style="font-size:.8rem">${esc(pick(species.methodNote))}</p>
        </div>
      </div>`;
  } else if (wizard.step === 2) {
    stepBody = `
      <div class="setup-panel card">
        <h2>${esc(t('setup.environmentTitle'))}</h2>
        <p class="panel-lead">${esc(t('setup.environmentLead'))}</p>
        <div class="field">
          <label>${esc(t('setup.regionLabel'))}</label>
          <div class="region-grid">${regionChoices}</div>
          <span class="hint">${esc(pick(region.note))}</span>
        </div>
        <div class="field" style="margin-top:22px">
          <label>${esc(t('setup.soilLabel'))}</label>
          <div class="choice-grid">${soilChoices}</div>
        </div>
        <div class="field" style="margin-top:22px">
          <label>${esc(t('setup.irrigationLabel'))}</label>
          <div class="choice-grid">${irrigationChoices}</div>
        </div>
        <div class="field" style="margin-top:22px">
          <label>${esc(t('setup.methodLabel'))}</label>
          <div class="choice-grid">${methodChoices}</div>
        </div>
      </div>`;
  } else {
    stepBody = `
      <div class="setup-panel card">
        <h2>${esc(t('setup.farmTitle'))}</h2>
        <p class="panel-lead">${esc(t('setup.farmLead'))}</p>
        <div class="field">
          <label for="farm-name">${esc(t('setup.farmNameLabel'))}</label>
          <input class="input" id="farm-name" name="farmName" maxlength="60" value="${esc(draft.farmName)}" placeholder="${esc(t('setup.farmNamePlaceholder'))}">
        </div>
        <div class="field-row">
          <div class="field">
            <label for="planting-date">${esc(t('setup.plantingLabel'))}</label>
            <input class="input" id="planting-date" name="plantingDate" type="month" value="${esc(draft.plantingDate)}">
          </div>
          <div class="field">
            <label for="tree-count">${esc(t('setup.countLabel'))}</label>
            <input class="input" id="tree-count" name="treeCount" type="number" min="1" max="100000" step="1" value="${esc(draft.treeCount)}">
          </div>
        </div>
        <div class="field" style="max-width:220px">
          <label for="area">${esc(t('setup.areaLabel'))}</label>
          <input class="input" id="area" name="area" type="number" min="0.1" max="10000" step="0.1" value="${esc(draft.area)}">
        </div>
        ${p.warnings.length ? `<div class="warn-list">${p.warnings.map(w => `<div class="warn-item">${icon('warning')}<span>${esc(warningText(w))}</span></div>`).join('')}</div>` : ''}
      </div>
      <div class="setup-panel card">
        <h2>${esc(t('setup.reviewTitle'))}</h2>
        <p class="panel-lead">${esc(t('setup.reviewLead'))}</p>
        <div class="summary-list">
          ${summaryRows.map(([label, value]) => `<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join('')}
        </div>
      </div>`;
  }

  const isLast = wizard.step === 3;
  app.innerHTML = `
    ${pageHead(
      t('setup.eyebrow'),
      profile ? t('setup.titleEdit') : t('setup.title'),
      t('setup.lead')
    )}
    ${wizardSteps(wizard.step)}
    <div class="setup-layout">
      <div class="setup-main">
        ${stepBody}
        <div class="setup-actions">
          <button type="button" class="btn btn-secondary" data-setup-back ${wizard.step === 1 ? 'disabled' : ''}>
            ${icon('arrow')}${esc(t('setup.back'))}
          </button>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn btn-ghost" href="${profile ? '#/dashboard' : '#/'}">${esc(t('setup.cancel'))}</a>
            <button type="button" class="btn btn-primary" data-setup-next>
              ${esc(isLast ? (profile ? t('setup.update') : t('setup.create')) : t('setup.next'))}${icon(isLast ? 'check' : 'arrow')}
            </button>
          </div>
        </div>
      </div>
      <aside class="setup-preview">
        <div class="card preview-card">
          <h3>${esc(t('setup.previewTitle'))}</h3>
          <div id="wizard-preview">${previewMarkup(p)}</div>
        </div>
        <div class="note-band" style="margin-top:16px;padding:14px 16px;grid-template-columns:auto 1fr">
          <span class="note-icon" style="width:36px;height:36px">${icon('shield')}</span>
          <p style="font-size:.74rem">${esc(t('footer.privacy'))}</p>
        </div>
      </aside>
    </div>`;
}

function updatePreview() {
  if (!wizard) return;
  const target = document.getElementById('wizard-preview');
  if (target) target.innerHTML = previewMarkup(buildPlan(wizard.draft));
}

function updateChoiceUI(type, value) {
  document.querySelectorAll(`[data-choice="${type}"]`).forEach(btn => {
    const selected = btn.dataset.value === String(value);
    btn.classList.toggle('is-selected', selected);
    btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function renderDashboard() {
  if (!plan) {
    app.innerHTML = pageHead(t('nav.dashboard'), t('dashboard.emptyTitle'), t('dashboard.lead')) +
      emptyState({
        title: t('dashboard.emptyTitle'),
        lead: t('dashboard.emptyLead'),
        cta: t('dashboard.emptyCta')
      });
    return;
  }

  ensureTaskState();
  const p = plan;
  const species = p.species;
  const month = currentMonthIndex();
  const season = MONTH_SEASONS[month];
  const pending = p.months[month].tasks.filter(task => !isDone(task.id));
  const shownTasks = (pending.length ? pending : p.months[month].tasks).slice(0, 3);
  const total = p.tasks.length;
  const done = doneCount();
  const percent = total ? pct((done / total) * 100) : 0;
  const stage = species.stages[p.currentStage];
  const stagePct = pct(p.progress * 100);

  const scoreRows = [
    ['climate', p.scores.climate],
    ['soil', p.scores.soil],
    ['water', p.scores.water],
    ['method', p.scores.method]
  ].map(([key, value]) => `
    <div class="score-row">
      <span>${esc(t('dashboard.' + key))}</span>
      <div class="bar ${key === 'water' ? 'sky' : key === 'method' ? 'gold' : ''}"><i style="width:${pct(value)}%"></i></div>
      <strong>${fmt(value)}</strong>
    </div>`).join('');

  const waterCells = ['winter', 'spring', 'summer', 'autumn'].map(key => `
    <div class="water-cell ${key === season ? 'is-now' : ''}">
      <span>${esc(seasonLabel(key))}</span>
      <strong>${fmt(p.water[key])}</strong>
      <small>${esc(t('common.liter'))}/${esc(t('common.perWeek'))}</small>
    </div>`).join('');

  const climateCells = [
    ['drop', t('dashboard.rainLabel'), `${fmt(p.region.rain)} mm`],
    ['sun', t('dashboard.summerLabel'), `${fmt(p.region.summer)} °C`],
    ['shield', t('dashboard.frostLabel'), `${fmt(p.region.frost * 100)}%`],
    ['layers', t('dashboard.salinityLabel'), `${fmt(p.region.salinity * 100)}%`],
    ['clock', t('dashboard.chillLabel'), `${fmt(p.region.chill)} h`],
    ['tree', t('dashboard.densityLabel'), t('dashboard.densityValue', { n: fmt(p.density) })]
  ].map(([ic, label, value]) => `
    <div class="climate-cell">
      <span>${icon(ic)}${esc(label)}</span>
      <strong>${esc(value)}</strong>
    </div>`).join('');

  app.innerHTML = `
    ${pageHead(
      t('dashboard.eyebrow'),
      profile.farmName ? t('dashboard.greetingNamed', { name: profile.farmName }) : t('dashboard.greeting'),
      p.planned ? t('dashboard.plannedLead') : t('dashboard.lead'),
      `<a class="btn btn-secondary" href="#/setup">${icon('edit')}${esc(t('nav.editFarm'))}</a>
       <a class="btn btn-primary" href="#/simulation">${icon('play')}${esc(t('nav.simulation'))}</a>`
    )}

    <div class="dash-top">
      <div class="farm-hero reveal">
        <img src="${esc(species.image)}" alt="${esc(pick(species.name))}">
        ${scorePill(p)}
        <a class="btn btn-sm" href="#/setup">${icon('edit')}${esc(t('common.edit'))}</a>
        <div>
          <h2>${esc(profile.farmName || t('nav.myFarm'))}</h2>
          <div class="farm-meta">
            <span>${icon('tree')}${esc(pick(species.name))} · ${esc(pick(p.variety.name))}</span>
            <span>${icon('pin')}${esc(pick(p.region.name))}</span>
            <span>${icon('calendar')}${esc(monthYearLabel(profile.plantingDate))}</span>
            <span>${icon('clock')}${esc(ageLabel(p))}</span>
          </div>
        </div>
      </div>

      <div class="card card-pad reveal">
        <div class="card-head">
          <div><h3>${esc(t('dashboard.waterTitle'))}</h3><p>${esc(t('dashboard.waterLead'))}</p></div>
          <span class="tag">${esc(seasonLabel(season))}</span>
        </div>
        <div class="water-grid">${waterCells}</div>
        <div class="annual-row">
          <div><span>${esc(t('dashboard.annualNeed'))}</span><strong>${fmt(p.annualPerTree)} ${esc(t('common.liter'))} / ${esc(t('common.tree'))}</strong></div>
          <div><span>${esc(t('dashboard.total'))}</span><strong>${fmt(p.annualTotal)} ${esc(t('common.cubicMeter'))}</strong></div>
        </div>
        <div class="stat-line" style="margin-top:10px">
          <dt>${esc(t('dashboard.methodLabel'))}</dt>
          <dd>${esc(pick(p.irrigation.name))}</dd>
        </div>
      </div>
    </div>

    <div class="dash-3">
      <div class="card card-pad reveal">
        <div class="card-head"><div><h3>${esc(t('dashboard.suitabilityTitle'))}</h3><p>${esc(t('dashboard.suitabilityLead'))}</p></div></div>
        <div class="score-list">${scoreRows}</div>
        <div class="stat-line" style="margin-top:8px">
          <dt>${esc(t('guidance.densityTitle'))}</dt>
          <dd>${esc(t('dashboard.densityValue', { n: fmt(p.density) }))}</dd>
        </div>
      </div>

      <div class="card card-pad reveal">
        <div class="card-head"><div><h3>${esc(t('dashboard.growthTitle'))}</h3><p>${esc(t('dashboard.growthLead'))}</p></div></div>
        <div class="growth-wrap">
          <div class="growth-ring" style="--value:${stagePct}">
            <div><strong>${fmt(stagePct)}%</strong><span>${esc(t('dashboard.progress'))}</span></div>
          </div>
          <div class="growth-meta">
            <h4>${esc(pick(stage.name))}</h4>
            <p>${p.planned ? esc(t('dashboard.planned')) : esc(t('dashboard.yearsToMaturity')) + ': ' + fmt(p.timelineYears) + ' ' + esc(t('common.years'))}</p>
            <div class="stage-dots">
              ${species.stages.map((_, i) => `<i class="${i < p.currentStage ? 'done' : i === p.currentStage ? 'current' : ''}"></i>`).join('')}
            </div>
          </div>
        </div>
        <div class="stat-line" style="margin-top:12px">
          <dt>${esc(t('dashboard.currentStage'))}</dt>
          <dd>${fmt(p.currentStage + 1)} / ${fmt(species.stages.length)}</dd>
        </div>
      </div>

      <div class="card card-pad reveal">
        <div class="card-head">
          <div><h3>${esc(t('dashboard.tasksTitle'))}</h3><p>${esc(t('dashboard.tasksLead'))}</p></div>
          <a class="link-arrow" href="#/tasks">${esc(t('dashboard.viewAll'))}${icon('arrow')}</a>
        </div>
        ${shownTasks.length ? shownTasks.map(task => `
          <div class="mini-task">
            ${catTag(task.cat)}
            <p>${esc(pick(task.text))}</p>
          </div>`).join('') : `<p class="muted small">${esc(t('dashboard.allDone'))}</p>`}
        <div class="task-progress-row">
          <div class="bar"><i style="width:${percent}%"></i></div>
          <span>${esc(t('dashboard.completedOf', { done: fmt(done), total: fmt(total) }))}</span>
        </div>
      </div>
    </div>

    <div class="dash-grid" style="margin-top:20px">
      <div class="card card-pad reveal">
        <div class="card-head"><div><h3>${esc(t('dashboard.climateTitle'))}</h3><p>${esc(t('dashboard.climateLead'))}</p></div></div>
        <div class="climate-grid">${climateCells}</div>
      </div>
      <div class="card card-pad reveal">
        <div class="card-head"><div><h3>${esc(t('dashboard.quickTitle'))}</h3><p>${esc(t('dashboard.seasonLead'))}</p></div></div>
        <div class="quick-grid">
          <a class="quick-link" href="#/simulation">${icon('play')}${esc(t('dashboard.quickSimulation'))}</a>
          <a class="quick-link" href="#/calendar">${icon('calendar')}${esc(t('dashboard.quickCalendar'))}</a>
          <a class="quick-link" href="#/tasks">${icon('check-circle')}${esc(t('dashboard.quickTasks'))}</a>
          <a class="quick-link" href="#/guidance">${icon('drop')}${esc(t('dashboard.quickGuidance'))}</a>
        </div>
        <div class="month-tip" style="margin-top:14px">
          ${icon('leaf')}<span>${esc(pick(p.months[month].tip))}</span>
        </div>
      </div>
    </div>`;
}

/* ============================================================
   CALENDAR
   ============================================================ */
function renderCalendar() {
  if (!plan) {
    app.innerHTML = pageHead(t('nav.calendar'), t('calendar.emptyTitle'), t('calendar.lead')) +
      emptyState({ iconName: 'calendar', title: t('calendar.emptyTitle'), lead: t('calendar.emptyLead'), cta: t('calendar.cta') });
    return;
  }
  ensureTaskState();
  const p = plan;
  const nowMonth = currentMonthIndex();

  const months = p.months.map(month => {
    const done = month.tasks.filter(task => isDone(task.id)).length;
    return `
      <article class="month-card ${month.index === nowMonth ? 'is-current' : ''} reveal">
        <div class="month-head">
          <h3>${esc(monthName(month.index))}<span class="month-num">${String(month.index + 1).padStart(2, '0')}</span></h3>
          <span class="month-season">${esc(seasonLabel(month.season))}</span>
        </div>
        <div class="month-tasks">
          ${month.tasks.map(task => `
            <label class="month-task">
              <input type="checkbox" data-task-id="${esc(task.id)}" ${isDone(task.id) ? 'checked' : ''}>
              <span class="box">${icon('check')}</span>
              <span class="task-text">${esc(pick(task.text))}
                <span class="task-meta">${catTag(task.cat)}${task.extra ? `<span class="tag gold">${esc(t('calendar.extraLabel'))}</span>` : ''}</span>
              </span>
            </label>`).join('')}
        </div>
        <div class="month-tip">${icon('leaf')}<span>${esc(pick(month.tip))}</span></div>
        <div class="task-progress-row" style="margin-top:0">
          <div class="bar"><i style="width:${month.tasks.length ? (done / month.tasks.length) * 100 : 0}%"></i></div>
          <span data-month-count="${month.index}">${esc(t('dashboard.completedOf', { done: fmt(done), total: fmt(month.tasks.length) }))}</span>
        </div>
      </article>`;
  }).join('');

  app.innerHTML = `
    ${pageHead(
      t('calendar.eyebrow'),
      t('calendar.title'),
      t('calendar.lead'),
      `<a class="btn btn-secondary" href="#/tasks">${icon('check-circle')}${esc(t('nav.tasks'))}</a>
       <a class="btn btn-primary" href="#/guidance">${icon('drop')}${esc(t('nav.guidance'))}</a>`
    )}
    <div class="calendar-toolbar">
      <div class="legend">
        <span class="tag">${esc(pick(p.species.name))}</span>
        <span class="tag neutral">${esc(pick(p.region.name))}</span>
        <span class="tag gold">${esc(t('calendar.current'))}: ${esc(monthName(nowMonth))}</span>
      </div>
      <p class="muted small">${esc(t('calendar.weekHint'))}</p>
    </div>
    <div class="month-grid">${months}</div>`;
}

/* ============================================================
   TASKS
   ============================================================ */
function renderTasks() {
  if (!plan) {
    app.innerHTML = pageHead(t('nav.tasks'), t('tasks.emptyTitle'), t('tasks.lead')) +
      emptyState({ iconName: 'check-circle', title: t('tasks.emptyTitle'), lead: t('tasks.emptyLead'), cta: t('tasks.cta') });
    return;
  }
  ensureTaskState();
  const p = plan;
  const total = p.tasks.length;
  const done = doneCount();
  const percent = total ? pct((done / total) * 100) : 0;

  let visible = p.tasks;
  if (taskFilter.status === 'pending') visible = visible.filter(task => !isDone(task.id));
  if (taskFilter.status === 'done') visible = visible.filter(task => isDone(task.id));
  if (taskFilter.month !== 'all') visible = visible.filter(task => String(task.month) === taskFilter.month);
  if (taskFilter.cat !== 'all') visible = visible.filter(task => task.cat === taskFilter.cat);

  const groups = new Map();
  visible.forEach(task => {
    if (!groups.has(task.month)) groups.set(task.month, []);
    groups.get(task.month).push(task);
  });

  const groupMarkup = [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([month, tasks]) => {
    const monthDone = p.months[month].tasks.filter(task => isDone(task.id)).length;
    return `
      <section class="task-group reveal">
        <div class="task-group-head">
          <h3>${esc(monthName(month))} <span class="month-season">${esc(seasonLabel(MONTH_SEASONS[month]))}</span></h3>
          <span>${esc(t('dashboard.completedOf', { done: fmt(monthDone), total: fmt(p.months[month].tasks.length) }))}</span>
        </div>
        ${tasks.map(task => `
          <label class="task-row ${task.extra ? 'is-extra' : ''}">
            <input type="checkbox" data-task-id="${esc(task.id)}" ${isDone(task.id) ? 'checked' : ''}>
            <span class="box">${icon('check')}</span>
            <span class="task-body">
              <p>${esc(pick(task.text))}</p>
              <span class="task-meta">
                ${catTag(task.cat)}
                ${task.extra ? `<span class="tag gold">${esc(t('tasks.extraBadge'))}</span>` : ''}
                ${String(task.month) === String(currentMonthIndex()) ? `<span class="tag terra">${esc(t('tasks.thisMonth'))}</span>` : ''}
              </span>
            </span>
          </label>`).join('')}
      </section>`;
  }).join('');

  const monthOptions = p.months.map(month => `<option value="${month.index}" ${taskFilter.month === String(month.index) ? 'selected' : ''}>${esc(monthName(month.index))}</option>`).join('');
  const catKeys = ['plant', 'prune', 'irrigate', 'fertilize', 'pest', 'harvest', 'soil', 'protect'];
  const catOptions = catKeys.map(key => `<option value="${key}" ${taskFilter.cat === key ? 'selected' : ''}>${esc(t('common.categories.' + key))}</option>`).join('');

  app.innerHTML = `
    ${pageHead(
      t('tasks.eyebrow'),
      t('tasks.title'),
      t('tasks.lead'),
      `<button type="button" class="btn btn-secondary" data-tasks-reset>${icon('reset')}${esc(t('tasks.reset'))}</button>`
    )}

    <div class="progress-hero reveal">
      <div class="progress-ring" id="tasks-progress-ring" style="--value:${percent}">
        <div><strong id="tasks-percent">${fmt(percent)}%</strong><span>${esc(t('tasks.completed'))}</span></div>
      </div>
      <div class="progress-copy">
        <h2>${esc(t('tasks.progressLabel'))}</h2>
        <p>${esc(pick(p.species.name))} · ${esc(pick(p.region.name))} · ${esc(t('dashboard.completedOf', { done: fmt(done), total: fmt(total) }))}</p>
        <div class="progress-stats">
          <div><strong id="tasks-done">${fmt(done)}</strong><span>${esc(t('tasks.completed'))}</span></div>
          <div><strong id="tasks-remaining">${fmt(total - done)}</strong><span>${esc(t('tasks.remaining'))}</span></div>
          <div><strong>${fmt(p.months[currentMonthIndex()].tasks.length)}</strong><span>${esc(t('tasks.thisMonth'))}</span></div>
        </div>
      </div>
    </div>

    <div class="filters">
      <div class="filter-tabs" role="group">
        ${['all', 'pending', 'done'].map(status => `
          <button type="button" data-task-status="${status}" class="${taskFilter.status === status ? 'is-active' : ''}">
            ${esc(t('tasks.filter' + status.charAt(0).toUpperCase() + status.slice(1)))}
          </button>`).join('')}
      </div>
      <div class="field">
        <label for="task-month">${esc(t('tasks.monthLabel'))}</label>
        <select class="select" id="task-month" data-task-month>
          <option value="all">${esc(t('common.all'))}</option>
          ${monthOptions}
        </select>
      </div>
      <div class="field">
        <label for="task-cat">${esc(t('tasks.categoryAll'))}</label>
        <select class="select" id="task-cat" data-task-cat>
          <option value="all">${esc(t('tasks.categoryAll'))}</option>
          ${catOptions}
        </select>
      </div>
    </div>

    ${visible.length ? `<div class="task-groups">${groupMarkup}</div>` : emptyState({
      iconName: 'check-circle',
      title: t('tasks.noTasksTitle'),
      lead: t('tasks.noTasksLead'),
      cta: t('dashboard.quickCalendar'),
      href: '#/calendar'
    })}`;
}

function updateProgressUI() {
  if (!plan) return;
  const total = plan.tasks.length;
  const done = doneCount();
  const percent = total ? pct((done / total) * 100) : 0;
  const ring = document.getElementById('tasks-progress-ring');
  if (ring) ring.style.setProperty('--value', percent);
  const percentEl = document.getElementById('tasks-percent');
  if (percentEl) percentEl.textContent = `${fmt(percent)}%`;
  const doneEl = document.getElementById('tasks-done');
  if (doneEl) doneEl.textContent = fmt(done);
  const remainingEl = document.getElementById('tasks-remaining');
  if (remainingEl) remainingEl.textContent = fmt(total - done);

  document.querySelectorAll('[data-month-count]').forEach(el => {
    const month = Number(el.dataset.monthCount);
    const tasks = plan.months[month]?.tasks || [];
    const monthDone = tasks.filter(task => isDone(task.id)).length;
    el.textContent = t('dashboard.completedOf', { done: fmt(monthDone), total: fmt(tasks.length) });
    const bar = el.parentElement?.querySelector('.bar > i');
    if (bar) bar.style.width = `${tasks.length ? (monthDone / tasks.length) * 100 : 0}%`;
  });
}

/* ============================================================
   GUIDANCE
   ============================================================ */
function renderGuidance() {
  if (!plan) {
    app.innerHTML = pageHead(t('nav.guidance'), t('guidance.title'), t('guidance.lead')) +
      emptyState({ iconName: 'drop', title: t('dashboard.emptyTitle'), lead: t('dashboard.emptyLead'), cta: t('dashboard.emptyCta') });
    return;
  }
  const p = plan;
  const species = p.species;
  const season = currentSeason();

  const scoreRows = [
    ['climate', p.scores.climate],
    ['soil', p.scores.soil],
    ['water', p.scores.water],
    ['method', p.scores.method]
  ].map(([key, value]) => `
    <div class="score-row">
      <span>${esc(t('guidance.' + key))}</span>
      <div class="bar ${key === 'water' ? 'sky' : key === 'method' ? 'gold' : ''}"><i style="width:${pct(value)}%"></i></div>
      <strong>${fmt(value)}</strong>
    </div>`).join('');

  const seasonCells = ['winter', 'spring', 'summer', 'autumn'].map(key => `
    <div class="irrigation-cell ${key === season ? 'is-now' : ''}">
      <span>${esc(seasonLabel(key))}</span>
      <strong>${fmt(p.water[key])}</strong>
      <small>${esc(t('common.liter'))}/${esc(t('common.tree'))}/${esc(t('common.week'))}</small>
    </div>`).join('');

  const pests = species.guidance.pests.map((pest, i) => `
    <details class="pest-card" ${i === 0 ? 'open' : ''}>
      <summary>${esc(pick(pest.name))}</summary>
      <div class="pest-body">
        <p><strong>${esc(t('guidance.signsLabel'))}:</strong> ${esc(pick(pest.signs))}</p>
        <p><strong>${esc(t('guidance.actionLabel'))}:</strong> ${esc(pick(pest.action))}</p>
      </div>
    </details>`).join('');

  const warnings = p.warnings.map(w => `<div class="warn-item">${icon('warning')}<span>${esc(warningText(w))}</span></div>`).join('');

  app.innerHTML = `
    ${pageHead(
      t('guidance.eyebrow'),
      t('guidance.title'),
      t('guidance.lead'),
      `<a class="btn btn-secondary" href="#/setup">${icon('edit')}${esc(t('guidance.cta'))}</a>
       <a class="btn btn-primary" href="#/simulation">${icon('play')}${esc(t('nav.simulation'))}</a>`
    )}

    <div class="guide-top">
      <div class="card guide-card reveal">
        <h3>${icon('chart')}${esc(t('guidance.suitabilityTitle'))}</h3>
        <p class="guide-lead">${esc(t('guidance.suitabilityLead'))}</p>
        <div class="score-list">${scoreRows}</div>
        <div class="stat-line" style="margin-top:8px">
          <dt>${esc(t('common.scores.' + p.suitabilityKey))}</dt>
          <dd>${fmt(p.suitability)} / 100</dd>
        </div>
        ${warnings ? `<div class="warn-list">${warnings}</div>` : ''}
      </div>

      <div class="card guide-card reveal">
        <h3>${icon('drop')}${esc(t('guidance.irrigationTitle'))}</h3>
        <p class="guide-lead">${esc(t('guidance.irrigationLead'))}</p>
        <div class="irrigation-grid">${seasonCells}</div>
        <div class="annual-row">
          <div><span>${esc(t('guidance.perTree'))}</span><strong>${fmt(p.annualPerTree)} ${esc(t('common.liter'))} / ${esc(t('common.perYear'))}</strong></div>
          <div><span>${esc(t('guidance.total'))}</span><strong>${fmt(p.annualTotal)} ${esc(t('common.cubicMeter'))}</strong></div>
        </div>
        <p class="body-text" style="margin-top:12px">${esc(pick(species.guidance.irrigation))}</p>
        <div class="month-tip" style="margin-top:10px">${icon('info')}<span>${esc(pick(p.irrigation.note))}</span></div>
        ${p.irrigation.id === 'rainfed' ? `<div class="month-tip" style="margin-top:8px">${icon('warning')}<span>${esc(t('guidance.rainfedNote'))}</span></div>` : ''}
        ${p.scores.water < 65 ? `<div class="month-tip" style="margin-top:8px">${icon('warning')}<span>${esc(t('guidance.deficitNote'))}</span></div>` : ''}
      </div>
    </div>

    <div class="guide-grid">
      <div class="card guide-card reveal">
        <h3>${icon('flask')}${esc(t('guidance.fertilizingTitle'))}</h3>
        <p class="guide-lead">${esc(t('guidance.fertilizingLead'))}</p>
        <p class="body-text">${esc(pick(species.guidance.fertilizing))}</p>
      </div>
      <div class="card guide-card reveal">
        <h3>${icon('scissors')}${esc(t('guidance.pruningTitle'))}</h3>
        <p class="guide-lead">${esc(t('guidance.pruningLead'))}</p>
        <p class="body-text">${esc(pick(species.guidance.pruning))}</p>
      </div>
      <div class="card guide-card reveal">
        <h3>${icon('layers')}${esc(t('guidance.soilTitle'))}</h3>
        <p class="guide-lead">${esc(t('guidance.soilLead'))}</p>
        <p class="body-text">${esc(pick(species.guidance.soil))}</p>
        <div class="annual-row">
          <div><span>${esc(t('guidance.phLabel'))}</span><strong>${fmt(p.soil.ph)}</strong></div>
          <div><span>${esc(t('guidance.drainageLabel'))}</span><strong>${fmt(p.soil.drainage * 100)}%</strong></div>
          <div><span>${esc(t('guidance.retentionLabel'))}</span><strong>${fmt(p.soil.retention * 100)}%</strong></div>
          <div><span>${esc(t('guidance.organicLabel'))}</span><strong>${fmt(p.soil.organic)}%</strong></div>
        </div>
        <div class="month-tip" style="margin-top:10px">${icon('info')}<span>${esc(pick(p.soil.note))}</span></div>
      </div>
      <div class="card guide-card reveal">
        <h3>${icon('tree')}${esc(t('guidance.densityTitle'))}</h3>
        <p class="guide-lead">${esc(t('guidance.densityLead'))}</p>
        <div class="density-box">
          <strong>${fmt(p.density)}</strong>
          <span>${esc(t('common.trees'))} / ${esc(t('common.hectare'))}</span>
        </div>
        <div class="stat-line" style="margin-top:10px">
          <dt>${esc(t('guidance.spacingLabel'))}</dt>
          <dd>${fmt(species.spacing)} × ${fmt(species.spacing)} m</dd>
        </div>
        <div class="stat-line">
          <dt>${esc(t('library.height'))}</dt>
          <dd>${fmt(species.matureHeight)} m</dd>
        </div>
      </div>
    </div>

    <div class="card guide-card reveal" style="margin-top:20px">
      <h3>${icon('shield')}${esc(t('guidance.pestsTitle'))}</h3>
      <p class="guide-lead">${esc(t('guidance.pestsLead'))}</p>
      <div class="pest-list">${pests}</div>
    </div>

    <div class="disclaimer-box reveal" style="margin-top:20px">
      ${icon('info')}<span>${esc(t('guidance.disclaimer'))}</span>
    </div>`;
}

/* ============================================================
   LIBRARY
   ============================================================ */
function renderLibrary(param) {
  if (param) {
    const species = getSpecies(param);
    const p = plan && plan.species.id === species.id
      ? plan
      : buildPlan({ ...(profile || defaultDraft()), treeId: species.id, varietyId: species.varieties[0].id, methodId: species.defaultMethod });

    const climateRows = Object.entries(species.climates).map(([key, value]) => `
      <div class="score-row">
        <span>${esc(t('common.climates.' + key))}</span>
        <div class="bar"><i style="width:${pct(value)}%"></i></div>
        <strong>${fmt(value)}</strong>
      </div>`).join('');

    const varieties = species.varieties.map(v => `
      <div class="variety-item">
        <h4>${esc(pick(v.name))}<span class="tag ${v.region === 'south' ? 'terra' : 'neutral'}">${esc(t('common.uses.' + v.use))}</span></h4>
        <p>${esc(pick(v.note))}</p>
      </div>`).join('');

    const stages = species.stages.map((stage, i) => `
      <div class="stage-item">
        <span class="stage-bullet">${i + 1}</span>
        <div>
          <h4>${esc(pick(stage.name))}</h4>
          <p>${esc(pick(stage.tip))}</p>
        </div>
      </div>`).join('');

    const pests = species.guidance.pests.map(pest => `
      <details class="pest-card">
        <summary>${esc(pick(pest.name))}</summary>
        <div class="pest-body">
          <p><strong>${esc(t('guidance.signsLabel'))}:</strong> ${esc(pick(pest.signs))}</p>
          <p><strong>${esc(t('guidance.actionLabel'))}:</strong> ${esc(pick(pest.action))}</p>
        </div>
      </details>`).join('');

    const stats = [
      [t('library.matureYears'), `${fmt(species.matureYears)} ${t('common.years')}`],
      [t('library.firstHarvest'), `${fmt(species.firstHarvest)} ${t('common.years')}`],
      [t('library.height'), `${fmt(species.matureHeight)} m`],
      [t('library.spacing'), `${fmt(species.spacing)} × ${fmt(species.spacing)} m`]
    ].map(([label, value]) => `<div class="detail-stat"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join('');

    app.innerHTML = `
      ${pageHead(t('library.eyebrow'), t('library.title'), t('library.lead'),
        `<a class="btn btn-secondary" href="#/library">${icon('arrow')}${esc(t('library.back'))}</a>
         <a class="btn btn-primary" href="#/setup/${species.id}">${icon('sprout')}${esc(t('library.choose'))}</a>`)}

      <div class="detail-hero reveal">
        <div class="detail-photo"><img src="${esc(species.image)}" alt="${esc(pick(species.name))}"></div>
        <div>
          <span class="eyebrow">${esc(t('library.detailTitle', { name: pick(species.name) }))}</span>
          <h1 class="display-title">${esc(pick(species.name))}</h1>
          <p class="detail-latin">${esc(species.latin)}</p>
          <p class="lead">${esc(pick(species.tagline))}</p>
          <div class="tree-tags">
            ${species.traits.map(tr => `<span class="tag">${esc(pick(tr))}</span>`).join('')}
            <span class="tag outline">${esc(t('library.uses'))}: ${species.uses.map(u => esc(t('common.uses.' + u))).join(' · ')}</span>
          </div>
          <div class="detail-stats">${stats}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
            <a class="btn btn-primary" href="#/setup/${species.id}">${icon('sprout')}${esc(t('library.choose'))}</a>
            <a class="btn btn-secondary" href="#/library">${esc(t('library.back'))}</a>
          </div>
        </div>
      </div>

      <div class="detail-grid">
        <div class="card guide-card reveal">
          <h3>${icon('layers')}${esc(t('library.climate'))}</h3>
          <p class="guide-lead">${esc(t('library.detailLead'))}</p>
          <div class="score-list">${climateRows}</div>
          <div class="annual-row">
            <div><span>${esc(t('library.water'))}</span><strong>${fmt(species.waterBase)} ${esc(t('common.liter'))} / ${esc(t('common.tree'))}</strong></div>
            <div><span>${esc(t('library.drought'))}</span><strong>${fmt(species.drought)} / 5</strong></div>
            <div><span>${esc(t('library.salinity'))}</span><strong>${fmt(species.salinity)} / 5</strong></div>
            <div><span>${esc(t('library.frost'))}</span><strong>${fmt(species.frost)} / 5</strong></div>
          </div>
          <p class="body-text" style="margin-top:12px">${esc(pick(species.guidance.soil))}</p>
        </div>

        <div class="card guide-card reveal">
          <h3>${icon('sprout')}${esc(t('library.methods'))}</h3>
          <p class="guide-lead">${esc(pick(species.methodNote))}</p>
          <div class="tree-tags">
            ${Object.values(METHODS).map(method => `
              <span class="tag ${species.methods.includes(method.id) ? '' : 'neutral'}">${esc(pick(method.name))}</span>`).join('')}
          </div>
          <h3 style="margin-top:20px">${icon('flask')}${esc(t('guidance.fertilizingTitle'))}</h3>
          <p class="body-text">${esc(pick(species.guidance.fertilizing))}</p>
          <h3 style="margin-top:20px">${icon('scissors')}${esc(t('guidance.pruningTitle'))}</h3>
          <p class="body-text">${esc(pick(species.guidance.pruning))}</p>
        </div>
      </div>

      <div class="detail-grid" style="margin-top:20px">
        <div class="card guide-card reveal">
          <h3>${icon('calendar')}${esc(t('library.stages'))}</h3>
          <div class="stage-list">${stages}</div>
        </div>
        <div class="card guide-card reveal">
          <h3>${icon('book')}${esc(t('library.varieties'))}</h3>
          <div class="variety-list">${varieties}</div>
          <h3 style="margin-top:20px">${icon('shield')}${esc(t('guidance.pestsTitle'))}</h3>
          <div class="pest-list">${pests}</div>
        </div>
      </div>

      <p class="muted tiny" style="margin-top:18px">${esc(t('library.photoCredit'))} · ${esc(t('footer.disclaimer'))}</p>`;
    return;
  }

  const cards = SPECIES_LIST.map((s, i) => {
    const demo = plan && plan.species.id === s.id
      ? plan
      : buildPlan({ ...(profile || defaultDraft()), treeId: s.id, varietyId: s.varieties[0].id, methodId: s.defaultMethod });
    return `
      <a class="tree-card reveal" href="#/library/${s.id}" style="animation-delay:${i * 40}ms">
        <div class="tree-thumb">
          <img src="${esc(s.image)}" alt="${esc(pick(s.name))}" loading="lazy">
          <span class="tree-badge">${esc(t('library.matureYears'))}: ${fmt(s.matureYears)} ${esc(t('common.years'))}</span>
          <span class="tree-latin">${esc(s.latin)}</span>
        </div>
        <div class="tree-body">
          <h3>${esc(pick(s.name))}</h3>
          <p>${esc(pick(s.tagline))}</p>
          <div class="tree-tags">
            ${s.traits.slice(0, 2).map(tr => `<span class="tag">${esc(pick(tr))}</span>`).join('')}
            <span class="tag ${demo.suitabilityKey}">${esc(scoreLabel(demo.suitabilityKey))}</span>
          </div>
          <div class="task-progress-row" style="margin-top:2px">
            <div class="bar"><i style="width:${pct(demo.suitability)}%"></i></div>
            <span>${fmt(demo.suitability)}/100</span>
          </div>
          <span class="link-arrow">${esc(t('common.details'))}${icon('arrow')}</span>
        </div>
      </a>`;
  }).join('');

  app.innerHTML = `
    ${pageHead(t('library.eyebrow'), t('library.title'), t('library.lead'),
      `<a class="btn btn-primary" href="#/setup">${icon('sprout')}${esc(t('home.ctaPrimary'))}</a>`)}
    <div class="library-grid">${cards}</div>
    <div class="disclaimer-box reveal" style="margin-top:24px">
      ${icon('info')}<span>${esc(t('footer.disclaimer'))}</span>
    </div>`;
}

/* ============================================================
   ABOUT
   ============================================================ */
function renderAbout() {
  const credits = t('credits');
  const creditItems = Array.isArray(credits) ? credits.map(item => `
    <a href="${esc(item.url)}" target="_blank" rel="noopener">
      ${icon('external')}<span>${esc(item.title)} — ${esc(item.author)} (${esc(item.license)})</span>
    </a>`).join('') : '';

  app.innerHTML = `
    ${pageHead(t('about.eyebrow'), t('about.title'), t('about.lead'))}
    <div class="about-grid">
      <div class="about-body">
        <div class="card reveal">
          <h3>${esc(t('about.missionTitle'))}</h3>
          <p>${esc(t('about.missionText'))}</p>
        </div>
        <div class="card reveal">
          <h3>${esc(t('about.disclaimerTitle'))}</h3>
          <p>${esc(t('about.disclaimerText'))}</p>
        </div>
        <div class="card reveal">
          <h3>${esc(t('about.creditsTitle'))}</h3>
          <p>${esc(t('about.creditsLead'))}</p>
          <div class="credits-list">${creditItems}</div>
        </div>
        <div class="card reveal">
          <h3>${esc(t('about.licenseTitle'))}</h3>
          <p>${esc(t('about.licenseText'))}</p>
          <p style="margin-top:8px">${esc(t('about.contactText'))}</p>
        </div>
      </div>
      <aside class="author-card card reveal">
        <div class="author-avatar">HS</div>
        <h3>${esc(t('about.authorName'))}</h3>
        <p class="author-role">${esc(t('about.authorRole'))}</p>
        <p>${esc(t('about.authorBio'))}</p>
        <p class="signature">${esc(t('common.signature'))}</p>
        <a class="btn btn-secondary btn-sm" href="https://github.com/hazem-soussi-HA" target="_blank" rel="noopener" style="margin-top:14px">
          ${icon('external')}GitHub
        </a>
      </aside>
    </div>
    <div class="note-band reveal" style="margin-top:24px">
      <span class="note-icon">${icon('shield')}</span>
      <div>
        <h3>${esc(t('footer.privacy'))}</h3>
        <p>${esc(t('about.techText'))}</p>
      </div>
    </div>`;
}

/* ============================================================
   SIMULATION VIEW
   ============================================================ */
function simSideMarkup(p, stageIndex) {
  const stage = p.species.stages[stageIndex] || p.species.stages[0];
  return `
    <div class="card sim-detail">
      <span class="stage-count">${esc(t('simulation.stageOf', { n: fmt(stageIndex + 1), total: fmt(p.species.stages.length) }))}</span>
      <h3>${esc(pick(stage.name))}</h3>
      <p class="desc">${esc(pick(stage.desc))}</p>
      <div class="needs-list">
        ${stage.needs.map(need => `<span class="tag">${esc(pick(need))}</span>`).join('')}
      </div>
      <div class="tip-box">
        <strong>${icon('leaf')}${esc(t('simulation.tipTitle'))}</strong>
        ${esc(pick(stage.tip))}
      </div>
    </div>`;
}

function updateSimSide(stageIndex) {
  if (!plan) return;
  const holder = document.getElementById('sim-detail-holder');
  if (holder) holder.innerHTML = simSideMarkup(plan, stageIndex);
  const metricsStage = document.getElementById('sim-metrics');
  if (metricsStage) {
    metricsStage.innerHTML = `
      <h3>${esc(t('simulation.metricsTitle'))}</h3>
      <div class="metric-row"><span>${esc(t('simulation.suitability'))}</span><strong>${fmt(plan.suitability)}/100</strong></div>
      <div class="metric-row"><span>${esc(t('simulation.waterNeed'))}</span><strong>${fmt(plan.water.summer)} ${esc(t('common.liter'))}</strong></div>
      <div class="metric-row"><span>${esc(t('simulation.firstHarvest'))}</span><strong>${esc(t('dashboard.ageYears', { n: fmt(plan.firstHarvest) }))}</strong></div>
      <div class="metric-row"><span>${esc(t('simulation.matureYears'))}</span><strong>${fmt(plan.timelineYears)} ${esc(t('common.years'))}</strong></div>
      <div class="metric-row"><span>${esc(t('simulation.treeCount'))}</span><strong>${fmt(plan.profile.treeCount)}</strong></div>
      <div class="metric-row"><span>${esc(t('simulation.area'))}</span><strong>${fmt(plan.profile.area)} ${esc(t('common.hectares'))}</strong></div>`;
  }
}

function renderSimulation() {
  if (!plan) {
    app.innerHTML = pageHead(t('simulation.eyebrow'), t('simulation.title'), t('simulation.lead')) +
      emptyState({ iconName: 'play', title: t('simulation.noProfileTitle'), lead: t('simulation.noProfileLead'), cta: t('simulation.noProfileCta') });
    return;
  }
  const p = plan;
  const stage = p.species.stages[p.currentStage];

  app.innerHTML = `
    ${pageHead(
      t('simulation.eyebrow'),
      t('simulation.title'),
      t('simulation.lead'),
      `<a class="btn btn-secondary" href="#/setup">${icon('edit')}${esc(t('nav.editFarm'))}</a>
       <button type="button" class="btn btn-primary" id="sim-record-top">${icon('video')}${esc(t('simulation.record'))}</button>`
    )}
    <div class="sim-layout">
      <div class="sim-main">
        <div class="sim-stage-wrap reveal">
          <div class="sim-stage" id="sim-stage" role="img" aria-label="${esc(t('simulation.sceneLabel'))}">
            <div class="sim-stage-loading">${esc(t('common.loading'))}</div>
          </div>
          <div class="sim-overlay">
            <div class="sim-overlay-top">
              <span class="sim-pill"><span class="dot"></span><span id="sim-stage-pill">${esc(pick(stage.name))}</span></span>
              <span class="sim-pill" id="sim-year-pill">${esc(t('simulation.yearOf', { n: '0', total: fmt(Math.ceil(p.timelineYears)) }))}</span>
            </div>
            <div>
              <div class="sim-scene-hint">${esc(t('simulation.sceneHint'))}</div>
              <div class="sim-progress"><i id="sim-progress-fill"></i></div>
            </div>
          </div>
        </div>

        <div class="sim-controls">
          <button type="button" class="sim-play" id="sim-play" aria-label="${esc(t('simulation.play'))}">${icon('play')}</button>
          <button type="button" class="btn-icon" id="sim-reset" aria-label="${esc(t('simulation.reset'))}">${icon('reset')}</button>
          <div class="sim-slider-wrap">
            <input type="range" id="sim-slider" min="0" max="1000" value="0" aria-label="${esc(t('simulation.timelineLabel'))}">
            <span id="sim-progress-label">${esc(t('simulation.yearOf', { n: '0', total: fmt(Math.ceil(p.timelineYears)) }))}</span>
          </div>
          <div class="sim-speed">
            <label for="sim-speed" class="tiny muted">${esc(t('simulation.speed'))}</label>
            <select id="sim-speed">
              <option value="0.5">${esc(t('simulation.speedHalf'))}</option>
              <option value="1" selected>${esc(t('simulation.speedOne'))}</option>
              <option value="2">${esc(t('simulation.speedTwo'))}</option>
            </select>
          </div>
          <button type="button" class="btn-icon" id="sim-orbit" aria-label="${esc(t('simulation.orbit'))}" title="${esc(t('simulation.orbit'))}">${icon('rotate')}</button>
        </div>
        <div class="sim-views" role="group" aria-label="${esc(t('simulation.viewLabel'))}">
          <button type="button" class="sim-view-btn is-active" data-sim-view="overview">${esc(t('simulation.treeView'))}</button>
          <button type="button" class="sim-view-btn" data-sim-view="canopy">${esc(t('simulation.canopyView'))}</button>
          <button type="button" class="sim-view-btn" data-sim-view="fruit">${esc(t('simulation.fruitView'))}</button>
          <button type="button" class="sim-view-btn" data-sim-view="ground">${esc(t('simulation.groundView'))}</button>
          <button type="button" class="btn btn-primary btn-sm" id="sim-record" style="margin-inline-start:auto">${icon('video')}${esc(t('simulation.record'))}</button>
        </div>
      </div>

      <aside class="sim-side">
        <div id="sim-detail-holder">${simSideMarkup(p, p.currentStage)}</div>
        <div class="card sim-metrics" id="sim-metrics"></div>
        <div class="card guide-card sim-record">
          <h3>${icon('pin')}${esc(t('simulation.environmentTitle'))}</h3>
          <div class="metric-row"><span>${esc(t('simulation.regionLabel'))}</span><strong>${esc(pick(p.region.name))}</strong></div>
          <div class="metric-row"><span>${esc(t('simulation.soilLabel'))}</span><strong>${esc(pick(p.soil.name))}</strong></div>
          <div class="metric-row"><span>${esc(t('simulation.irrigationLabel'))}</span><strong>${esc(pick(p.irrigation.name))}</strong></div>
          <div class="metric-row"><span>${esc(t('simulation.methodLabel'))}</span><strong>${esc(pick(p.method.name))}</strong></div>
        </div>
      </aside>
    </div>`;

  updateSimSide(p.currentStage);
  mountSimulation(p);
}

async function mountSimulation(p) {
  const token = ++simToken;
  const mount = document.getElementById('sim-stage');
  if (!mount) return;
  try {
    const module = await import('./simulation.js');
    if (token !== simToken || !document.getElementById('sim-stage')) return;
    currentSim = module.initSimulation({
      mount,
      plan: p,
      onStageChange: updateSimSide
    });
  } catch (error) {
    console.error('Simulation failed:', error);
    if (mount) mount.innerHTML = `<div class="sim-stage-loading">${esc(t('simulation.noProfileLead'))}</div>`;
  }
}

/* ============================================================
   EVENTS
   ============================================================ */
document.addEventListener('click', event => {
  const langBtn = event.target.closest('[data-lang]');
  if (langBtn) {
    setLang(langBtn.dataset.lang);
    return;
  }

  const navLink = event.target.closest('#main-nav a');
  if (navLink) {
    header.classList.remove('menu-open');
    updateChrome();
  }
});

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    header.classList.toggle('menu-open');
    updateChrome();
  });
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('menu-open')) {
    header.classList.remove('menu-open');
    updateChrome();
  }
});

document.addEventListener('langchange', () => {
  render();
  updateChrome();
});

app.addEventListener('click', event => {
  const choice = event.target.closest('[data-choice]');
  if (choice && wizard) {
    const { choice: type, value } = choice.dataset;
    wizard.draft[type] = value;
    if (type === 'treeId') {
      const species = getSpecies(value);
      wizard.draft.varietyId = species.varieties[0].id;
      wizard.draft.methodId = species.defaultMethod;
      renderSetup();
      return;
    }
    if (type === 'varietyId') {
      updateChoiceUI('varietyId', value);
    } else if (type === 'methodId') {
      updateChoiceUI('methodId', value);
    } else {
      updateChoiceUI(type, value);
    }
    updatePreview();
    return;
  }

  const backBtn = event.target.closest('[data-setup-back]');
  if (backBtn && wizard) {
    if (wizard.step > 1) {
      wizard.step -= 1;
      renderSetup();
    }
    return;
  }

  const nextBtn = event.target.closest('[data-setup-next]');
  if (nextBtn && wizard) {
    if (wizard.step < 3) {
      wizard.step += 1;
      renderSetup();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Save
    const nameInput = document.getElementById('farm-name');
    const dateInput = document.getElementById('planting-date');
    const countInput = document.getElementById('tree-count');
    const areaInput = document.getElementById('area');
    if (nameInput) wizard.draft.farmName = nameInput.value.trim().slice(0, 60);
    if (dateInput) wizard.draft.plantingDate = dateInput.value || wizard.draft.plantingDate;
    if (countInput) wizard.draft.treeCount = Number(countInput.value) || 1;
    if (areaInput) wizard.draft.area = Number(areaInput.value) || 1;
    const isEdit = !!profile;
    saveProfile(wizard.draft);
    wizard = null;
    showToast(isEdit ? t('setup.update') + ' ✓' : t('setup.create') + ' ✓');
    location.hash = '#/dashboard';
    return;
  }

  const statusBtn = event.target.closest('[data-task-status]');
  if (statusBtn) {
    taskFilter.status = statusBtn.dataset.taskStatus;
    renderTasks();
    return;
  }

  const resetBtn = event.target.closest('[data-tasks-reset]');
  if (resetBtn) {
    if (window.confirm(t('tasks.resetConfirm'))) {
      taskState.done = {};
      saveTasks();
      renderTasks();
      showToast(t('common.reset') + ' ✓');
    }
    return;
  }

  const viewBtn = event.target.closest('[data-sim-view]');
  if (viewBtn && currentSim) {
    document.querySelectorAll('[data-sim-view]').forEach(btn => btn.classList.toggle('is-active', btn === viewBtn));
    currentSim.setView(viewBtn.dataset.simView);
  }
});

app.addEventListener('change', event => {
  const checkbox = event.target.closest('input[data-task-id]');
  if (checkbox) {
    toggleTask(checkbox.dataset.taskId);
    return;
  }

  const monthSelect = event.target.closest('[data-task-month]');
  if (monthSelect) {
    taskFilter.month = monthSelect.value;
    renderTasks();
    return;
  }
  const catSelect = event.target.closest('[data-task-cat]');
  if (catSelect) {
    taskFilter.cat = catSelect.value;
    renderTasks();
    return;
  }

  // Setup step 3 fields
  if (wizard && wizard.step === 3) {
    const target = event.target;
    if (target.id === 'farm-name') wizard.draft.farmName = target.value.trim().slice(0, 60);
    if (target.id === 'planting-date') wizard.draft.plantingDate = target.value || wizard.draft.plantingDate;
    if (target.id === 'tree-count') wizard.draft.treeCount = Number(target.value) || 1;
    if (target.id === 'area') wizard.draft.area = Number(target.value) || 1;
    updatePreview();
  }
});

app.addEventListener('input', event => {
  if (!wizard || wizard.step !== 3) return;
  const target = event.target;
  if (target.id === 'farm-name') wizard.draft.farmName = target.value.trim().slice(0, 60);
  if (target.id === 'planting-date') wizard.draft.plantingDate = target.value || wizard.draft.plantingDate;
  if (target.id === 'tree-count') wizard.draft.treeCount = Number(target.value) || 1;
  if (target.id === 'area') wizard.draft.area = Number(target.value) || 1;
  updatePreview();
});

/* ---------- init ---------- */
initI18n();
ensureTaskState();
render();
updateChrome();
