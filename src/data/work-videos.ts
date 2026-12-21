/**
 * Відео кейсів з Keystatic (блок «Video»): src/assets/work/<slug>/<файл>.mp4. Шлях записаний рядком, як його зберіг Keystatic:
 * "../../../assets/work/<slug>/<файл>". Тут він перетворюється на адресу файлу в збірці (Astro копіює його в _astro/).
 * На копії з адмінкою (Vercel) відео, якого ще немає в збірці, береться з репозиторію (src/data/asset-images.ts).
 */
import { assetLookup } from './asset-images';

const files = import.meta.glob<string>('/src/assets/work/**/*.mp4', { eager: true, query: '?url', import: 'default' });

export const workVideo = assetLookup<string>(
  'work',
  files,
  (src, key) =>
    `Відео кейса не знайдено: ${src}. Воно має лежати в src/assets/work/${key}. ` +
    'Можливо, його замінили або видалили в іншій мовній версії кейса в Keystatic.',
);
