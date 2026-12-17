// Збірка тестової копії для Hostinger: https://preview.lindigo-design.com (тека /public_html/preview), без base, з noindex.
// Запуск: npm run build:hostinger. Результат — тека dist/: її вміст завантажити в /public_html/preview.
// Storybook на цій копії не потрібен (рішення власниці, 17.12.2026): його не збираємо, а стару збірку
// з public/storybook (лишається після npm run dev / build) прибираємо з dist/. Пункт меню ховає Menu.astro.
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const result = spawnSync('npx astro build', {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PUBLIC_HOSTINGER_PREVIEW: 'true', PUBLIC_PREVIEW: '' },
});

if (result.status === 0) rmSync('dist/storybook', { recursive: true, force: true });

process.exit(result.status ?? 1);
