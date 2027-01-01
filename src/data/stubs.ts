import { menuPaths } from '../i18n/ui';
import { featuredWorks } from './featured';
import { uiuxProjects } from './uiux-projects';
import { workPaths } from './works';
import { draftWorkSlugs, workEntries, workSlug } from './work-entries';
import { blogStubPaths } from './blog-entries';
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
    '/realisations/luigi-contessi/', // фотозйомка на сторінці «Фото й контент»; сайт Luigi Contessi поки не показуємо
  ]),
].filter((p) => !readyPaths.has(p));

/**
 * "/services/ui-ux/" → "services/ui-ux" (параметр [...stub]); без кейсів, опублікованих цією мовою в Keystatic.
 * Чернетки кейсів теж без заглушки: за прямою адресою — 404, навіть якщо на цю адресу веде картка (у dev чернетку видно).
 * Статті блогу з Keystatic без тексту — теж заглушки (окремо для кожної мови), статті з текстом — справжні сторінки.
 */
export async function stubParams(locale: Locale) {
  const cases = new Set(
    [...(await workEntries(locale)).map((e) => workSlug(e.id)), ...(import.meta.env.DEV ? [] : await draftWorkSlugs(locale))].map(
      (slug) => `/realisations/${slug}/`,
    ),
  );
  const paths = [...new Set([...stubPaths.filter((p) => !cases.has(p)), ...(await blogStubPaths(locale))])];
  return paths.map((p) => ({ params: { stub: p.replace(/^\/|\/$/g, '') } }));
}
