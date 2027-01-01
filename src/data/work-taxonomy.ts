/**
 * Тип роботи й сфера — ключі фільтрів каталогу «Роботи» (src/data/works.ts, WorksCatalog.astro)
 * і полів «Work type» та «Industry» кейса в Keystatic (keystatic.config.ts). Назви — у src/i18n/works.ts.
 * Окремий файл без картинок, щоб його міг імпортувати конфіг Keystatic.
 */
export type WorkType = 'sites' | 'shops' | 'apps' | 'branding' | 'photo';
export type WorkSphere = 'flowers' | 'beauty' | 'art' | 'restaurants' | 'finance' | 'lifestyle' | 'auto' | 'ecommerce' | 'health' | 'education' | 'garden' | 'tech';

/** Порядок пунктів у меню «Тип роботи» (Figma 78:40740) */
export const workTypes: WorkType[] = ['sites', 'shops', 'apps', 'branding', 'photo'];
/** Порядок пунктів у меню «Сфера» — як проєкти йдуть на сторінці */
export const workSpheres: WorkSphere[] = ['flowers', 'beauty', 'art', 'restaurants', 'finance', 'lifestyle', 'auto', 'ecommerce', 'health', 'education', 'garden', 'tech'];
