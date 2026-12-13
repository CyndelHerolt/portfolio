import type { Project } from '../types'

/*
 * Sources for every factual statement on this page:
 * - the public repository https://github.com/IUTTroyes/uniServices (README, docs/, composer.json, package.json)
 * - its git history, read in December 2026 (authorship of commits, bundles and documents)
 * - Cyndel's own account of her role (initiator, architect, lead developer, coordination and code review).
 * No usage figures, performance numbers or internal screenshots are shown.
 */

const widgetRegistryExample = `// Simplified illustration written for this page, not copied from the repository.
import type { Component } from 'vue'
import DefaultWidget from './DefaultWidget.vue'

const registry = new Map<string, Component>()

/** Each bundle registers its own widgets when the shell boots. */
export function registerWidget(name: string, component: Component): void {
  registry.set(name, component)
}

/** The backend sends a catalogue already filtered for the current user;
 *  unknown names fall back to a readable default instead of breaking the page. */
export function resolveWidget(name: string): Component {
  return registry.get(name) ?? DefaultWidget
}`

const exempleRegistreWidgets = `// Illustration simplifiée écrite pour cette page, non copiée du dépôt.
import type { Component } from 'vue'
import DefaultWidget from './DefaultWidget.vue'

const registry = new Map<string, Component>()

/** Chaque bundle enregistre ses widgets au démarrage du shell. */
export function registerWidget(name: string, component: Component): void {
  registry.set(name, component)
}

/** Le backend envoie un catalogue déjà filtré pour l’utilisateur ;
 *  un nom inconnu affiche un widget par défaut lisible au lieu de casser la page. */
export function resolveWidget(name: string): Component {
  return registry.get(name) ?? DefaultWidget
}`

export const uniservices: Project = {
  slug: 'uniservices',
  period: { en: '2024 — present', fr: '2024 — aujourd’hui' },
  kind: 'professional',
  featured: true,
  stack: ['Symfony', 'API Platform', 'PHP 8.4', 'Vue.js 3', 'PrimeVue', 'Pinia', 'Tailwind CSS', 'Vite'],
  cover: null,
  plate: {
    motif: 'modules',
    caption: {
      en: 'Plate — one core, independent application bundles, a shared front-end layer.',
      fr: 'Planche — un noyau, des bundles applicatifs indépendants, une couche front partagée.',
    },
  },
  links: { repository: 'https://github.com/IUTTroyes/uniServices' },
  copy: {
    en: {
      title: 'UniServices',
      category: 'University application suite',
      summary:
        'A modular suite of university applications that replaces the IUT de Troyes intranet. I started the project, designed its architecture, and build most of it, back end and front end.',
      role: 'Initiator, lead developer, technical coordination',
      seoDescription:
        'Case study: UniServices, a modular Symfony, API Platform and Vue.js suite of university applications. Architecture, decisions and verifiable contributions by Cyndel Herolt.',
      sections: [
        {
          id: 'overview',
          title: 'Overview',
          blocks: [
            {
              type: 'facts',
              items: [
                { label: 'Period', value: 'November 2024 — present' },
                { label: 'Organisation', value: 'IUT de Troyes, University of Reims Champagne-Ardenne' },
                { label: 'Team', value: 'Two developers, occasional contributors' },
                { label: 'My role', value: 'Initiator, architect, lead full-stack developer' },
                { label: 'Status', value: 'In active development' },
              ],
            },
            {
              type: 'text',
              paragraphs: [
                'UniServices brings together the tools a university institute runs on: authentication, the intranet, timetables, absences, student records, portfolios, internships, a helpdesk, vehicle bookings. Each one is an independent module on top of a shared Symfony core.',
                'I am the only web developer in the institute’s IT department. I proposed the project, made its main technical choices and wrote the majority of its code. This page separates what the project is, what the team built and what I built.',
              ],
            },
          ],
        },
        {
          id: 'context',
          title: 'Context',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'The institute’s staff and students relied on a large intranet built over several years. New needs kept arriving (absences, assessments, internships, scheduling) and every addition had to be fitted into one tightly connected application.',
                'The repository describes the goal plainly: rebuild the intranet so that it is more modular, easier to maintain, and easier to use. With a team of two, maintainability was not a preference but a condition for the project to exist at all.',
              ],
            },
          ],
        },
        {
          id: 'problem',
          title: 'Problem',
          blocks: [
            {
              type: 'list',
              items: [
                'Add or change an application without touching the others.',
                'Share one data model (people, structure, academic years) without every module depending on every other.',
                'Give students and staff one coherent interface, with what they see filtered by who they are.',
                'Keep the whole thing understandable by a very small team, today and for whoever comes next.',
              ],
            },
          ],
        },
        {
          id: 'role',
          title: 'My role and responsibilities',
          blocks: [
            {
              type: 'list',
              items: [
                'Initiated the project and wrote its first commit in November 2024.',
                'Designed the applications: user journeys, navigation between modules, interface conventions.',
                'Defined the software architecture: core, bundles, shared front-end layer, API contracts.',
                'Developed back end and front end: Symfony entities, API Platform resources, security, Vue.js applications.',
                'Coordinate the technical work, review and correct the code of the second developer.',
                'Write most of the technical documentation in the repository.',
              ],
            },
          ],
        },
        {
          id: 'team',
          title: 'Team and collaboration',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'I work with a teacher who is also deputy director of the institute. He recruited me as an apprentice, taught me most of what I know about Symfony, and remains a developer on the project. Our roles have shifted over time: today I lead the architecture and day-to-day development, and we review each other’s work.',
              ],
            },
            {
              type: 'contributions',
              project: [
                'Symfony core with Doctrine entities, API Platform resources, state providers and processors.',
                'Eleven application bundles, each with its own Vue.js front end.',
                'Shared front-end layer: components, Pinia stores, request services, styles, types.',
                'Continuous integration with five GitHub Actions workflows; PHPUnit, Vitest and Cypress test suites.',
              ],
              team: [
                'My colleague designed and built several of the newer modules (documents, finance, messaging, questionnaires, internships) and the shell application that hosts the bundles.',
                'A third contributor created the helpdesk module.',
                'Both contributed to the core and to modules I started.',
              ],
              mine: [
                'Created the auth, intranet, UniFolio and vehicle fleet (ParcAuto) bundles, and wrote most of their code.',
                'Most of the work on the Symfony core: 540 of its 711 commits.',
                'Intranet features: role-based dashboards, absences and justification workflow, assessments, teaching progress tracking, student records and import, attendance.',
                'Authentication with HTTP-only cookies and rotating refresh tokens.',
                'Per-institution settings with encrypted secrets, multi-institution support, installation wizard.',
                'Documentation of the widget system, training structure, academic calendar, authentication and vehicle fleet module.',
              ],
              source:
                'Source: public git history of IUTTroyes/uniServices, December 2026. Across the repository, 1,338 of 1,703 non-automated commits are mine. Commit counts show ownership, not impact.',
            },
          ],
        },
        {
          id: 'architecture',
          title: 'Technical architecture',
          blocks: [
            {
              type: 'architecture',
              caption:
                'Fig. — Simplified view of the repository. Highlighted layers are the ones I created. A single deployable application; modules stay independent at the code level.',
              layers: [
                {
                  label: 'Shell',
                  path: 'packages/shell',
                  items: ['Vue 3 host application', 'Loads each bundle’s manifest: routes, menu, widgets'],
                },
                {
                  label: 'Application bundles',
                  path: 'packages/*-bundle',
                  items: ['auth · intranet · unifolio · parcauto', 'document · finance · helpdesk · message · questionnaire · stage'],
                  note: 'Symfony bundle (controllers, configuration) + its own Vue.js assets',
                  mine: true,
                },
                {
                  label: 'Shared front end',
                  path: 'shared/',
                  items: ['PrimeVue components', 'Pinia stores', 'API request services', 'Styles and types'],
                },
                {
                  label: 'Core',
                  path: 'back/',
                  items: [
                    'Symfony 8 · PHP 8.4',
                    'Doctrine entities and repositories',
                    'API Platform resources, providers, processors',
                    'Security voters, JWT, LDAP',
                  ],
                  mine: true,
                },
                {
                  label: 'Tooling',
                  items: ['pnpm workspaces · monorepo-builder', 'Docker · GitHub Actions', 'PHPUnit · PHPStan · Vitest · Cypress'],
                },
              ],
            },
          ],
        },
        {
          id: 'challenges',
          title: 'Technical challenges',
          blocks: [
            {
              type: 'list',
              items: [
                'Academic years everywhere. Almost every record belongs to a year, and users switch between them. I moved the “current working year” into a shared context applied to queries, instead of each screen passing it around.',
                'Authentication for a single-page app. Tokens live in HTTP-only cookies, access tokens expire after 15 minutes, refresh tokens rotate on every use, and the front end queues requests while a refresh is in flight.',
                'One dashboard, many profiles. The backend describes widgets and which profiles may see them, returns a catalogue filtered for the user, and refuses data for widgets they are not allowed to see. The front end resolves each widget through a registry.',
                'Several institutions, one codebase. Global settings with per-institution overrides, merged recursively. API keys are encrypted with libsodium and never sent back to the browser.',
                'Business rules with real consequences. In the vehicle fleet module, a vehicle is blocked when an inspection is due, and two managers cannot approve overlapping bookings for the same car.',
              ],
            },
          ],
        },
        {
          id: 'decisions',
          title: 'Decisions and trade-offs',
          blocks: [
            {
              type: 'decisions',
              items: [
                {
                  title: 'Bundles, not microservices',
                  context: 'Two developers, one server, one shared data model.',
                  choice: 'A modular monolith: each application is a Symfony bundle with its own front end, on top of one core.',
                  tradeoff:
                    'Modules still share entities, so the core needs care. In exchange: one deployment, one database, no network calls between modules.',
                },
                {
                  title: 'API Platform for resources, controllers for workflows',
                  context: 'Most screens are lists and forms; some are multi-step processes.',
                  choice:
                    'Expose resources through API Platform with state providers and processors; keep explicit controllers for workflows.',
                  tradeoff: 'Providers and processors take time to learn, but CRUD stays declarative and consistent across modules.',
                },
                {
                  title: 'Cookies over localStorage for tokens',
                  context: 'A JavaScript-heavy front end handling personal data.',
                  choice: 'HTTP-only cookies, short-lived JWT, rotating refresh tokens.',
                  tradeoff: 'More configuration (CORS, refresh queue) for a front end that never has access to the token.',
                },
                {
                  title: 'A widget registry with a fallback',
                  context: 'Each bundle wants to contribute to a common dashboard.',
                  choice: 'Bundles register components by name at boot; unknown names render a generic widget.',
                  tradeoff: 'Resolution happens at runtime and loses some static checking, but a missing widget never breaks the page.',
                },
              ],
            },
            {
              type: 'code',
              language: 'ts',
              code: widgetRegistryExample,
              caption: 'The shape of the widget registry, rewritten as a short illustration.',
            },
          ],
        },
        {
          id: 'results',
          title: 'Results',
          blocks: [
            {
              type: 'list',
              items: [
                'Eleven independent application bundles on one core, four of which I created.',
                'A documented architecture: around twenty technical documents in the repository, most of which I wrote.',
                'A shared set of conventions (commit messages, front-end structure, request layer) that lets a second developer work in modules I did not write, and the other way round.',
                'Automated checks on every change: back end, front end, end-to-end tests and commit linting.',
              ],
            },
          ],
        },
        {
          id: 'lessons',
          title: 'Lessons learned',
          blocks: [
            {
              type: 'list',
              items: [
                'Documentation is part of the feature. Writing it while building forces the design to be explainable.',
                'Reviewing someone else’s code taught me to justify my own decisions rather than rely on habit.',
                'In a small team, conventions are what make modularity real. Without them, independent modules drift apart.',
                'Starting a project means owning its unglamorous parts too: installation, migrations, the wizard nobody asks for until they need it.',
              ],
            },
          ],
        },
      ],
    },
    fr: {
      title: 'UniServices',
      category: 'Suite d’applications universitaires',
      summary:
        'Une suite modulaire d’applications universitaires qui remplace l’intranet de l’IUT de Troyes. J’ai lancé le projet, conçu son architecture et j’en développe l’essentiel, backend comme frontend.',
      role: 'Initiatrice, développeuse principale, coordination technique',
      seoDescription:
        'Étude de cas : UniServices, suite modulaire d’applications universitaires en Symfony, API Platform et Vue.js. Architecture, décisions et contributions vérifiables de Cyndel Herolt.',
      sections: [
        {
          id: 'overview',
          title: 'Présentation',
          blocks: [
            {
              type: 'facts',
              items: [
                { label: 'Période', value: 'Novembre 2024 — aujourd’hui' },
                { label: 'Organisation', value: 'IUT de Troyes, Université de Reims Champagne-Ardenne' },
                { label: 'Équipe', value: 'Deux développeurs, contributions ponctuelles' },
                { label: 'Mon rôle', value: 'Initiatrice, architecte, développeuse full-stack principale' },
                { label: 'Statut', value: 'En développement actif' },
              ],
            },
            {
              type: 'text',
              paragraphs: [
                'UniServices réunit les outils qui font fonctionner un institut universitaire : authentification, intranet, emplois du temps, absences, scolarité, portfolios, stages, assistance, réservation de véhicules. Chacun est un module indépendant reposant sur un noyau Symfony commun.',
                'Je suis la seule développeuse web du service informatique de l’IUT. J’ai proposé le projet, fait ses principaux choix techniques et écrit la majorité de son code. Cette page distingue ce qu’est le projet, ce que l’équipe a construit et ce que j’ai construit.',
              ],
            },
          ],
        },
        {
          id: 'context',
          title: 'Contexte',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Le personnel et les étudiants de l’IUT s’appuyaient sur un intranet important, construit au fil des années. Les besoins s’ajoutaient (absences, évaluations, stages, planification) et chaque ajout devait trouver sa place dans une application fortement couplée.',
                'Le dépôt formule l’objectif simplement : refondre l’intranet pour le rendre plus modulaire, plus facile à maintenir et plus agréable à utiliser. Avec une équipe de deux, la maintenabilité n’était pas une préférence mais la condition d’existence du projet.',
              ],
            },
          ],
        },
        {
          id: 'problem',
          title: 'Problématique',
          blocks: [
            {
              type: 'list',
              items: [
                'Ajouter ou modifier une application sans toucher aux autres.',
                'Partager un modèle de données (personnes, structure, années universitaires) sans que chaque module dépende de tous les autres.',
                'Offrir aux étudiants et au personnel une interface cohérente, filtrée selon leur profil.',
                'Garder l’ensemble compréhensible par une très petite équipe, aujourd’hui comme demain.',
              ],
            },
          ],
        },
        {
          id: 'role',
          title: 'Mon rôle et mes responsabilités',
          blocks: [
            {
              type: 'list',
              items: [
                'Initiative du projet et premier commit en novembre 2024.',
                'Conception des applications : parcours utilisateurs, navigation entre modules, conventions d’interface.',
                'Définition de l’architecture logicielle : noyau, bundles, couche front partagée, contrats d’API.',
                'Développement backend et frontend : entités Symfony, ressources API Platform, sécurité, applications Vue.js.',
                'Coordination technique, relecture et correction du code du second développeur.',
                'Rédaction de l’essentiel de la documentation technique du dépôt.',
              ],
            },
          ],
        },
        {
          id: 'team',
          title: 'Équipe et collaboration',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Je travaille avec un enseignant, également directeur adjoint de l’IUT. C’est lui qui m’a recrutée en alternance et m’a appris l’essentiel de ce que je sais de Symfony ; il reste développeur sur le projet. Nos rôles ont évolué : aujourd’hui je pilote l’architecture et le développement au quotidien, et nous relisons mutuellement notre travail.',
              ],
            },
            {
              type: 'contributions',
              project: [
                'Noyau Symfony avec entités Doctrine, ressources API Platform, state providers et processors.',
                'Onze bundles applicatifs, chacun avec son propre front Vue.js.',
                'Couche front partagée : composants, stores Pinia, services de requêtes, styles, types.',
                'Intégration continue avec cinq workflows GitHub Actions ; tests PHPUnit, Vitest et Cypress.',
              ],
              team: [
                'Mon collègue a conçu et développé plusieurs des modules les plus récents (documents, finances, messagerie, questionnaires, stages) ainsi que l’application shell qui héberge les bundles.',
                'Un troisième contributeur a créé le module d’assistance.',
                'Tous deux ont contribué au noyau et à des modules que j’ai initiés.',
              ],
              mine: [
                'Création des bundles auth, intranet, UniFolio et parc automobile (ParcAuto), dont j’ai écrit l’essentiel du code.',
                'L’essentiel du travail sur le noyau Symfony : 540 de ses 711 commits.',
                'Fonctionnalités de l’intranet : tableaux de bord par profil, absences et justificatifs, évaluations, suivi de l’avancement des enseignements, scolarité et import des étudiants, pointage de présence.',
                'Authentification par cookies HTTP-only et refresh tokens à rotation.',
                'Paramètres par établissement avec secrets chiffrés, gestion multi-établissements, assistant d’installation.',
                'Documentation du système de widgets, de la structure des formations, du calendrier universitaire, de l’authentification et du parc automobile.',
              ],
              source:
                'Source : historique git public d’IUTTroyes/uniServices, décembre 2026. Sur l’ensemble du dépôt, 1 338 des 1 703 commits non automatisés sont les miens. Un nombre de commits indique une responsabilité, pas un impact.',
            },
          ],
        },
        {
          id: 'architecture',
          title: 'Architecture technique',
          blocks: [
            {
              type: 'architecture',
              caption:
                'Fig. — Vue simplifiée du dépôt. Les couches mises en évidence sont celles que j’ai créées. Une seule application déployée ; les modules restent indépendants dans le code.',
              layers: [
                {
                  label: 'Shell',
                  path: 'packages/shell',
                  items: ['Application hôte Vue 3', 'Charge le manifeste de chaque bundle : routes, menu, widgets'],
                },
                {
                  label: 'Bundles applicatifs',
                  path: 'packages/*-bundle',
                  items: ['auth · intranet · unifolio · parcauto', 'document · finance · helpdesk · message · questionnaire · stage'],
                  note: 'Bundle Symfony (contrôleurs, configuration) + ses propres assets Vue.js',
                  mine: true,
                },
                {
                  label: 'Front partagé',
                  path: 'shared/',
                  items: ['Composants PrimeVue', 'Stores Pinia', 'Services de requêtes API', 'Styles et types'],
                },
                {
                  label: 'Noyau',
                  path: 'back/',
                  items: [
                    'Symfony 8 · PHP 8.4',
                    'Entités et repositories Doctrine',
                    'Ressources, providers et processors API Platform',
                    'Voters de sécurité, JWT, LDAP',
                  ],
                  mine: true,
                },
                {
                  label: 'Outillage',
                  items: ['Workspaces pnpm · monorepo-builder', 'Docker · GitHub Actions', 'PHPUnit · PHPStan · Vitest · Cypress'],
                },
              ],
            },
          ],
        },
        {
          id: 'challenges',
          title: 'Défis techniques',
          blocks: [
            {
              type: 'list',
              items: [
                'Les années universitaires partout. Presque chaque donnée appartient à une année, et les utilisateurs passent de l’une à l’autre. J’ai déplacé « l’année de travail » dans un contexte partagé appliqué aux requêtes, au lieu que chaque écran la transmette.',
                'L’authentification d’une application monopage. Les tokens sont dans des cookies HTTP-only, les access tokens expirent au bout de 15 minutes, les refresh tokens changent à chaque usage, et le front met les requêtes en file d’attente pendant un rafraîchissement.',
                'Un tableau de bord, plusieurs profils. Le backend décrit les widgets et les profils autorisés, renvoie un catalogue filtré pour l’utilisateur et refuse les données d’un widget non autorisé. Le front résout chaque widget via un registre.',
                'Plusieurs établissements, un seul code. Des paramètres globaux surchargés par établissement, fusionnés récursivement. Les clés d’API sont chiffrées avec libsodium et ne sont jamais renvoyées au navigateur.',
                'Des règles métier aux conséquences réelles. Dans le module de parc automobile, un véhicule est bloqué quand un contrôle est dû, et deux gestionnaires ne peuvent pas valider des réservations qui se chevauchent pour la même voiture.',
              ],
            },
          ],
        },
        {
          id: 'decisions',
          title: 'Décisions et compromis',
          blocks: [
            {
              type: 'decisions',
              items: [
                {
                  title: 'Des bundles plutôt que des microservices',
                  context: 'Deux développeurs, un serveur, un modèle de données partagé.',
                  choice: 'Un monolithe modulaire : chaque application est un bundle Symfony avec son propre front, sur un noyau commun.',
                  tradeoff:
                    'Les modules partagent des entités, le noyau demande donc de la rigueur. En échange : un déploiement, une base de données, aucun appel réseau entre modules.',
                },
                {
                  title: 'API Platform pour les ressources, des contrôleurs pour les processus',
                  context: 'La plupart des écrans sont des listes et des formulaires ; certains sont des processus en plusieurs étapes.',
                  choice:
                    'Exposer les ressources via API Platform avec providers et processors ; garder des contrôleurs explicites pour les processus.',
                  tradeoff:
                    'Providers et processors demandent un temps d’apprentissage, mais le CRUD reste déclaratif et homogène entre modules.',
                },
                {
                  title: 'Des cookies plutôt que le localStorage',
                  context: 'Un front très JavaScript qui manipule des données personnelles.',
                  choice: 'Cookies HTTP-only, JWT de courte durée, refresh tokens à rotation.',
                  tradeoff: 'Davantage de configuration (CORS, file de rafraîchissement) pour un front qui n’a jamais accès au token.',
                },
                {
                  title: 'Un registre de widgets avec repli',
                  context: 'Chaque bundle veut contribuer à un tableau de bord commun.',
                  choice: 'Les bundles enregistrent leurs composants par nom au démarrage ; un nom inconnu affiche un widget générique.',
                  tradeoff:
                    'La résolution se fait à l’exécution et perd une partie du typage statique, mais un widget manquant ne casse jamais la page.',
                },
              ],
            },
            {
              type: 'code',
              language: 'ts',
              code: exempleRegistreWidgets,
              caption: 'Le principe du registre de widgets, réécrit sous forme d’illustration courte.',
            },
          ],
        },
        {
          id: 'results',
          title: 'Résultats',
          blocks: [
            {
              type: 'list',
              items: [
                'Onze bundles applicatifs indépendants sur un même noyau, dont quatre que j’ai créés.',
                'Une architecture documentée : une vingtaine de documents techniques dans le dépôt, majoritairement rédigés par moi.',
                'Des conventions partagées (messages de commit, structure du front, couche de requêtes) qui permettent à un second développeur de travailler dans des modules que je n’ai pas écrits, et inversement.',
                'Des vérifications automatiques à chaque modification : backend, frontend, tests de bout en bout et format des commits.',
              ],
            },
          ],
        },
        {
          id: 'lessons',
          title: 'Ce que j’en retiens',
          blocks: [
            {
              type: 'list',
              items: [
                'La documentation fait partie de la fonctionnalité. L’écrire pendant le développement oblige à concevoir quelque chose d’explicable.',
                'Relire le code de quelqu’un d’autre m’a appris à justifier mes propres décisions plutôt qu’à m’en remettre à l’habitude.',
                'Dans une petite équipe, ce sont les conventions qui rendent la modularité réelle. Sans elles, des modules indépendants divergent.',
                'Lancer un projet, c’est aussi assumer ses parties ingrates : installation, migrations, l’assistant que personne ne demande jusqu’au jour où il devient indispensable.',
              ],
            },
          ],
        },
      ],
    },
  },
}
