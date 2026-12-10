/* Base de produits de l'outil « ordre de la routine ».
   Chaque produit vient d'une page officielle ouverte et datée (data-a.json, data-b.json dans ../products/).
   Les logos viennent de l'app (public/assets/brands/<brandKey>.png). */
import A from '../products/data-a.json';
import B from '../products/data-b.json';
import type { Id } from '../mix/rules';

export const CATEGORIES = ['cleanser', 'toner', 'exfoliant', 'serum', 'treatment', 'spot', 'moisturizer', 'sunscreen'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string; brand: string; brandKey: string; name: string; market: string; category: Category;
  actives: Id[]; strength?: Record<string, string>; spf?: number | null; texture?: string;
  inci?: string | null; source: string; sourceType: string; checked: string;
};

const valid = (p: any): p is Product =>
  p && p.id && p.brand && p.name && p.source && (CATEGORIES as readonly string[]).includes(p.category) && Array.isArray(p.actives);

export const PRODUCTS: Product[] = [...(A as any).products, ...(B as any).products]
  .filter(valid)
  .sort((x, y) => x.brand.localeCompare(y.brand) || x.name.localeCompare(y.name));

/* Marques présentes dans la base, dans l'ordre du nombre de produits. */
export const BRANDS = [...new Map(PRODUCTS.map((p) => [p.brandKey, p.brand])).entries()]
  .map(([key, name]) => ({ key, name, n: PRODUCTS.filter((p) => p.brandKey === key).length }))
  .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));

export const logo = (brandKey: string) => `/assets/brands/${brandKey}.png`;

/* Étapes sans marque, pour qui ne connaît pas le nom de ses produits. */
export const GENERIC: { id: string; category: Category; actives: Id[] }[] = [
  { id: 'g-cleanser', category: 'cleanser', actives: [] },
  { id: 'g-bpo-wash', category: 'cleanser', actives: ['bpo'] },
  { id: 'g-sa-wash', category: 'cleanser', actives: ['salicylic'] },
  { id: 'g-bha', category: 'exfoliant', actives: ['salicylic'] },
  { id: 'g-aha', category: 'exfoliant', actives: ['aha'] },
  { id: 'g-vitc', category: 'serum', actives: ['vitc'] },
  { id: 'g-niacinamide', category: 'serum', actives: ['niacinamide'] },
  { id: 'g-ha', category: 'serum', actives: ['ha'] },
  { id: 'g-azelaic', category: 'treatment', actives: ['azelaic'] },
  { id: 'g-retinol', category: 'treatment', actives: ['retinol'] },
  { id: 'g-adapalene', category: 'treatment', actives: ['adapalene'] },
  { id: 'g-tretinoin', category: 'treatment', actives: ['tretinoin'] },
  { id: 'g-bpo', category: 'treatment', actives: ['bpo'] },
  { id: 'g-moisturizer', category: 'moisturizer', actives: ['moisturizer'] },
  { id: 'g-spf', category: 'sunscreen', actives: [] },
];
