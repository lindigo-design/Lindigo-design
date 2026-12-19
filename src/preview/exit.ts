/**
 * /preview/exit — кнопка «Вийти з превʼю»: прибирає режим превʼю і повертає в адмінку, до цього кейса.
 */
import type { APIRoute } from 'astro';
import { PREVIEW_COOKIE, cleanBranch, isLocale, isSlug } from '../data/case-preview';

export const prerender = false;

const COLLECTIONS = { fr: 'workFr', en: 'workEn', uk: 'workUk' } as const;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  cookies.delete(PREVIEW_COOKIE, { path: '/' });
  const lang = url.searchParams.get('lang') ?? undefined;
  const slug = url.searchParams.get('slug') ?? undefined;
  if (!isLocale(lang) || !isSlug(slug)) return redirect('/keystatic', 302);
  // У GitHub-режимі адреси адмінки містять гілку, у локальному — ні
  const root =
    import.meta.env.PUBLIC_KEYSTATIC_GITHUB === '1'
      ? `/keystatic/branch/${encodeURIComponent(cleanBranch(url.searchParams.get('branch')))}`
      : '/keystatic';
  return redirect(`${root}/collection/${COLLECTIONS[lang]}/item/${slug}`, 302);
};
