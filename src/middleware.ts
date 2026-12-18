/**
 * Title Case для заголовків h1–h3 і кнопок на всіх сторінках (src/i18n/title-case.ts).
 * Працює і в `npm run dev`, і під час статичної збірки: кожна HTML-сторінка проходить тут перед записом.
 */
import { defineMiddleware } from 'astro:middleware';
import { titleCasePage } from './i18n/title-case';

// Адмінку Keystatic (/keystatic і її API) не чіпаємо
const KEYSTATIC_PATH = /\/(api\/)?keystatic(\/|$)/;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (KEYSTATIC_PATH.test(context.url.pathname)) return response;
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.text();
  return new Response(titleCasePage(html), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
