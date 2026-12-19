// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import { readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Три збірки:
// - GitHub Pages (тимчасова копія): PUBLIC_PREVIEW=true (див. .github/workflows/deploy.yml), base /Lindigo-design, noindex;
// - тестова копія на Hostinger: PUBLIC_HOSTINGER_PREVIEW=true (npm run build:hostinger), https://preview.lindigo-design.com, без base, noindex;
// - кінцевий сайт: без цих змінних, https://lindigo-design.com, без base.
const githubPreview = process.env.PUBLIC_PREVIEW === 'true';
const hostingerPreview = process.env.PUBLIC_HOSTINGER_PREVIEW === 'true';

// Адмінка Keystatic (/keystatic) — у `npm run dev` і на копії сайту на Vercel: їй потрібен сервер.
// Збірки для Hostinger і GitHub Pages статичні, адмінка в них не потрапляє.
const isDev = process.argv.includes('dev');
// Копія з адмінкою на Vercel (Vercel під час збірки ставить VERCEL=1): сторінки сайту — статичні,
// на сервері працює тільки Keystatic (/keystatic, /api/keystatic) у GitHub-режимі. Копія з noindex і без аналітики.
const vercelAdmin = process.env.VERCEL === '1';
if (vercelAdmin) {
  process.env.PUBLIC_KEYSTATIC_GITHUB = '1';
  process.env.PUBLIC_ADMIN_COPY = 'true';
}
const withKeystatic = isDev || vercelAdmin;

// На копії Vercel лишаємо тільки адмінку (рішення власниці 19.12.2026): після збірки прибираємо сторінки сайту,
// лишаємо _astro/ (скрипти й стилі адмінки). Головна переводить на /keystatic, решта адрес — «не знайдено».
// Сайт дивимося на тестовій копії Hostinger: вона оновлюється після кожного збереження.
/** @type {import('astro').AstroIntegration} */
const adminOnly = {
  name: 'vercel-admin-only',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      for (const name of readdirSync(root)) {
        if (name !== '_astro') rmSync(join(root, name), { recursive: true, force: true });
      }
      writeFileSync(
        join(root, 'index.html'),
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">' +
          '<meta http-equiv="refresh" content="0; url=/keystatic"><title>Lindigo Design · Admin</title></head>' +
          '<body><a href="/keystatic">Keystatic</a></body></html>',
      );
      writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
      logger.info(`only the admin is kept in ${root}`);
    },
  },
};

// Превʼю кейсів і статей з адмінки (кнопка превʼю в Keystatic → previewUrl у keystatic.config.ts і keystatic/blog.ts): маршрути /preview/…
// з сервером, тому лише там, де є адмінка. Статичні збірки (Hostinger, GitHub Pages) їх не мають. Код — src/preview/.
/** @type {import('astro').AstroIntegration} */
// Мова — у параметрі ?lang=, не в адресі: адреси з /fr/ Astro відкидає (французька — без префікса).
const draftPreview = {
  name: 'draft-preview',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      injectRoute({ pattern: '/preview/start/[slug]', entrypoint: './src/preview/start.ts', prerender: false });
      injectRoute({ pattern: '/preview/exit', entrypoint: './src/preview/exit.ts', prerender: false });
      injectRoute({ pattern: '/preview/blog/[slug]', entrypoint: './src/preview/article.astro', prerender: false });
      injectRoute({ pattern: '/preview/[slug]', entrypoint: './src/preview/case.astro', prerender: false });
    },
  },
};

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const site = githubPreview
  ? 'https://lindigo-design.github.io'
  : hostingerPreview
    ? 'https://preview.lindigo-design.com'
    : vercelAdmin && vercelUrl
      ? `https://${vercelUrl}`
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
  integrations: [markdoc(), ...(withKeystatic ? [react(), keystatic(), draftPreview] : []), ...(vercelAdmin ? [adminOnly] : [])],
  ...(vercelAdmin ? { adapter: vercel() } : {}),
  // Dev-сервер на 127.0.0.1: туди GitHub повертає після входу в адмінку (адреса повернення GitHub App)
  server: { host: '127.0.0.1', port: 4321 },
  i18n: {
    locales: ['fr', 'en', 'uk'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
