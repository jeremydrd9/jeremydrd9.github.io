import fs from 'node:fs';
import path from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';
import { CONTENT_LANGS, LANGS, LANG_NAMES, OG_LOCALE, RTL, SITE, flagImg, type Lang } from '../consts';
import { legacyDicts } from './i18n';
import { navItems, navLinksHtml, navMenuHtml, type ToolLink } from './nav';

/* Pages écrites à la main avant Astro (legacy/*.html). On les reprend telles quelles et on fabrique
   au build une vraie page par langue : textes traduits dans le HTML, URL propre, hreflang.
   `langs` : langues où la page existe ; `lastmod` : à mettre à jour quand le fichier change. */
export const LEGACY_PAGES: Record<string, { langs: readonly Lang[]; lastmod: string; priority: number }> = {
  index: { langs: LANGS, lastmod: '2026-11-03', priority: 1.0 },
  technology: { langs: LANGS, lastmod: '2026-10-29', priority: 0.6 },
  about: { langs: LANGS, lastmod: '2026-10-29', priority: 0.5 },
  careers: { langs: CONTENT_LANGS, lastmod: '2026-10-29', priority: 0.3 },
  privacy: { langs: ['en'], lastmod: '2026-07-08', priority: 0.3 },
  terms: { langs: ['en'], lastmod: '2025-03-31', priority: 0.3 },
};

/** Captures d'app disponibles par langue (public/assets/app/<lang>/), repli sur l'anglais. */
const SHOTS: Partial<Record<Lang, string[]>> = {
  en: ['dashboard', 'routine', 'evolution', 'today', 'quiz', 'coach', 'food-scan', 'product-scan', 'scan', 'cause'],
  fr: ['dashboard', 'routine', 'evolution', 'today', 'quiz', 'coach', 'food-scan', 'product-scan', 'cause'],
  de: ['dashboard', 'routine', 'evolution', 'today', 'quiz', 'cause'],
};
const AGE_WORD: Record<Lang, string> = {
  en: '', fr: ' ans', de: ' Jahre', es: ' años', it: ' anni', pt: ' anos', nl: ' jaar', pl: ' l.', sv: ' år', da: ' år',
  nb: ' år', fi: ' v', cs: ' let', ro: ' ani', el: ' ετών', he: '', ko: '세',
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s: string) => esc(s).replace(/"/g, '&quot;');

/** URL publique d'une page historique. L'accueil est un dossier, les autres gardent leur .html. */
export function legacyUrl(name: string, lang: Lang): string {
  const l = LEGACY_PAGES[name].langs.includes(lang) ? lang : 'en';
  const prefix = l === 'en' ? '' : `/${l}`;
  return name === 'index' ? `${prefix}/` : `${prefix}/${name}.html`;
}

function setMeta(root: HTMLElement, selector: string, value: string) {
  const el = root.querySelector(selector);
  if (el) el.setAttribute('content', value);
}

export type FooterExtras = { guides: string | null; tools: string | null; toolLinks?: ToolLink[]; editorial?: string | null; method?: string | null; labels: { guides: string; tools: string; editorial: string; method: string } };

export function renderLegacy(name: string, lang: Lang, extras?: FooterExtras): string {
  const page = LEGACY_PAGES[name];
  const root = parse(fs.readFileSync(path.resolve('legacy', `${name}.html`), 'utf8'), { comment: true });
  const dict = lang === 'en' ? {} : legacyDicts()[lang] || {};
  const head = root.querySelector('head')!;
  head.insertAdjacentHTML('beforeend', '<script src="/analytics.js?v=3" defer></script>\n');
  const body = root.querySelector('body')!;
  const pg = body.getAttribute('data-page') ? body.getAttribute('data-page') + '.' : '';

  // Textes
  for (const el of root.querySelectorAll('[data-i18n]')) {
    const v = dict[el.getAttribute('data-i18n')!];
    if (v != null) el.set_content(esc(v));
  }
  for (const el of root.querySelectorAll('[data-i18n-html]')) {
    const v = dict[el.getAttribute('data-i18n-html')!];
    if (v != null) el.set_content(v);
  }
  for (const el of root.querySelectorAll('[data-age]')) el.set_content('· ' + el.getAttribute('data-age') + AGE_WORD[lang]);
  for (const img of root.querySelectorAll('img[data-shot]')) {
    const shot = img.getAttribute('data-shot')!;
    img.setAttribute('src', `/assets/app/${SHOTS[lang]?.includes(shot) ? lang : 'en'}/${shot}.jpg`);
  }
  for (const a of root.querySelectorAll('a[data-mail]')) {
    const k = a.getAttribute('data-mail')!;
    const sub = dict[k + '.s'] || a.getAttribute('data-subject') || '';
    const txt = dict[k + '.b'] || a.getAttribute('data-body') || '';
    a.setAttribute('href', `mailto:contact@acne-track.com?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(txt)}`);
  }

  // Chemins relatifs -> absolus, puis liens internes vers la même langue
  const pageLink = /^\/?([a-z]+)\.html(#.*)?$/;
  for (const el of root.querySelectorAll('[src],[href]')) {
    for (const attr of ['src', 'href']) {
      let v = el.getAttribute(attr);
      if (!v || /^(https?:|\/\/|#|mailto:|data:|tel:)/.test(v)) continue;
      if (!v.startsWith('/')) v = '/' + v;
      if (el.tagName === 'A') {
        const m = v.match(pageLink);
        if (m && LEGACY_PAGES[m[1]]) v = legacyUrl(m[1], lang) + (m[2] || '');
        else if (v === '/' || v.startsWith('/#')) v = legacyUrl('index', lang) + v.slice(1);
      }
      el.setAttribute(attr, v);
    }
  }

  // En-tête : mêmes liens que sur les pages Astro (ligne de liens sur ordinateur, menu sur mobile)
  const nav = root.querySelector('#nav');
  if (nav && extras) {
    const items = navItems(lang, extras);
    nav.querySelector('.brand')?.insertAdjacentHTML('afterend', '\n    ' + navLinksHtml(items, lang));
    nav.querySelector('.nav-right')?.insertAdjacentHTML('beforeend', navMenuHtml(items, lang) + '\n    ');
  }

  // Pied de page : liens vers les guides et les outils, quand ils existent dans la langue
  const addLink = (colKey: string, beforeKey: string, href: string | null, label: string) => {
    const ul = root.querySelector(`footer h5[data-i18n="${colKey}"]`)?.parentNode.querySelector('ul');
    const before = ul?.querySelector(`a[data-i18n="${beforeKey}"]`)?.parentNode;
    if (href && before) before.insertAdjacentHTML('beforebegin', `<li><a href="${href}">${esc(label)}</a></li>`);
  };
  if (extras) {
    addLink('foot.product', 'nav.faq', extras.guides, extras.labels.guides);
    addLink('foot.product', 'foot.techpage', extras.tools, extras.labels.tools);
    addLink('foot.company', 'foot.careers', extras.editorial ?? null, extras.labels.editorial);
    addLink('foot.company', 'foot.careers', extras.method ?? null, extras.labels.method);
  }

  // Sélecteur de langue : une entrée par langue du site, chaque bouton connaît l'URL de la page dans sa langue
  const menu = root.querySelector('#langMenu');
  if (menu) menu.set_content(LANGS.map((l) => `<button data-lang="${l}" role="menuitem"><span>${flagImg(l)}${LANG_NAMES[l]}</span></button>`).join(''));
  const footLangs = root.querySelector('footer h5[data-i18n="foot.languages"]')?.parentNode.querySelector('ul');
  if (footLangs) footLangs.set_content(LANGS.map((l) => `<li><button type="button" data-lang="${l}">${flagImg(l, 16)}${LANG_NAMES[l]}</button></li>`).join(''));
  for (const b of root.querySelectorAll('[data-lang]')) {
    const l = b.getAttribute('data-lang') as Lang;
    b.setAttribute('data-href', page.langs.includes(l) ? legacyUrl(name, l) : legacyUrl('index', l));
    b.setAttribute('aria-current', l === lang ? 'true' : 'false');
  }
  root.querySelector('#langLabel')?.set_content(lang.toUpperCase());
  root.querySelector('#langBtn svg')?.replaceWith(flagImg(lang, 20).replace(' loading="lazy"', ''));

  // Tête de page
  root.querySelector('html')!.setAttribute('lang', lang);
  if (RTL.includes(lang)) root.querySelector('html')!.setAttribute('dir', 'rtl');
  const url = SITE + legacyUrl(name, lang);
  const title = dict[pg + 'meta.title'];
  const desc = dict[pg + 'meta.description'];
  if (title) {
    head.querySelector('title')!.set_content(esc(title));
    setMeta(head, 'meta[property="og:title"]', title);
    setMeta(head, 'meta[name="twitter:title"]', title);
  }
  if (desc) {
    setMeta(head, 'meta[name="description"]', desc);
    setMeta(head, 'meta[property="og:description"]', desc);
    setMeta(head, 'meta[name="twitter:description"]', desc);
  }
  setMeta(head, 'meta[property="og:url"]', url);
  setMeta(head, 'meta[property="og:locale"]', OG_LOCALE[lang]);
  head.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  const alternates = head.querySelectorAll('link[rel="alternate"][hreflang]');
  const tags = page.langs.length > 1
    ? [...page.langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE + legacyUrl(name, l)}">`),
       `<link rel="alternate" hreflang="x-default" href="${SITE + legacyUrl(name, 'en')}">`].join('\n  ')
    : '';
  alternates.slice(1).forEach((el) => el.remove());
  if (alternates[0]) alternates[0].replaceWith(tags);
  else if (tags) head.querySelector('link[rel="canonical"]')?.insertAdjacentHTML('afterend', '\n  ' + tags);

  // Fil d'Ariane en données structurées pour les pages autres que l'accueil
  if (name !== 'index') {
    const pageName = head.querySelector('title')!.text.split(' | ')[0].trim();
    const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'AcneTrack', item: SITE + legacyUrl('index', lang) },
      { '@type': 'ListItem', position: 2, name: pageName, item: url }] };
    head.insertAdjacentHTML('beforeend', `<script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n`);
  }

  // Données structurées : l'URL et la langue suivent la page ; la FAQ est relue dans le HTML traduit
  for (const s of head.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(s.text);
      if (data['@type'] === 'FAQPage') {
        data.mainEntity = root.querySelectorAll('.faq details').map((d) => ({
          '@type': 'Question', name: d.querySelector('summary span')!.text.trim(),
          acceptedAnswer: { '@type': 'Answer', text: d.querySelector('.a')!.text.replace(/\s+/g, ' ').trim() },
        }));
        data['@id'] = url + '#faq';
      } else if (lang !== 'en') {
        for (const node of data['@graph'] || [data]) {
          if (node['@type'] === 'WebPage') { node.url = url; node.inLanguage = lang; if (title) node.name = title; }
        }
      }
      s.set_content('\n' + JSON.stringify(data, null, 2) + '\n');
    } catch { /* bloc laissé tel quel */ }
  }

  // Les traductions ne sont plus chargées dans le navigateur
  for (const s of root.querySelectorAll('script[src]')) {
    if (/\/i18n(-pages)?\.js/.test(s.getAttribute('src')!)) s.remove();
  }
  return root.toString().replace(/\n{3,}/g, '\n\n');
}
