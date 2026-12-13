import type { Project } from '../types'

/*
 * Sources: https://github.com/CyndelHerolt/UniFolio (README, composer.json, MPL-2.0 licence),
 * the previous portfolio (cyndelherolt.fr/dev), and the unifolio-bundle in UniServices.
 */

export const unifolio: Project = {
  slug: 'unifolio',
  period: { en: '2022 — 2024', fr: '2022 — 2024' },
  kind: 'professional',
  featured: true,
  stack: ['Symfony', 'Twig', 'JavaScript', 'Bootstrap', 'EasyAdmin', 'Doctrine'],
  cover: null,
  plate: {
    motif: 'portfolio',
    caption: {
      en: 'Plate — competencies, levels and learning outcomes: the structure every portfolio hangs on.',
      fr: 'Planche — compétences, niveaux et apprentissages critiques : la structure de chaque portfolio.',
    },
  },
  links: { repository: 'https://github.com/CyndelHerolt/UniFolio' },
  copy: {
    en: {
      title: 'UniFolio',
      category: 'University portfolio platform',
      summary:
        'A tool for students to build competency-based portfolios and for teachers to assess them. My first professional project, designed and built during my apprenticeship and used by the multimedia department.',
      role: 'Design and full-stack development',
      seoDescription:
        'Case study: UniFolio, a Symfony platform for competency-based university portfolios, designed and built by Cyndel Herolt during her apprenticeship at IUT de Troyes.',
      sections: [
        {
          id: 'overview',
          title: 'Overview',
          blocks: [
            {
              type: 'facts',
              items: [
                { label: 'Period', value: 'Apprenticeship, 2022 — 2024' },
                { label: 'Organisation', value: 'IUT de Troyes' },
                { label: 'My role', value: 'Design and full-stack development, with a mentor' },
                { label: 'Status', value: 'V1 in use; next version integrated into UniServices' },
                { label: 'Licence', value: 'MPL-2.0, public repository' },
              ],
            },
            {
              type: 'text',
              paragraphs: [
                'French bachelor’s degrees in technology are organised around competencies. Students have to show, with their own work, that they reached each level. The institute had its own approach to this and no tool that matched it.',
                'UniFolio is that tool. Students assemble their portfolio and link their work to the expected learning outcomes; teachers follow and assess it; administrators manage the academic structure behind it.',
              ],
            },
          ],
        },
        {
          id: 'role',
          title: 'My role',
          blocks: [
            {
              type: 'list',
              items: [
                'Gathered needs with the teaching team and translated the competency framework into a data model.',
                'Designed the three spaces: student, teacher and administration.',
                'Developed the application in Symfony with Twig templates, JavaScript and an EasyAdmin back office.',
                'Deployed V1, which is used by students and teachers of the multimedia department.',
              ],
            },
          ],
        },
        {
          id: 'architecture',
          title: 'Structure',
          blocks: [
            {
              type: 'architecture',
              caption: 'Fig. — The academic structure UniFolio is built on, as described by its import format.',
              layers: [
                { label: 'Organisation', items: ['Department → Diploma → Year → Semester → Groups'] },
                { label: 'Framework', items: ['Competency framework → Competencies → Levels → Critical learning outcomes'], mine: true },
                {
                  label: 'Spaces',
                  items: [
                    'Student: build the portfolio, follow assessments',
                    'Teacher: assess, follow portfolios',
                    'Administration: manage data (EasyAdmin)',
                  ],
                },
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
                  title: 'Server-rendered first',
                  context: 'A first production project, a single developer, a mentor fluent in Symfony.',
                  choice: 'Twig templates with JavaScript where needed, EasyAdmin for administration.',
                  tradeoff:
                    'Less reactive interfaces than a single-page app, but a codebase I could fully understand and maintain while learning.',
                },
                {
                  title: 'Import independent from the intranet',
                  context: 'Other institutions could use the tool without the institute’s intranet.',
                  choice: 'A documented CSV import (one file per entity, validated as a batch) with e-mail invitations for new users.',
                  tradeoff: 'A strict format to respect, in exchange for imports that never leave the data half-written.',
                },
              ],
            },
          ],
        },
        {
          id: 'results',
          title: 'Results and what came next',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'UniFolio V1 is in use in the multimedia department. A second version was started, then folded into UniServices as one of its bundles, which I created: the same domain, rebuilt on an API and a Vue.js front end.',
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
                'Model the domain before the screens. The competency framework drove everything else.',
                'Users judge a tool on its worst afternoon: imports, errors and edge cases matter as much as the main flow.',
                'Rebuilding it inside UniServices showed me clearly what I would design differently, which is the point.',
              ],
            },
          ],
        },
      ],
    },
    fr: {
      title: 'UniFolio',
      category: 'Plateforme de portfolios universitaires',
      summary:
        'Un outil qui permet aux étudiants de construire un portfolio par compétences et aux enseignants de l’évaluer. Mon premier projet professionnel, conçu et développé pendant mon alternance et utilisé par le département MMI.',
      role: 'Conception et développement full-stack',
      seoDescription:
        'Étude de cas : UniFolio, plateforme Symfony de portfolios universitaires par compétences, conçue et développée par Cyndel Herolt pendant son alternance à l’IUT de Troyes.',
      sections: [
        {
          id: 'overview',
          title: 'Présentation',
          blocks: [
            {
              type: 'facts',
              items: [
                { label: 'Période', value: 'Alternance, 2022 — 2024' },
                { label: 'Organisation', value: 'IUT de Troyes' },
                { label: 'Mon rôle', value: 'Conception et développement full-stack, avec un mentor' },
                { label: 'Statut', value: 'V1 en service ; version suivante intégrée à UniServices' },
                { label: 'Licence', value: 'MPL-2.0, dépôt public' },
              ],
            },
            {
              type: 'text',
              paragraphs: [
                'Le BUT est organisé en compétences. Les étudiants doivent démontrer, par leurs propres travaux, qu’ils ont atteint chaque niveau. L’IUT avait sa propre approche du portfolio, et aucun outil ne lui correspondait.',
                'UniFolio est cet outil. Les étudiants construisent leur portfolio et relient leurs travaux aux apprentissages attendus ; les enseignants le suivent et l’évaluent ; l’administration gère la structure pédagogique.',
              ],
            },
          ],
        },
        {
          id: 'role',
          title: 'Mon rôle',
          blocks: [
            {
              type: 'list',
              items: [
                'Recueil des besoins avec l’équipe pédagogique et traduction du référentiel de compétences en modèle de données.',
                'Conception des trois espaces : étudiant, enseignant et administration.',
                'Développement en Symfony avec Twig, JavaScript et une administration EasyAdmin.',
                'Mise en production de la V1, utilisée par les étudiants et enseignants du département MMI.',
              ],
            },
          ],
        },
        {
          id: 'architecture',
          title: 'Structure',
          blocks: [
            {
              type: 'architecture',
              caption: 'Fig. — La structure pédagogique sur laquelle repose UniFolio, telle que la décrit son format d’import.',
              layers: [
                { label: 'Organisation', items: ['Département → Diplôme → Année → Semestre → Groupes'] },
                { label: 'Référentiel', items: ['Référentiel → Compétences → Niveaux → Apprentissages critiques'], mine: true },
                {
                  label: 'Espaces',
                  items: [
                    'Étudiant : construire son portfolio, suivre ses évaluations',
                    'Enseignant : évaluer, suivre les portfolios',
                    'Administration : gérer les données (EasyAdmin)',
                  ],
                },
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
                  title: 'Le rendu serveur d’abord',
                  context: 'Un premier projet en production, une seule développeuse, un mentor expert de Symfony.',
                  choice: 'Des templates Twig, du JavaScript là où c’est utile, EasyAdmin pour l’administration.',
                  tradeoff:
                    'Des interfaces moins réactives qu’une application monopage, mais un code que je pouvais comprendre et maintenir entièrement tout en apprenant.',
                },
                {
                  title: 'Un import indépendant de l’intranet',
                  context: 'D’autres établissements pourraient utiliser l’outil sans l’intranet de l’IUT.',
                  choice:
                    'Un import CSV documenté (un fichier par entité, validé par lot) avec invitations par e-mail des nouveaux utilisateurs.',
                  tradeoff: 'Un format strict à respecter, en échange d’imports qui ne laissent jamais les données à moitié écrites.',
                },
              ],
            },
          ],
        },
        {
          id: 'results',
          title: 'Résultats et suite',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'UniFolio V1 est en service au département MMI. Une seconde version a été commencée, puis intégrée à UniServices sous la forme d’un bundle que j’ai créé : le même domaine, reconstruit sur une API et un front Vue.js.',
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
                'Modéliser le domaine avant les écrans. Le référentiel de compétences a guidé tout le reste.',
                'Un outil se juge sur ses pires moments : imports, erreurs et cas limites comptent autant que le parcours principal.',
                'Le reconstruire dans UniServices m’a montré clairement ce que je concevrais autrement, et c’est tout l’intérêt.',
              ],
            },
          ],
        },
      ],
    },
  },
}
