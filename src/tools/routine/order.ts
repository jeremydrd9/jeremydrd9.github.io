/* Ordre de la routine : matin ou soir, puis rang de l'étape. Chaque règle renvoie à une source
   (voir le texte de l'outil et seo/research/routine-order-sources.md). Le conflit entre deux actifs vient de ../mix/rules.ts. */
import { pair, type Id, type Rule } from '../mix/rules';
import { CATEGORIES, type Category } from './products';

export type Item = { key: string; category: Category; actives: Id[]; texture?: string };
export type When = 'am' | 'pm' | 'both';
/* note : clé de texte affichée sous l'étape ; alt : clé de l'étape avec laquelle on alterne les soirs. */
export type Step = { item: Item; note?: string; alt?: string };
export type Clash = { a: Item; b: Item; rule: Rule; when: 'am' | 'pm' };
export type Plan = { am: Step[]; pm: Step[]; clashes: Clash[]; tips: string[] };

const RETINOIDS: Id[] = ['retinol', 'tretinoin', 'adapalene'];
const has = (i: Item, ids: Id[]) => i.actives.some((a) => ids.includes(a));
const TEXTURE = ['water', 'liquid', 'foam', 'serum', 'gel', 'lotion', 'cream', 'oil'];
const rank = (i: Item) => CATEGORIES.indexOf(i.category) * 10 + Math.max(0, TEXTURE.indexOf(i.texture ?? ''));

/** Moment de la journée d'un produit, en fonction des autres produits choisis. */
function when(i: Item, all: Item[]): When {
  if (i.category === 'sunscreen') return 'am';                       // protection du jour, dernière étape du matin
  if (i.category === 'cleanser') {
    // Deux nettoyants : celui avec un actif le matin, le doux le soir.
    const others = all.filter((x) => x !== i && x.category === 'cleanser');
    if (!others.length) return 'both';
    if (i.actives.some((a) => ['bpo', 'salicylic'].includes(a))) return 'am';
    return others.some((x) => x.actives.some((a) => ['bpo', 'salicylic'].includes(a))) ? 'pm' : 'both';
  }
  if (i.category === 'moisturizer') return 'both';
  if (has(i, RETINOIDS)) return 'pm';                                // notices : le soir, au coucher
  if (i.actives.includes('vitc')) return 'am';
  if (i.actives.includes('bpo')) return 'am';                        // notice : décolore le linge, donc pas sur l'oreiller ; et loin de la trétinoïne
  if (i.category === 'exfoliant' || has(i, ['aha', 'salicylic'])) return 'pm';
  return 'both';
}

export function build(items: Item[]): Plan {
  const am: Step[] = [], pm: Step[] = [], tips = new Set<string>();
  for (const i of items) {
    const w = when(i, items);
    if (w !== 'pm') am.push({ item: i });
    if (w !== 'am') pm.push({ item: i });
  }
  // Le soir : exfoliant et rétinoïde dont la paire est à séparer ou à surveiller, un soir sur deux.
  const ret = pm.find((s) => has(s.item, RETINOIDS) && s.item.category !== 'cleanser');
  if (ret) {
    for (const s of pm) {
      if (s === ret || s.item.category === 'cleanser') continue;
      const r = s.item.actives.flatMap((a) => ret.item.actives.map((b) => pair(a, b))).find((x) => x && (x.level === 'split' || x.level === 'care'));
      if (r && (s.item.category === 'exfoliant' || has(s.item, ['aha', 'salicylic']))) { s.alt = ret.item.key; ret.alt = s.item.key; }
    }
  }
  for (const s of [...am, ...pm]) {
    if (s.item.category === 'sunscreen') s.note = 'n_spf';
    else if (has(s.item, RETINOIDS) && s.item.category !== 'cleanser') s.note = 'n_retinoid';
    else if (s.item.actives.includes('bpo') && s.item.category !== 'cleanser') s.note = 'n_bpo';
    else if (s.item.category === 'spot') s.note = 'n_spot';
  }
  const sort = (x: Step, y: Step) => rank(x.item) - rank(y.item);
  am.sort(sort); pm.sort(sort);

  // Conflits restants dans une même routine (hors alternance).
  const clashes: Clash[] = [];
  for (const [list, w] of [[am, 'am'], [pm, 'pm']] as const) {
    for (let x = 0; x < list.length; x++) for (let y = x + 1; y < list.length; y++) {
      const a = list[x], b = list[y];
      if (a.alt === b.item.key) continue;
      for (const ia of a.item.actives) for (const ib of b.item.actives) {
        const r = pair(ia, ib);
        if (r && (r.level === 'split' || r.level === 'care') && !clashes.some((c) => c.rule.id === r.id && c.when === w)) clashes.push({ a: a.item, b: b.item, rule: r, when: w });
      }
    }
  }
  const all = [...am, ...pm].map((s) => s.item);
  if (!all.some((i) => i.category === 'sunscreen')) tips.add('t_nospf');
  if (!all.some((i) => i.category === 'moisturizer') && all.some((i) => has(i, [...RETINOIDS, 'bpo']))) tips.add('t_nomoist');
  if (all.some((i) => has(i, [...RETINOIDS, 'aha']))) tips.add('t_sun');
  return { am, pm, clashes, tips: [...tips] };
}
