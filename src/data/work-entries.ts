/**
 * Кейси з Keystatic (колекція «work», src/content.config.ts) для однієї мови.
 * Чернетки (draft) на сайт не потрапляють; у `npm run dev` їх видно, щоб переглянути перед публікацією.
 */
import { getCollection } from 'astro:content';
import type { Locale } from '../i18n/ui';

export async function workEntries(locale: Locale) {
  const entries = await getCollection('work', (e) => e.id.startsWith(`${locale}/`) && (import.meta.env.DEV || !e.data.draft));
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** "uk/fleurs-de-matisa" → "fleurs-de-matisa" */
export const workSlug = (id: string) => id.split('/').pop()!;
