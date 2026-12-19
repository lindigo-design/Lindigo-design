/**
 * Картинки кейсів з Keystatic: src/assets/work/<slug>/… (Astro сам стискає їх і нарізає за розміром).
 * У блоках Markdoc (Slides, Image) і полях кейса шлях записаний рядком, як його зберіг Keystatic:
 * "../../../assets/work/<slug>/<файл>". Тут він перетворюється на картинку для <AssetImage> (src/data/asset-images.ts).
 */
import type { ImageMetadata } from 'astro';
import { assetLookup, type ImageSrc } from './asset-images';

const files = import.meta.glob<ImageMetadata>('/src/assets/work/**/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  import: 'default',
});

export type WorkImageSrc = ImageSrc;

export const workImage = assetLookup(
  'work',
  files,
  (src, key) =>
    `Картинки кейса не знайдено: ${src}. Вона має лежати в src/assets/work/${key}. ` +
    'Можливо, її замінили або видалили в іншій мовній версії кейса в Keystatic.',
);
