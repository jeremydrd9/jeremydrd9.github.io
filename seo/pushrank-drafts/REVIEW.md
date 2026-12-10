# Revue des 7 brouillons Pushrank (10 déc 2026)

Brouillons générés par Pushrank les 8 et 9 déc 2026, exportés ici en lecture seule (rien n'a été modifié côté Pushrank). Dossier hors de `src/`, donc rien n'est publié.
Grille : `seo/PLAYBOOK.md` (sources lues, scan jamais « photo », fonctions de l'app listées seulement, pas de tiret long, pas de chiffre inventé) et `seo/backlog.json`.

## Constat commun aux 7

- **Zéro source.** Aucun article ne cite une étude, une notice ou une recommandation. Pushrank le signale lui-même (règle CONTENT-012) sur 4 des 7. Toutes les affirmations santé sont donc « de mémoire » : à jeter ou à resourcer une par une.
- **Le scan appelé « photo ».** Le mot revient partout (de 2 à 24 fois par article) pour parler de l'analyse : « upload a face photo », « progress photos », « selfie ». Contraire à la règle 3.
- **Fonctions de l'app inventées ou floues.** Rappels, « check-ins », export des données, invites photo guidées, frise chronologique, plan qui se met à jour, comptage des boutons, score de gravité, zones du visage. Rien de cela n'est dans la liste du PLAYBOOK (scan + questionnaire qui donnent causes et plan ; routine matin/soir ; scanner de produits ; scanner d'aliments ; scans avant/après ; journal de peau ; coach IA). Ne jamais décrire ce que le scan mesure au-delà de ce que dit déjà la page Technologie : à valider avec Jérémy avant toute phrase sur le fonctionnement du scan.
- **Aucune recherche de volume.** Pushrank note « Volume not measured » pour les 7 mots-clés. Les priorités Pushrank (low/medium) ne reposent sur rien.
- **Forme hors normes.** 2 000 à 2 700 mots, 22 à 28 intertitres H3 pour 5 à 7 H2, avertissement médical répété 4 à 6 fois par article, FAQ génériques (pas tirées des suggestions Google), anglais seulement, pas de `summary` ni de `lead`, pas de section « ce que personne n'a montré ».
- **Ce qui est bon.** Pas de tiret long, pas de promesse de guérison, pas de chiffre précis inventé (les durées restent vagues : « several weeks », « a couple of weeks », « two or three nights a week », elles aussi sans source). Les plans (H2) et certains tableaux sont réutilisables.
- **Trois liens internes à corriger** : `technology.html` avec des ancres imposées par Pushrank, `/tools` et `/tools/comedogenic-ingredient-checker` (existe), aucun lien vers le guide purge déjà en ligne.

## Tableau de synthèse

| # | Brouillon | Verdict | Sujet du backlog | Priorité proposée |
|---|---|---|---|---|
| 1 | Personalized acne care app | Jeter | aucun | aucune |
| 2 | AI acne scanner app | Fusionner avec n°4 | nouvelle entrée `acne-scan-explained` | basse |
| 3 | Acne triggers and skin care | Fusionner (page carrefour) | nouvelle entrée `acne-triggers-diary` + toutes les « does X cause acne » | moyenne, après 4 guides causes |
| 4 | How acne face scanning works | Fusionner avec n°2, section face mapping vers `acne-face-map` | `acne-face-map` (existe) + `acne-scan-explained` | basse (scan), moyenne (face map) |
| 5 | Common causes of acne | Reprendre comme base | nouvelle entrée `acne-causes` (page pilier) | moyenne-haute |
| 6 | Best acne tracking app | Jeter | « later » : comparatifs d'apps | aucune pour l'instant |
| 7 | How to build an acne skincare routine | Reprendre comme base | `skincare-routine-order` (existe) | haute |

## 1. Personalized Acne Care App: What Personalization Really Means

Fichier : `personalized-acne-care-app.md` (Pushrank `cmxfu95ca044o0elbzcjlvydw`, 2 341 mots)

**Verdict : jeter.**

**Pourquoi.** Page commerciale déguisée en guide. Personne ne tape cette recherche pour apprendre quelque chose ; l'article est du remplissage autour de « une app ne remplace pas un médecin ». Aucune information que les autres pages n'ont pas (critère du PLAYBOOK).

**Ce qui ne va pas.**
- « Photo » 11 fois (« progress photos », « upload a face photo », « take baseline photos »).
- Fonctions inventées : « reminders, check-ins », personnalisation du rythme d'introduction des actifs, prise en compte des allergies.
- Section « Where this project fits » écrite à la 3e personne (« This project offers… »), ton de brochure.
- Santé sans source : actifs à introduire progressivement, crème solaire utile pour les marques, « several weeks ».
- 28 H3 pour 6 H2.

**À garder.** Le tableau « scan / questionnaire / les deux » peut nourrir la page Technologie si Jérémy le veut, en remplaçant le vocabulaire photo. Rien pour le backlog.

## 2. What Is an AI Acne Scanner App? A Beginner's Guide

Fichier : `ai-acne-scanner-app.md` (Pushrank `cmxf3ka950dgq0eqhaohoc2fr`, 2 051 mots)

**Verdict : fusionner avec le n°4** en une seule page sur le scan.

**Pourquoi.** Même sujet que le n°4 (« how acne face scanning works ») : deux pages se feraient concurrence. Le n°4 est plus propre, celui-ci apporte seulement la section confidentialité.

**Ce qui ne va pas.**
- « Photo » 18 fois, y compris dans le titre d'une section (« What Should You Check Before Uploading a Face Photo? »).
- Description technique non vérifiée et attribuée implicitement à l'app : le modèle « compte ou localise les boutons », « estime la gravité », « note les rougeurs ». Rien ne confirme que le scan d'AcneTrack fait cela ; à ne pas publier sans validation de Jérémy.
- Affirmations sans source : biais des modèles selon la couleur de peau (vrai sujet, mais il faut une étude), précision « varie beaucoup ».
- Quatre listes de questions « à se poser » qui se répètent.

**À garder.** La liste de questions sur la confidentialité (ce qui est collecté, durée de conservation, suppression, entraînement des modèles), à condition de vérifier qu'AcneTrack y répond bien dans sa politique.

**Backlog.** Nouvelle entrée proposée : `acne-scan-explained`, « How an acne face scan works (and what it can't tell you) », cluster `app`, priorité basse. Intérêt SEO faible tant que la marque n'est pas connue ; à faire après les premiers résultats.

## 3. Acne Triggers and Skin Care: Spot Your Personal Patterns

Fichier : `acne-triggers-and-skin-care.md` (Pushrank `cmxf3g5a614qk0gqhdj1zlcmm`, 2 580 mots)

**Verdict : fusionner**, en faire une page carrefour qui renvoie vers les guides « does X cause acne » du backlog.

**Pourquoi.** Il survole en un paragraphe chacun des sujets que le backlog traite en profondeur (stress, sucre, lait, sueur, produits capillaires, crème solaire, carte du visage). Publié tel quel, il cannibaliserait ces guides. Son angle propre, « noter ses déclencheurs sans conclure trop vite », est bon et colle au journal de peau de l'app.

**Ce qui ne va pas.**
- Santé sans source : acné adulte de la femme « frequently linked to hormones », boutons de la mâchoire « often discussed » comme hormonaux (c'est de la carte du visage, que l'article n°4 traite de folklore), délai de plusieurs jours entre déclencheur et bouton, régime à index glycémique élevé et lait, stress.
- Encadré final « Request expert advice » qui renvoie vers la page Technologie : promet un conseil d'expert qui n'existe pas (règle 2, pas de faux médecin).
- « Photo » 3 fois (« Take photos in the same light »).
- Plus long que la fourchette (2 580 mots), 28 H3.

**À garder.** Le tableau de suivi (catégorie / quoi noter / à garder en tête), l'exemple de bonne et mauvaise observation (« trois cycles sur trois » contre « le chocolat m'a donné de l'acné »), la liste des pièges (tout changer d'un coup, corrélation et cause). La liste « quoi apporter chez le dermatologue ».

**Backlog.** Nouvelle entrée proposée : `acne-triggers-diary`, « How to find your acne triggers (a tracking method) », cluster `lifestyle`, priorité moyenne, à écrire quand au moins 4 guides « does X cause acne » sont en ligne pour pouvoir y renvoyer.

## 4. How Acne Face Scanning Works: What Apps Can and Can't Tell You

Fichier : `how-acne-face-scanning-works.md` (Pushrank `cmxf3c6ci0i3e0fqhay8q2stt`, 2 186 mots)

**Verdict : fusionner** avec le n°2 (base de la page `acne-scan-explained`), et envoyer la section face mapping vers `acne-face-map`.

**Pourquoi.** Le meilleur des deux brouillons sur le scan : le tableau « ce que le scan peut / ne peut pas » est clair et honnête. La section « Does acne face mapping reveal what is happening inside your body? » est le bon angle pour le sujet `acne-face-map` du backlog, qui a de la demande réelle.

**Ce qui ne va pas.**
- « Photo » 21 fois, « selfie » plusieurs fois.
- Étapes techniques inventées présentées comme générales mais qui se lisent comme celles d'AcneTrack : détection du visage, découpage en zones (front, joues, menton), comptage, « rough severity level ». À ne pas publier sans validation.
- Face mapping : « limited scientific support » sans aucune étude citée ; les explications alternatives (produits capillaires sur le front, téléphone sur la joue, masque) sont plausibles mais non sourcées.
- Biais selon la couleur de peau : sans source.

**À garder.** Le tableau des limites, la distinction « face scanning » et « face mapping », la section face mapping comme point de départ du guide `acne-face-map`.

**Backlog.** `acne-face-map` (existe, priorité à remonter en moyenne : recherche réelle, bon angle « ce que personne n'a montré »). `acne-scan-explained` en basse.

## 5. Common Causes of Acne: What Research Says, and What It Doesn't

Fichier : `common-causes-of-acne.md` (Pushrank `cmxf37joe0d970eqhpd57db80`, 2 179 mots)

**Verdict : reprendre comme base**, pour une page pilier qui relie tous les guides « does X cause acne ».

**Pourquoi.** Le meilleur plan des sept : mécanisme en 4 étapes, causes établies, facteurs aggravants, mythes, questions ouvertes. Le tableau « niveau de preuve » est exactement notre format (dire ce qui est prouvé et ce qui ne l'est pas). Aucune mention « photo », pas d'encadré commercial abusif.

**Ce qui ne va pas.**
- Toutes les affirmations sont sans source, alors que ce sont les plus faciles à sourcer (recommandations AAD, NICE, revues PubMed) : les 4 mécanismes, *Cutibacterium acnes*, androgènes, SOPK, hérédité, médicaments (corticoïdes, stéroïdes anabolisants, antiépileptiques), lait écrémé, index glycémique, stress, tabac « non tranché », soleil qui fonce les marques.
- Le tableau « Evidence level » (Strong, Moderate, Mixed…) est une notation inventée : chaque case doit venir d'une source lue, sinon c'est un chiffre déguisé.
- Lien « AI acne skin analysis technology » qui suggère que l'app montre où les boutons se concentrent : fonction non listée.
- 22 H3 pour 5 H2, pas de H2 avec la recherche principale.

**Backlog.** Nouvelle entrée : `acne-causes`, « What causes acne: what's proven and what isn't », cluster `condition`, priorité moyenne-haute. Recherche très concurrentielle pour un domaine d'autorité 15, donc la valeur est surtout le maillage interne : à écrire quand 3 ou 4 guides causes sont en ligne, puis à relier à chacun.

## 6. Best Acne Tracking App: A Checklist for Choosing the Right One

Fichier : `best-acne-tracking-app.md` (Pushrank `cmxf33cfw0d5e0eqh40n8ptev`, 2 718 mots)

**Verdict : jeter.**

**Pourquoi.** Quelqu'un qui cherche « best acne tracking app » veut une liste d'apps, pas une grille de lecture. Une grille « neutre » publiée par AcneTrack qui renvoie vers AcneTrack n'est crédible ni pour Google ni pour le lecteur. Pushrank le signale lui-même (« thin_content », avertissements répétés).

**Ce qui ne va pas.**
- « Photo » 24 fois, record du lot.
- Fonctions laissées entendre : invites photo guidées, frise chronologique, export pour le dermatologue, plan qui se met à jour selon les nouveaux scans.
- Encadré « Request expert advice » : même problème que le n°3.
- Plus long que la fourchette (2 718 mots), méta description de 157 caractères.

**À garder.** Le tableau critère / bon signe / signal d'alerte pourra servir au futur comparatif d'apps (section `later` du backlog), avec des faits datés pris sur les pages publiques des concurrents. Pas d'entrée `todo` maintenant.

## 7. How to Build an Acne Skincare Routine You Can Stick To

Fichier : `how-to-build-an-acne-skincare-routine.md` (Pushrank `cmxf2xqrf0cwy0eqh0xfqs02p`, 2 717 mots)

**Verdict : reprendre comme base** pour `skincare-routine-order`.

**Pourquoi.** Sujet à vraie demande et déjà dans le backlog. Le plan matin / soir, le tableau des 4 étapes (nettoyer, traiter, hydrater, protéger) et la section « trop agressif » sont solides et pratiques. Lien naturel avec la routine matin/soir de l'app.

**Ce qui ne va pas.**
- Conseils santé sans source : niacinamide et acide azélaïque le matin, rétinoïdes déconseillés pendant la grossesse (sujet sensible : règle 7, `draft: true` tant que la notice n'est pas lue), l'hydratant avant l'actif (« buffering ») qui réduirait l'efficacité, patch test « quelques jours », masser le nettoyant « around half a minute », « two or three nights a week », « a couple of weeks ». Durées non sourcées.
- Céramides et glycérine présentés comme utiles sans source.
- « Photo » 2 fois (« Take photos in the same lighting ») : remplacer par les scans avant/après.
- La FAQ « In what order » donne la règle « du plus fin au plus épais » sans source, alors que c'est la recherche principale du sujet.
- 27 H3, 2 717 mots.

**Backlog.** `skincare-routine-order` (existe). Priorité haute : à remonter juste après `whey-protein-acne`, parce que le brouillon fait gagner du temps sur la structure et que l'app a une fonction directement liée (routine du matin et du soir). Ajouter dans l'entrée la note « base : seo/pushrank-drafts/how-to-build-an-acne-skincare-routine.md ».

## Conclusion

Deux brouillons servent de base (routine, causes), trois apportent une section ou un angle à fusionner, deux sont à jeter. Aucun n'est publiable : il faut tout resourcer, remplacer chaque « photo » par « scan », retirer les fonctions inventées et les encadrés « expert advice ». Leur vraie valeur est la structure, pas le texte. Les entrées proposées ci-dessus n'ont pas été ajoutées à `backlog.json` (hors du périmètre de cette revue).
