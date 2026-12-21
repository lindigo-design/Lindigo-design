/**
 * Картинки з Keystatic (src/assets/work/… і src/assets/blog/…): шлях, як його зберіг Keystatic → картинка для <AssetImage>.
 * Звичайно — картинка з збірки (Astro стискає й нарізає її за розміром).
 * На копії з адмінкою (Vercel) превʼю може посилатися на картинку, яку щойно завантажили в Keystatic, а збірка її
 * ще не бачила: тоді беремо файл прямо з репозиторію. У збірках для сайту — помилка з поясненням, як і раніше.
 */
import type { ImageMetadata } from 'astro';

/** Картинка з збірки або (лише на копії з адмінкою) адреса файлу на GitHub */
export type ImageSrc = ImageMetadata | string;

const remoteFallback = import.meta.env.PUBLIC_ADMIN_COPY === 'true';
const RAW = 'https://raw.githubusercontent.com/lindigo-design/Lindigo-design/main/src/assets/';

/**
 * folder — тека в src/assets ('work' або 'blog'), files — результат import.meta.glob цієї теки (картинки або, для відео, адреси файлів),
 * notFound — текст помилки для збірки сайту.
 */
export function assetLookup<T = ImageMetadata>(folder: string, files: Record<string, T>, notFound: (src: string, key: string) => string) {
  const prefix = `/src/assets/${folder}/`;
  const byPath = new Map(Object.entries(files).map(([path, img]) => [path.slice(prefix.length), img]));
  const strip = new RegExp(`^.*?assets/${folder}/`);
  return (src: string): T | string => {
    const key = src.replace(strip, '');
    const img = byPath.get(key);
    if (img) return img;
    if (remoteFallback) return RAW + [folder, ...key.split('/')].map(encodeURIComponent).join('/');
    throw new Error(notFound(src, key));
  };
}
