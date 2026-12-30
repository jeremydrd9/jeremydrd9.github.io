/* Listes filtrées « non-comedogenic X » et « fungal acne safe X » (anglais, 21 déc 2026, feu vert de Jérémy ; modèle Skinsort).
   Différence avec /best/ : ici un produit entre ou n'entre pas, selon une règle affichée, et la page nomme ceux qui n'entrent pas et l'ingrédient en cause.
   Une liste n'est construite qu'à partir de MIN produits. Tout est calculé : corriger une règle d'outil corrige les listes. */
import { PRODUCTS, fitOf, SOURCES_COMEDO, SOURCES_FUNGAL, type Cat, type Product } from './products';

export const LISTS_PUBLISHED = '2026-12-21';
export const LISTS_UPDATED = '2026-12-21';
const MIN = 6;

type Kind = 'pore' | 'fungal';
interface Def { kind: Kind; slug: string; noun: string; one: string; h1: string; title: string; from: (p: Product) => boolean; intro: string[]; tips: string[]; faq: { q: string; a: string }[]; guide?: { text: string; url: string; label: string } }
const cat = (...c: Cat[]) => (p: Product) => c.includes(p.category);

const Q_MEANING = { q: 'What does non-comedogenic mean?', a: 'Non-comedogenic means a product is not expected to clog pores. On this page it has a precise meaning: none of the first ten ingredients has a published pore-clogging rating of 3 or more out of 5. It is a statement about the ingredient list, not a test of the product on skin.' };
const Q_BREAKOUT = { q: 'Can a non-comedogenic product still cause breakouts?', a: 'Yes. Many ingredients were never tested, and skin reacts for other reasons, such as irritation. The reverse is also true: in a 2006 study on 6 volunteers, finished products containing pore-clogging ingredients did not necessarily clog pores.' };
const Q_FUNGAL = { q: 'Is there proof that fungal acne safe products work?', a: 'No study has tested them on people with fungal acne. The idea comes from lab cultures, where the yeast Malassezia grows on certain fats. Fungal acne is treated with antifungal medicine, and choosing products without these fats is a precaution.' };

export const DEFS: Def[] = [
  { kind: 'pore', slug: 'moisturizers', noun: 'moisturizers', one: 'moisturizer', h1: 'Non-comedogenic moisturizers, checked by ingredient', title: 'Non-Comedogenic Moisturizers: {n} Popular Ones Checked',
    from: cat('moisturizer'),
    intro: ['A moisturizer stays on your face for hours, so it is the product where pore-clogging ingredients deserve the most attention.'],
    tips: ['For oily skin, start with a gel or a light lotion. For dry skin, a cream from this list is a reasonable choice: rich does not mean pore-clogging.', 'If you use benzoyl peroxide, adapalene or tretinoin, a plain moisturizer without fragrance helps you put up with the dryness.', 'A moisturizer with SPF is handy in the morning, but only protects you if you put on enough of it.'],
    faq: [Q_MEANING, { q: 'Is CeraVe moisturizer non-comedogenic?', a: '@@CERAVE@@' }, { q: 'Should I use a moisturizer if I have acne?', a: 'Yes, if your skin feels tight or dry, which is common with acne treatments. Pick one without pore cloggers high in the list and without fragrance.' }, Q_BREAKOUT],
    guide: { text: 'To know what the word on the pack is worth, read', url: '/guides/non-comedogenic-meaning/', label: 'what non-comedogenic means and how to check a product' } },
  { kind: 'pore', slug: 'sunscreens', noun: 'face sunscreens', one: 'sunscreen', h1: 'Non-comedogenic sunscreens, checked by ingredient', title: 'Non-Comedogenic Sunscreens: {n} Popular Ones Checked',
    from: (p) => p.category === 'sunscreen' || (p.category === 'moisturizer' && !!p.spf),
    intro: ['Sunscreen has a bad name with acne-prone skin, but most popular face sunscreens pass this check. Moisturizers with SPF are included.'],
    tips: ['The NHS advises at least SPF 30, reapplied often.', 'Pick a fluid or a gel if your skin is oily, a cream if it is dry.', 'Wash it off in the evening. A gentle cleanser is enough for most face sunscreens.'],
    faq: [Q_MEANING, { q: 'Is mineral or chemical sunscreen better for acne-prone skin?', a: 'The pore-clogging ratings do not separate the two. What matters on the label is the base: esters such as isopropyl palmitate or isopropyl myristate are rated higher than the filters. Choose the texture you will wear every day.' }, Q_BREAKOUT],
    guide: { text: 'To know what the word on the pack is worth, read', url: '/guides/non-comedogenic-meaning/', label: 'what non-comedogenic means and how to check a product' } },
  { kind: 'pore', slug: 'face-washes', noun: 'face washes', one: 'face wash', h1: 'Non-comedogenic face washes and cleansers, checked by ingredient', title: 'Non-Comedogenic Face Wash: {n} Popular Cleansers Checked',
    from: cat('cleanser'),
    intro: ['Almost every popular face wash passes, and that is no surprise: a cleanser is mostly water and detergents, and it is rinsed off. A pore clogger in a face wash matters much less than one in a cream.'],
    tips: ['Choose by what the cleanser does for you: salicylic acid for blackheads, benzoyl peroxide for red pimples, a plain gentle one if you already use a treatment.', 'A face wash that leaves your skin tight is too strong for daily use, even if nothing in it clogs pores.', 'Spend your attention on what stays on your skin: moisturizer, sunscreen and makeup.'],
    faq: [Q_MEANING, { q: 'Does a face wash need to be non-comedogenic?', a: 'It helps, but it matters less than for a cream, because a face wash is on your skin for about a minute. Being gentle enough to use every day counts more.' }, Q_BREAKOUT],
    guide: { text: 'To know what the word on the pack is worth, read', url: '/guides/non-comedogenic-meaning/', label: 'what non-comedogenic means and how to check a product' } },
  { kind: 'fungal', slug: 'cleansers', noun: 'cleansers', one: 'cleanser', h1: 'Fungal acne safe cleansers and face washes, checked by ingredient', title: 'Fungal Acne Safe Cleansers: {n} Face Washes Checked',
    from: cat('cleanser'),
    intro: ['Cleansers are the easiest product to choose for fungal acne: gels made with mild detergents often contain none of the fats the yeast grows on. They are also rinsed off, so a flag here matters less than on a cream.'],
    tips: ['Skip cleansing oils and balms if you want to be strict: they are mostly made of the fats that feed the yeast.', 'A cleanser with salicylic acid or benzoyl peroxide treats regular acne. No trial shows it treats fungal acne.', 'If your bumps are on the chest or back, check your body wash and conditioner too.'],
    faq: [Q_FUNGAL, { q: 'Does an ingredient that feeds the yeast matter in a cleanser?', a: 'Probably little, but nobody has measured it. The lab tests kept the yeast in contact with each ingredient for 7 to 14 days, while a cleanser is rinsed off within about a minute.' }, { q: 'What is the difference between fungal acne and regular acne?', a: 'Fungal acne usually itches, its bumps are small and all alike, and there are no blackheads. Only a doctor can confirm it, with a skin sample seen under a microscope.' }],
    guide: { text: 'For creams and sunscreens, where a clean label is much harder to find, read', url: '/guides/fungal-acne-safe-products/', label: 'how to choose a fungal acne safe moisturizer and sunscreen' } },
  { kind: 'fungal', slug: 'serums-and-toners', noun: 'serums and toners', one: 'serum or toner', h1: 'Fungal acne safe serums and toners, checked by ingredient', title: 'Fungal Acne Safe Serums and Toners: {n} Checked',
    from: cat('serum', 'toner'),
    intro: ['Serums and toners are often water-based, so many contain no fat the yeast can use. The ones to watch are serums built on oils or on esters.'],
    tips: ['Look at the first lines: water, glycerin, niacinamide or hyaluronic acid are not fats.', 'Fermented ingredients are often flagged online. We found no published study showing that they feed the yeast.', 'Add one new product at a time, so you know what your skin is reacting to.'],
    faq: [Q_FUNGAL, { q: 'Are niacinamide and hyaluronic acid serums fungal acne safe?', a: 'Neither is a fat, so neither belongs to the families the yeast grows on in the lab, and we found no study showing that they feed it. Check the rest of the formula, where oils and esters can hide.' }, { q: 'Do I need a serum or a toner if I have fungal acne?', a: 'No. Neither treats fungal acne, and a shorter routine makes it easier to see what helps. The treatment is antifungal medicine, chosen with a doctor or pharmacist.' }],
    guide: { text: 'For the products that stay on your skin the longest, read', url: '/guides/fungal-acne-safe-products/', label: 'how to choose a fungal acne safe moisturizer and sunscreen' } },
];

const early = (p: Product) => p.poreHits.filter((h) => h.pos <= 10);
export interface Out { p: Product; why: { raw: string; note: string }[] }
export interface List extends Def { total: number; clean: Product[]; nearly: Product[]; out: Out[] }

const byFit = (a: Product, b: Product) => fitOf(b) - fitOf(a) || b.score - a.score || a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name);
function build(d: Def): List {
  const all = PRODUCTS.filter(d.from).sort(byFit);
  const clean = d.kind === 'pore' ? all.filter((p) => !p.poreHits.length) : all.filter((p) => p.fungal === 'safe');
  const nearly = d.kind === 'pore' ? all.filter((p) => p.poreHits.length && !early(p).length) : all.filter((p) => p.fungal === 'mixed');
  const out = all.filter((p) => !clean.includes(p) && !nearly.includes(p)).map((p) => ({ p, why: d.kind === 'pore'
    ? early(p).map((h) => ({ raw: h.raw, note: `rated ${h.r}, position ${h.pos}` }))
    : p.fungalHits.filter((h) => h.level === 'feed').map((h) => ({ raw: h.raw, note: '' })) }));
  return { ...d, title: d.title.replace('{n}', String(all.length)), total: all.length, clean, nearly, out };
}
export const LISTS: List[] = DEFS.map(build).filter((l) => l.clean.length + l.nearly.length >= MIN);

/* Réponse CeraVe : calculée, pour rester vraie si une formule ou une note change. */
const names = (ps: Product[]) => ps.map((p) => p.name.replace(/^CeraVe /, '')).join(', ').replace(/, ([^,]*)$/, ' and $1');
for (const l of LISTS) {
  const cv = (ps: Product[]) => ps.filter((p) => p.brandKey === 'cerave');
  const pass = cv([...l.clean, ...l.nearly]), fail = l.out.filter((o) => o.p.brandKey === 'cerave');
  l.faq = l.faq.map((f) => f.a !== '@@CERAVE@@' ? f : { q: f.q, a: `By our rule, ${names(pass)} pass.` + (fail.length ? ` ${names(fail.map((o) => o.p))} ${fail.length > 1 ? 'do' : 'does'} not, because of ${[...new Set(fail.flatMap((o) => o.why.map((w) => w.raw)))].join(', ').replace(/, ([^,]*)$/, ' and $1')} among the first ten ingredients. That is a flag on the ingredient list, not proof that a cream will break you out.` : '') });
}
export const listFolder = (k: Kind) => (k === 'pore' ? 'non-comedogenic' : 'fungal-acne-safe');
export const listUrl = (l: List) => `/${listFolder(l.kind)}/${l.slug}/`;
export const listSources = (l: List) => [...(l.kind === 'pore' ? SOURCES_COMEDO : SOURCES_FUNGAL),
  ...(l.slug === 'sunscreens' ? [{ title: 'Sunscreen and sun safety', publisher: 'NHS', url: 'https://www.nhs.uk/live-well/seasonal-health/sunscreen-and-sun-safety/' }] : []),
  ...(l.kind === 'fungal' ? [{ title: 'Malassezia folliculitis', publisher: 'DermNet', url: 'https://dermnetnz.org/topics/malassezia-folliculitis' }] : [])];
