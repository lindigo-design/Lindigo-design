/**
 * Картинки кейсів з Keystatic: src/assets/work/<slug>/… (Astro сам стискає їх і нарізає за розміром).
 * У блоках Markdoc (Slides, Image) шлях записаний рядком, як його зберіг Keystatic:
 * "../../../assets/work/<slug>/<файл>". Тут він перетворюється на картинку для <Image>.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/src/assets/work/**/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  import: 'default',
});

const byPath = new Map(Object.entries(files).map(([path, img]) => [path.slice('/src/assets/work/'.length), img]));

export function workImage(src: string): ImageMetadata {
  const key = src.replace(/^.*?assets\/work\//, '');
  const img = byPath.get(key);
  if (!img) {
    throw new Error(
      `Картинки кейса не знайдено: ${src}. Вона має лежати в src/assets/work/${key}. ` +
        'Можливо, її замінили або видалили в іншій мовній версії кейса в Keystatic.',
    );
  }
  return img;
}
