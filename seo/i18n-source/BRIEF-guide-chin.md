# Brief : traduire le guide « acné menton, front, joues »

Dépôt : `/Users/test/jeremydrd9.github.io` (site Astro). Source : `src/content/guides/en/acne-on-chin-forehead-cheeks.md` (anglais, fait foi). Les versions `fr` et `de` existent déjà, ne pas y toucher.

Pour chaque langue confiée, écris `src/content/guides/<lang>/<slug>.md`.

## Règles

1. **Traduire sans ajouter.** Mêmes chiffres, mêmes sections, même ordre, même nombre de H2, même nombre de questions dans `faq`, mêmes puces de `summary`. Aucune affirmation absente de l'anglais. Pas d'invention de source.
2. **Front matter.** Garde `key: acne-chin-forehead`, `cluster`, `published`, `updated`, `related` tels quels. Traduis `title` (≤ 65 caractères), `h1`, `description` (70 à 165 caractères), `lead`, `summary`, `faq`. **`sources` : recopie à l'identique** (titres, éditeurs, URL, sans traduire).
3. **Titre, slug et première phrase** reprennent la formulation la plus cherchée du pays. Ouvre `seo/research/markets/<lang>.md` et cherche les lignes du cluster `zone` dans `seo/research/markets/all.csv` (colonnes `database;language;keyword;english_meaning;cluster;volume;kd`) : menton, front, joues, mâchoire. Slug en minuscules, sans accents, mots séparés par des tirets, dans la langue (coréen : slug anglais `acne-on-chin-forehead-cheeks`).
4. **Espagnol** : écrit pour le Mexique (vocabulaire neutre latino-américain, « granos »/« barros » selon les données). **Portugais** : du Brésil (« espinhas »).
5. **Liens internes** :
   - `/tools/` devient `/<lang>/tools/`
   - `/#download` devient `/<lang>/#download`
   - `/tools/comedogenic-ingredient-checker/` et `/tools/fungal-acne-safe-checker/` deviennent l'outil traduit de la langue : `/<lang>/tools/<slug>/`, où `<slug>` est le nom de fichier (sans `.md`) dans `src/content/tools/<lang>/` (comédogène = fichier avec comedogen/komedogen ; fongique = fichier avec fung/fungal/grzyb/svamp/sieni/malassezia).
   - `/guides/purging-vs-breakout/` et `/ingredients/is-coconut-oil-comedogenic/` n'existent qu'en anglais : garde ces URL anglaises telles quelles.
6. **Ton** : simple, direct, tutoiement si naturel dans la langue (sinon vouvoiement courant du web de la langue). Pas de tiret long (— ou –) : virgule, deux-points ou point à la place. L'analyse du visage dans l'app s'appelle un « scan » (traduit par le mot courant pour scan), jamais une photo. Signé par l'équipe AcneTrack, aucun expert inventé. Aucune promesse de guérison.
7. Garde le markdown (tableaux, gras, listes) identique en structure.

## Contrôle avant de rendre

```bash
cd /Users/test/jeremydrd9.github.io && node scripts/check-content.mjs
```
Il doit passer sans erreur pour tes fichiers (mots minimum, liens internes, promesses interdites). Vérifie aussi :
- `grep -c '^## ' fichier` égal à l'anglais (compte de l'anglais : lance-le sur la source) ;
- aucun `—` ni `–` dans tes fichiers ;
- chaque lien `/<lang>/tools/<slug>/` correspond à un fichier existant.

Ne lance pas de build complet, ne commite pas, ne pousse pas. Rends : la liste des fichiers écrits, le titre et le slug choisis par langue avec le mot-clé et son volume qui les justifient.
