/**
 * Превʼю кейсів і статей з адмінки Keystatic (src/preview/, лише в `npm run dev` і на копії з адмінкою на Vercel).
 * Читає файл там, куди його щойно зберегла адмінка, — тож зміни видно ще до нового деплою:
 *  - GitHub-режим: файл з репозиторію через GitHub API з токеном власниці (cookie keystatic-gh-access-token,
 *    його ставить Keystatic після входу). Окремого токена немає. Без входу або без права запису в репозиторій — відмова;
 *  - локальний режим (`npm run dev`): файл з диска.
 * Далі — та сама схема полів, що й для збірки (work-schema.ts, blog-schema.ts), і ті самі блоки Markdoc (markdoc.config.mjs).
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
import CaseVideo from '../components/case/blocks/CaseVideo.astro';
import Points from '../components/case/blocks/Points.astro';
import ProblemSolution from '../components/case/blocks/ProblemSolution.astro';
import Split from '../components/case/blocks/Split.astro';
import Scene from '../components/case/blocks/Scene.astro';
import TextSlide from '../components/case/blocks/TextSlide.astro';
import Rows from '../components/case/blocks/Rows.astro';
import Notes from '../components/case/blocks/Notes.astro';
import Gallery from '../components/case/blocks/Gallery.astro';
import Formula from '../components/case/blocks/Formula.astro';
import Step from '../components/blog/article/Step.astro';
import Narrow from '../components/blog/article/Narrow.astro';
import Columns from '../components/blog/article/Columns.astro';
import Column from '../components/blog/article/Column.astro';
import Lead from '../components/blog/article/Lead.astro';
import Example from '../components/blog/article/Example.astro';
import Note from '../components/blog/article/Note.astro';
import Checklist from '../components/blog/article/Checklist.astro';
import Photo from '../components/blog/article/Photo.astro';
import Compare from '../components/blog/article/Compare.astro';
import Quote from '../components/blog/article/Quote.astro';
import Cta from '../components/blog/article/Cta.astro';
import { workSchema, type WorkData } from './work-schema';
import { blogSchema, type BlogData } from './blog-schema';
import { workImage } from './work-images';
import { blogImage } from './blog-entries';
import { locales, type Locale } from '../i18n/ui';

/** Cookie режиму превʼю: ставить /preview/start/…, прибирає /preview/exit */
export const PREVIEW_COOKIE = 'lindigo-preview';
/** Cookie, у який Keystatic кладе токен GitHub після входу в адмінку */
const TOKEN_COOKIE = 'keystatic-gh-access-token';
const REPO = 'lindigo-design/Lindigo-design';
const githubMode = import.meta.env.PUBLIC_KEYSTATIC_GITHUB === '1';

/** Що показуємо: кейс (колекція work) чи статтю (blog) */
export type PreviewKind = 'work' | 'blog';
export const isKind = (kind: string | null | undefined): kind is PreviewKind => kind === 'work' || kind === 'blog';

/** Колекції Keystatic (keystatic.config.ts) — для повернення з превʼю до запису в адмінці */
export const keystaticCollection = (kind: PreviewKind, lang: Locale) =>
  `${kind}${lang[0].toUpperCase()}${lang.slice(1)}` as const;

/** Блоки Markdoc — як у markdoc.config.mjs (ті самі компоненти, що бере збірка) */
const tags = {
  work: { chapter: Chapter, statement: Statement, slides: Slides, picture: CaseImage, video: CaseVideo, points: Points, problem: ProblemSolution, split: Split, textslide: TextSlide, scene: Scene, formula: Formula, rows: Rows, notes: Notes, gallery: Gallery },
  blog: { step: Step, narrow: Narrow, columns: Columns, column: Column, lead: Lead, example: Example, note: Note, checklist: Checklist, photo: Photo, compare: Compare, quote: Quote, cta: Cta },
};

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BRANCH = /^[\w.\/-]+$/;

export const isLocale = (lang: string | null | undefined): lang is Locale => locales.includes(lang as Locale);
export const isSlug = (slug: string | null | undefined): slug is string => !!slug && SLUG.test(slug);
export const cleanBranch = (branch: string | null) => (branch && BRANCH.test(branch) ? branch : 'main');

type Failure = { ok: false; status: number; message: string };
export type CasePreview = { ok: true; data: WorkData; Content: unknown } | Failure;
export type ArticlePreview = { ok: true; data: BlogData; body: string; Content: unknown } | Failure;

/** Текст файлу або причина, чому його не прочитати */
async function readSource(path: string, branch: string, token: string | undefined): Promise<{ text: string } | Failure> {
  if (!githubMode) {
    try {
      return { text: await readFile(join(process.cwd(), path), 'utf-8') };
    } catch {
      return { ok: false, status: 404, message: `There is no file ${path}. Save it in Keystatic first.` };
    }
  }
  if (!token) return { ok: false, status: 401, message: 'Sign in to the admin (/keystatic) with GitHub, then open the preview again.' };
  const headers = { Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' };
  const [repo, file] = await Promise.all([
    fetch(`https://api.github.com/repos/${REPO}`, { headers: { ...headers, Accept: 'application/vnd.github+json' }, cache: 'no-store' }),
    fetch(`https://api.github.com/repos/${REPO}/contents/${path}?ref=${encodeURIComponent(branch)}`, {
      headers: { ...headers, Accept: 'application/vnd.github.raw+json' },
      cache: 'no-store',
    }),
  ]);
  if (repo.status === 401 || file.status === 401) {
    return { ok: false, status: 401, message: 'The GitHub sign-in has expired. Sign in to the admin (/keystatic) again, then open the preview.' };
  }
  // Превʼю — лише для тих, хто може змінювати сайт (власниця й співавтори репозиторію)
  const canEdit = repo.ok && Boolean(((await repo.json()) as { permissions?: { push?: boolean } }).permissions?.push);
  if (!canEdit) return { ok: false, status: 403, message: 'This GitHub account cannot edit the site, so the preview is not available.' };
  if (file.status === 404) return { ok: false, status: 404, message: `There is no ${path} on the ${branch} branch. Save it in Keystatic first.` };
  if (!file.ok) return { ok: false, status: 502, message: `GitHub answered ${file.status}. Try again in a minute.` };
  return { text: await file.text() };
}

/** Файл Keystatic: поля (frontmatter) і текст з блоками Markdoc */
function splitFile(text: string) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const [frontmatter, body] = match ? [match[1], match[2]] : ['', text];
  return { fields: (parseYaml(frontmatter) ?? {}) as unknown, body };
}

function content(kind: PreviewKind, body: string) {
  const config = { ...markdocConfig, nodes: { ...assetsConfig.nodes, ...markdocConfig.nodes } };
  return createContentComponent(Renderer, JSON.stringify(Markdoc.parse(body)), config, {}, tags[kind], {});
}

const invalid = (error: unknown): Failure => ({ ok: false, status: 422, message: `The fields could not be read: ${(error as Error).message}` });

export async function loadCasePreview(lang: Locale, slug: string, branch: string, token: string | undefined): Promise<CasePreview> {
  const source = await readSource(`src/content/work/${lang}/${slug}.mdoc`, branch, token);
  if (!('text' in source)) return source;
  try {
    const { fields, body } = splitFile(source.text);
    // Картинки в полях — шляхи, як їх зберіг Keystatic: перетворюємо так само, як у блоках Markdoc
    const data = workSchema(z.string().transform((src) => workImage(src))).parse(fields);
    return { ok: true, data, Content: content('work', body) };
  } catch (error) {
    return invalid(error);
  }
}

export async function loadArticlePreview(lang: Locale, slug: string, branch: string, token: string | undefined): Promise<ArticlePreview> {
  const source = await readSource(`src/content/blog/${lang}/${slug}.mdoc`, branch, token);
  if (!('text' in source)) return source;
  try {
    const { fields, body } = splitFile(source.text);
    const data = blogSchema(z.string().transform((src) => blogImage(src))).parse(fields);
    return { ok: true, data, body, Content: content('blog', body) };
  } catch (error) {
    return invalid(error);
  }
}

export const previewToken = (cookies: { get(name: string): { value: string } | undefined }) => cookies.get(TOKEN_COOKIE)?.value;
