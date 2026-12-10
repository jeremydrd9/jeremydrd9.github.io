# Stratégie SEO AcneTrack

Version du 8 décembre 2026. Ce document est le plan, et il deviendra le « cerveau » de l'agent SEO (il le relit à chaque passage).

## 1. Verdict

Oui, il y a un vrai coup à jouer, mais pas en copiant Taller tel quel. Trois différences à avoir en tête :

1. **L'acné est un sujet santé (YMYL).** Sur « how to get rid of acne », Google met Healthline, l'AAD, Cleveland Clinic, CeraVe. On ne gagnera pas ces requêtes avant longtemps. On gagne par les outils, la longue traîne, le programmatique et les langues où la concurrence est faible.
2. **Taller est tout neuf.** Leur sitemap compte 101 pages, toutes créées entre le 5 novembre et le 7 décembre 2026. C'est un bon modèle de structure, pas encore une preuve de résultat. Leur courbe de trafic est à vérifier dès qu'Ahrefs ou Semrush est branché.
3. **Notre site actuel ne peut rien classer.** 6 pages, une seule page de contenu, aucun analytics, et les versions FR/DE passent par `?lang=` avec du JavaScript : Google ne voit que l'anglais.

Objectif réaliste (mes estimations, pas des données, à recaler avec les vrais volumes) :

| Horizon | Pages en ligne | Visites organiques / mois |
|---|---|---|
| Mois 1 à 2 | 150 à 300 | proche de 0 (indexation) |
| Mois 3 à 4 | 500 à 800 | 5 000 à 20 000 |
| Mois 6 | 1 200+ | 30 000 à 80 000 |
| Mois 12 | 2 500+ | 150 000 à 400 000 |

Hypothèse business : 2 % des visiteurs installent l'app (plus sur les outils, moins sur les articles). À 100 000 visites, cela fait environ 2 000 installs par mois, gratuites et cumulatives. C'est un canal qui se construit en 6 à 12 mois, pas un remplacement des créateurs à court terme.

## 2. Ce que fait Taller (à reproduire)

Structure relevée sur leur site le 8 décembre 2026 :

- **7 outils gratuits** à la racine (`/height-calculator`, `/growth-chart`...), chacun avec 1 500 à 2 000 mots sous l'outil : mode d'emploi, méthode, précision, FAQ, sources.
- **37 guides**, dont une grosse série « does X... » (does coffee stunt growth, does creatine stunt growth...).
- **Pages programmatiques** à partir d'un seul gabarit et d'une seule source de données (CDC) : 23 pages « taille moyenne à X ans », 16 pages « how tall will I be », 14 pages par taille.
- **Confiance** : pages `/methodology` et `/editorial-policy`, section Sources sur chaque page, « ce qu'on ne prétendra jamais ».
- **Technique** : Next.js, schémas `WebApplication` + `FAQPage` + `Article` + `BreadcrumbList`, 30 à 55 liens internes par page, 16 à 20 liens vers l'app par page.
- Pas d'auteur nommé, pas de relecteur médical. C'est leur point faible, et sur l'acné ce serait une faute.

## 3. Notre angle : pourquoi on peut gagner

- **Les outils.** Les requêtes « checker », « calculator », « quiz » sont tenues par de petits sites (cliniques, blogs), pas par Healthline. Un outil meilleur et plus rapide peut passer devant.
- **Le programmatique à partir de données.** Ingrédients, produits, aliments, combinaisons d'actifs : des milliers de requêtes précises, chacune avec une réponse factuelle.
- **L'allemand et le français.** La DACH est notre meilleur marché et les résultats Google en allemand sur l'acné sont bien plus faibles qu'en anglais (à confirmer avec les données). Chaque page sort en EN, DE et FR sur de vraies URLs.
- **Nos données.** Des agrégats anonymes de l'app (causes par âge, par pays, aliments les plus scannés) donnent des études que personne d'autre ne peut publier. C'est ce qui amène des liens et des citations par les IA.
- **Les requêtes « IA ».** « AI acne scanner », « AI skin analysis », « acne tracker app » : peu de concurrence sérieuse, et c'est exactement notre produit.

## 4. Architecture du site

Tout reste sur `acne-track.com`, en sous-dossiers (jamais de sous-domaine pour le contenu).

```
/                         page d'accueil actuelle (inchangée)
/tools/                   hub des outils
/tools/<outil>            un outil + son contenu
/guides/                  hub des guides
/guides/<sujet>           articles
/ingredients/<nom>        « Is X comedogenic? Is X good for acne? »
/products/<marque-produit> « Is X good for acne-prone skin? »
/does-it-cause-acne/<x>   aliments, compléments, habitudes
/mix/<a>-and-<b>          « Can you use A with B? »
/compare/<a>-vs-<b>       produits, actifs, traitements, apps
/research/                études issues de nos données
/methodology, /editorial-policy, /about, /authors/<nom>
/de/..., /fr/...          mêmes arbres traduits, hreflang complet
```

**Technique.** Migration du repo `jeremydrd9.github.io` vers **Astro** : la page d'accueil est reprise telle quelle, les pages sortent en HTML statique (rapides), les outils sont des composants React, et on reste sur GitHub Pages sans frais. Le contenu vit dans des fichiers Markdown et JSON dans le repo : l'agent publie en faisant un commit.

## 5. Les outils (par ordre de lancement)

| # | Outil | Requêtes visées | Pages programmatiques dérivées |
|---|---|---|---|
| 1 | **Pore-clogging ingredient checker** (coller une liste INCI) | pore clogging ingredients checker, comedogenic checker | `/ingredients/<nom>` (300+), `/products/<produit>` (1 000+) |
| 2 | **Fungal acne safe checker** | fungal acne safe checker, malassezia safe | réutilise 1 |
| 3 | **Can I mix? (compatibilité d'actifs)** | can you use niacinamide with retinol... | `/mix/<a>-and-<b>` (150+) |
| 4 | **Does it cause acne? (aliments et compléments)** | does whey/creatine/milk cause acne | `/does-it-cause-acne/<x>` (150+) |
| 5 | **Acne face map interactif** | acne face map, chin acne meaning | pages par zone (12) |
| 6 | **Quiz : quel type d'acné ?** (hormonale, fongique, kystique...) | what type of acne do I have, hormonal acne quiz | pages par type (10) |
| 7 | **Routine builder** | skincare routine builder, routine for acne-prone skin | routines par type de peau et budget (40) |
| 8 | **Purge ou poussée ? + durée de purge** | purging vs breakout, how long does tretinoin purge last | pages par actif (15) |
| 9 | **Calculateur de dose cumulée d'isotrétinoïne** | accutane cumulative dose calculator | timeline mois par mois (8) |
| 10 | **Scan IA gratuit en ligne** (le funnel `quiz.acne-track.com`) | AI skin analysis free, acne scanner online | c'est la porte d'entrée vers l'app |

Les outils 1 à 9 tournent dans le navigateur avec un fichier de données : aucun serveur, aucun coût.

Sources de données : échelle de comédogénicité publiée (avec ses limites, dites clairement), Open Beauty Facts (base ouverte, avec attribution) pour les listes d'ingrédients des produits, études PubMed pour les aliments.

## 6. Les clusters de contenu

1. **Does X cause acne** : 150 sujets (lait, whey, créatine, chocolat, sucre, stress, masque, oreiller...). Lien direct avec le scanner d'aliments.
2. **Actifs** : « X for acne », « how long does X take to work », « X purging », « X vs Y » (adapalène vs trétinoïne, BHA vs peroxyde de benzoyle...).
3. **Par zone, par type, par profil** : menton, mâchoire, dos ; kystique, hormonale, fongique ; ado garçon, femme adulte, grossesse, arrêt de la pilule.
4. **Traitements** : isotrétinoïne, spironolactone, antibiotiques. Sujet très médical : sources officielles uniquement, renvoi au médecin systématique.
5. **Produits** : « is X good for acne », « X vs Y », « best moisturizer for acne-prone skin ». Verdict tiré de la liste d'ingrédients, pas d'avis inventés.
6. **Apps et IA** (les pages qui convertissent le plus) : « best acne tracker apps », « best skincare apps », « AI skin analysis apps », « AcneTrack vs X ». Comparaisons honnêtes, avec les limites de notre app.
7. **Research** : 1 étude par trimestre à partir de nos données agrégées. C'est le contenu qui gagne des liens.

## 7. Qualité et confiance (non négociable sur un sujet santé)

Publier beaucoup de pages IA sans contrôle est exactement ce que Google sanctionne (« scaled content abuse »), et une erreur sur l'isotrétinoïne peut nuire à quelqu'un. Donc :

- Chaque affirmation médicale a une source d'une liste fermée : AAD, NICE, Cochrane, PubMed, JAAD, HAS, AWMF.
- Liste de promesses interdites : guérir, résultat garanti, remplacer un dermatologue, « peau nette » en français.
- Pages `/methodology` et `/editorial-policy`, date de mise à jour visible, encart « quand consulter ».
- **Un vrai dermatologue relecteur**, nommé, avec sa page auteur. Jamais de faux médecin. C'est le plus gros levier de crédibilité, pour Google comme pour les IA.
- Pas de faux avis, pas de fausses notes dans les schémas.

## 8. L'agent SEO autonome

Il tourne dans le cloud sur le repo du site (tâches planifiées Claude Code), donc ton ordinateur n'a pas besoin d'être allumé.

**Chaque jour**
1. Prend le sujet en tête de `seo/backlog.json` (classé par volume, difficulté, proximité avec l'app).
2. Analyse les 10 premiers résultats, rédige en anglais avec sources.
3. Passe le contrôle qualité automatique : sources présentes et dans la liste fermée, promesses interdites absentes, pas de doublon avec une page existante, schéma valide, 5 liens internes minimum, bloc app présent.
4. Si le contrôle échoue, la page n'est pas publiée et le motif est noté.
5. Publie, traduit en DE et FR, met à jour le sitemap, signale la page aux moteurs (IndexNow).
6. Écrit une ligne dans `seo/journal.md`.

**Chaque lundi**
- Lit Search Console : requêtes en positions 5 à 20 (pages à renforcer), pages sans clics, cannibalisation.
- Réécrit les 5 pages les plus proches de la première page.
- Cherche de nouveaux mots-clés (Ahrefs ou Semrush), reclasse le backlog.
- T'envoie un bilan de 10 lignes : pages publiées, impressions, clics, installs, ce qui monte, ce qui est bloqué.

**Chaque mois**
- Audit technique (liens cassés, vitesse, indexation).
- Suivi de la visibilité dans ChatGPT, Perplexity et les AI Overviews.
- Liste d'opportunités de liens.

**Garde-fous automatiques**
- **Frein d'indexation** : si moins de 70 % des pages publiées depuis plus de 21 jours sont indexées, l'agent arrête de créer et améliore l'existant. C'est le signal que Google juge le contenu trop faible.
- Lots programmatiques de 50 pages maximum, le lot suivant ne part que si le précédent s'indexe.
- Les sujets « traitements » passent par le relecteur avant publication. Tout le reste part sans validation.
- Un fichier `seo/PAUSE` dans le repo arrête tout.

## 9. Mesure

- PostHog sur le site : vues, usage des outils, clics vers les stores.
- Liens vers l'app avec un paramètre de campagne par page, pour relier une page à des installs puis à des achats RevenueCat.
- Search Console : impressions, clics, positions, taux d'indexation.
- Indicateur principal : installs issues du site par semaine. Le trafic seul ne compte pas.

## 10. Feuille de route

**Phase 0, fondations (semaine 1)**
- Migration Astro, vraies URLs `/de/` et `/fr/`, hreflang, sitemap automatique.
- PostHog, Search Console, Bing Webmaster.
- Gabarits : outil, guide, programmatique, comparaison. Pages méthode, politique éditoriale, auteur.
- Recherche de mots-clés complète avec Ahrefs ou Semrush, backlog initial de 500 sujets chiffrés.

**Phase 1, lancement (semaines 2 à 4)**
- Outils 1 à 4 en ligne.
- 30 guides piliers.
- Premier lot programmatique : 50 ingrédients, 50 « does it cause acne ».
- 5 pages apps et IA.

**Phase 2, montée en charge (mois 2 à 3)**
- Outils 5 à 9, funnel web branché comme outil 10.
- Programmatique produits (par lots de 50), combinaisons d'actifs.
- Agent quotidien en autonomie complète.
- Première étude « research » et campagne de liens (presse beauté et santé, widget intégrable du checker, annuaires d'outils).

**Phase 3, domination (mois 4 à 12)**
- ES et IT.
- 1 étude par trimestre.
- Rafraîchissement continu piloté par Search Console.

## 10 bis. Plan des 90 jours (10 déc 2026, chiffré avec Semrush)

Les chiffres viennent de `seo/research/semrush-2026-12-10.md`. Ce plan remplace les phases 1 et 2 ci-dessus, trop rapides : on publie peu, sur ce qui a une demande mesurée et une difficulté basse.

**Ce que les données changent**
1. La plus grosse demande accessible est sur les outils qu'on a déjà : environ 40 000 recherches par mois aux États-Unis sur les vérificateurs (pore clogger checker 14 800, fungal acne checker 6 600), face à de petites cliniques. Le travail est de rendre ces 4 pages meilleures que les leurs, pas d'en créer 50 autres.
2. Le seul concurrent de notre taille qui a des top 5 (SkinTheory) les obtient sur les résultats d'un traitement semaine par semaine. Demande : tretinoin before and after 22 200, azelaic acid 4 400, difficulté 27. On n'a aucune page là-dessus.
3. L'allemand est plus facile à volume égal (komedogen 8 100 à difficulté 15, zystische akne 2 400 à 16).
4. Le français cherche les types d'acné (kystique 1 900, fongique 1 000, bouton menton 1 000), pas les aliments. Un guide « est-ce que X donne de l'acné » n'a pas de version française sauf si les suggestions Google en montrent une.
5. Acné hormonale (difficulté 77) et les requêtes générales attendent.

**Semaines 1 à 4 : les outils d'abord**
- Titres des outils alignés sur les mots tapés (fait le 10 déc : pore clogger checker, fungal acne checker, skincare routine builder, komedogen).
- Photos officielles des produits dans l'outil de routine.
- Outil n° 5 : délai d'un traitement (« combien de temps avant que ça marche »), une frise semaine par semaine par actif, tirée des essais et des notices.
- Enrichir les 3 vérificateurs : exemples de listes d'ingrédients réelles, réponses aux questions de la première page de Google, base d'ingrédients plus large que celle des concurrents.
- Guides, 2 par semaine, dans l'ordre de `seo/backlog.json` : créatine, trétinoïne semaine par semaine, stress, acné fongique ou comédons fermés, acide azélaïque, acné kystique (FR et DE), comédons fermés, boutons du menton.
- Suivi de positions Semrush : remplacer les mots-clés par défaut par nos 30 cibles (US, FR, DE).

**Semaines 5 à 8 : le groupe « délais »**
- Un guide par actif relié à l'outil n° 5 : acide salicylique, adapalène, niacinamide, peroxyde de benzoyle.
- Outil n° 6 : vérificateur de produit (le nom d'un produit, sa liste officielle, le verdict comédogène et acné fongique).
- Première revue des positions : toute page entre les positions 8 et 20 passe avant un nouveau sujet (on l'enrichit).
- Si les « premiers résultats » du mode d'emploi sont atteints : 3 guides par semaine, puis 5 pages générées par semaine.

**Semaines 9 à 12 : les liens**
- Sans liens, les outils plafonnent autour de la position 10 à 20. Trois leviers honnêtes : une étude tirée des données anonymes de l'app, un widget du vérificateur que d'autres sites peuvent intégrer, les annuaires d'outils. Les messages de prise de contact sont envoyés par Jérémy.
- Pages par produit (« is X fungal acne safe »), par lots de 20, si l'indexation tient.

**Objectif à 90 jours (estimation, pas une promesse)** : 5 à 10 requêtes d'outils dans le top 20 aux États-Unis, 3 guides « délais » dans le top 10, premières centaines de visites par mois. Les ordres de grandeur du tableau de la section 1 sont repoussés d'environ 3 mois.

**Ce qu'on ne fait pas** : sujets sur ordonnance (isotrétinoïne, spironolactone) et grossesse sans relecteur santé, faux avis pour valider les données structurées, photos avant/après de personnes sans leur accord.

## 10 ter. Plan multilingue (10 déc 2026)

L'étude par pays et le plan par langue sont dans `seo/research/markets/SYNTHESE.md`. En bref : Italie, Pologne, Brésil et Mexique pèsent autant que les États-Unis ou l'Allemagne avec une difficulté plus basse ; on ouvre ces quatre langues après avoir fini le socle anglais, allemand, français.

## 11. Ce qu'il me faut de ta part

1. **Ahrefs ou Semrush** : un seul suffit. Ahrefs est déjà installé dans cette app, il reste à l'autoriser avec `/mcp` (abonnement payant requis, prix à vérifier).
2. **Search Console** : créer la propriété `acne-track.com` avec ton compte Google. Je te prépare le fichier de vérification, puis un compte de service en lecture pour que l'agent lise les données.
3. **Feu vert pour la migration Astro** du repo du site.
4. **Un dermatologue relecteur** (quelques heures par mois). À défaut, on démarre sans, et les sujets traitements attendent.
5. **Accord pour publier des agrégats anonymes** des données de l'app dans les études.
