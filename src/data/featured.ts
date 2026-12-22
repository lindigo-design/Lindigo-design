import type { ImageSrc } from './asset-images';
// Фото ноутбука на камені, скадроване як у макеті «Остання робота» (Figma, 24.11.2026)
import datatixxCover from '../assets/hero/datatixx-card.jpg';

/** Роботи для картки «Остання робота» в першому екрані. Картка гортається сама, якщо робіт більше однієї. */
export interface FeaturedWork {
  slug: string;
  title: string;
  /** Картинка зі збірки або (кейс з Keystatic) шлях, який повертає workImage() */
  cover: ImageSrc;
  /** Куди веде картка (з мовою); без нього — сторінка кейса /realisations/<slug>/ */
  href?: string;
  /** Яку частину обкладинки показати (object-position), напр. '50% 11%'; без нього — центр */
  coverPosition?: string;
}

export const featuredWorks: FeaturedWork[] = [
  { slug: 'datatixx', title: 'DataTixx', cover: datatixxCover },
  // Другий слайд (журнал) ще не вирішено — див. план, розділ 10, «UI першого екрана».
];
