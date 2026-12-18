/* Pages produit « <produit> : convient-il à une peau à tendance acnéique ? » (lot test du 11 déc 2026, anglais).
   Modèle inspiré de l'annuaire de Lovi (voir seo/research/lovi-trafic-2026-12-11.md), mais sans avis ni note inventés :
   tout est calculé par les règles des 3 outils (comédogène, acné fongique, mélange d'actifs) sur la liste INCI officielle. */
import A from '../tools/products/data-a.json';
import B from '../tools/products/data-b.json';
import PHOTOS from '../tools/products/photos.json';
import { check as comedoCheck } from '../tools/comedogenic/match';
import { check as fungalCheck } from '../tools/fungal/rules';
import { RULES as MIX_RULES, type Id } from '../tools/mix/rules';
import { STRINGS as MIX } from '../tools/mix/strings';
import { norm } from '../tools/inci';
import { TOPICS } from './ingredients';
import fs from 'node:fs';

/** Logo de la marque, ou ses initiales dans un rond quand l'app n'a pas de logo. */
const logoOf = (key: string, brand: string) => fs.existsSync(`public/assets/brands/${key}.png`) ? `/assets/brands/${key}.png`
  : 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><circle cx="48" cy="48" r="48" fill="#FCE3D3"/><text x="48" y="60" font-family="Arial,sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#B55A14">${brand.replace(/[^A-Za-z0-9 ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</text></svg>`);

const C_FILES = import.meta.glob('../tools/products/data-c.json', { eager: true }) as Record<string, any>;
const C_PRODUCTS: any[] = Object.values(C_FILES).flatMap((m) => (m.default ?? m).products ?? []);

export const PUBLISHED = '2026-12-11';
export type Cat = 'cleanser' | 'toner' | 'exfoliant' | 'serum' | 'treatment' | 'spot' | 'moisturizer' | 'sunscreen';
export type Raw = { id: string; brand: string; brandKey: string; name: string; category: Cat; actives: Id[]; spf?: number | null; inci?: string | null; source: string; sourceType: string; checked: string; texture?: string };

const RINSE: Cat[] = ['cleanser'];
const ACNE_ACTIVES: Id[] = ['bpo', 'salicylic', 'adapalene', 'tretinoin', 'retinol', 'azelaic', 'aha', 'niacinamide'];
const FRAGRANCE = /^((masking |natural )?fragrance|parfum|aroma|perfume|linalool|limonene|citral|geraniol|citronellol|eugenol|coumarin|benzyl (alcohol|benzoate|salicylate|cinnamate)|hexyl cinnamal|cinnamal|farnesol|isoeugenol|amyl cinnamal|alpha isomethyl ionone)$/;
const ESSENTIAL = /\b(flower|leaf|peel|bark|wood|herb|root|bud|needle|twig|rhizome|zest|blossom|stem)\b.*\boil\b/;
const ALCOHOL = /^(alcohol denat|alcohol|sd alcohol \w+|ethanol|denatured alcohol)$/;

/** « PARFUM / FRAGRANCE » ou « FRAGRANCE (PARFUM) » : chaque nom compte. */
const names = (raw: string) => [raw, ...raw.split(/[/()]+/)].map(norm).filter(Boolean);

export type Level = 'ok' | 'low' | 'mid' | 'high';
export type Product = Raw & {
  slug: string; photo: string | null; logo: string;
  rows: { raw: string; pos: number; comedo: number | null; fungal: string | null; fragrance: boolean; alcohol: boolean }[];
  pore: Level; poreHits: { raw: string; pos: number; r: number }[];
  fungal: 'feed' | 'mixed' | 'safe'; fungalHits: { raw: string; level: string }[];
  acneActives: Id[]; fragrance: string[]; alcohol: string[]; leaveOn: boolean; score: number;
};

function analyse(p: Raw): Product | null {
  if (!p.inci) return null;
  const co = comedoCheck(p.inci), fu = fungalCheck(p.inci);
  const rows = co.map((r, i) => {
    const k = norm(r.raw), all = names(r.raw);
    return { raw: r.raw, pos: r.pos, comedo: r.ing ? r.ing.r : null, fungal: fu[i]?.rule?.level ?? null,
      fragrance: all.some((n) => FRAGRANCE.test(n)) || ESSENTIAL.test(k), alcohol: all.some((n) => ALCOHOL.test(n)) };
  });
  // Liste illisible : on arrête le build plutôt que d'écrire « rien à signaler » sans donnée.
  if (rows.length < 4) throw new Error(`Liste INCI illisible pour ${p.id} : ${rows.length} ingrédient(s) lu(s)`);
  const leaveOn = !RINSE.includes(p.category);
  const poreHits = rows.filter((r) => (r.comedo ?? 0) >= 3).map((r) => ({ raw: r.raw, pos: r.pos, r: r.comedo! }));
  const top = (n: number, min: number) => poreHits.some((h) => h.pos <= n && h.r >= min);
  const pore: Level = leaveOn
    ? (top(10, 4) ? 'high' : top(10, 3) ? 'mid' : poreHits.length ? 'low' : 'ok')
    : (top(5, 4) ? 'mid' : poreHits.length ? 'low' : 'ok');
  const fungalHits = rows.filter((r) => r.fungal === 'feed' || r.fungal === 'mixed').map((r) => ({ raw: r.raw, level: r.fungal! }));
  const fungal = fungalHits.some((h) => h.level === 'feed') ? 'feed' : fungalHits.length ? 'mixed' : 'safe';
  const acneActives = p.actives.filter((a) => ACNE_ACTIVES.includes(a));
  const score = acneActives.length * 2 + { ok: 3, low: 2, mid: 0, high: -2 }[pore] + (fungal === 'safe' ? 1 : 0);
  const photo = (PHOTOS as any).photos[p.id]?.src ?? null;
  return { ...p, slug: p.id, photo, logo: logoOf(p.brandKey, p.brand), rows, pore, poreHits, fungal, fungalHits, acneActives,
    fragrance: rows.filter((r) => r.fragrance).map((r) => r.raw), alcohol: rows.filter((r) => r.alcohol).map((r) => r.raw), leaveOn, score };
}

const seen = new Set<string>();
export const PRODUCTS: Product[] = [...(A as any).products, ...(B as any).products, ...C_PRODUCTS]
  .filter((p: Raw) => p && p.id && !seen.has(p.id) && seen.add(p.id))
  .map(analyse).filter((p): p is Product => !!p)
  .sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));

export const productUrl = (p: Product) => `/products/${p.slug}/`;
export const brandUrl = (key: string) => `/brands/${key}/`;
export const BRANDS = [...new Map(PRODUCTS.map((p) => [p.brandKey, p.brand])).entries()]
  .map(([key, name]) => ({ key, name, products: PRODUCTS.filter((p) => p.brandKey === key) }))
  .sort((a, b) => b.products.length - a.products.length || a.name.localeCompare(b.name));

/** Une marque avec un seul produit répète la page du produit : hors de Google et du sitemap tant qu'elle n'en a pas deux. */
export const brandIndexed = (b: (typeof BRANDS)[number]) => b.products.length >= 2;

/* Pages « meilleurs X pour une peau acnéique » : une par catégorie qui a au moins 4 produits. */
export const CATS: { cat: Cat[]; slug: string; noun: string; title: string; h1: string }[] = [
  { cat: ['cleanser'], slug: 'best-face-wash-for-acne', noun: 'face washes', title: 'Best Face Wash for Acne-Prone Skin: Popular Cleansers Checked', h1: 'Best face wash for acne-prone skin' },
  { cat: ['moisturizer'], slug: 'best-moisturizer-for-acne-prone-skin', noun: 'moisturizers', title: 'Best Moisturizer for Acne-Prone Skin: Ingredient Check', h1: 'Best moisturizer for acne-prone skin' },
  { cat: ['sunscreen'], slug: 'best-sunscreen-for-acne-prone-skin', noun: 'sunscreens', title: 'Best Sunscreen for Acne-Prone Skin: Ingredient Check', h1: 'Best sunscreen for acne-prone skin' },
  { cat: ['serum', 'toner'], slug: 'best-serum-for-acne', noun: 'serums and toners', title: 'Best Serums and Toners for Acne: Ingredient Check', h1: 'Best serums and toners for acne-prone skin' },
  { cat: ['exfoliant'], slug: 'best-exfoliant-for-acne', noun: 'exfoliants', title: 'Best Exfoliant for Acne: BHA and AHA Products Checked', h1: 'Best exfoliant for acne-prone skin' },
  { cat: ['treatment', 'spot'], slug: 'best-acne-treatment-products', noun: 'acne treatments', title: 'Best Over-the-Counter Acne Treatments: Ingredient Check', h1: 'Best over-the-counter acne treatments' },
];
export const catProducts = (c: (typeof CATS)[number]) => PRODUCTS.filter((p) => c.cat.includes(p.category)).sort((a, b) => b.score - a.score || a.brand.localeCompare(b.brand));
export const LIVE_CATS = CATS.filter((c) => catProducts(c).length >= 4);
export const catUrl = (c: (typeof CATS)[number]) => `/best/${c.slug}/`;
export const catOf = (p: Product) => LIVE_CATS.find((c) => c.cat.includes(p.category));

export const activeName = (a: Id) => (MIX.en as any)['a_' + a] as string;
export const CAT_NAME: Record<Cat, string> = { cleanser: 'cleanser', toner: 'toner', exfoliant: 'exfoliant', serum: 'serum', treatment: 'acne treatment', spot: 'spot treatment', moisturizer: 'moisturizer', sunscreen: 'sunscreen' };

/** Associations documentées par l'outil de mélange pour les actifs du produit (paires, niveau, explication sourcée). */
export function pairsFor(p: Product) {
  const out: { with: Id; level: string; text: string }[] = [];
  for (const r of MIX_RULES) {
    if (r.id === 'base') continue;
    for (const a of p.actives) {
      const side = r.a.includes(a) ? r.b : r.b.includes(a) ? r.a : null;
      if (!side) continue;
      for (const w of side) if (!p.actives.includes(w) && !out.some((o) => o.with === w)) out.push({ with: w, level: r.level, text: (MIX.en as any)['p_' + r.id] });
    }
  }
  const order = ['split', 'care', 'ok', 'nodata'];
  return out.filter((o) => o.text && ['retinol', 'tretinoin', 'adapalene', 'bpo', 'salicylic', 'aha', 'azelaic', 'vitc', 'niacinamide'].includes(o.with))
    .sort((x, y) => order.indexOf(x.level) - order.indexOf(y.level)).slice(0, 6);
}

/** Pages ingrédient existantes (anglais) pour les ingrédients de la liste. */
export function ingredientLink(raw: string): string | null {
  const k = norm(raw);
  const t = TOPICS.find((x) => k.includes(norm(x.id)) || norm(x.en.n) === k);
  return t ? `/ingredients/${t.en.slug}/` : null;
}

export function alternativesFor(p: Product, n = 4) {
  return PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category)
    .sort((a, b) => b.score - a.score).slice(0, n);
}

export const SOURCES_COMEDO = [
  { title: 'Comedogenicity and irritancy of commonly used ingredients in skin care products (1989)', publisher: 'Fulton JE Jr., Journal of the Society of Cosmetic Chemists', url: 'https://library.scconline.org/v040n06/13' },
  { title: 'A re-evaluation of the comedogenicity concept (2006)', publisher: 'Draelos ZD, DiNardo JC, Journal of the American Academy of Dermatology', url: 'https://pubmed.ncbi.nlm.nih.gov/16488305/' },
];
export const SOURCES_FUNGAL = [
  { title: 'Growth requirements and lipid metabolism of Pityrosporum orbiculare (1976)', publisher: 'Nazzaro-Porro M et al., Journal of Investigative Dermatology', url: 'https://pubmed.ncbi.nlm.nih.gov/1249447/' },
  { title: 'Malassezia spp. growth in the presence of cosmetic ingredients (2019)', publisher: 'Dobler D et al., Cosmetics', url: 'https://doi.org/10.3390/cosmetics6030045' },
];
