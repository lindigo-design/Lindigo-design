/** Тексти сторінки кейса (новий макет «Кейс … · Editorial», 14.12.2026) */

/** Блок «Мітка + великий заголовок» з вступом: H3 і (необов'язково) абзац Body XL */
export interface CaseSectionText {
  label: string;
  title: string;
  lead: string;
  text?: string;
}

export interface CaseText {
  meta: { title: string; description: string };
  hero: {
    crumbs: [string, string];
    crumbsLabel: string;
    /** Праворуч над заголовком («Кейс 02 / 04») */
    counter: string;
    /** Заголовок у два рядки, другий — з відступом */
    title: [string, string];
    /** Рукописний підпис під заголовком (декор) */
    script: string;
    lead: string;
    facts: { label: string; value: string }[];
  };
  /** Альтернативний текст великих фото без підпису */
  alt: { cover: string; moodboard: string; wide: string };
  about: { label: string; title: string; text: string; note?: { label: string; text: string } };
  concept: CaseSectionText & { ideas: { title: string; text: string }[]; slide: string };
  logo: CaseSectionText & { slides: { versions: string; grid: string; colors: string } };
  color: CaseSectionText & { slide: string };
  type: CaseSectionText & { slides: { fonts: string; inUse: string } };
  pattern: CaseSectionText & { slides: { pattern: string; lettering: string } };
  usage: CaseSectionText & {
    slides: {
      packaging: string;
      badge: string;
      cards: string;
      paper: string;
      apron: string;
      badgePhoto: string;
      tag: string;
      tagBouquet: string;
      stories: string;
      instagram: string;
    };
  };
  result: { label: string; title: string; text: string };
  next: { label: string; all: string; title: string; tags: string; link: string; alt: string };
  form: { label: string; title: string; text: string; other: string; message: string; submit: string; note: string };
}
