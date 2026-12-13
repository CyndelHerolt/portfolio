# Contenu à confirmer ou compléter

Tout ce que je n’ai pas pu vérifier moi-même est listé ici. Rien n’a été inventé : quand une information manquait, le site la laisse de côté ou utilise une formulation prudente. Chaque point indique le fichier à modifier.

## Bloquant avant la mise en ligne

- [ ] **Hébergeur** (obligation légale, mentions légales) : nom, adresse et téléphone de l’hébergeur choisi. → `content/legal.ts`, section « Hébergement ».
- [ ] **Droit de montrer les créations graphiques de l’IUT** (affiches JPO, graduation, signalétique, vœux) : confirmer que tu peux les présenter dans un portfolio public, et si les illustrations sont de toi ou d’une banque d’images (certaines affiches contiennent des photos de modèles qui semblent issues de banques d’images). → `content/projects/iut-communication.ts`.
- [ ] **Photo de silhouette (page À propos)** : confirmer que c’est bien toi, qui l’a prise, et que le lieu est teamLab Borderless, Tokyo, 2025. → `content/photography.ts` (`portrait`), `i18n/locales/*.json` (`portraitCaption`).

## UniServices

- [ ] **Statut de déploiement** : en production, en recette, partiellement déployé ? Le site dit « en développement actif ». → `content/projects/uniservices.ts`.
- [ ] **Nommer ton collègue ?** Il est décrit sans son nom (« enseignant, directeur adjoint, qui m’a recrutée et formée »). Son nom figure dans le README public du dépôt ; à toi de voir si tu veux le citer, avec son accord.
- [ ] **Troisième contributeur** (bundle helpdesk) : mentionné sans nom. Le citer ?
- [ ] **Chiffres utilisés** : 1 338 commits sur 1 703 (hors bots) et 540 sur 711 dans `back/`, comptés sur la branche principale du dépôt public le 13/12/2026. Les conserver, les retirer ou les mettre à jour.
- [ ] **Date de début** : premier commit en novembre 2024, CDD depuis août 2024. Cohérent ?

## UniFolio

- [ ] « Recueil des besoins avec l’équipe pédagogique » : à confirmer.
- [ ] « Utilisé par le département MMI » : toujours en usage ? Combien de promotions (sans chiffre inventé) ?

## Profil et parcours

- [ ] **Opquast** : date d’obtention, niveau, lien vers le certificat. → `content/profile.ts` (`certifications`).
- [ ] **Niveau d’anglais** : « Avancé (C1) ». Certification (TOEIC, etc.) ou auto-évaluation ? Adapter si besoin. → `content/profile.ts` (`languages`).
- [ ] **BEP** : volontairement omis (il aurait permis de déduire ton âge). L’ajouter ?
- [ ] **Carrière antérieure** (vente et relation client, 2015–2018) : formulation à valider. → `content/profile.ts` (`earlierCareer`), `content/about.ts`.
- [ ] **LinkedIn** (`linkedin.com/in/cyndel-herolt`) et **Instagram** (`@cyndel_hlt`) : vérifier que ce sont bien les profils à afficher.
- [ ] **Récit « À propos »** : relire les cinq chapitres ; ils reprennent ton parcours sans rien de privé. Une citation sur l’aphantasie figurait sur ton ancien site ; je ne l’ai pas reprise (information de santé). À ajouter seulement si tu le souhaites. → `content/about.ts`.

## Photographie

La galerie est désormais alimentée par ton dossier PHOTO (203 photos, 8 séries ; le feu d’artifice a sa propre série depuis ton dossier `FeuArtifice`). L’ancienne série « Fragments » (métro, mouette, Biarritz, passerelle, silhouette) a été retirée car ces photos ne sont pas dans PHOTO : ajoute-les à PHOTO si tu veux les garder.

- [ ] **Droit à l’image, à vérifier en priorité** : des personnes sont reconnaissables. Il faut leur accord, ou au minimum être sûre que la diffusion est acceptable :
  - **Musique** (67 photos de concert) : gros plans d’artistes sur scène, un slammeur et le public (`stage-crowd-surf`), un chanteur au milieu du public (`stage-in-the-crowd`). Les noms de groupes visibles sur les fonds de scène ne sont pas cités dans les textes.
  - **Skate** (5 photos) : les skateurs sont reconnaissables.
  - **Japon** : une femme dans la foule à Osaka (`osaka-crowd`).
    → Pour retirer une photo, supprime sa ligne dans `content/photography.ts` et dans `assets-src/images.json`, puis relance `npm run images`.
- [ ] **Dates des séries Paleo et Musique** : l’appareil (Sony α6000) indique mars 2014 pour Paleo et 2014–2015 pour Musique, alors que ton ancien site datait Paleo de janvier 2026. L’horloge de l’appareil n’était probablement pas réglée, donc aucune date n’est affichée pour ces deux séries. Donne-moi les vraies dates si tu veux les afficher.
- [ ] **Lieux à préciser** : l’aquarium (juillet 2020), le skatepark (2018), les salles de concert et le feu d’artifice. Ils sont affichés de façon générique (« Aquarium », « Skatepark », « Sur scène »).
- [ ] **Lieux déduits, à vérifier** : Gozo pour les photos de Malte du 14 juillet 2022 (déduit de tes anciennes légendes pour deux d’entre elles) ; Kyoto pour les photos du Japon des 1er et 2 août 2025 ; sanctuaire Namba Yasaka (Osaka) pour la tête de lion.
- [ ] **Intitulés « Concerts » et « Un soir »** à la place d’une période pour les séries Musique et Feu d’artifice, faute de date fiable. À remplacer par une date ou un lieu si tu préfères.
- [ ] **Texte de la page Photographie** : je n’y nomme plus d’appareil. Tes photos viennent de quatre appareils (Canon EOS 1100D, Nikon D5300, Sony α6000 et un téléphone), et non uniquement du Sony α6000 comme l’indiquait ton ancien site.

- [ ] **Photo d’accueil (`me.png`)** : légende provisoire « En concert, en noir et blanc. » Si quelqu’un d’autre a pris la photo ou réalisé le collage, indique-le pour le créditer. → `i18n/locales/*.json` (`hero.photoCaption`, `hero.photoAlt`).

## Ce portfolio

- [ ] **URL du dépôt** une fois publié sur GitHub. → `content/projects/portfolio.ts` (`links.repository`).
- [ ] **Licence du code** : le README indique « partagé en lecture » sans licence open source. Choisir une licence (MIT par exemple) si tu veux autoriser la réutilisation du code (pas des photos ni des textes).

## Après chaque modification de contenu

```bash
npm test                 # vérifie traductions, images, structure
npm run dev              # puis, dans un second terminal :
npm run assets:render    # régénère les PDF du CV et les images de partage
```
