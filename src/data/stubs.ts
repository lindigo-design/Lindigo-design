import { directionPaths, menuPaths } from '../i18n/ui';
import { featuredWorks } from './featured';
import { uiuxProjects } from './uiux-projects';
import { workPaths } from './works';
import { blogPaths } from '../i18n/works';

/** Готові сторінки, на які ведуть переліки нижче (кейси з каталогу «Роботи») */
const readyPaths = new Set(['/realisations/fleurs-de-matisa/']);

/**
 * Сторінки, на які вже ведуть посилання, але яких ще немає. Для кожної мови збирається заглушка (StubPage),
 * щоб не було 404. Коли справжня сторінка готова — прибери її шлях звідси.
 */
export const stubPaths: string[] = [
  ...new Set([
    ...menuPaths.filter((p) => p !== '/services/' && p !== '/contact/' && p !== '/realisations/'), // готові: «Послуги» (src/pages/services/index.astro), «Контакти» (src/pages/contact.astro), «Роботи» (src/pages/realisations/index.astro)
    ...directionPaths.filter((p) => p !== '/services/ui-ux/'), // сторінка UI/UX готова: src/pages/services/ui-ux.astro
    ...featuredWorks.map((w) => `/realisations/${w.slug}/`),
    ...uiuxProjects.map((p) => `/realisations/${p.slug}/`),
    ...workPaths, // картки каталогу «Роботи»
    '/realisations/marishami/', // «Наступний проєкт» у кейсі Fleurs de Matisa
    ...blogPaths, // блог на сторінці «Роботи»
    '/mentions-legales/',
    '/confidentialite/',
  ]),
].filter((p) => !readyPaths.has(p));

/** "/services/ui-ux/" → "services/ui-ux" (параметр [...stub]) */
export const stubParams = () => stubPaths.map((p) => ({ params: { stub: p.replace(/^\/|\/$/g, '') } }));
