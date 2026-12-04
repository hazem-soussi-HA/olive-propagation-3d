/* ============================================================
   Trilingual content layer — Arabic (default), French, English
   ============================================================ */
import ar from './ar.js';
import fr from './fr.js';
import en from './en.js';

export const LANGS = ['ar', 'fr', 'en'];
export const DICTS = { ar, fr, en };
export const LANG_KEY = 'ardi.lang';

let current = readStoredLang();

function readStoredLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* storage may be disabled */ }
  return 'ar';
}

function getPath(obj, path) {
  return path.split('.').reduce((acc, part) => {
    if (acc == null) return undefined;
    return acc[part];
  }, obj);
}

export function getLang() {
  return current;
}

export function isRTL(lang = current) {
  return lang === 'ar';
}

export function t(path, vars = {}) {
  const value = getPath(DICTS[current], path) ?? getPath(DICTS.ar, path);
  if (typeof value !== 'string') return value ?? path;
  return value.replace(/\{(\w+)\}/g, (_, key) => (
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`
  ));
}

export function tArray(path) {
  const value = t(path);
  return Array.isArray(value) ? value : [];
}

/** Localized value helper: pick({ar,fr,en}) */
export function pick(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[current] ?? value.ar ?? '';
}

export function formatNumber(value, options = {}) {
  const locale = current === 'ar' ? 'ar-TN-u-nu-latn' : current === 'fr' ? 'fr-TN' : 'en-TN';
  try {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 1, ...options }).format(value);
  } catch {
    return String(value);
  }
}

export function formatMonth(monthIndex) {
  const list = t('common.monthsList');
  return Array.isArray(list) ? list[monthIndex] || '' : '';
}

export function applyMeta() {
  const title = t('meta.title');
  const description = t('meta.description');
  document.title = title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', t('meta.ogTitle'));
  setMeta('meta[property="og:description"]', 'content', t('meta.ogDescription'));
  setMeta('meta[property="og:locale"]', 'content', t('meta.ogLocale'));
  setMeta('meta[name="twitter:title"]', 'content', t('meta.ogTitle'));
  setMeta('meta[name="twitter:description"]', 'content', t('meta.ogDescription'));

  document.documentElement.lang = current;
  document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
  document.documentElement.dataset.lang = current;
}

export function applyStaticTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  root.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
  });
  root.querySelectorAll('[data-i18n-alt]').forEach(el => {
    el.setAttribute('alt', t(el.dataset.i18nAlt));
  });
  root.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
}

export function setLang(lang, { silent = false } = {}) {
  if (!LANGS.includes(lang)) return;
  const changed = lang !== current;
  current = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
  applyMeta();
  applyStaticTranslations();
  if (changed && !silent) {
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }
}

export function initI18n() {
  applyMeta();
  applyStaticTranslations();
  document.documentElement.lang = current;
  document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
  document.documentElement.dataset.lang = current;
}
