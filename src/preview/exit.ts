/**
 * /preview/exit — кнопка «Вийти з превʼю»: прибирає режим превʼю і повертає в адмінку, до цього кейса чи статті.
 */
import type { APIRoute } from 'astro';
import { PREVIEW_COOKIE, cleanBranch, isKind, isLocale, isSlug, keystaticCollection } from '../data/preview';

export const prerender = false;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  cookies.delete(PREVIEW_COOKIE, { path: '/' });
  const lang = url.searchParams.get('lang');
  const slug = url.searchParams.get('slug');
  const kind = url.searchParams.get('kind') ?? 'work';
  if (!isLocale(lang) || !isSlug(slug) || !isKind(kind)) return redirect('/keystatic', 302);
  // У GitHub-режимі адреси адмінки містять гілку, у локальному — ні
  const root =
    import.meta.env.PUBLIC_KEYSTATIC_GITHUB === '1'
      ? `/keystatic/branch/${encodeURIComponent(cleanBranch(url.searchParams.get('branch')))}`
      : '/keystatic';
  return redirect(`${root}/collection/${keystaticCollection(kind, lang)}/item/${slug}`, 302);
};
