import type { Lang } from '../consts';
import { localPath } from '../consts';
import type { Id } from '../tools/mix/rules';

/* Pages « Peut-on utiliser A et B ensemble ? ». Une page n'existe dans une langue que si la recherche y existe
   (suggestions Google vérifiées le 9 déc 2026). Le verdict et son texte viennent des règles de l'outil (src/tools/mix). */
export const PUBLISHED = '2026-12-09';
export type Pair = { a: Id; b: Id; langs: Lang[] };
const ALL: Lang[] = ['en', 'fr', 'de'];

export const PAIRS: Pair[] = [
  { a: 'retinol', b: 'vitc', langs: ALL },
  { a: 'niacinamide', b: 'vitc', langs: ALL },
  { a: 'retinol', b: 'niacinamide', langs: ALL },
  { a: 'retinol', b: 'salicylic', langs: ALL },
  { a: 'retinol', b: 'aha', langs: ALL },
  { a: 'bpo', b: 'retinol', langs: ['en', 'de'] },
  { a: 'bpo', b: 'tretinoin', langs: ['en', 'fr'] },
  { a: 'bpo', b: 'adapalene', langs: ALL },
  { a: 'bpo', b: 'salicylic', langs: ALL },
  { a: 'bpo', b: 'vitc', langs: ['en'] },
];

/* Noms courts, tels qu'on les tape dans une recherche. */
export const NAMES: Record<Lang, Partial<Record<Id, string>>> = {
  en: { retinol: 'retinol', vitc: 'vitamin C', niacinamide: 'niacinamide', salicylic: 'salicylic acid', aha: 'glycolic acid', bpo: 'benzoyl peroxide', tretinoin: 'tretinoin', adapalene: 'adapalene' },
  fr: { retinol: 'rétinol', vitc: 'vitamine C', niacinamide: 'niacinamide', salicylic: 'acide salicylique', aha: 'acide glycolique', bpo: 'peroxyde de benzoyle', tretinoin: 'trétinoïne', adapalene: 'adapalène' },
  de: { retinol: 'Retinol', vitc: 'Vitamin C', niacinamide: 'Niacinamid', salicylic: 'Salicylsäure', aha: 'Glykolsäure', bpo: 'Benzoylperoxid', tretinoin: 'Tretinoin', adapalene: 'Adapalen' },
};
const JOIN: Record<Lang, string> = { en: 'and', fr: 'et', de: 'und' };
const ascii = (s: string) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const pairSlug = (p: Pair, lang: Lang) => ascii(`${NAMES[lang][p.a]} ${JOIN[lang]} ${NAMES[lang][p.b]}`);
export const pairUrl = (p: Pair, lang: Lang) => localPath(lang, `/mix/${pairSlug(p, lang)}/`);
export const pairLabel = (p: Pair, lang: Lang) => `${NAMES[lang][p.a]} ${JOIN[lang]} ${NAMES[lang][p.b]}`;
export const pairsIn = (lang: Lang) => PAIRS.filter((p) => p.langs.includes(lang));
export const alternates = (p: Pair) => Object.fromEntries(p.langs.map((l) => [l, pairUrl(p, l)]));
export const findPair = (x: Id, y: Id) => PAIRS.find((p) => (p.a === x && p.b === y) || (p.a === y && p.b === x));

/* Sources propres à chaque règle (fragment d'URL des sources de la page de l'outil), plus deux sources générales. */
export const RULE_SOURCES: Record<string, string[]> = {
  nia_vitc: ['29660587'], bpo_retinol: ['36468957', '9990414'], bpo_tret: ['9990414', '12469785', '16776288', '18093761'],
  bpo_ada: ['9990414', '17655969', 'ae3f8cd9'], ret_nia: ['38299457', '38628085'], sal_bpo: ['22035285'], retinol_acid: [], ret_vitc: [], bpo_vitc: [],
};
export const GENERAL_SOURCES = ['38300170', 'section-333.350'];
