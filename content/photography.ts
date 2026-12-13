import type { Photo, PhotoSeries } from './types'

/*
 * All photographs are Cyndel Herolt's own work. Sources: the photo library
 * folder given by PHOTO_SOURCE (see docs/ADDING_PHOTOS.md and assets-src/images.json).
 * Dates come from the camera metadata (year-month). The Sony α6000 series
 * (museum, concerts) carry no date: that camera's clock was not set.
 * Places come from the date sequence, the previous portfolio's captions or an
 * unambiguous landmark; otherwise they stay generic.
 */

const p = (id: string, alt: [string, string], place: [string, string], date?: string): Photo => ({
  id,
  alt: { en: alt[0], fr: alt[1] },
  place: { en: place[0], fr: place[1] },
  date,
})

const tokyo: [string, string] = ['Tokyo', 'Tokyo']
const skyTree: [string, string] = ['Sky Tree, Tokyo', 'Sky Tree, Tokyo']
const asakusa: [string, string] = ['Asakusa, Tokyo', 'Asakusa, Tokyo']
const minato: [string, string] = ['Minato, Tokyo', 'Minato, Tokyo']
const shinjuku: [string, string] = ['Shinjuku, Tokyo', 'Shinjuku, Tokyo']
const japan: [string, string] = ['Japan', 'Japon']
const yamanaka: [string, string] = ['Lake Yamanaka', 'Lac Yamanaka']
const kyoto: [string, string] = ['Kyoto', 'Kyoto']
const kamigamo: [string, string] = ['Kamigamo Shrine, Kyoto', 'Sanctuaire Kamigamo, Kyoto']
const settsu: [string, string] = ['Settsu', 'Settsu']
const osaka: [string, string] = ['Osaka', 'Osaka']
const shinsekai: [string, string] = ['Shinsekai, Osaka', 'Shinsekai, Osaka']
const namba: [string, string] = ['Namba Yasaka Shrine, Osaka', 'Sanctuaire Namba Yasaka, Osaka']
const paleo: [string, string] = [
  'Gallery of Palaeontology and Comparative Anatomy, Paris',
  'Galerie de Paléontologie et d’Anatomie comparée, Paris',
]
const valletta: [string, string] = ['Valletta, Malta', 'La Valette, Malte']
const malta: [string, string] = ['Malta', 'Malte']
const gozo: [string, string] = ['Gozo, Malta', 'Gozo, Malte']
const stage: [string, string] = ['On stage', 'Sur scène']
const wampas: [string, string] = ['Chalky Rock Festival, The Wampas', 'Festival Chalky Rock, Les Wampas']
const youngerSpirit: [string, string] = ['Nos rêves font du bruit festival, Younger Spirit', 'Festival Nos rêves font du bruit, Younger Spirit']
const fragile: [string, string] = ['Nos rêves font du bruit festival, FRAGILE', 'Festival Nos rêves font du bruit, FRAGILE']
const nastyJoe: [string, string] = ['Nos rêves font du bruit festival, NASTY JOE', 'Festival Nos rêves font du bruit, NASTY JOE']
const noDogsAllowed: [string, string] = ['Nos rêves font du bruit festival, No Dogs Allowed', 'Festival Nos rêves font du bruit, No Dogs Allowed']
const sheriff: [string, string] = ['Nos rêves font du bruit festival, The Sheriff', 'Festival Nos rêves font du bruit, Les Sheriff']
const pamela: [string, string] = ['Nos rêves font du bruit festival, PAMELA', 'Festival Nos rêves font du bruit, PAMELA']
const troyes: [string, string] = ['Troyes', 'Troyes']
const nevache: [string, string] = ['Névache, High Alps', 'Névache, Hautes-Alpes']
const laRochelle: [string, string] = ['La Rochelle', 'La Rochelle']
const skatepark: [string, string] = ['Chapelle Saint Luc Skatepark', 'Skatepark de La Chapelle St Luc']

export const photoSeries: PhotoSeries[] = [
  {
    id: 'japan',
    title: { en: 'Summer in Japan', fr: 'Un été au Japon' },
    place: { en: 'Japan', fr: 'Japon' },
    intro: {
      en: 'Wires, lanterns, steel lattices and shrine gates. Three weeks of looking up, from Tokyo to Osaka.',
      fr: 'Des câbles, des lanternes, des structures d’acier et des portiques. Trois semaines à lever les yeux, de Tokyo à Osaka.',
    },
    photos: [
      p(
        'tokyo-skytree',
        [
          'The lattice of Tokyo Skytree seen from its base, rising into a pale blue sky.',
          'La structure en treillis de la Tokyo Skytree vue depuis sa base, sur un ciel bleu pâle.',
        ],
        skyTree,
        '2025-07',
      ),
      p(
        'tokyo-canal-modern',
        [
          'A modern building with a slatted facade beside a tree-lined canal.',
          'Un bâtiment moderne à la façade ajourée, au bord d’un canal bordé d’arbres.',
        ],
        skyTree,
        '2025-07',
      ),
      p(
        'tokyo-canal-evening',
        [
          'An office building lit by low evening sun above a canal.',
          'Un immeuble de bureaux éclairé par le soleil rasant du soir, au-dessus d’un canal.',
        ],
        skyTree,
        '2025-07',
      ),
      p(
        'tokyo-canal-reflections',
        [
          'Apartment buildings at golden hour, reflected in the still water of a canal.',
          'Des immeubles à l’heure dorée, reflétés dans l’eau immobile d’un canal.',
        ],
        skyTree,
        '2025-07',
      ),
      p(
        'tokyo-pagoda-tiers',
        ['The stacked roofs of a five-storey pagoda beside a tree.', 'Les toits superposés d’une pagode à cinq étages, à côté d’un arbre.'],
        asakusa,
        '2025-07',
      ),
      p(
        'tokyo-temple-eaves',
        [
          'The curved eaves of a red temple roof against a turquoise sky.',
          'Les avant-toits incurvés d’un temple rouge sur un ciel turquoise.',
        ],
        asakusa,
        '2025-07',
      ),
      p(
        'tokyo-pagoda-red',
        ['The red tiers of a pagoda against a bright turquoise sky.', 'Les étages rouges d’une pagode sur un ciel turquoise éclatant.'],
        asakusa,
        '2025-07',
      ),
      p(
        'tokyo-pagoda-tree',
        [
          'Two pagoda roofs rising above a dark green tree, under a pale sky.',
          'Deux toits de pagode au-dessus d’un arbre vert sombre, sous un ciel pâle.',
        ],
        asakusa,
        '2025-07',
      ),
      p(
        'tokyo-expressway',
        [
          'An elevated expressway above a grassy riverside path, the city in the distance.',
          'Une voie express surélevée au-dessus d’un chemin herbeux au bord de l’eau, la ville au loin.',
        ],
        tokyo,
        '2025-07',
      ),
      p(
        'tokyo-shrine-facade',
        [
          'The dark wooden facade of a shrine, with white paper streamers hanging from a rope.',
          'La façade de bois sombre d’un sanctuaire, des bandes de papier blanc suspendues à une corde.',
        ],
        tokyo,
        '2025-07',
      ),
      p(
        'tokyo-shrine-steps',
        [
          'Stone steps rising between red railings into dense greenery.',
          'Des marches de pierre montant entre des rambardes rouges vers une végétation dense.',
        ],
        tokyo,
        '2025-07',
      ),
      p(
        'tokyo-tower-corner',
        [
          'Tokyo Tower rising behind trees above a quiet street corner.',
          'La Tokyo Tower qui s’élève derrière les arbres, au-dessus d’un carrefour tranquille.',
        ],
        minato,
        '2025-07',
      ),
      p(
        'tokyo-clock-house',
        [
          'A small blue building with a clock on its corner, at a street junction.',
          'Un petit bâtiment bleu orné d’une horloge à l’angle d’un carrefour.',
        ],
        minato,
        '2025-07',
      ),
      p(
        'tokyo-green-building',
        ['A building with curving terraces covered in plants.', 'Un bâtiment aux terrasses courbes couvertes de végétation.'],
        minato,
        '2025-07',
      ),
      p(
        'tokyo-omikuji',
        [
          'Paper fortunes knotted in dense white clusters against a dark background.',
          'Des papiers de bonne aventure noués en grappes blanches serrées sur fond sombre.',
        ],
        minato,
        '2025-07',
      ),
      p(
        'tokyo-tower-trees',
        ['Tokyo Tower framed by dense green trees.', 'La Tokyo Tower encadrée par une végétation dense.'],
        minato,
        '2025-07',
      ),
      p(
        'tokyo-tower-lattice',
        [
          'The orange and white lattice of Tokyo Tower against a clear blue sky.',
          'Le treillis orange et blanc de la Tokyo Tower sur un ciel bleu limpide.',
        ],
        minato,
      ),
      p(
        'tokyo-tower-street',
        [
          'Tokyo Tower at the end of a wide street, between two lamp posts.',
          'La Tokyo Tower au bout d’une large avenue, entre deux lampadaires.',
        ],
        minato,
        '2025-07',
      ),
      p(
        'yamanaka-lake-trees',
        ['A lake seen through tree branches, with wooded hills beyond.', 'Un lac aperçu entre les branches, des collines boisées au-delà.'],
        yamanaka,
        '2025-07',
      ),
      p(
        'yamanaka-field',
        [
          'A bare field with low buildings and a parked bus, Mount Fuji faint behind the clouds.',
          'Un champ nu, des bâtiments bas et un bus garé, le mont Fuji à peine visible derrière les nuages.',
        ],
        yamanaka,
        '2025-07',
      ),
      p(
        'fuji-red',
        [
          'Mount Fuji in reddish light above a lake with dark rocks.',
          'Le mont Fuji dans une lumière rougeâtre au-dessus d’un lac aux rochers sombres.',
        ],
        yamanaka,
        '2025-07',
      ),
      p(
        'yamanaka-shore',
        ['A misty lake shore with dark rocks and a wooded hill.', 'La rive brumeuse d’un lac, des rochers sombres et une colline boisée.'],
        yamanaka,
        '2025-07',
      ),
      p(
        'japan-shopping-street',
        [
          'A shopping street lined with vertical signs and a camera shop.',
          'Une rue commerçante bordée d’enseignes verticales et d’un magasin d’appareils photo.',
        ],
        shinjuku,
        '2025-07',
      ),
      p(
        'japan-baseball',
        [
          'An amateur baseball game on a dirt field under an overcast sky, seen through a net.',
          'Un match de baseball amateur sur un terrain de terre, sous un ciel couvert, vu à travers un filet.',
        ],
        tokyo,
        '2025-08',
      ),
      p(
        'kyoto-alley',
        ['A narrow, dark alley lit by a strip of late sun.', 'Une ruelle étroite et sombre éclairée d’un trait de soleil.'],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-wires-street',
        [
          'A street under a tangle of overhead wires, a passer-by with an umbrella.',
          'Une rue sous un enchevêtrement de câbles, un passant sous un parapluie.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-path',
        ['A shaded path between a fence and dense greenery.', 'Un chemin ombragé entre une clôture et une végétation dense.'],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-balconies',
        [
          'Houses with stacked balconies above an overgrown canal bank.',
          'Des maisons aux balcons superposés au-dessus d’une berge envahie de végétation.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-temple',
        ['A temple roof rising above manicured pine trees.', 'Un toit de temple au-dessus de pins taillés.'],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-temple-gate',
        [
          'A wooden temple gate at the end of a stone path between pines.',
          'Une porte de temple en bois au bout d’une allée de pierre entre les pins.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-long-street',
        [
          'A long street with power lines and a red vending machine, hills in the distance.',
          'Une longue rue avec des lignes électriques et un distributeur rouge, des collines au loin.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-taxi',
        ['A taxi and a bus on a city street at dusk.', 'Un taxi et un bus dans une rue de la ville au crépuscule.'],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-pagoda-wires',
        [
          'A five-storey pagoda behind a tangle of overhead power lines.',
          'Une pagode à cinq étages derrière un enchevêtrement de câbles électriques.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-spire',
        [
          'A temple roof crowned by a tall, slender spire against a pale sky.',
          'Un toit de temple couronné d’une haute flèche effilée, sur un ciel pâle.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-lanterns-names',
        [
          'A row of glowing paper lanterns painted with names, in the dark.',
          'Une rangée de lanternes de papier allumées, peintes de noms, dans l’obscurité.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-lanterns-red',
        [
          'Two red paper lanterns with black characters, glowing at night.',
          'Deux lanternes de papier rouges aux caractères noirs, allumées dans la nuit.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'kyoto-night-street',
        [
          'A narrow lantern-lit street at night, a few passers-by in the distance.',
          'Une rue étroite éclairée de lanternes la nuit, quelques passants au loin.',
        ],
        kyoto,
        '2025-08',
      ),
      p('kyoto-torii', ['A vermilion torii gate in a forest.', 'Un torii vermillon dans une forêt.'], kamigamo, '2025-08'),
      p(
        'kyoto-torii-lawn',
        [
          'A vermilion torii on a lawn, a second gate visible beyond.',
          'Un torii vermillon sur une pelouse, un second portique visible au-delà.',
        ],
        kamigamo,
        '2025-08',
      ),
      p(
        'kyoto-sake-barrels',
        [
          'Sake barrels stacked in rows, wrapped in painted labels.',
          'Des tonneaux de saké empilés en rangées, enveloppés d’étiquettes peintes.',
        ],
        kamigamo,
        '2025-08',
      ),
      p(
        'kyoto-torii-tunnel',
        [
          'A stone path through a tunnel of vermilion torii gates in deep shade.',
          'Un chemin de pierre sous une enfilade de torii vermillon, dans l’ombre.',
        ],
        kamigamo,
        '2025-08',
      ),
      p(
        'kyoto-rooftops',
        [
          'City rooftops seen from a wooded hill, mountains on the horizon.',
          'Les toits de la ville vus depuis une colline boisée, des montagnes à l’horizon.',
        ],
        kamigamo,
        '2025-08',
      ),
      p(
        'kyoto-orange-fence',
        [
          'A man in a cap walking away along a sunlit path beside an orange fence.',
          'Un homme en casquette s’éloignant sur un chemin ensoleillé, le long d’une clôture orange.',
        ],
        kamigamo,
        '2025-08',
      ),
      p(
        'kyoto-hills',
        [
          'Forested hills above a village, a few heads in the foreground.',
          'Des collines boisées au-dessus d’un village, quelques têtes au premier plan.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'japan-scooter',
        [
          'A delivery scooter parked in a narrow street lined with low houses.',
          'Un scooter de livraison garé dans une rue étroite bordée de maisons basses.',
        ],
        kyoto,
        '2025-08',
      ),
      p(
        'settsu-train',
        [
          'A maroon commuter train passing between overgrown tracks and catenary masts.',
          'Un train de banlieue bordeaux passant entre des voies envahies d’herbe et des caténaires.',
        ],
        settsu,
        '2025-08',
      ),
      p(
        'osaka-tower-street',
        ['A street of colourful signs leading to Tsūtenkaku tower.', 'Une rue aux enseignes colorées menant à la tour Tsūtenkaku.'],
        shinsekai,
        '2025-08',
      ),
      p(
        'osaka-blue-car',
        [
          'The front of a vintage blue sports car, with its round headlight.',
          'L’avant d’une voiture de sport ancienne bleue et son phare rond.',
        ],
        osaka,
        '2025-08',
      ),
      p(
        'osaka-lion-leaves',
        ['A giant stone lion head half hidden by leaves.', 'Une tête de lion géante en pierre à moitié cachée par le feuillage.'],
        namba,
        '2025-08',
      ),
      p(
        'osaka-lion-stage',
        [
          'A giant lion-head shrine building with wide eyes and an open mouth.',
          'Un bâtiment en forme de tête de lion géante, yeux écarquillés et gueule ouverte.',
        ],
        namba,
        '2025-08',
      ),
      p(
        'osaka-stone-lanterns',
        ['Stone lanterns and engraved stelae under green leaves.', 'Des lanternes de pierre et des stèles gravées sous le feuillage.'],
        namba,
        '2025-08',
      ),
      p(
        'osaka-monument',
        ['An engraved stone monument among pruned pines and cycads.', 'Un monument de pierre gravé entre des pins taillés et des cycas.'],
        namba,
        '2025-08',
      ),
      p(
        'osaka-stairwell',
        [
          'The outdoor staircase of an apartment building, half hidden by trees.',
          'L’escalier extérieur d’un immeuble, à moitié caché par les arbres.',
        ],
        namba,
        '2025-08',
      ),
      p(
        'osaka-shinsekai-sign',
        ['A motorcyclist passing beneath the Shinsekai entrance sign.', 'Un motard passant sous l’enseigne d’entrée de Shinsekai.'],
        shinsekai,
        '2025-08',
      ),
      p(
        'osaka-fish-sign',
        [
          'A wooden restaurant sign with carved fish, seen from below.',
          'Une enseigne de restaurant en bois ornée de poissons sculptés, vue en contre-plongée.',
        ],
        shinsekai,
        '2025-08',
      ),
      p(
        'osaka-crowd',
        ['A woman looking up in a crowded street lined with signs.', 'Une femme levant les yeux dans une rue animée bordée d’enseignes.'],
        shinsekai,
        '2025-08',
      ),
      p(
        'osaka-shooting-gallery',
        ['A shooting gallery decorated with red and blue demon masks.', 'Un stand de tir orné de masques de démons rouge et bleu.'],
        shinsekai,
        '2025-08',
      ),
      p(
        'osaka-lantern-float',
        ['A giant illuminated lantern float painted with warriors.', 'Un char-lanterne géant illuminé, peint de guerriers.'],
        shinsekai,
        '2025-08',
      ),
      p(
        'osaka-night-tower',
        [
          'A crowded street at night, Tsūtenkaku tower lit in red and blue.',
          'Une rue bondée la nuit, la tour Tsūtenkaku éclairée de rouge et de bleu.',
        ],
        shinsekai,
        '2025-08',
      ),
    ],
  },
  {
    id: 'cabinet',
    title: { en: 'Paleontology and Comparative Anatomy', fr: 'Paléontologie et Anatomie Comparée' },
    place: { en: 'Paris', fr: 'Paris' },
    intro: {
      en: 'Skeletons and specimens frozen in time.',
      fr: 'Squelettes et spécimens figés dans le temps.',
    },
    photos: [
      p(
        'paleo-gallery',
        [
          'A mammoth skeleton at the centre of a long gallery under a glass roof.',
          'Un squelette de mammouth au centre d’une longue galerie sous une verrière.',
        ],
        paleo,
      ),
      p(
        'paleo-canine-skull',
        ['A canine skull with long fangs against a dark red background.', 'Un crâne de canidé aux longs crocs sur un fond rouge sombre.'],
        paleo,
      ),
      p(
        'paleo-primate',
        ['The skeleton of a primate in profile against a red background.', 'Le squelette d’un primate de profil sur fond rouge.'],
        paleo,
      ),
      p(
        'paleo-bird',
        ['A bird skeleton with a long curved beak, against black.', 'Un squelette d’oiseau au long bec courbé, sur fond noir.'],
        paleo,
      ),
      p(
        'paleo-climber',
        ['A small skeleton climbing a branch, against a red background.', 'Un petit squelette agrippé à une branche, sur fond rouge.'],
        paleo,
      ),
      p(
        'paleo-turtle',
        ['A turtle skull in front of its shell, in warm light.', 'Un crâne de tortue devant sa carapace, dans une lumière chaude.'],
        paleo,
      ),
      p(
        'paleo-horses',
        ['Two horse skulls among skeletons, in black and white.', 'Deux crânes de chevaux parmi les squelettes, en noir et blanc.'],
        paleo,
      ),
      p(
        'paleo-specimen',
        [
          'A preserved animal specimen pressed against glass, its skin translucent.',
          'Un spécimen animal conservé, plaqué contre le verre, la peau translucide.',
        ],
        paleo,
      ),
      p('paleo-brains', ['Preserved brains on a dark museum shelf.', 'Des cerveaux conservés sur une étagère sombre du muséum.'], paleo),
      p(
        'paleo-small-skeletons',
        [
          'Three small human skeletons with large skulls in a display case.',
          'Trois petits squelettes humains aux crânes volumineux dans une vitrine.',
        ],
        paleo,
      ),
      p(
        'paleo-jar',
        [
          'A preserved animal in a jar, distorted by the glass and blue reflections.',
          'Un animal conservé dans un bocal, déformé par le verre et des reflets bleus.',
        ],
        paleo,
      ),
      p(
        'paleo-ox-skull',
        ['The skull of a domestic ox above its museum label.', 'Le crâne d’un bœuf domestique au-dessus de son étiquette de muséum.'],
        paleo,
      ),
      p(
        'paleo-strands',
        [
          'Close-up of long curved strands forming dense parallel lines.',
          'Gros plan de longues lamelles courbes formant des lignes parallèles serrées.',
        ],
        paleo,
      ),
      p(
        'paleo-ribcage',
        [
          'The ribs and spine of a huge skeleton above a smaller reptile skeleton.',
          'Les côtes et la colonne d’un immense squelette au-dessus d’un squelette de reptile plus petit.',
        ],
        paleo,
      ),
      p(
        'paleo-giant-legs',
        [
          'The legs of a giant skeleton among the gallery’s display cases.',
          'Les pattes d’un squelette géant parmi les vitrines de la galerie.',
        ],
        paleo,
      ),
      p(
        'paleo-foot',
        ['A skeleton’s foot on a wooden floor in slanting light.', 'Le pied d’un squelette sur un parquet, dans une lumière rasante.'],
        paleo,
      ),
      p(
        'paleo-through-jaws',
        [
          'Looking through a dinosaur’s open jaws, in warm blur.',
          'Le regard traverse la mâchoire ouverte d’un dinosaure, dans un flou chaud.',
        ],
        paleo,
      ),
      p(
        'paleo-teeth',
        ['Close-up of the teeth along a dinosaur’s jaw.', 'Gros plan sur les dents le long de la mâchoire d’un dinosaure.'],
        paleo,
      ),
      p(
        'paleo-jaw',
        [
          'A dinosaur skeleton with open jaws, rearing above a wooden display.',
          'Un squelette de dinosaure gueule ouverte, dressé au-dessus d’un présentoir en bois.',
        ],
        paleo,
      ),
      p('paleo-fossil', ['A fossil skeleton embedded in stone.', 'Un squelette fossile pris dans la pierre.'], paleo),
      p(
        'paleo-sketching',
        [
          'Seen from above, someone sketching on the wooden floor beside a dinosaur’s foot.',
          'Vue d’en haut : une personne dessinant sur le parquet, à côté du pied d’un dinosaure.',
        ],
        paleo,
      ),
      p(
        'paleo-horns',
        ['The skull of a horned animal emerging from darkness.', 'Le crâne d’un animal à cornes émergeant de l’obscurité.'],
        paleo,
      ),
    ],
  },
  {
    id: 'malta',
    title: { en: 'Limestone', fr: 'Calcaire' },
    place: { en: 'Malta', fr: 'Malte' },
    intro: {
      en: 'Malta in summer: honey-coloured stone, closed balconies, a sea that never quite ends.',
      fr: 'Malte en été : la pierre couleur miel, les balcons fermés, une mer qui ne finit jamais vraiment.',
    },
    photos: [
      p(
        'malta-balconies',
        [
          'Facades with enclosed wooden balconies stacked along a street.',
          'Des façades aux balcons de bois fermés superposés le long d’une rue.',
        ],
        valletta,
        '2022-07',
      ),
      p(
        'malta-lizard',
        ['A small green lizard basking on a stone slab.', 'Un petit lézard vert se chauffant sur une dalle de pierre.'],
        valletta,
        '2022-07',
      ),
      p(
        'malta-facades',
        [
          'Limestone facades with green, yellow and white enclosed balconies.',
          'Des façades de calcaire aux balcons fermés verts, jaunes et blancs.',
        ],
        valletta,
        '2022-07',
      ),
      p(
        'malta-waterfront',
        [
          'Limestone buildings lining the waterfront across the harbour.',
          'Des immeubles de calcaire alignés au bord de l’eau, de l’autre côté du port.',
        ],
        valletta,
        '2022-07',
      ),
      p(
        'malta-doorway',
        ['An ornate stone doorway and balcony in golden light.', 'Une porte et un balcon de pierre ornés dans une lumière dorée.'],
        valletta,
        '2022-07',
      ),
      p(
        'malta-market',
        ['A street market under strings of festive garlands.', 'Un marché de rue sous des guirlandes de fête.'],
        valletta,
        '2022-07',
      ),
      p(
        'malta-blue-sky',
        [
          'Limestone buildings with enclosed balconies against a deep blue sky.',
          'Des immeubles de calcaire aux balcons fermés sur un ciel bleu profond.',
        ],
        valletta,
        '2022-07',
      ),
      p(
        'malta-courtyard',
        ['An old stone building with a weathered staircase.', 'Un vieux bâtiment de pierre et son escalier usé.'],
        valletta,
        '2022-07',
      ),
      p(
        'malta-sculpture',
        [
          'A dark bronze sculpture of two figures at the foot of a stone staircase.',
          'Une sculpture de bronze sombre représentant deux figures, au pied d’un escalier de pierre.',
        ],
        valletta,
        '2022-07',
      ),
      p(
        'malta-church',
        ['A baroque church facade with twin bell towers.', 'Une façade d’église baroque flanquée de deux clochers.'],
        valletta,
        '2022-07',
      ),
      p(
        'malta-sail',
        ['A lone sailing boat on a calm sea at dusk.', 'Un voilier seul sur une mer calme au crépuscule.'],
        valletta,
        '2022-07',
      ),
      p(
        'malta-narrow-sky',
        ['Two facades with balconies framing a narrow strip of sky.', 'Deux façades à balcons encadrant une étroite bande de ciel.'],
        valletta,
        '2022-07',
      ),
      p(
        'gozo-cliffs',
        [
          'Rocky cliffs above the sea, a small chapel on top.',
          'Des falaises rocheuses au-dessus de la mer, une petite chapelle au sommet.',
        ],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-sea-caves',
        ['A pale limestone cliff hollowed by sea caves.', 'Une falaise de calcaire clair creusée de grottes marines.'],
        gozo,
        '2022-07',
      ),
      p(
        'malta-cliff-fort',
        [
          'A fortified building and palm trees on top of a green cliff.',
          'Un bâtiment fortifié et des palmiers au sommet d’une falaise verdoyante.',
        ],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-wall',
        ['A sunlit limestone wall beside a shaded passage.', 'Un mur de calcaire au soleil, à côté d’un passage ombragé.'],
        gozo,
        '2022-07',
      ),
      p(
        'malta-dome',
        [
          'A town of limestone houses dominated by a large church dome.',
          'Une ville de maisons calcaires dominée par un grand dôme d’église.',
        ],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-terraces',
        ['Terraced fields leading to a small hill by the sea.', 'Des champs en terrasses menant à une petite colline au bord de la mer.'],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-ruins',
        ['Ruined limestone buildings under a blue sky.', 'Des bâtiments de calcaire en ruine sous un ciel bleu.'],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-walls-sea',
        ['Ruined stone walls and terraces overlooking the sea.', 'Des murs de pierre en ruine et des terrasses dominant la mer.'],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-lighthouse',
        [
          'A lighthouse on a hilltop above terraced fields and a winding road.',
          'Un phare au sommet d’une colline, au-dessus de champs en terrasses et d’une route sinueuse.',
        ],
        gozo,
        '2022-07',
      ),
      p(
        'gozo-shutters',
        ['A limestone facade with closed shutters in evening light.', 'Une façade de calcaire aux volets clos dans la lumière du soir.'],
        gozo,
        '2022-07',
      ),
    ],
  },
  {
    id: 'stage',
    title: { en: 'Stage lights', fr: 'Lumières de scène' },
    place: { en: stage[0], fr: stage[1] },
    intro: {
      en: 'Concerts seen from the pit: backlight, smoke, bodies in motion.',
      fr: 'Des concerts vus depuis la fosse : contre-jours, fumée, corps en mouvement.',
    },
    photos: [
      p(
        'stage-singer-backlit',
        [
          'A singer in silhouette at the microphone, backlit by warm stage lights.',
          'Un chanteur en silhouette au micro, à contre-jour des lumières chaudes de la scène.',
        ],
        noDogsAllowed,
      ),
      p(
        'stage-keyboard-singer',
        [
          'A musician singing behind a keyboard under white spotlights.',
          'Un musicien chantant derrière un clavier sous des projecteurs blancs.',
        ],
        noDogsAllowed,
      ),
      p(
        'stage-singer-riser',
        ['A singer standing on a riser, lit from behind.', 'Un chanteur debout sur une estrade, éclairé par l’arrière.'],
        noDogsAllowed,
      ),
      p(
        'stage-bassist-beam',
        ['A bassist playing in a single beam of light.', 'Un bassiste jouant dans un unique faisceau de lumière.'],
        noDogsAllowed,
      ),
      p(
        'stage-drummer-screens',
        ['A drummer behind his kit and clear acoustic screens.', 'Un batteur derrière sa batterie et des écrans acoustiques transparents.'],
        noDogsAllowed,
      ),
      p(
        'stage-guitarist-jump',
        [
          'A guitarist leaping with one leg raised high, under spotlights.',
          'Un guitariste en plein saut, une jambe levée haut, sous les projecteurs.',
        ],
        noDogsAllowed,
      ),
      p(
        'stage-band-arms',
        [
          'A band on stage, the singer raising both arms toward warm lights.',
          'Un groupe sur scène, le chanteur levant les deux bras vers les lumières chaudes.',
        ],
        noDogsAllowed,
      ),
      p(
        'stage-high-kick',
        ['A guitarist kicking one leg high under the stage lights.', 'Un guitariste lançant une jambe haut sous les lumières de la scène.'],
        noDogsAllowed,
      ),
      p(
        'stage-guitar-raised',
        [
          'A guitarist seen from below raising his guitar, beams of light behind.',
          'Un guitariste vu d’en bas brandissant sa guitare, des faisceaux de lumière derrière lui.',
        ],
        nastyJoe,
      ),
      p(
        'stage-guitarist-blue',
        ['A guitarist playing in cold blue light.', 'Un guitariste jouant dans une lumière bleue et froide.'],
        nastyJoe,
      ),
      p(
        'stage-keyboard-hair',
        ['A young man enjoying the moment.', 'Un jeune homme qui profite du moment.'],
        nastyJoe,
      ),
      p(
        'stage-guitarist-silhouette',
        [
          'A guitarist in silhouette among blue and orange stage lights.',
          'Un guitariste en silhouette entre les lumières bleues et orange de la scène.',
        ],
        nastyJoe,
      ),
      p('stage-bassist-arm', ['A bassist raising one arm, backlit.', 'Un bassiste levant un bras, à contre-jour.'], nastyJoe),
      p(
        'stage-embrace',
        ['Two musicians embracing on stage in blue light.', 'Deux musiciens s’étreignant sur scène dans une lumière bleue.'],
        nastyJoe,
      ),
      p(
        'stage-leap',
        ['A guitarist in mid-air, lit by a blaze of warm light.', 'Un guitariste en plein vol, éclairé par une flambée de lumière chaude.'],
        fragile,
      ),
      p(
        'stage-shout',
        ['A singer shouting into the microphone in warm light.', 'Un chanteur criant dans le micro, dans une lumière chaude.'],
        fragile,
      ),
      p(
        'stage-guitarist-bent',
        ['A guitarist bent over his instrument in front of the drum kit.', 'Un guitariste penché sur son instrument devant la batterie.'],
        fragile,
      ),
      p(
        'stage-from-below',
        ['A guitarist seen from below, one foot on the edge of the stage.', 'Un guitariste vu d’en bas, un pied au bord de la scène.'],
        fragile,
      ),
      p(
        'stage-pale-bass',
        ['A bassist with a pale bass guitar in blue-white light.', 'Un bassiste et sa basse claire dans une lumière bleutée.'],
        fragile,
      ),
      p(
        'stage-red-guitar',
        [
          'A guitarist in a white shirt with a red guitar, alone in a pool of light.',
          'Un guitariste en chemise blanche avec une guitare rouge, seul dans un halo de lumière.',
        ],
        fragile,
      ),
      p(
        'stage-cap-backlit',
        ['A guitarist in a cap, backlit by white light.', 'Un guitariste en casquette, à contre-jour d’une lumière blanche.'],
        fragile,
      ),
      p(
        'stage-crowd-surf',
        ['A crowd-surfer carried above the audience’s raised hands.', 'Un slammeur porté au-dessus des mains levées du public.'],
        fragile,
      ),
      p(
        'stage-two-guitarists',
        ['Two guitarists side by side under warm spotlights.', 'Deux guitaristes côte à côte sous des projecteurs chauds.'],
        fragile,
      ),
      p(
        'stage-looking-up',
        ['A singer in a white T-shirt looking up, alone in the dark.', 'Un chanteur en t-shirt blanc levant les yeux, seul dans le noir.'],
        fragile,
      ),
      p(
        'stage-in-the-crowd',
        ['A singer standing in the middle of the crowd, head tilted back.', 'Un chanteur debout au milieu du public, la tête renversée.'],
        fragile,
      ),
      p(
        'stage-red-column',
        ['A glowing red column on a dark, empty stage.', 'Une colonne rouge lumineuse sur une scène sombre et vide.'],
        pamela,
      ),
      p(
        'stage-blue-singer',
        ['A singer lit in deep blue, eyes closed at the microphone.', 'Un chanteur éclairé d’un bleu profond, les yeux fermés au micro.'],
        pamela,
      ),
      p('stage-red-dance', ['A musician dancing on a red-lit stage.', 'Un musicien dansant sur une scène baignée de rouge.'], pamela),
      p(
        'stage-red-letters',
        ['A guitarist in silhouette against giant red letters.', 'Un guitariste en silhouette devant des lettres rouges géantes.'],
        pamela,
      ),
      p(
        'stage-red-drummer',
        [
          'A drummer behind his kit, giant red letters behind him.',
          'Un batteur derrière sa batterie, des lettres rouges géantes derrière lui.',
        ],
        pamela,
      ),
      p('stage-red-singer', ['A singer at the microphone in red light.', 'Une chanteuse au micro dans une lumière rouge.'], pamela),
      p(
        'stage-from-behind',
        ['Musicians seen from behind, facing the stage lights.', 'Des musiciens vus de dos, face aux lumières de la scène.'],
        pamela,
      ),
      p(
        'stage-keyboards-blue',
        ['Two musicians at their keyboards in blue light.', 'Deux musiciens à leurs claviers dans une lumière bleue.'],
        pamela,
      ),
      p(
        'stage-red-microphone',
        ['A guitarist singing at the microphone in red light.', 'Un guitariste chantant au micro dans une lumière rouge.'],
        pamela,
      ),
      p(
        'stage-hand-raised',
        ['A musician raising a hand in front of giant red letters.', 'Un musicien levant la main devant des lettres rouges géantes.'],
        pamela,
      ),
      p('stage-red-band', ['A band playing in saturated red light.', 'Un groupe jouant dans une lumière rouge saturée.'], pamela),
      p(
        'stage-white-shaft',
        ['A singer caught in a single shaft of white light.', 'Un chanteur saisi dans un unique rai de lumière blanche.'],
        pamela,
      ),
      p(
        'stage-side-view',
        [
          'A band on stage seen from the side, a figure in silhouette in front.',
          'Un groupe sur scène vu de côté, une silhouette au premier plan.',
        ],
        pamela,
      ),
      p(
        'stage-white-jacket',
        [
          'A grey-haired guitarist in a white jacket under blue spotlights.',
          'Un guitariste aux cheveux gris en veste blanche sous des projecteurs bleus.',
        ],
        wampas,
      ),
      p(
        'stage-pink-shout',
        ['A singer shouting into the microphone in pink light.', 'Un chanteur criant dans le micro dans une lumière rose.'],
        wampas,
      ),
      p(
        'stage-pink-guitar',
        [
          'A guitarist with a hollow-body guitar against a pink and red backdrop.',
          'Un guitariste avec une guitare demi-caisse devant un fond rose et rouge.',
        ],
        wampas,
      ),
      p(
        'stage-smoke-guitarist',
        [
          'A guitarist in a cap and scarf, in warm smoky light.',
          'Un guitariste en casquette et foulard, dans une lumière chaude et enfumée.',
        ],
        wampas,
      ),
      p(
        'stage-mic-stand',
        ['A singer gripping the microphone stand in blue light.', 'Un chanteur agrippé au pied de micro dans une lumière bleue.'],
        wampas,
      ),
      p(
        'stage-hat-guitarist',
        [
          'A guitarist in a hat and fur-collared jacket behind a stage monitor.',
          'Un guitariste en chapeau et veste à col de fourrure derrière un retour de scène.',
        ],
        wampas,
      ),
      p('stage-pink-wide', ['A band on a stage washed in pink light.', 'Un groupe sur une scène baignée de lumière rose.'], wampas),
      p(
        'stage-white-guitar',
        [
          'A guitarist in a hat bending over a white guitar, in blue light.',
          'Un guitariste en chapeau penché sur une guitare blanche, dans une lumière bleue.',
        ],
        youngerSpirit,
      ),
      p(
        'stage-confetti',
        [
          'A guitarist on a smoky stage scattered with confetti, in bright white light.',
          'Un guitariste sur une scène enfumée jonchée de confettis, dans une lumière blanche éclatante.',
        ],
        youngerSpirit,
      ),
      p(
        'stage-bass-sunglasses',
        ['A bassist in a hat and sunglasses, in warm light.', 'Un bassiste en chapeau et lunettes de soleil, dans une lumière chaude.'],
        youngerSpirit,
      ),
      p(
        'stage-drummer-blue',
        ['A drummer behind his kit in blue light.', 'Un batteur derrière sa batterie dans une lumière bleue.'],
        youngerSpirit,
      ),
      p(
        'stage-bass-beam',
        ['A bassist in a hat standing in a pale beam of light.', 'Un bassiste en chapeau debout dans un pâle faisceau de lumière.'],
        youngerSpirit,
      ),
      p(
        'stage-bass-cold',
        ['A bassist in a cap, in cold blue light.', 'Un bassiste en casquette, dans une lumière bleue et froide.'],
        youngerSpirit,
      ),
      p(
        'stage-neck-raised',
        [
          'A guitarist seen from below raising his guitar neck, backlit.',
          'Un guitariste vu d’en bas levant le manche de sa guitare, à contre-jour.',
        ],
        youngerSpirit,
      ),
      p(
        'stage-haze',
        [
          'A guitarist in a cap and sunglasses with a white guitar, in warm haze.',
          'Un guitariste en casquette et lunettes de soleil avec une guitare blanche, dans une brume chaude.',
        ],
        youngerSpirit,
      ),
      p(
        'stage-cymbals',
        ['A drummer framed by his cymbals in blue light.', 'Un batteur encadré par ses cymbales dans une lumière bleue.'],
        youngerSpirit,
      ),
      p(
        'stage-laughing',
        ['A guitarist in a hat laughing, his face edged with light.', 'Un guitariste en chapeau qui rit, le visage souligné de lumière.'],
        sheriff,
      ),
      p(
        'stage-crouching-singer',
        [
          'A singer crouching and gripping the microphone, in blue light.',
          'Un chanteur accroupi, agrippé au micro, dans une lumière bleue.',
        ],
        sheriff,
      ),
      p(
        'stage-lettered-drum',
        ['A drummer behind a kit with a lettered bass drum.', 'Un batteur derrière une batterie à la grosse caisse lettrée.'],
        sheriff,
      ),
      p(
        'stage-stickers',
        [
          'Close-up of a bass guitar covered in stickers, in dim blue light.',
          'Gros plan sur une basse couverte d’autocollants, dans une faible lumière bleue.',
        ],
        sheriff,
      ),
      p(
        'stage-edge-light',
        [
          'A guitarist in a hat bent over his instrument, outlined by a thin light.',
          'Un guitariste en chapeau penché sur son instrument, souligné d’un mince filet de lumière.',
        ],
        sheriff,
      ),
      p(
        'stage-yellow-red',
        ['A guitarist in a hat lit in yellow and red.', 'Un guitariste en chapeau éclairé de jaune et de rouge.'],
        sheriff,
      ),
      p('stage-red-only', ['A guitarist lit only by a red light.', 'Un guitariste éclairé par une seule lumière rouge.'], sheriff),
      p(
        'stage-red-drumstick',
        [
          'A drummer’s face and raised stick caught in red light.',
          'Le visage d’un batteur et sa baguette levée, saisis dans une lumière rouge.',
        ],
        sheriff,
      ),
      p(
        'stage-close-singer',
        [
          'Close-up of a grey-haired singer, microphone to his mouth, in blue light.',
          'Gros plan sur un chanteur aux cheveux gris, micro aux lèvres, dans une lumière bleue.',
        ],
        sheriff,
      ),
      p(
        'stage-smiling',
        [
          'A smiling guitarist seen from below, another musician behind him.',
          'Un guitariste souriant vu d’en bas, un autre musicien derrière lui.',
        ],
        sheriff,
      ),
      p(
        'stage-stare',
        ['A musician staring into the camera in dim green light.', 'Un musicien fixant l’objectif dans une faible lumière verte.'],
        sheriff,
      ),
      p('stage-red-smoke', ['A guitarist outlined in red smoke.', 'Un guitariste dessiné par une fumée rouge.'], sheriff),
    ],
  },
  {
    id: 'fireworks',
    title: { en: 'Fireworks', fr: 'Feu d’artifice' },
    place: { en: 'Location not specified', fr: 'Lieu non précisé' },
    intro: {
      en: 'Long exposures of a fireworks display: trails, bursts and branches of light.',
      fr: 'Des poses longues d’un feu d’artifice : traînées, éclats et ramures de lumière.',
    },
    photos: [
      p(
        'fireworks-burst',
        ['Small fireworks bursting in a black sky.', 'De petits feux d’artifice éclatant dans un ciel noir.'],
        troyes,
      ),
      p(
        'fireworks-red-trails',
        ['Red firework trails filling the whole frame.', 'Des traînées de feu d’artifice rouges qui emplissent tout le cadre.'],
        troyes,
      ),
      p(
        'fireworks-fountains',
        ['Red fountains of sparks rising in the dark.', 'Des fontaines d’étincelles rouges jaillissant dans le noir.'],
        troyes,
      ),
      p(
        'fireworks-crowd',
        ['Red fireworks above the silhouettes of a crowd.', 'Des feux d’artifice rouges au-dessus des silhouettes d’une foule.'],
        troyes,
      ),
      p(
        'fireworks-green-red',
        ['Green and red bursts beside a rising trail.', 'Des éclats verts et rouges à côté d’une traînée montante.'],
        troyes,
      ),
      p(
        'fireworks-green-branches',
        ['Green firework trails branching like a tree.', 'Des traînées vertes de feu d’artifice ramifiées comme un arbre.'],
        troyes,
      ),
      p(
        'fireworks-rockets',
        ['Orange rocket trails rising through falling sparks.', 'Des traînées de fusées orange montant à travers une pluie d’étincelles.'],
        troyes,
      ),
      p('fireworks-violet', ['A pale firework burst with violet streaks.', 'Un éclat de feu d’artifice pâle strié de violet.'], troyes),
    ],
  },
  {
    id: 'alps',
    title: { en: 'High valley', fr: 'Haute vallée' },
    place: { en: nevache[0], fr: nevache[1] },
    intro: {
      en: 'The Clarée valley above Névache. Rock, larch, water and weather.',
      fr: 'La vallée de la Clarée au-dessus de Névache. Roche, mélèzes, eau et météo.',
    },
    photos: [
      p(
        'nevache-lake',
        ['A mountain lake winding between scree slopes.', 'Un lac de montagne serpentant entre des pentes d’éboulis.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-peaks',
        ['A rocky mountain lit by warm sun under drifting clouds.', 'Une montagne rocheuse éclairée par un soleil chaud sous des nuages.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-forest',
        ['A dense forest of tall straight trunks on a steep slope.', 'Une forêt dense de hauts troncs droits sur une pente raide.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-chalet',
        [
          'A large chalet with sloping roofs in a meadow below the mountain.',
          'Un grand chalet aux toits pentus dans une prairie au pied de la montagne.',
        ],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-eroded',
        ['Eroded grey slopes topped with larches, peaks beyond.', 'Des pentes grises érodées couronnées de mélèzes, des sommets au-delà.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-valley',
        [
          'A wide green valley under a cloudy sky, a path running through it.',
          'Une large vallée verte sous un ciel nuageux, traversée par un sentier.',
        ],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-ridge',
        ['A jagged rocky ridge under heavy clouds.', 'Une crête rocheuse découpée sous des nuages lourds.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-donkey',
        ['A donkey standing by a low stone wall on a grassy slope.', 'Un âne debout près d’un muret de pierre sur une pente herbeuse.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-hut',
        ['A small stone hut with a white door in an alpine pasture.', 'Une petite cabane de pierre à la porte blanche dans un alpage.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-scree',
        ['Close-up of a mountainside of ochre and grey scree.', 'Gros plan sur un versant d’éboulis ocre et gris.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-jagged',
        [
          'Jagged peaks above a rocky slope, clouds drifting by.',
          'Des pics découpés au-dessus d’une pente rocheuse, des nuages qui passent.',
        ],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-lake-valley',
        [
          'A mountain lake winding through a green valley, hikers on its shore.',
          'Un lac de montagne serpentant dans une vallée verte, des randonneurs sur la rive.',
        ],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-grass',
        ['Grass seed heads in focus in front of a blurred lake.', 'Des épillets nets devant un lac flou.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-plateau',
        ['Boulders on a golden alpine plateau under white clouds.', 'Des rochers sur un plateau alpin doré sous des nuages blancs.'],
        nevache,
        '2018-08',
      ),
      p(
        'nevache-cirque',
        [
          'A green valley below rugged grey peaks and white clouds.',
          'Une vallée verte au pied de sommets gris escarpés et de nuages blancs.',
        ],
        nevache,
        '2018-08',
      ),
    ],
  },
  {
    id: 'aquarium',
    title: { en: 'Blue rooms', fr: 'Salles bleues' },
    place: { en: aquarium[0], fr: aquarium[1] },
    intro: {
      en: 'An afternoon behind glass: drifting jellyfish, anemones, fish in borrowed light.',
      fr: 'Un après-midi derrière la vitre : méduses à la dérive, anémones, poissons dans une lumière d’emprunt.',
    },
    photos: [
      p(
        'jellyfish',
        ['Comb jellies glowing in deep blue water.', 'Des cténophores lumineux dans une eau bleu profond.'],
        laRochelle,
        '2020-07',
      ),
      p(
        'aquarium-red-fish',
        ['Two red fish swimming above coral.', 'Deux poissons rouges nageant au-dessus du corail.'],
        laRochelle,
        '2020-07',
      ),
      p(
        'anemone',
        ['Purple sea anemone tentacles in close-up.', 'Gros plan sur les tentacules violets d’une anémone de mer.'],
        laRochelle,
        '2020-07',
      ),
      p(
        'aquarium-spotted-fish',
        [
          'A spotted fish swimming just below the surface, in pale blue water.',
          'Un poisson tacheté nageant juste sous la surface, dans une eau bleu pâle.',
        ],
        laRochelle,
        '2020-07',
      ),
      p(
        'aquarium-pink-jellyfish',
        [
          'A pink jellyfish trailing long tentacles in electric blue light.',
          'Une méduse rose aux longs filaments, dans une lumière bleu électrique.',
        ],
        laRochelle,
        '2020-07',
      ),
    ],
  },
  {
    id: 'skate',
    title: { en: 'Skatepark', fr: 'Skatepark' },
    place: { en: skatepark[0], fr: skatepark[1] },
    intro: {
      en: 'Summer sessions on concrete: ledges, grinds and a few seconds in the air.',
      fr: 'Des sessions d’été sur le béton : rebords, grinds et quelques secondes en l’air.',
    },
    photos: [
      p(
        'skate-ledge-slide',
        [
          'A skateboarder in a white T-shirt sliding along a brick ledge.',
          'Un skateur en t-shirt blanc glissant le long d’un rebord en briques.',
        ],
        skatepark,
        '2018-06',
      ),
      p(
        'skate-ollie',
        ['A skateboarder leaping off a concrete ledge, arms spread.', 'Un skateur sautant d’un rebord en béton, bras écartés.'],
        skatepark,
        '2018-06',
      ),
      p(
        'skate-red-shirt',
        ['A skateboarder in a red T-shirt grinding along a ledge.', 'Un skateur en t-shirt rouge en grind sur un rebord.'],
        skatepark,
        '2018-06',
      ),
      p(
        'skate-balance',
        ['A skateboarder balancing on the edge of a ledge.', 'Un skateur en équilibre sur le bord d’un rebord.'],
        skatepark,
        '2018-06',
      ),
      p(
        'skate-airborne',
        [
          'A skateboarder in mid-air above his board, seen from below against the sky.',
          'Un skateur en l’air au-dessus de sa planche, vu d’en bas sur fond de ciel.',
        ],
        skatepark,
        '2018-07',
      ),
    ],
  },
]

export const allPhotos: Photo[] = photoSeries.flatMap((series) => series.photos)

/** A short, hand-picked selection for the home page. */
export const featuredPhotoIds = [
  'tokyo-skytree',
  'paleo-gallery',
  'malta-balconies',
  'kyoto-pagoda-wires',
  'jellyfish',
  'nevache-lake',
] as const

/** The portrait shown in the About page: Cyndel, in silhouette, in front of an immersive artwork. */
export const portrait = {
  id: 'portrait',
  alt: {
    en: 'Cyndel Herolt in silhouette, standing in front of a large, colourful immersive artwork.',
    fr: 'Cyndel Herolt en silhouette, debout devant une grande œuvre immersive colorée.',
  },
}
