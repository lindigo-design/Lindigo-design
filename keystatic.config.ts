// Keystatic — адмінка для кейсів і статей блогу.
// Два режими:
// - локальний (за замовчуванням у npm run dev, http://127.0.0.1:4321/keystatic): зміни записуються у файли проєкту;
// - GitHub (копія сайту на Vercel; локально — npm run dev:github): вхід через GitHub,
//   кожне збереження — коміт одразу в main репозиторію lindigo-design/Lindigo-design.
//   Вмикає змінна PUBLIC_KEYSTATIC_GITHUB=1 (на Vercel її ставить astro.config.mjs сам).
// Три колекції з однаковими полями — по одній на мову: src/content/work/{fr,en,uk}/<slug>.mdoc.
// Сторінку кейса збирає шаблон src/components/case/CasePage.astro; блоки тексту — markdoc.config.mjs.
import { config, collection, fields } from '@keystatic/core';
import { block, wrapper } from '@keystatic/core/content-components';
import { blogCollection } from './keystatic/blog';
import { workSpheres, workTypes } from './src/data/work-taxonomy';
import { worksText } from './src/i18n/works';

// Картинки кейсу: src/assets/work/<slug>/… — Astro сам їх стискає. Теку з slug Keystatic додає сам.
// Шлях записується відносно файлу кейса (src/content/work/<мова>/), щоб його прочитав Astro.
const workImages = {
  directory: 'src/assets/work',
  publicPath: '../../../assets/work/',
};

const SHARED_IMAGES =
  'Images are shared by the French, English and Ukrainian versions of this project. If you replace or delete an image here, check the other two versions.';

const imageField = (label: string, description: string) =>
  fields.image({ label, description: `${description} ${SHARED_IMAGES}`, ...workImages });

/** Блоки, які вставляються в текст кейса через «+» (назви — як теги в markdoc.config.mjs) */
const caseBlocks = {
  chapter: wrapper({
    label: 'Chapter',
    description:
      'A section with a small label, a big title and an intro, like “Logo” or “Colour”. Put slides, numbered points or text inside it.',
    ContentView: ({ value, children }) => [[value.label, value.title].filter(Boolean).join(' · '), children],
    schema: {
      label: fields.text({ label: 'Small label', description: 'Shown above the big title, e.g. Concept.' }),
      title: fields.text({
        label: 'Big title',
        description: 'One or two short words, shown very large in capitals, e.g. The mark.',
        validation: { isRequired: true },
      }),
      lead: fields.text({
        label: 'Intro',
        description: 'One sentence in a large font under the title. Optional.',
        multiline: true,
      }),
      text: fields.text({
        label: 'Paragraph',
        description: 'A few sentences under the intro. Optional.',
        multiline: true,
      }),
    },
  }),
  statement: block({
    label: 'Statement',
    description: 'A short label on the left and a heading with a paragraph on the right, like “About the project” or “Summary”.',
    ContentView: ({ value }) => [value.label, value.title].filter(Boolean).join(' · '),
    schema: {
      label: fields.text({ label: 'Small label', description: 'E.g. About the project.' }),
      title: fields.text({ label: 'Heading', multiline: true, validation: { isRequired: true } }),
      text: fields.text({ label: 'Paragraph', multiline: true, validation: { isRequired: true } }),
      noteLabel: fields.text({ label: 'Note label', description: 'Optional small note under the paragraph, e.g. Format.' }),
      noteText: fields.text({ label: 'Note text', description: 'Leave empty if you do not need a note.', multiline: true }),
      linkLabel: fields.text({ label: 'Link text', description: 'Optional link under the paragraph, e.g. Open datatixx.com.' }),
      linkUrl: fields.url({ label: 'Link address', description: 'Starts with https://. Opens in a new tab.' }),
    },
  }),
  slides: block({
    label: 'Slides',
    description:
      'One or more large images (1352 × 760), one under another, each with an optional caption. Tick “Keep proportions” to show images whole, at their own height.',
    ContentView: ({ value }) => `${value.slides.length} ${value.slides.length === 1 ? 'image' : 'images'}: ${value.slides.map((s) => s.alt).join(', ')}`,
    schema: {
      slides: fields.array(
        fields.object({
          image: imageField('Image', 'Best size: 2704 × 1520 pixels.'),
          alt: fields.text({
            label: 'Description',
            description: 'What the image shows. Read aloud by screen readers; shown under the image if the box below is ticked.',
          }),
          caption: fields.checkbox({ label: 'Show the description as a caption under the image', defaultValue: false }),
        }),
        {
          label: 'Slides',
          itemLabel: (props) => props.fields.alt.value || 'Slide',
        },
      ),
      keepRatio: fields.checkbox({
        label: 'Keep proportions',
        description: 'Show each image whole, at its own height, without cropping it to 1352 × 760.',
        defaultValue: false,
      }),
    },
  }),
  video: block({
    label: 'Video',
    description: 'A short silent animation (MP4) that plays on a loop, the size of a slide (1352 × 760). Use it for motion, e.g. an animated logo or palette.',
    ContentView: ({ value }) => `Video: ${value.alt || 'no description'}`,
    schema: {
      video: fields.file({
        label: 'Video file',
        description: `MP4 without sound, 16:9, 1920 pixels wide, best under 3 MB. ${SHARED_IMAGES}`,
        validation: { isRequired: true },
        ...workImages,
      }),
      poster: imageField('Still image', 'A frame from the video, shown while it loads and to visitors who turned off animations. 2704 × 1520 pixels.'),
      alt: fields.text({
        label: 'Description',
        description: 'What the video shows. Read aloud by screen readers; shown under the video if the box below is ticked.',
      }),
      caption: fields.checkbox({ label: 'Show the description as a caption under the video', defaultValue: false }),
      keepRatio: fields.checkbox({
        label: 'Keep proportions',
        description: 'Show the video whole, at its own height, without cropping it to 1352 × 760 (for videos that are not 16:9).',
        defaultValue: false,
      }),
    },
  }),
  split: block({
    label: 'Split',
    description:
      'Two halves the size of a slide: an image with text on it on the left, a looping video on the right. Write the texts in each language.',
    ContentView: ({ value }) => `Split: ${value.label || value.alt || 'image + video'}`,
    schema: {
      image: imageField('Left image', 'Fills the left half, best 1352 × 1520 pixels. Leave empty space at the top and bottom for the text.'),
      alt: fields.text({ label: 'Left image · description', description: 'What the image shows. Read aloud by screen readers.' }),
      label: fields.text({ label: 'Left · small label', description: 'Top left, in capitals. One or two lines.', multiline: true }),
      text: fields.text({ label: 'Left · text', description: 'At the bottom, in capitals. One or two sentences.', multiline: true }),
      highlight: fields.text({ label: 'Left · highlight', description: 'Part of the text above to show in the brand colour. Copy it exactly. Optional.' }),
      accent: fields.text({ label: 'Highlight colour', description: 'Hex code, e.g. #2228A8.' }),
      video: fields.file({
        label: 'Right video',
        description: `MP4 without sound, fills the right half. ${SHARED_IMAGES}`,
        ...workImages,
      }),
      poster: imageField('Right video · still image', 'A frame from the video, shown while it loads.'),
      videoAlt: fields.text({ label: 'Right video · description', description: 'What the video shows. Read aloud by screen readers.' }),
      videoLabel: fields.text({ label: 'Right · small label', description: 'Top right, in capitals. One or two lines.', multiline: true }),
    },
  }),
  problem: block({
    label: 'Problem / Solution',
    description:
      'Two halves the size of a slide: the problem written over a photo on the left, the solution with numbered points on a brand colour on the right. Write the texts in each language.',
    ContentView: ({ value }) => [value.problemTitle, value.solutionTitle].filter(Boolean).join(' → '),
    schema: {
      image: imageField('Background photo', 'Photo without text behind the problem, best 1352 × 1520 pixels or larger.'),
      tone: fields.select({
        label: 'Text on photo',
        options: [
          { label: 'Dark text (light photo)', value: 'dark' },
          { label: 'Light text (dark photo)', value: 'light' },
        ],
        defaultValue: 'dark',
      }),
      problemLabel: fields.text({ label: 'Problem · small label', description: 'At the top, e.g. The problem.' }),
      problemTitle: fields.text({ label: 'Problem · heading', validation: { isRequired: true } }),
      problemText: fields.text({ label: 'Problem · paragraph', multiline: true }),
      problemTags: fields.text({ label: 'Problem · bottom line', description: 'Short words at the bottom, e.g. Unique pieces · Unclear size.' }),
      color: fields.text({
        label: 'Panel colour',
        description: 'The brand colour behind the solution, as a hex code, e.g. #2128A8. Text on it is light, so pick a dark colour.',
      }),
      solutionLabel: fields.text({ label: 'Solution · small label', description: 'At the top, e.g. The solution.' }),
      solutionTitle: fields.text({ label: 'Solution · heading', multiline: true, validation: { isRequired: true } }),
      items: fields.array(
        fields.object({
          title: fields.text({ label: 'Title', description: 'A few words, shown in capitals.' }),
          text: fields.text({ label: 'Text', description: 'One sentence.', multiline: true }),
        }),
        { label: 'Solution · points', itemLabel: (props) => props.fields.title.value || 'Point' },
      ),
      footer: fields.text({ label: 'Solution · bottom line', description: 'E.g. POLYVA · E-commerce.' }),
    },
  }),
  picture: block({
    label: 'Image',
    description: 'One large image on its own: across the page grid (with rounded corners) or edge to edge.',
    ContentView: ({ value }) => `${value.width === 'full' ? 'Edge to edge' : 'Page grid'}: ${value.alt}`,
    schema: {
      image: imageField('Image', 'Best size: 2704 × 1520 pixels (edge to edge: 3840 pixels wide).'),
      alt: fields.text({ label: 'Description (alt text)', description: 'What the image shows. Read aloud by screen readers.' }),
      width: fields.select({
        label: 'Width',
        options: [
          { label: 'Page grid, rounded corners', value: 'grid' },
          { label: 'Edge to edge', value: 'full' },
        ],
        defaultValue: 'grid',
      }),
      keepRatio: fields.checkbox({
        label: 'Keep proportions',
        description: 'Only for “Page grid”: show the image whole, at its own height, without cropping it to 1352 × 760.',
        defaultValue: false,
      }),
    },
  }),
  points: block({
    label: 'Points',
    description:
      'Short ideas side by side, e.g. the ideas behind a logo. Works best with 3 to 6 points. If every title is one letter (e.g. the letters of a logo), the letters are shown large.',
    ContentView: ({ value }) => value.items.map((item) => item.title).join(' · '),
    schema: {
      items: fields.array(
        fields.object({
          title: fields.text({ label: 'Title', description: 'One to three words.' }),
          label: fields.text({ label: 'Small label', description: 'Optional, between the title and the text, e.g. who it is for.' }),
          text: fields.text({ label: 'Text', description: 'One or two sentences.', multiline: true }),
        }),
        {
          label: 'Points',
          itemLabel: (props) => props.fields.title.value || 'Point',
        },
      ),
      numbered: fields.checkbox({
        label: 'Numbers',
        description: 'Show large numbers (01, 02, 03) above bigger titles. Best with 3 or 4 points.',
        defaultValue: false,
      }),
    },
  }),
  rows: block({
    label: 'Rows',
    description:
      'Parts of the project, one row each: an image and a text side by side, swapping sides from row to row. Rows are numbered automatically.',
    ContentView: ({ value }) => `Rows: ${value.items.map((item) => item.title).join(' · ')}`,
    schema: {
      taskLabel: fields.text({ label: 'Task label', description: 'The small word above every task, e.g. Task.' }),
      solutionLabel: fields.text({ label: 'Solution label', description: 'The small word above every solution, e.g. Solution.' }),
      items: fields.array(
        fields.object({
          image: imageField('Image', 'Best size: 1552 × 1040 pixels.'),
          alt: fields.text({ label: 'Description (alt text)', description: 'What the image shows. Read aloud by screen readers.' }),
          title: fields.text({ label: 'Title', description: 'E.g. Branding.' }),
          task: fields.text({ label: 'Task', description: 'One sentence.', multiline: true }),
          solution: fields.text({ label: 'Solution', description: 'Two to four sentences. An empty line starts a new paragraph.', multiline: true }),
          tags: fields.text({ label: 'What was done', description: 'E.g. Logo · Brand book · Print.' }),
          linkLabel: fields.text({ label: 'Link text', description: 'Optional, e.g. Open datatixx.com.' }),
          linkUrl: fields.url({ label: 'Link address', description: 'Starts with https://. Opens in a new tab.' }),
          note: fields.text({ label: 'Note', description: 'Optional small text at the end.', multiline: true }),
        }),
        { label: 'Rows', itemLabel: (props) => props.fields.title.value || 'Row' },
      ),
    },
  }),
  notes: block({
    label: 'Image + notes',
    description: 'An image on the left and a few short notes with headings on the right.',
    ContentView: ({ value }) => `Image + notes: ${value.label || value.alt}`,
    schema: {
      image: imageField('Image', 'Best size: 1232 × 1024 pixels.'),
      alt: fields.text({ label: 'Description (alt text)', description: 'What the image shows. Read aloud by screen readers.' }),
      label: fields.text({ label: 'Small label', description: 'Above the notes. Optional.' }),
      items: fields.array(
        fields.object({
          title: fields.text({ label: 'Title', description: 'A few words.' }),
          text: fields.text({ label: 'Text', description: 'One sentence.', multiline: true }),
        }),
        { label: 'Notes', itemLabel: (props) => props.fields.title.value || 'Note' },
      ),
    },
  }),
  gallery: block({
    label: 'Gallery',
    description: 'Images and short silent videos with captions, two (wide) or three (tall) in a row. Keep each row the same size.',
    ContentView: ({ value }) => `Gallery: ${value.items.map((item) => item.caption || item.alt).join(' · ')}`,
    schema: {
      items: fields.array(
        fields.object({
          size: fields.select({
            label: 'Size',
            options: [
              { label: 'Wide, two in a row (660 × 371)', value: 'wide' },
              { label: 'Tall, three in a row (429 × 606)', value: 'tall' },
            ],
            defaultValue: 'wide',
          }),
          image: imageField('Image', 'Best size: wide 1320 × 742, tall 1290 × 1821 pixels. For a video, this is its still frame.'),
          video: fields.file({
            label: 'Video file',
            description: `Optional. MP4 without sound, 16:9, best under 3 MB. ${SHARED_IMAGES}`,
            ...workImages,
          }),
          alt: fields.text({ label: 'Description (alt text)', description: 'What it shows. Read aloud by screen readers.' }),
          caption: fields.text({ label: 'Caption', description: 'The small text under it. Optional.' }),
        }),
        { label: 'Images and videos', itemLabel: (props) => props.fields.caption.value || props.fields.alt.value || 'Item' },
      ),
    },
  }),
  textslide: block({
    label: 'Text slide',
    description:
      'A slide (1352 × 760) with an empty area on the picture and your text on top of it. Write the text in each language. On tablets and phones the text moves above the picture.',
    ContentView: ({ value }) => `Text slide: ${value.title || value.text || value.alt}`,
    schema: {
      image: imageField('Image', 'The slide without the text, 2704 × 1520 pixels. Leave empty space where the text goes.'),
      alt: fields.text({ label: 'Description (alt text)', description: 'What the image shows. Read aloud by screen readers.' }),
      place: fields.select({
        label: 'Text position',
        options: [
          { label: 'Left, narrow column', value: 'side' },
          { label: 'Left, wide column', value: 'wide' },
          { label: 'Top left', value: 'top' },
          { label: 'Small top left corner', value: 'corner' },
          { label: 'Text bottom left, note top right', value: 'corners' },
          { label: 'Heading top left, note bottom right', value: 'gallery' },
          { label: 'Right half, lower part', value: 'end' },
        ],
        defaultValue: 'side',
      }),
      tone: fields.select({
        label: 'Text colour',
        options: [
          { label: 'Dark text (light image)', value: 'dark' },
          { label: 'Light text (dark image)', value: 'light' },
        ],
        defaultValue: 'dark',
      }),
      label: fields.text({ label: 'Small label', description: 'In capitals above the heading. Optional.' }),
      title: fields.text({ label: 'Heading', multiline: true }),
      text: fields.text({ label: 'Text', description: 'One or two sentences.', multiline: true }),
      items: fields.array(
        fields.object({
          title: fields.text({ label: 'Name', description: 'E.g. Client.' }),
          text: fields.text({ label: 'Text', multiline: true }),
        }),
        { label: 'Rows', description: 'A small table under the heading. Optional, best with the wide column.', itemLabel: (props) => props.fields.title.value || 'Row' },
      ),
      note: fields.text({ label: 'Note', description: 'A second text in the opposite corner. Used by the positions with a note.', multiline: true }),
    },
  }),
  scene: block({
    label: 'Scene',
    description:
      'A dark slide of any height with an empty area on the picture and your text, points or cards on top of it. Write the text in each language. On tablets and phones the text moves above the phone image.',
    ContentView: ({ value }) => `Scene: ${value.title || value.text || value.alt}`,
    schema: {
      image: imageField('Image', 'The slide without the text, 2704 pixels wide, any height. Leave empty space where the text goes.'),
      phoneImage: imageField('Image for phones', 'The same picture cropped to the object, without the empty space, about 1400 pixels wide.'),
      alt: fields.text({ label: 'Description (alt text)', description: 'What the image shows. Read aloud by screen readers.' }),
      layout: fields.select({
        label: 'Layout',
        options: [
          { label: 'Text and points on the left', value: 'left' },
          { label: 'Text on the left, three cards at the bottom', value: 'cards' },
          { label: 'Heading, four small tiles, text', value: 'tiles' },
          { label: 'Heading and numbered cards on the left', value: 'steps' },
          { label: 'Two cards on both sides of the object', value: 'flank' },
          { label: 'Heading on the left, text on the right', value: 'split' },
          { label: 'Heading and text in the centre', value: 'center' },
          { label: 'A phrase in the top right corner', value: 'corner' },
        ],
        defaultValue: 'left',
      }),
      accent: fields.text({ label: 'Accent colour', description: 'The brand colour for points and card borders, as a hex code, e.g. #E8392A. Empty: red.' }),
      title: fields.text({ label: 'Heading', multiline: true }),
      subtitle: fields.text({ label: 'Subheading', description: 'Optional.' }),
      text: fields.text({ label: 'Text', description: 'One or two sentences.', multiline: true }),
      list: fields.text({ label: 'Points', description: 'One point per line. Optional.', multiline: true }),
      cards: fields.array(
        fields.object({
          icon: fields.select({
            label: 'Icon',
            options: [
              { label: 'None', value: '' },
              { label: 'Spark', value: 'spark' },
              { label: 'Fingerprint', value: 'fingerprint' },
              { label: 'Layers', value: 'layers' },
              { label: 'Frame', value: 'scan' },
              { label: 'Grid', value: 'grid' },
              { label: 'Dot', value: 'dot' },
              { label: 'Diagram', value: 'diagram' },
              { label: 'Info', value: 'info' },
            ],
            defaultValue: '',
          }),
          label: fields.text({ label: 'Small label', description: 'In capitals at the top of the card.' }),
          title: fields.text({ label: 'Heading' }),
          text: fields.text({ label: 'Text', multiline: true }),
          list: fields.text({ label: 'Points', description: 'One point per line.', multiline: true }),
        }),
        { label: 'Cards', itemLabel: (props) => props.fields.label.value || props.fields.title.value || 'Card' },
      ),
      chips: fields.array(fields.object({ title: fields.text({ label: 'Name' }), text: fields.text({ label: 'Text' }) }), {
        label: 'Small cards',
        description: 'A row under the cards, best with four. Optional.',
        itemLabel: (props) => props.fields.title.value || 'Small card',
      }),
      note: fields.text({ label: 'Note', description: 'One line at the bottom. Optional.' }),
    },
  }),
  formula: block({
    label: 'Formula',
    description: 'What a logo is made of: picture cards with “+” between them and “=” before the last one, with a short text under each.',
    ContentView: ({ value }) => value.items.map((item) => item.alt).join(' + '),
    schema: {
      items: fields.array(
        fields.object({
          image: imageField('Card', 'A card with an icon and its name, about 948 × 984 pixels.'),
          alt: fields.text({ label: 'Description (alt text)', description: 'What the card shows, e.g. Sun.' }),
          text: fields.text({ label: 'Text', description: 'One or two short sentences.', multiline: true }),
        }),
        { label: 'Cards', description: 'Best with 3 to 5 cards. The last one is the result.', itemLabel: (props) => props.fields.alt.value || 'Card' },
      ),
    },
  }),
};

const workCollection = (lang: 'fr' | 'en' | 'uk', label: string) =>
  collection({
    label,
    path: `src/content/work/${lang}/*`,
    slugField: 'slug',
    // Документ по центру, решта полів — збоку
    entryLayout: 'content',
    format: { contentField: 'content' },
    columns: ['title', 'order', 'draft'],
    // Кнопка превʼю в адмінці: кейс (і чернетку) видно на сайті одразу після збереження, до деплою (src/preview/)
    previewUrl: `/preview/start/{slug}?kind=work&lang=${lang}&branch={branch}`,
    schema: {
      title: fields.text({
        label: 'Title',
        description: 'The project name. Shown as the page title and in the breadcrumbs.',
        validation: { isRequired: true },
      }),
      slug: fields.text({
        label: 'Page address',
        description:
          'The end of the page link, e.g. food-delivery-redesign gives /realisations/food-delivery-redesign/. Use only lowercase Latin letters, numbers and hyphens. Use the same address in all three languages.',
        validation: {
          isRequired: true,
          pattern: {
            regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            message:
              'Use only lowercase Latin letters (a–z), numbers and single hyphens between words, e.g. food-delivery-redesign.',
          },
        },
      }),
      titleLines: fields.text({
        label: 'Title on the page',
        description:
          'The big title at the top of the page is split into two lines. Leave empty to split after the first word. To choose yourself, write the title here in two lines.',
        multiline: true,
      }),
      subtitle: fields.text({
        label: 'Subtitle',
        description:
          'A smaller line under the big title, in the accent colour, e.g. Ceramic Studio. Use it instead of a second title line when the name is long. Optional.',
      }),
      script: fields.text({
        label: 'Handwritten caption',
        description: 'A few words in handwriting under the big title, e.g. logo book. Latin letters only. Optional.',
      }),
      summary: fields.text({
        label: 'Short description',
        description:
          'One sentence about the project. Shown under the big title and in search results, e.g. “Cut checkout from five steps to three.”',
        multiline: true,
      }),
      tags: fields.array(fields.text({ label: 'Service' }), {
        label: 'Services',
        description: 'What was done, shown under “Services” below the title, e.g. Logo, Visual identity, Logo book. One per line.',
        itemLabel: (props) => props.value || 'New service',
      }),
      clientLabel: fields.text({
        label: 'Client label',
        description: 'The word above the client name, e.g. Shop or Salon. Leave empty to show “Client”.',
      }),
      client: fields.text({
        label: 'Client',
        description: 'The client name and place. Press Enter where the text should go to a new line.',
        multiline: true,
      }),
      year: fields.text({
        label: 'Year',
        description: 'The year the project was finished, e.g. 2026.',
        validation: { pattern: { regex: /^(\d{4})?$/, message: 'Write the year with four digits, e.g. 2026.' } },
      }),
      format: fields.text({
        label: 'Format',
        description: 'The kind of project, e.g. Self-initiated project or Client project.',
      }),
      site: fields.text({
        label: 'Website',
        description: 'The address of the finished website, e.g. https://datatixx.com. Shown as a link next to the other facts. Optional.',
        validation: { pattern: { regex: /^(https?:\/\/\S+)?$/, message: 'Start with https://' } },
      }),
      workTypes: fields.multiselect({
        label: 'Work type',
        description: 'Used by the filters on the Work page. Tick everything that fits.',
        options: workTypes.map((value) => ({ label: worksText.en.types[value], value })),
        defaultValue: [],
      }),
      sphere: fields.select({
        label: 'Industry',
        description: 'The client’s field, used by the filters on the Work page.',
        options: [{ label: 'Not set', value: '' }, ...workSpheres.map((value) => ({ label: worksText.en.spheres[value], value }))],
        defaultValue: '',
      }),
      order: fields.integer({
        label: 'Order',
        description: 'The position of this project in the list of works and in “Other work” at the bottom of case pages: 1 comes first. Give each project its own number: the website will not build if two published projects share one.',
        validation: { isRequired: true, min: 1 },
      }),
      draft: fields.checkbox({
        label: 'Draft',
        description: 'While this is ticked, the project is hidden from the website (you still see it in npm run dev).',
        defaultValue: false,
      }),
      cover: imageField('Cover image', 'The large picture under the top of the page. Best size: 2704 × 1520 pixels.'),
      coverVideo: fields.file({
        label: 'Cover video',
        description: `Optional. An MP4 without sound that plays on a loop instead of the cover image; the cover image becomes its still frame. 16:9, 1920 pixels wide, best under 3 MB. ${SHARED_IMAGES}`,
        ...workImages,
      }),
      coverAlt: fields.text({
        label: 'Cover description (alt text)',
        description:
          'Describe what the cover shows, e.g. “Cart screen in a delivery app”. Read aloud by screen readers and shown if the image does not load.',
      }),
      ogImage: imageField(
        'Sharing image',
        'The picture people see when the page link is shared in a messenger or social network. Leave empty to use the cover.',
      ),
      seoTitle: fields.text({
        label: 'Search title',
        description: 'The title in the browser tab and in search results. Leave empty to use “Title · Lindigo Design”.',
      }),
      seoDescription: fields.text({
        label: 'Search description',
        description: 'The text under the title in search results. Leave empty to use the short description.',
        multiline: true,
      }),
      formTitle: fields.text({
        label: 'Form heading',
        description: 'The question next to the form at the bottom. Leave empty to use the usual one.',
        multiline: true,
      }),
      formMessage: fields.text({
        label: 'Form message hint',
        description: 'The hint inside the message field of the form. Leave empty to use the usual one.',
      }),
      next: fields.object(
        {
          title: fields.text({ label: 'Project name', description: 'E.g. Marishami.' }),
          tags: fields.text({ label: 'What was done', description: 'E.g. Branding · Logo.' }),
          slug: fields.text({
            label: 'Page address',
            description: 'The end of that project’s link, e.g. marishami.',
            validation: {
              pattern: { regex: /^([a-z0-9]+(?:-[a-z0-9]+)*)?$/, message: 'Use only lowercase Latin letters, numbers and hyphens.' },
            },
          }),
          cover: imageField('Cover', 'The project picture on the right.'),
        },
        {
          label: 'Next project',
          description:
            'A large link to one chosen project at the bottom of the page. Leave empty to hide it. The “Other work” cards under it are added automatically from the other published projects.',
        },
      ),
      content: fields.markdoc({
        label: 'Case study',
        description:
          'The main part of the page. Add blocks with “+”: Statement, Chapter, Slides, Image, Video, Points, Problem / Solution, Split, Rows, Image + notes, Gallery, Text slide, Formula. You can also write plain text, headings and lists between blocks.',
        options: {
          image: false,
          table: false,
          codeBlock: false,
          divider: false,
          blockquote: false,
          heading: [2, 3, 4],
        },
        components: caseBlocks,
      }),
    },
  });

const githubMode = import.meta.env.PUBLIC_KEYSTATIC_GITHUB === '1';

export default config({
  storage: githubMode
    ? { kind: 'github', repo: { owner: 'lindigo-design', name: 'Lindigo-design' } }
    : { kind: 'local' },
  locale: 'en-US',
  ui: {
    brand: { name: 'Lindigo Design' },
    navigation: {
      Portfolio: ['workFr', 'workEn', 'workUk'],
      Blog: ['blogFr', 'blogEn', 'blogUk'],
    },
  },
  collections: {
    workFr: workCollection('fr', 'Work · FR'),
    workEn: workCollection('en', 'Work · EN'),
    workUk: workCollection('uk', 'Work · UK'),
    blogFr: blogCollection('fr', 'Articles · FR', 'blogFr'),
    blogEn: blogCollection('en', 'Articles · EN', 'blogEn'),
    blogUk: blogCollection('uk', 'Articles · UK', 'blogUk'),
  },
});
