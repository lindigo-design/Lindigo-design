/** Плашка превʼю з адмінки (src/components/PreviewBar.astro) для кейсів і статей: бачить лише власниця */
import type { Locale } from './ui';

export const previewText: Record<Locale, { label: string; text: string; exit: string }> = {
  uk: { label: 'Превʼю', text: `Цю сторінку бачите тільки\u00a0ви`, exit: 'Вийти з превʼю' },
  fr: { label: 'Aperçu', text: `Cette page n’est visible que par\u00a0vous`, exit: 'Quitter l’aperçu' },
  en: { label: 'Preview', text: `Only you can see this\u00a0page`, exit: 'Exit preview' },
};
