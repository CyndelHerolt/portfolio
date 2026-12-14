# Contenu à confirmer ou compléter

Tout ce que je n’ai pas pu vérifier moi-même est listé ici. Rien n’a été inventé : quand une information manquait, le site la laisse de côté ou utilise une formulation prudente. Chaque point indique le fichier à modifier.

## Bloquant avant la mise en ligne

- [x] **Hébergeur** (obligation légale, mentions légales) : nom, adresse et téléphone de l’hébergeur choisi. → `content/legal.ts`, section « Hébergement ».
- [ ] **Droit de montrer les créations graphiques de l’IUT** (affiches JPO, graduation, signalétique, vœux) : confirmer que tu peux les présenter dans un portfolio public, et si les illustrations sont de toi ou d’une banque d’images (certaines affiches contiennent des photos de modèles qui semblent issues de banques d’images). → `content/projects/iut-communication.ts`.
- [ ] **Photo de silhouette (page À propos)** : confirmer que c’est bien toi, qui l’a prise, et que le lieu est teamLab Borderless, Tokyo, 2025. → `content/visuals.ts` (`portrait`), `i18n/locales/*.json` (`portraitCaption`).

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

## Photographies (univers graphique)

La page Photographie a été retirée à ta demande : tes photos servent maintenant de matière graphique (trames de demi-teinte, bandeaux duotone). Le pied de page indique « Toutes les photographies de ce site sont les miennes ». Le site n’utilise plus que 13 photos, choisies sans personne reconnaissable : crânes, cornes et squelettes de la Galerie de paléontologie (Paris), feux d’artifice, câbles de Kyoto, façades de Malte. La liste est dans `content/visuals.ts`.

- [ ] **Photos prises au Muséum** (Galerie de paléontologie) : les spécimens ne posent pas de question de droit d’auteur, mais vérifie que le règlement de visite du Muséum ne restreint pas la diffusion des photos prises sur place sur un site personnel.
- [ ] **Photo d’accueil (`me.png`)** : si quelqu’un d’autre a pris la photo ou réalisé le collage, il faut le créditer (la mention « toutes les photographies sont les miennes » ne serait alors plus exacte). → `i18n/locales/*.json` (`hero.photoCaption`, `footer.rights`).

## Ce portfolio

- [ ] **URL du dépôt** une fois publié sur GitHub. → `content/projects/portfolio.ts` (`links.repository`).
- [ ] **Licence du code** : le README indique « partagé en lecture » sans licence open source. Choisir une licence (MIT par exemple) si tu veux autoriser la réutilisation du code (pas des photos ni des textes).

## Après chaque modification de contenu

```bash
npm test                 # vérifie traductions, images, structure
npm run dev              # puis, dans un second terminal :
npm run assets:render    # régénère les PDF du CV et les images de partage
```

- [ ] Photo de concert (accueil, « Fig. 02 », `Musique/DSC00416.jpg`) : le bassiste est reconnaissable, même en trame. Vérifier que la diffusion sur le site te convient au regard de son droit à l'image (accord du musicien ou du groupe si possible).
