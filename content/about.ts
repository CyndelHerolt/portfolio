import type { Localized } from './types'

export interface StoryChapter {
  marker: string
  title: Localized
  body: Localized<string[]>
}

/**
 * The About page, told in short chapters. Facts only: no age, no address,
 * nothing about family. Placeholders to personalise are listed in CONTENT_TODO.md.
 */
export const story: StoryChapter[] = [
  {
    marker: '01',
    title: { en: 'Images first', fr: 'L’image d’abord' },
    body: {
      en: [
        'Before I wrote any code, I made images. Graphic design taught me hierarchy and restraint; photography taught me to wait for the light and to crop out what does not serve the picture.',
        'I still photograph the same things: structures, lattices, wires, bones. Things that are beautiful because they work.',
      ],
      fr: [
        'Avant d’écrire la moindre ligne de code, je faisais des images. Le graphisme m’a appris la hiérarchie et la retenue ; la photographie, à attendre la lumière et à recadrer tout ce qui ne sert pas l’image.',
        'Je photographie toujours les mêmes choses : des structures, des treillis, des câbles, des os. Des choses belles parce qu’elles fonctionnent.',
      ],
    },
  },
  {
    marker: '02',
    title: { en: 'Changing course', fr: 'Changer de cap' },
    body: {
      en: [
        'My first working years were in sales and customer relations. Useful years: they taught me to listen to people describe a problem in their own words. Then I decided to change course and went back to studying, starting with a university access diploma, which I passed with highest honours.',
      ],
      fr: [
        'Mes premières années professionnelles se sont passées dans la vente et la relation client. Des années utiles : elles m’ont appris à écouter les gens décrire un problème avec leurs propres mots. Puis j’ai décidé de changer de cap et j’ai repris mes études, en commençant par un DAEU, obtenu avec la mention Très bien.',
      ],
    },
  },
  {
    marker: '03',
    title: { en: 'Finding code', fr: 'Rencontrer le code' },
    body: {
      en: [
        'I enrolled in a multimedia degree expecting to do design. Development took over. It had what I liked in design, structure and the satisfaction of something clean, plus a kind of logic I had not met before.',
        'In 2022 I joined the IT department of the IUT de Troyes as an apprentice. A teacher there, also deputy director of the institute, recruited me and taught me Symfony on real projects. My first one, UniFolio, is still in use.',
      ],
      fr: [
        'Je me suis inscrite en MMI en pensant faire du design. Le développement a pris le dessus. J’y retrouvais ce que j’aimais dans le design, la structure et le plaisir d’un travail net, avec en plus une forme de logique que je ne connaissais pas.',
        'En 2022, j’ai rejoint le service informatique de l’IUT de Troyes en alternance. Un enseignant, également directeur adjoint de l’IUT, m’a recrutée et m’a appris Symfony sur de vrais projets. Le premier, UniFolio, est toujours en service.',
      ],
    },
  },
  {
    marker: '04',
    title: { en: 'Building UniServices', fr: 'Construire UniServices' },
    body: {
      en: [
        'After my degree I stayed on as the department’s web developer, the only one. In late 2024 I started UniServices, a modular suite meant to replace the institute’s intranet. I designed its architecture, I write most of its code, and I coordinate the technical work, including reviewing and correcting another developer’s code.',
        'It is the project where I learned what a developer’s job really is: less about writing code than about making decisions others can live with.',
      ],
      fr: [
        'Après mon diplôme, je suis restée comme développeuse web du service, la seule. Fin 2024, j’ai lancé UniServices, une suite modulaire destinée à remplacer l’intranet de l’IUT. J’ai conçu son architecture, j’écris l’essentiel de son code, et je coordonne le travail technique, y compris la relecture et la correction du code d’un autre développeur.',
        'C’est le projet où j’ai compris ce qu’est vraiment le métier : moins écrire du code que prendre des décisions avec lesquelles les autres peuvent vivre.',
      ],
    },
  },
  {
    marker: '05',
    title: { en: 'How I work now', fr: 'Ma façon de travailler' },
    body: {
      en: [
        'I like applications that are useful in a plain, daily way: tools that save someone an afternoon. I care about the data model as much as the spacing of a table, and I think both are design.',
        'I am curious by default. Lately that has meant Rust, parametric 3D modelling and Nuxt. I am open to what comes next, in France or abroad, as long as it means building things people rely on.',
      ],
      fr: [
        'J’aime les applications utiles au sens simple et quotidien : des outils qui font gagner un après-midi à quelqu’un. Je soigne le modèle de données autant que les espacements d’un tableau, et je considère que les deux relèvent du design.',
        'Je suis curieuse par nature. Ces derniers temps, cela a voulu dire Rust, modélisation 3D paramétrique et Nuxt. Je reste ouverte à la suite, en France ou à l’étranger, tant qu’il s’agit de construire des outils sur lesquels on peut compter.',
      ],
    },
  },
]
