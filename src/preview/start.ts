/**
 * /preview/start/<slug>?kind=work|blog&lang=<мова>&branch=… — сюди веде кнопка превʼю в Keystatic
 * (previewUrl у keystatic.config.ts і keystatic/blog.ts). Вмикає режим превʼю (cookie lindigo-preview)
 * і відкриває кейс (/preview/<slug>?lang=…) або статтю (/preview/blog/<slug>?lang=…).
 */
import type { APIRoute } from 'astro';
import { PREVIEW_COOKIE, cleanBranch, isKind, isLocale, isSlug } from '../data/preview';

export const prerender = false;

export const GET: APIRoute = ({ params, url, cookies, redirect }) => {
  const { slug } = params;
  const lang = url.searchParams.get('lang');
  const kind = url.searchParams.get('kind') ?? 'work';
  if (!isLocale(lang) || !isSlug(slug) || !isKind(kind)) return new Response('Not found', { status: 404 });
  const branch = cleanBranch(url.searchParams.get('branch'));
  cookies.set(PREVIEW_COOKIE, '1', { path: '/', httpOnly: true, sameSite: 'lax', secure: url.protocol === 'https:' });
  const page = kind === 'blog' ? `/preview/blog/${slug}` : `/preview/${slug}`;
  return redirect(`${page}?${new URLSearchParams({ lang, branch })}`, 302);
};
