import type { APIRoute } from 'astro';
import { PRODUCTS } from '../../programmatic/products';

/* Produits que les outils d'ingrédients savent retrouver par leur nom (recherche dans le formulaire).
   Chargé seulement quand quelqu'un touche le champ de recherche. */
export const GET: APIRoute = () => new Response(JSON.stringify(
  PRODUCTS.filter((p) => p.inci).map((p) => ({ s: p.slug, b: p.brand, n: p.name, i: p.inci, img: p.photo ?? p.logo })),
), { headers: { 'Content-Type': 'application/json' } });
