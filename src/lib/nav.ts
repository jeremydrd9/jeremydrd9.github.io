import { localPath, type Lang } from '../consts';
import { t } from './i18n';

/* Liens de l'en-tête, communs aux pages Astro (Nav.astro) et aux pages historiques (legacy.ts).
   Sur ordinateur : une ligne de liens. Sur mobile : un bouton menu qui ouvre la même liste. */
export type NavItem = { href: string; label: string };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function navItems(lang: Lang, extras: { guides: string | null; tools: string | null }): NavItem[] {
  const home = localPath(lang, '/');
  return [
    { href: home + '#how', label: t(lang, 'nav.how') },
    ...(extras.tools ? [{ href: extras.tools, label: t(lang, 'c.tools') }] : []),
    ...(lang === 'en' ? [{ href: '/products/', label: t(lang, 'c.products') }] : []),
    ...(extras.guides ? [{ href: extras.guides, label: t(lang, 'c.guides') }] : []),
    { href: home + '#faq', label: t(lang, 'nav.faq') },
  ];
}
export const navLinksHtml = (items: NavItem[]) =>
  `<ul class="nav-links">${items.map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join('')}</ul>`;
export const navMenuHtml = (items: NavItem[], lang: Lang) =>
  `<div class="nav-more"><button class="nav-burger" id="navBtn" aria-haspopup="true" aria-expanded="false" aria-label="${esc(t(lang, 'c.nav.menu'))}">` +
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>` +
  `<div class="lang-menu nav-menu" id="navMenu" role="menu">${items.map((i) => `<a href="${esc(i.href)}" role="menuitem">${esc(i.label)}</a>`).join('')}</div></div>`;
