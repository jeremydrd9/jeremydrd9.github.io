import { INGREDIENTS, type Ingredient } from './ingredients';

/* Rapproche une liste INCI collée par l'utilisateur de la base. Tout se passe dans le navigateur. */
export type Row = { raw: string; pos: number; ing: Ingredient | null };

const NEUTRAL = new Set(['organic', 'certified', 'bio', 'virgin', 'extra', 'cold', 'pressed', 'refined', 'unrefined', 'raw', 'pure', 'natural', 'seed', 'kernel', 'fruit', 'nut', 'germ', 'leaf']);

export const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const index = new Map<string, Ingredient>();
const strip = (s: string) => s.split(' ').filter((w) => !NEUTRAL.has(w)).join(' ');
for (const ing of INGREDIENTS) {
  for (const name of [ing.n, ...(ing.a ?? [])]) {
    const k = norm(name);
    if (!index.has(k)) index.set(k, ing);
    if (!index.has(strip(k))) index.set(strip(k), ing);
  }
}

/** « Cocos Nucifera (Coconut) Oil » donne aussi « cocos nucifera oil » et « coconut oil ». */
function variants(token: string): string[] {
  const out = [norm(token), norm(token.replace(/\([^)]*\)/g, ' '))];
  for (const m of token.matchAll(/\(([^)]*)\)/g)) {
    out.push(norm(m[1] + ' ' + token.slice(m.index! + m[0].length).replace(/\([^)]*\)/g, ' ')), norm(m[1]));
  }
  return [...new Set(out.filter(Boolean))];
}

export function lookup(token: string): Ingredient | null {
  for (const v of variants(token)) {
    const hit = index.get(v) ?? index.get(strip(v));
    if (hit) return hit;
  }
  return null;
}

export function check(input: string): Row[] {
  const text = input.replace(/^\s*(ingredients?|ingr[ée]dients?|inhaltsstoffe|inci|composition|zusammensetzung)\s*:/i, '')
    .replace(/(\d),(?=\d)/g, '$1§'); // « 1,2-Hexanediol » reste entier
  const seen = new Set<string>();
  const rows: Row[] = [];
  for (const part of text.split(/[,;\n•·|]+/)) {
    const raw = part.replace(/§/g, ',').replace(/[*.]+$/g, '').replace(/\s+/g, ' ').trim();
    const key = norm(raw);
    if (!key || key.length > 80 || seen.has(key)) continue;
    seen.add(key);
    rows.push({ raw, pos: rows.length + 1, ing: lookup(raw) });
  }
  return rows;
}

/** 4-5 : élevé. 3 : modéré. 2 : faible à modéré. 0-1 : faible. */
export const tier = (r: number) => (r >= 4 ? 'high' : r === 3 ? 'mid' : r === 2 ? 'low' : 'ok');
