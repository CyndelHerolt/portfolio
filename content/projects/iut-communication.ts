import type { ImageRef, Project } from '../types'

/* Source: the previous portfolio (cyndelherolt.fr/design), where this work was first published. */

const img = (id: string, en: string, fr: string): ImageRef => ({ id, alt: { en, fr } })

const jpo = [
  img(
    'design-jpo-stand',
    'Open day poster presenting a business administration degree, purple and yellow layout with students.',
    'Affiche de stand des portes ouvertes présentant le BUT GEA, mise en page violette et jaune avec des étudiants.',
  ),
  img(
    'design-jpo-welcome',
    'Welcome sign reading “Accueil” on a purple panel with yellow corner brackets.',
    'Panneau « Accueil » violet encadré de crochets jaunes.',
  ),
  img(
    'design-jpo-map',
    'Illustrated campus map with numbered buildings and a legend.',
    'Plan illustré du campus avec bâtiments numérotés et légende.',
  ),
  img(
    'design-jpo-social',
    'Social media visual announcing the open day, date and programme.',
    'Visuel pour les réseaux sociaux annonçant la journée portes ouvertes, la date et le programme.',
  ),
]
const green = [
  img(
    'design-green-bees',
    'Biodiversity sign about the campus beehives, illustrated hives and flowers.',
    'Panneau biodiversité sur les ruches du campus, ruches et fleurs illustrées.',
  ),
  img(
    'design-green-mowing',
    'Sign explaining late mowing, with illustrated plants and birds.',
    'Panneau expliquant le fauchage tardif, plantes et oiseaux illustrés.',
  ),
  img(
    'design-green-herbs',
    'Sign for the aromatic herb bed, illustrated herbs.',
    'Panneau du massif d’herbes aromatiques, herbes illustrées.',
  ),
  img(
    'design-green-fruit',
    'Sign for the fruit trees, inviting people to pick freely.',
    'Panneau des arbres fruitiers invitant à la cueillette libre.',
  ),
]
const graduation = [
  img(
    'design-graduation-poster',
    'Graduation ceremony 2024 poster, yellow and purple, with a mortarboard motif.',
    'Affiche de la remise des diplômes 2024, jaune et violette, avec un motif de toque.',
  ),
  img(
    'design-graduation-invite',
    'Invitation card for the 2024 graduation ceremony.',
    'Carton d’invitation pour la remise des diplômes 2024.',
  ),
]
const other = [
  img(
    'design-greetings-mockup',
    'Mock-up of the institute’s new year greeting card on a beige background.',
    'Maquette de la carte de vœux de l’IUT sur fond beige.',
  ),
  img(
    'design-gmp-afterwork',
    'Afterwork poster for the mechanical engineering department in orange tones.',
    'Affiche de l’afterwork du département GMP dans des tons orangés.',
  ),
  img(
    'design-gmp-immersion',
    'Immersion day poster inviting high-school students to try a practical class.',
    'Affiche des journées d’immersion invitant les lycéens à tester un TP.',
  ),
]

export const iutCommunication: Project = {
  slug: 'iut-visual-communication',
  period: { en: '2024 — 2026', fr: '2024 — 2026' },
  kind: 'design',
  featured: true,
  stack: ['Illustrator', 'InDesign', 'Photoshop'],
  cover: other[0]!,
  links: {},
  copy: {
    en: {
      title: 'IUT de Troyes — Visual communication',
      category: 'Graphic design · Print, signage, digital',
      summary:
        'Campaigns, signage and event identities for the institute where I work as a developer. Graphic design is not my job title; it is the practice that shaped how I design interfaces.',
      role: 'Graphic design, production and installation',
      seoDescription:
        'Graphic design work by Cyndel Herolt for IUT de Troyes: open day campaign, biodiversity signage, graduation ceremony identity and event posters.',
      sections: [
        {
          id: 'overview',
          title: 'Overview',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Alongside development, I had the opportunity to create printed and digital materials for the institute’s events. These projects are small, with fixed dates and real constraints: a printer’s deadline, a sign that has to be readable from across a hall, a visual that has to work on a phone.',
              ],
            },
          ],
        },
        {
          id: 'open-day',
          title: 'Open days',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'A complete campaign for the open days: the visual identity applied across printed and digital media, the signage, which I produced and installed, and the social media visuals, which I published.',
              ],
            },
            { type: 'gallery', images: jpo, caption: 'Stand poster, welcome sign, campus map and social media visual.' },
          ],
        },
        {
          id: 'green-iut',
          title: 'Green IUT',
          blocks: [
            {
              type: 'text',
              paragraphs: ['Educational signage for the biodiversity trail on campus: illustrations and information panels.'],
            },
            { type: 'gallery', images: green },
          ],
        },
        {
          id: 'graduation',
          title: 'Graduation ceremony 2024',
          blocks: [
            { type: 'text', paragraphs: ['The visual identity of the ceremony: poster, invitation and web banner.'] },
            { type: 'gallery', images: graduation },
          ],
        },
        {
          id: 'other',
          title: 'Greetings and department events',
          blocks: [{ type: 'gallery', images: other, caption: 'New year card, and posters for the mechanical engineering department.' }],
        },
        {
          id: 'lessons',
          title: 'What it brings to development',
          blocks: [
            {
              type: 'list',
              items: [
                'Hierarchy first: a poster that has to be read in two seconds is a good teacher for a dashboard.',
                'Systems over one-offs: a campaign is a small design system applied to very different formats.',
                'Deadlines are real: printing does not accept a hotfix.',
              ],
            },
          ],
        },
      ],
    },
    fr: {
      title: 'IUT de Troyes — Communication visuelle',
      category: 'Graphisme · Print, signalétique, digital',
      summary:
        'Campagnes, signalétique et identités d’événements pour l’établissement où je travaille comme développeuse. Le graphisme n’est pas mon métier ; c’est la pratique qui a façonné ma manière de concevoir des interfaces.',
      role: 'Création graphique, production et installation',
      seoDescription:
        'Travaux graphiques de Cyndel Herolt pour l’IUT de Troyes : campagne des portes ouvertes, signalétique biodiversité, identité de la remise des diplômes et affiches d’événements.',
      sections: [
        {
          id: 'overview',
          title: 'Présentation',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'En parallèle du développement, j\'ai eu l\'occasion de créer des supports imprimés et numériques pour les événements de l’IUT. Ce sont de petits projets, avec des dates fixes et de vraies contraintes : la date limite de l’imprimeur, un panneau lisible depuis l’autre bout d’un hall, un visuel qui doit fonctionner sur un téléphone.',
              ],
            },
          ],
        },
        {
          id: 'open-day',
          title: 'Journées portes ouvertes',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Une campagne complète pour les portes ouvertes : l’identité visuelle déclinée sur des supports imprimés et numériques, la signalétique, que j’ai réalisée et installée, et les visuels pour les réseaux sociaux, que j’ai publiés.',
              ],
            },
            {
              type: 'gallery',
              images: jpo,
              caption: 'Affiche de stand, panneau d’accueil, plan du campus et visuel pour les réseaux sociaux.',
            },
          ],
        },
        {
          id: 'green-iut',
          title: 'Green IUT',
          blocks: [
            {
              type: 'text',
              paragraphs: ['Signalétique pédagogique pour le parcours biodiversité du campus : illustrations et panneaux informatifs.'],
            },
            { type: 'gallery', images: green },
          ],
        },
        {
          id: 'graduation',
          title: 'Remise des diplômes 2024',
          blocks: [
            { type: 'text', paragraphs: ['L’identité visuelle de la cérémonie : affiche, carton d’invitation et bannière web.'] },
            { type: 'gallery', images: graduation },
          ],
        },
        {
          id: 'other',
          title: 'Vœux et événements de départements',
          blocks: [{ type: 'gallery', images: other, caption: 'Carte de vœux, et affiches pour le département GMP.' }],
        },
        {
          id: 'lessons',
          title: 'Ce que cela apporte au développement',
          blocks: [
            {
              type: 'list',
              items: [
                'La hiérarchie d’abord : une affiche qui doit se lire en deux secondes est une bonne école pour un tableau de bord.',
                'Des systèmes plutôt que des pièces isolées : une campagne est un petit design system appliqué à des formats très différents.',
                'Les échéances sont réelles : un imprimeur n’accepte pas de correctif à chaud.',
              ],
            },
          ],
        },
      ],
    },
  },
}
