import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Un fichier par page et par langue : src/content/<collection>/<langue>/<slug>.md
   `key` relie les traductions d'une même page (les slugs peuvent différer d'une langue à l'autre). */
const base = {
  title: z.string().max(65),
  description: z.string().min(70).max(165),
  h1: z.string().optional(),
  key: z.string(),
  published: z.coerce.date(),
  updated: z.coerce.date(),
  draft: z.boolean().default(false),
};

const guides = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/guides' }),
  schema: z.object({
    ...base,
    lead: z.string(),
    /* « En bref » : 3 à 6 phrases autonomes, affichées en tête d'article et reprises dans les données structurées. */
    summary: z.array(z.string().max(220)).min(3).max(6).optional(),
    cluster: z.string().optional(),
    /* Auteur : slug de src/data/people.ts, seulement si la personne a écrit l'article. Sans auteur : l'équipe AcneTrack. */
    author: z.string().optional(),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.string().url() })).min(2),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    related: z.array(z.string()).default([]),
  }),
});

/* « Acné ou autre chose ? » (plan Pushrank, type 11) : /is-it-acne/<slug>/. Même forme qu'un guide, plus la phrase du tableau de la page d'accueil de la rubrique. */
const isItAcne = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/is-it-acne' }),
  schema: z.object({
    ...base,
    lead: z.string(), card: z.string().max(140),
    summary: z.array(z.string().max(220)).min(3).max(6),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.string().url() })).min(2),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
    related: z.array(z.string()).default([]),
  }),
});

/* Outils : le texte est ici, le composant interactif est choisi par `tool` (src/tools/<tool>/). */
const tools = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/tools' }),
  schema: z.object({
    ...base,
    lead: z.string(),
    tool: z.enum(['comedogenic', 'fungal', 'mix', 'routine']),
    card: z.string().max(140),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.string().url() })).min(2),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
    related: z.array(z.string()).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/pages' }),
  schema: z.object({ ...base, lead: z.string().optional() }),
});

/* Blog : articles reçus de Pushrank (pushrank/lib.ts), un JSON par article. Ne pas éditer à la main :
   Pushrank renverrait l'ancienne version au prochain update. */
const blog = defineCollection({
  // id = nom du fichier (sinon Astro prendrait `slug`, qui peut se répéter d'une langue à l'autre).
  loader: glob({ pattern: '*.json', base: './src/content/blog', generateId: ({ entry }) => entry.replace(/\.json$/, '') }),
  schema: z.object({
    id: z.string(), slug: z.string(), lang: z.enum(['en', 'fr', 'de', 'es', 'it', 'pt', 'nl', 'pl', 'sv', 'da', 'nb', 'fi', 'cs', 'ro', 'el', 'he', 'ko']),
    title: z.string(), content: z.string(), excerpt: z.string().default(''),
    metaTitle: z.string(), metaDescription: z.string().default(''), focusKeyword: z.string().default(''),
    image: z.string().nullable().default(null), imageAlt: z.string().default(''),
    robots: z.object({ index: z.boolean().optional(), follow: z.boolean().optional(), noSnippet: z.boolean().optional(), noArchive: z.boolean().optional() }).default({}),
    published: z.boolean(), publishedAt: z.coerce.date(), updatedAt: z.coerce.date(),
  }),
});

export const collections = { guides, tools, pages, blog, 'is-it-acne': isItAcne };
