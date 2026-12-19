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

/** Картинка для <CaseImg>: завантажена Astro або (лише на копії з адмінкою) адреса файлу на GitHub */
export type WorkImageSrc = ImageMetadata | string;

/**
 * На копії з адмінкою (Vercel) превʼю чернетки може посилатися на картинку, яку щойно завантажили в Keystatic,
 * а збірка її ще не бачила: тоді беремо файл прямо з репозиторію. У збірках для сайту — помилка, як і раніше.
 */
const remoteFallback = import.meta.env.PUBLIC_ADMIN_COPY === 'true';
const RAW = 'https://raw.githubusercontent.com/lindigo-design/Lindigo-design/main/src/assets/work/';

export function workImage(src: string): WorkImageSrc {
  const key = src.replace(/^.*?assets\/work\//, '');
  const img = byPath.get(key);
  if (img) return img;
  if (remoteFallback) return RAW + key.split('/').map(encodeURIComponent).join('/');
  throw new Error(
    `Картинки кейса не знайдено: ${src}. Вона має лежати в src/assets/work/${key}. ` +
      'Можливо, її замінили або видалили в іншій мовній версії кейса в Keystatic.',
  );
}
