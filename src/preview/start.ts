/**
 * /preview/start/<slug>?lang=<мова>&branch=… — сюди веде кнопка превʼю в Keystatic (previewUrl у keystatic.config.ts).
 * Вмикає режим превʼю (cookie lindigo-preview) і відкриває кейс: /preview/<slug>?lang=<мова>.
 */
import type { APIRoute } from 'astro';
import { PREVIEW_COOKIE, cleanBranch, isLocale, isSlug } from '../data/case-preview';

export const prerender = false;

export const GET: APIRoute = ({ params, url, cookies, redirect }) => {
  const { slug } = params;
  const lang = url.searchParams.get('lang') ?? undefined;
  if (!isLocale(lang) || !isSlug(slug)) return new Response('Not found', { status: 404 });
  const branch = cleanBranch(url.searchParams.get('branch'));
  cookies.set(PREVIEW_COOKIE, '1', { path: '/', httpOnly: true, sameSite: 'lax', secure: url.protocol === 'https:' });
  return redirect(`/preview/${slug}?${new URLSearchParams({ lang, branch })}`, 302);
};
