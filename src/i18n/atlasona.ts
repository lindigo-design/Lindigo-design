/**
 * Тексти сторінки кейса Atlasona (/realisations/atlasona/) трьома мовами — шаблон src/components/case/atlasona/.
 * Англійська — з кейса на Behance (Figma «Atlasona», сторінка behance), французька й українська — переклад.
 * Інтерфейс на екранах лишається англійським (він у картинках).
 *
 * Розмітка в рядках (перетворює rich() у src/components/case/atlasona/rich.ts):
 *   [[v:текст]] — лаймовий (volt), [[i:текст]] — фіолетовий, [[p:текст]] — рожевий,
 *   [[e:текст]] — синій (electric), [[c:текст]] — кораловий, [[w:текст]] — білий жирніший (у сірому абзаці).
 * Нерозривні пробіли (французька типографіка, останнє слово абзацу, перед тире) ставить rich() сам.
 */
import type { Locale } from './ui';

type Card = { title: string; text: string };
type Quote = { text: string; name: string; tone: 'violet' | 'dark' | 'volt' };

export interface AtlasonaText {
  intro: { title: [string, string]; lead: string; pill: string; overlay: string; altPhones: string; altStreet: string };
  atlas: { label: string; title: [string, string]; text: string; pills: [string, string, string]; alt: string };
  timeline: { label: string; title: [string, string]; stages: { name: string; tags: string[]; accent: number }[] };
  about: {
    label: string;
    title: [string, string];
    cards: [Card, Card, Card];
    facts: { label: string; value: string }[];
    altOwl: string;
    altPhone: string;
  };
  problem: { label: string; title: [string, string]; cards: [Card, Card, Card] };
  voices: { title: string; quotes: Quote[] };
  feeling: { chips: [Card, Card]; title: [string, string]; alt: string };
  persona: {
    label: string;
    title: string;
    goal: { title: string; items: string[] };
    frustrations: { title: string; items: string[] };
    motivation: { title: string; quote: [string, string]; note: string };
    name: string;
    meta: string;
    alt: string;
    others: { name: string; meta: string }[];
  };
  wireframes: { label: string; title: [string, string]; lines: [string, string, string]; alt: string };
  showcaseAlt: string;
  system: { typography: string; atelier: string; gothic: string; weights: [string, string, string, string]; colour: string; pause: string; play: string };
  night: { label: string; title: [string, string]; text: string; alt: string };
  screens: { label: string; title: [string, string]; items: (Card & { alt: string })[] };
  onboarding: { label: string; title: [string, string]; text: string; altPhoto: string; altScreens: string };
  main: { label: string; title: [string, string]; lines: [string, string, string]; alts: string[] };
  together: {
    plan: { label: string; title: string; text: string; alt: string };
    after: { label: string; title: [string, string]; text: string; alt: string };
  };
  makers: { label: string; title: [string, string]; text: string; alt: string; altScreens: string };
  summary: {
    label: string;
    title: string;
    text: string;
    stats: { value: string; text: string }[];
    note: string;
    altOwl: string;
    altPhones: string;
  };
}

const en: AtlasonaText = {
  intro: {
    title: ['Make today', 'worth remembering'],
    lead: '[[p:Atlasona]] is an experience marketplace {owl} that starts with [[v:how you feel]]. We designed {pill} [[e:every question]], [[p:every reason]], [[c:every reminder]]. We help you spend it well.',
    pill: 'your companion',
    overlay: 'The best of your city never makes the big listings. Atlasona is where it lives.',
    altPhones: 'Atlasona onboarding screens on four phones',
    altStreet: 'A young woman smiles at her phone on an evening street; an Atlasona notification says a pottery wheel just freed up',
  },
  atlas: {
    label: 'Meet Atlas',
    title: ['Not a search bar.', 'A companion.'],
    text: 'Atlas starts with a feeling, not a filter. It asks one good question, remembers what mattered, and explains every pick - “because you loved the ceramics workshop”, never “trending now”.',
    pills: ['Conversation-first', 'Picks with reasons', 'Honest memory'],
    alt: 'Atlas, the owl companion with a backpack and a compass, giving a thumbs up',
  },
  timeline: {
    label: 'Project timeline',
    title: ['From a feeling', 'to [[v:a working system]]'],
    stages: [
      { name: 'Research', tags: ['Desk research', 'Functional analysis', 'Problem framing', 'User interviews'], accent: 2 },
      { name: 'Structure', tags: ['App map', 'Task flows', 'Lo-fi wireframes', 'Clickable prototype'], accent: 2 },
      { name: 'Design', tags: ['Art direction', 'UI kit + tokens', 'Conversational UX', '60+ hi-fi screens'], accent: 2 },
    ],
  },
  about: {
    label: 'About the project',
    title: ['An app for evenings', 'worth remembering.'],
    cards: [
      {
        title: 'The idea',
        text: 'A marketplace for local experiences - pottery wheels, sunrise walks, six-seat dinners - with Atlas: a companion that starts from how you feel, not what you search.',
      },
      {
        title: 'The audience',
        text: 'One marketplace, two sides: people who want a better evening - and the local makers who create them. You’ll meet both later in the case.',
      },
      {
        title: 'The context',
        text: 'Discovery apps optimize for scrolling. Small makers stay invisible next to big venues. Free evenings slip away on the couch.',
      },
    ],
    facts: [
      { label: 'Role', value: 'End-to-end product designer' },
      { label: 'Tools', value: 'Figma · FigJam · AI workflows' },
      { label: 'Year', value: '2026' },
    ],
    altOwl: 'Atlas the owl spreading its wings',
    altPhone: 'The Atlasona app icon on a phone home screen',
  },
  problem: {
    label: 'The problem',
    title: ['Free time slips away', 'unnoticed.'],
    cards: [
      { title: 'Endless feeds', text: 'Discovery apps optimize for scrolling, not for going. Curiosity gets spent on the couch.' },
      { title: 'Filter interrogation', text: '“Category? Date? Price?” - but people rarely know what they want. They know how they feel.' },
      { title: 'Hidden gems stay hidden', text: 'The best of the city - six-seat workshops, sunrise walks - never wins an algorithm built on volume.' },
    ],
  },
  voices: {
    title: 'Sounds familiar?',
    quotes: [
      { text: 'I scroll for 40 minutes - and we end up at the same three bars again.', name: 'Léa, 24, Paris', tone: 'violet' },
      { text: 'Instagram shows me ads. The good stuff in my city stays hidden.', name: 'Marco, 27, Milan', tone: 'dark' },
      { text: 'Big venues are everywhere. The tiny pottery studio? I found it by accident.', name: 'Sofia, 25, Porto', tone: 'dark' },
      { text: 'Planning one evening for four friends takes forty messages and zero decisions.', name: 'Tom, 29, Berlin', tone: 'violet' },
      { text: 'I keep saving places. I have visited maybe two of them.', name: 'Nina, 22, Vienna', tone: 'dark' },
      { text: 'I do not want more options. I want one good answer for tonight.', name: 'David, 28, Amsterdam', tone: 'volt' },
      { text: 'A good evening should not feel like a research project.', name: 'Camille, 26', tone: 'violet' },
      { text: 'By the time I hear about something good, the tickets are gone.', name: 'Anna, 23, Kraków', tone: 'dark' },
      { text: 'I run candle workshops. People love them - they just never find me.', name: 'Marta, 31, workshop host', tone: 'dark' },
    ],
  },
  feeling: {
    chips: [
      { title: 'Mood check-in', text: 'Learn · try something new' },
      { title: 'Tonight', text: '3 picks ready · golden hour 20:10' },
    ],
    title: ['Every evening starts with [[v:one question.]]', 'Not a feed. Not a filter. A feeling.'],
    alt: 'A hand holds a phone on an evening street; the Atlasona home screen asks Camille how she would like to spend her evening',
  },
  persona: {
    label: 'User persona',
    title: 'Meet Camille',
    goal: {
      title: 'Goal',
      items: ['An evening that feels chosen - not scrolled.', 'Booking in minutes, price with no surprises.', 'Keeping the moments that were worth it.'],
    },
    frustrations: {
      title: 'Frustrations',
      items: ['40 minutes of scrolling - still no plan.', 'Group chats that never reach a decision.', 'The best places she hears about too late.'],
    },
    motivation: {
      title: 'Motivation',
      quote: ['“I don’t know what I want.', 'I just don’t want to stay home.”'],
      note: 'Where every good Atlasona story starts.',
    },
    name: 'Camille Moreau',
    meta: '29 · Lyon · local explorer',
    alt: 'Portrait of Camille, a smiling young woman with dark curly hair, on an evening street',
    others: [
      { name: 'Tomás Ribeiro', meta: '34 · digital nomad - new city, three free evenings' },
      { name: 'Élodie Berger', meta: '41 · ceramicist - the maker side of the marketplace' },
    ],
  },
  wireframes: {
    label: 'Wireframes',
    title: ['Turning [[v:curiosity]]', 'into a clear journey.'],
    lines: ['The wireframes became the foundation', 'for how [[v:Atlasona]] thinks and responds -', '[[v:discover, understand, decide, book, experience, remember.]]'],
    alt: 'Lo-fi wireframes of Atlasona: onboarding, home, picks, experience details, booking, plans and memories',
  },
  showcaseAlt: 'Three Atlasona screens on phones: My plans, Léa voted and Plan with Léa',
  system: {
    typography: 'Typography',
    atelier: 'display - the brand’s handwriting',
    gothic: 'headings - loud, geometric, uppercase',
    weights: ['Regular', 'Medium', 'Semibold', 'Extrabold'],
    colour: 'Colour',
    pause: 'Pause colours',
    play: 'Play colours',
  },
  night: {
    label: 'Designed for after dark',
    title: ['Built for', '[[v:night light]]'],
    text: '[[w:Deep plum instead]] of white glare - comfortable on a street at 21:00. [[w:Volt accents work]] like neon signs: they point only to what matters. [[w:One hand, one glance, one tap.]]',
    alt: 'Close-up of the “For your evening” screen with Atlas’s pick: a photography walk at golden hour',
  },
  screens: {
    label: 'UI design',
    title: ['[[v:A simple start]]', 'to a better evening.'],
    items: [
      {
        title: 'Get started',
        text: 'The door into Atlasona: one screen, one promise, one button. Log in and sign-up stay short - the real questions come later, in a friendly form.',
        alt: 'Atlasona splash screen with the owl logo and the line “Make today worth remembering”',
      },
      {
        title: 'Log in',
        text: 'One field, one tap, and you’re back. Apple and Google sign-in for those who hate passwords.',
        alt: 'The Welcome back screen: email, password, and sign-in with Apple or Google',
      },
      {
        title: 'Create account',
        text: 'A short form with live password hints and no surprises. The privacy promise is part of the flow, not a link in the footer.',
        alt: 'The Create your account form with live password hints and the privacy promise',
      },
    ],
  },
  onboarding: {
    label: 'Onboarding',
    title: ['From hello', '[[v:to first picks]]'],
    text: '[[w:Every ask explains itself.]] [[v:Interests, budget, location]] - each question shows what the user gets for answering, and each has a way out: [[w:skip, browse first]], “I’ll type my area”. [[w:Atlas states]] what it remembers and where to edit it - trust is part of the flow, not a settings page.',
    altPhoto: 'Hands holding a phone with the onboarding screen “Your city is deeper than you think”',
    altScreens: 'Five onboarding screens over an evening city: interests, evenings, budget, location and a book-in-two-taps promise',
  },
  main: {
    label: 'Main screen',
    title: ['[[v:One good answer]]', 'instead of a feed.'],
    lines: ['One greeting, one question, three picks.', 'No endless scroll to fight -', '[[v:the screen ends where the decision begins.]]'],
    alts: [
      'Home screen: “Good evening, Camille” and four moods - Relax, Connect, Learn, Move',
      'Choosing the kind of new: hands-on craft, behind a camera, in the kitchen, city and culture',
      'For your evening: Atlas’s pick and two more options with reasons',
      'Experience details: photography walk at golden hour, host, price and reviews',
      'Booking confirmation: the plan, Apple Pay and free cancellation',
      'You’re in: the ticket and Atlas’s tip for the evening',
    ],
  },
  together: {
    plan: {
      label: 'Co-planning',
      title: 'Plan it [[v:together]]',
      text: 'Send three picks, both vote, book for two. The friend votes in a browser - no app needed. Split payment built in.',
      alt: 'Two co-planning screens: Plan with Léa and Léa voted, with a booking for two',
    },
    after: {
      label: 'After the evening',
      title: ['[[v:What stays]]', 'after the evening.'],
      text: 'Every evening becomes a memory: a photo, a few words, a stamp in the craft passport. Atlas remembers what you loved - and you can see, edit or delete everything it keeps.',
      alt: 'Three screens: Your memories, the profile with what Atlas remembers, and the map of experiences',
    },
  },
  makers: {
    label: 'Designed for after dark',
    title: ['Built for the', '[[v:makers too]]'],
    text: '[[w:Atlasona]] is built for small local makers - pottery studios, photo walks, supper clubs. [[w:Every host gets honest math (9% fee, no add-ons),]] a fair start instead of a bottom-of-feed burial, one inbox for all bookings - and a share kit that turns their own poster into new guests.',
    alt: 'The listing preview for makers: “Pottery for absolute beginners” as the right guest will see it',
    altScreens: 'Maker screens over a pottery studio: dashboard, price and capacity, schedule, cover and a new experience',
  },
  summary: {
    label: 'Result',
    title: 'From a feeling to a booked evening',
    text: 'Atlasona connects both sides of a local marketplace: people who want a better evening and the makers who create it. Atlas starts from a feeling, explains every pick and remembers only what the person allows. Behind the case are research, structure and a full design system - from wireframes to a clickable prototype.',
    stats: [
      { value: '60+', text: 'hi-fi screens' },
      { value: '3', text: 'picks instead of an endless feed' },
      { value: '9 %', text: 'honest host fee, no add-ons' },
      { value: '2', text: 'sides of the marketplace: guests and makers' },
    ],
    note: 'Atlasona is an educational project. Names, places and prices in the interface are illustrative.',
    altOwl: 'Atlas the owl giving a thumbs up',
    altPhones: 'The Craft passport and “How was the photography walk?” screens',
  },
};

const fr: AtlasonaText = {
  intro: {
    title: ['Faites d’aujourd’hui', 'un souvenir'],
    lead: '[[p:Atlasona]] est une marketplace d’expériences {owl} qui part de [[v:ce que vous ressentez]]. Nous avons conçu {pill} [[e:chaque question]], [[p:chaque raison]], [[c:chaque rappel]]. Et nous vous aidons à en profiter.',
    pill: 'votre compagnon',
    overlay: 'Le meilleur de votre ville n’apparaît jamais dans les grands classements. Il vit sur Atlasona.',
    altPhones: 'Écrans d’onboarding d’Atlasona sur quatre téléphones',
    altStreet: 'Une jeune femme sourit à son téléphone dans une rue le soir ; une notification Atlasona annonce qu’un tour de potier vient de se libérer',
  },
  atlas: {
    label: 'Voici Atlas',
    title: ['Pas une barre de recherche.', 'Un compagnon.'],
    text: 'Atlas part d’une émotion, pas d’un filtre. Il pose une bonne question, retient ce qui a compté et explique chaque suggestion - « parce que vous avez adoré l’atelier de céramique », jamais « tendance du moment ».',
    pills: ['La conversation d’abord', 'Des choix argumentés', 'Une mémoire honnête'],
    alt: 'Atlas, le hibou compagnon avec un sac à dos et une boussole, lève le pouce',
  },
  timeline: {
    label: 'Étapes du projet',
    title: ['D’une émotion', 'à [[v:un système qui fonctionne]]'],
    stages: [
      { name: 'Recherche', tags: ['Recherche documentaire', 'Analyse fonctionnelle', 'Formulation du problème', 'Entretiens utilisateurs'], accent: 2 },
      { name: 'Structure', tags: ['Carte de l’app', 'Parcours utilisateurs', 'Wireframes basse fidélité', 'Prototype cliquable'], accent: 2 },
      { name: 'Design', tags: ['Direction artistique', 'Kit UI + tokens', 'UX conversationnelle', '60+ écrans haute fidélité'], accent: 2 },
    ],
  },
  about: {
    label: 'À propos du projet',
    title: ['Une app pour des soirées', 'dont on se souvient.'],
    cards: [
      {
        title: 'L’idée',
        text: 'Une marketplace d’expériences locales - tour de potier, balades au lever du soleil, dîners à six couverts - avec Atlas, un compagnon qui part de ce que vous ressentez, pas de ce que vous cherchez.',
      },
      {
        title: 'Le public',
        text: 'Une marketplace, deux côtés : ceux qui veulent une meilleure soirée - et les créateurs locaux qui la rendent possible. Vous les rencontrerez tous les deux plus loin.',
      },
      {
        title: 'Le contexte',
        text: 'Les apps de découverte sont faites pour scroller. Les petits créateurs restent invisibles face aux grandes salles. Les soirées libres se perdent sur le canapé.',
      },
    ],
    facts: [
      { label: 'Rôle', value: 'Product design de bout en bout' },
      { label: 'Outils', value: 'Figma · FigJam · workflows IA' },
      { label: 'Année', value: '2026' },
    ],
    altOwl: 'Atlas le hibou déploie ses ailes',
    altPhone: 'L’icône de l’application Atlasona sur l’écran d’accueil d’un téléphone',
  },
  problem: {
    label: 'Le problème',
    title: ['Le temps libre file', 'sans qu’on le voie.'],
    cards: [
      { title: 'Des fils sans fin', text: 'Les apps de découverte sont faites pour scroller, pas pour sortir. La curiosité s’épuise sur le canapé.' },
      { title: 'L’interrogatoire des filtres', text: '« Catégorie ? Date ? Prix ? » - mais on sait rarement ce qu’on veut. On sait ce qu’on ressent.' },
      {
        title: 'Les pépites restent cachées',
        text: 'Le meilleur de la ville - ateliers de six places, balades au lever du soleil - ne gagne jamais face à un algorithme fondé sur le volume.',
      },
    ],
  },
  voices: {
    title: 'Ça vous parle ?',
    quotes: [
      { text: 'Je scrolle pendant 40 minutes - et on finit dans les trois mêmes bars.', name: 'Léa, 24 ans, Paris', tone: 'violet' },
      { text: 'Instagram me montre des pubs. Les bonnes adresses de ma ville restent cachées.', name: 'Marco, 27 ans, Milan', tone: 'dark' },
      { text: 'Les grandes salles sont partout. Le petit atelier de poterie ? Je l’ai trouvé par hasard.', name: 'Sofia, 25 ans, Porto', tone: 'dark' },
      { text: 'Organiser une soirée à quatre, c’est quarante messages et zéro décision.', name: 'Tom, 29 ans, Berlin', tone: 'violet' },
      { text: 'J’enregistre des adresses sans arrêt. J’en ai visité peut-être deux.', name: 'Nina, 22 ans, Vienne', tone: 'dark' },
      { text: 'Je ne veux pas plus d’options. Je veux une bonne réponse pour ce soir.', name: 'David, 28 ans, Amsterdam', tone: 'volt' },
      { text: 'Une bonne soirée ne devrait pas ressembler à un projet de recherche.', name: 'Camille, 26 ans', tone: 'violet' },
      { text: 'Le temps que j’entende parler d’un bon plan, il n’y a plus de billets.', name: 'Anna, 23 ans, Cracovie', tone: 'dark' },
      { text: 'J’anime des ateliers de bougies. Les gens adorent - ils ne me trouvent juste jamais.', name: 'Marta, 31 ans, animatrice d’ateliers', tone: 'dark' },
    ],
  },
  feeling: {
    chips: [
      { title: 'Humeur du jour', text: 'Apprendre · essayer du nouveau' },
      { title: 'Ce soir', text: '3 suggestions prêtes · heure dorée à 20 h 10' },
    ],
    title: ['Chaque soirée commence par [[v:une question.]]', 'Pas un fil. Pas un filtre. Une émotion.'],
    alt: 'Une main tient un téléphone dans une rue le soir ; l’écran d’accueil d’Atlasona demande à Camille comment elle veut passer sa soirée',
  },
  persona: {
    label: 'Persona',
    title: 'Voici Camille',
    goal: {
      title: 'Objectif',
      items: ['Une soirée choisie - pas scrollée.', 'Réserver en quelques minutes, sans surprise sur le prix.', 'Garder les moments qui en valaient la peine.'],
    },
    frustrations: {
      title: 'Frustrations',
      items: ['40 minutes de scroll - et toujours pas de plan.', 'Des discussions de groupe qui n’aboutissent jamais.', 'Les meilleures adresses, elle les découvre trop tard.'],
    },
    motivation: {
      title: 'Motivation',
      quote: ['« Je ne sais pas ce que je veux.', 'Je ne veux juste pas rester chez moi. »'],
      note: 'C’est là que commence chaque belle histoire Atlasona.',
    },
    name: 'Camille Moreau',
    meta: '29 ans · Lyon · exploratrice de sa ville',
    alt: 'Portrait de Camille, une jeune femme souriante aux cheveux bruns bouclés, dans une rue le soir',
    others: [
      { name: 'Tomás Ribeiro', meta: '34 ans · nomade digital - nouvelle ville, trois soirées libres' },
      { name: 'Élodie Berger', meta: '41 ans · céramiste - le côté créateurs de la marketplace' },
    ],
  },
  wireframes: {
    label: 'Wireframes',
    title: ['Transformer la [[v:curiosité]]', 'en parcours clair.'],
    lines: [
      'Les wireframes sont devenus la base',
      'de la façon dont [[v:Atlasona]] pense et répond :',
      '[[v:découvrir, comprendre, choisir, réserver, vivre, se souvenir.]]',
    ],
    alt: 'Wireframes basse fidélité d’Atlasona : onboarding, accueil, suggestions, détails d’une expérience, réservation, plans et souvenirs',
  },
  showcaseAlt: 'Trois écrans Atlasona sur téléphone : My plans, Léa voted et Plan with Léa',
  system: {
    typography: 'Typographie',
    atelier: 'display - l’écriture de la marque',
    gothic: 'titres - affirmés, géométriques, en capitales',
    weights: ['Regular', 'Medium', 'Semibold', 'Extrabold'],
    colour: 'Couleurs',
    pause: 'Mettre les couleurs en pause',
    play: 'Relancer les couleurs',
  },
  night: {
    label: 'Pensé pour la nuit',
    title: ['Conçu pour', '[[v:la lumière du soir]]'],
    text: '[[w:Un prune profond plutôt qu’un blanc éblouissant]] - confortable dans la rue à 21 h. [[w:Les accents volt agissent]] comme des enseignes au néon : ils ne montrent que l’essentiel. [[w:Une main, un regard, un geste.]]',
    alt: 'Gros plan sur l’écran « For your evening » avec le choix d’Atlas : une balade photo à l’heure dorée',
  },
  screens: {
    label: 'Design UI',
    title: ['[[v:Un départ simple]]', 'vers une meilleure soirée.'],
    items: [
      {
        title: 'Commencer',
        text: 'La porte d’entrée d’Atlasona : un écran, une promesse, un bouton. Connexion et inscription restent courtes - les vraies questions arrivent plus tard, avec bienveillance.',
        alt: 'Écran de démarrage d’Atlasona avec le logo hibou et la phrase « Make today worth remembering »',
      },
      {
        title: 'Connexion',
        text: 'Un champ, un geste, et vous revoilà. Connexion avec Apple ou Google pour ceux qui détestent les mots de passe.',
        alt: 'L’écran Welcome back : e-mail, mot de passe et connexion avec Apple ou Google',
      },
      {
        title: 'Créer un compte',
        text: 'Un formulaire court, des conseils en direct pour le mot de passe et aucune surprise. La promesse de confidentialité fait partie du parcours, pas d’un lien en bas de page.',
        alt: 'Le formulaire Create your account avec les conseils en direct pour le mot de passe et la promesse de confidentialité',
      },
    ],
  },
  onboarding: {
    label: 'Onboarding',
    title: ['Du bonjour', '[[v:aux premières suggestions]]'],
    text: '[[w:Chaque demande s’explique.]] [[v:Centres d’intérêt, budget, localisation]] - chaque question montre ce que l’on gagne à répondre, et chacune a une porte de sortie : [[w:passer, explorer d’abord]], « je saisis mon quartier ». [[w:Atlas indique]] ce qu’il retient et où le modifier - la confiance fait partie du parcours, pas d’une page de réglages.',
    altPhoto: 'Des mains tiennent un téléphone avec l’écran d’onboarding « Your city is deeper than you think »',
    altScreens: 'Cinq écrans d’onboarding sur fond de ville le soir : centres d’intérêt, soirées, budget, localisation et réservation en deux gestes',
  },
  main: {
    label: 'Écran principal',
    title: ['[[v:Une bonne réponse]]', 'plutôt qu’un fil.'],
    lines: ['Un bonjour, une question, trois suggestions.', 'Pas de scroll sans fin à combattre -', '[[v:l’écran s’arrête là où commence la décision.]]'],
    alts: [
      'Écran d’accueil : « Good evening, Camille » et quatre humeurs - Relax, Connect, Learn, Move',
      'Choisir le genre de nouveauté : artisanat, photo, cuisine, ville et culture',
      'For your evening : le choix d’Atlas et deux autres options, chacune avec sa raison',
      'Détails d’une expérience : balade photo à l’heure dorée, hôte, prix et avis',
      'Confirmation de réservation : le programme, Apple Pay et l’annulation gratuite',
      'You’re in : le billet et le conseil d’Atlas pour la soirée',
    ],
  },
  together: {
    plan: {
      label: 'Planifier à deux',
      title: 'Planifier [[v:ensemble]]',
      text: 'Envoyez trois suggestions, votez tous les deux, réservez pour deux. L’ami vote dans son navigateur - sans application. Le paiement partagé est intégré.',
      alt: 'Deux écrans de planification à deux : Plan with Léa et Léa voted, avec une réservation pour deux',
    },
    after: {
      label: 'Après la soirée',
      title: ['[[v:Ce qui reste]]', 'après la soirée.'],
      text: 'Chaque soirée devient un souvenir : une photo, quelques mots, un tampon dans le passeport des savoir-faire. Atlas retient ce que vous avez aimé - et vous pouvez voir, modifier ou effacer tout ce qu’il garde.',
      alt: 'Trois écrans : Your memories, le profil avec ce que retient Atlas et la carte des expériences',
    },
  },
  makers: {
    label: 'Pensé pour la nuit',
    title: ['Conçu aussi', '[[v:pour les créateurs]]'],
    text: '[[w:Atlasona]] est pensée pour les petits créateurs locaux - ateliers de poterie, balades photo, tables d’hôtes. [[w:Chaque hôte a droit à des comptes honnêtes (9 % de commission, sans frais cachés)]], à un vrai départ au lieu d’être enterré en bas du fil, à une seule messagerie pour toutes les réservations - et à un kit de partage qui transforme sa propre affiche en nouveaux clients.',
    alt: 'L’aperçu d’une annonce pour les créateurs : « Pottery for absolute beginners », tel que le verra la bonne personne',
    altScreens: 'Écrans des créateurs sur fond d’atelier de poterie : tableau de bord, prix et capacité, planning, couverture et nouvelle expérience',
  },
  summary: {
    label: 'Résultat',
    title: 'D’une émotion à une soirée réservée',
    text: 'Atlasona réunit les deux côtés d’une marketplace locale : ceux qui veulent une meilleure soirée et les créateurs qui la rendent possible. Atlas part d’une émotion, explique chaque suggestion et ne retient que ce que la personne autorise. Derrière ce cas : recherche, architecture et design system complet - des wireframes au prototype cliquable.',
    stats: [
      { value: '60+', text: 'écrans haute fidélité' },
      { value: '3', text: 'suggestions au lieu d’un fil sans fin' },
      { value: '9 %', text: 'de commission honnête pour les hôtes, sans frais cachés' },
      { value: '2', text: 'côtés de la marketplace : clients et créateurs' },
    ],
    note: 'Atlasona est un projet d’études. Les noms, lieux et prix de l’interface sont fictifs.',
    altOwl: 'Atlas le hibou lève le pouce',
    altPhones: 'Les écrans Craft passport et « How was the photography walk? »',
  },
};

const uk: AtlasonaText = {
  intro: {
    title: ['Нехай сьогодні', 'запам’ятається'],
    lead: '[[p:Atlasona]] - маркетплейс вражень {owl}, який починає з того, [[v:що ви відчуваєте]]. Ми продумали {pill} [[e:кожне питання]], [[p:кожну причину]], [[c:кожне нагадування]]. І допомагаємо провести цей день добре.',
    pill: 'ваш компаньйон',
    overlay: 'Найкраще у вашому місті ніколи не потрапляє у великі добірки. Воно живе в Atlasona.',
    altPhones: 'Екрани онбордингу Atlasona на чотирьох телефонах',
    altStreet: 'Молода жінка всміхається до телефона на вечірній вулиці; сповіщення Atlasona каже, що звільнився гончарний круг',
  },
  atlas: {
    label: 'Знайомтеся: Atlas',
    title: ['Не пошуковий рядок.', 'Компаньйон.'],
    text: 'Atlas починає з відчуття, а не з фільтра. Він ставить одне влучне питання, пам’ятає, що було важливим, і пояснює кожну пропозицію - «бо вам сподобався майстер-клас із кераміки», а не «зараз у тренді».',
    pills: ['Спершу розмова', 'Вибір з поясненням', 'Чесна пам’ять'],
    alt: 'Atlas, сова-компаньйон з рюкзаком і компасом, показує великий палець',
  },
  timeline: {
    label: 'Етапи проєкту',
    title: ['Від відчуття', 'до [[v:робочої системи]]'],
    stages: [
      { name: 'Дослідження', tags: ['Кабінетне дослідження', 'Функціональний аналіз', 'Формулювання проблеми', 'Інтерв’ю з користувачами'], accent: 2 },
      { name: 'Структура', tags: ['Карта застосунку', 'Сценарії', 'Lo-fi вайрфрейми', 'Клікабельний прототип'], accent: 2 },
      { name: 'Дизайн', tags: ['Арт-дирекшн', 'UI-кіт + токени', 'Діалоговий UX', '60+ hi-fi екранів'], accent: 2 },
    ],
  },
  about: {
    label: 'Про проєкт',
    title: ['Застосунок для вечорів,', 'які запам’ятовуються.'],
    cards: [
      {
        title: 'Ідея',
        text: 'Маркетплейс локальних вражень - гончарний круг, прогулянки на світанку, вечері на шість гостей - з Atlas: компаньйоном, який починає з того, що ви відчуваєте, а не з того, що шукаєте.',
      },
      {
        title: 'Аудиторія',
        text: 'Один маркетплейс, дві сторони: люди, які хочуть кращого вечора, - і локальні майстри, які його створюють. Далі в кейсі ви познайомитеся з обома.',
      },
      {
        title: 'Контекст',
        text: 'Застосунки для пошуку розваг оптимізовані під прокрутку. Маленькі майстри губляться поруч із великими закладами. Вільні вечори минають на дивані.',
      },
    ],
    facts: [
      { label: 'Роль', value: 'Продуктовий дизайн повного циклу' },
      { label: 'Інструменти', value: 'Figma · FigJam · AI-процеси' },
      { label: 'Рік', value: '2026' },
    ],
    altOwl: 'Сова Atlas розправляє крила',
    altPhone: 'Іконка застосунку Atlasona на головному екрані телефона',
  },
  problem: {
    label: 'Проблема',
    title: ['Вільний час спливає', 'непомітно.'],
    cards: [
      { title: 'Нескінченні стрічки', text: 'Застосунки для пошуку розваг створені для прокрутки, а не для того, щоб кудись піти. Цікавість витрачається на дивані.' },
      { title: 'Допит фільтрами', text: '«Категорія? Дата? Ціна?» - але люди рідко знають, чого хочуть. Вони знають, що відчувають.' },
      {
        title: 'Перлини лишаються схованими',
        text: 'Найкраще в місті - майстер-класи на шість місць, прогулянки на світанку - ніколи не перемагає алгоритм, побудований на обсягах.',
      },
    ],
  },
  voices: {
    title: 'Знайомо?',
    quotes: [
      { text: 'Я гортаю 40 хвилин - і ми знову опиняємося в тих самих трьох барах.', name: 'Леа, 24, Париж', tone: 'violet' },
      { text: 'Instagram показує мені рекламу. Найцікавіше в моєму місті лишається схованим.', name: 'Марко, 27, Мілан', tone: 'dark' },
      { text: 'Великі заклади всюди. А маленьку гончарну студію я знайшла випадково.', name: 'Софія, 25, Порту', tone: 'dark' },
      { text: 'Спланувати вечір на чотирьох - це сорок повідомлень і нуль рішень.', name: 'Том, 29, Берлін', tone: 'violet' },
      { text: 'Я весь час зберігаю місця. Побувала хіба що у двох.', name: 'Ніна, 22, Відень', tone: 'dark' },
      { text: 'Мені не треба більше варіантів. Мені потрібна одна добра відповідь на сьогоднішній вечір.', name: 'Давид, 28, Амстердам', tone: 'volt' },
      { text: 'Хороший вечір не має бути схожим на дослідницький проєкт.', name: 'Камілла, 26', tone: 'violet' },
      { text: 'Поки я дізнаюся про щось хороше, квитків уже немає.', name: 'Анна, 23, Краків', tone: 'dark' },
      { text: 'Я проводжу майстер-класи зі свічок. Людям подобається - от тільки мене ніхто не знаходить.', name: 'Марта, 31, ведуча майстер-класів', tone: 'dark' },
    ],
  },
  feeling: {
    chips: [
      { title: 'Настрій', text: 'Навчитися · спробувати щось нове' },
      { title: 'Сьогодні ввечері', text: '3 пропозиції готові · золота година о 20:10' },
    ],
    title: ['Кожен вечір починається з [[v:одного питання.]]', 'Не стрічка. Не фільтр. Відчуття.'],
    alt: 'Рука тримає телефон на вечірній вулиці; головний екран Atlasona питає Каміллу, як вона хоче провести вечір',
  },
  persona: {
    label: 'Персона',
    title: 'Знайомтеся: Камілла',
    goal: {
      title: 'Мета',
      items: ['Вечір, який обрали, а не прогорнули.', 'Бронювання за кілька хвилин і ціна без сюрпризів.', 'Зберегти моменти, які були того варті.'],
    },
    frustrations: {
      title: 'Що дратує',
      items: ['40 хвилин прокрутки - а плану досі немає.', 'Групові чати, де ніхто ні до чого не доходить.', 'Про найкращі місця вона дізнається запізно.'],
    },
    motivation: {
      title: 'Мотивація',
      quote: ['«Я не знаю, чого хочу.', 'Просто не хочу сидіти вдома»'],
      note: 'З цього починається кожна добра історія Atlasona.',
    },
    name: 'Камілла Моро',
    meta: '29 · Ліон · дослідниця свого міста',
    alt: 'Портрет Камілли - усміхненої молодої жінки з темним кучерявим волоссям на вечірній вулиці',
    others: [
      { name: 'Томаш Рібейру', meta: '34 · цифровий кочівник - нове місто, три вільні вечори' },
      { name: 'Елоді Берже', meta: '41 · керамістка - сторона майстрів у маркетплейсі' },
    ],
  },
  wireframes: {
    label: 'Вайрфрейми',
    title: ['Перетворюємо [[v:цікавість]]', 'на зрозумілий шлях.'],
    lines: ['Вайрфрейми стали основою того,', 'як [[v:Atlasona]] думає й відповідає:', '[[v:знайти, зрозуміти, вирішити, забронювати, пережити, запам’ятати.]]'],
    alt: 'Lo-fi вайрфрейми Atlasona: онбординг, головний екран, пропозиції, деталі враження, бронювання, плани й спогади',
  },
  showcaseAlt: 'Три екрани Atlasona на телефонах: My plans, Léa voted і Plan with Léa',
  system: {
    typography: 'Типографіка',
    atelier: 'display - почерк бренду',
    gothic: 'заголовки - гучні, геометричні, великими літерами',
    weights: ['Regular', 'Medium', 'Semibold', 'Extrabold'],
    colour: 'Колір',
    pause: 'Зупинити зміну кольорів',
    play: 'Увімкнути зміну кольорів',
  },
  night: {
    label: 'Дизайн для темряви',
    title: ['Створено для', '[[v:вечірнього світла]]'],
    text: '[[w:Глибокий сливовий замість сліпучого білого]] - комфортно на вулиці о 21:00. [[w:Акценти кольору volt працюють]] як неонові вивіски: показують лише головне. [[w:Одна рука, один погляд, один дотик.]]',
    alt: 'Великий план екрана «For your evening» з вибором Atlas: фотопрогулянка в золоту годину',
  },
  screens: {
    label: 'UI-дизайн',
    title: ['[[v:Простий початок]]', 'кращого вечора.'],
    items: [
      {
        title: 'Початок',
        text: 'Двері в Atlasona: один екран, одна обіцянка, одна кнопка. Вхід і реєстрація короткі - справжні питання з’являться пізніше, у дружній формі.',
        alt: 'Стартовий екран Atlasona з логотипом-совою і фразою «Make today worth remembering»',
      },
      {
        title: 'Вхід',
        text: 'Одне поле, один дотик - і ви знову тут. Вхід через Apple і Google для тих, хто не любить паролі.',
        alt: 'Екран Welcome back: пошта, пароль і вхід через Apple або Google',
      },
      {
        title: 'Створення акаунта',
        text: 'Коротка форма з підказками до пароля просто під час введення і без сюрпризів. Обіцянка приватності - частина сценарію, а не посилання у футері.',
        alt: 'Форма Create your account з підказками до пароля й обіцянкою приватності',
      },
    ],
  },
  onboarding: {
    label: 'Онбординг',
    title: ['Від привітання', '[[v:до перших пропозицій]]'],
    text: '[[w:Кожне запитання пояснює себе.]] [[v:Інтереси, бюджет, локація]] - кожне питання показує, що людина отримає за відповідь, і в кожного є вихід: [[w:пропустити, спершу подивитися]], «я введу свій район». [[w:Atlas каже]], що саме пам’ятає і де це змінити, - довіра стає частиною сценарію, а не сторінкою налаштувань.',
    altPhoto: 'Руки тримають телефон з екраном онбордингу «Your city is deeper than you think»',
    altScreens: 'П’ять екранів онбордингу на тлі вечірнього міста: інтереси, вечори, бюджет, локація й бронювання у два дотики',
  },
  main: {
    label: 'Головний екран',
    title: ['[[v:Одна добра відповідь]]', 'замість стрічки.'],
    lines: ['Одне привітання, одне питання, три пропозиції.', 'Жодної нескінченної прокрутки -', '[[v:екран закінчується там, де починається рішення.]]'],
    alts: [
      'Головний екран: «Good evening, Camille» і чотири настрої - Relax, Connect, Learn, Move',
      'Вибір, чого нового спробувати: ремесло, фото, кухня, місто й культура',
      'For your evening: вибір Atlas і ще два варіанти, кожен з поясненням',
      'Деталі враження: фотопрогулянка в золоту годину, ведучий, ціна й відгуки',
      'Підтвердження бронювання: план, Apple Pay і безкоштовне скасування',
      'You’re in: квиток і порада Atlas на вечір',
    ],
  },
  together: {
    plan: {
      label: 'Спільне планування',
      title: 'Плануйте [[v:разом]]',
      text: 'Надішліть три пропозиції, проголосуйте вдвох, забронюйте на двох. Друг голосує в браузері - застосунок не потрібен. Оплату можна розділити одразу.',
      alt: 'Два екрани спільного планування: Plan with Léa і Léa voted, з бронюванням на двох',
    },
    after: {
      label: 'Після вечора',
      title: ['[[v:Що лишається]]', 'після вечора.'],
      text: 'Кожен вечір стає спогадом: фото, кілька слів, штамп у паспорті майстерності. Atlas пам’ятає, що вам сподобалося, - і все, що він зберігає, можна переглянути, змінити або видалити.',
      alt: 'Три екрани: Your memories, профіль із тим, що пам’ятає Atlas, і мапа вражень',
    },
  },
  makers: {
    label: 'Дизайн для темряви',
    title: ['Створено також', '[[v:для майстрів]]'],
    text: '[[w:Atlasona]] створено для маленьких локальних майстрів - гончарних студій, фотопрогулянок, домашніх вечер. [[w:Кожен господар отримує чесну математику (комісія 9 %, без доплат)]], справедливий старт замість місця в самому низу стрічки, одну скриньку для всіх бронювань - і набір для поширення, який перетворює його власну афішу на нових гостей.',
    alt: 'Попередній перегляд оголошення для майстрів: «Pottery for absolute beginners» - так його побачить потрібна людина',
    altScreens: 'Екрани для майстрів на тлі гончарної студії: панель, ціна й місткість, розклад, обкладинка і нове враження',
  },
  summary: {
    label: 'Результат',
    title: 'Від відчуття до заброньованого вечора',
    text: 'Atlasona поєднує дві сторони локального маркетплейсу: людей, які хочуть кращого вечора, і майстрів, які його створюють. Atlas починає з відчуття, пояснює кожну пропозицію і пам’ятає лише те, що дозволила людина. За кейсом - дослідження, структура й повна дизайн-система: від вайрфреймів до клікабельного прототипу.',
    stats: [
      { value: '60+', text: 'hi-fi екранів' },
      { value: '3', text: 'пропозиції замість нескінченної стрічки' },
      { value: '9 %', text: 'чесна комісія для майстрів, без доплат' },
      { value: '2', text: 'сторони маркетплейсу: гості й майстри' },
    ],
    note: 'Atlasona - навчальний проєкт. Імена, місця й ціни в інтерфейсі вигадані.',
    altOwl: 'Сова Atlas показує великий палець',
    altPhones: 'Екрани Craft passport і «How was the photography walk?»',
  },
};

export const atlasonaText: Record<Locale, AtlasonaText> = { fr, en, uk };
