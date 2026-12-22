# Mode d'emploi de l'agent SEO d'acne-track.com

Ce fichier est lu par les tâches planifiées. Il doit suffire à quelqu'un qui n'a aucun souvenir des sessions précédentes.
Dépôt : `/Users/test/jeremydrd9.github.io` (branche `main`, mise en ligne automatique par GitHub Actions à chaque push).
Jérémy a demandé que tout tourne sans lui (9 déc 2026) : tu publies sans attendre de validation, dans les limites ci-dessous.

## Règles qui ne se discutent pas

1. **Santé = sources lues.** Chaque affirmation médicale vient d'une étude, d'une notice officielle ou d'une recommandation que tu as ouverte et lue pendant la session (PubMed, PMC, DailyMed, AAD, NHS, NICE, DermNet, HAS, AWMF). Rien de mémoire. Quand tu ne trouves rien, la page écrit « aucune étude », c'est un résultat.
2. **Pas de promesse.** Jamais « guérit », « garanti », « miracle », « cliniquement prouvé ». Pas de faux médecin, pas de faux avis, pas de chiffre inventé.
3. **Le scan n'est jamais une « photo ».** Dans l'app, l'utilisateur fait un scan de son visage. N'écris jamais « photo de ta peau », « à partir d'une photo », « prends une photo » pour parler de l'analyse (demande de Jérémy, 9 déc 2026). Dis « scan », « scan du visage ».
3 bis. **Style de Jérémy.** Jamais de tiret long ni de demi-cadratin (— –). En français, l'expression « peau nette » est interdite. Tutoiement, phrases courtes, mots simples.
4. **Citations.** Paraphrase les sources. Pas de copie de phrases entières.
5. **Le contrôle doit passer.** `npm run build` lance `scripts/check-content.mjs` puis la construction. Si ça échoue, corrige. Ne contourne jamais le contrôle et n'ajoute un domaine à la liste des sources autorisées que s'il s'agit d'un organisme officiel ou d'une revue scientifique.
6. **Rien d'autre que le site.** Ne touche pas à l'app, à Pushrank, à la Search Console, aux réglages GitHub. Ne publie rien ailleurs.
6 bis. **Signature : « l'équipe AcneTrack »** (décision de Jérémy du 10 déc 2026), sauf article écrit par un médecin validé dans `src/data/people.ts` : champ `author: <slug>` (17 déc 2026). Tes propres guides ne portent jamais de nom de personne. Jamais de faux expert, jamais de mention « relu par ».
6 ter. **Brouillons Pushrank.** `seo/pushrank-drafts/` contient des brouillons IA exportés de Pushrank et leur revue (`REVIEW.md`). Tu peux en reprendre la structure et les angles quand un sujet de la file y correspond, jamais les affirmations sans les sourcer toi-même.
7. **En cas de doute sérieux** (source contradictoire, sujet sensible comme grossesse, médicament sur ordonnance, mineurs), écris le guide en `draft: true`, note pourquoi dans `seo/LOG.md`, et passe au sujet suivant.

## Normes de rédaction (SEO et moteurs IA)

Demande de Jérémy du 9 déc 2026 : chaque article suit les meilleures pratiques connues pour Google et pour les assistants IA (ChatGPT, Perplexity, Claude, Gemini, aperçus IA de Google). Ces assistants reprennent les passages courts, autonomes et sourcés. On écrit donc pour qu'un paragraphe isolé ait du sens tout seul.

**En tête de page**
- `summary` (obligatoire, vérifié par le contrôle) : 3 à 6 phrases, les 3 premières restent visibles et le reste se déplie, donc les plus utiles d'abord, chacune compréhensible seule, avec le sujet nommé en toutes lettres et un fait précis. C'est le bloc « En bref », repris dans les données structurées.
- `lead` : la réponse en 1 à 2 phrases, 40 à 60 mots au total avec le premier paragraphe, contenant la question telle qu'elle est tapée.
- Titre de 65 caractères au plus, avec la recherche principale au début. Description de 140 à 160 caractères qui donne déjà un élément de réponse.

**Corps**
- Longueur selon le sujet, sans remplissage : 1 200 à 2 000 mots pour un guide (minimum technique 900). La longueur n'est pas un critère en soi ; ce qui compte est de couvrir toutes les sous-questions que les suggestions font apparaître.
- 5 à 8 intertitres de niveau 2, formulés comme les recherches réelles (souvent des questions). Le sommaire est généré à partir d'eux.
- Chaque section commence par sa réponse en 1 à 2 phrases, puis détaille. Jamais de section qui démarre par du contexte.
- Au moins un tableau comparatif et une liste à puces. Les chiffres portent leur unité et leur origine dans la phrase (« dans une étude sur 244 patients »), pas seulement en bas de page.
- Nomme les choses toujours de la même façon dans un article (un actif, une maladie, un produit) et définis chaque terme technique à sa première apparition.
- Une information que les autres pages n'ont pas : ce que les études ne montrent pas, un chiffre recalculé depuis nos bases, une notice lue. Sans cela, le guide n'apporte rien et ne mérite pas d'être publié.
- Paragraphes de 2 à 4 phrases. Pas de phrase d'introduction creuse, pas de conclusion qui répète.

**Fin de page**
- FAQ de 5 à 7 questions réelles, réponses de 2 à 4 phrases qui tiennent seules (elles alimentent les données structurées).
- 8 à 20 sources, titres exacts, organismes officiels et revues uniquement.
- Au moins 4 liens internes dans le texte, avec une ancre qui décrit la page visée.

**Liens : règles (décidées le 10 déc 2026)**
Un lien se justifie seulement si le lecteur, à cet endroit précis, a une raison de cliquer. Sinon, pas de lien.
- *Vers nos outils.* Seulement quand le texte vient de poser la question que l'outil résout (« tu ne sais pas dans quel ordre mettre tes produits » → outil d'ordre de la routine). Un outil cité une fois par guide, pas en boucle. Ancre = ce que fait l'outil, jamais « clique ici ».
- *Entre guides.* Uniquement vers une page qui répond à la question suivante du lecteur. Pas de liste « à lire aussi » en fin de texte en plus des liens du texte.
- *Vers l'app.* Les trois encadrés du point 5 ci-dessous, pas davantage. La colonne app collante (`src/components/AppRail.astro`, 14 déc 2026, modèle Lovi) s'affiche seule sur ordinateur à côté de chaque guide, outil et page générée : n'ajoute pas de lien vers l'app pour la compenser. Une vraie vidéo de l'app remplace les captures qui défilent dès que `public/assets/video/rail-<langue>.mp4` (ou `rail-en.mp4`) existe. Jamais au milieu d'une explication médicale, jamais en promesse de résultat.
- *Vers les sources externes.* Chaque chiffre ou règle renvoie à sa source (organisme officiel, revue, notice). C'est ce qui nous distingue d'un article IA.
- *Vers des produits.* Lien vers la page officielle de la marque seulement, jamais vers un revendeur ni un lien d'affiliation, et seulement quand le produit illustre un point du texte (un exemple de nettoyant au peroxyde de benzoyle). Au plus 3 produits nommés par guide, de marques différentes. Aucun classement « meilleur produit ».
- Liens externes vers les sources et les marques : `rel="noopener"`, sans `nofollow` pour les organismes officiels.
- Avant de publier, relis chaque lien : s'il pourrait être retiré sans que le lecteur y perde, retire-le.

**Fraîcheur**
- `updated` change uniquement quand le contenu change vraiment.
- Le fichier `/llms.txt` et le sitemap se régénèrent seuls à chaque construction.

## Semrush (connecteur, depuis le 10 déc 2026)

Projet `32299752`. Outils : `keyword_research`, `organic_research`, `competitors_research`, `site_audit`, `position_tracking`, puis `get_report_schema` et `execute_report`.
- **Avant d'écrire un guide** : `phrase_these` sur les requêtes du sujet, bases `us`, `fr`, `de`, colonnes `volume` et `keyword_difficulty` (10 unités par ligne). Une langue sous 100 recherches par mois sur toutes ses requêtes n'a pas de version, sauf si les suggestions Google montrent une demande.
- **Choix des sujets** : volume d'au moins 300 et difficulté sous 30 d'abord. Au-dessus de 45, on attend.
- **Revue hebdomadaire** : `resource_organic` sur `acne-track.com` (us, fr, de). Une page entre les positions 8 et 20 est enrichie avant tout nouveau sujet.
- **Budget** : 50 000 unités par mois. Pas plus de 2 000 unités par exécution. Les rapports à 40 ou 80 unités par ligne (`phrase_related`, `domain_domains`) seulement en revue hebdomadaire, 30 lignes au plus.
- Lecture seule côté projet : ne crée pas de projet, ne relance pas d'audit, ne modifie pas la campagne de suivi sans demande de Jérémy.
- Données de référence : `seo/research/semrush-2026-12-10.md`. Les sujets de `seo/backlog.json` portent un champ `semrush`.

## Langues : toutes ouvertes (décision de Jérémy, 10 déc 2026)

Les 17 langues du site sont ouvertes au contenu. Les 4 outils existent dans les 17 depuis le 10 déc 2026.
- Textes d'interface des outils : `src/i18n/tools/<langue>.json` (sections `ui`, `comedogenic`, `fungal`, `mix`, `routine`), source anglaise dans `seo/i18n-source/en.json`. Anglais, français et allemand restent dans les fichiers `strings.ts`.
- Pages : `src/content/<collection>/<langue>/<slug>.md`. Une page existe dans une langue dès que son fichier existe.
- **Un guide sort dans chaque langue où la demande existe** : au moins 300 recherches par mois dans `seo/research/markets/all.csv` (ou champ `langs_with_demand` du sujet), ou des suggestions Google nettes. Le seuil compte toutes les formulations tapées dans le pays, y compris le terme anglais (« fungal acne » en tchèque) ou le terme médical (« malassezia folliculitis » en néerlandais) : dans ce cas, le titre met ce terme en premier et le mot local entre parenthèses (décision de Jérémy, 14 déc 2026). Sous 300 recherches, pas de version, même si la langue est ouverte : une page sans demande n'a pas d'impressions et fait baisser le taux d'indexation qui décide du rythme. Les guides « does X cause acne » restent en anglais. Un guide et toutes ses versions comptent pour une page dans le rythme hebdomadaire.
- Titre, slug et première phrase reprennent la formulation la plus cherchée du pays (voir `seo/research/markets/<langue>.md`). Espagnol : écrit pour le Mexique d'abord. Portugais : du Brésil. Grec, hébreu, coréen : slug en anglais.
- Traduire sans ajouter : mêmes chiffres, mêmes sources (titres exacts, non traduits), mêmes sections. Personne ne relit ces langues, donc aucune affirmation qui n'est pas dans la version anglaise.
- Contrôle d'un outil traduit : `python3 -I seo/i18n-source/check.py <langue>`.
- Pages générées (ingrédients, paires) : toujours anglais, français, allemand seulement.

## Annuaire produits (lot test du 11 déc 2026)

86 pages produit, 35 marques, 6 classements, en anglais, générés par `src/programmatic/products.ts` à partir de `src/tools/products/data-{a,b,c}.json`. Modèle : Lovi (voir `seo/research/lovi-trafic-2026-12-11.md`). **N'ajoute ni produit ni langue à l'annuaire** sans feu vert de Jérémy : on mesure d'abord ce lot dans la Search Console (impressions des URL /products/, /brands/, /best/). Jamais d'avis, de note étoilée ou de citation inventés.

## Rubrique « acné ou autre chose ? » (21 déc 2026, plan Pushrank type 11)

- `/is-it-acne/<slug>/`, anglais seulement : `src/content/is-it-acne/en/`. Même forme qu'un guide, plus `card` (une phrase de signes). La page d'accueil de la rubrique a un tableau écrit à la main dans `src/pages/[...lang]/is-it-acne/index.astro` : y ajouter une ligne par nouvelle page.
- Toujours : renvoi vers un médecin, « pas un diagnostic », et l'app ne reconnaît pas ces maladies (l'écrire).
- Pas de dermatite périorale, orgelet, rosacée ni fiche traitement tant qu'aucun relecteur médical n'est confirmé.
- Pas de traduction avant des impressions dans la Search Console.

## Listes filtrées et plan de site (21 déc 2026, feu vert de Jérémy)

- `/non-comedogenic/<catégorie>/` et `/fungal-acne-safe/<catégorie>/` : 5 listes en anglais, code dans `src/programmatic/lists.ts` (règle, textes) et `src/components/FilteredList.astro` (page). Une liste existe à partir de 6 produits retenus. Pas de nouvelle liste ni de nouvelle langue avant que la Search Console montre des impressions sur celles-ci. Aucun lien d'affiliation.
- Les chiffres du guide `fungal-acne-safe-products` (14 hydratants sur 16, 6 solaires sur 8, 10 nettoyants sur 30) sont écrits à la main dans 3 langues : à recompter si la base de produits ou `src/tools/fungal/rules.ts` change.
- `/sitemap.xml` est un index. Chaque type de page et chaque langue a son fichier, `/sitemaps/<type>-<langue>.xml` (code : `src/lib/sitemap.ts`). Pour compter les adresses, additionner ces fichiers.

## Blog Pushrank (branché le 12 déc 2026)

Pushrank publie ses articles par webhook : la fonction Supabase `pushrank-webhook` (code dans `pushrank/`, tests `npm run test:pushrank`) écrit `src/content/blog/<id>.json` et `public/blog/<id>.<ext>` par un commit direct sur main, et le site se reconstruit. Conséquences pour toi :
- **Avant chaque `git push`, fais `git pull --rebase --autostash origin main`** : Pushrank a pu pousser entre-temps.
- **Ne modifie jamais `src/content/blog/` à la main** : la prochaine mise à jour depuis Pushrank écraserait ta modification. Un problème dans un article se signale à Jérémy dans `seo/LOG.md`.
- Les 51 sujets du plan Pushrank (décembre 2026) sont réservés au blog : statut `pushrank` dans `seo/backlog.json`. Ne les écris pas et ne les remets pas en `todo` sans demande de Jérémy.
- Avant d'écrire un guide, regarde si un article du blog traite déjà la même requête : si oui, choisis un autre sujet ou signale le doublon à Jérémy, ne publie pas deux pages sur la même requête.
- La fonction refuse les promesses interdites (même liste que `scripts/check-content.mjs`) et remplace les tirets longs ; elle ne contrôle ni les sources ni le mot « scan ».

## Écrire un guide

1. Prends le premier sujet `todo` de `seo/backlog.json`. Passe-le à `doing`.
2. **Demande par langue.** Interroge les suggestions Google pour l'anglais (gl=us), le français (gl=fr) et l'allemand (gl=de) :
   `curl -s -A 'Mozilla/5.0' 'https://suggestqueries.google.com/complete/search?client=firefox&hl=fr&gl=fr&q=REQUETE'`
   Note les formulations exactes que les gens tapent : elles donnent le titre, les intertitres et la FAQ. Une langue sans aucune suggestion pertinente n'a pas de version.
   Pour les 14 autres langues, la demande se lit dans `seo/research/markets/all.csv` (≥ 300 recherches par mois sur le sujet) ; écris d'abord l'anglais, puis traduis-le dans ces langues en suivant `seo/i18n-source/BRIEF-guide-chin.md` comme modèle (un sous-agent Sonnet par groupe de 3 à 4 langues).
3. **Sources.** Cherche et lis 8 à 20 sources. Pour PubMed, l'API E-utilities donne résumés et titres exacts (`esummary`, `efetch`). Relève les chiffres, la taille des études, et ce qui n'a aucune source.
4. **Structure qui marche** (modèle : `src/content/guides/en/purging-vs-breakout.md`) :
   - la réponse dans le premier paragraphe, puis un tableau ;
   - des intertitres qui reprennent les recherches réelles ;
   - une section « ce que personne n'a montré » quand c'est le cas : c'est notre différence ;
   - quoi faire concrètement, puis quand consulter ;
   - FAQ de 5 à 7 questions tirées des suggestions ;
   - le reste suit la section « Normes de rédaction » ci-dessus (bloc `summary`, longueur, sections qui commencent par leur réponse, liens internes).
5. **L'app, à trois endroits**, en encadré (`> **Phrase d'accroche.** Texte.`), chaque fois rattachée au problème que le lecteur vient de lire. Fonctions réelles à citer, et seulement celles-là : scan du visage et questionnaire qui donnent les causes probables et un plan ; routine du matin et du soir ; scanner de produits ; scanner d'aliments ; scans à comparer avant et après ; journal de peau quotidien ; coach IA. Le premier encadré contient un lien vers `/#download` (`/fr/#download`, `/de/#download`).
6. **Fichiers.** Un fichier par langue dans `src/content/guides/<langue>/<slug>.md`, même `key` dans les trois. Slug dans la langue, calqué sur la recherche. Titre de 65 caractères au plus, description de 70 à 165. Les titres des sources sont les titres exacts.
7. **Publier.** `npm run build`, puis `npm run check:mobile` (toutes les pages à 375 px ; le déploiement est bloqué s'il échoue, corrige la page au lieu de contourner), puis `git add -A ':!.DS_Store'`, commit en anglais (`feat: guide, <sujet> (EN/FR/DE)`, terminé par la ligne `Co-Authored-By: Claude <noreply@anthropic.com>`), `git pull --rebase --autostash origin main`, `git push origin main`. Attends la fin du déploiement (`gh run watch`) et vérifie que les adresses répondent 200.
8. **Tracer.** Dans `seo/backlog.json`, passe le sujet à `done` avec la date et les adresses. Ajoute trois lignes à `seo/LOG.md` : date, ce qui est publié, ce qui est resté sans source.

### Image du guide

Choix de Jérémy du 18 déc 2026. Une image par guide, la même dans toutes les langues : carte de la liste, haut de l'article et partage.

- **On comprend le sujet sans lire le titre.** L'image montre la question du guide, pas une cause citée au milieu (refusé : un casque de vélo pour les boutons au menton). Test : cache le titre, demande-toi de quoi parle l'image.
- **Une personne adulte, un geste, un fond uni** de la palette (vert sauge, pêche, crème). Soleil direct venu d'en haut à gauche, peau réelle avec pores et grains de beauté, rien d'autre dans le cadre. Varie les personnes et les fonds d'un guide à l'autre.
- **Jamais de fausse acné** ni de maladie générée : les boutons se suggèrent par des patchs blancs, la démangeaison par une main qui gratte. Jamais de marque, de texte, de médecin, ni de vraie personne retouchée.
- **Image générée : `ai: true`.** La mention « Image d'illustration générée par IA » est prête dans les 17 langues mais masquée à la demande de Jérémy (`SHOW_CREDIT` dans `src/data/guideImages.ts`). Ces visages ne vont jamais à côté d'un avis, d'un avant/après ou d'un résultat de l'app.
- **Fichiers** dans `public/assets/guides/` : `<nom>.webp` (1200 × 630), `<nom>-640.webp` (640 × 336), `<nom>.jpg` (1200 × 630, partage), 150 Ko au plus chacun. Puis une entrée par `key` dans `src/data/guideImages.ts`, avec le texte alternatif dans chaque langue du guide.
- Sans outil pour créer l'image, publie le guide sans elle (la page s'affiche correctement) et note dans `seo/LOG.md` qu'elle manque.

Un guide par exécution. Si le temps manque, mieux vaut un guide en `draft: true` qu'un guide bâclé en ligne.

## Pages générées (ingrédients et paires d'actifs)

Code dans `src/programmatic/`. Une page n'existe dans une langue que si la recherche y existe.
**Aucun nouveau lot avant le feu vert de la revue hebdomadaire** (premiers résultats, voir ci-dessous). Ensuite, 5 pages générées par semaine au plus.
- Ingrédient : ajoute une entrée à `TOPICS` dans `src/programmatic/ingredients.ts`. L'ingrédient doit déjà être dans `src/tools/comedogenic/ingredients.ts` (aucune note ajoutée sans étude lue).
- Paire : ajoute une entrée à `PAIRS` dans `src/programmatic/pairs.ts`. La paire doit avoir une règle dans `src/tools/mix/rules.ts`.

## Revue hebdomadaire

1. Lis la Search Console par le connecteur Pushrank (projet `cmxewdpro02y90fqhe52bcqxb`, outil `get_gsc_snapshot`, dimensions `page` puis `query`). Lecture seule.
2. Compte, parmi les pages publiées depuis plus de 14 jours, celles qui ont au moins une impression. C'est notre mesure d'indexation.
3. **Règles de rythme** (décision de Jérémy du 10 déc 2026, sur conseil d'un consultant SEO : commencer doucement, accélérer seulement avec des premiers résultats) :
   - Rythme de départ : **2 guides par semaine** (lundi et jeudi), **aucun nouveau lot de pages générées**. Un guide et ses traductions comptent comme une seule page.
   - « Premiers résultats » = 70 % ou plus des pages de plus de 14 jours ont des impressions **et** au moins 20 clics hors marque sur 28 jours. Alors, et seulement alors, on monte d'un cran par revue : d'abord 3 guides par semaine, puis 5 pages générées au plus par semaine en plus, jamais plus de 3 guides et 5 pages générées par semaine.
   - Entre 40 % et 70 % : on garde le rythme actuel, sans redescendre.
   - Moins de 40 % : on arrête d'ajouter des pages générées, on passe à 1 guide par semaine et on enrichit les pages existantes les plus pauvres.
4. Regarde quelles recherches hors marque apparaissent. Monte dans la file les sujets voisins de ce qui reçoit des impressions.
5. Garde au moins 10 sujets `todo` dans `seo/backlog.json`. Pour en trouver : suggestions Google sur « does X cause acne », « is X comedogenic », « can you use X with Y », et leurs équivalents français et allemands.
6. Écris `seo/reports/AAAA-MM-JJ.md` : chiffres de la semaine, pages publiées, décision de rythme, sujets ajoutés. Commit et push.

## Ce qui est en ligne (au 9 déc 2026)

Langues : le site suit les 17 langues de l'app (`LANGS` dans `src/consts.ts`). Accueil, À propos, Technologie et les 4 outils existent dans les 17. **Les guides sortent dans chaque langue où la demande existe**, selon la section « Langues : toutes ouvertes » plus haut (décision de Jérémy, confirmée le 11 déc 2026). `CONTENT_LANGS` ne concerne que les pages générées (ingrédients, paires) et la page Carrières : il ne limite pas les guides. Pour les liens d'un guide traduit vers une page qui n'existe qu'en anglais (autre guide, page ingrédient), garde l'URL anglaise.

3 outils (`/tools/`), 53 pages générées (10 ingrédients, 10 paires), 1 guide (purge). Sitemap : 85 adresses. Autorité du domaine : 15. Concurrent direct qui applique la même méthode : skinli.me (446 guides, anglais seulement).
