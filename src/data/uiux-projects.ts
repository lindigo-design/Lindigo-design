import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';
import datatixx from '../assets/services/ui-ux/datatixx.jpg';
import frelia from '../assets/services/ui-ux/frelia.jpg';
import solvia from '../assets/services/ui-ux/solvia.jpg';
import atlasona from '../assets/services/ui-ux/atlasona.jpg';
import staryLev from '../assets/services/ui-ux/stary-lev.jpg';
import greenthumbhub from '../assets/services/ui-ux/greenthumbhub.jpg';
import smart from '../assets/services/ui-ux/smart.jpg';

/**
 * Проєкти блоку «Проєкти» сторінки UI/UX (Figma «Lindigo design new site», 12:4039).
 * Тексти (опис, «що зробили») — у ui[locale].uiux.projects.texts за slug.
 * Обкладинки — цілі зображення (картки вищі, ніж у макеті), показуються з object-fit: cover.
 * Сфера — ключ ui[locale].uiux.projects.categories; фільтр показує лише сфери з переліку filterCategories.
 */
export type UiuxCategory = 'finance' | 'education' | 'ecommerce' | 'health' | 'home';

export interface UiuxProject {
  slug: string;
  /** Назва — власна назва проєкту; якщо в різних мовах різна — об'єкт за мовою (projectTitle) */
  title: string | Record<Locale, string>;
  category: UiuxCategory;
  platform: 'app' | 'web';
  cover: ImageMetadata;
  /** Клієнтський проєкт (велика картка) чи власний / концепт */
  client?: boolean;
}

/** Назва проєкту потрібною мовою */
export const projectTitle = (p: UiuxProject, locale: Locale) => (typeof p.title === 'string' ? p.title : p.title[locale]);

/** Порядок кнопок фільтра (Figma) */
export const filterCategories: UiuxCategory[] = ['finance', 'education', 'ecommerce', 'health'];

/** Порядок — як у Figma «Lindigo design new site» (12:4039): клієнтський, далі власні по три в ряд */
export const uiuxProjects: UiuxProject[] = [
  { slug: 'datatixx', title: 'DataTixx', category: 'finance', platform: 'web', cover: datatixx, client: true },
  { slug: 'frelia-ux-ui-design', title: 'Frelia', category: 'health', platform: 'app', cover: frelia },
  { slug: 'atlasona', title: 'Atlasona', category: 'ecommerce', platform: 'app', cover: atlasona },
  { slug: 'greenthumbhub', title: 'GreenThumbHub', category: 'home', platform: 'web', cover: greenthumbhub },
  { slug: 'solvia', title: 'Solvia', category: 'health', platform: 'web', cover: solvia },
  // Назва перекладена (рішення Яни 24.11.2026)
  { slug: 'stary-lev', title: { uk: 'Видавництво Старого Лева', en: 'The Old Lion Publishing House', fr: 'The Old Lion Publishing House' }, category: 'education', platform: 'app', cover: staryLev },
  { slug: 'smart', title: 'SMART', category: 'education', platform: 'web', cover: smart },
];
