/**
 * Тексти сторінки «Студія» (/studio/). Figma «Lindigo design new site»: «Студія · Editorial · Dark» 109:51808,
 * «Студія · Editorial · Light» 109:52460 (15.12.2026).
 * UK — з макета (довге тире замінене на коротке, як на всьому сайті).
 * FR і EN — TODO: чернетка перекладу (Claude, 15.12.2026), на вичитку.
 *
 * Маніфест: кожен елемент lines — рядок на комп'ютері; *слово* — акцент; «|» — місце фото
 * (рядки з «|» ідуть поспіль, фото стоїть між їхніми половинами).
 * Нерозривні пробіли (N): перед « : ; ? ! » у французькій.
 */
import type { Locale } from './ui';

const N = ' ';

export interface StudioText {
  meta: { title: string; description: string };
  hero: {
    crumbs: [string, string];
    crumbsLabel: string;
    /** Праворуч над заголовком */
    place: string;
    /** Заголовок: слово Display XL і рядок H2 під ним (акцент) */
    title: [string, string];
    /** Під заголовком */
    tags: string;
    lead: string;
    /** Картка засновниці */
    card: { label: string; name: string; note: string; alt: string };
  };
  history: { eyebrow: string; title: [string, string]; lead: string; text: string[] };
  manifest: { label: string; studio: string; lines: string[]; caption: string };
  principles: { eyebrow: string; title: [string, string]; items: { title: string; text: string }[] };
  founder: {
    eyebrow: string;
    role: string;
    /** Заголовок у два рядки, другий — праворуч */
    title: [string, string];
    lead: string;
    text: string[];
    portfolio: string;
    alt: string;
  };
  format: { eyebrow: string; title: [string, string]; place: string; placeText: string; text: string[] };
  cta: { rows: [string, string, string]; accent: string; text: string[]; message: string; call: string };
}

export const studioText: Record<Locale, StudioText> = {
  // TODO: вичитати переклад
  fr: {
    meta: {
      title: 'Le studio – Lindigo Design Studio',
      description: `Lindigo est un studio de design indépendant en France. Son histoire, ses principes de travail et sa fondatrice, Yana${N}Levchenko.`,
    },
    hero: {
      crumbs: ['Accueil', 'Studio'],
      crumbsLabel: 'Fil d’Ariane',
      place: 'Studio indépendant · France',
      title: ['Design', 'comme façon de penser'],
      tags: 'Branding · Design · Photo',
      lead: 'Lindigo est un studio de design indépendant en France. Nous réunissons branding, design numérique, technologies et art visuel.',
      card: { label: 'Fondatrice', name: 'Yana Levchenko', note: 'Dans le métier depuis 2011', alt: 'Yana Levchenko, fondatrice du studio' },
    },
    history: {
      eyebrow: 'Notre histoire',
      title: ['De la photographie', 'au design numérique'],
      lead: `L’histoire de Lindigo a commencé bien avant le studio lui-même${N}: avec la photographie, l’observation des gens et l’intérêt pour la façon dont les images influencent notre perception.`,
      text: [
        'Avec le temps, cette expérience s’est enrichie du design graphique, du branding, de la conception de produits numériques et du développement web.',
        `Chaque discipline a complété la précédente et nous permet de travailler les projets dans leur ensemble${N}: de l’identité visuelle d’une marque à la création de produits numériques.`,
        `C’est ainsi qu’est né Lindigo${N}: un studio de design indépendant qui réunit esthétique, fonctionnalité et technologie.`,
      ],
    },
    manifest: {
      label: 'Notre manifeste',
      studio: 'Manifeste Lindigo Design',
      lines: [`Nous croyons${N}:`, 'le *design* naît', '*de comprendre*|pour', '*qui*|il est', 'créé.'],
      caption: 'La beauté attire l’attention · Le sens aide à comprendre · L’expérience crée l’impression',
    },
    principles: {
      eyebrow: 'Nos principes',
      title: ['De la compréhension', 'au résultat'],
      items: [
        { title: 'Comprendre d’abord', text: 'Avant de proposer une solution, nous étudions l’entreprise, son public et son contexte. Nous cherchons la cause du problème, puis la réponse.' },
        { title: 'Chaque décision a une raison', text: 'De la structure d’une page au choix d’une police, chaque décision tient compte des besoins des utilisateurs et aide l’entreprise à atteindre ses objectifs.' },
        { title: 'Simple sans être simpliste', text: 'Même un produit complexe peut être clair. Nous organisons l’information et les fonctions pour que chacun puisse se concentrer sur sa tâche.' },
        { title: 'Le dialogue plutôt que les suppositions', text: 'Une communication ouverte aide à trouver des solutions, à aborder les sujets difficiles et à s’écouter tout au long de la collaboration.' },
      ],
    },
    founder: {
      eyebrow: 'La personne derrière Lindigo Design',
      role: 'Yana Levchenko · fondatrice du studio',
      title: ['Faisons', 'connaissance.'],
      lead: 'Je m’appelle Yana Levchenko. Je suis la fondatrice de Lindigo Design Studio, designer de produits numériques, webdesigner et photographe.',
      text: [
        `Je photographie depuis 2011${N}: plus de 500 séances pour des clients et plus de 30 publications dans des magazines. La photographie m’a appris à remarquer les détails et à travailler la composition, la lumière et les émotions.`,
        `Le design m’a apporté autre chose${N}: la possibilité de résoudre des problèmes concrets d’entreprise. Aujourd’hui, je réunis recherche, branding, design UI/UX, technologies web et contenu visuel.`,
        'Je continue à me former en Product Design et en interaction homme-machine. Je parle français, anglais, ukrainien et russe.',
      ],
      portfolio: 'Portfolio',
      alt: 'Yana Levchenko, fondatrice de Lindigo Design Studio',
    },
    format: {
      eyebrow: 'Sans frontières géographiques',
      title: ['Studio indépendant.', 'Ouvert sur le monde.'],
      place: 'France · à distance',
      placeText: 'Lindigo Design Studio est basé en France et ouvert à la collaboration avec des entreprises, des entrepreneurs et des équipes de différents pays.',
      text: [
        'Nous travaillons à distance et organisons la communication et les étapes du projet comme cela convient au client.',
        'Quelle que soit l’ampleur de la mission, nous tenons au dialogue direct, à la transparence des décisions et à l’attention aux détails.',
        'Nous sommes aussi ouverts à la collaboration avec des designers, des développeurs, des agences créatives et d’autres indépendants.',
      ],
    },
    cta: {
      rows: ['Chaque', 'collaboration', 'commence par'],
      accent: 'une conversation.',
      text: ['Parlez-nous de votre entreprise, de votre idée ou du projet sur lequel vous travaillez. Voyons ensemble comment Lindigo peut vous être utile.'],
      message: 'Parlez-nous de votre projet',
      call: 'Voir nos réalisations',
    },
  },
  // TODO: вичитати переклад
  en: {
    meta: {
      title: 'Studio – Lindigo Design Studio',
      description: 'Lindigo is an independent design studio in France. Its story, working principles and founder, Yana Levchenko.',
    },
    hero: {
      crumbs: ['Home', 'Studio'],
      crumbsLabel: 'Breadcrumbs',
      place: 'Independent studio · France',
      title: ['Design', 'as a way of thinking'],
      tags: 'Branding · Design · Photo',
      lead: 'Lindigo is an independent design studio in France. We bring together branding, digital design, technology and visual art.',
      card: { label: 'Founder', name: 'Yana Levchenko', note: 'In the profession since 2011', alt: 'Yana Levchenko, studio founder' },
    },
    history: {
      eyebrow: 'Our story',
      title: ['From photography', 'to digital design'],
      lead: 'Lindigo’s story began long before the studio itself – with photography, observing people and a curiosity about how images shape our perception.',
      text: [
        'Over time, this experience grew to include graphic design, branding, digital product design and web development.',
        'Each discipline built on the previous one, making it possible to approach projects as a whole – from a brand’s visual identity to digital products.',
        'That’s how Lindigo came to be: an independent design studio where aesthetics, functionality and technology come together.',
      ],
    },
    manifest: {
      label: 'Our manifesto',
      studio: 'Lindigo Design manifesto',
      lines: ['We believe:', '*design* begins', 'with *knowing*|who', '*it is*|made', 'for.'],
      caption: 'Beauty draws attention · Meaning helps understanding · Experience shapes impressions',
    },
    principles: {
      eyebrow: 'Our principles',
      title: ['From understanding', 'to results'],
      items: [
        { title: 'Understand first', text: 'Before proposing a solution, we study the business, its audience and its context. We look for the cause of the problem first, then for the answer.' },
        { title: 'Every decision has a reason', text: 'From page structure to font choice, every decision considers users’ needs and helps the business reach its goals.' },
        { title: 'Simple, not simplistic', text: 'Even complex products can be easy to understand. We organise information and features so that people can focus on their task.' },
        { title: 'Dialogue instead of assumptions', text: 'Open communication helps find solutions, discuss difficult questions and hear each other throughout the collaboration.' },
      ],
    },
    founder: {
      eyebrow: 'The person behind Lindigo Design',
      role: 'Yana Levchenko · studio founder',
      title: ['Nice to', 'meet you.'],
      lead: 'My name is Yana Levchenko. I’m the founder of Lindigo Design Studio, a digital product designer, web designer and photographer.',
      text: [
        'I’ve been a photographer since 2011: more than 500 shoots for clients and over 30 magazine publications. Photography taught me to notice details and to work with composition, light and emotion.',
        'Design added something else: the ability to solve concrete business problems. Today I combine research, branding, UI/UX design, web technologies and visual content.',
        'I keep learning in Product Design and Human-Computer Interaction. I speak French, English, Ukrainian and Russian.',
      ],
      portfolio: 'Portfolio',
      alt: 'Yana Levchenko, founder of Lindigo Design Studio',
    },
    format: {
      eyebrow: 'No geographical limits',
      title: ['Independent studio.', 'Open to the world.'],
      place: 'France · remote',
      placeText: 'Lindigo Design Studio is based in France and open to working with companies, entrepreneurs and teams from different countries.',
      text: [
        'We work remotely and organise communication and project stages in the way that suits the client.',
        'Whatever the scale of the task, we value direct dialogue, transparent decisions and attention to detail.',
        'We’re also open to collaborating with designers, developers, creative agencies and other independent specialists.',
      ],
    },
    cta: {
      rows: ['Every', 'collaboration', 'starts with'],
      accent: 'a conversation.',
      text: ['Tell us about your business, your idea or the task you’re working on. Let’s discuss how Lindigo can be useful to you.'],
      message: 'Tell us about your project',
      call: 'View our work',
    },
  },
  uk: {
    meta: {
      title: 'Студія – Lindigo Design Studio',
      description: 'Lindigo – незалежна дизайн-студія у Франції. Історія студії, принципи роботи й засновниця Яна Левченко.',
    },
    hero: {
      crumbs: ['Головна', 'Студія'],
      crumbsLabel: 'Хлібні крихти',
      place: 'Незалежна студія · Франція',
      title: ['Дизайн', 'як спосіб мислення'],
      tags: 'Брендинг · Дизайн · Фото',
      lead: 'Lindigo – незалежна дизайн-студія у Франції. Поєднуємо брендинг, цифровий дизайн, технології та візуальне мистецтво.',
      card: { label: 'Засновниця', name: 'Яна Левченко', note: 'У професії з 2011', alt: 'Яна Левченко, засновниця студії' },
    },
    history: {
      eyebrow: 'Наша історія',
      title: ['Від фотографії', 'до цифрового дизайну'],
      lead: 'Історія Lindigo почалася задовго до появи самої студії – з фотографії, спостереження за людьми та інтересу до того, як візуальні образи впливають на наше сприйняття.',
      text: [
        'З часом цей досвід доповнився графічним дизайном, брендингом, проєктуванням цифрових продуктів і веброзробкою.',
        'Кожен із цих напрямів доповнював попередній, дозволяючи працювати над проєктами комплексно – від візуальної ідентичності бренду до створення цифрових продуктів.',
        'Так з’явилася Lindigo – незалежна дизайн-студія, де поєднується естетика, функціональність і технології.',
      ],
    },
    manifest: {
      label: 'Наш маніфест',
      studio: 'Маніфест Lindigo design',
      lines: ['Ми віримо: *дизайн*', 'починається з', '*розуміння*|того,', '*для кого*|він', 'створюється.'],
      caption: 'Краса привертає увагу · Сенс допомагає зрозуміти · Досвід формує враження',
    },
    principles: {
      eyebrow: 'Наші принципи',
      title: ['Від розуміння', 'до результату'],
      items: [
        { title: 'Спочатку зрозуміти', text: 'Перш ніж запропонувати рішення, вивчаємо бізнес, його аудиторію та контекст. Шукаємо причину задачі, а потім – відповідь на неї.' },
        { title: 'Кожне рішення має причину', text: 'Від структури сторінки до вибору шрифту – кожне рішення враховує потреби користувачів і допомагає бізнесу досягати своїх цілей.' },
        { title: 'Простота без спрощення', text: 'Навіть складні продукти можуть бути зрозумілими. Організовуємо інформацію та функції так, щоб людина зосередилася на своєму завданні.' },
        { title: 'Діалог замість припущень', text: 'Відкрита комунікація допомагає знаходити рішення, обговорювати складні питання й чути одне одного під час співпраці.' },
      ],
    },
    founder: {
      eyebrow: 'Людина за Lindigo Design',
      role: 'Яна Левченко · засновниця студії',
      title: ['Познайомимося', 'ближче.'],
      lead: 'Мене звати Яна Левченко. Я засновниця Lindigo Design Studio, дизайнерка цифрових продуктів, вебдизайнерка та фотографка.',
      text: [
        'З 2011 року я фотографую. За цей час – понад 500 зйомок для клієнтів і понад 30 публікацій у журналах. Фотографія навчила мене помічати деталі, працювати з композицією, світлом та емоціями.',
        'Дизайн додав інше – можливість вирішувати конкретні задачі бізнесу. Сьогодні я поєдную дослідження, брендинг, UI/UX дизайн, вебтехнології та візуальний контент.',
        'Я продовжую навчатися у сфері Product Design та Human-Computer Interaction. Спілкуюся французькою, англійською, українською та російською.',
      ],
      portfolio: 'Портфоліо',
      alt: 'Яна Левченко, засновниця Lindigo Design Studio',
    },
    format: {
      eyebrow: 'Без географічних обмежень',
      title: ['Незалежна студія.', 'Відкрита до світу.'],
      place: 'Франція · дистанційно',
      placeText: 'Lindigo Design Studio базується у Франції та відкрита до співпраці з компаніями, підприємцями й командами з різних країн.',
      text: [
        'Працюємо дистанційно й організовуємо комунікацію та етапи проєкту так, як зручно клієнту.',
        'Незалежно від масштабу завдання, для нас важливі прямий діалог, прозорість рішень та увага до деталей.',
        'Відкриті також до співпраці з дизайнерами, розробниками, креативними агенціями та іншими незалежними спеціалістами.',
      ],
    },
    cta: {
      rows: ['У кожної', 'співпраці є', 'початок –'],
      accent: 'розмова.',
      text: ['Розкажіть про свій бізнес, ідею або завдання, над яким працюєте. Обговоримо, чим Lindigo може бути вам корисною.'],
      message: 'Розкажіть про свій проєкт',
      call: 'Дивитися роботи',
    },
  },
};
