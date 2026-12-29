/**
 * Тексти першого слайда кейса GreenThumbHub (src/components/case/greenthumbhub/Intro.astro) трьома мовами.
 * Англійська — з кейса на Behance (Figma «GTH — Design System», 01 · Intro), французька й українська — переклад.
 */
import type { Locale } from '../ui';

export interface GthIntroText {
  /** Пігулка ліворуч: напрям і рік */
  kind: string;
  /** Пігулка праворуч: платформи */
  platforms: string;
  alt: string;
}

export const gthIntro: Record<Locale, GthIntroText> = {
  en: {
    kind: 'UX/UI · 2026',
    platforms: 'Web · Mobile · Tablet',
    alt: 'A laptop with the GreenThumbHub basil page resting on mossy stones',
  },
  fr: {
    kind: 'UX/UI · 2026',
    platforms: 'Web · Mobile · Tablette',
    alt: 'Un ordinateur portable ouvert sur la page du basilic de GreenThumbHub, posé sur des pierres couvertes de mousse',
  },
  uk: {
    kind: 'UX/UI · 2026',
    platforms: 'Веб · Телефон · Планшет',
    alt: 'Ноутбук зі сторінкою базиліку в GreenThumbHub на каменях, порослих мохом',
  },
};
