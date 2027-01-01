import type { Locale } from './ui';
import type { WorkSphere, WorkType } from '../data/work-taxonomy';

/**
 * Тексти сторінки «Роботи» (/realisations/). Українські — з Figma «Lindigo design new site»
 * («Роботи · Editorial · Dark · v2 фільтр зверху», 78:40381; 14.12.2026).
 * TODO: французькі й англійські — чернетки, вичитати власниці.
 * Результат фільтра — за формою множини (Intl.PluralRules): {n} — кількість.
 */
export interface WorksText {
  meta: { title: string; description: string };
  hero: { crumbs: [string, string]; crumbsLabel: string; counter: string; title: string; script: string; lead: string };
  filters: {
    label: string;
    /** Підпис кнопки «Фільтри», коли є вибрані пункти: вона скидає все */
    resetAll: string;
    type: string;
    sphere: string;
    reset: string;
    /** «Показати {n}» */
    show: string;
    /** «Показано {n} проєктів» за формою множини */
    result: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
    /** Телефон: коротко «{n} проєктів» поруч із кнопкою «Фільтри» */
    count: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
    /** Телефон, шторка: «Показати {n} проєктів» */
    showSheet: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
    /** Телефон, шторка: підпис кнопки-хрестика */
    close: string;
    /** Телефон: підпис хрестика на вибраному фільтрі, {name} — назва */
    remove: string;
    empty: string;
    emptyReset: string;
  };
  types: Record<WorkType, string>;
  spheres: Record<WorkSphere, string>;
  modules: Record<'branding' | 'sites' | 'apps', { label: string; title: string; text: string; link: string }>;
  featured: { tags: string; text: string; link: string };
  /** Модуль «Нові проєкти»: кейси з Keystatic, яких немає серед зверстаних карток (з'являється, коли такі є) */
  fresh: { label: string; title: string; text: string };
  /** Секція «Оновлення портфоліо» перед блогом: три найновіші кейси з Keystatic (WorksUpdates.astro) */
  updates: { label: string };
  blog: { eyebrow: string; heading: string; title: string; text: string; read: string; links: [string, string, string, string]; listLabel: string };
  instagram: { label: string; link: string };
}

export const worksText: Record<Locale, WorksText> = {
  uk: {
    meta: {
      title: 'Роботи – Lindigo Design',
      description: 'Сайти, інтернет-магазини, бренди й застосунки студії Lindigo Design. Оберіть тип роботи або сферу, щоб побачити проєкти, схожі на ваш.',
    },
    hero: {
      crumbs: ['Головна', 'Роботи'],
      crumbsLabel: 'Ви тут',
      counter: 'Брендинг · сайти · застосунки',
      title: 'Роботи',
      script: 'case by case',
      lead: 'Сайти, магазини, бренди й застосунки, які ми зробили для клієнтів і для себе. Оберіть тип роботи або сферу, щоб побачити проєкти, схожі на ваш.',
    },
    filters: {
      label: 'Фільтри',
      resetAll: 'Скинути всі фільтри',
      type: 'Тип роботи',
      sphere: 'Сфера',
      reset: 'Скинути',
      show: 'Показати {n}',
      result: { one: 'Показано {n} проєкт', few: 'Показано {n} проєкти', many: 'Показано {n} проєктів', other: 'Показано {n} проєкту' },
      count: { one: '{n} проєкт', few: '{n} проєкти', many: '{n} проєктів', other: '{n} проєкту' },
      showSheet: { one: 'Показати {n} проєкт', few: 'Показати {n} проєкти', many: 'Показати {n} проєктів', other: 'Показати {n} проєкту' },
      close: 'Закрити фільтри',
      remove: 'Прибрати фільтр «{name}»',
      empty: 'Таких проєктів поки немає. Спробуйте інший тип роботи або сферу.',
      emptyReset: 'Показати всі роботи',
    },
    types: {
      sites: 'Сайти',
      shops: 'Інтернет-магазини',
      apps: 'Застосунки й вебсервіси',
      branding: 'Брендинг і логотипи',
      photo: 'Фото й відео контент',
    },
    spheres: {
      flowers: 'Квіти й подарунки',
      beauty: 'Краса й догляд',
      art: 'Мистецтво й подарунки',
      restaurants: 'Ресторани й кафе',
      finance: 'Фінанси й аналітика',
      lifestyle: 'Lifestyle',
      auto: 'Авто й off-road',
      ecommerce: 'E-commerce',
      health: 'Здоров’я й добробут',
      education: 'Освіта й культура',
      garden: 'Садівництво',
      tech: 'Технології й AI',
    },
    modules: {
      branding: {
        label: 'Брендинг і логотипи',
        title: 'Кожен бренд має свою історію.',
        text: 'Від логотипа до логобука: усе, щоб бренд виглядав однаково й упевнено скрізь.',
        link: 'Усі бренди',
      },
      sites: {
        label: 'Сайти й інтернет-магазини',
        title: 'Сайти, які приводять клієнтів.',
        text: 'Сайти, які пояснюють, що ви пропонуєте, і працюють на вас навіть уночі.',
        link: 'Усі сайти',
      },
      apps: {
        label: 'Застосунки й вебсервіси',
        title: 'Продукти, якими зручно користу\u00ADватись.',
        text: 'Мобільні застосунки й сервіси, перевірені на прототипах ще до розробки.',
        link: 'Усі застосунки',
      },
    },
    featured: { tags: 'Сайт і брендинг · Фінанси й аналітика', text: 'Бренд і сайт для платформи економічної аналітики.', link: 'Дивитися кейс' },
    updates: { label: 'Оновлення портфоліо' },
    fresh: { label: 'Нові проєкти', title: 'Свіжі роботи студії', text: 'Останні кейси, які ми додали в портфоліо.' },
    blog: {
      eyebrow: 'Перш ніж обрати',
      heading: 'Блог',
      title: 'Як підготуватися до редизайну сайту',
      text: 'Що зібрати до першої зустрічі, які питання поставити собі й команді та як зрозуміти, що сайт справді треба змінювати.',
      read: 'Читати статтю',
      links: ['9 ознак того, що вашому сайту потрібен редизайн', 'Що таке логобук і навіщо він малому бізнесу', 'З чого складається ціна сайту', 'Усі статті'],
      listLabel: 'Статті блогу',
    },
    instagram: { label: 'Instagram · останні публікації', link: 'Підписатися' },
  },

  // TODO: чернетка, вичитати власниці
  fr: {
    meta: {
      title: 'Réalisations – Lindigo Design',
      description: 'Sites, boutiques en ligne, marques et applications du studio Lindigo Design. Choisissez un type de projet ou un secteur pour voir des réalisations proches de la vôtre.',
    },
    hero: {
      crumbs: ['Accueil', 'Réalisations'],
      crumbsLabel: 'Vous êtes ici',
      counter: 'Branding · sites · applications',
      title: 'Réalisations',
      script: 'case by case',
      lead: 'Sites, boutiques en ligne, marques et applications créés pour nos clients et pour nous. Choisissez un type de projet ou un secteur pour voir des réalisations proches de la vôtre.',
    },
    filters: {
      label: 'Filtres',
      resetAll: 'Réinitialiser tous les filtres',
      type: 'Type de projet',
      sphere: 'Secteur',
      reset: 'Réinitialiser',
      show: 'Afficher {n}',
      result: { one: '{n} projet affiché', other: '{n} projets affichés' },
      // TODO relecture FR : count, showSheet, close, remove
      count: { one: '{n}\u00A0projet', other: '{n}\u00A0projets' },
      showSheet: { one: 'Afficher {n}\u00A0projet', other: 'Afficher {n}\u00A0projets' },
      close: 'Fermer les filtres',
      remove: 'Retirer le filtre «\u00A0{name}\u00A0»',
      empty: 'Pas encore de projet de ce type. Essayez un autre type ou un autre secteur.',
      emptyReset: 'Voir toutes les réalisations',
    },
    types: {
      sites: 'Sites web',
      shops: 'Boutiques en ligne',
      apps: 'Applications et services web',
      branding: 'Branding et logos',
      photo: 'Photo et vidéo',
    },
    spheres: {
      flowers: 'Fleurs et cadeaux',
      beauty: 'Beauté et soins',
      art: 'Art et cadeaux',
      restaurants: 'Restaurants et cafés',
      finance: 'Finance et analyse',
      lifestyle: 'Lifestyle',
      auto: 'Auto et tout-terrain',
      ecommerce: 'E-commerce',
      health: 'Santé et bien-être',
      education: 'Éducation et culture',
      garden: 'Jardinage',
      tech: 'Technologies et IA',
    },
    modules: {
      branding: {
        label: 'Branding et logos',
        title: 'Chaque marque a son histoire.',
        text: 'Du logo au logobook\u00A0: tout pour que la marque reste cohérente et sûre d’elle partout.',
        link: 'Toutes les marques',
      },
      sites: {
        label: 'Sites et boutiques en ligne',
        title: 'Des sites qui amènent des clients.',
        text: 'Des sites qui expliquent ce que vous proposez et travaillent pour vous, même la nuit.',
        link: 'Tous les sites',
      },
      apps: {
        label: 'Applications et services web',
        title: 'Des produits agréables à utiliser.',
        text: 'Applications mobiles et services testés sur prototype avant le développement.',
        link: 'Toutes les applications',
      },
    },
    featured: { tags: 'Site et branding · Finance et analyse', text: 'Marque et site pour une plateforme d’analyse économique.', link: 'Voir le projet' },
    updates: { label: 'Mises à jour du portfolio' },
    fresh: { label: 'Nouveaux projets', title: 'Les dernières réalisations du studio', text: 'Les derniers projets ajoutés à notre portfolio.' },
    blog: {
      eyebrow: 'Avant de choisir',
      heading: 'Blog',
      title: 'Comment préparer la refonte de votre site',
      text: 'Ce qu’il faut réunir avant le premier rendez-vous, les questions à vous poser, à vous et à votre équipe, et comment savoir si votre site doit vraiment changer.',
      read: 'Lire l’article', // ЧЕРНЕТКА, на вичитку
      links: ['9 signes que votre site a besoin d’une refonte' /* ЧЕРНЕТКА */, 'Qu’est-ce qu’un logobook et à quoi sert-il pour une petite entreprise', 'De quoi se compose le prix d’un site', 'Tous les articles'],
      listLabel: 'Articles du blog',
    },
    instagram: { label: 'Instagram · dernières publications', link: 'Nous suivre' },
  },

  // TODO: чернетка, вичитати власниці
  en: {
    meta: {
      title: 'Work – Lindigo Design',
      description: 'Websites, online shops, brands and apps by Lindigo Design studio. Pick a type of work or an industry to see projects like yours.',
    },
    hero: {
      crumbs: ['Home', 'Work'],
      crumbsLabel: 'You are here',
      counter: 'Branding · websites · apps',
      title: 'Work',
      script: 'case by case',
      lead: 'Websites, online shops, brands and apps we made for clients and for ourselves. Pick a type of work or an industry to see projects like yours.',
    },
    filters: {
      label: 'Filters',
      resetAll: 'Reset all filters',
      type: 'Type of work',
      sphere: 'Industry',
      reset: 'Reset',
      show: 'Show {n}',
      result: { one: 'Showing {n} project', other: 'Showing {n} projects' },
      // TODO proofread EN: count, showSheet, close, remove
      count: { one: '{n} project', other: '{n} projects' },
      showSheet: { one: 'Show {n} project', other: 'Show {n} projects' },
      close: 'Close filters',
      remove: 'Remove filter “{name}”',
      empty: 'No projects like this yet. Try another type of work or industry.',
      emptyReset: 'Show all work',
    },
    types: {
      sites: 'Websites',
      shops: 'Online shops',
      apps: 'Apps and web services',
      branding: 'Branding and logos',
      photo: 'Photo and video content',
    },
    spheres: {
      flowers: 'Flowers and gifts',
      beauty: 'Beauty and care',
      art: 'Art and gifts',
      restaurants: 'Restaurants and cafés',
      finance: 'Finance and analytics',
      lifestyle: 'Lifestyle',
      auto: 'Cars and off-road',
      ecommerce: 'E-commerce',
      health: 'Health and wellbeing',
      education: 'Education and culture',
      garden: 'Gardening',
      tech: 'Technology and AI',
    },
    modules: {
      branding: {
        label: 'Branding and logos',
        title: 'Every brand has its own story.',
        text: 'From logo to logo book: everything a brand needs to look consistent and confident everywhere.',
        link: 'All brands',
      },
      sites: {
        label: 'Websites and online shops',
        title: 'Websites that bring clients.',
        text: 'Websites that explain what you offer and work for you even at night.',
        link: 'All websites',
      },
      apps: {
        label: 'Apps and web services',
        title: 'Products that are easy to use.',
        text: 'Mobile apps and services tested on prototypes before development.',
        link: 'All apps',
      },
    },
    featured: { tags: 'Website and branding · Finance and analytics', text: 'Brand and website for an economic analytics platform.', link: 'View case' },
    updates: { label: 'Portfolio updates' },
    fresh: { label: 'New projects', title: 'The studio’s latest work', text: 'The latest case studies added to our portfolio.' },
    blog: {
      eyebrow: 'Before you choose',
      heading: 'Blog',
      title: 'How to prepare for a website redesign',
      text: 'What to gather before the first meeting, which questions to ask yourself and your team, and how to tell if your site really needs to change.',
      read: 'Read the article', // ЧЕРНЕТКА, на вичитку
      links: ['9 signs your website needs a redesign' /* ЧЕРНЕТКА */, 'What a logo book is and why a small business needs one', 'What makes up the price of a website', 'All articles'],
      listLabel: 'Blog articles',
    },
    instagram: { label: 'Instagram · latest posts', link: 'Follow' },
  },
};

/** Адреси статей блогу (поки заглушки): стаття з фото, дві інші й усі статті */
// Статті «9 ознак…» ще немає — поки веде на статтю про підготовку до редизайну
export const blogPaths = ['/blog/preparer-refonte-site/', '/blog/logobook/', '/blog/prix-site-web/', '/blog/'] as const;
export const blogReadPath = '/blog/preparer-refonte-site/';
