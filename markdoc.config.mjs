// Блоки тексту кейса (поле «Case study» у Keystatic → src/content/work/<мова>/<slug>.mdoc)
// і статті блогу (поле «Article» → src/content/blog/<мова>/<slug>.mdoc).
// Назви тегів — ті самі ключі, що в keystatic.config.ts (caseBlocks) і keystatic/blog.ts (articleBlocks).
// Компоненти — src/components/case/blocks/ і src/components/blog/article/.
import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    chapter: {
      render: component('./src/components/case/blocks/Chapter.astro'),
      attributes: {
        label: { type: String },
        title: { type: String },
        lead: { type: String },
        text: { type: String },
      },
    },
    statement: {
      render: component('./src/components/case/blocks/Statement.astro'),
      selfClosing: true,
      attributes: {
        label: { type: String },
        title: { type: String },
        text: { type: String },
        noteLabel: { type: String },
        noteText: { type: String },
        linkLabel: { type: String },
        linkUrl: { type: String },
      },
    },
    slides: {
      render: component('./src/components/case/blocks/Slides.astro'),
      selfClosing: true,
      attributes: {
        slides: { type: Array },
        keepRatio: { type: Boolean },
      },
    },
    picture: {
      render: component('./src/components/case/blocks/CaseImage.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        width: { type: String, matches: ['grid', 'full'] },
        keepRatio: { type: Boolean },
      },
    },
    video: {
      render: component('./src/components/case/blocks/CaseVideo.astro'),
      selfClosing: true,
      attributes: {
        video: { type: String },
        poster: { type: String },
        alt: { type: String },
        caption: { type: Boolean },
        keepRatio: { type: Boolean },
      },
    },
    problem: {
      render: component('./src/components/case/blocks/ProblemSolution.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        tone: { type: String, matches: ['dark', 'light'] },
        problemLabel: { type: String },
        problemTitle: { type: String },
        problemText: { type: String },
        problemTags: { type: String },
        color: { type: String },
        solutionLabel: { type: String },
        solutionTitle: { type: String },
        items: { type: Array },
        footer: { type: String },
      },
    },
    split: {
      render: component('./src/components/case/blocks/Split.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        label: { type: String },
        text: { type: String },
        highlight: { type: String },
        accent: { type: String },
        video: { type: String },
        poster: { type: String },
        videoAlt: { type: String },
        videoLabel: { type: String },
      },
    },
    points: {
      render: component('./src/components/case/blocks/Points.astro'),
      selfClosing: true,
      attributes: {
        items: { type: Array },
        numbered: { type: Boolean },
      },
    },
    rows: {
      render: component('./src/components/case/blocks/Rows.astro'),
      selfClosing: true,
      attributes: {
        taskLabel: { type: String },
        solutionLabel: { type: String },
        items: { type: Array },
      },
    },
    notes: {
      render: component('./src/components/case/blocks/Notes.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        label: { type: String },
        items: { type: Array },
      },
    },
    gallery: {
      render: component('./src/components/case/blocks/Gallery.astro'),
      selfClosing: true,
      attributes: {
        items: { type: Array },
      },
    },
    textslide: {
      render: component('./src/components/case/blocks/TextSlide.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        place: { type: String, matches: ['side', 'wide', 'top', 'corner', 'corners', 'gallery', 'end'] },
        tone: { type: String, matches: ['dark', 'light'] },
        label: { type: String },
        title: { type: String },
        text: { type: String },
        items: { type: Array },
        note: { type: String },
      },
    },
    scene: {
      render: component('./src/components/case/blocks/Scene.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        phoneImage: { type: String },
        alt: { type: String },
        layout: { type: String, matches: ['left', 'cards', 'tiles', 'steps', 'flank', 'split', 'center', 'corner'] },
        accent: { type: String },
        title: { type: String },
        subtitle: { type: String },
        text: { type: String },
        list: { type: String },
        cards: { type: Array },
        chips: { type: Array },
        note: { type: String },
      },
    },
    formula: {
      render: component('./src/components/case/blocks/Formula.astro'),
      selfClosing: true,
      attributes: {
        items: { type: Array },
      },
    },
    // ---------- Статті блогу ----------
    step: {
      render: component('./src/components/blog/article/Step.astro'),
      attributes: { label: { type: String }, title: { type: String } },
    },
    narrow: {
      render: component('./src/components/blog/article/Narrow.astro'),
      attributes: { aside: { type: String } },
    },
    columns: {
      render: component('./src/components/blog/article/Columns.astro'),
      attributes: { layout: { type: String, matches: ['even', 'end', 'stretch', 'photo-left', 'narrow-left', 'closing'] } },
    },
    column: {
      render: component('./src/components/blog/article/Column.astro'),
      attributes: {
        gap: { type: String, matches: ['16', '20', '24', '40', '48'] },
        width: { type: String, matches: ['full', 'measure', 'narrow'] },
        spaced: { type: Boolean },
        small: { type: Boolean },
      },
    },
    lead: {
      render: component('./src/components/blog/article/Lead.astro'),
      selfClosing: true,
      attributes: { text: { type: String }, tag: { type: String, matches: ['lead', 'subheading', 'large'] } },
    },
    example: {
      render: component('./src/components/blog/article/Example.astro'),
      selfClosing: true,
      attributes: { text: { type: String }, loose: { type: Boolean } },
    },
    note: {
      render: component('./src/components/blog/article/Note.astro'),
      selfClosing: true,
      attributes: { label: { type: String }, text: { type: String }, narrow: { type: Boolean } },
    },
    checklist: {
      render: component('./src/components/blog/article/Checklist.astro'),
      selfClosing: true,
      attributes: { items: { type: Array } },
    },
    photo: {
      render: component('./src/components/blog/article/Photo.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        shape: { type: String, matches: ['checklist', 'tall', 'wide', 'seo', 'closing'] },
      },
    },
    compare: {
      render: component('./src/components/blog/article/Compare.astro'),
      selfClosing: true,
      attributes: {
        before: { type: String },
        beforeAlt: { type: String },
        after: { type: String },
        afterAlt: { type: String },
        label: { type: String },
      },
    },
    quote: {
      render: component('./src/components/blog/article/Quote.astro'),
      selfClosing: true,
      attributes: { text: { type: String }, source: { type: String }, script: { type: String } },
    },
    cta: {
      render: component('./src/components/blog/article/Cta.astro'),
      selfClosing: true,
      attributes: { text: { type: String }, button: { type: String }, link: { type: String } },
    },
  },
});
