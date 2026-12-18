/**
 * Статті блогу з Keystatic (колекція «blog», src/content.config.ts) для однієї мови.
 * - Чернетки (draft) на сайт не потрапляють; у `npm run dev` їх видно.
 * - Порядок — за датою публікації, найновіша перша (вона ж — головна стаття на сторінці блогу).
 * - Стаття без тексту — це картка, яка веде на заглушку «скоро» (сторінка статті не збирається).
 * - Час читання рахується з тексту: ~200 слів за хвилину, з округленням угору.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { blogPath, type BlogArticle } from './blog';
import type { Locale } from '../i18n/ui';

export type BlogEntry = CollectionEntry<'blog'>;

/** "uk/prix-site-web" → "prix-site-web" */
export const blogSlug = (id: string) => id.split('/').pop()!;

export async function blogEntries(locale: Locale) {
  const entries = await getCollection('blog', (e) => e.id.startsWith(`${locale}/`) && (import.meta.env.DEV || !e.data.draft));
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

/** Чи написано текст статті (інакше — картка із заглушкою) */
export const hasText = (e: BlogEntry) => Boolean(e.body?.trim());

const WORDS_PER_MINUTE = 200;

/** Слова тексту статті: без назв блоків і полів Markdoc, шляхів до картинок і розмітки Markdown */
export function readingMinutes(e: BlogEntry) {
  const text = (e.body ?? '')
    .replace(/"[^"]*\.(?:jpe?g|png|webp|avif|gif)"/gi, ' ')
    .replace(/\b[a-zA-Z]+=/g, ' ')
    .replace(/\{%\s*\/?\s*[a-zA-Z]+/g, ' ')
    .replace(/[{}%[\]()#*_|>=/"]/g, ' ');
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}’'\-]*/gu)?.length ?? 0;
  return words ? Math.ceil(words / WORDS_PER_MINUTE) : 0;
}

/** Висота обкладинок у сітці блогу за порядком (після головної статті), як у макеті «Блог · Editorial · v2» */
const SHAPES: BlogArticle['shape'][] = ['m', 'l', 'wide', 'm', 's', 'tall'];

export function toCard(e: BlogEntry, index: number): BlogArticle {
  const ready = hasText(e);
  return {
    slug: blogSlug(e.id),
    category: e.data.category,
    minutes: ready ? readingMinutes(e) : 0,
    cover: e.data.cover,
    shape: SHAPES[(index + SHAPES.length - 1) % SHAPES.length],
    ready,
    title: e.data.title,
    excerpt: e.data.summary,
  };
}

/** Картки статей мовою: найновіша перша */
export async function blogCards(locale: Locale) {
  return (await blogEntries(locale)).map(toCard);
}

/** Адреси статей без тексту — для заглушок цієї мови */
export async function blogStubPaths(locale: Locale) {
  return (await blogEntries(locale)).filter((e) => !hasText(e)).map((e) => blogPath(blogSlug(e.id)));
}

/**
 * Картинки статей: src/assets/blog/<slug>/… У блоках Markdoc (Photo, Before / after) шлях записаний рядком,
 * як його зберіг Keystatic: "../../../assets/blog/<slug>/<файл>". Тут він перетворюється на картинку для <Image>.
 */
const files = import.meta.glob<ImageMetadata>('/src/assets/blog/**/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  import: 'default',
});
const byPath = new Map(Object.entries(files).map(([path, img]) => [path.slice('/src/assets/blog/'.length), img]));

export function blogImage(src: string): ImageMetadata {
  const key = src.replace(/^.*?assets\/blog\//, '');
  const img = byPath.get(key);
  if (!img) {
    throw new Error(
      `Картинки статті не знайдено: ${src}. Вона має лежати в src/assets/blog/${key}. ` +
        'Можливо, її замінили або видалили в іншій мовній версії статті в Keystatic.',
    );
  }
  return img;
}
