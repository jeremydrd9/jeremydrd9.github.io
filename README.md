# acne-track.com

Site statique Astro, publié sur GitHub Pages.

```bash
npm install
npm run dev      # développement (les brouillons sont visibles)
npm run build    # contrôle qualité puis construction dans dist/
```

## Où est quoi

- `legacy/*.html` : page d'accueil et pages écrites à la main. Reprises telles quelles, une vraie page par langue est fabriquée au build (`src/lib/legacy.ts`). Textes FR/DE dans `src/i18n/i18n.js` et `i18n-pages.js`.
- `src/content/guides/<langue>/<slug>.md` : guides. Modèle : `en/example-guide.md` (brouillon).
- `src/content/tools/<langue>/<slug>.md` : texte d'un outil (FAQ, sources). Le composant interactif est dans `src/tools/<outil>/`, choisi par le champ `tool`.
- `src/tools/comedogenic/` : vérificateur d'ingrédients comédogènes. `ingredients.ts` = la base (une note n'entre que si elle vient d'une étude publiée), `match.ts` = le rapprochement des noms INCI, `strings.ts` = textes de l'interface.
- `src/tools/fungal/` : vérificateur « acné fongique » (Malassezia). `rules.ts` = règles par famille d'ingrédients, avec le niveau de preuve.
- `src/tools/mix/` : « Peut-on mélanger ces actifs ? ». `rules.ts` = une règle par paire d'actifs avec son niveau de preuve (notice, essai, laboratoire, aucune source), `strings.ts` = les textes en 3 langues. Pas de liste INCI : des cases à cocher.
- `src/programmatic/` : pages générées à partir des bases des outils. `ingredients.ts` = pages « Tel ingrédient est-il comédogène ? » (`/ingredients/<slug>/`), `pairs.ts` = pages « Peut-on utiliser A et B ensemble ? » (`/mix/<slug>/`). Une page n'existe dans une langue que si la recherche y existe. Rythme : petits lots, on mesure l'indexation avant d'en ajouter.
- `src/tools/inci.ts`, `ui.ts`, `InciForm.astro` : socle commun des outils qui lisent une liste d'ingrédients.
- `src/content/pages/<langue>/<slug>.md` : pages de confiance (méthodologie, à venir).
- `src/layouts/Article.astro` : gabarit des guides (fil d'Ariane, FAQ, sources, données structurées, bloc app).
- `scripts/check-content.mjs` : contrôle qualité, bloque le build en cas d'échec.
- `seo/STRATEGIE-SEO.md` : la stratégie, relue par l'agent SEO.
- `public/analytics.js` : PostHog (projet de l'app, `source = website`), sans cookie ni capture automatique. Actif seulement sur acne-track.com ; en local, `localStorage.ph_test = '1'` pour tester.
- `public/` : fichiers servis tels quels (assets, CSS, `site.js`, `robots.txt`, `CNAME`).

## URLs

Anglais à la racine, français sous `/fr/`, allemand sous `/de/`. Les anciennes adresses (`/about.html`, `/privacy.html`, `/terms.html`) ne changent pas. Les anciens liens `?lang=fr` redirigent vers `/fr/`.

## Mise en ligne

Un push sur `main` lance `.github/workflows/deploy.yml`. **Avant le premier push, régler Settings > Pages > Source sur « GitHub Actions »**, sinon GitHub sert la racine du repo, qui n'a plus de `index.html`, et le site tombe.
