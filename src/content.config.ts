/**
 * Колекція статей «blog»: src/content/blog/<мова>/<slug>.mdoc (Keystatic, keystatic/blog.ts), id — "<мова>/<slug>".
 * Картинки — src/assets/blog/<slug>/. Текст статті може бути порожнім: тоді картка веде на заглушку.
 *
 * Колекція кейсів «work»: файли, які пише Keystatic (keystatic.config.ts), — src/content/work/<мова>/<slug>.mdoc.
 * id запису — "<мова>/<slug>". Картинки — src/assets/work/<slug>/ (шлях у полі відносний до файлу кейса).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { workSchema } from './data/work-schema';

const work = defineCollection({
  loader: glob({ pattern: '{fr,en,uk}/*.mdoc', base: './src/content/work' }),
  schema: ({ image }) => workSchema(image()),
});

const blog = defineCollection({
  loader: glob({ pattern: '{fr,en,uk}/*.mdoc', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleLines: z.string().optional().default(''),
      script: z.string().optional().default(''),
      compactTitle: z.boolean().optional().default(false),
      summary: z.string().optional().default(''),
      category: z.enum(['uiux', 'sites', 'shops', 'branding', 'photo', 'process']),
      topic: z.string().optional().default(''),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().nullable().optional(),
      author: z.string().optional().default(''),
      tags: z.array(z.string()).optional().default([]),
      cover: image(),
      coverAlt: z.string().optional().default(''),
      ogImage: image().nullable().optional(),
      related: z.array(z.string()).optional().default([]),
      draft: z.boolean().optional().default(false),
    }),
});

export const collections = { work, blog };
