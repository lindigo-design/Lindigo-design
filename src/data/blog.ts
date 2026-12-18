/**
 * Блог: рубрики, картка статті й адреса. Самі статті — у Keystatic (src/content/blog/<мова>/<slug>.mdoc),
 * їх читає src/data/blog-entries.ts.
 */
import type { ImageMetadata } from 'astro';

export type BlogCategory = 'uiux' | 'sites' | 'shops' | 'branding' | 'photo' | 'process';

export const blogCategories: BlogCategory[] = ['uiux', 'sites', 'shops', 'branding', 'photo', 'process'];

/** Картка статті (список блогу, «Читайте також», блок «Блог» на сторінці «Роботи») */
export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  /** Хвилин читання; 0 — текст ще не написано */
  minutes: number;
  cover: ImageMetadata;
  /** Висота обкладинки в сітці блогу: --aspect-blog-cover-<shape> */
  shape: 'm' | 'l' | 's' | 'wide' | 'tall';
  /** Текст статті написано (інакше картка веде на заглушку) */
  ready: boolean;
  title: string;
  excerpt: string;
}

export const blogPath = (slug: string) => `/blog/${slug}/`;
