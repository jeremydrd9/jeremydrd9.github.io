/* À quoi sert un ingrédient, en une phrase simple (anglais, fiches produit).
   Rôles usuels des ingrédients cosmétiques. Rien ici ne promet un résultat : les verdicts viennent de products.ts.
   Un ingrédient absent de ce fichier s'affiche sans rôle, on n'invente pas. `key` = mis en avant en haut de la fiche. */
import { norm, variants } from '../tools/inci';

export type Role = { test: RegExp; role: string; text: string; key?: string };
const ROLES: Role[] = [
  { test: /^benzoyl peroxide$/, role: 'Acne active', text: 'Kills acne bacteria and helps unclog pores.', key: 'Benzoyl peroxide' },
  { test: /^salicylic acid$/, role: 'Acne active', text: 'Works inside the pore to loosen what clogs it.', key: 'Salicylic acid' },
  { test: /^(adapalene|adapalene usp)$/, role: 'Acne active', text: 'A retinoid that keeps pores from clogging.', key: 'Adapalene' },
  { test: /^azelaic acid$/, role: 'Acne active', text: 'Helps with blemishes and the marks they leave.', key: 'Azelaic acid' },
  { test: /^(retinol|retinal|retinaldehyde)$/, role: 'Retinoid', text: 'Speeds up skin renewal. Can irritate at first.', key: 'Retinol' },
  { test: /^(capryloyl salicylic acid|betaine salicylate)$/, role: 'Exfoliant', text: 'A relative of salicylic acid.' },
  { test: /^glycolic acid$/, role: 'Exfoliant (AHA)', text: 'Loosens dead cells on the surface of the skin.', key: 'Glycolic acid' },
  { test: /^(lactic acid|mandelic acid)$/, role: 'Exfoliant (AHA)', text: 'Exfoliates at high doses, adjusts the pH at low doses.' },
  { test: /^gluconolactone$/, role: 'Exfoliant (PHA)', text: 'A mild exfoliant that also holds water.', key: 'Gluconolactone' },
  { test: /^niacinamide$/, role: 'Vitamin B3', text: 'Supports the skin barrier and helps with oil and redness.', key: 'Niacinamide' },
  { test: /^ceramide /, role: 'Barrier lipid', text: 'A fat the skin barrier is naturally made of.', key: 'Ceramides' },
  { test: /^(sodium hyaluronate|hyaluronic acid|hydrolyzed hyaluronic acid|sodium hyaluronate crosspolymer|sodium acetylated hyaluronate|hydrolyzed sodium hyaluronate)$/, role: 'Humectant', text: 'Holds water at the surface of the skin.', key: 'Hyaluronic acid' },
  { test: /^panthenol$/, role: 'Soothing', text: 'Provitamin B5, hydrates and calms.', key: 'Panthenol' },
  { test: /^(centella asiatica\b.*|madecassoside|asiaticoside|madecassic acid|asiatic acid)$/, role: 'Soothing', text: 'From centella, used in products for reactive skin.', key: 'Centella' },
  { test: /^allantoin$/, role: 'Soothing', text: 'Softens and calms the skin.', key: 'Allantoin' },
  { test: /^(bisabolol|dipotassium glycyrrhizate)$/, role: 'Soothing', text: 'Used to calm the skin.' },
  { test: /^(zinc pca|zinc gluconate)$/, role: 'Zinc salt', text: 'Often added to formulas for oily skin.', key: 'Zinc' },
  { test: /^(ascorbic acid|3 o ethyl ascorbic acid|ascorbyl glucoside|sodium ascorbyl phosphate)$/, role: 'Vitamin C', text: 'An antioxidant, often used for dark marks.', key: 'Vitamin C' },
  { test: /^(aqua|water|eau|purified water|deionized water)$/, role: 'Base', text: 'The water the formula is built on.' },
  { test: /^(glycerin|glycerine)$/, role: 'Humectant', text: 'Draws water into the skin.', key: 'Glycerin' },
  { test: /^(butylene glycol|propylene glycol|propanediol|pentylene glycol|1 2 hexanediol|dipropylene glycol|hexylene glycol|methylpropanediol|caprylyl glycol|ethyl hexanediol)$/, role: 'Humectant, solvent', text: 'Holds water and helps the other ingredients dissolve.' },
  { test: /^(betaine|sodium pca|pca|sorbitol|trehalose|urea|sodium lactate|glucose|fructose|xylitol|mannitol|hydroxyethyl urea|arginine|glycine|serine|alanine|proline|threonine|histidine|valine|isoleucine|phenylalanine|aspartic acid)$/, role: 'Humectant', text: 'Helps the skin hold water.' },
  { test: /^(cetyl alcohol|cetearyl alcohol|stearyl alcohol|behenyl alcohol)$/, role: 'Texture', text: 'A fatty alcohol that makes a cream creamy. It does not dry the skin.' },
  { test: /^alcohol denat$|^(alcohol|sd alcohol .+)$/, role: 'Solvent', text: 'Dries fast and feels light, but can sting irritated skin.' },
  { test: /^(sodium (laureth|lauryl|coco|myreth) sulfate|ammonium (laureth|lauryl) sulfate|zinc coceth sulfate)$/, role: 'Cleansing agent', text: 'A sulfate that makes foam. Can feel drying.' },
  { test: /^(decyl glucoside|coco glucoside|lauryl glucoside|coco betaine|cocamidopropyl betaine|lauryl betaine|cocamidopropyl hydroxysultaine|sodium cocoyl isethionate|sodium methyl cocoyl taurate|sodium lauroyl sarcosinate|sodium cocoamphoacetate|disodium cocoamphodiacetate|sodium c14 16 olefin sulfonate|sodium lauroyl methyl isethionate)$/, role: 'Cleansing agent', text: 'Lifts oil and dirt so water can rinse them off.' },
  { test: /^(dimethicone|cyclopentasiloxane|dimethiconol|cyclohexasiloxane|.*dimethicone.*crosspolymer|polymethylsilsesquioxane|phenyl trimethicone)$/, role: 'Silicone', text: 'Makes the skin feel smooth and slows water loss.' },
  { test: /^(phenoxyethanol|chlorphenesin|sodium benzoate|potassium sorbate|benzoic acid|ethylhexylglycerin|hydroxyacetophenone|methylparaben|propylparaben|ethylparaben|butylparaben|benzyl alcohol|methylisothiazolinone|benzalkonium chloride)$/, role: 'Preservative', text: 'Keeps the product free of germs.' },
  { test: /^(disodium edta|tetrasodium edta|edetate disodium|trisodium ethylenediamine disuccinate|sodium phytate)$/, role: 'Stabilizer', text: 'Keeps the formula stable.' },
  { test: /^(citric acid|sodium citrate|sodium hydroxide|potassium hydroxide|triethanolamine|tromethamine|potassium phosphate|dipotassium phosphate|trisodium phosphate|disodium phosphate)$/, role: 'pH adjuster', text: 'Sets the acidity of the formula.' },
  { test: /^(xanthan gum|carbomer|carbomer homopolymer.*|acrylates c10 30 alkyl acrylate crosspolymer|polyacrylate crosspolymer 6|hydroxyethylcellulose|hydroxypropyl methylcellulose|ammonium polyacryloyldimethyl taurate|polyacrylamide|sodium chloride|peg 150 pentaerythrityl tetrastearate|peg 120 methyl glucose dioleate|hydroxyethyl acrylate sodium acryloyldimethyl taurate copolymer)$/, role: 'Thickener', text: 'Gives the product its texture.' },
  { test: /^(polysorbate \d+|glyceryl stearate( se)?|peg 100 stearate|ceteareth \d+|sodium lauroyl lactylate|behentrimonium methosulfate|cetearyl olivate|sorbitan \w+|hydrogenated lecithin|lecithin|potassium cetyl phosphate|isoceteth 20|laureth \d+|peg 40 hydrogenated castor oil|peg 60 hydrogenated castor oil|cetearyl glucoside)$/, role: 'Emulsifier', text: 'Keeps water and oil mixed together.' },
  { test: /^(avobenzone|homosalate|octisalate|octocrylene|octinoxate|ethylhexyl (salicylate|methoxycinnamate|triazone)|butyl methoxydibenzoylmethane|zinc oxide|titanium dioxide|bis ethylhexyloxyphenol methoxyphenyl triazine|diethylamino hydroxybenzoyl hexyl benzoate)$/, role: 'UV filter', text: 'Protects the skin from the sun.' },
  { test: /^(tocopherol|tocopheryl acetate)$/, role: 'Vitamin E', text: 'An antioxidant that also protects the formula.' },
  { test: /^(cholesterol|phytosphingosine)$/, role: 'Barrier lipid', text: 'Works with ceramides in the skin barrier.' },
  { test: /^squalane$/, role: 'Emollient', text: 'A light oil that softens the skin.', key: 'Squalane' },
  { test: /^(caprylic capric triglyceride|dicaprylyl carbonate|c12 15 alkyl (benzoate|lactate)|isononyl isononanoate|c13 14 isoparaffin|isododecane|isohexadecane)$/, role: 'Emollient', text: 'Softens the skin and helps the product spread.' },
  { test: /^(stearic acid|palmitic acid|myristic acid|lauric acid)$/, role: 'Fatty acid', text: 'Gives body to the formula or helps it cleanse.' },
  { test: /\b(seed|kernel|fruit|nut|bean)? ?(oil|butter)$/, role: 'Plant oil or butter', text: 'Softens the skin.' },
  { test: /^(silica|maltodextrin|zea mays starch.*|corn starch|aluminum starch octenylsuccinate|perlite|nylon 12|kaolin|bentonite|charcoal powder)$/, role: 'Absorbent', text: 'Soaks up oil or gives a matte finish.' },
  { test: /^((masking |natural )?fragrance|parfum|aroma|perfume|menthol|linalool|limonene|citronellol|geraniol)$/, role: 'Fragrance or sensation', text: 'Adds scent or a cool feeling. Does nothing for acne.' },
  { test: /\bextract$/, role: 'Plant extract', text: 'Effects depend on the plant and the dose, which the label does not give.' },
];

export function roleOf(raw: string): Role | null {
  const names = [...variants(raw), ...raw.split(/[/()]+/).map(norm)].filter(Boolean);
  for (const r of ROLES) if (names.some((n) => r.test.test(n))) return r;
  return null;
}
