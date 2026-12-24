import type { Locale } from '@/lib/locale'

type Item = { title: string; body: string }

type ProductContent = {
  meta: { title: string; description: string; imageAlt: string }
  otherLanguage: { locale: Locale; label: string }
  eyebrow: string
  heading: string
  intro: string
  introScore: string
  download: { heading: string; appStore: string; playStore: string }
  steps: { heading: string; items: Item[] }
  features: Item[]
  featuresHeading: string
  players: { heading: string; items: Item[] }
  useCases: { heading: string; items: string[] }
  faqs: { question: string; answer: string }[]
  faqHeading: string
  cta: { heading: string; body: string }
  resources: { label: string; support: string; privacy: string }
}

const fr: ProductContent = {
  meta: {
    title: 'Choose Your Team : équipes au hasard, sans écrire les prénoms',
    description:
      'Chacun pose un doigt, l’app tire les équipes au sort et dit qui commence. Puis comptez les points. Gratuit sur iPhone et Android, hors ligne, sans pub.',
    imageAlt:
      'Choose Your Team : des équipes au hasard, gratuitement sur iPhone et Android',
  },
  otherLanguage: { locale: 'en', label: 'English' },
  eyebrow: 'Choose Your Team · iPhone et Android',
  heading: 'Des équipes au hasard, sans écrire les prénoms',
  intro:
    'Posez le téléphone sur la table et mettez chacun un doigt sur l’écran. Choose Your Team tire les équipes au sort en quelques secondes et désigne qui commence.',
  introScore:
    'Ensuite, comptez les points dans la même app. C’est gratuit, sans publicité et sans compte.',
  download: {
    heading: 'Télécharger',
    appStore: 'Télécharger dans l’App Store',
    playStore: 'Télécharger sur Google Play',
  },
  steps: {
    heading: 'Comment ça marche',
    items: [
      {
        title: 'Choisissez 2 à 5 équipes',
        body: 'Aucun prénom à saisir. Sur iPhone, à plus de cinq, indiquez aussi le nombre de joueurs.',
      },
      {
        title: 'Posez un doigt chacun',
        body: 'Un doigt, c’est un joueur. Gardez-le sur l’écran pendant le compte à rebours, environ trois secondes.',
      },
      {
        title: 'Découvrez les équipes',
        body: 'Chaque doigt reçoit une couleur et un numéro. Les équipes ont le même nombre de joueurs, à un près si le compte n’est pas rond.',
      },
    ],
  },
  featuresHeading: 'Ce que fait l’app',
  features: [
    {
      title: 'Qui commence ?',
      body: 'Quand tout le monde joue en une seule manche, une couronne se pose sur la personne qui commence.',
    },
    {
      title: 'Compteur de points',
      body: 'Après le tirage, ouvrez le compteur avec vos équipes. Vous pouvez aussi l’utiliser seul, avec jusqu’à 12 joueurs.',
    },
    {
      title: 'Historique et classement',
      body: 'Les parties terminées restent sur votre téléphone. Si vous donnez un nom aux joueurs, le classement montre qui gagne le plus souvent.',
    },
    {
      title: 'Partage par QR code',
      body: 'Affichez le QR code d’une partie et un autre téléphone équipé de l’app la récupère. Les très longues parties passent par un fichier.',
    },
    {
      title: 'Trois thèmes',
      body: 'Coral Sky, Desert Lagoon et Neon Arena ont chacun leurs couleurs, leurs formes et leurs sons.',
    },
    {
      title: 'Gratuit et hors ligne',
      body: 'Pas de publicité, pas de compte à créer. Une fois l’app installée, le tirage et les scores marchent sans réseau.',
    },
  ],
  players: {
    heading: 'Combien de joueurs ?',
    items: [
      {
        title: 'iPhone, jusqu’à 5',
        body: 'Tout le monde pose son doigt en même temps. L’iPhone ne suit pas plus de cinq doigts à la fois.',
      },
      {
        title: 'iPhone, de 6 à 10',
        body: 'Indiquez le nombre de joueurs. Les cinq premiers passent, puis les autres, et les équipes sont équilibrées sur l’ensemble.',
      },
      {
        title: 'Android',
        body: 'Tout le monde joue en une seule manche. Le maximum dépend du nombre de doigts que l’écran de votre téléphone sait suivre.',
      },
    ],
  },
  useCases: {
    heading: 'Pour quels jeux',
    items: [
      'Baby-foot',
      'Padel et tennis en double',
      'Billard',
      'Fléchettes',
      'Pétanque',
      'Ping-pong',
      'Jeux de société',
      'Foot à 5',
    ],
  },
  faqHeading: 'Questions fréquentes',
  faqs: [
    {
      question: 'Comment faire des équipes au hasard sans écrire les prénoms ?',
      answer:
        'Ouvrez l’app, choisissez le nombre d’équipes et posez chacun un doigt sur l’écran. Au bout de quelques secondes, chaque doigt prend la couleur et le numéro de son équipe.',
    },
    {
      question:
        'On est quatre pour un baby-foot ou un padel. Comment tirer les paires ?',
      answer:
        'Laissez le réglage sur 2 équipes et posez vos quatre doigts. L’app forme deux paires au hasard. Pour la revanche, refaites un tirage et les paires peuvent changer.',
    },
    {
      question: 'On est huit avec un seul téléphone. Ça marche ?',
      answer:
        'Oui sur iPhone : indiquez 8 joueurs, cinq personnes posent leur doigt, puis les trois autres. Avec 2 équipes, vous obtenez deux équipes de quatre. Sur Android, les huit posent leur doigt en même temps, à condition que l’écran sache suivre huit doigts.',
    },
    {
      question: 'Peut-on poser plus de 5 doigts sur un iPhone ?',
      answer:
        'Non, l’iPhone suit cinq doigts à la fois. De 6 à 10 joueurs, l’app fait donc le tirage en deux manches. Au-delà de 10 joueurs, elle ne convient pas sur iPhone.',
    },
    {
      question: 'L’app peut-elle choisir qui commence ?',
      answer:
        'Oui. Après la révélation, une couronne désigne la personne qui commence, au hasard. Cela marche quand tout le monde joue en une seule manche, donc jusqu’à 5 joueurs sur iPhone. La couronne n’apparaît pas dans un tirage en deux manches.',
    },
    {
      question: 'Est-ce que l’app marche hors ligne ?',
      answer:
        'Oui. Une fois l’app installée, le tirage, le compteur de points, l’historique et le partage par QR code marchent sans connexion.',
    },
    {
      question: 'Est-ce vraiment gratuit ?',
      answer:
        'Oui, sur iPhone et sur Android. Il n’y a ni publicité ni compte à créer.',
    },
    {
      question: 'Quelle différence avec Chwazi ou Chooser! ?',
      answer:
        'Ces apps savent aussi former des équipes avec les doigts. Choose Your Team réunit le tirage et le score : une fois les équipes tirées, vous comptez les points au même endroit et vous gardez l’historique. Tout est gratuit, sans publicité, sans compte et sans prénom à saisir pour le tirage.',
    },
  ],
  cta: {
    heading: 'Posez vos doigts, le hasard fait le reste.',
    body: 'Choose Your Team est gratuit sur iPhone et Android.',
  },
  resources: {
    label: 'Ressources Choose Your Team',
    support: 'Aide (en anglais)',
    privacy: 'Confidentialité (en anglais)',
  },
}

const en: ProductContent = {
  meta: {
    title: 'Choose Your Team: random team picker, no names to type',
    description:
      'Everyone puts a finger down, the app draws random teams and picks who goes first. Then keep score. Free on iPhone and Android, offline, no ads.',
    imageAlt: 'Choose Your Team: random teams, free on iPhone and Android',
  },
  otherLanguage: { locale: 'fr', label: 'Français' },
  eyebrow: 'Choose Your Team · iPhone and Android',
  heading: 'Random teams, with no names to type',
  intro:
    'Lay the phone on the table and have everyone put a finger on the screen. Choose Your Team draws the teams in a few seconds and picks who goes first.',
  introScore:
    'Then keep score in the same app. It’s free, with no ads and no account.',
  download: {
    heading: 'Download',
    appStore: 'Download on the App Store',
    playStore: 'Get it on Google Play',
  },
  steps: {
    heading: 'How it works',
    items: [
      {
        title: 'Choose 2 to 5 teams',
        body: 'There are no names to enter. On iPhone, with more than five people, set the number of players too.',
      },
      {
        title: 'Put one finger down each',
        body: 'One finger is one player. Keep it on the screen during the countdown, about three seconds.',
      },
      {
        title: 'See your teams',
        body: 'Each finger gets a color and a number. Teams are the same size, give or take one player when the numbers don’t divide evenly.',
      },
    ],
  },
  featuresHeading: 'What the app does',
  features: [
    {
      title: 'Who goes first?',
      body: 'When everyone plays in a single round, a crown lands on the person who starts.',
    },
    {
      title: 'Score counter',
      body: 'After the draw, open the counter with your teams. You can also use it on its own, with up to 12 players.',
    },
    {
      title: 'History and leaderboard',
      body: 'Finished games stay on your phone. If you name the players, the leaderboard shows who wins most often.',
    },
    {
      title: 'QR code sharing',
      body: 'Show a game’s QR code and another phone with the app can pick it up. Very long games are shared as a file instead.',
    },
    {
      title: 'Three themes',
      body: 'Coral Sky, Desert Lagoon and Neon Arena each have their own colors, shapes and sounds.',
    },
    {
      title: 'Free and offline',
      body: 'No ads and no account to create. Once the app is installed, the draw and the scores work without a connection.',
    },
  ],
  players: {
    heading: 'How many players?',
    items: [
      {
        title: 'iPhone, up to 5',
        body: 'Everyone puts a finger down at the same time. An iPhone can’t follow more than five fingers at once.',
      },
      {
        title: 'iPhone, 6 to 10',
        body: 'Set the number of players. The first five go, then the others, and teams are balanced across the whole group.',
      },
      {
        title: 'Android',
        body: 'Everyone plays in a single round. The maximum depends on how many fingers your phone’s screen can follow.',
      },
    ],
  },
  useCases: {
    heading: 'Good for',
    items: [
      'Foosball',
      'Padel and tennis doubles',
      'Pool',
      'Darts',
      'Pétanque',
      'Table tennis',
      'Board games',
      'Five-a-side',
    ],
  },
  faqHeading: 'Questions',
  faqs: [
    {
      question: 'How do I make random teams without typing names?',
      answer:
        'Open the app, choose the number of teams and have everyone put a finger on the screen. After a few seconds, each finger takes the color and number of its team.',
    },
    {
      question:
        'There are four of us for foosball or padel. How do we draw pairs?',
      answer:
        'Leave the setting on 2 teams and put your four fingers down. The app makes two random pairs. For the rematch, draw again and the pairs may change.',
    },
    {
      question: 'There are eight of us and one phone. Does it work?',
      answer:
        'Yes on iPhone: set 8 players, five people put a finger down, then the other three. With 2 teams, you get two teams of four. On Android, all eight put a finger down together, as long as the screen can follow eight fingers.',
    },
    {
      question: 'Can an iPhone detect more than 5 fingers?',
      answer:
        'No, an iPhone follows five fingers at a time. For 6 to 10 players, the app runs the draw in two rounds. With more than 10 players, it isn’t suitable on iPhone.',
    },
    {
      question: 'Can the app pick who goes first?',
      answer:
        'Yes. After the reveal, a crown lands at random on the person who starts. This works when everyone plays in a single round, so up to 5 players on iPhone. The crown doesn’t appear in a two-round draw.',
    },
    {
      question: 'Does it work offline?',
      answer:
        'Yes. Once the app is installed, the draw, the score counter, the history and QR code sharing work without a connection.',
    },
    {
      question: 'Is it really free?',
      answer:
        'Yes, on both iPhone and Android. There are no ads and no account to create.',
    },
    {
      question: 'How is it different from Chwazi or Chooser!?',
      answer:
        'Those apps can make teams from fingers too. Choose Your Team puts the draw and the score together: once the teams are drawn, you keep score in the same place and the game stays in your history. It’s all free, with no ads, no account and no names to type for the draw.',
    },
  ],
  cta: {
    heading: 'Put your fingers down and let chance decide.',
    body: 'Choose Your Team is free on iPhone and Android.',
  },
  resources: {
    label: 'Choose Your Team resources',
    support: 'Support',
    privacy: 'Privacy Policy',
  },
}

export const content: Record<Locale, ProductContent> = { fr, en }
