# Market keyword study: shared brief for every market agent

Product: AcneTrack, a mobile app (face scan + questionnaire that gives the likely causes of your acne, a personalised skincare routine, product and food scanners, progress tracking). Site: acne-track.com, a young site with low authority. It wins with free tools and precise guides, not with head terms. Goal of this study: find, per country and language, the searches with real monthly volume and low difficulty that the site can target.

## Tools

Semrush connector. Tool names start with `mcp__210c45f4-e3e4-4e2a-8c6c-ac7f9bad1895__` (load with ToolSearch if deferred: `get_report_schema`, `execute_report`, `keyword_research`). Flow: `execute_report` with `report` + `params`.

Reports you need (price in API units):
- `phrase_these` (10 / keyword): batch volume + difficulty. Params: `database`, `phrase` = up to 100 keywords separated by `;`, `export_columns` = ["keyword","volume","keyword_difficulty","intent"].
- `phrase_fullsearch` (20 / line): all searches containing a seed. Params: `database`, `phrase`, `display_limit`, `display_sort` = "volume_desc" (check the schema with `get_report_schema` once), `export_columns` = ["keyword","volume","keyword_difficulty"].
- `phrase_questions` (40 / line): questions containing a seed. Use sparingly.
- `phrase_related` (40 / line): related searches. Use sparingly.
- `phrase_organic` (10 / line): who ranks on page one. Params: `database`, `phrase`, `display_limit` 10, `export_columns` = ["position","domain","url"].

## Budget: hard rule

The account has one shared pool of API units for all agents. You have a personal budget, given in your task. Keep a running total (lines returned × price) in your notes and stop when you reach it. Never repeat a call that returned data. A "no data" answer is final for that keyword: do not retry it another way. If a response shows `api_units_left` under 3000, stop all Semrush calls immediately and write up what you have.

## Method

1. Translate the concept list below into the way real people type it in your market's language: everyday words, slang, with and without accents or diacritics, singular and plural, the English loanword when locals use it (e.g. "skincare routine", "fungal acne"). 2 to 4 variants per concept when they plausibly differ. Do not translate word for word: if a concept is not searched that way locally, replace it with the local equivalent.
2. Run `phrase_these` on all of them (batches of up to 100). Zero-volume keywords cost nothing extra to note, just record them as 0.
3. Expansion: take the seeds that surprised you (highest volume, lowest difficulty) and run `phrase_fullsearch` sorted by volume to discover searches you did not think of. Typical seeds: the local words for acne, pimples, blackheads, comedogenic, "before after", the main actives. Stay inside budget.
4. SERP check with `phrase_organic` on your 4 to 6 best opportunities: note whether page one is big health media and brands (hard) or small sites, forums, clinics, shops (winnable).
5. Do not use any other data source for numbers. No volume or difficulty from memory.

## Concept list (translate and localise)

A. Tools (checker / calculator / quiz intent)
- comedogenic ingredient checker, pore clogging ingredients checker, comedogenic ingredients list, is [ingredient] comedogenic (try coconut oil, shea butter, jojoba oil, argan oil, glycerin, niacinamide), comedogenic meaning, non comedogenic meaning
- fungal acne checker, fungal acne safe products, fungal acne, malassezia folliculitis, fungal acne treatment
- skincare ingredient checker, INCI checker / analyse cosmetic composition
- skincare routine order, skincare routine builder, skincare routine, acne skincare routine, routine for oily / acne-prone skin, morning routine, night routine
- can you mix: niacinamide + retinol, vitamin C + retinol, niacinamide + vitamin C, salicylic acid + retinol, benzoyl peroxide + retinol, what not to mix with retinol
- skin type test / quiz, what type of acne do I have, acne quiz, skin analysis (free, online, app), skin diagnosis

B. Treatment results and timelines
- [active] before and after, and how long does [active] take to work, for: tretinoin, adapalene / Differin, azelaic acid, benzoyl peroxide, salicylic acid, niacinamide, retinol, plus the best-known local acne products (e.g. Effaclar Duo, Skinoren, Epiduo, Aknenormin, Roaccutane / isotretinoin, spironolactone)
- skin purging, purging vs breakout, how long does purging last (local term, e.g. "Erstverschlimmerung")

C. Causes and triggers
- does [X] cause acne for: dairy / milk, sugar, chocolate, whey protein, creatine, stress, coffee, alcohol, smoking, the pill / birth control, stopping the pill, testosterone, sweat / sport, masks, pillowcase, makeup, sunscreen
- what causes acne, acne causes, acne and diet / food that causes acne

D. Acne types and zones
- hormonal acne, cystic acne, closed comedones / microcysts, blackheads, whiteheads, papules, nodular acne, adult acne, teenage acne, acne in men, acne in women
- pimples on chin / forehead / jawline / cheeks / back / chest meaning, acne face map
- acne scars, post-acne marks / hyperpigmentation, acne scars vs hyperpigmentation
- how to get rid of acne, how to get rid of pimples fast, pimple overnight

E. App and brand intent
- acne app, acne tracker, skin scanner app, face scan acne, AI skin analysis, skincare app, product scanner cosmetics app (and the local leaders, e.g. Yuka, INCI Beauty, CodeCheck, Hwahae)
- [brand] acne for: CeraVe, La Roche-Posay, The Ordinary, Paula's Choice, plus 2 or 3 strong local pharmacy brands

## Deliverables

Write two files in `/Users/test/jeremydrd9.github.io/seo/research/markets/` (do not touch any other file, do not commit, do not push):

1. `<code>.csv` (code given in your task), semicolon-separated, one line per keyword with data:
   `database;language;keyword;english_meaning;cluster;volume;kd;intent;source_report`
   cluster is one of: tool, timeline, trigger, type, zone, routine, pair, app, brand, other. Include every keyword you got a number for, including zeros.
2. `<code>.md`, in English, at most 700 words:
   - Units spent (your running total).
   - Market size signal: sum of volume across your keywords, and how it compares between the countries you covered.
   - Top 25 opportunities table: keyword, meaning, volume, KD, cluster. Opportunity = volume at least 200 and KD under 35 (lower the volume bar for small countries and say what bar you used).
   - What locals search that the English list did not predict (local words, local products, local apps).
   - SERP notes for the keywords you checked: winnable or not, and who ranks.
   - Which of our tool types has demand here and which has none.
   - Anything you could not get, stated plainly.

Your final message to the caller: the 10 best opportunities with numbers, the total units you spent, and any failure. Keep it under 300 words.
