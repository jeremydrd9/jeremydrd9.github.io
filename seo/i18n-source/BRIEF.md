# Localising the 4 free tools: brief for every language agent

Site: acne-track.com (Astro, repo root /Users/test/jeremydrd9.github.io). Product: AcneTrack, an acne app (face scan + questionnaire → likely causes, personalised routine, product and food scanners). You localise the four free tools into one or two languages. Work only in the files listed here. Do not commit, push, run the dev server, or edit any other file.

## What to produce, per language `<lang>`

1. `src/i18n/tools/<lang>.json`: same structure and exactly the same keys as `seo/i18n-source/en.json` (sections `ui`, `comedogenic`, `fungal`, `mix`, `routine`), every value translated. French and German versions are in `seo/i18n-source/fr.json` and `de.json`: use them to see how tone and length were handled.
2. Four tool pages in `src/content/tools/<lang>/<slug>.md`, one for each file in `src/content/tools/en/` (read all four fully first). Same frontmatter fields. Keep `key`, `tool`, `published` identical; set `updated: 2026-12-10`. Keep every `sources` entry exactly as in English (titles, publishers and urls are the exact published titles: never translate them). Translate `title`, `h1`, `description`, `lead`, `card`, every `faq` q and a, and the whole body. `related` stays as is.

## Keyword data decides the wording

Read `seo/research/markets/<code>.md` and grep `seo/research/markets/all.csv` for your country (columns: database;language;keyword;english_meaning;cluster;volume;kd). The `title`, `h1`, the file slug and the first sentence must use the words people actually type in your market, taking the highest-volume phrasing that honestly describes the tool (for example Germany searches "komedogen", "fungal akne", "skincare routine"; Italy "comedogeno", "acne fungina", "skincare routine"; Poland "składniki komedogenne", "trądzik grzybiczy"). If the local market keeps the English loanword, keep it. Slug: lowercase ASCII, digits and hyphens only (transliterate accents; for Greek, Hebrew and Korean use an English slug).
Spanish is written for Mexico and Latin America first while staying natural in Spain (comedogénico, granos / espinillas, rutina de skincare). Portuguese is Brazilian Portuguese (espinhas, cravos, rotina de skincare).

## Rules that cannot bend (health content)

- Translate, do not add. No new medical claim, no new number, no new source. Every figure, percentage, duration and concentration stays exactly as in English. Same sections in the same order, same number of FAQ entries.
- Never promise a result: no "cures", "guaranteed", "miracle", "clinically proven".
- The app's face analysis is a "scan": never call it a photo or picture of the skin.
- No long dashes (— or –) anywhere: use a comma, a full stop or a colon.
- Informal, direct address (the equivalent of French "tu" / German "du") where the language normally does this for a young audience; short sentences, simple words. It must read as written by a native speaker, not translated.
- Ingredient names (INCI) stay in their international form, with the local common name when one exists. Brand and product names are never translated. "AcneTrack" is never translated.
- Keep placeholders such as `{n}`, `{t}`, `{k}`, `{p}` and any HTML tag exactly as they are. Markdown links keep their URL; internal links to other tools must point to your own language's slugs (`/<lang>/tools/<your-slug>/`); links to `/guides/...`, `/ingredients/...` or `/mix/...` pages do not exist in your language: drop the link and keep the sentence.
- Limits enforced by the build: `title` ≤ 65 characters, `description` 70 to 165 characters, `card` ≤ 140 characters.
- Hebrew is right to left: write plain Hebrew text, no direction marks.

## Check your work

From the repo root run `python3 -I seo/i18n-source/check.py <lang>` and fix until it prints OK. Then re-read each page once as a native reader and fix anything stiff.

## Final message

Under 150 words per language: the four slugs with their titles, which Semrush keywords drove each title, anything you were unsure about (terms with no natural local equivalent), and the checker result.
