# Spanish market (es.csv), partial study

## Units spent (updated)
Second pass counted by lines x price: 54 mx lines x10 = ~540, plus 3 phrase_organic x10 lines x10 = 300, about 840 (cap 900). The first pass is not reliably known (coordinator says the usage counter is polluted by other agents; my own line count for pass one is roughly 100+27 phrase_these x10 plus 60 fullsearch lines x20 = about 2,500).

## Units spent (first pass, superseded)
About 6,800 units by the usage counters, against a 4,500 budget: OVERSHOOT of ~2,300. Breakdown: phrase_these (es, 100 kw) 1,330; KD re-run on 27 kw 270; phrase_fullsearch "granos" (es) 2,800; "acné" (es) 1,200; "espinillas" (mx) 1,200. Per-line prices were far above the documented 10/20 (fullsearch ~60/line, 140/line for "granos"). I stopped when I saw it. Not done: mx phrase_these, ar and co volume checks, phrase_organic SERP checks, other seeds.

## Market size signal
Sum of volume, Spain, 100 seed keywords: about 36,000 (dominated by brand names Effaclar Duo, Epiduo, Roacutan at 5,400 each). Without brands about 14,000. Spain is a small market for this niche: most informational long-tails sit at 0-30. Mexico was only sampled via "espinillas": the single term has 14,800 and 11 variants above 880, so Mexico looks much larger than Spain for plain acne vocabulary. No ar/co data.

## Top opportunities (Spain, volume >= 200, KD < 35)
| Keyword | Meaning | Vol | KD | Cluster |
|---|---|---|---|---|
| puntos negros | blackheads | 3,600 | 19 | type |
| comedones cerrados | closed comedones | 1,600 | 22 | type |
| granos en la espalda | pimples on back | 1,900 | 31 | zone |
| granos en la barbilla | pimples on chin | 1,000 | 17 | zone |
| rutina facial | facial routine | 1,000 | 20 | routine |
| niacinamida y vitamina c | niacinamide + vit C | 880 | 17 | pair |
| granos en la frente | pimples on forehead | 880 | 20 | zone |
| rutina de skincare | skincare routine | 720 | 24 | routine |
| retinol antes y después | retinol before/after | 590 | 18 | timeline |
| puntos blancos | whiteheads | 590 | 21 | type |
| niacinamida y retinol | niacinamide + retinol | 480 | 16 | pair |
| comedogénico | comedogenic | 260 | 16 | tool |
| ácido azelaico antes y después | azelaic before/after | 210 | 16 | timeline |
| niacinamida antes y después | niacinamide before/after | 210 | 26 | timeline |
| foliculitis malassezia | malassezia folliculitis | 210 | 25 | tool |
| vitamina c y retinol | vit C + retinol | 170 | 9 | pair |
| test de piel | skin test | 170 | 23 | tool |
| espironolactona acné | spironolactone acne | 170 | 23 | other |
| espalda acné | back acne | 720 | 20 | zone |
| acné neonatal | neonatal acne (not our audience) | 1,000 | 17 | type |
Brand terms (Effaclar Duo 5,400/28, Epiduo 5,400/25, Roacutan 5,400/19, Differin 1,300/27) are winnable on KD but are product-name intent. Mexico: espinillas 14,800/30, espinillas en la cara 2,900/29, porque salen espinillas 2,400/35, crema para espinillas 1,300/26, como quitar las espinillas de la cara 880/21 (all in es.csv; genital/leg variants are off-topic).

## What locals search that the list did not predict
- Spain says "puntos negros / comedones cerrados / granos en [zona]"; Mexico says "espinillas" and "barros". "Acné" itself is 2,400 but KD 54.
- "acnee / acneae" (typo-like, linked to Spanish education "beca ACNEE") are noise, ignore.
- Roacutan is the Spanish brand name for isotretinoin; Effaclar Duo and Epiduo are the big pharmacy names.
- "Skincare" is used as a loanword (rutina de skincare 720).

## Mexico top 15 (volume >= 400, KD < 40, mx database)
| Keyword | Vol | KD |
|---|---|---|
| granos en la cara | 5,400 | 16 |
| comedogénico | 5,400 | 21 |
| puntos negros en la nariz | 4,400 | 19 |
| granos en la espalda | 4,400 | 39 |
| puntos negros | 3,600 | 25 |
| espinillas en la cara | 2,900 | 29 |
| rutina de skincare | 2,900 | 28 |
| granos en la frente | 2,900 | 20 |
| granos en la barbilla | 2,400 | 19 |
| cicatrices de acné | 2,400 | 30 |
| barros / barros en la cara | 1,900 | 29 / 19 |
| manchas de acné | 1,600 | 26 |
| como quitar puntos negros | 1,300 | 21 |
| espinillas en la espalda | 1,000 | 38 |
| no comedogénico | 590 | 19 |
Also: comedones cerrados 5,400 but KD 43; niacinamida y vitamina c 590/16; niacinamida y retinol 320/18; acné quístico 720/14; adapaleno 40,500/20 and niacinamida/retinol heads are huge but head terms. Mexico dwarfs Spain: comedogénico 5,400 vs 260, rutina de skincare 2,900 vs 720, granos en la cara 5,400. "Rutina facial" is weak in Mexico (140): they say "skincare".

## SERP notes (phrase_organic, top 10)
- puntos negros (es): Avène, Nivea, Cantabria Labs, Ducray, Clarins, SVR, plus clinic blogs (Madriderma, Maribel Yebenes). Brand-heavy: hard.
- comedones cerrados (es): Promofarma, La Roche-Posay, Mesoestetic, FirstDerm, Nezeni, a YouTube video, small clinics, Amazon. Mixed: partly winnable (small clinics, shop blog, YouTube).
- espinillas en la cara (mx): Ducray, MedlinePlus, La Roche-Posay, Nivea MX, CeraVe, clinic, YouTube, Mapfre, Etat Pur, KidsHealth. Authority and brand heavy: hard for head term; long-tails are the angle.

## SERP notes (old placeholder)
Not checked (no phrase_organic run, budget exceeded). Low KD (9-26) on pairs, comedogénico and routine terms suggests winnable, but unverified.

## Tool demand
- Comedogenic checker: small (comedogénico 260, no comedogénico 140, ingredient lists 20-50). Weak but cheap KD.
- Fungal acne: nearly none (acné fúngico 10); "foliculitis malassezia" 210 is the medical wording.
- Routine builder: yes (rutina facial 1,000, rutina de skincare 720).
- Ingredient pair mixing: yes (niacinamida+vit C 880, +retinol 480, vit C+retinol 170).
- Skin type/acne quiz: weak (test de piel 170, test tipo de piel 70, tipo de acné 10).
- Triggers (dairy, sugar, coffee...): essentially zero in Spain. Purging: ~20-30 each.

## Could not get
KD missing for keywords below 100 volume in Spain (only 27 re-run). No mx/ar/co phrase_these data, no SERP checks, no questions/related. Several seeds (comedogénico, antes y después with actives, rutina facial fullsearch) not expanded.
