// Блоки тексту кейса (поле «Case study» у Keystatic → src/content/work/<мова>/<slug>.mdoc).
// Назви тегів — ті самі ключі, що в keystatic.config.ts (components). Компоненти — src/components/case/blocks/.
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
      },
    },
    slides: {
      render: component('./src/components/case/blocks/Slides.astro'),
      selfClosing: true,
      attributes: {
        slides: { type: Array },
      },
    },
    picture: {
      render: component('./src/components/case/blocks/CaseImage.astro'),
      selfClosing: true,
      attributes: {
        image: { type: String },
        alt: { type: String },
        width: { type: String, matches: ['grid', 'full'] },
      },
    },
    points: {
      render: component('./src/components/case/blocks/Points.astro'),
      selfClosing: true,
      attributes: {
        items: { type: Array },
      },
    },
  },
});
