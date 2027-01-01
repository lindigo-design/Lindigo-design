import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/ui';
import fleursDeMatisa from '../assets/works/covers/fleurs-de-matisa.jpg';
import marishami from '../assets/works/covers/marishami.webp';
import datatixx from '../assets/works/covers/datatixx.jpg';
import hearAi from '../assets/works/covers/hear-ai.webp';
import atlasona from '../assets/works/covers/atlasona.jpg';
import frelia from '../assets/works/covers/frelia.jpg';
import staryLev from '../assets/works/covers/stary-lev.jpg';
import greenthumbhub from '../assets/works/covers/greenthumbhub.jpg';
import solvia from '../assets/works/covers/solvia.jpg';
import smart from '../assets/works/covers/smart.jpg';
// копія обкладинки кейса з Keystatic: якщо обкладинку там замінять, картка каталогу не зламається
import polyva from '../assets/works/covers/polyva.webp';
import polyvaEcommerce from '../assets/works/covers/polyva-ecommerce.webp';

/**
 * Каталог сторінки «Роботи» (Figma «Lindigo design new site», «Роботи · Editorial · Dark · v2 фільтр зверху» 78:40381,
 * світла 78:39775, меню фільтра 78:40720; 14.12.2026).
 * Тип роботи й сфера — ключі для фільтрів; назви — у src/i18n/works.ts.
 * Кількість у меню фільтра рахується з цього переліку.
 */
import { workSpheres, workTypes, type WorkSphere, type WorkType } from './work-taxonomy';

export { workSpheres, workTypes, type WorkSphere, type WorkType };

export interface Work {
  slug: string;
  /** Власна назва; якщо в мовах різна — об'єкт за мовою */
  title: string | Record<Locale, string>;
  types: WorkType[];
  /** Сфера для фільтра й підпису під назвою; без неї — підпису немає (як у кейса з порожнім «Industry») */
  sphere?: WorkSphere;
  cover: ImageMetadata;
  /** Вирівнювання обкладинки в картці (object-position), якщо не по центру */
  coverPosition?: string;
}

export const workTitle = (w: Work, locale: Locale) => (typeof w.title === 'string' ? w.title : w.title[locale]);

const works = {
  fleursDeMatisa: { slug: 'fleurs-de-matisa', title: 'Fleurs de Matisa', types: ['branding'], sphere: 'flowers', cover: fleursDeMatisa, coverPosition: '50% 0' },
  polyva: { slug: 'polyva-brand-identity', title: 'POLYVA', types: ['branding'], sphere: 'art', cover: polyva },
  // замість Cœur de café, поки його кейс не зроблений (рішення власниці 30.12.2026); стара обкладинка лишилася в covers/coeur-de-cafe.jpg
  marishami: { slug: 'marishami', title: 'Marishami', types: ['branding'], sphere: 'beauty', cover: marishami, coverPosition: '50% 0' },
  datatixx: { slug: 'datatixx', title: 'DataTixx', types: ['sites', 'branding'], sphere: 'finance', cover: datatixx },
  // замість Luigi Contessi, поки той сайт у роботі (рішення власниці 01.01.2027); стара обкладинка лишилася в covers/luigi-contessi.jpg
  hearAi: { slug: 'hear-ai', title: 'Hear AI', types: ['sites'], sphere: 'tech', cover: hearAi },
  // замість Haul Offroad (рішення Яни 29.12.2026): кейс з Keystatic, обкладинка — копія
  polyvaEcommerce: { slug: 'polyva-ecommerce-ux-ui', title: 'POLYVA', types: ['shops', 'apps'], sphere: 'ecommerce', cover: polyvaEcommerce },
  atlasona: { slug: 'atlasona', title: 'Atlasona', types: ['apps'], sphere: 'ecommerce', cover: atlasona },
  frelia: { slug: 'frelia-ux-ui-design', title: 'Frelia', types: ['apps'], sphere: 'health', cover: frelia },
  // Назва перекладена (рішення Яни 24.11.2026, як на сторінці UI/UX)
  staryLev: {
    slug: 'stary-lev',
    title: { uk: 'Видавництво Старого Лева', en: 'The Old Lion Publishing House', fr: 'The Old Lion Publishing House' },
    types: ['apps'],
    sphere: 'education',
    cover: staryLev,
  },
  greenthumbhub: { slug: 'greenthumbhub', title: 'GreenThumbHub', types: ['apps'], sphere: 'garden', cover: greenthumbhub },
  solvia: { slug: 'solvia', title: 'Solvia', types: ['apps'], sphere: 'health', cover: solvia },
  smart: { slug: 'smart', title: 'SMART', types: ['apps'], sphere: 'education', cover: smart },
} satisfies Record<string, Work>;

/**
 * Розмір картки в ряду: скільки колонок сітки з 12 займає на комп'ютері і яка пропорція обкладинки
 * (у макеті 1352 = 12 колонок по 90,67 з проміжком 24: 8 → 892, 4 → 435, 7 → 780, 5 → 548, 6 → 664, 3 → 320).
 */
export type CardSize = 'brand-main' | 'brand-side' | 'site' | 'app-main' | 'app-wide' | 'thumb';

export interface WorkCard {
  work: Work;
  size: CardSize;
  /** Притиснути картку до правого краю ряду (ряд з однією карткою, «зигзаг» під рядом вище); на планшеті й телефоні — як звичайно */
  end?: boolean;
}

/**
 * Місце для майбутнього кейса: займає його перший за «Order» опублікований кейс з Keystatic з таким «Work type»,
 * якого немає серед зверстаних карток. Поки такого кейса немає, місце в ряду порожнє.
 */
export interface WorkSlot {
  slot: WorkType;
  size: CardSize;
}

export interface WorkModule {
  id: 'branding' | 'sites' | 'apps';
  /** Які типи вмикає посилання «Усі …» в шапці модуля */
  linkTypes: WorkType[];
  /** Великий проєкт ліворуч на всю висоту ряду (модуль «Сайти»: DataTixx) */
  featured?: Work;
  /** Ряди карток */
  rows: (WorkCard | WorkSlot)[][];
}

export const workModules: WorkModule[] = [
  {
    id: 'branding',
    linkTypes: ['branding'],
    rows: [
      [
        { work: works.fleursDeMatisa, size: 'brand-main' },
        { work: works.marishami, size: 'brand-side' },
      ],
      [
        // ліворуч від POLYVA — місце для наступного кейса з брендингу (рішення власниці 31.12.2026)
        { slot: 'branding', size: 'brand-side' },
        { work: works.polyva, size: 'brand-main', end: true },
      ],
    ],
  },
  {
    id: 'sites',
    linkTypes: ['sites', 'shops'],
    featured: works.datatixx,
    rows: [
      [
        { work: works.hearAi, size: 'site' },
        { work: works.polyvaEcommerce, size: 'site' },
      ],
    ],
  },
  {
    id: 'apps',
    linkTypes: ['apps'],
    rows: [
      [
        { work: works.atlasona, size: 'app-main' },
        { work: works.frelia, size: 'app-wide' },
      ],
      [
        { work: works.staryLev, size: 'thumb' },
        { work: works.greenthumbhub, size: 'thumb' },
        { work: works.solvia, size: 'thumb' },
        { work: works.smart, size: 'thumb' },
      ],
    ],
  },
];

/** Усі проєкти каталогу (кожен один раз) */
export const allWorks: Work[] = Object.values(works);

/** Шляхи сторінок кейсів; готові кейси (Fleurs de Matisa) прибираються із заглушок у stubs.ts */
export const workPaths = allWorks.map((w) => `/realisations/${w.slug}/`);
