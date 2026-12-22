import type { APIRoute } from 'astro';
import { SITE } from '../../consts';
import { sitemapGroups, type Url } from '../../lib/sitemap';

export async function getStaticPaths() {
  return [...(await sitemapGroups())].map(([file, urls]) => ({ params: { file }, props: { urls } }));
}
export const GET: APIRoute = ({ props }) => {
  const urls = props.urls as Url[];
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
