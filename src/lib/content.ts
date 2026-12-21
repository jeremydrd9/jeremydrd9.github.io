import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGS, localPath, type Lang } from '../consts';
import { TOOL_ORDER } from '../i18n/toolnav';

type Name = 'guides' | 'tools' | 'pages' | 'is-it-acne';
export const entryLang = (e: { id: string }) => e.id.split('/')[0] as Lang;
export const entrySlug = (e: { id: string }) => e.id.split('/').slice(1).join('/');

/** Entrées publiées (les brouillons ne sortent qu'en développement). */
export async function published<N extends Name>(name: N): Promise<CollectionEntry<N>[]> {
  const all = await getCollection(name);
  return all.filter((e) => import.meta.env.DEV || !e.data.draft);
}

/** Temps de lecture en minutes (200 mots par minute). */
export const readMin = (e: { body?: string }) => Math.max(1, Math.round((e.body ?? '').split(/\s+/).filter(Boolean).length / 200));

export function entryUrl(name: Name, e: { id: string }): string {
  const slug = entrySlug(e);
  return localPath(entryLang(e), name === 'pages' ? `/${slug}/` : `/${name}/${slug}/`);
}

/** URL de la même page dans chaque langue où elle existe. */
export function alternatesOf(name: Name, all: { id: string; data: { key: string } }[], key: string): Partial<Record<Lang, string>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const l of LANGS) {
    const e = all.find((x) => x.data.key === key && entryLang(x) === l);
    if (e) out[l] = entryUrl(name, e);
  }
  return out;
}

/** Articles du blog (Pushrank) en ligne : les dépubliés ne sortent nulle part. */
export async function blogPosts() {
  return (await getCollection('blog')).filter((p) => p.data.published).sort((a, b) => +b.data.publishedAt - +a.data.publishedAt);
}
export const blogUrl = (p: { data: { lang: Lang; slug: string } }) => localPath(p.data.lang, `/blog/${p.data.slug}/`);

/** Liens ajoutés au pied de page : guides, outils et blog, s'il y en a dans la langue. */
export async function footerLinks(lang: Lang) {
  const [guides, tools] = [await published('guides'), await published('tools')];
  const blog = await blogPosts();
  const pages = await published('pages');
  const page = (key: string) => { const e = pages.find((x) => x.data.key === key && entryLang(x) === lang); return e ? entryUrl('pages', e) : null; };
  return {
    editorial: page('editorial-policy'), method: page('methodology'),
    blog: blog.some((p) => p.data.lang === lang) ? localPath(lang, '/blog/') : null,
    guides: guides.some((g) => entryLang(g) === lang) ? localPath(lang, '/guides/') : null,
    tools: tools.some((x) => entryLang(x) === lang) ? localPath(lang, '/tools/') : null,
    /* Menu « Outils » de l'en-tête : un lien par outil publié dans la langue. */
    toolLinks: TOOL_ORDER.flatMap((key) => { const e = tools.find((x) => x.data.tool === key && entryLang(x) === lang); return e ? [{ key, url: entryUrl('tools', e) }] : []; }),
  };
}
