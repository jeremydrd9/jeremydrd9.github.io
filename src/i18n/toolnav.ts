import type { Lang } from '../consts';
/* Menu « Outils gratuits » (en-tête) : nom court et phrase courte de chaque outil, dans les 17 langues.
   Les titres complets des pages restent dans src/content/tools/<langue>/. */
export type ToolKey = 'comedogenic' | 'fungal' | 'routine' | 'mix';
export const TOOL_ORDER: ToolKey[] = ['comedogenic', 'fungal', 'routine', 'mix']; // du plus recherché au moins recherché
type Pair = [name: string, sub: string];
const R = (comedogenic: Pair, fungal: Pair, routine: Pair, mix: Pair): Record<ToolKey, Pair> => ({ comedogenic, fungal, routine, mix });
export const TOOL_NAV: Record<Lang, Record<ToolKey, Pair>> = {
  en: R(['Pore clogging checker', 'Spot ingredients rated pore-clogging'], ['Fungal acne checker', 'See what can feed the yeast'], ['Routine builder', 'Your products in the right order'], ['Mix actives', 'What goes together, what to split']),
  fr: R(['Pores bouchés', 'Repère les ingrédients comédogènes'], ['Acné fongique', 'Vois ce qui peut nourrir la levure'], ['Ma routine', "Tes produits dans le bon ordre"], ['Mélanger des actifs', 'Lesquels associer, lesquels séparer']),
  de: R(['Verstopfte Poren', 'Finde komedogene Inhaltsstoffe'], ['Pilzakne', 'Sieh, was die Hefe nähren kann'], ['Meine Routine', 'Deine Produkte in der richtigen Reihenfolge'], ['Wirkstoffe kombinieren', 'Was zusammenpasst, was du trennst']),
  es: R(['Poros tapados', 'Encuentra ingredientes comedogénicos'], ['Acné fúngico', 'Mira qué puede alimentar a la levadura'], ['Mi rutina', 'Tus productos en el orden correcto'], ['Mezclar activos', 'Cuáles van juntos y cuáles separar']),
  it: R(['Pori ostruiti', 'Trova gli ingredienti comedogeni'], ['Acne fungina', 'Vedi cosa può nutrire il lievito'], ['La mia routine', "I tuoi prodotti nell'ordine giusto"], ['Mischiare gli attivi', 'Quali insieme, quali separare']),
  pt: R(['Poros entupidos', 'Encontre ingredientes comedogênicos'], ['Acne fúngica', 'Veja o que pode alimentar a levedura'], ['Minha rotina', 'Seus produtos na ordem certa'], ['Misturar ativos', 'Quais combinam e quais separar']),
  nl: R(['Verstopte poriën', 'Vind comedogene ingrediënten'], ['Schimmelacne', 'Zie wat de gist kan voeden'], ['Mijn routine', 'Je producten in de juiste volgorde'], ['Actives combineren', 'Wat samengaat en wat je verdeelt']),
  pl: R(['Zatkane pory', 'Znajdź składniki komedogenne'], ['Trądzik grzybiczy', 'Zobacz, co może karmić drożdżaki'], ['Moja rutyna', 'Twoje kosmetyki w dobrej kolejności'], ['Łączenie składników', 'Co łączyć, a co rozdzielić']),
  sv: R(['Tilltäppta porer', 'Hitta komedogena ingredienser'], ['Svampakne', 'Se vad som kan göda jästsvampen'], ['Min rutin', 'Dina produkter i rätt ordning'], ['Kombinera aktiva ämnen', 'Vad som funkar ihop och vad du delar upp']),
  da: R(['Tilstoppede porer', 'Find komedogene ingredienser'], ['Fungal akne', 'Se, hvad der kan fodre gæren'], ['Min rutine', 'Dine produkter i den rigtige rækkefølge'], ['Bland aktive ingredienser', 'Hvad passer sammen, og hvad deler du']),
  nb: R(['Tette porer', 'Finn komedogene ingredienser'], ['Fungal akne', 'Se hva som kan gi gjæren næring'], ['Min rutine', 'Produktene dine i riktig rekkefølge'], ['Blande aktive ingredienser', 'Hva som passer sammen, og hva du deler']),
  fi: R(['Tukkeutuneet huokoset', 'Löydä komedogeeniset ainesosat'], ['Sieniakne', 'Näe, mikä voi ruokkia hiivaa'], ['Oma rutiini', 'Tuotteesi oikeassa järjestyksessä'], ['Yhdistä aktiiveja', 'Mitkä sopivat yhteen, mitkä erikseen']),
  cs: R(['Ucpané póry', 'Najdi komedogenní složky'], ['Fungal acne', 'Zjisti, co může živit kvasinku'], ['Moje rutina', 'Tvoje produkty ve správném pořadí'], ['Kombinace účinných látek', 'Co kombinovat a co rozdělit']),
  ro: R(['Pori înfundați', 'Găsește ingredientele comedogenice'], ['Acnee fungică', 'Vezi ce poate hrăni drojdia'], ['Rutina mea', 'Produsele tale în ordinea corectă'], ['Combină active', 'Ce merge împreună și ce separi']),
  el: R(['Φραγμένοι πόροι', 'Βρες τα comedogenic συστατικά'], ['Fungal acne', 'Δες τι μπορεί να τρέφει τη ζύμη'], ['Η ρουτίνα μου', 'Τα προϊόντα σου στη σωστή σειρά'], ['Συνδυασμός actives', 'Ποια πάνε μαζί, ποια να χωρίσεις']),
  he: R(['נקבוביות סתומות', 'מצאו מרכיבים קומדוגניים'], ['אקנה פטרייתי', 'ראו מה יכול להזין את השמרים'], ['השגרה שלי', 'המוצרים שלכם בסדר הנכון'], ['שילוב חומרים פעילים', 'מה מתאים יחד ומה להפריד']),
  ko: R(['모공 막힘 체커', '모공을 막는 성분 찾기'], ['진균성 여드름 체커', '효모의 먹이가 될 수 있는 성분 보기'], ['내 루틴', '내 제품을 올바른 순서로'], ['활성 성분 조합', '함께 쓸 성분, 나눠 쓸 성분']),
};
