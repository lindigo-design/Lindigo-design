/**
 * Спільні тексти шаблону статті блогу (src/components/blog/ArticlePage.astro і блоки src/components/blog/article/).
 * Тексти самих статей — у Keystatic (src/content/blog/<мова>/<slug>.mdoc).
 * Шапка — за Figma «Стаття · Editorial · Dark · виправлена» (179:25697): хлібні крихти, «Поділитися», факти.
 */
import type { Locale } from './ui';

export interface ArticleText {
  crumbsHome: string;
  crumbsBlog: string;
  crumbsLabel: string;
  facts: { published: string; author: string; topic: string; reading: string };
  /** Час читання в шапці статті: «{n} хв» */
  readingTime: string;
  /** Мітка блоку «Example» */
  example: string;
  alsoTitle: string;
  allArticles: string;
  /** Мова для дат: «18 грудня 2026» */
  dateLocale: string;
}

export const articleText: Record<Locale, ArticleText> = {
  uk: {
    crumbsHome: 'Головна',
    crumbsBlog: 'Блог',
    crumbsLabel: 'Хлібні крихти',
    facts: { published: 'Опубліковано', author: 'Автор', topic: 'Тема', reading: 'Читання' },
    readingTime: '{n} хв',
    example: 'Наприклад',
    alsoTitle: 'Читайте також',
    allArticles: 'Усі статті',
    dateLocale: 'uk-UA',
  },
  fr: {
    crumbsHome: 'Accueil',
    crumbsBlog: 'Blog',
    crumbsLabel: 'Fil d’Ariane',
    facts: { published: 'Publié le', author: 'Auteur', topic: 'Thème', reading: 'Lecture' },
    readingTime: '{n}\u00A0min',
    example: 'Par exemple',
    alsoTitle: 'À lire également',
    allArticles: 'Tous les articles',
    dateLocale: 'fr-FR',
  },
  en: {
    crumbsHome: 'Home',
    crumbsBlog: 'Blog',
    crumbsLabel: 'Breadcrumbs',
    facts: { published: 'Published', author: 'Author', topic: 'Topic', reading: 'Reading time' },
    readingTime: '{n} min',
    example: 'For example',
    alsoTitle: 'Read also',
    allArticles: 'All articles',
    dateLocale: 'en-GB',
  },
};

/** «18 грудня 2026» / «18 décembre 2026» / «18 December 2026» (без «р.» в українській) */
export const formatDate = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(articleText[locale].dateLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(date)
    .replace(/\s*р\.$/, '');

/**
 * Типографіка текстів статті: однолітерні слова не лишаються в кінці рядка, останнє слово абзацу — не саме;
 * французька — нерозривний пробіл перед : ; ? ! » і після «
 */
export const nb = (s: string) =>
  s
    .replace(/(?<=^|[\s«(])(\p{L})\s/gu, '$1\u00A0')
    .replace(/ ([:;?!»])/g, '\u00A0$1')
    .replace(/« /g, '«\u00A0')
    .replace(/ (\S+)$/, '\u00A0$1');

/** Мова сторінки, на якій стоїть блок (fr — без префікса) */
export const pageLocale = (current: string | undefined): Locale => (current === 'en' || current === 'uk' ? current : 'fr');
