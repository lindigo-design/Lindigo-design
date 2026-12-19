/**
 * Поля статті (колекція «blog»): одна схема для збірки (src/content.config.ts, картинки — image() Astro)
 * і для превʼю з адмінки (src/data/preview.ts, картинки — шлях з Keystatic → blogImage).
 */
import { z } from 'astro/zod';
import type { ImageSrc } from './asset-images';

export const blogSchema = <Img extends z.ZodTypeAny>(img: Img) =>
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
    cover: img,
    coverAlt: z.string().optional().default(''),
    ogImage: img.nullable().optional(),
    related: z.array(z.string()).optional().default([]),
    draft: z.boolean().optional().default(false),
  });

/** Поля статті для шаблону сторінки: картинки — з Astro або (у превʼю) адреса файлу */
export type BlogData = z.output<ReturnType<typeof blogSchema<z.ZodType<ImageSrc, any, any>>>>;
