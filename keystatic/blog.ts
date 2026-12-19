// Keystatic — колекції статей блогу «Articles · FR / EN / UK» (підключені в keystatic.config.ts).
// Файли: src/content/blog/{fr,en,uk}/<slug>.mdoc; картинки: src/assets/blog/<slug>/ (Keystatic сам додає теку з slug).
// Сторінку статті збирає шаблон src/components/blog/ArticlePage.astro; блоки тексту — markdoc.config.mjs і
// src/components/blog/article/. Час читання рахується сам (src/data/blog-entries.ts), окремого поля немає.
import { collection, fields } from '@keystatic/core';
import { block, wrapper } from '@keystatic/core/content-components';

type Lang = 'fr' | 'en' | 'uk';

const blogImages = {
  directory: 'src/assets/blog',
  publicPath: '../../../assets/blog/',
};

const SHARED_IMAGES =
  'Images are shared by the French, English and Ukrainian versions of this article. If you replace or delete an image here, check the other two versions.';

const imageField = (label: string, description: string) =>
  fields.image({ label, description: `${description} ${SHARED_IMAGES}`, ...blogImages });

const requiredImage = (label: string, description: string) =>
  fields.image({ label, description: `${description} ${SHARED_IMAGES}`, ...blogImages, validation: { isRequired: true } });

const text = (label: string, description?: string, required = false) =>
  fields.text({ label, description, multiline: true, ...(required ? { validation: { isRequired: true } } : {}) });

/** Блоки, які вставляються в текст статті через «+» (назви — як теги в markdoc.config.mjs) */
export const articleBlocks = {
  step: wrapper({
    label: 'Step',
    description:
      'A big part of the article with a line on top, a small accent label on the left and a heading, e.g. “Step 01 / 06”. Put text, columns, photos and notes inside it.',
    ContentView: ({ value, children }) => [[value.label, value.title.replace(/\|/g, ' ')].filter(Boolean).join(' · '), children],
    schema: {
      label: fields.text({ label: 'Small label', description: 'E.g. Step 01 / 06 or Checklist.' }),
      title: fields.text({
        label: 'Heading',
        description: 'The heading of this part. To start a new line at a certain place, type | there.',
        validation: { isRequired: true },
      }),
    },
  }),
  narrow: wrapper({
    label: 'Narrow column',
    description:
      'Text in one column in the middle of the page, easier to read. Optionally with a small label on the left, e.g. Lindigo Design Studio.',
    ContentView: ({ value, children }) => [value.aside || 'Narrow column', children],
    schema: {
      aside: fields.text({ label: 'Label on the left', description: 'Optional, e.g. Lindigo Design Studio.' }),
    },
  }),
  columns: wrapper({
    label: 'Two columns',
    description: 'Two columns side by side. Put exactly two “Column” blocks inside. On phones they go one under another.',
    ContentView: ({ value, children }) => [`Two columns · ${value.layout}`, children],
    schema: {
      layout: fields.select({
        label: 'Proportions',
        options: [
          { label: 'Wide left, narrow right', value: 'even' },
          { label: 'Wide left, narrow right, bottoms aligned', value: 'end' },
          { label: 'Wide left, narrow right, photo as tall as the text', value: 'stretch' },
          { label: 'Tall narrow photo left, text right', value: 'photo-left' },
          { label: 'Narrow left, wide right', value: 'narrow-left' },
          { label: 'Text left, photo right (summary)', value: 'closing' },
        ],
        defaultValue: 'even',
      }),
    },
  }),
  column: wrapper({
    label: 'Column',
    description: 'One column inside “Two columns”, or a group of things that should stay close together.',
    ContentView: ({ value, children }) => [`Column · gap ${value.gap}`, children],
    schema: {
      gap: fields.select({
        label: 'Space between the things inside',
        options: [
          { label: 'Small (16)', value: '16' },
          { label: '20', value: '20' },
          { label: 'Normal (24)', value: '24' },
          { label: 'Large (40)', value: '40' },
          { label: 'Very large (48)', value: '48' },
        ],
        defaultValue: '24',
      }),
      width: fields.select({
        label: 'Width',
        options: [
          { label: 'Full', value: 'full' },
          { label: 'Two thirds of the page', value: 'measure' },
          { label: 'Slightly narrower', value: 'narrow' },
        ],
        defaultValue: 'full',
      }),
      spaced: fields.checkbox({ label: 'Extra space above (for a part with its own subheading)', defaultValue: false }),
      small: fields.checkbox({ label: 'Lists in a smaller font', defaultValue: false }),
    },
  }),
  lead: block({
    label: 'Lead',
    description: 'The main idea in a large accent font, e.g. at the start of a step.',
    ContentView: ({ value }) => value.text,
    schema: {
      text: text('Text', undefined, true),
      tag: fields.select({
        label: 'Kind',
        description: 'Choose “Subheading” when this text names the part that follows.',
        options: [
          { label: 'Lead (accent colour)', value: 'lead' },
          { label: 'Subheading (accent colour)', value: 'subheading' },
          { label: 'Large text (heading colour)', value: 'large' },
        ],
        defaultValue: 'lead',
      }),
    },
  }),
  example: block({
    label: 'Example',
    description: 'A short example with an accent line on the left. The label “Example” is added in the right language.',
    ContentView: ({ value }) => value.text,
    schema: {
      text: text('Text', undefined, true),
      loose: fields.checkbox({ label: 'More space under the label', defaultValue: false }),
    },
  }),
  note: block({
    label: 'Note',
    description: 'A short tip with an accent line on top, e.g. “Your step” or “Studio tip”.',
    ContentView: ({ value }) => [value.label, value.text].filter(Boolean).join(': '),
    schema: {
      label: fields.text({ label: 'Label', description: 'E.g. Your step.', validation: { isRequired: true } }),
      text: text('Text', undefined, true),
      narrow: fields.checkbox({ label: 'Slightly narrower text', defaultValue: false }),
    },
  }),
  checklist: block({
    label: 'Checklist',
    description: 'A list of tick boxes readers can tick (nothing is saved).',
    ContentView: ({ value }) => `${value.items.length} items`,
    schema: {
      items: fields.array(fields.text({ label: 'Item', multiline: true }), {
        label: 'Items',
        itemLabel: (props) => props.value || 'Item',
      }),
    },
  }),
  photo: block({
    label: 'Photo',
    description: 'A photo with a thin border. The shape sets its proportions.',
    ContentView: ({ value }) => `Photo · ${value.shape}${value.alt ? `: ${value.alt}` : ''}`,
    schema: {
      image: requiredImage('Image', 'Best size: twice the width shown on the page.'),
      alt: fields.text({ label: 'Description (alt text)', description: 'What the photo shows. Leave empty if it is only decoration.' }),
      shape: fields.select({
        label: 'Shape',
        options: [
          { label: 'Almost square (next to a checklist)', value: 'checklist' },
          { label: 'Tall and narrow', value: 'tall' },
          { label: 'Wide', value: 'wide' },
          { label: 'Landscape', value: 'seo' },
          { label: 'Almost square (summary)', value: 'closing' },
        ],
        defaultValue: 'wide',
      }),
    },
  }),
  compare: block({
    label: 'Before / after',
    description: 'Two screenshots of the same page with a slider between them.',
    ContentView: ({ value }) => `Before / after: ${value.label}`,
    schema: {
      before: requiredImage('Before', 'Best size: 2700 × 1574 pixels.'),
      beforeAlt: fields.text({ label: 'Before: description' }),
      after: requiredImage('After', 'Same size as “Before”.'),
      afterAlt: fields.text({ label: 'After: description' }),
      label: fields.text({ label: 'Slider name for screen readers', description: 'E.g. Website before and after the redesign.' }),
    },
  }),
  quote: block({
    label: 'Quote',
    description: 'A large quote in the middle of the page, with its source and a handwritten word under it. Put it between steps.',
    ContentView: ({ value }) => value.text,
    schema: {
      text: text('Quote', undefined, true),
      source: fields.text({ label: 'Source', description: 'Who said it.' }),
      script: fields.text({ label: 'Handwritten word', description: 'Optional, Latin letters only, e.g. listen first.' }),
    },
  }),
  cta: block({
    label: 'Call to action',
    description: 'A sentence and a button, e.g. at the end of the article.',
    ContentView: ({ value }) => `${value.text} → ${value.button}`,
    schema: {
      text: text('Text', undefined, true),
      button: fields.text({ label: 'Button text', validation: { isRequired: true } }),
      link: fields.text({
        label: 'Button link',
        description: 'A page of this site, e.g. /contact/#contact-form. The language is added automatically.',
        defaultValue: '/contact/#contact-form',
      }),
    },
  }),
};

const CATEGORIES = [
  { label: 'UI/UX', value: 'uiux' },
  { label: 'Websites', value: 'sites' },
  { label: 'Online shops', value: 'shops' },
  { label: 'Branding', value: 'branding' },
  { label: 'Photo and content', value: 'photo' },
  { label: 'How we work', value: 'process' },
] as const;

export const blogCollection = (lang: Lang, label: string, self: string) =>
  collection({
    label,
    path: `src/content/blog/${lang}/*`,
    slugField: 'slug',
    entryLayout: 'content',
    format: { contentField: 'content' },
    columns: ['title', 'publishedAt', 'draft'],
    // Кнопка превʼю в адмінці: статтю (і чернетку) видно на сайті одразу після збереження, до деплою (src/preview/)
    previewUrl: `/preview/start/{slug}?kind=blog&lang=${lang}&branch={branch}`,
    schema: {
      title: fields.text({
        label: 'Title',
        description: 'The article title. Shown on the article card and in the browser tab.',
        validation: { isRequired: true },
      }),
      slug: fields.text({
        label: 'Page address',
        description:
          'The end of the page link, e.g. prix-site-web gives /blog/prix-site-web/. Use only lowercase Latin letters, numbers and hyphens. Use the same address in all three languages. Do not change it once the article is published.',
        validation: {
          isRequired: true,
          pattern: {
            regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            message: 'Use only lowercase Latin letters (a–z), numbers and single hyphens between words, e.g. prix-site-web.',
          },
        },
      }),
      titleLines: fields.text({
        label: 'Title on the page',
        description:
          'The big title at the top of the article, as steps. Write it in two or three lines, the way it should break. Leave empty to use the title in one line.',
        multiline: true,
      }),
      script: fields.text({
        label: 'Handwritten word',
        description: 'Optional, after the last line of the title, e.g. the guide. Latin letters only.',
      }),
      compactTitle: fields.checkbox({
        label: 'Smaller headings on phones',
        description: 'Tick for long titles that do not fit on a phone (often French).',
        defaultValue: false,
      }),
      summary: fields.text({
        label: 'Short description',
        description: 'One or two sentences. Shown on the article card and in search results.',
        multiline: true,
        validation: { isRequired: true },
      }),
      category: fields.select({
        label: 'Category',
        description: 'Used for the filter on the blog page and on the card.',
        options: [...CATEGORIES],
        defaultValue: 'sites',
      }),
      topic: fields.text({
        label: 'Topic',
        description: 'Shown in the breadcrumbs and under “Topic” at the top of the article, e.g. Web design and strategy. Leave empty to show the category.',
      }),
      publishedAt: fields.date({
        label: 'Publish date',
        description: 'Articles are sorted by this date, newest first. The newest one is shown at the top of the blog page.',
        validation: { isRequired: true },
      }),
      updatedAt: fields.date({ label: 'Updated', description: 'Optional: the date of the last important change.' }),
      author: fields.text({ label: 'Author', defaultValue: 'Yana Levchenko' }),
      tags: fields.array(fields.text({ label: 'Tag' }), {
        label: 'Tags',
        description: 'Optional keywords, one per line.',
        itemLabel: (props) => props.value || 'New tag',
      }),
      cover: requiredImage('Cover', 'Shown at the top of the article and on the card. Best size: 2704 × 1600 pixels.'),
      coverAlt: fields.text({ label: 'Cover description (alt text)', description: 'What the cover shows. Read aloud by screen readers.' }),
      ogImage: imageField('Image for sharing', 'Optional. Shown when the link is shared in social media and messengers. Leave empty to use the cover.'),
      related: fields.multiRelationship({
        label: 'Read also',
        description: 'Up to three other articles shown at the end. Leave empty to show the three newest.',
        collection: self,
        validation: { length: { max: 3 } },
      }),
      draft: fields.checkbox({
        label: 'Draft',
        description: 'Drafts are hidden on the site and in the blog list. You can still see them in npm run dev.',
        defaultValue: false,
      }),
      content: fields.markdoc({
        label: 'Article',
        description:
          'The text of the article. Leave it empty while the article is not written: the card will lead to a “coming soon” page. Add blocks with “+”: Step, Narrow column, Two columns, Column, Lead, Example, Note, Checklist, Photo, Before / after, Quote, Call to action. You can also write plain text, headings, lists, links, quotes, tables and images.',
        options: {
          image: blogImages,
          table: true,
          codeBlock: false,
          divider: false,
          blockquote: true,
          heading: [2, 3],
        },
        components: articleBlocks,
      }),
    },
  });
