// Збірка тестової копії для Hostinger: https://preview.lindigo-design.com (тека /public_html/preview), без base, з noindex.
// Запуск: npm run build:hostinger. Результат — тека dist/: її вміст завантажити в /public_html/preview.
import { spawnSync } from 'node:child_process';

const result = spawnSync('npm run build', {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PUBLIC_HOSTINGER_PREVIEW: 'true', PUBLIC_PREVIEW: '' },
});

process.exit(result.status ?? 1);
