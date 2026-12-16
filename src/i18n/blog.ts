import type { Locale } from './ui';
import type { BlogCategory } from '../data/blog';

/**
 * Тексти блогу: сторінка зі списком статей (Figma 83:46338) і стаття «Як підготуватися до редизайну сайту» (83:47030).
 * Українські — з макета. Французькі й англійські — ЧЕРНЕТКА перекладу, на вичитку (TODO relecture FR / proofread EN).
 */

const NBSP = ' ';

export interface BlogText {
  meta: { title: string; description: string };
  hero: { crumbs: [string, string]; crumbsLabel: string; counter: string; title: string; script: string; lead: string };
  /** «{n} хв читання» */
  minutes: string;
  newLabel: string;
  read: string;
  /** Блок «the journal» між головною статтею і сіткою (Figma «03 Editorial · вступ блогу», 16.12.2026).
   *  Рядки як у ui.philosophy.lines: *слово* — акцент, {curious} — рукописне слово, «|» — місце фото */
  journal: { label: string; studio: string; caption: string; lines: string[] };
  filterLabel: string;
  all: string;
  categories: Record<BlogCategory, string>;
  more: string;
  empty: string;
  articles: Record<string, { title: string; excerpt: string }>;
  article: {
    crumbsLabel: string;
    author: string;
    relatedLabel: string;
    relatedMore: string;
    alsoTitle: string;
    allArticles: string;
  };
}

/** Текст статті «Як підготуватися до редизайну сайту» — будова за макетом (розвороти) */
export interface RedesignArticleText {
  lead: string;
  caption: { label: string; text: string };
  goal: { title: string; text: string };
  numbers: { title: string; text: string };
  test: { text: string; note: string; script: string; titleAccent: string; titleRest: string };
  quote: { text: string; script: string };
  checklist: { tip: string; label: string; title: string[]; materials: { title: string; text: string }; examples: { title: string; text: string } };
  related: { title: string; text: string };
}

export const blogText: Record<Locale, BlogText> = {
  uk: {
    meta: {
      title: 'Блог – Lindigo Design Studio',
      description: 'Пояснюємо простими словами, як готуватися до сайту, бренду чи зйомки. Без складних термінів, з прикладами з наших проєктів.',
    },
    hero: {
      crumbs: ['Головна', 'Блог'],
      crumbsLabel: 'Хлібні крихти',
      counter: 'Сайти · бренди · фото',
      title: 'Блог',
      script: 'notes',
      lead: 'Пояснюємо простими словами, як готуватися до сайту, бренду чи зйомки. Без складних термінів, з прикладами з наших проєктів.',
    },
    minutes: '{n} хв читання',
    newLabel: 'Нова стаття',
    read: 'Читати статтю',
    journal: {
      label: 'Про блог',
      studio: 'Блог Lindigo design',
      caption: 'Сайти · Бренди · Фото · Процес роботи',
      lines: ['Пишемо про дизайн', '*простими* словами:', '{curious} що|варто *знати*,', 'перш ніж|замовити', 'сайт,|бренд', 'чи зйомку. {enjoy}'],
    },
    filterLabel: 'Рубрики',
    all: 'Усі',
    categories: { uiux: 'UI/UX', sites: 'Сайти', shops: 'Магазини', branding: 'Брендинг', photo: 'Фото й контент', process: 'Як ми працюємо' },
    more: 'Показати ще статті',
    empty: 'У цій рубриці ще немає статей.',
    articles: {
      'preparer-refonte-site': {
        title: 'Як підготу\u00ADватися до редизайну сайту',
        excerpt: 'Що зібрати до першої зустрічі, які питання поставити собі й команді та як зрозуміти, що сайт справді треба змінювати.',
      },
      'prix-site-web': { title: 'З чого складається ціна сайту', excerpt: 'Сторінки, тексти, мови, розробка: що впливає на вартість і як не переплатити за зайве.' },
      logobook: { title: 'Що таке логобук і навіщо він малому бізнесу', excerpt: 'Правила для логотипа, які бережуть ваш бренд від випадкових змін.' },
      'shopify-ou-code': { title: 'Shopify чи власний код: що обрати для магазину', excerpt: 'Порівнюємо швидкість запуску, вартість і свободу змін.' },
      'preparer-shooting-photo': { title: 'Як підготуватися до фотосесії для бренду', excerpt: 'Що взяти, як вдягнутися і про що домовитися з фотографом заздалегідь.' },
      'difference-ux-ui': { title: 'Чим UX відрізняється від UI', excerpt: 'Простими словами: як працює продукт і як він виглядає.' },
      'refonte-logo': { title: 'Коли логотипу потрібне оновлення', excerpt: 'Кілька ознак, що знак уже не відповідає тому, ким став ваш бізнес.' },
    },
    article: {
      crumbsLabel: 'Хлібні крихти',
      author: 'Lindigo Design Studio',
      relatedLabel: 'Пов’язана послуга',
      relatedMore: 'Детальніше про послугу',
      alsoTitle: 'Читайте також',
      allArticles: 'Усі статті',
    },
  },
  // TODO relecture FR
  fr: {
    meta: {
      title: 'Blog – Lindigo Design Studio',
      description: 'Nous expliquons simplement comment préparer un site, une marque ou une séance photo. Sans jargon, avec des exemples tirés de nos projets.',
    },
    hero: {
      crumbs: ['Accueil', 'Blog'],
      crumbsLabel: 'Fil d’Ariane',
      counter: 'Sites · marques · photo',
      title: 'Blog',
      script: 'notes',
      lead: 'Nous expliquons simplement comment préparer un site, une marque ou une séance photo. Sans jargon, avec des exemples tirés de nos projets.',
    },
    minutes: `${'{n}'}${NBSP}min de lecture`,
    newLabel: 'Nouvel article',
    read: 'Lire l’article',
    // ЧЕРНЕТКА перекладу з української — на вичитку
    journal: {
      label: 'À propos du blog',
      studio: 'Le blog Lindigo Design',
      caption: 'Sites · Marques · Photo · Processus',
      lines: ['On parle de design', '*simplement* :', '{curious} ce qu’il|faut *savoir*', 'avant de|commander', 'un site,|une marque', 'ou un shooting. {enjoy}'],
    },
    filterLabel: 'Rubriques',
    all: 'Tous',
    categories: { uiux: 'UI/UX', sites: 'Sites web', shops: 'Boutiques', branding: 'Branding', photo: 'Photo et contenu', process: 'Notre méthode' },
    more: 'Voir plus d’articles',
    empty: 'Cette rubrique ne contient pas encore d’articles.',
    articles: {
      'preparer-refonte-site': {
        title: 'Comment préparer la refonte de votre site',
        excerpt: 'Ce qu’il faut réunir avant le premier rendez-vous, les questions à vous poser avec votre équipe et comment savoir si votre site doit vraiment changer.',
      },
      'prix-site-web': { title: 'De quoi se compose le prix d’un site', excerpt: 'Pages, textes, langues, développement\u00A0: ce qui influence le tarif et comment ne pas payer pour le superflu.' },
      logobook: { title: 'Qu’est-ce qu’un logobook et à quoi sert-il pour une petite entreprise', excerpt: 'Des règles pour le logo qui protègent votre marque des modifications improvisées.' },
      'shopify-ou-code': { title: 'Shopify ou code sur mesure\u00A0: que choisir pour votre boutique', excerpt: 'Nous comparons la rapidité de lancement, le coût et la liberté de modification.' },
      'preparer-shooting-photo': { title: 'Comment préparer une séance photo pour votre marque', excerpt: 'Quoi apporter, comment s’habiller et quoi convenir avec le photographe à l’avance.' },
      'difference-ux-ui': { title: 'Quelle différence entre UX et UI', excerpt: 'En termes simples\u00A0: comment fonctionne un produit et à quoi il ressemble.' },
      'refonte-logo': { title: 'Quand faut-il moderniser son logo', excerpt: 'Quelques signes que votre logo ne correspond plus à ce qu’est devenue votre entreprise.' },
    },
    article: {
      crumbsLabel: 'Fil d’Ariane',
      author: 'Lindigo Design Studio',
      relatedLabel: 'Prestation associée',
      relatedMore: 'En savoir plus sur la prestation',
      alsoTitle: 'À lire aussi',
      allArticles: 'Tous les articles',
    },
  },
  // TODO proofread EN
  en: {
    meta: {
      title: 'Blog – Lindigo Design Studio',
      description: 'We explain in plain words how to prepare for a website, a brand or a photo shoot. No jargon, with examples from our projects.',
    },
    hero: {
      crumbs: ['Home', 'Blog'],
      crumbsLabel: 'Breadcrumbs',
      counter: 'Websites · brands · photo',
      title: 'Blog',
      script: 'notes',
      lead: 'We explain in plain words how to prepare for a website, a brand or a photo shoot. No jargon, with examples from our projects.',
    },
    minutes: '{n} min read',
    newLabel: 'New article',
    read: 'Read the article',
    // ЧЕРНЕТКА перекладу з української — на вичитку
    journal: {
      label: 'About the blog',
      studio: 'Lindigo Design blog',
      caption: 'Websites · Brands · Photo · Process',
      lines: ['We write about design', 'in *plain* words:', '{curious} what|to *know*', 'before|ordering', 'a website,|a brand', 'or a shoot. {enjoy}'],
    },
    filterLabel: 'Topics',
    all: 'All',
    categories: { uiux: 'UI/UX', sites: 'Websites', shops: 'Shops', branding: 'Branding', photo: 'Photo & content', process: 'How we work' },
    more: 'Show more articles',
    empty: 'There are no articles in this topic yet.',
    articles: {
      'preparer-refonte-site': {
        title: 'How to prepare for a website redesign',
        excerpt: 'What to gather before the first meeting, which questions to ask yourself and your team, and how to tell whether your site really needs to change.',
      },
      'prix-site-web': { title: 'What makes up the price of a website', excerpt: 'Pages, copy, languages, development: what affects the cost and how not to overpay for extras.' },
      logobook: { title: 'What a logobook is and why a small business needs one', excerpt: 'Rules for your logo that protect your brand from random changes.' },
      'shopify-ou-code': { title: 'Shopify or custom code: what to choose for your shop', excerpt: 'We compare launch speed, cost and freedom to make changes.' },
      'preparer-shooting-photo': { title: 'How to prepare for a brand photo shoot', excerpt: 'What to bring, what to wear and what to agree on with the photographer in advance.' },
      'difference-ux-ui': { title: 'How UX differs from UI', excerpt: 'In plain words: how a product works and how it looks.' },
      'refonte-logo': { title: 'When your logo needs a refresh', excerpt: 'A few signs that your mark no longer reflects what your business has become.' },
    },
    article: {
      crumbsLabel: 'Breadcrumbs',
      author: 'Lindigo Design Studio',
      relatedLabel: 'Related service',
      relatedMore: 'More about the service',
      alsoTitle: 'Read also',
      allArticles: 'All articles',
    },
  },
};

export const redesignArticleText: Record<Locale, RedesignArticleText> = {
  uk: {
    lead: 'Редизайн – це не просто новий вигляд. Це шанс зробити сайт зрозумілим для ваших клієнтів. Ось що варто підготувати, щоб робота пішла швидше, а результат був ближчим до потрібного.',
    caption: { label: 'Перша зустріч', text: 'Знайомство з клієнтом: цілі, аудиторія, приклади.' },
    goal: {
      title: 'Почніть із цілі',
      text: 'Запишіть одним реченням, навіщо вам новий сайт. Наприклад: «Щоб клієнти записувалися онлайн, а не дзвонили». Ціль допоможе вирішити, що лишити, а що прибрати.',
    },
    numbers: {
      title: 'Подивіться на цифри',
      text: 'Якщо у вас є аналітика, перевірте, які сторінки відвідують найчастіше і де люди йдуть із сайту. Це підкаже, що вже працює.',
    },
    test: {
      text: 'Попросіть кількох клієнтів відкрити сайт з телефона і знайти, наприклад, ціни або контакти. Не підказуйте. Просто дивіться, де вони зупиняються або сумніваються. Такі спостереження часто важливіші за будь-які поради.',
      note: 'Запишіть усе, що вас дратує: застарілі фото, довгі тексти, незручне меню. Цей список стане основою для брифу.',
      script: 'honest look',
      titleAccent: 'Що не так',
      titleRest: 'зі\u00A0старим сайтом?',
    },
    quote: { text: '«Добрий бриф економить тижні правок.»', script: 'simple & clear' },
    checklist: {
      tip: 'Порада: збирайте приклади в одну папку або документ, щоб нічого не загубилося до зустрічі.',
      label: 'Чек-лист',
      title: ['Що взяти', 'на першу', 'зустріч'],
      materials: { title: 'Матеріали', text: 'Логотип, фото, тексти, ціни. Навіть якщо щось застаріло, краще показати все: разом вирішимо, що оновити.' },
      examples: { title: 'Приклади', text: 'Сайти, які вам подобаються, і ті, що не подобаються. Поясніть чому – це скаже про ваш смак більше, ніж будь-які слова.' },
    },
    related: { title: 'Сайти під ключ', text: `Від структури до запуску: дизайн, тексти, розробка й домен. Від 1${NBSP}900${NBSP}€.` },
  },
  // TODO relecture FR
  fr: {
    lead: 'Une refonte, ce n’est pas seulement un nouveau look. C’est l’occasion de rendre votre site clair pour vos clients. Voici ce qu’il vaut la peine de préparer pour que le travail avance plus vite et que le résultat soit plus proche de vos besoins.',
    caption: { label: 'Premier rendez-vous', text: 'Faire connaissance\u00A0: objectifs, public, exemples.' },
    goal: {
      title: 'Commencez par l’objectif',
      text: `Écrivez en une phrase pourquoi vous avez besoin d’un nouveau site. Par exemple${NBSP}: «${NBSP}Pour que les clients réservent en ligne au lieu d’appeler${NBSP}». L’objectif aide à décider quoi garder et quoi supprimer.`,
    },
    numbers: {
      title: 'Regardez les chiffres',
      text: 'Si vous avez des statistiques, regardez quelles pages sont les plus visitées et où les visiteurs quittent le site. Cela montre ce qui fonctionne déjà.',
    },
    test: {
      text: 'Demandez à quelques clients d’ouvrir le site sur leur téléphone et de trouver, par exemple, les prix ou les contacts. Ne les aidez pas. Observez simplement où ils s’arrêtent ou hésitent. Ces observations valent souvent plus que n’importe quel conseil.',
      note: `Notez tout ce qui vous agace${NBSP}: photos dépassées, textes trop longs, menu peu pratique. Cette liste servira de base au brief.`,
      script: 'honest look',
      titleAccent: 'Qu’est-ce qui cloche',
      titleRest: `avec l’ancien site${NBSP}?`,
    },
    quote: { text: `«${NBSP}Un bon brief épargne des semaines de corrections.${NBSP}»`, script: 'simple & clear' },
    checklist: {
      tip: 'Conseil\u00A0: rassemblez vos exemples dans un seul dossier ou document pour ne rien perdre avant le rendez-vous.',
      label: 'Check-list',
      title: ['Quoi apporter', 'au premier', 'rendez-vous'],
      materials: { title: 'Les éléments', text: `Logo, photos, textes, prix. Même si certains sont dépassés, mieux vaut tout montrer${NBSP}: nous déciderons ensemble quoi mettre à jour.` },
      examples: { title: 'Les exemples', text: 'Les sites que vous aimez et ceux que vous n’aimez pas. Expliquez pourquoi\u00A0: cela en dit plus sur vos goûts que n’importe quel discours.' },
    },
    related: { title: 'Sites web clés en main', text: `De la structure à la mise en ligne\u00A0: design, textes, développement et nom de domaine. À partir de 1${NBSP}900${NBSP}€.` },
  },
  // TODO proofread EN
  en: {
    lead: 'A redesign is more than a new look. It’s a chance to make your site clear for your clients. Here’s what to prepare so the work moves faster and the result is closer to what you need.',
    caption: { label: 'First meeting', text: 'Getting to know the client: goals, audience, examples.' },
    goal: {
      title: 'Start with the goal',
      text: 'Write down in one sentence why you need a new site. For example: “So clients book online instead of calling.” The goal helps you decide what to keep and what to remove.',
    },
    numbers: {
      title: 'Look at the numbers',
      text: 'If you have analytics, check which pages are visited most and where people leave the site. It shows what already works.',
    },
    test: {
      text: 'Ask a few clients to open the site on their phone and find, say, prices or contacts. Don’t help them. Just watch where they stop or hesitate. These observations often matter more than any advice.',
      note: 'Write down everything that annoys you: outdated photos, long texts, an awkward menu. This list will become the basis of the brief.',
      script: 'honest look',
      titleAccent: 'What’s wrong',
      titleRest: 'with the old site?',
    },
    quote: { text: '“A good brief saves weeks of revisions.”', script: 'simple & clear' },
    checklist: {
      tip: 'Tip: keep your examples in one folder or document so nothing gets lost before the meeting.',
      label: 'Checklist',
      title: ['What to bring', 'to the first', 'meeting'],
      materials: { title: 'Materials', text: 'Logo, photos, copy, prices. Even if some of it is outdated, it’s better to show everything: we’ll decide together what to update.' },
      examples: { title: 'Examples', text: 'Websites you like and ones you don’t. Explain why – it says more about your taste than any words.' },
    },
    related: { title: 'Turnkey websites', text: `From structure to launch: design, copy, development and domain. From €1${NBSP}900.` },
  },
};
