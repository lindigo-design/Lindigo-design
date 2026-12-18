// Keystatic — адмінка для кейсів (http://localhost:4321/keystatic у npm run dev).
// Поки локальний режим: зміни записуються у файли проєкту. GitHub підключимо пізніше.
import { config, collection, fields } from '@keystatic/core';

// Картинки кейсу: Keystatic сам додає теку з slug кейсу (public/images/work/<slug>/…).
const workImages = {
  directory: 'public/images/work',
  publicPath: '/images/work/',
};

export default config({
  storage: { kind: 'local' },
  locale: 'en-US',
  ui: {
    brand: { name: 'Lindigo Design' },
  },
  collections: {
    work: collection({
      label: 'Work',
      path: 'src/content/work/*',
      slugField: 'slug',
      // Документ по центру, решта полів — збоку
      entryLayout: 'content',
      format: { contentField: 'content' },
      columns: ['title', 'order', 'draft'],
      schema: {
        title: fields.text({
          label: 'Title',
          description: 'The project name. Shown as the card heading and the page title.',
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: 'Page address',
          description:
            'The end of the page link, e.g. food-delivery-redesign gives /work/food-delivery-redesign. Use only lowercase Latin letters, numbers and hyphens.',
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
              message:
                'Use only lowercase Latin letters (a–z), numbers and single hyphens between words, e.g. food-delivery-redesign.',
            },
          },
        }),
        role: fields.text({
          label: 'Role',
          description: 'What you did on this project, e.g. Product designer.',
        }),
        year: fields.integer({
          label: 'Year',
          description: 'The year the project was finished, e.g. 2026.',
          validation: { min: 1990, max: 2100 },
        }),
        order: fields.integer({
          label: 'Order',
          description:
            'The position of this project in the list of works: 1 comes first. Give each project its own number.',
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          description: 'Platform and industry, shown as labels on the card. One tag per line, e.g. Mobile, E-commerce.',
          itemLabel: (props) => props.value || 'New tag',
        }),
        summary: fields.text({
          label: 'Short description',
          description:
            'One sentence about the result. Shown on the card and in search results, e.g. “Cut checkout from five steps to three.”',
          multiline: true,
        }),
        cover: fields.image({
          label: 'Cover image',
          description: 'The picture on the project card.',
          ...workImages,
        }),
        coverAlt: fields.text({
          label: 'Cover description (alt text)',
          description:
            'Describe what the cover shows, e.g. “Cart screen in a delivery app”. Read aloud by screen readers and shown if the image does not load.',
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'While this is ticked, the project is hidden from the website.',
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: 'Sharing image',
          description: 'The picture people see when the page link is shared in a messenger or social network.',
          ...workImages,
        }),
        content: fields.markdoc({
          label: 'Case study',
          description: 'The main text of the project page: task, process, solution, result. Mix text and images.',
          options: {
            image: workImages,
          },
        }),
      },
    }),
  },
});
