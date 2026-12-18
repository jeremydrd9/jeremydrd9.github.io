import type { Lang } from '../consts';
/* Menu « Outils gratuits » (en-tête) : nom court et phrase courte de chaque outil, dans les 17 langues.
   Les titres complets des pages restent dans src/content/tools/<langue>/. */
export type ToolKey = 'comedogenic' | 'fungal' | 'routine' | 'mix';
export const TOOL_ORDER: ToolKey[] = ['comedogenic', 'fungal', 'routine', 'mix']; // du plus recherché au moins recherché
type Pair = [name: string, sub: string];
const R = (comedogenic: Pair, fungal: Pair, routine: Pair, mix: Pair): Record<ToolKey, Pair> => ({ comedogenic, fungal, routine, mix });
export const TOOL_NAV: Record<Lang, Record<ToolKey, Pair>> = {
  en: R(['Pore clogging checker', 'Spot ingredients rated pore-clogging'], ['Fungal acne checker', 'Spot ingredients that can feed it'], ['Routine builder', 'Your products in the right order'], ['Mix actives', 'What goes together, what to split']),
  fr: R(['Pores bouchés', 'Repère les ingrédients comédogènes'], ['Acné fongique', 'Repère ce qui peut la nourrir'], ['Ma routine', "Tes produits dans le bon ordre"], ['Mélanger des actifs', 'Lesquels associer, lesquels séparer']),
  de: R(['Verstopfte Poren', 'Finde komedogene Inhaltsstoffe'], ['Pilzakne', 'Finde, was sie fördern kann'], ['Meine Routine', 'Deine Produkte in der richtigen Reihenfolge'], ['Wirkstoffe kombinieren', 'Was zusammenpasst, was du trennst']),
  es: R(['Poros tapados', 'Encuentra ingredientes comedogénicos'], ['Acné fúngico', 'Encuentra qué puede alimentarlo'], ['Mi rutina', 'Tus productos en el orden correcto'], ['Mezclar activos', 'Cuáles van juntos y cuáles separar']),
  it: R(['Pori ostruiti', 'Trova gli ingredienti comedogeni'], ['Acne fungina', 'Trova gli ingredienti che possono nutrirla'], ['La mia routine', "I tuoi prodotti nell'ordine giusto"], ['Mischiare gli attivi', 'Quali insieme, quali separare']),
  pt: R(['Poros entupidos', 'Encontre ingredientes comedogênicos'], ['Acne fúngica', 'Encontre o que pode alimentá-la'], ['Minha rotina', 'Seus produtos na ordem certa'], ['Misturar ativos', 'Quais combinam e quais separar']),
  nl: R(['Verstopte poriën', 'Vind comedogene ingrediënten'], ['Schimmelacne', 'Vind wat het kan voeden'], ['Mijn routine', 'Je producten in de juiste volgorde'], ['Actives combineren', 'Wat samengaat en wat je verdeelt']),
  pl: R(['Zatkane pory', 'Znajdź składniki komedogenne'], ['Trądzik grzybiczy', 'Znajdź składniki, które mogą go nasilać'], ['Moja rutyna', 'Twoje kosmetyki w dobrej kolejności'], ['Łączenie składników', 'Co łączyć, a co rozdzielić']),
  sv: R(['Tilltäppta porer', 'Hitta komedogena ingredienser'], ['Svampakne', 'Hitta det som kan gynna den'], ['Min rutin', 'Dina produkter i rätt ordning'], ['Kombinera aktiva ämnen', 'Vad som funkar ihop och vad du delar upp']),
  da: R(['Tilstoppede porer', 'Find komedogene ingredienser'], ['Fungal akne', 'Find ingredienser, der kan fremme den'], ['Min rutine', 'Dine produkter i den rigtige rækkefølge'], ['Bland aktive ingredienser', 'Hvad passer sammen, og hvad deler du']),
  nb: R(['Tette porer', 'Finn komedogene ingredienser'], ['Fungal akne', 'Finn det som kan fremme den'], ['Min rutine', 'Produktene dine i riktig rekkefølge'], ['Blande aktive ingredienser', 'Hva som passer sammen, og hva du deler']),
  fi: R(['Tukkeutuneet huokoset', 'Löydä komedogeeniset ainesosat'], ['Sieniakne', 'Löydä, mikä voi ruokkia sitä'], ['Oma rutiini', 'Tuotteesi oikeassa järjestyksessä'], ['Yhdistä aktiiveja', 'Mitkä sopivat yhteen, mitkä erikseen']),
  cs: R(['Ucpané póry', 'Najdi komedogenní složky'], ['Fungal acne', 'Najdi složky, které ho mohou podporovat'], ['Moje rutina', 'Tvoje produkty ve správném pořadí'], ['Kombinace účinných látek', 'Co kombinovat a co rozdělit']),
  ro: R(['Pori înfundați', 'Găsește ingredientele comedogenice'], ['Acnee fungică', 'Găsește ingredientele care o pot hrăni'], ['Rutina mea', 'Produsele tale în ordinea corectă'], ['Combină active', 'Ce merge împreună și ce separi']),
  el: R(['Φραγμένοι πόροι', 'Βρες τα comedogenic συστατικά'], ['Fungal acne', 'Βρες τι μπορεί να την τρέφει'], ['Η ρουτίνα μου', 'Τα προϊόντα σου στη σωστή σειρά'], ['Συνδυασμός actives', 'Ποια πάνε μαζί, ποια να χωρίσεις']),
  he: R(['נקבוביות סתומות', 'מצאו מרכיבים קומדוגניים'], ['אקנה פטרייתי', 'מצאו מרכיבים שיכולים להזין אותו'], ['השגרה שלי', 'המוצרים שלכם בסדר הנכון'], ['שילוב חומרים פעילים', 'מה מתאים יחד ומה להפריד']),
  ko: R(['모공 막힘 체커', '모공을 막는 성분 찾기'], ['진균성 여드름 체커', '원인균의 먹이가 될 수 있는 성분 찾기'], ['내 루틴', '내 제품을 올바른 순서로'], ['활성 성분 조합', '함께 쓸 성분, 나눠 쓸 성분']),
};

/* Deux groupes dans le menu : ce qu'on vient faire, puis les outils. */
export const TOOL_GROUPS: ToolKey[][] = [['comedogenic', 'fungal'], ['routine', 'mix']];
export const GROUP_NAV: Record<Lang, [check: string, build: string]> = {
  en: ['Check a product', 'Build your routine'],
  fr: ['Vérifier un produit', 'Construire ta routine'],
  de: ['Ein Produkt prüfen', 'Deine Routine aufbauen'],
  es: ['Revisar un producto', 'Crear tu rutina'],
  it: ['Controlla un prodotto', 'Crea la tua routine'],
  pt: ['Verificar um produto', 'Montar sua rotina'],
  nl: ['Een product checken', 'Je routine opbouwen'],
  pl: ['Sprawdź produkt', 'Ułóż swoją rutynę'],
  sv: ['Kolla en produkt', 'Bygg din rutin'],
  da: ['Tjek et produkt', 'Byg din rutine'],
  nb: ['Sjekk et produkt', 'Bygg rutinen din'],
  fi: ['Tarkista tuote', 'Rakenna rutiinisi'],
  cs: ['Zkontroluj produkt', 'Sestav si rutinu'],
  ro: ['Verifică un produs', 'Creează-ți rutina'],
  el: ['Έλεγξε ένα προϊόν', 'Φτιάξε τη ρουτίνα σου'],
  he: ['בדיקת מוצר', 'בניית שגרה'],
  ko: ['제품 확인하기', '루틴 만들기'],
};
