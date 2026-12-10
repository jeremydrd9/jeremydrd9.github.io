# French market (fr, be, ch)

## Units spent
About 3,760 of 4,000: 1,100 on 108 phrase_these (fr), 1,360 on phrase_fullsearch (68 lines, 7 seeds), 800 on be+ch (40 keywords each), 500 on 5 phrase_organic. The `usage` field in responses is the shared pool, so my own total is computed from lines x price. Pool stayed above 16,000.

## Market size signal
Sum of volume over all keywords I have numbers for (234 rows in fr.csv, including junk expansion rows): fr 133,000; be 8,290; ch 8,040. On the same 40 keywords, France is far larger than Belgium or Switzerland (e.g. "routine skincare" fr 1,600, be 390, ch 1,300; "comédogène" fr 1,600, be 170, ch 20). Belgium is roughly 10 to 15 percent of France for acne terms; Switzerland is smaller still except pharma brands and "routine skincare". Neither is worth its own pages: French pages cover them.

## Top opportunities (volume >= 200, KD < 35, relevant to acne/skincare)
| Keyword | Meaning | Vol | KD | Cluster |
|---|---|---|---|---|
| comment enlever les points noirs | how to remove blackheads | 2,400 | 10 | type |
| acné dans le dos / sur le dos / dos | back acne | 1,900 / 1,300 / 1,300 | 17 / 14 / 23 | zone |
| routine visage homme debutant | beginner men's face routine | 1,900 | 19 | routine |
| acné kystique | cystic acne | 1,900 | 23 | type |
| comédogène | comedogenic | 1,600 | 16 | tool |
| acné fongique | fungal acne | 1,000 | 16 | tool |
| acné inflammatoire | inflammatory acne | 1,600 | 20 | type |
| acné rétentionnelle | closed-comedone acne | 1,600 | 26 | type |
| bouton acné | acne pimple | 1,600 | 17 | type |
| bouton sous la peau | pimple under skin | 1,600 | 24 | zone |
| routine skincare | skincare routine | 1,600 | 24 | routine |
| spironolactone acné | spironolactone acne | 1,600 | 19 | brand |
| acné adulte | adult acne | 2,900 | 22 | type |
| extraction point noir | blackhead extraction | 3,600 | 20 | type |
| bouton menton signification | chin pimple meaning | 1,000 | 22 | zone |
| fond de teint non comédogène | non-comedogenic foundation | 880 | 18 | tool |
| routine soin visage | face care routine | 880 | 25 | routine |
| acné nodulaire | nodular acne | 720 | 19 | type |
| crème solaire non comédogène | non-comedogenic sunscreen | 720 | 21 | tool |
| bouton front signification | forehead pimple meaning | 590 | 15 | zone |
| routine peau grasse | oily skin routine | 590 | 19 | routine |
| crème non comédogène | non-comedogenic cream | 590 | 17 | tool |
| bouton joue signification | cheek pimple meaning | 480 | 15 | zone |
| acide azélaïque avant après | azelaic acid before/after | 480 | 14 | timeline |
| microkystes | microcysts | 480 | 13 | type |

Also strong but drug-brand or off-topic: Roaccutane 18,100 (KD 22), Epiduo 5,400, Effaclar Duo 2,900, Skinoren 2,900 (all KD under 25), roaccutane avant après 390 (KD 15), doxycycline acné avant après 390 (KD 12). Off-topic: acné du nourrisson 9,900, acné du chat 1,900.

## What locals search that the English list did not predict
- Zone and "signification" pages: bouton menton/front/joue signification (1,000 / 590 / 480). Jaw: 0.
- Back acne (acné dans le dos) is a real zone, 1,300 to 1,900.
- Retentional / inflammatory / nodular / microkystes: the French medical typology, not "closed comedones".
- Non-comédogène by product category (foundation, sunscreen, cream, moisturizer), 480 to 880 each: more than the generic ingredient checker.
- Pharmacy brands: Roaccutane, Epiduo, Skinoren, Effaclar Duo, spironolactone, doxycycline, Cutacnyl. Before/after on brands is thin (Effaclar 20, Skinoren 30, Epiduo 90).
- Local apps: INCI Beauty 9,900 (KD 43, navigational), Yuka cosmétique 320 (KD 38). Generic "scanner cosmétique", "application acné", "analyse peau application": 0.
- "Routine visage homme debutant" 1,900 (KD 19), a men's beginner angle.

## SERP notes (phrase_organic, fr)
- acné fongique: aroma-zone, ducray, skinandout, skinmarceau, nubiance, iherb, holyskin, qare, bioderma, korean-skincare. Mostly brands and shops with blog posts: winnable with a tool.
- comédogène: ecco-verde, aroma-zone, kreme-paris, caudalie, typology, patyka, mesoestetic, quimivita, lemoly. Small brands and blogs: winnable, KD 16.
- bouton menton signification: camillegabylore, idoinebio, ricaud, boticinal, soskin, nivea.ch, eucerin, ducray, vogue.fr. Small sites at 1 to 2: winnable.
- acné kystique: medecindirect, elsan, ducray, kiehls, paulaschoice, eucerin. Medical and brands: harder.
- routine skincare: lancome, sephora, cerave, kiehls, erborian. Big brands: hard head term; long tails (peau grasse, homme debutant) are the way in.

## Which tool types have demand
- Comedogenic checker: yes. "comédogène" 1,600 plus category pages 480 to 880. Ingredient-level queries ("huile de coco comédogène" 140, jojoba 90) are small, "liste ingrédients comédogènes" 0.
- Fungal acne: yes, 1,000 (KD 16) plus treatment 210.
- Routine builder: yes, many routine variants, 400 to 1,900.
- Skin analysis / diagnosis: modest, "diagnostic peau" 720 (KD 29), "analyse de peau" 210.
- Pair checker: weak, niacinamide + vitamin C 320, others under 110.
- Timeline pages: weak except azelaic acid 480, tretinoin 390, adapalene 210, Roaccutane 390.
- Trigger pages (dairy, sugar, creatine, stress, coffee): none, all 0 to 40, except "pilule acné" 590 and "alimentation acné" 140.
- Acne app / scanner: none.

## Could not get
- No keyword volume for "mauvais" long tails I did not test; "no data" rows are recorded as 0.
- Seeds "bouton", "boutons" returned only non-skin results (bed bugs, buttons): wasted about 400 units. "avant après" seed with an acne filter gave only 4 rows.
- No phrase_questions or phrase_related run (budget).
- Be and ch were checked on 40 French keywords only; Belgian and Swiss Dutch/German terms not covered.
