// Idiomas. El idioma se guarda en localStorage ('misjuegos.idioma') y lo comparten
// el portal y todos los juegos de la página. Los textos se escriben en español en el
// código; si el idioma es otro, una capa de traducción los cambia al mostrarse.

export type Lang = 'es' | 'en';
export const LANGS: Record<Lang, string> = { es: 'Español', en: 'English' };
const KEY = 'misjuegos.idioma';

function detect(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'es' || v === 'en') return v;
  } catch { /* sin acceso */ }
  return (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
}

export const lang: Lang = detect();

export function setLang(l: Lang) {
  localStorage.setItem(KEY, l);
  location.reload();
}

import { EN, RULES_EN } from './i18n-en.ts';

/** Traduce un texto corto escrito en español (para usar en el código). */
export function t(s: string): string {
  return lang === 'es' ? s : (EN[s] ?? s);
}

function trText(s: string): string {
  if (lang === 'es') return s;
  const exact = EN[s];
  if (exact !== undefined) return exact;
  for (const [re, fn] of RULES_EN) {
    const m = s.match(re);
    if (m) return fn(m);
  }
  return s;
}

// ---------- Traducción automática del DOM ----------
function skip(el: Element | null) {
  return !el || !!el.closest('[translate="no"], script, style, textarea, canvas');
}

function translateTextNode(n: Text) {
  if (skip(n.parentElement)) return;
  const v = n.nodeValue ?? '';
  const trimmed = v.trim();
  if (!trimmed || !/[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(trimmed)) return;
  const out = trText(trimmed);
  if (out !== trimmed) n.nodeValue = v.replace(trimmed, out);
}

function translateAttrs(el: Element) {
  if (skip(el)) return;
  for (const a of ['placeholder', 'title', 'aria-label', 'label']) {
    const v = el.getAttribute(a);
    if (v) {
      const out = trText(v);
      if (out !== v) el.setAttribute(a, out);
    }
  }
}

function translateTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root as Text); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  translateAttrs(root as Element);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n: Node | null;
  while ((n = walker.nextNode())) {
    if (n.nodeType === Node.TEXT_NODE) translateTextNode(n as Text);
    else translateAttrs(n as Element);
  }
}

/** Traduce todo lo que se muestre dentro de `root`, también lo que se agregue después. */
export function startAutoTranslate(root: HTMLElement) {
  document.documentElement.lang = lang;
  if (lang === 'es') return;
  translateTree(root);
  new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === 'childList') m.addedNodes.forEach(translateTree);
      else if (m.type === 'characterData') translateTextNode(m.target as Text);
      else if (m.type === 'attributes') translateAttrs(m.target as Element);
    }
  }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'label'] });
}
