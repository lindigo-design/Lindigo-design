/**
 * Колекція статей «blog»: src/content/blog/<мова>/<slug>.mdoc (Keystatic, keystatic/blog.ts), id — "<мова>/<slug>".
 * Картинки — src/assets/blog/<slug>/. Текст статті може бути порожнім: тоді картка веде на заглушку.
 *
 * Колекція кейсів «work»: файли, які пише Keystatic (keystatic.config.ts), — src/content/work/<мова>/<slug>.mdoc.
 * id запису — "<мова>/<slug>". Картинки — src/assets/work/<slug>/ (шлях у полі відносний до файлу кейса).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { workSchema } from './data/work-schema';
import { blogSchema } from './data/blog-schema';

const work = defineCollection({
  loader: glob({ pattern: '{fr,en,uk}/*.mdoc', base: './src/content/work' }),
  schema: ({ image }) => workSchema(image()),
});

const blog = defineCollection({
  loader: glob({ pattern: '{fr,en,uk}/*.mdoc', base: './src/content/blog' }),
  schema: ({ image }) => blogSchema(image()),
});

export const collections = { work, blog };
