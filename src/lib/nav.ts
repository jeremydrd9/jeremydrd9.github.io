import { LANGS, LANG_NAMES, flagImg, localPath, type Lang } from '../consts';
import { GROUP_NAV, TOOL_GROUPS, TOOL_NAV, type ToolKey } from '../i18n/toolnav';
import { t } from './i18n';
import { toolIcon } from './toolIcons';

/* Liens de l'en-tête, communs aux pages Astro (Nav.astro) et aux pages historiques (legacy.ts).
   Peu de liens, exprès : « Comment ça marche » et « FAQ » sont dans le pied de page.
   Sur ordinateur : une ligne de liens, « Outils » ouvre un panneau avec une icône par outil.
   Sur mobile : un bouton menu qui ouvre les outils, les autres liens et les langues. */
export type ToolLink = { key: ToolKey; url: string };
export type NavItem = { href: string; label: string; tools?: ToolLink[] };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.500l6 6 6-6"/></svg>';

export function navItems(lang: Lang, extras: { guides: string | null; tools: string | null; toolLinks?: ToolLink[] }): NavItem[] {
  return [
    ...(extras.tools ? [{ href: extras.tools, label: t(lang, 'c.tools'), tools: extras.toolLinks ?? [] }] : []),
    ...(lang === 'en' ? [{ href: '/products/', label: t(lang, 'c.products') }] : []),
    ...(extras.guides ? [{ href: extras.guides, label: t(lang, 'c.guides') }] : []),
  ];
}
const toolRows = (tools: ToolLink[], lang: Lang) => tools.map(({ key, url }) => {
  const [name, sub] = TOOL_NAV[lang][key];
  return `<a class="tl" href="${esc(url)}">${toolIcon(key)}<span class="tl-t"><b>${esc(name)}</b><small>${esc(sub)}</small></span></a>`;
}).join('');

const toolGroups = (tools: ToolLink[], lang: Lang) => TOOL_GROUPS.map((keys, i) => {
  const rows = tools.filter((x) => keys.includes(x.key));
  return rows.length ? `<div class="tl-g"><p class="tl-h">${esc(GROUP_NAV[lang][i])}</p>${toolRows(rows, lang)}</div>` : '';
}).join('');

export const navLinksHtml = (items: NavItem[], lang: Lang) =>
  `<ul class="nav-links">${items.map((i) => i.tools?.length
    ? `<li class="has-drop"><a href="${esc(i.href)}">${esc(i.label)}${CHEV}</a><div class="drop"><div class="drop-in">${toolGroups(i.tools, lang)}</div></div></li>`
    : `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join('')}</ul>`;

export const navMenuHtml = (items: NavItem[], lang: Lang, alternates: Partial<Record<Lang, string>> = {}) => {
  const tools = items.find((i) => i.tools?.length);
  return `<div class="nav-more"><button class="nav-burger" id="navBtn" aria-expanded="false" aria-controls="navMenu" aria-label="${esc(t(lang, 'c.nav.menu'))}">` +
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="b1" d="M5 9h14"/><path class="b2" d="M5 15h14"/></svg></button>` +
    `<div class="nav-menu" id="navMenu">` +
    (tools ? `<div class="nm-tools">${toolGroups(tools.tools!, lang)}</div>` : '') +
    `<div class="nm-links">${items.map((i) => `<a href="${esc(i.href)}">${esc(i.label)}</a>`).join('')}</div>` +
    `<details class="nm-lang"><summary><span>${flagImg(lang, 20)}${LANG_NAMES[lang]}</span>${CHEV}</summary><div class="nm-langs">` +
    LANGS.map((l) => `<button type="button" data-lang="${l}" data-href="${esc(alternates[l] ?? localPath(l, '/'))}" aria-current="${l === lang}">${flagImg(l)}${LANG_NAMES[l]}</button>`).join('') +
    `</div></details></div></div>`;
};
