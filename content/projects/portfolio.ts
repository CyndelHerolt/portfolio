import type { Project } from '../types'

export const portfolio: Project = {
  slug: 'this-portfolio',
  period: { en: '2026', fr: '2026' },
  kind: 'personal',
  featured: false,
  stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Nuxt i18n', 'sharp', 'Vitest', 'Playwright'],
  cover: null,
  plate: {
    motif: 'grid',
    caption: { en: 'Plate — the twelve-column grid this site is set on.', fr: 'Planche — la grille de douze colonnes de ce site.' },
  },
  // TODO(content): add the repository URL once the code is published (see CONTENT_TODO.md).
  links: {},
  copy: {
    en: {
      title: 'This portfolio',
      category: 'Personal site · Design and development',
      summary:
        'A bilingual, statically generated portfolio built with Nuxt. Designed as an editorial publication; engineered to be fast, accessible and easy to update without touching a component.',
      role: 'Design and development',
      seoDescription:
        'How this portfolio is built: Nuxt 4, typed content, a static image pipeline, bilingual routing and automated accessibility tests.',
      sections: [
        {
          id: 'architecture',
          title: 'Architecture',
          blocks: [
            {
              type: 'architecture',
              caption: 'Fig. — Content, logic and presentation stay in separate layers.',
              layers: [
                {
                  label: 'Content',
                  path: 'content/',
                  items: ['Typed TypeScript data, one file per project', 'Every visible string exists in English and French'],
                },
                { label: 'Logic', path: 'app/composables/', items: ['Locale resolution, SEO metadata, theme, reveal on scroll'] },
                {
                  label: 'Presentation',
                  path: 'app/components/',
                  items: ['Editorial components rendering content blocks: diagrams, decisions, galleries, code'],
                },
                {
                  label: 'Build',
                  items: [
                    'Static generation of every route in both languages',
                    'Images pre-processed to light WebP',
                    'Sitemap, robots and hreflang generated from content',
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
                  title: 'Typed data instead of a CMS',
                  context: 'One author, a handful of projects, two languages.',
                  choice: 'Content as TypeScript objects checked by the compiler and by tests that compare both languages.',
                  tradeoff:
                    'Editing requires a text editor and a commit, but a missing translation fails the build instead of reaching a visitor.',
                },
                {
                  title: 'A build-time image pipeline',
                  context: 'My own photographs as the graphic material of the site, on a free static host.',
                  choice:
                    'A sharp script reads the original photographs once and generates three WebP sizes, with a manifest of dimensions and placeholder colours. A second script turns some of them into halftone screens, used as CSS masks so they print in the colour of the current theme.',
                  tradeoff: 'Images are committed to the repository, but there is no image server to run or pay for, and no layout shift.',
                },
                {
                  title: 'The platform for motion',
                  context: 'Motion should support reading, not delay it.',
                  choice: 'CSS transitions, IntersectionObserver and the View Transitions API. No animation library.',
                  tradeoff: 'Page transitions only appear in browsers that support them; everywhere else the site simply navigates.',
                },
              ],
            },
          ],
        },
        {
          id: 'quality',
          title: 'Quality',
          blocks: [
            {
              type: 'list',
              items: [
                'Strict TypeScript, ESLint and Prettier in continuous integration.',
                'Unit tests on content integrity and helpers with Vitest.',
                'End-to-end tests with Playwright, including automated accessibility checks with axe on every page.',
                'No tracking, no cookies, no third-party requests.',
              ],
            },
          ],
        },
      ],
    },
    fr: {
      title: 'Ce portfolio',
      category: 'Site personnel · Design et développement',
      summary:
        'Un portfolio bilingue généré statiquement avec Nuxt. Pensé comme une publication éditoriale ; construit pour être rapide, accessible et facile à mettre à jour sans toucher aux composants.',
      role: 'Design et développement',
      seoDescription:
        'Comment ce portfolio est construit : Nuxt 4, contenus typés, chaîne d’images statique, routage bilingue et tests d’accessibilité automatisés.',
      sections: [
        {
          id: 'architecture',
          title: 'Architecture',
          blocks: [
            {
              type: 'architecture',
              caption: 'Fig. — Contenu, logique et présentation restent dans des couches séparées.',
              layers: [
                {
                  label: 'Contenu',
                  path: 'content/',
                  items: ['Données TypeScript typées, un fichier par projet', 'Chaque texte visible existe en anglais et en français'],
                },
                {
                  label: 'Logique',
                  path: 'app/composables/',
                  items: ['Résolution de la langue, métadonnées SEO, thème, apparition au défilement'],
                },
                {
                  label: 'Présentation',
                  path: 'app/components/',
                  items: ['Composants éditoriaux qui affichent les blocs de contenu : diagrammes, décisions, galeries, code'],
                },
                {
                  label: 'Build',
                  items: [
                    'Génération statique de chaque page dans les deux langues',
                    'Images pré-traitées en WebP légers',
                    'Sitemap, robots et hreflang générés à partir du contenu',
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
                  title: 'Des données typées plutôt qu’un CMS',
                  context: 'Une autrice, quelques projets, deux langues.',
                  choice: 'Des contenus en objets TypeScript, vérifiés par le compilateur et par des tests qui comparent les deux langues.',
                  tradeoff:
                    'Modifier un texte demande un éditeur et un commit, mais une traduction manquante fait échouer le build au lieu d’atteindre un visiteur.',
                },
                {
                  title: 'Une chaîne d’images au build',
                  context: 'Mes propres photographies comme matière graphique du site, sur un hébergement statique gratuit.',
                  choice:
                    'Un script sharp lit une seule fois les photographies originales et génère trois tailles en WebP, avec un manifeste des dimensions et des couleurs de substitution. Un second script en transforme certaines en trames de demi-teinte, utilisées comme masques CSS pour s’imprimer dans la couleur du thème actif.',
                  tradeoff:
                    'Les images sont versionnées dans le dépôt, mais il n’y a aucun serveur d’images à faire tourner ou à payer, et aucun décalage de mise en page.',
                },
                {
                  title: 'La plateforme pour le mouvement',
                  context: 'Le mouvement doit accompagner la lecture, pas la retarder.',
                  choice: 'Transitions CSS, IntersectionObserver et API View Transitions. Aucune bibliothèque d’animation.',
                  tradeoff:
                    'Les transitions de page n’apparaissent que dans les navigateurs compatibles ; ailleurs, la navigation reste simple.',
                },
              ],
            },
          ],
        },
        {
          id: 'quality',
          title: 'Qualité',
          blocks: [
            {
              type: 'list',
              items: [
                'TypeScript strict, ESLint et Prettier en intégration continue.',
                'Tests unitaires de l’intégrité des contenus et des utilitaires avec Vitest.',
                'Tests de bout en bout avec Playwright, dont des contrôles d’accessibilité automatisés avec axe sur chaque page.',
                'Aucun suivi, aucun cookie, aucune requête tierce.',
              ],
            },
          ],
        },
      ],
    },
  },
}
