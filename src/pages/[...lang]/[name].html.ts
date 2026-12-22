import type { APIRoute } from 'astro';
import type { Lang } from '../../consts';
import { LEGACY_PAGES, renderLegacy } from '../../lib/legacy';
import { footerLinks } from '../../lib/content';
import { t } from '../../lib/i18n';

/* Pages historiques : /, /about.html, /fr/, /fr/about.html, etc. (voir src/lib/legacy.ts). */
export function getStaticPaths() {
  return Object.entries(LEGACY_PAGES).flatMap(([name, page]) =>
    page.langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang, name }, props: { name, lang } })));
}

export const GET: APIRoute = async ({ props }) => {
  const lang = props.lang as Lang;
  const extras = { ...(await footerLinks(lang)), labels: { guides: t(lang, 'c.guides'), tools: t(lang, 'c.tools'), editorial: t(lang, 'foot.editorial'), method: t(lang, 'foot.method') } };
  return new Response(renderLegacy(props.name as string, lang, extras), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
