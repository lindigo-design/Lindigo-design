import type { Locale } from './ui';
import type { BlogCategory } from '../data/blog';

/**
 * Тексти сторінки блогу зі списком статей (Figma 83:46338). Самі статті (назви, описи, текст) — у Keystatic,
 * src/content/blog/<мова>/<slug>.mdoc; спільні тексти шаблону статті — src/i18n/article.ts.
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
  },
};
