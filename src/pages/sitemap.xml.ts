import type { APIRoute } from 'astro';
import { LANGS, SITE, localPath, type Lang } from '../consts';
import { LEGACY_PAGES, legacyUrl } from '../lib/legacy';
import { alternatesOf, blogPosts, blogUrl, entryLang, entryUrl, published } from '../lib/content';
import { PEOPLE, personUrl } from '../data/people';
import * as ing from '../programmatic/ingredients';
import * as mix from '../programmatic/pairs';
import * as prod from '../programmatic/products';

type Url = { loc: string; lastmod: string; priority: number; alternates: Partial<Record<Lang, string>> };

export const GET: APIRoute = async () => {
  const urls: Url[] = [];
  for (const [name, page] of Object.entries(LEGACY_PAGES)) {
    const alternates = Object.fromEntries(page.langs.map((l) => [l, legacyUrl(name, l)]));
    for (const l of page.langs) urls.push({ loc: legacyUrl(name, l), lastmod: page.lastmod, priority: page.priority, alternates });
  }
  for (const name of ['guides', 'tools', 'pages'] as const) {
    const all = await published(name);
    for (const e of all.filter((x) => !x.data.draft)) {
      urls.push({ loc: entryUrl(name, e), lastmod: e.data.updated.toISOString().slice(0, 10), priority: name === 'guides' ? 0.7 : name === 'tools' ? 0.9 : 0.4, alternates: alternatesOf(name, all, e.data.key) });
    }
    if (name !== 'pages' && all.some((x) => !x.data.draft)) {
      const live = all.filter((x) => !x.data.draft);
      const langs = LANGS.filter((l) => live.some((g) => entryLang(g) === l));
      const alternates = Object.fromEntries(langs.map((l) => [l, localPath(l, `/${name}/`)]));
      for (const l of langs) {
        const last = live.filter((g) => entryLang(g) === l).map((g) => +g.data.updated).sort().pop()!;
        urls.push({ loc: localPath(l, `/${name}/`), lastmod: new Date(last).toISOString().slice(0, 10), priority: 0.8, alternates });
      }
    }
  }
  // Pages générées : une par ingrédient et par paire d'actifs, dans les langues où elles existent.
  for (const t of ing.TOPICS) for (const l of LANGS) if (t[l]) urls.push({ loc: ing.topicUrl(t, l), lastmod: ing.PUBLISHED, priority: 0.6, alternates: ing.alternates(t) });
  for (const p of mix.PAIRS) for (const l of p.langs) urls.push({ loc: mix.pairUrl(p, l), lastmod: mix.PUBLISHED, priority: 0.6, alternates: mix.alternates(p) });
  // Pages produit, marque et classement (anglais, lot test du 11 déc 2026).
  const one = (loc: string, priority: number) => urls.push({ loc, lastmod: prod.PUBLISHED, priority, alternates: { en: loc } });
  one('/products/', 0.7);
  for (const c of prod.LIVE_CATS) one(prod.catUrl(c), 0.7);
  for (const b of prod.BRANDS) one(prod.brandUrl(b.key), 0.5);
  for (const p of prod.PRODUCTS) one(prod.productUrl(p), 0.5);
  for (const p of PEOPLE) one(personUrl(p), 0.4);
  // Blog (articles Pushrank publiés ; les dépubliés sortent du sitemap). Pas d'hreflang : un article = une langue.
  const posts = await blogPosts();
  for (const l of LANGS) {
    const mine = posts.filter((p) => p.data.lang === l);
    if (!mine.length) continue;
    const last = mine.map((p) => +p.data.updatedAt).sort().pop()!;
    urls.push({ loc: localPath(l, '/blog/'), lastmod: new Date(last).toISOString().slice(0, 10), priority: 0.6, alternates: {} });
  }
  for (const p of posts.filter((x) => x.data.robots.index !== false)) {
    urls.push({ loc: blogUrl(p), lastmod: p.data.updatedAt.toISOString().slice(0, 10), priority: 0.6, alternates: {} });
  }
  const body = urls.map((u) => {
    const alts = Object.keys(u.alternates).length > 1
      ? [...Object.entries(u.alternates).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE + p}"/>`),
         `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE + (u.alternates.en ?? u.loc)}"/>`].join('\n') + '\n'
      : '';
    return `  <url>\n    <loc>${SITE + u.loc}</loc>\n${alts}    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority.toFixed(1)}</priority>\n  </url>`;
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
