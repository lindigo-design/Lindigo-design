/**
 * Превʼю кейса з адмінки Keystatic (src/preview/, лише в `npm run dev` і на копії з адмінкою на Vercel).
 * Читає файл кейса там, куди його щойно зберегла адмінка, — тож зміни видно ще до нового деплою:
 *  - GitHub-режим: файл з репозиторію через GitHub API з токеном власниці (cookie keystatic-gh-access-token,
 *    його ставить Keystatic після входу). Окремого токена немає. Без входу або без права запису в репозиторій — відмова;
 *  - локальний режим (`npm run dev`): файл з диска.
 * Далі — та сама схема полів, що й для збірки (work-schema.ts), і ті самі блоки Markdoc (markdoc.config.mjs).
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';
import Markdoc from '@markdoc/markdoc';
import { Renderer } from '@astrojs/markdoc/components';
import { createContentComponent } from '@astrojs/markdoc/runtime';
import { assetsConfig } from '@astrojs/markdoc/runtime-assets-config';
import markdocConfig from '../../markdoc.config.mjs';
import Chapter from '../components/case/blocks/Chapter.astro';
import Statement from '../components/case/blocks/Statement.astro';
import Slides from '../components/case/blocks/Slides.astro';
import CaseImage from '../components/case/blocks/CaseImage.astro';
import Points from '../components/case/blocks/Points.astro';
import { workSchema, type WorkData } from './work-schema';
import { workImage } from './work-images';
import { locales, type Locale } from '../i18n/ui';

/** Cookie режиму превʼю: ставить /preview/start/…, прибирає /preview/exit */
export const PREVIEW_COOKIE = 'lindigo-preview';
/** Cookie, у який Keystatic кладе токен GitHub після входу в адмінку */
const TOKEN_COOKIE = 'keystatic-gh-access-token';
const REPO = 'lindigo-design/Lindigo-design';
const githubMode = import.meta.env.PUBLIC_KEYSTATIC_GITHUB === '1';

/** Блоки кейса — як у markdoc.config.mjs (ті самі компоненти, що бере збірка) */
const caseTags = { chapter: Chapter, statement: Statement, slides: Slides, picture: CaseImage, points: Points };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BRANCH = /^[\w.\/-]+$/;

export const isLocale = (lang: string | undefined): lang is Locale => locales.includes(lang as Locale);
export const isSlug = (slug: string | undefined): slug is string => !!slug && SLUG.test(slug);
export const cleanBranch = (branch: string | null) => (branch && BRANCH.test(branch) ? branch : 'main');

export type CasePreview =
  | { ok: true; data: WorkData; Content: unknown }
  | { ok: false; status: number; message: string };

/** Текст файлу кейса або причина, чому його не прочитати */
async function readCase(lang: Locale, slug: string, branch: string, token: string | undefined) {
  const path = `src/content/work/${lang}/${slug}.mdoc`;
  if (!githubMode) {
    try {
      return { text: await readFile(join(process.cwd(), path), 'utf-8') };
    } catch {
      return { status: 404, message: `There is no file ${path}. Save the case in Keystatic first.` };
    }
  }
  if (!token) return { status: 401, message: 'Sign in to the admin (/keystatic) with GitHub, then open the preview again.' };
  const headers = { Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' };
  const [repo, file] = await Promise.all([
    fetch(`https://api.github.com/repos/${REPO}`, { headers: { ...headers, Accept: 'application/vnd.github+json' }, cache: 'no-store' }),
    fetch(`https://api.github.com/repos/${REPO}/contents/${path}?ref=${encodeURIComponent(branch)}`, {
      headers: { ...headers, Accept: 'application/vnd.github.raw+json' },
      cache: 'no-store',
    }),
  ]);
  if (repo.status === 401 || file.status === 401) {
    return { status: 401, message: 'The GitHub sign-in has expired. Sign in to the admin (/keystatic) again, then open the preview.' };
  }
  // Превʼю — лише для тих, хто може змінювати сайт (власниця й співавтори репозиторію)
  const canEdit = repo.ok && Boolean(((await repo.json()) as { permissions?: { push?: boolean } }).permissions?.push);
  if (!canEdit) return { status: 403, message: 'This GitHub account cannot edit the site, so the preview is not available.' };
  if (file.status === 404) return { status: 404, message: `There is no ${path} on the ${branch} branch. Save the case in Keystatic first.` };
  if (!file.ok) return { status: 502, message: `GitHub answered ${file.status}. Try again in a minute.` };
  return { text: await file.text() };
}

export async function loadCasePreview(
  lang: Locale,
  slug: string,
  branch: string,
  token: string | undefined,
): Promise<CasePreview> {
  const source = await readCase(lang, slug, branch, token);
  if (!('text' in source)) return { ok: false, ...source };

  const match = source.text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const [frontmatter, body] = match ? [match[1], match[2]] : ['', source.text];

  let data: WorkData;
  try {
    // Картинки в полях — шляхи, як їх зберіг Keystatic: перетворюємо так само, як у блоках Markdoc
    data = workSchema(z.string().transform((src) => workImage(src))).parse(parseYaml(frontmatter) ?? {});
  } catch (error) {
    return { ok: false, status: 422, message: `The case fields could not be read: ${(error as Error).message}` };
  }

  const config = { ...markdocConfig, nodes: { ...assetsConfig.nodes, ...markdocConfig.nodes } };
  const Content = createContentComponent(Renderer, JSON.stringify(Markdoc.parse(body)), config, {}, caseTags, {});
  return { ok: true, data, Content };
}

export const previewToken = (cookies: { get(name: string): { value: string } | undefined }) => cookies.get(TOKEN_COOKIE)?.value;
