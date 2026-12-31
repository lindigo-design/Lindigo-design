/**
 * Поля кейса (колекція «work»): одна схема для збірки (src/content.config.ts, картинки — image() Astro)
 * і для превʼю чернеток (src/data/preview.ts, картинки — шлях з Keystatic → workImage).
 */
import { z } from 'astro/zod';
import type { WorkImageSrc } from './work-images';
import { workSpheres, workTypes } from './work-taxonomy';

export const workSchema = <Img extends z.ZodTypeAny>(img: Img) =>
  z.object({
    title: z.string(),
    titleLines: z.string().optional().default(''),
    subtitle: z.string().optional().default(''),
    script: z.string().optional().default(''),
    summary: z.string().optional().default(''),
    seoTitle: z.string().optional().default(''),
    seoDescription: z.string().optional().default(''),
    clientLabel: z.string().optional().default(''),
    client: z.string().optional().default(''),
    year: z.union([z.string(), z.number()]).optional().transform((y) => (y == null ? '' : String(y))),
    format: z.string().optional().default(''),
    site: z.string().optional().default(''),
    formTitle: z.string().optional().default(''),
    formMessage: z.string().optional().default(''),
    workTypes: z.array(z.enum(workTypes as [string, ...string[]])).optional().default([]),
    sphere: z.union([z.enum(workSpheres as [string, ...string[]]), z.literal('')]).optional().default(''),
    tags: z.array(z.string()).optional().default([]),
    order: z.number().int(),
    draft: z.boolean().optional().default(false),
    cover: img.nullable().optional(),
    coverVideo: z.string().nullable().optional(),
    coverAlt: z.string().optional().default(''),
    ogImage: img.nullable().optional(),
    next: z
      .object({
        title: z.string().optional().default(''),
        tags: z.string().optional().default(''),
        slug: z.string().optional().default(''),
        cover: img.nullable().optional(),
      })
      .optional(),
  });

/** Поля кейса для шаблону сторінки: картинки — з Astro або (у превʼю) адреса файлу */
export type WorkData = z.output<ReturnType<typeof workSchema<z.ZodType<WorkImageSrc, any, any>>>>;
