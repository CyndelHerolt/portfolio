import type { Education, Experience, ExpertiseArea, Profile, SkillGroup } from './types'

export const profile: Profile = {
  name: 'Cyndel Herolt',
  role: { en: 'Full-Stack Web Developer', fr: 'Développeuse web full-stack' },
  location: { en: 'Troyes, France', fr: 'Troyes, France' },
  availability: {
    en: 'Based in France, open to international opportunities and relocation.',
    fr: 'Basée en France, ouverte aux opportunités internationales et à la mobilité.',
  },
  email: 'cyndelherolt@gmail.com',
  siteUrl: 'https://cyndelherolt.fr',
  social: {
    github: 'https://github.com/CyndelHerolt',
    linkedin: 'https://www.linkedin.com/in/cyndel-herolt/',
    instagram: 'https://www.instagram.com/cyndel_hlt/',
  },
  languages: [
    { name: { en: 'French', fr: 'Français' }, level: { en: 'Native', fr: 'Langue maternelle' } },
    { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Advanced (C1)', fr: 'Avancé (C1)' } },
    { name: { en: 'Spanish', fr: 'Espagnol' }, level: { en: 'Intermediate (B1)', fr: 'Intermédiaire (B1)' } },
    { name: { en: 'Japanese', fr: 'Japonais' }, level: { en: 'Basics (A2)', fr: 'Notions (A2)' } },
  ],
}

/** Most recent first. Dates come from the previous portfolio; nothing is extrapolated. */
export const experience: Experience[] = [
  {
    organisation: 'IUT de Troyes',
    organisationDetail: {
      en: 'University of Reims Champagne-Ardenne, IT department',
      fr: 'Université de Reims Champagne-Ardenne, service informatique',
    },
    title: { en: 'Full-Stack Web Developer', fr: 'Développeuse web full-stack' },
    contract: { en: 'Fixed-term employment', fr: 'CDD' },
    start: '2024-08',
    end: null,
    summary: {
      en: 'The only web developer in the IT department. I initiated, designed and lead the development of UniServices, the modular suite that is replacing the institute’s intranet.',
      fr: 'Seule développeuse web du service informatique. J’ai lancé, conçu et je conduis le développement d’UniServices, la suite modulaire qui remplace l’intranet de l’IUT.',
    },
    highlights: {
      en: [
        'Defined the architecture: a Symfony and API Platform core with independent bundles, each shipping its own Vue.js front end.',
        'Built most of the platform end to end: authentication, intranet, dashboards, absences, student records, vehicle fleet booking.',
        'Coordinate the technical work with a second developer and review and correct their code.',
        'Write the technical documentation the team works from.',
      ],
      fr: [
        'Définition de l’architecture : un noyau Symfony et API Platform, des bundles indépendants embarquant chacun leur front Vue.js.',
        'Développement de bout en bout de l’essentiel de la plateforme : authentification, intranet, tableaux de bord, absences, scolarité, parc automobile.',
        'Coordination technique avec un second développeur, relecture et correction de son code.',
        'Rédaction de la documentation technique de l’équipe.',
      ],
    },
    stack: ['PHP', 'Symfony', 'API Platform', 'Vue.js', 'PrimeVue', 'Pinia', 'Tailwind CSS'],
  },
  {
    organisation: 'IUT de Troyes',
    organisationDetail: {
      en: 'University of Reims Champagne-Ardenne, IT department',
      fr: 'Université de Reims Champagne-Ardenne, service informatique',
    },
    title: { en: 'Web Developer, apprenticeship', fr: 'Développeuse web en alternance' },
    contract: { en: 'Two-year apprenticeship', fr: 'Alternance de deux ans' },
    start: '2022-09',
    end: '2024-08',
    summary: {
      en: 'Work-study alongside my degree. I designed and built UniFolio, the institute’s university portfolio tool, and took part in the maintenance of the existing intranet.',
      fr: 'Alternance pendant mon BUT. J’ai conçu et développé UniFolio, l’outil de portfolio universitaire de l’IUT, et participé à la maintenance de l’intranet existant.',
    },
    highlights: {
      en: [
        'Shipped UniFolio V1, used by students and teachers of the multimedia department.',
        'Learned Symfony on a production codebase, with a mentor who reviewed every step.',
        'Started designing print and digital material for institute events, alongside development.',
      ],
      fr: [
        'Mise en production d’UniFolio V1, utilisé par les étudiants et enseignants du département MMI.',
        'Apprentissage de Symfony sur une base de code en production, accompagnée pas à pas par un mentor.',
        'Premières réalisations graphiques imprimées et numériques pour les événements de l’IUT, en parallèle du développement.',
      ],
    },
    stack: ['PHP', 'Symfony', 'Twig', 'JavaScript', 'Bootstrap', 'EasyAdmin'],
  },
]

export const earlierCareer = {
  en: 'Before development, I worked in sales and customer relations (2015 – 2018). It taught me to listen to what people actually need, which turns out to be most of the job.',
  fr: 'Avant le développement, j’ai travaillé dans la vente et la relation client (2015 – 2018). J’y ai appris à écouter ce dont les gens ont réellement besoin, ce qui représente une bonne partie du métier.',
}

export const education: Education[] = [
  {
    title: {
      en: 'Bachelor of Technology (BUT), Multimedia and Internet',
      fr: 'BUT Métiers du Multimédia et de l’Internet',
    },
    detail: {
      en: 'Web development and interactive media track. French bachelor’s-level degree, 180 ECTS.',
      fr: 'Parcours Développement web et dispositifs interactifs. Diplôme de niveau licence, 180 crédits ECTS.',
    },
    school: 'IUT de Troyes',
    start: '2021',
    end: '2024',
    note: {
      en: 'Elected student member of the Institute Council (2023 – 2024).',
      fr: 'Élue étudiante au Conseil d’institut (2023 – 2024).',
    },
  },
  {
    title: { en: 'Bridge year towards the BUT', fr: 'Passerelle vers un BUT' },
    detail: { en: 'Multimedia and Internet option.', fr: 'Option Métiers du Multimédia et de l’Internet.' },
    school: 'IUT de Troyes',
    start: '2020',
    end: '2021',
  },
  {
    title: { en: 'University access diploma (DAEU A)', fr: 'DAEU A' },
    detail: {
      en: 'Literary track, awarded with highest honours.',
      fr: 'Diplôme d’accès aux études universitaires, voie littéraire, mention Très bien.',
    },
    school: 'IUT de Troyes',
    start: '2019',
    end: '2020',
  },
]

export const certifications = [
  {
    title: { en: 'Opquast — Web Quality Assurance', fr: 'Opquast — Maîtrise de la qualité en projet web' },
    detail: {
      en: 'Certification covering accessibility, performance, eco-design and user experience rules.',
      fr: 'Certification portant sur les règles d’accessibilité, de performance, d’écoconception et d’expérience utilisateur.',
    },
  },
]

export const expertise: ExpertiseArea[] = [
  {
    id: 'backend',
    title: { en: 'Backend Engineering', fr: 'Ingénierie backend' },
    description: {
      en: 'Domain models, APIs and the rules that keep data consistent. Most of my daily work happens in Symfony and API Platform.',
      fr: 'Modèles métier, API et règles qui garantissent la cohérence des données. L’essentiel de mon quotidien se passe dans Symfony et API Platform.',
    },
    builds: {
      en: [
        'REST APIs with API Platform state providers, processors and filters',
        'Authentication with short-lived JWT in HTTP-only cookies and rotating refresh tokens',
        'Role- and voter-based access control across modules',
        'Data imports, scheduled jobs and transactional e-mail',
      ],
      fr: [
        'API REST avec les state providers, processors et filtres d’API Platform',
        'Authentification par JWT courts en cookies HTTP-only et refresh tokens à rotation',
        'Contrôle d’accès par rôles et voters entre modules',
        'Imports de données, tâches planifiées et e-mails transactionnels',
      ],
    },
    tools: ['PHP', 'Symfony', 'API Platform', 'Doctrine', 'MySQL'],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend Development', fr: 'Développement frontend' },
    description: {
      en: 'Interfaces for people who use them every day: dense, fast, predictable. Vue.js with the Composition API, and Nuxt when a project needs rendering and SEO.',
      fr: 'Des interfaces pour des personnes qui s’en servent tous les jours : denses, rapides, prévisibles. Vue.js avec la Composition API, et Nuxt lorsqu’un projet demande du rendu serveur et du SEO.',
    },
    builds: {
      en: [
        'Dashboards and multi-step workflows on top of REST APIs',
        'Shared component libraries, stores and request layers in a monorepo',
        'Accessible, responsive layouts from a design system',
        'Statically generated, multilingual sites with Nuxt',
      ],
      fr: [
        'Tableaux de bord et parcours en plusieurs étapes sur des API REST',
        'Bibliothèques partagées de composants, stores et requêtes dans un monorepo',
        'Mises en page accessibles et responsive à partir d’un design system',
        'Sites multilingues générés statiquement avec Nuxt',
      ],
    },
    tools: ['JavaScript', 'TypeScript', 'Vue.js', 'Nuxt', 'Pinia', 'HTML', 'CSS'],
  },
  {
    id: 'interface',
    title: { en: 'Interface Design', fr: 'Design d’interface' },
    description: {
      en: 'I design the screens I build. Hierarchy, spacing and typography are part of the specification, not a coat of paint applied afterwards.',
      fr: 'Je conçois les écrans que je développe. Hiérarchie, espacements et typographie font partie de la spécification, pas d’une couche ajoutée après coup.',
    },
    builds: {
      en: [
        'Navigation and information architecture for multi-application suites',
        'Design tokens and component conventions shared by a team',
        'Accessible colour, contrast and focus states',
      ],
      fr: [
        'Navigation et architecture de l’information de suites applicatives',
        'Design tokens et conventions de composants partagés par une équipe',
        'Couleurs, contrastes et états de focus accessibles',
      ],
    },
    tools: ['Figma', 'PrimeVue', 'Tailwind CSS'],
  },
  {
    id: 'creative',
    title: { en: 'Creative Practice', fr: 'Pratique créative' },
    description: {
      en: 'Graphic design and photography came before code. They trained my eye for composition, contrast and detail, and they still shape how I work.',
      fr: 'Le graphisme et la photographie sont arrivés avant le code. Ils ont formé mon regard sur la composition, le contraste et le détail, et façonnent toujours ma manière de travailler.',
    },
    builds: {
      en: [
        'Print and digital campaigns, signage and event identities',
        'Photography, editing and colour grading',
        'Visual identities and editorial layouts',
      ],
      fr: [
        'Campagnes imprimées et numériques, signalétique, identités d’événements',
        'Photographie, retouche et étalonnage',
        'Identités visuelles et mises en page éditoriales',
      ],
    },
    tools: ['Photoshop', 'Illustrator', 'InDesign', 'Lightroom'],
  },
]

/**
 * Skills, split by how they are used. "Core" means daily professional use,
 * verifiable in public repositories. "Familiar" means used in projects,
 * studies or personal work.
 */
export const skills: SkillGroup[] = [
  {
    title: { en: 'Backend', fr: 'Backend' },
    core: ['PHP', 'Symfony', 'API Platform', 'Doctrine ORM', 'REST APIs', 'MySQL'],
    familiar: ['Twig', 'EasyAdmin', 'Mercure', 'Rust (CLI tooling)'],
  },
  {
    title: { en: 'Frontend', fr: 'Frontend' },
    core: ['JavaScript', 'Vue.js', 'Pinia', 'PrimeVue', 'HTML', 'CSS', 'Tailwind CSS'],
    familiar: ['Nuxt', 'TypeScript', 'React', 'Three.js', 'Bootstrap'],
  },
  {
    title: { en: 'Environment', fr: 'Environnement' },
    core: ['Git', 'GitHub', 'Ubuntu', 'Postman', 'Multipass'],
    familiar: ['Docker', 'GitHub Actions', 'Vite', 'Vitest', 'Cypress'],
  },
  {
    title: { en: 'Creative', fr: 'Création' },
    core: [
      { en: 'Graphic design', fr: 'Graphisme' },
      { en: 'Photography', fr: 'Photographie' },
      { en: 'Photo editing', fr: 'Retouche photo' },
      { en: 'Interface design', fr: 'Design d’interface' },
      { en: 'Analog collage', fr: 'Collage analogique' },
      'Photoshop',
      'Illustrator',
      'InDesign',
      'Lightroom',
    ],
    familiar: ['Figma', { en: 'Visual identity', fr: 'Identité visuelle' }, 'OpenSCAD'],
  },
]
