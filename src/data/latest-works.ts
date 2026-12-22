/**
 * Роботи для картки «Остання робота» в першому екрані (головна, сторінки послуг, UI/UX).
 * Спершу опубліковані кейси з Keystatic (за потреби — лише з потрібним «Work type»), новіші (більший «Order») першими;
 * далі роботи з макета (fallback) зі своїми обкладинками. Кейс, який є і серед робіт з макета, показується один раз —
 * як робота з макета, у її місці. Не більше `limit` (5) робіт: картка гортає їх по колу.
 */
import type { FeaturedWork } from './featured';
import { workEntries, workSlug } from './work-entries';
import type { Locale } from '../i18n/ui';

export const LATEST_WORKS_LIMIT = 5;

export async function latestWorks(
  locale: Locale,
  { type, fallback = [], limit = LATEST_WORKS_LIMIT }: { type?: string; fallback?: FeaturedWork[]; limit?: number } = {},
): Promise<FeaturedWork[]> {
  const fixed = new Set(fallback.map((w) => w.slug));
  const cases: FeaturedWork[] = (await workEntries(locale))
    .filter((e) => !e.data.draft && e.data.cover && (!type || e.data.workTypes.includes(type)) && !fixed.has(workSlug(e.id)))
    .sort((a, b) => b.data.order - a.data.order)
    .map((e) => ({ slug: workSlug(e.id), title: e.data.title, cover: e.data.cover! }));
  return [...cases, ...fallback].slice(0, limit);
}
