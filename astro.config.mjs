// @ts-check
import { defineConfig } from 'astro/config';

// Три збірки:
// - GitHub Pages (тимчасова копія): PUBLIC_PREVIEW=true (див. .github/workflows/deploy.yml), base /Lindigo-design, noindex;
// - тестова копія на Hostinger: PUBLIC_HOSTINGER_PREVIEW=true (npm run build:hostinger), https://preview.lindigo-design.com, без base, noindex;
// - кінцевий сайт: без цих змінних, https://lindigo-design.com, без base.
const githubPreview = process.env.PUBLIC_PREVIEW === 'true';
const hostingerPreview = process.env.PUBLIC_HOSTINGER_PREVIEW === 'true';

const site = githubPreview
  ? 'https://lindigo-design.github.io'
  : hostingerPreview
    ? 'https://preview.lindigo-design.com'
    : 'https://lindigo-design.com';

// Основна мова — французька, за кореневою адресою. Англійська й українська — /en/ і /uk/.
export default defineConfig({
  site,
  ...(githubPreview ? { base: '/Lindigo-design' } : {}),
  // Стилі вбудовані в сторінку: без окремих CSS-файлів, що затримують перший показ (PageSpeed; дозвіл власниці 17.12.2026)
  build: {
    inlineStylesheets: 'always',
  },
  i18n: {
    locales: ['fr', 'en', 'uk'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
