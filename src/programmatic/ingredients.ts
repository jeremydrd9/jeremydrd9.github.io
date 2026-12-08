import type { Lang } from '../consts';
import { localPath } from '../consts';
import { INGREDIENTS, type Ingredient } from '../tools/comedogenic/ingredients';
import { tier } from '../tools/comedogenic/match';

/* Pages « Tel ingrédient est-il comédogène ? ». Une page n'existe dans une langue que si la recherche y existe
   (suggestions Google vérifiées le 9 déc 2026). Tout le contenu chiffré vient de la base du vérificateur. */
export const PUBLISHED = '2026-12-09';
type Loc = { slug: string; n: string; sub?: string; f?: boolean };
export type Topic = { id: string; en: Loc; fr?: Loc; de?: Loc };

export const TOPICS: Topic[] = [
  { id: 'Coconut Oil', en: { slug: 'is-coconut-oil-comedogenic', n: 'coconut oil' }, fr: { slug: 'huile-de-coco-comedogene', n: 'huile de coco', sub: "L'huile de coco", f: true }, de: { slug: 'kokosoel-komedogen', n: 'Kokosöl' } },
  { id: 'Cocoa Butter', en: { slug: 'is-cocoa-butter-comedogenic', n: 'cocoa butter' }, fr: { slug: 'beurre-de-cacao-comedogene', n: 'beurre de cacao', sub: 'Le beurre de cacao' }, de: { slug: 'kakaobutter-komedogen', n: 'Kakaobutter' } },
  { id: 'Avocado Oil', en: { slug: 'is-avocado-oil-comedogenic', n: 'avocado oil' }, fr: { slug: 'huile-d-avocat-comedogene', n: "huile d'avocat", sub: "L'huile d'avocat", f: true }, de: { slug: 'avocadooel-komedogen', n: 'Avocadoöl' } },
  { id: 'Olive Oil', en: { slug: 'is-olive-oil-comedogenic', n: 'olive oil' }, fr: { slug: 'huile-d-olive-comedogene', n: "huile d'olive", sub: "L'huile d'olive", f: true }, de: { slug: 'olivenoel-komedogen', n: 'Olivenöl' } },
  { id: 'Sweet Almond Oil', en: { slug: 'is-sweet-almond-oil-comedogenic', n: 'sweet almond oil' }, fr: { slug: 'huile-d-amande-douce-comedogene', n: "huile d'amande douce", sub: "L'huile d'amande douce", f: true }, de: { slug: 'mandeloel-komedogen', n: 'Mandelöl' } },
  { id: 'Jojoba Oil', en: { slug: 'is-jojoba-oil-comedogenic', n: 'jojoba oil' }, fr: { slug: 'huile-de-jojoba-comedogene', n: 'huile de jojoba', sub: "L'huile de jojoba", f: true }, de: { slug: 'jojobaoel-komedogen', n: 'Jojobaöl' } },
  { id: 'Sunflower Oil', en: { slug: 'is-sunflower-oil-comedogenic', n: 'sunflower oil' }, fr: { slug: 'huile-de-tournesol-comedogene', n: 'huile de tournesol', sub: "L'huile de tournesol", f: true }, de: { slug: 'sonnenblumenoel-komedogen', n: 'Sonnenblumenöl' } },
  { id: 'Beeswax', en: { slug: 'is-beeswax-comedogenic', n: 'beeswax' }, fr: { slug: 'cire-d-abeille-comedogene', n: "cire d'abeille", sub: "La cire d'abeille", f: true } },
  { id: 'Lanolin', en: { slug: 'is-lanolin-comedogenic', n: 'lanolin' }, de: { slug: 'lanolin-komedogen', n: 'Lanolin' } },
  { id: 'Squalane', en: { slug: 'is-squalane-comedogenic', n: 'squalane' }, de: { slug: 'squalan-komedogen', n: 'Squalan' } },
];

/* Huiles et beurres de la base, pour situer un ingrédient parmi ses semblables. */
const OIL_NAMES = ['Cocoa Butter', 'Coconut Oil', 'Hydrogenated Vegetable Oil', 'Sesame Oil', 'Corn Oil', 'Avocado Oil', 'Evening Primrose Oil', 'Mink Oil', 'Soybean Oil', 'Shark Liver Oil', 'Cottonseed Oil', 'Grape Seed Oil', 'Peanut Oil', 'Olive Oil', 'Sweet Almond Oil', 'Apricot Kernel Oil', 'Sandalwood Seed Oil', 'Jojoba Oil', 'Mineral Oil', 'Castor Oil', 'Babassu Oil', 'Squalane', 'Safflower Oil', 'Sunflower Oil', 'Petrolatum'];
export const find = (id: string): Ingredient => INGREDIENTS.find((i) => i.n === id)!;
export const OILS = OIL_NAMES.map(find);
export const isOil = (id: string) => OIL_NAMES.includes(id);
export const rating = (i: Ingredient) => (i.x ?? String(i.r)) + '/5';
export const tierOf = (i: Ingredient) => tier(i.r);
export const topicUrl = (t: Topic, lang: Lang) => localPath(lang, `/ingredients/${t[lang]!.slug}/`);
export const topicsIn = (lang: Lang) => TOPICS.filter((t) => t[lang]);
export const alternates = (t: Topic) => Object.fromEntries((['en', 'fr', 'de'] as Lang[]).filter((l) => t[l]).map((l) => [l, topicUrl(t, l)]));

export const SOURCES = [
  { title: 'Comedogenicity and irritancy of commonly used ingredients in skin care products (1989)', publisher: 'Fulton JE Jr., Journal of the Society of Cosmetic Chemists', url: 'https://library.scconline.org/v040n06/13' },
  { title: 'A re-evaluation of the comedogenicity concept (2006)', publisher: 'Draelos ZD, DiNardo JC, Journal of the American Academy of Dermatology', url: 'https://pubmed.ncbi.nlm.nih.gov/16488305/' },
  { title: 'Comedogenicity of current therapeutic products, cosmetics, and ingredients in the rabbit ear (1984)', publisher: 'Fulton JE Jr, Pay SR, Fulton JE 3rd, Journal of the American Academy of Dermatology', url: 'https://pubmed.ncbi.nlm.nih.gov/6229554/' },
  { title: 'Use of the rabbit ear model in evaluating the comedogenic potential of cosmetic ingredients (1983)', publisher: 'Morris WE, Kwan SC, Journal of the Society of Cosmetic Chemists', url: 'https://library.scconline.org/v034n05/1' },
];
export const STUDY = { undefined: 'Fulton (1989)', F84: 'Fulton, Pay & Fulton (1984)', MK83: 'Morris & Kwan (1983)' } as Record<string, string>;
