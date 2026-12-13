import type { Localized } from './types'

export interface LegalSection {
  title: Localized
  body: Localized<string[]>
}

/**
 * Legal notice (mentions légales, LCEN art. 6). The hosting provider must be
 * filled in before going live: see CONTENT_TODO.md.
 */
export const legal: LegalSection[] = [
  {
    title: { en: 'Publisher', fr: 'Éditrice' },
    body: {
      en: ['This website is published by Cyndel Herolt, as a private individual.', 'Contact: cyndelherolt@gmail.com'],
      fr: ['Ce site est édité par Cyndel Herolt, à titre personnel.', 'Contact : cyndelherolt@gmail.com'],
    },
  },
  {
    title: { en: 'Hosting', fr: 'Hébergement' },
    body: {
      en: ['Hosting provider: to be confirmed before publication.'],
      fr: ['Hébergeur : à préciser avant la mise en ligne.'],
    },
  },
  {
    title: { en: 'Privacy', fr: 'Confidentialité' },
    body: {
      en: [
        'This site sets no cookies, uses no analytics or tracking, and loads no third-party resources. Fonts are served from this domain.',
        'Your colour theme choice, if you make one, is stored in your browser’s local storage and never leaves your device.',
        'If you write to me, your e-mail is used only to reply to you.',
      ],
      fr: [
        'Ce site ne dépose aucun cookie, n’utilise aucun outil de mesure d’audience ou de suivi et ne charge aucune ressource tierce. Les polices sont servies depuis ce domaine.',
        'Votre choix de thème de couleur, si vous en faites un, est enregistré dans le stockage local de votre navigateur et ne quitte jamais votre appareil.',
        'Si vous m’écrivez, votre e-mail sert uniquement à vous répondre.',
      ],
    },
  },
  {
    title: { en: 'Intellectual property', fr: 'Propriété intellectuelle' },
    body: {
      en: [
        'Photographs, texts and graphic work on this site are by Cyndel Herolt unless stated otherwise, and may not be reused without permission.',
        'Graphic design work made for the IUT de Troyes is shown as part of a professional portfolio. UniServices is a project of the IUT de Troyes; its code is not reproduced here.',
        'Fonts: Instrument Sans, Instrument Serif and IBM Plex Mono, under the SIL Open Font License 1.1.',
      ],
      fr: [
        'Les photographies, textes et créations graphiques de ce site sont de Cyndel Herolt, sauf mention contraire, et ne peuvent être réutilisés sans autorisation.',
        'Les créations graphiques réalisées pour l’IUT de Troyes sont présentées dans le cadre d’un portfolio professionnel. UniServices est un projet de l’IUT de Troyes ; son code n’est pas reproduit ici.',
        'Polices : Instrument Sans, Instrument Serif et IBM Plex Mono, sous licence SIL Open Font License 1.1.',
      ],
    },
  },
]
