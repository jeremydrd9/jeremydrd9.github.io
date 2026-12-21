import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { sitemapGroups } from '../lib/sitemap';

/* Index des plans de site, à la même adresse qu'avant : rien à redéclarer dans la Search Console. */
export const GET: APIRoute = async () => {
  const files = [...(await sitemapGroups())].map(([file, urls]) => `  <sitemap>\n    <loc>${SITE}/sitemaps/${file}.xml</loc>\n    <lastmod>${urls.map((u) => u.lastmod).sort().pop()}</lastmod>\n  </sitemap>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files.join('\n')}\n</sitemapindex>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
