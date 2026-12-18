import type { Locale } from './ui';
import type { BlogCategory } from '../data/blog';

/**
 * Тексти блогу: сторінка зі списком статей (Figma 83:46338) і стаття «Як підготуватися до редизайну сайту» (179:25697).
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

type Pair = [string, string];
/** Блок «Ваш крок»: підпис і текст (у кожному кроці підпис може бути свій) */
type YourStep = { label: string; text: string };

/** Текст статті «Як підготуватися до редизайну сайту» — будова за макетом (кроки 01–06, чекліст, цитата, підсумок) */
export interface RedesignArticleText {
  meta: { rubric: string; read: string };
  /** Рядки заголовка сходинкою: другий — з відступом, третій і далі — з більшим; рукописне — після останнього */
  titleLines: string[];
  /** Довгі тексти (fr): на телефоні заголовки на крок менші — назва статті H3, назви кроків H3, підзаголовки й ліди H4
   *  (рішення власниці 16.12.2026) */
  compactPhone?: boolean;
  script: string;
  coverAlt: string;
  /** «Крок {n} / 06» */
  stepLabel: string;
  exampleLabel: string;
  intro: { label: string; paragraphs: string[]; quote: string; outro: string };
  step1: {
    title: string; lead: string; items: string[]; example: string; subtitle: string; text: string;
    /** Додатковий абзац після text (є у fr і en) */
    extra?: string;
    compareLabel: string; beforeAlt: string; afterAlt: string; yourStep?: YourStep;
  };
  checklist: { label: string; title: string; lead: string; items: string[]; note: string };
  step2: { title: string; lead: string; text: string; table: { head: Pair; rows: Pair[] }; after: string; yourStep?: YourStep };
  step3: { title: string; text: string; example: string; subtitle: string; items: string[]; after: string; yourStep?: YourStep };
  quote: { text: string; source: string; script: string };
  step4: { title: string; text: string; items: string[]; refs: string; subtitle: string; subtext: string; noteLabel: string; note: string };
  step5: {
    title: string; text: string; example: string; after: string; subtitle: string; subtext: string;
    seoTitle: string; seoText: string; yourStep?: YourStep;
  };
  step6: { title: string; text: string; subtitle: string; table: { head: Pair; rows: Pair[] }; after: string; yourStep?: YourStep };
  closing: { label: string; title: string; lead: string; paragraphs: string[]; cta: string; button: string };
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
        title: 'Comment préparer la refonte de votre site web',
        excerpt: 'Ce qu’il faut réunir avant le premier rendez-vous, les questions à vous poser avec votre équipe et comment savoir si votre site doit vraiment changer.',
      },
      'prix-site-web': { title: 'Quels éléments déterminent le prix d’un site web ?', excerpt: 'Pages, textes, langues, développement\u00A0: ce qui influence le tarif et comment ne pas payer pour le superflu.' },
      logobook: { title: 'Qu’est-ce qu’une charte d’utilisation du logo et pourquoi est-elle utile aux petites entreprises ?', excerpt: 'Des règles pour le logo qui protègent votre marque des modifications improvisées.' },
      'shopify-ou-code': { title: 'Shopify ou code sur mesure\u00A0: que choisir pour votre boutique', excerpt: 'Nous comparons la rapidité de lancement, le coût et la liberté de modification.' },
      'preparer-shooting-photo': { title: 'Comment préparer une séance photo pour votre marque', excerpt: 'Quoi apporter, comment s’habiller et quoi convenir avec le photographe à l’avance.' },
      'difference-ux-ui': { title: 'Quelle est la différence entre UX et UI ?', excerpt: 'En termes simples\u00A0: comment fonctionne un produit et à quoi il ressemble.' },
      'refonte-logo': { title: 'Quand faut-il moderniser son logo', excerpt: 'Quelques signes que votre logo ne correspond plus à ce qu’est devenue votre entreprise.' },
    },
    article: {
      crumbsLabel: 'Fil d’Ariane',
      author: 'Lindigo Design Studio',
      relatedLabel: 'Prestation associée',
      relatedMore: 'En savoir plus sur la prestation',
      alsoTitle: 'À lire également',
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
      'prix-site-web': { title: 'What determines the cost of a website?', excerpt: 'Pages, copy, languages, development: what affects the cost and how not to overpay for extras.' },
      logobook: { title: 'What are logo guidelines and why do small businesses need them?', excerpt: 'Rules for your logo that protect your brand from random changes.' },
      'shopify-ou-code': { title: 'Shopify or custom code: what to choose for your shop', excerpt: 'We compare launch speed, cost and freedom to make changes.' },
      'preparer-shooting-photo': { title: 'How to prepare for a brand photo shoot', excerpt: 'What to bring, what to wear and what to agree on with the photographer in advance.' },
      'difference-ux-ui': { title: 'What is the difference between UX and UI?', excerpt: 'In plain words: how a product works and how it looks.' },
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

/** Стаття «Як підготуватися до редизайну сайту» — тексти з макета «Стаття · Editorial · Dark · виправлена» (179:25697).
 *  Українські — з макета, французькі й англійські — від власниці (16.12.2026).
 *  У назвах кроків «|» — примусовий перенос рядка, як у макеті. */
const redesignUk: RedesignArticleText = {
  meta: { rubric: 'Блог · Вебдизайн та стратегія', read: '6–7 хв читання' },
  titleLines: ['Як підготуватися', 'до редизайну', 'сайту'],
  script: 'the guide',
  coverAlt: 'Сайт барбершопу на планшеті, ноутбуці й телефоні',
  stepLabel: 'Крок {n} / 06',
  exampleLabel: 'Наприклад',
  intro: {
    label: 'Lindigo Design Studio',
    paragraphs: [
      'Ви відкриваєте сайт своєї компанії й розумієте, що він уже мало відповідає тому бізнесу, який ви маєте сьогодні. Змінилися послуги, з’явилися нові клієнти, виросла команда. А сайт залишився таким, яким був кілька років тому.',
      'Виникають запитання: чи достатньо оновити дизайн, чи варто створити сайт заново? Скільки це коштуватиме? Що станеться з позиціями в Google? Скільки часу доведеться приділяти проєкту?',
    ],
    quote: '«Підготовка до редизайну починається зі знань, які ви вже маєте: про свій бізнес, клієнтів та плани на майбутнє.»',
    outro: 'Ці знання допоможуть перетворити їх на конкретні рішення.',
  },
  step1: {
    title: 'Зрозумійте, що потребує змін',
    lead: 'Потреба в редизайні стає помітною у звичайних робочих ситуаціях.',
    items: [
      'Клієнти регулярно телефонують, щоб уточнити інформацію про послуги.',
      'Сайт незручно переглядати зі смартфона.',
      'Для зміни ціни чи фото доводиться звертатися до розробника.',
      'Візуальний стиль відстає від рівня ваших послуг.',
      'Компанія розширилася, а структура сайту залишилася колишньою.',
      'Звернень менше, ніж ви очікували.',
    ],
    example: 'Власник невеликого готелю хоче більше прямих бронювань. Причина може бути у складному бронюванні, малій кількості фото номерів, незрозумілих умовах проживання або слабкій пошуковій видимості. Аудит покаже, які зміни дадуть найбільшу користь.',
    subtitle: 'Чи завжди потрібен повний редизайн?',
    text: 'Іноді достатньо оновити кілька ключових сторінок. В інших випадках доцільніше переглянути структуру, технології та візуальну систему загалом. Вибір залежить від характеру проблем, потреб користувачів і цілей компанії.',
    compareLabel: 'Порівняння сайту до і після редизайну',
    beforeAlt: 'Сайт барбершопу до редизайну',
    afterAlt: 'Сайт барбершопу після редизайну',
    yourStep: { label: 'Ваш крок', text: 'Запишіть кілька ситуацій, у яких поточний сайт створює труднощі для вас або ваших клієнтів.' },
  },
  checklist: {
    label: 'Перед зустріччю',
    title: 'Чекліст перед першою зустріччю',
    lead: 'Для початку достатньо основної інформації. Решту опрацюємо разом.',
    items: [
      'Посилання на поточний сайт',
      'Причини, через які ви задумалися про редизайн',
      'Очікування від нового сайту',
      'Інформація про компанію, послуги та клієнтів',
      'Наявні матеріали бренду, тексти та фотографії',
      'Приклади сайтів, які вам подобаються',
      'Орієнтовний бюджет і бажані строки',
    ],
    note: 'Цей список – орієнтир для першої розмови. Навіть загального уявлення про майбутній сайт достатньо, щоб почати.',
  },
  step2: {
    title: 'Визначте, навіщо бізнесу новий сайт',
    lead: 'Сайт може бути вітриною, каналом продажів, бронюванням або частиною сервісу.',
    text: 'Його завдання залежить від того, як працює ваш бізнес і куди ви плануєте рухатися.',
    table: {
      head: ['Ваші плани', 'Можливості нового сайту'],
      rows: [
        ['Більше клієнтів', 'Зрозуміла презентація послуг і зручний запис'],
        ['Міжнародний ринок', 'Мультимовність та адаптація контенту'],
        ['Онлайн-продажі', 'Каталог, оплата та оформлення замовлень'],
        ['Преміальний напрям', 'Айдентика, портфоліо та презентація експертизи'],
        ['Менше навантаження', 'Онлайн-бронювання, автоматизація, довідкові розділи'],
      ],
    },
    after: 'Уявіть свій бізнес через два-три роки. Які послуги ви розвиватимете? З якими клієнтами хочете працювати? Ця інформація допоможе спроєктувати сайт із запасом для розвитку.',
    yourStep: { label: 'Ваш крок', text: 'Опишіть очікування від нового сайту звичайними словами. Показники та способи їх вимірювання ми визначимо разом.' },
  },
  step3: {
    title: 'Поділіться тим, що знаєте|про своїх клієнтів',
    text: 'Щодня ви спілкуєтеся з людьми, які обирають ваші товари або послуги. Знаєте, які запитання вони ставлять, що цінують у вашій роботі та що допомагає їм прийняти рішення.',
    example: 'Власниця квіткового магазину помічає, що покупці часто питають про доставку в день замовлення, сезонні квіти та індивідуальні композиції. Ці спостереження впливають на каталог, головну сторінку й оформлення замовлення.',
    subtitle: 'Що обговоримо на першій зустрічі',
    items: [
      'Хто найчастіше звертається до вашої компанії?',
      'Чому клієнти обирають саме вас?',
      'Які запитання виникають перед покупкою або замовленням?',
      'Які товари чи послуги ви хотіли б розвивати?',
    ],
    after: 'Навіть без маркетингового відділу у вас уже є цінний практичний досвід. Ми доповнимо його дослідженням аудиторії, конкурентів і поточного сайту.',
    yourStep: { label: 'Ваш крок', text: 'Запишіть три запитання, які клієнти ставлять вам найчастіше. З них почнемо першу розмову.' },
  },
  quote: {
    text: 'Британський Design Council у методології Double Diamond визначає дослідження потреб людей як відправну точку дизайну: спочатку вивчити ситуацію й сформулювати завдання, потім шукати та перевіряти рішення.',
    source: 'Design Council (Велика Британія), методологія Double Diamond',
    script: 'listen first',
  },
  step4: {
    title: 'Зберіть матеріали, які вже маєте',
    text: 'Редизайн – хороша нагода переглянути, як ваша компанія представлена онлайн. Перед початком співпраці корисно зібрати в одній папці:',
    items: [
      'Логотип, фірмові кольори та брендбук, якщо він є.',
      'Фото продуктів, команди, приміщень або виконаних робіт.',
      'Актуальну інформацію про компанію, послуги та ціни.',
      'Відгуки клієнтів, сертифікати, публікації та реалізовані проєкти.',
      'Приклади сайтів, стиль або функції яких вам подобаються.',
    ],
    refs: 'У референсах звертайте увагу на конкретні деталі: типографіку, фото, атмосферу, навігацію чи спосіб показати послуги. Так дизайнер краще зрозуміє ваші вподобання.',
    subtitle: 'Що робити, якщо матеріалів бракує?',
    subtext: 'Тексти, професійну фотозйомку, оновлення логотипа та айдентику можна включити в проєкт. Ми допоможемо визначити, що зберегти, що оновити і який контент створити.',
    noteLabel: 'Корисно знати',
    note: 'Хто керує вашим доменом, хостингом і поточним сайтом? Якщо це попередній розробник – просто повідомте нам. Ми пояснимо, які доступи знадобляться та як безпечно їх передати.',
  },
  step5: {
    title: 'Обговоріть бюджет, строки та роботу сайту під час редизайну',
    text: 'Вартість редизайну залежить від стану поточного сайту, кількості сторінок, складності функцій та обсягу матеріалів, які потрібно створити.',
    example: 'Для архітектурного бюро пріоритетом може бути презентація портфоліо, а для приватної клініки – онлайн-запис, мультимовність і зручне представлення медичних послуг.',
    after: 'Тому на першій консультації корисно обговорити бюджетний діапазон: так ми запропонуємо рішення під ваші можливості й пріоритети. За потреби проєкт ділиться на етапи: спочатку основні сторінки та функції, згодом розширення сайту.',
    subtitle: 'Чи працюватиме поточний сайт під час редизайну?',
    subtext: 'Так, у більшості випадків. Новий сайт розробляємо в окремому тестовому середовищі, а поточна версія лишається доступною для клієнтів. Перехід плануємо після розробки й тестування. Для магазинів і бронювань заздалегідь узгоджуємо перенесення замовлень і даних.',
    seoTitle: 'Що станеться з позиціями в Google?',
    seoText: 'Збереження пошукової видимості – частина проєкту. Google Search Central радить планувати перенесення адрес, налаштовувати постійні перенаправлення й контролювати індексацію після запуску. Після масштабного оновлення можливі тимчасові коливання позицій.',
    yourStep: { label: 'Ваш крок', text: 'Чи входить SEO-міграція до комерційної пропозиції та хто контролюватиме результати після запуску.' },
  },
  step6: {
    title: 'Оберіть команду, якій зможете довірити проєкт',
    text: 'Портфоліо показує візуальний рівень студії. Для довгої співпраці важливо також, як команда працює, пояснює свої рішення й організовує комунікацію. Чи ставить дизайнер запитання про клієнтів, послуги та плани розвитку? Чи пояснює, чому пропонує саме таке рішення?',
    subtitle: 'Які запитання варто поставити дизайн-студії',
    table: {
      head: ['Запитання', 'Чому це важливо'],
      rows: [
        ['З чого починається робота?', 'Підхід команди до дослідження та проєктування'],
        ['Що входить у вартість?', 'Планування бюджету й додаткових витрат'],
        ['Коли потрібна моя участь?', 'Розподіл вашого часу'],
        ['Як тестуватимуть сайт?', 'Як перевірятимуть якість роботи'],
        ['Чи зможу я оновлювати інформацію сам?', 'Ваша самостійність після запуску'],
        ['Кому належатимуть сайт, домен і матеріали?', 'Контроль над цифровими активами компанії'],
        ['Яка підтримка після запуску?', 'Обслуговування й розвиток сайту'],
      ],
    },
    after: 'Ви ділитеся знаннями про компанію, берете участь у ключових рішеннях і погоджуєте результат. Команда організовує дослідження, проєктування, розробку й тестування. Ви продовжуєте займатися бізнесом, а ми працюємо над його цифровим представленням.',
    yourStep: { label: 'Ваш крок', text: 'Позначте в таблиці запитання, які для вас найважливіші, і поставте їх нам на першій зустрічі. На кожне ми відповімо конкретно – з прикладами з наших проєктів.' },
  },
  closing: {
    label: 'Підсумок',
    title: 'Кожен редизайн починається з діалогу',
    lead: 'Ваш сайт – частина бізнесу, який ви створюєте щодня.',
    paragraphs: [
      'Його оновлення має враховувати ваші амбіції, потреби клієнтів і можливості компанії.',
      'У Lindigo ми починаємо зі знайомства з вашим бізнесом. Аналізуємо поточний сайт, допомагаємо визначити пріоритети та пропонуємо рішення з урахуванням ваших завдань і бюджету. Від першої розмови до запуску ви розумієте кожен етап.',
    ],
    cta: 'Розкажіть нам про свій проєкт.',
    button: 'Обговорити редизайн',
  },
};

const redesignFr: RedesignArticleText = {
  meta: { rubric: 'Blog · Webdesign et stratégie', read: '6–7 min de lecture' },
  titleLines: ['Comment préparer', 'la refonte de votre', 'site web'],
  compactPhone: true,
  script: 'the guide',
  coverAlt: 'Site d’un barbier sur tablette, ordinateur portable et téléphone',
  stepLabel: 'Étape {n} / 06',
  exampleLabel: 'Par exemple',
  intro: {
    label: 'Lindigo Design Studio',
    paragraphs: [
      'Vous consultez le site de votre entreprise et constatez qu’il reflète de moins en moins votre activité actuelle. Vos services ont évolué, de nouveaux clients vous ont rejoints et votre équipe s’est agrandie. Votre site, lui, est resté tel qu’il était il y a quelques années.',
      'Plusieurs questions se posent : une modernisation du design suffit-elle ou vaut-il mieux recréer le site ? Quel sera le coût du projet ? Qu’en sera-t-il de votre positionnement sur Google ? Combien de temps devrez-vous consacrer au projet ?',
    ],
    quote: '« La préparation d’une refonte commence par les connaissances que vous possédez déjà : votre entreprise, vos clients et vos projets d’avenir. »',
    outro: 'Ces connaissances constituent la base de solutions concrètes.',
  },
  step1: {
    title: 'Identifiez ce qui doit évoluer',
    lead: 'Voici quelques situations courantes :',
    items: [
      'Vos clients vous appellent régulièrement pour obtenir des précisions sur vos services.',
      'La navigation sur votre site est difficile depuis un smartphone.',
      'La modification d’un tarif ou d’une photo nécessite l’intervention d’un développeur.',
      'Votre identité visuelle reflète insuffisamment la qualité de vos prestations.',
      'Votre entreprise s’est développée, tandis que la structure du site est restée identique.',
      'Vous recevez moins de demandes que prévu.',
    ],
    example: 'Le propriétaire d’un petit hôtel souhaite augmenter le nombre de réservations directes. Les difficultés peuvent venir d’un parcours de réservation complexe, d’un manque de photos des chambres, de conditions de séjour peu claires ou d’une visibilité limitée sur les moteurs de recherche. Un audit permettra d’identifier les changements les plus utiles.',
    subtitle: 'Une refonte complète est-elle toujours nécessaire ?',
    text: 'Parfois, la mise à jour de quelques pages clés suffit. Dans d’autres cas, il est préférable de revoir l’ensemble de la structure, des technologies et du système visuel. Le choix dépend de la nature des difficultés, des besoins des utilisateurs et des objectifs de l’entreprise.',
    extra: 'Le besoin de refonte se manifeste souvent dans les situations du quotidien professionnel.',
    compareLabel: 'Comparaison du site avant et après la refonte',
    beforeAlt: 'Site d’un barbier avant la refonte',
    afterAlt: 'Site d’un barbier après la refonte',
    yourStep: { label: 'Votre première étape', text: 'Notez quelques situations dans lesquelles votre site actuel crée des difficultés pour vous ou vos clients.' },
  },
  checklist: {
    label: 'Avant le rendez-vous',
    title: 'Checklist avant notre premier rendez-vous',
    lead: 'Quelques informations essentielles suffisent pour commencer. Nous aborderons le reste ensemble.',
    items: [
      'Lien vers votre site actuel',
      'Raisons qui vous amènent à envisager une refonte',
      'Attentes concernant votre futur site',
      'Informations sur votre entreprise, vos services et vos clients',
      'Éléments de marque, textes et photographies disponibles',
      'Exemples de sites qui vous plaisent',
      'Budget indicatif et délais souhaités',
    ],
    note: 'Cette liste sert de point de départ à notre premier échange. Une idée générale de votre futur site suffit pour commencer.',
  },
  step2: {
    title: 'Définissez le rôle de votre futur site',
    lead: 'Un site peut être une vitrine, un canal de vente, une plateforme de réservation ou un outil de service client.',
    text: 'Son rôle dépend du fonctionnement de votre entreprise et de vos perspectives de développement.',
    table: {
      head: ['Vos projets', 'Les possibilités de votre futur site'],
      rows: [
        ['Attirer davantage de clients', 'Présentation claire des services et prise de rendez-vous simplifiée'],
        ['Se développer à l’international', 'Site multilingue et adaptation des contenus'],
        ['Vendre en ligne', 'Catalogue, paiement et parcours de commande'],
        ['Développer une offre haut de gamme', 'Identité visuelle, portfolio et mise en valeur de votre expertise'],
        ['Réduire la charge de travail', 'Réservation en ligne, automatisation et rubriques informatives'],
      ],
    },
    after: 'Imaginez votre entreprise dans deux ou trois ans. Quels services souhaitez-vous développer ? Avec quels clients aimeriez-vous travailler ? Ces informations nous aideront à concevoir un site capable d’évoluer avec votre activité.',
    yourStep: { label: 'Votre prochaine étape', text: 'Décrivez simplement vos attentes concernant votre futur site. Nous définirons ensemble les indicateurs pertinents et les moyens de les mesurer.' },
  },
  step3: {
    title: 'Partagez votre connaissance de vos clients',
    text: 'Chaque jour, vous échangez avec les personnes qui choisissent vos produits ou vos services. Vous connaissez leurs questions, ce qu’elles apprécient dans votre travail et les éléments qui les aident à prendre une décision.',
    example: 'Une fleuriste remarque que ses clients posent souvent des questions sur la livraison le jour même, les fleurs de saison et les compositions sur mesure. Ces observations orientent la conception du catalogue, de la page d’accueil et du parcours de commande.',
    subtitle: 'Ce que nous aborderons lors du premier rendez-vous',
    items: [
      'Qui fait le plus souvent appel à votre entreprise ?',
      'Pourquoi vos clients vous choisissent-ils ?',
      'Quelles questions se posent-ils avant un achat ou une commande ?',
      'Quels produits ou services souhaitez-vous développer ?',
    ],
    after: 'Même en l’absence d’un service marketing, vous disposez déjà d’une expérience précieuse. Nous la compléterons par une étude de votre clientèle, de vos concurrents et de votre site actuel.',
  },
  quote: {
    text: 'Dans sa méthodologie Double Diamond, le Design Council britannique place l’étude des besoins humains au point de départ de la démarche de design : comprendre la situation et définir le problème, puis explorer et tester les solutions.',
    source: 'Design Council (Royaume-Uni), méthodologie Double Diamond',
    script: 'listen first',
  },
  step4: {
    title: 'Rassemblez les éléments dont vous disposez déjà',
    text: 'La refonte est une bonne occasion de revoir la manière dont votre entreprise est présentée en ligne. Avant de commencer notre collaboration, il est utile de réunir dans un même dossier :',
    items: [
      'Votre logo, vos couleurs de marque et votre charte graphique, si vous en disposez.',
      'Des photos de vos produits, de votre équipe, de vos locaux ou de vos réalisations.',
      'Des informations à jour sur votre entreprise, vos services et vos tarifs.',
      'Des avis clients, certificats, publications et projets réalisés.',
      'Des exemples de sites dont le style ou les fonctionnalités vous plaisent.',
    ],
    refs: 'Lorsque vous consultez des références, prêtez attention aux détails : typographie, photographie, ambiance, navigation ou manière de présenter les services. Le designer pourra ainsi mieux comprendre vos préférences.',
    subtitle: 'Que faire si certains éléments vous manquent ?',
    subtext: 'La rédaction de textes, une séance photo professionnelle, la modernisation du logo et la création d’une identité visuelle peuvent être intégrées au projet. Nous vous aiderons à déterminer quels éléments conserver, lesquels actualiser et quels contenus créer.',
    noteLabel: 'Bon à savoir',
    note: 'Qui gère votre nom de domaine, votre hébergement et votre site actuel ? Si votre ancien développeur s’en occupe, il suffit de nous en informer. Nous vous expliquerons quels accès seront nécessaires et comment les transmettre en toute sécurité.',
  },
  step5: {
    title: 'Abordez le budget, les délais et la continuité de votre site',
    text: 'Le coût d’une refonte dépend de l’état du site actuel, du nombre de pages, de la complexité des fonctionnalités et du volume de contenus à créer.',
    example: 'Pour un cabinet d’architecture, la priorité peut être la présentation de son portfolio. Pour une clinique privée, il peut s’agir de la prise de rendez-vous en ligne, du multilinguisme et d’une présentation claire des prestations médicales.',
    after: 'Évoquer une fourchette budgétaire dès la première consultation nous permet de proposer des solutions adaptées à vos moyens et à vos priorités. Si nécessaire, le projet peut être réalisé par étapes : d’abord les pages et fonctionnalités essentielles, puis les évolutions du site.',
    subtitle: 'Mon site actuel restera-t-il accessible pendant la refonte ?',
    subtext: 'Oui, dans la plupart des cas. Nous développons le nouveau site dans un environnement de test distinct, tandis que la version actuelle reste accessible à vos clients. Nous planifions la transition après le développement et les tests. Pour les boutiques en ligne et les plateformes de réservation, nous définissons à l’avance les modalités de transfert des commandes et des données.',
    seoTitle: 'Qu’en sera-t-il de mon positionnement sur Google ?',
    seoText: 'La préservation de votre visibilité sur les moteurs de recherche fait partie du projet. Google Search Central recommande de planifier la migration des URL, de mettre en place des redirections permanentes et de suivre l’indexation après la mise en ligne. Une refonte importante peut entraîner des fluctuations temporaires du positionnement.',
    yourStep: { label: 'Un point à clarifier', text: 'Vérifiez si la migration SEO est incluse dans le devis et qui assurera le suivi des résultats après la mise en ligne.' },
  },
  step6: {
    title: 'Choisissez une équipe à qui confier votre projet',
    text: 'Le portfolio témoigne du savoir-faire visuel d’un studio. Pour une collaboration durable, la manière dont l’équipe travaille, explique ses choix et organise les échanges compte tout autant. Le designer vous pose-t-il des questions sur vos clients, vos services et vos projets de développement ? Explique-t-il les raisons de ses recommandations ?',
    subtitle: 'Les questions à poser à un studio de design',
    table: {
      head: ['Question', 'Pourquoi c’est important'],
      rows: [
        ['Comment commence le projet ?', 'Comprendre l’approche de l’équipe en matière de recherche et de conception'],
        ['Que comprend le tarif ?', 'Prévoir le budget et les dépenses supplémentaires'],
        ['À quels moments ma participation sera-t-elle nécessaire ?', 'Organiser votre temps'],
        ['Comment le site sera-t-il testé ?', 'Comprendre comment la qualité sera vérifiée'],
        ['Pourrai-je mettre à jour les informations moi-même ?', 'Votre autonomie après la mise en ligne'],
        ['À qui appartiendront le site, le nom de domaine et les contenus ?', 'Garder la maîtrise des actifs numériques de votre entreprise'],
        ['Quel accompagnement est prévu après la mise en ligne ?', 'Assurer la maintenance et l’évolution du site'],
      ],
    },
    after: 'Vous partagez votre connaissance de l’entreprise, participez aux décisions clés et validez le résultat. L’équipe organise la recherche, la conception, le développement et les tests. Vous continuez à vous consacrer à votre activité pendant que nous travaillons sur sa présence numérique.',
  },
  closing: {
    label: 'En résumé',
    title: 'Toute refonte commence par un dialogue',
    lead: 'Votre site fait partie de l’entreprise que vous construisez chaque jour.',
    paragraphs: [
      'Sa refonte doit tenir compte de vos ambitions, des besoins de vos clients et des moyens de votre entreprise.',
      'Chez Lindigo, nous commençons par découvrir votre activité. Nous analysons votre site actuel, vous aidons à définir vos priorités et proposons des solutions adaptées à vos objectifs et à votre budget. Du premier échange à la mise en ligne, chaque étape vous est expliquée.',
    ],
    cta: 'Parlez-nous de votre projet.',
    button: 'Discuter de votre refonte',
  },
};

const redesignEn: RedesignArticleText = {
  meta: { rubric: 'Blog · Web design & strategy', read: '6–7 min read' },
  titleLines: ['How to prepare', 'for a website', 'redesign'],
  script: 'the guide',
  coverAlt: 'A barbershop website on a tablet, laptop and phone',
  stepLabel: 'Step {n} / 06',
  exampleLabel: 'For example',
  intro: {
    label: 'Lindigo Design Studio',
    paragraphs: [
      'You open your company’s website and realise that it no longer reflects the business you run today. Your services have evolved, new customers have arrived and your team has grown. Yet your website remains much as it was several years ago.',
      'Questions arise: is a design refresh enough, or would it be better to rebuild the website? How much will it cost? What will happen to your Google rankings? How much time will you need to devote to the project?',
    ],
    quote: '“Preparing for a redesign starts with the knowledge you already have: your business, your customers and your plans for the future.”',
    outro: 'This knowledge provides the foundation for practical solutions.',
  },
  step1: {
    title: 'Understand what needs to change',
    lead: 'Here are a few common situations:',
    items: [
      'Customers regularly call to clarify information about your services.',
      'Your website is difficult to use on a smartphone.',
      'Changing a price or photo requires help from a developer.',
      'Your visual style falls short of the quality of your services.',
      'Your company has expanded, while your website structure has stayed the same.',
      'You receive fewer enquiries than expected.',
    ],
    example: 'A small hotel owner wants more direct bookings. The issue could be a complicated booking process, too few room photographs, unclear booking conditions or limited search visibility. An audit will help identify which changes would deliver the greatest benefit.',
    subtitle: 'Is a complete redesign always necessary?',
    text: 'Sometimes updating a few key pages is enough. In other cases, reviewing the overall structure, technology and visual system makes more sense. The choice depends on the nature of the problems, user needs and business goals.',
    extra: 'The need for a redesign often becomes apparent in everyday business situations.',
    compareLabel: 'Website before and after the redesign',
    beforeAlt: 'Barbershop website before the redesign',
    afterAlt: 'Barbershop website after the redesign',
    yourStep: { label: 'Your first step', text: 'Write down a few situations in which your current website creates difficulties for you or your customers.' },
  },
  checklist: {
    label: 'Before the meeting',
    title: 'Your first meeting checklist',
    lead: 'A few essential details are enough to get started. We’ll work through the rest together.',
    items: [
      'Link to your current website',
      'Reasons for considering a redesign',
      'Expectations for your new website',
      'Information about your company, services and customers',
      'Existing brand assets, copy and photographs',
      'Examples of websites you like',
      'Estimated budget and preferred timeline',
    ],
    note: 'This checklist is a starting point for our first conversation. Even a general idea of your future website is enough to begin.',
  },
  step2: {
    title: 'Define what your business needs from a new website',
    lead: 'A website can be a showcase, a sales channel, a booking platform or part of your customer service.',
    text: 'Its role depends on how your business operates and where you want to take it.',
    table: {
      head: ['Your plans', 'What your new website can offer'],
      rows: [
        ['More customers', 'Clear service information and easy appointment booking'],
        ['International markets', 'Multiple languages and localised content'],
        ['Online sales', 'Product catalogue, payments and checkout'],
        ['Premium positioning', 'Brand identity, portfolio and presentation of expertise'],
        ['Reduced workload', 'Online booking, automation and information resources'],
      ],
    },
    after: 'Imagine your business in two or three years. Which services will you develop? Which customers would you like to work with? This information will help us design a website with room to grow.',
    yourStep: { label: 'Your next step', text: 'Describe what you expect from your new website in your own words. We’ll define the relevant metrics and how to measure them together.' },
  },
  step3: {
    title: 'Share what you know about your customers',
    text: 'Every day, you interact with people who choose your products or services. You know what questions they ask, what they value about your work and what helps them make a decision.',
    example: 'A florist notices that customers often ask about same-day delivery, seasonal flowers and bespoke arrangements. These observations inform the catalogue, homepage and checkout process.',
    subtitle: 'What we’ll discuss at our first meeting',
    items: [
      'Who typically contacts your company?',
      'Why do customers choose you?',
      'What questions arise before a purchase or booking?',
      'Which products or services would you like to develop?',
    ],
    after: 'Whether or not you have a marketing department, you already have valuable practical experience. We’ll complement it with research into your audience, competitors and current website.',
  },
  quote: {
    text: 'The UK’s Design Council places research into people’s needs at the heart of its Double Diamond methodology: first understand the situation and define the challenge, then explore and test solutions.',
    source: 'Design Council (UK), Double Diamond methodology',
    script: 'listen first',
  },
  step4: {
    title: 'Gather the materials you already have',
    text: 'A redesign is a good opportunity to review how your company is represented online. Before we begin working together, it helps to gather the following in one folder:',
    items: [
      'Your logo, brand colours and brand guidelines, if available.',
      'Photographs of products, your team, premises or completed work.',
      'Up-to-date information about your company, services and prices.',
      'Customer testimonials, certificates, publications and completed projects.',
      'Examples of websites whose style or features you like.',
    ],
    refs: 'When looking at references, focus on specific details: typography, photography, atmosphere, navigation or the way services are presented. This helps the designer understand your preferences.',
    subtitle: 'What if you need additional materials?',
    subtext: 'Copywriting, professional photography, logo updates and visual identity design can all be included in the project. We’ll help you decide what to keep, what to update and what content to create.',
    noteLabel: 'Good to know',
    note: 'Who manages your domain, hosting and current website? If your previous developer handles these, simply let us know. We’ll explain which access permissions are needed and how to share them securely.',
  },
  step5: {
    title: 'Discuss the budget, timeline and website continuity',
    text: 'The cost of a redesign depends on the condition of your current website, the number of pages, the complexity of its features and the amount of content to be created.',
    example: 'An architecture practice may prioritise its portfolio, while a private clinic may need online appointment booking, multiple languages and a clear presentation of medical services.',
    after: 'Discussing a budget range during the first consultation helps us propose solutions suited to your resources and priorities. Where appropriate, the project can be delivered in phases: key pages and features first, followed by further expansion.',
    subtitle: 'Will my current website remain available during the redesign?',
    subtext: 'Yes, in most cases. We develop the new website in a separate testing environment while the existing version remains available to customers. We plan the transition once development and testing are complete. For online shops and booking platforms, we agree in advance on how to transfer orders and data.',
    seoTitle: 'What will happen to my Google rankings?',
    seoText: 'Preserving search visibility is part of the project. Google Search Central recommends planning URL migrations, setting up permanent redirects and monitoring indexing after launch. Major updates may cause temporary fluctuations in rankings.',
    yourStep: { label: 'Clarify this point', text: 'Ask whether SEO migration is included in the proposal and who will monitor results after launch.' },
  },
  step6: {
    title: 'Choose a team you can trust with your project',
    text: 'A portfolio shows a studio’s visual expertise. For a lasting partnership, how the team works, explains its decisions and manages communication matters just as much. Does the designer ask about your customers, services and growth plans? Do they explain why they recommend a particular solution?',
    subtitle: 'Questions to ask a design studio',
    table: {
      head: ['Question', 'Why it matters'],
      rows: [
        ['How does the project begin?', 'The team’s approach to research and design'],
        ['What is included in the price?', 'Budget planning and additional costs'],
        ['When will my involvement be needed?', 'Managing your time'],
        ['How will the website be tested?', 'How the quality of the work will be checked'],
        ['Can I update the information myself?', 'Your independence after launch'],
        ['Who will own the website, domain and materials?', 'Control over your company’s digital assets'],
        ['What support is available after launch?', 'Website maintenance and development'],
      ],
    },
    after: 'You share your knowledge of the company, take part in key decisions and approve the result. The team organises research, design, development and testing. You continue running your business while we work on its digital presence.',
  },
  closing: {
    label: 'In summary',
    title: 'Every redesign starts with a conversation',
    lead: 'Your website is part of the business you build every day.',
    paragraphs: [
      'Its redesign should reflect your ambitions, your customers’ needs and your company’s resources.',
      'At Lindigo, we start by getting to know your business. We analyse your current website, help you identify priorities and propose solutions tailored to your goals and budget. From the first conversation to launch, you understand every stage of the process.',
    ],
    cta: 'Tell us about your project.',
    button: 'Discuss your redesign',
  },
};

export const redesignArticleText: Record<Locale, RedesignArticleText> = {
  uk: redesignUk,
  fr: redesignFr,
  en: redesignEn,
};
