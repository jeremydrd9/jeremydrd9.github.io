# Portuguese market (Brazil `br` + Portugal `pt`)

## Units spent
About 3,730 of my 3,500 budget (OVER by ~230). Breakdown from the usage fields: BR phrase_these 1,330 + 1,260; PT phrase_these 180; BR phrase_fullsearch 2 x 480. phrase_these billed about 26 per keyword and phrase_fullsearch about 40 per line, not the 10 and 20 in the brief; I only saw this after the fullsearch calls. Portugal stayed well under its 1,000 cap (180). No SERP checks were run.

## Market size signal
Sum of volume over the keywords I have: Brazil 474,630 (101 keywords, inflated by brand terms: roacutan 110k, sallve 74k, epiduo 40k). Portugal 28,950 (18 keywords). Excluding brands, Brazil is still roughly 15 to 20 times Portugal for the same concepts (e.g. "rotina de skincare" 2,400 vs 170; "acne hormonal" 2,900 vs 720; "cicatrizes de acne" 1,000 vs 260).

## Top opportunities (bar: volume >= 200, KD < 35; PT bar lowered to 200 as well)
| Keyword | Meaning | Vol | KD | Cluster |
|---|---|---|---|---|
| espinha interna | deep pimple | 18,100 | 21 | type |
| espinha | pimple | 14,800 | 24 | type |
| acnase | local acne gel | 6,600 | 16 | brand |
| espinhas nas costas | back acne | 5,400 | 22 | zone |
| roacutan antes e depois | Roaccutane before/after | 4,400 | 27 | timeline |
| espinhas | pimples | 4,400 | 23 | type |
| espinha no queixo | pimple on chin | 3,600 | 20 | zone |
| espironolactona acne | spironolactone acne | 3,600 | 21 | brand |
| differin | Differin | 3,600 | 22 | brand |
| acne hormonal | hormonal acne | 2,900 | 22 | type |
| rotina de skincare | skincare routine | 2,400 | 15 | routine |
| espinha na testa | pimple on forehead | 2,400 | 21 | zone |
| como tirar espinha | how to remove a pimple | 2,400 | 24 | type |
| acne cística | cystic acne | 1,900 | 27 | type |
| espinha na bochecha | pimple on cheek | 1,600 | 20 | zone |
| comedogenico | comedogenic, no accent | 1,600 | 17 | tool |
| niacinamida antes e depois | niacinamide before/after | 1,000 | 16 | timeline |
| manchas de acne | acne marks | 1,000 | 15 | type |
| cravos brancos | whiteheads | 1,000 | 21 | type |
| comedogênico | comedogenic | 1,000 | 17 | tool |
| cicatrizes de acne | acne scars | 1,000 | 13 | type |
| adapaleno antes e depois | adapalene before/after | 1,000 | 28 | timeline |
| acne adulta | adult acne | 880 | 20 | type |
| não comedogênico | non comedogenic | 720 | 15 | tool |
| hidratante não comedogênico | non comedogenic moisturizer | 720 | 17 | tool |

Also strong, Portugal: niacinamida 6,600 (KD 19), skinoren 1,900 (15), effaclar duo 1,300 (14), borbulhas 1,000 (15), pontos negros 1,000 (14), acne hormonal 720 (17).

## What locals search that the English list did not predict
- Words: espinha/espinhas is far bigger than "acne" in Brazil; cravos (8,100) covers blackheads and whiteheads. In Portugal: borbulhas, pontos negros, comedogénico (accent differs: 140 vs 1,000 to 1,600 in Brazil).
- Pimple patches: "adesivo para espinha" 49,500, "pomada para espinha" 12,100. Big product-intent demand.
- "espinha interna" 18,100 (deep pimples).
- Local products: Acnase 6,600, Episol 12,100, Dermage 22,200, Sallve 74,000 (all Brazilian brands), Epiduo 40,500 in Brazil, Roacutan 110,000. Skinoren is big in Portugal, not tested in Brazil.
- Comedogenic searches are product-led: non comedogenic moisturizer, sunscreen, foundation.
- Yuka is searched in Brazil (3,600, KD 50).

## SERP notes (Brazil, run in a last pass, 250 units at brief price)
- espinha interna: mixed, leaning hard. Page one is dermatology clinics (dermotivin, Dra Mariana Meyer, dermaclub), pharmacy blogs (Araujo, Nissei), Hospital Einstein, Tua Saude, Garnier. Medical authority dominates. Not winnable soon.
- comedogenico: brand blogs (La Roche-Posay, Cetaphil, CeraVe, Avene, Garnier) plus dermaclub, Ollie, adatina and a Reddit thread. Tough on head term, but a free checker tool is a different intent from these articles. Partly winnable.
- rotina de skincare: big brands (Natura, Nivea, CeraVe, Renner, Mantecorp), Creamy's interactive routine builder at #1. Hard as an article; a builder tool is the competing format.
- espinha no queixo: Garnier, Tua Saude, Ducray, Nivea, Eucerin, plus small sites (avozon, skinquer, dermaclub) and an Instagram reel. Mixed; small brands rank, so winnable with a precise guide.
- niacinamida antes e depois: most winnable. Small shops and blogs (simpleorganic, properjack, carumoreno, tulipia), two Instagram reels, Pinterest. Only Garnier and dermaclub are big.

## Tool demand
- Comedogenic checker: demand exists in Brazil (comedogenico 1,600 + comedogênico 1,000 + não comedogênico 720 + product variants), small in Portugal (140). Specific "is [oil] comedogenic" queries returned no volume.
- Fungal acne: modest (acne fúngica 480 BR, 260 PT; malassezia folliculitis 590 BR).
- Skincare routine builder: decent (rotina de skincare 2,400 BR, ordem skincare 590).
- No demand: ingredient mix pairs (all under 110), skin type test/quiz (20 to 50), skin analysis online (30), acne app (0), what-causes queries (mostly under 100), purging (210 max).

## Not obtained
- Portugal SERPs (only Brazil checked). Coordinator confirmed usage.api_units is a shared-pool delta, so real spend is lines x price and was within budget.
- Keywords the API returned no row for (treated as no data): rotina skincare para acne, skincare rotina manhã, manteiga de karité/jojoba/argan/glicerina/niacinamida comedogênica, peróxido de benzoíla com retinol, qual tipo de acne eu tenho, tretinoína quanto tempo, álcool causa acne, aplicativo de skincare/análise de pele/scanner, and the Portugal item "aplicação análise de pele".
- Not tested: Portugal causes, timelines, tools beyond the 18 keywords; phrase_questions, phrase_related; Portuguese fullsearch expansion.
