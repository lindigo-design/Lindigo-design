import { menuPaths } from '../i18n/ui';
import { featuredWorks } from './featured';
import { uiuxProjects } from './uiux-projects';
import { workPaths } from './works';
import { blogStubPaths } from './blog';
import { workEntries, workSlug } from './work-entries';
import type { Locale } from '../i18n/ui';

/** Готові сторінки, на які ведуть переліки нижче. Кейси з Keystatic відкидаються окремо, для кожної мови (stubParams) */
const readyPaths = new Set<string>([]);

/**
 * Сторінки, на які вже ведуть посилання, але яких ще немає. Для кожної мови збирається заглушка (StubPage),
 * щоб не було 404. Коли справжня сторінка готова — прибери її шлях звідси.
 */
export const stubPaths: string[] = [
  ...new Set([
    ...menuPaths.filter((p) => p !== '/services/' && p !== '/contact/' && p !== '/realisations/' && p !== '/blog/' && p !== '/studio/'), // готові: «Послуги» (src/pages/services/index.astro), «Контакти» (src/pages/contact.astro), «Роботи» (src/pages/realisations/index.astro), «Блог» (src/pages/blog/index.astro), «Студія» (src/pages/studio.astro)
    ...featuredWorks.map((w) => `/realisations/${w.slug}/`),
    ...uiuxProjects.map((p) => `/realisations/${p.slug}/`),
    ...workPaths, // картки каталогу «Роботи»
    '/realisations/marishami/', // «Наступний проєкт» у кейсі Fleurs de Matisa
    ...blogStubPaths, // статті блогу, яких ще немає (готові: /blog/ і стаття про редизайн)
  ]),
].filter((p) => !readyPaths.has(p));

/** "/services/ui-ux/" → "services/ui-ux" (параметр [...stub]); без кейсів, опублікованих цією мовою в Keystatic */
export async function stubParams(locale: Locale) {
  const cases = new Set((await workEntries(locale)).map((e) => `/realisations/${workSlug(e.id)}/`));
  return stubPaths.filter((p) => !cases.has(p)).map((p) => ({ params: { stub: p.replace(/^\/|\/$/g, '') } }));
}
