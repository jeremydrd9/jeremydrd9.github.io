/* Adresses du plan de site. /sitemap.xml est un index ; chaque type de page et chaque langue a son fichier (/sitemaps/<type>-<langue>.xml),
   pour que la Search Console montre quel type s'indexe et lequel bloque (plan Pushrank, 21 déc 2026). */
import { LANGS, SITE, localPath, type Lang } from '../consts';
import { LEGACY_PAGES, legacyUrl } from './legacy';
import { alternatesOf, blogPosts, blogUrl, entryLang, entryUrl, published } from './content';
import * as ing from '../programmatic/ingredients';
import * as mix from '../programmatic/pairs';
import * as lists from '../programmatic/lists';
import * as prod from '../programmatic/products';

export type Url = { loc: string; lastmod: string; priority: number; alternates: Partial<Record<Lang, string>> };
export type Typed = Url & { type: string; lang: Lang };

export async function sitemapUrls(): Promise<Typed[]> {
  const urls: Typed[] = [];
  const add = (type: string, lang: Lang, u: Url) => urls.push({ ...u, type, lang });
  for (const [name, page] of Object.entries(LEGACY_PAGES)) {
    const alternates = Object.fromEntries(page.langs.map((l) => [l, legacyUrl(name, l)]));
    for (const l of page.langs) add('pages', l, { loc: legacyUrl(name, l), lastmod: page.lastmod, priority: page.priority, alternates });
  }
  for (const name of ['guides', 'is-it-acne', 'tools', 'pages'] as const) {
    const all = await published(name);
    for (const e of all.filter((x) => !x.data.draft)) {
      add(name, entryLang(e), { loc: entryUrl(name, e), lastmod: e.data.updated.toISOString().slice(0, 10), priority: name === 'guides' || name === 'is-it-acne' ? 0.7 : name === 'tools' ? 0.9 : 0.4, alternates: alternatesOf(name, all, e.data.key) });
    }
    if (name !== 'pages' && all.some((x) => !x.data.draft)) {
      const live = all.filter((x) => !x.data.draft);
      const langs = LANGS.filter((l) => live.some((g) => entryLang(g) === l));
      const alternates = Object.fromEntries(langs.map((l) => [l, localPath(l, `/${name}/`)]));
      for (const l of langs) {
        const last = live.filter((g) => entryLang(g) === l).map((g) => +g.data.updated).sort().pop()!;
        add(name, l, { loc: localPath(l, `/${name}/`), lastmod: new Date(last).toISOString().slice(0, 10), priority: 0.8, alternates });
      }
    }
  }
  // Pages générées : une par ingrédient et par paire d'actifs, dans les langues où elles existent.
  for (const t of ing.TOPICS) for (const l of LANGS) if (t[l]) add('ingredients', l, { loc: ing.topicUrl(t, l), lastmod: ing.PUBLISHED, priority: 0.6, alternates: ing.alternates(t) });
  for (const p of mix.PAIRS) for (const l of p.langs) add('mix', l, { loc: mix.pairUrl(p, l), lastmod: mix.PUBLISHED, priority: 0.6, alternates: mix.alternates(p) });
  // Pages produit, marque et classement (anglais, lot test du 11 déc 2026).
  const one = (type: string, loc: string, priority: number, lastmod = prod.UPDATED) => add(type, 'en', { loc, lastmod, priority, alternates: { en: loc } });
  one('products', '/products/', 0.7, lists.LISTS_UPDATED);
  for (const c of prod.LIVE_CATS) one('lists', prod.catUrl(c), 0.7);
  for (const l of lists.LISTS) one('lists', lists.listUrl(l), 0.7, lists.LISTS_UPDATED);
  for (const b of prod.BRANDS.filter(prod.brandIndexed)) one('brands', prod.brandUrl(b.key), 0.5);
  for (const p of prod.PRODUCTS) one('products', prod.productUrl(p), 0.5);
  // Blog (articles Pushrank publiés ; les dépubliés sortent du sitemap). Pas d'hreflang : un article = une langue.
  const posts = await blogPosts();
  for (const l of LANGS) {
    const mine = posts.filter((p) => p.data.lang === l);
    if (!mine.length) continue;
    const last = mine.map((p) => +p.data.updatedAt).sort().pop()!;
    add('blog', l, { loc: localPath(l, '/blog/'), lastmod: new Date(last).toISOString().slice(0, 10), priority: 0.6, alternates: {} });
  }
  for (const p of posts.filter((x) => x.data.robots.index !== false)) {
    add('blog', p.data.lang as Lang, { loc: blogUrl(p), lastmod: p.data.updatedAt.toISOString().slice(0, 10), priority: 0.6, alternates: {} });
  }
  return urls;
}

export async function sitemapGroups(): Promise<Map<string, Typed[]>> {
  const groups = new Map<string, Typed[]>();
  for (const u of await sitemapUrls()) groups.set(`${u.type}-${u.lang}`, [...(groups.get(`${u.type}-${u.lang}`) ?? []), u]);
  return groups;
}
