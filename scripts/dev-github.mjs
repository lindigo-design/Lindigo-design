// Адмінка Keystatic у GitHub-режимі локально: npm run dev:github → http://127.0.0.1:4321/keystatic.
// Потрібно один раз — щоб створити GitHub App з екрана налаштування Keystatic (ключі він сам запише в .env).
// Звичайний npm run dev лишається в локальному режимі.
import { spawnSync } from 'node:child_process';

const result = spawnSync('npm run dev', {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PUBLIC_KEYSTATIC_GITHUB: '1' },
});

process.exit(result.status ?? 1);
