import { norm, splitInci, variants } from '../inci';
import { INGREDIENTS, type Ingredient } from './ingredients';

/* Rapproche une liste INCI de la base de comédogénicité. Tout se passe dans le navigateur. */
export type Row = { raw: string; pos: number; ing: Ingredient | null };

const NEUTRAL = new Set(['organic', 'certified', 'bio', 'virgin', 'extra', 'cold', 'pressed', 'refined', 'unrefined', 'raw', 'pure', 'natural', 'seed', 'kernel', 'fruit', 'nut', 'germ', 'leaf']);
const strip = (s: string) => s.split(' ').filter((w) => !NEUTRAL.has(w)).join(' ');

const index = new Map<string, Ingredient>();
for (const ing of INGREDIENTS) {
  for (const name of [ing.n, ...(ing.a ?? [])]) {
    const k = norm(name);
    if (!index.has(k)) index.set(k, ing);
    if (!index.has(strip(k))) index.set(strip(k), ing);
  }
}

export function lookup(token: string): Ingredient | null {
  for (const v of variants(token)) {
    const hit = index.get(v) ?? index.get(strip(v));
    if (hit) return hit;
  }
  return null;
}

export const check = (input: string): Row[] => splitInci(input).map((r) => ({ ...r, ing: lookup(r.raw) }));

/** 4-5 : élevé. 3 : modéré. 2 : faible à modéré. 0-1 : faible. */
export const tier = (r: number) => (r >= 4 ? 'high' : r === 3 ? 'mid' : r === 2 ? 'low' : 'ok');
