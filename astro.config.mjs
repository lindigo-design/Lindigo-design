// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';

// Три збірки:
// - GitHub Pages (тимчасова копія): PUBLIC_PREVIEW=true (див. .github/workflows/deploy.yml), base /Lindigo-design, noindex;
// - тестова копія на Hostinger: PUBLIC_HOSTINGER_PREVIEW=true (npm run build:hostinger), https://preview.lindigo-design.com, без base, noindex;
// - кінцевий сайт: без цих змінних, https://lindigo-design.com, без base.
const githubPreview = process.env.PUBLIC_PREVIEW === 'true';
const hostingerPreview = process.env.PUBLIC_HOSTINGER_PREVIEW === 'true';

// Адмінка Keystatic (/keystatic) — тільки в `npm run dev`: їй потрібен сервер,
// а сайт збирається статично. У збірки для Hostinger і GitHub Pages вона не потрапляє.
const isDev = process.argv.includes('dev');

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
  // Markdoc — тексти кейсів (src/content/work/, блоки в markdoc.config.mjs); потрібен і для збірки
  integrations: [markdoc(), ...(isDev ? [react(), keystatic()] : [])],
  i18n: {
    locales: ['fr', 'en', 'uk'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
