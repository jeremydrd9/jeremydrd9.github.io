/* Compatibilité des actifs. Une règle n'entre que si elle vient d'une étude, d'une notice officielle ou d'un texte réglementaire lus.
   Sans source : niveau « nodata », et le texte le dit. La première règle qui correspond l'emporte, donc les cas précis d'abord. */
export const ACTIVES = ['retinol', 'tretinoin', 'adapalene', 'bpo', 'salicylic', 'aha', 'azelaic', 'vitc', 'niacinamide', 'clindamycin', 'dapsone', 'hydroquinone', 'ha', 'moisturizer'] as const;
export type Id = (typeof ACTIVES)[number];
export type Level = 'split' | 'care' | 'nodata' | 'ok';
/* label = notice ou texte officiel, trial = essai sur des personnes, lab = test en laboratoire, opinion = ouvrage de référence sans étude, none = rien trouvé */
export type Proof = 'label' | 'trial' | 'lab' | 'opinion' | 'none';
export type Rule = { id: string; a: readonly Id[]; b: readonly Id[]; level: Level; proof: Proof };

const RETINOIDS = ['retinol', 'tretinoin', 'adapalene'] as const;
export const EXAMPLE: Id[] = ['bpo', 'tretinoin', 'niacinamide', 'moisturizer'];

export const RULES: Rule[] = [
  { id: 'bpo_tret', a: ['bpo'], b: ['tretinoin'], level: 'split', proof: 'lab' },             // Martin 1998, Nyirady 2002, Nighland 2006
  { id: 'bpo_ada', a: ['bpo'], b: ['adapalene'], level: 'ok', proof: 'trial' },               // Martin 1998, Thiboutot 2007, notice Epiduo
  { id: 'bpo_retinol', a: ['bpo'], b: ['retinol'], level: 'split', proof: 'trial' },          // Kosmoski 2022
  { id: 'bpo_clinda', a: ['bpo'], b: ['clindamycin'], level: 'ok', proof: 'label' },          // Reynolds 2024 (AAD), Tschen 2002
  { id: 'bpo_dapsone', a: ['bpo'], b: ['dapsone'], level: 'care', proof: 'label' },           // notice Aczone 7.2, Dubina 2009
  { id: 'bpo_hq', a: ['bpo'], b: ['hydroquinone'], level: 'care', proof: 'opinion' },         // PDR, aucune notice ni étude
  { id: 'bpo_vitc', a: ['bpo'], b: ['vitc'], level: 'nodata', proof: 'none' },
  { id: 'nia_vitc', a: ['niacinamide'], b: ['vitc'], level: 'nodata', proof: 'lab' },         // Ahmad 2018, Balbinot Filho 2026
  { id: 'tret_aha', a: ['tretinoin'], b: ['aha'], level: 'split', proof: 'trial' },           // Appa 1999, Bertolani 2021
  { id: 'ret_sal', a: ['tretinoin', 'adapalene'], b: ['salicylic'], level: 'care', proof: 'label' }, // notices Retin-A Micro, Atralin, Epiduo
  { id: 'retinol_acid', a: ['retinol'], b: ['salicylic', 'aha'], level: 'nodata', proof: 'none' },
  { id: 'ret_vitc', a: RETINOIDS, b: ['vitc'], level: 'nodata', proof: 'none' },
  { id: 'ret_nia', a: ['retinol', 'adapalene', 'bpo'], b: ['niacinamide'], level: 'ok', proof: 'trial' },           // Tempark 2024, Fang 2024
  { id: 'moist', a: [...RETINOIDS, 'bpo'], b: ['moisturizer'], level: 'ok', proof: 'trial' }, // Schorr 2012, Laquieze 2006, Draelos 2023
  { id: 'ha', a: [...RETINOIDS, 'bpo'], b: ['ha'], level: 'nodata', proof: 'none' },
  { id: 'ret_aza', a: RETINOIDS, b: ['azelaic'], level: 'nodata', proof: 'none' },            // Thielitz 2015 : comparés, jamais associés
  { id: 'tret_clinda', a: ['tretinoin'], b: ['clindamycin'], level: 'ok', proof: 'label' },   // notices Ziana, Veltin
  { id: 'ada_clinda', a: ['adapalene'], b: ['clindamycin'], level: 'ok', proof: 'trial' },    // Stein Gold 2023, notice Cabtreo
  { id: 'sal_bpo', a: ['salicylic'], b: ['bpo'], level: 'care', proof: 'trial' },             // Akarsu 2012, 21 CFR 333.350
  { id: 'sal_aha', a: ['salicylic'], b: ['aha'], level: 'nodata', proof: 'none' },
  { id: 'aza_clinda', a: ['azelaic'], b: ['clindamycin'], level: 'ok', proof: 'trial' },      // Pazoki-Toroudi 2011
  { id: 'otc', a: ['bpo', 'salicylic'], b: ['azelaic', 'clindamycin', 'dapsone'], level: 'care', proof: 'label' }, // 21 CFR 333.350(c)(1)(ii)
  /* Hydratants avec le reste : aucune étude, mais ce ne sont pas des traitements. Texte à part, absent du tableau. */
  { id: 'base', a: ['ha', 'moisturizer'], b: ACTIVES, level: 'nodata', proof: 'none' },
];

export function pair(x: Id, y: Id): Rule | null {
  return RULES.find((r) => (r.a.includes(x) && r.b.includes(y)) || (r.a.includes(y) && r.b.includes(x))) ?? null;
}

const ORDER: Level[] = ['split', 'care', 'nodata', 'ok'];
export type Row = { x: Id; y: Id; rule: Rule | null; level: Level };

/* Toutes les paires de la sélection, les plus importantes d'abord. */
export function check(ids: Id[]): Row[] {
  const rows: Row[] = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const rule = pair(ids[i], ids[j]);
    rows.push({ x: ids[i], y: ids[j], rule, level: rule?.level ?? 'nodata' });
  }
  return rows.sort((p, q) => ORDER.indexOf(p.level) - ORDER.indexOf(q.level));
}
export const worst = (rows: Row[]): Level => ORDER.find((l) => rows.some((r) => r.level === l)) ?? 'ok';
