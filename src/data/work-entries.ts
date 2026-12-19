/**
 * Кейси з Keystatic (колекція «work», src/content.config.ts) для однієї мови, за полем «Order».
 * Чернетки (draft) на сайт не потрапляють; у `npm run dev` їх видно, щоб переглянути перед публікацією.
 * Два опубліковані кейси з однаковим «Order» в одній мові — збірка зупиняється з поясненням.
 */
import { getCollection } from 'astro:content';
import type { Locale } from '../i18n/ui';

export async function workEntries(locale: Locale) {
  const entries = await getCollection('work', (e) => e.id.startsWith(`${locale}/`) && (import.meta.env.DEV || !e.data.draft));
  const seen = new Map<number, string>();
  for (const e of entries) {
    if (e.data.draft) continue;
    const other = seen.get(e.data.order);
    if (other) {
      throw new Error(
        `Кейси «${other}» і «${e.id}» мають однаковий номер Order (${e.data.order}). У Keystatic дайте кожному опублікованому кейсу свій номер.`,
      );
    }
    seen.set(e.data.order, e.id);
  }
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Чернетки цієї мови: їхні адреси віддають 404, без заглушки «скоро» (src/data/stubs.ts) */
export async function draftWorkSlugs(locale: Locale) {
  const drafts = await getCollection('work', (e) => e.id.startsWith(`${locale}/`) && e.data.draft);
  return drafts.map((e) => workSlug(e.id));
}

/** "uk/fleurs-de-matisa" → "fleurs-de-matisa" */
export const workSlug = (id: string) => id.split('/').pop()!;
