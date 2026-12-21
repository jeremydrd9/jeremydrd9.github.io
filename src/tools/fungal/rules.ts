import { splitInci, variants } from '../inci';

/* Vérificateur « acné fongique » (folliculite à Malassezia). Règles par famille d'ingrédients.
   Tout vient d'études de culture en laboratoire (in vitro). Aucune étude clinique ne montre
   qu'éviter ces ingrédients améliore une folliculite à Malassezia : la page le dit clairement.
   Niveaux :
     feed  : fait pousser Malassezia en culture (acides gras C12-C24, huiles, esters à longue chaîne)
     mixed : résultat faible, ou seulement chez certaines espèces (polysorbates, émulsifiants PEG, vaseline...)
     safe  : pas de croissance dans les tests publiés (chaînes moyennes C8-C10, silicones, PEG, éthers)
     untested : famille souvent citée mais jamais testée (squalane, alcools gras autres que cétéarylique, ferments)
   Références : Nazzaro-Porro 1976 (PMID 1249447), Wilde & Stewart 1968 (5691082), Mayser 1995 (7604636),
   Mayser 1997 (9292068), Guého 1996 (8836432), Koyama 2002 (12234705), Papavassilis 1999 (10507598),
   Koch 2020 (32306427), Dobler 2019 (doi 10.3390/cosmetics6030045). */
export type Level = 'feed' | 'mixed' | 'safe' | 'untested';
export type Rule = { id: string; level: Level; test: RegExp };

/* Préfixe : « distearate », « diisostearate », « tetrastearate », « sesquioleate » sont les mêmes esters, en plusieurs exemplaires.
   Les polyhydroxystéarates restent dehors : les esters d'acides gras hydroxylés n'ont pas nourri la levure (Dobler 2019). */
const LONG = '(?:mono|di|tri|tetra|penta|hexa|hepta|octa|deca|sesqui)?(?:laurate|myristate|palmitate|palmitoleate|stearate|isostearate|oleate|linoleate|linolenate|arachidate|behenate|erucate|ricinoleate|cocoate|tallowate|olivate)|hydroxystearate|shea butterate';
const ESSENTIAL = /\b(flower|leaf|peel|bark|wood|herb|root|bud|needle|twig|rhizome|zest|essential|blossom|stem|branch|cone)\b/;

/* L'ordre compte : la première règle qui correspond gagne. */
export const RULES: Rule[] = [
  { id: 'mct', level: 'safe', test: /\b(caprylic capric triglyceride|tricaprylin|tricaprin|capryl(ate|ic)|caprate|capric|undecylen(ate|ic|oyl))\b/ },
  { id: 'silicone', level: 'safe', test: /(methicone|siloxane|silicone|dimethiconol)/ },
  { id: 'ether', level: 'safe', test: /^(ceteth|steareth|laureth|oleth|ceteareth) \d+$/ },
  { id: 'peg', level: 'safe', test: /^peg \d+[a-z]?$/ },
  { id: 'octyldodecanol', level: 'safe', test: /^octyldodecanol$/ },
  { id: 'polysorbate', level: 'mixed', test: /^polysorbate \d+$/ },
  { id: 'petrolatum', level: 'mixed', test: /\b(mineral oil|paraffinum liquidum|petrolatum|vaseline|paraffin|petroleum jelly)\b/ },
  { id: 'squalane', level: 'untested', test: /^squalane$/ },
  { id: 'squalene', level: 'mixed', test: /^squalene$/ },
  { id: 'pegester', level: 'mixed', test: new RegExp(`\\bpeg \\d+\\b.*\\b(${LONG}|castor oil|glycerides?)\\b|\\bpeg \\d+ glyceryl\\b`) },
  { id: 'decyloleate', level: 'mixed', test: /^decyl oleate$/ },
  { id: 'cetearyl', level: 'mixed', test: /^(cetearyl|cetostearyl) alcohol$/ },
  { id: 'fattyalcohol', level: 'untested', test: /^(cetyl|stearyl|behenyl|myristyl|lauryl|arachidyl|oleyl|isostearyl) alcohol$/ },
  { id: 'ferment', level: 'untested', test: /(ferment|galactomyces|saccharomyces|lactobacillus|bifida|lactococcus)/ },
  { id: 'acid', level: 'feed', test: /^(lauric|myristic|palmitic|palmitoleic|stearic|oleic|linoleic|linolenic|arachidic|behenic|erucic|ricinoleic) acid$/ },
  { id: 'ester', level: 'feed', test: new RegExp(`\\b(${LONG})\\b`) },
  { id: 'glyceride', level: 'feed', test: /\b(triglycerides?|glycerides?|triolein|tristearin)\b/ },
  { id: 'oil', level: 'feed', test: /\b(oil|butter)$/ },
];

export type Hit = { raw: string; pos: number; rule: Rule | null };

export function classify(raw: string): Rule | null {
  for (const v of variants(raw)) {
    for (const rule of RULES) {
      if (!rule.test.test(v)) continue;
      // Les huiles essentielles ne sont pas des corps gras : « Lavandula Angustifolia Flower Oil » n'est pas concernée.
      if (rule.id === 'oil' && ESSENTIAL.test(v)) continue;
      return rule;
    }
  }
  return null;
}

export const check = (input: string): Hit[] => splitInci(input).map((r) => ({ ...r, rule: classify(r.raw) }));
