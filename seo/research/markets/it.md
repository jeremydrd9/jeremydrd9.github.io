# Italian market (Semrush db `it`)

**Units spent:** about 2,910 of 3,000 (phrase_these ~91 lines x 10 = 910; 4 phrase_fullsearch x 20 lines x 20 = 1,600; 4 phrase_organic x 10 lines x 10 = 400; the `api_units_left` field reports the shared pool, so my total is my own count). 129 keywords in it.csv.

## Market size signal
Sum of volume over the 129 keywords: about 329k/month, inflated by head terms (skincare routine 27k, salicylic acid 27k, azelaic acid 18k, isotretinoin 18k, niacinamide 18k, Yuka 12k). Excluding actives and brands, the acne/pimple/blackhead/comedogenic space is roughly 100k. No cross-country comparison possible from my own data (Italy only). Bar used for opportunities: volume >= 200, KD < 35.

## Top 25 opportunities (volume >= 200, KD < 35)
| Keyword | Meaning | Vol | KD | Cluster |
|---|---|---|---|---|
| skincare routine | skincare routine (loanword) | 27100 | 18 | routine |
| acido azelaico | azelaic acid | 18100 | 17 | other |
| isotretinoina | isotretinoin | 18100 | 27 | other |
| punti neri | blackheads | 9900 | 26 | type |
| tretinoina | tretinoin | 8100 | 25 | other |
| patch brufoli | pimple patches | 6600 | 23 | type |
| brufoli | pimples | 5400 | 20 | type |
| brufolo | pimple | 4400 | 23 | type |
| punti neri giganti | giant blackheads (video intent) | 6600 | 32 | type |
| adapalene | adapalene | 3600 | 18 | other |
| epiduo | Epiduo | 2900 | 21 | brand |
| comedoni chiusi | closed comedones | 2400 | 15 | type |
| come togliere i punti neri dal naso | remove blackheads from nose | 2400 | 10 | zone |
| effaclar duo | Effaclar Duo | 2400 | 16 | brand |
| crema per brufoli | cream for pimples | 2400 | 15 | type |
| cerotti brufoli | pimple patches | 2400 | 15 | type |
| brufoli sulla fronte | pimples on forehead | 2900 | 17 | zone |
| brufoli schiena | back pimples | 1900 | 18 | zone |
| skinoren | Skinoren | 1900 | 17 | brand |
| acne cistica | cystic acne | 1600 | 20 | type |
| brufoli guance | cheek pimples | 1300 | 15 | zone |
| acne fungina | fungal acne | 1000 | 20 | tool |
| cicatrici acne | acne scars | 1000 | 16 | type |
| comedogeno | comedogenic | 880 | 11 | tool |
| fondotinta non comedogeno | non-comedogenic foundation | 720 | 15 | tool |

## What locals search that the English list did not predict
- "Brufolo/punti neri" videos: "video punti neri giganti" (8.1k), "spremitura punti neri video" (4.4k), "video schiaccia brufoli giganti" (4.4k). Pop-video intent, not a fit for a tool.
- Pimple patches ("patch brufoli", "cerotti brufoli": 6.6k + 2.4k), a product-shaped query.
- "Comedogeno" (masculine form, 880) beats "comedogenico" (480); "significato" variants and "non comedogeno" make-up queries (foundation 720, powder 390, concealer 210).
- "Brufoli sottopelle" (3.6k, KD 31) = cystic/blind pimples; "acne neonatale", "acne felina" are noise.
- Local pharmacy products: Effaclar Duo, Skinoren, Epiduo, Roaccutan (880), Vichy Normaderm (590), Differin (1.9k, KD 40). "Pillola acne" 140.
- Apps: Yuka 12.1k (KD 42), INCI Beauty 1.9k; "app acne" 0, "app skincare" 10, "app analisi pelle" 20.

## SERP notes
- acne fungina: mix of niche acne sites (acnerevolution.it), Ducray, women's magazine (amica.it), small blogs and shops, one Instagram reel. Winnable.
- comedogeno: beautycology, La Roche-Posay, small cosmetics blogs, Facebook posts, brand blogs. Winnable, no big medical authority; a checker tool would be differentiated.
- ordine skincare: perfume shops and brand blogs (profumeriaweb, Dermalogica, 50-ml, pharmacies), an Instagram reel. Winnable with a builder.
- analisi della pelle: clinics, Sephora service page, brand skin-test pages, my-personaltrainer. Mostly service/booking pages; no free AI tool leader. Winnable.

## Tool demand in Italy
- Comedogenic checker: demand is modest but real (comedogeno family ~3k combined; "comedogenic checker" 210 in English). No demand for per-ingredient queries (coconut oil 0).
- Fungal acne: yes (1,000, KD 20).
- Routine/order: skincare routine is large (27k), but "routine viso acne" 10 and other Italian variants are tiny; the English loanword carries the volume. Order: 480.
- Pairs: small (niacinamide + vitamin C 320, niacinamide + retinol 210, salicylic + retinol 140).
- Skin analysis/quiz: small (390 / 140 / 140).
- Triggers (milk, sugar, chocolate, creatine, stress): essentially none.
- Purging, "mappa viso": none. App queries: none; brand demand is only Yuka/INCI Beauty.
- Viral-app signal: no "acnetrack" volume yet (the term was in the batch and was not returned, treated as 0).

## Could not get
- Questions/related reports not run (budget). No history/trend data. "burro di karite", jojoba, argan, glicerina, niacinamide comedogenica, benzoyl peroxide + retinol, "stop pillola acne", "quanto dura il purging" returned no data (final). SERP checks only on 4 keywords; punti neri and patch brufoli not checked. Intent for a few rows is blank.
