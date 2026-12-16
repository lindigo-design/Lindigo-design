import type { ImageMetadata } from 'astro';
import redesignFlorist from '../assets/blog/redesign-florist.jpg';
import luigiContessi from '../assets/works/covers/luigi-contessi.jpg';
import fleursDeMatisa from '../assets/works/covers/fleurs-de-matisa.jpg';
import haulOffroad from '../assets/works/covers/haul-offroad.jpg';
import coeurDeCafe from '../assets/works/covers/coeur-de-cafe.jpg';
import photoShoot from '../assets/services/photo/stages.jpg';
import frelia from '../assets/services/ui-ux/frelia.jpg';

/**
 * Статті блогу (Figma «Lindigo design new site», «Блог · Editorial», 83:46338; 14.12.2026).
 * Назви й описи — у src/i18n/blog.ts за slug. Порядок — як у макеті: перша — головна стаття,
 * далі сітка рядками зліва направо (Figma «Блог · Editorial · v2», 16.12.2026): стаття n стоїть у колонці n % 3.
 * Сторінка статті поки є лише для першої (ready); решта веде на заглушку (src/data/stubs.ts).
 */
export type BlogCategory = 'uiux' | 'sites' | 'shops' | 'branding' | 'photo' | 'process';

/** Порядок рубрик фільтра (Figma) */
export const blogCategories: BlogCategory[] = ['uiux', 'sites', 'shops', 'branding', 'photo', 'process'];

export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  /** Хвилин читання */
  minutes: number;
  cover: ImageMetadata;
  /** Висота обкладинки в сітці блогу: --aspect-blog-cover-<shape> */
  shape: 'm' | 'l' | 's' | 'wide' | 'tall';
  /** Сторінка статті вже зверстана */
  ready?: boolean;
}

export const blogArticles: BlogArticle[] = [
  { slug: 'preparer-refonte-site', category: 'sites', minutes: 8, cover: redesignFlorist, shape: 'm', ready: true },
  { slug: 'prix-site-web', category: 'sites', minutes: 6, cover: luigiContessi, shape: 'm' },
  { slug: 'logobook', category: 'branding', minutes: 5, cover: fleursDeMatisa, shape: 'l' },
  { slug: 'shopify-ou-code', category: 'shops', minutes: 7, cover: haulOffroad, shape: 'wide' },
  { slug: 'refonte-logo', category: 'branding', minutes: 4, cover: coeurDeCafe, shape: 'm' },
  { slug: 'difference-ux-ui', category: 'uiux', minutes: 5, cover: frelia, shape: 's' },
  { slug: 'preparer-shooting-photo', category: 'photo', minutes: 4, cover: photoShoot, shape: 'tall' },
];

export const blogPath = (slug: string) => `/blog/${slug}/`;

/** Шляхи статей, яких ще немає, — для заглушок */
export const blogStubPaths = blogArticles.filter((a) => !a.ready).map((a) => blogPath(a.slug));
