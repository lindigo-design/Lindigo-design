/**
 * Тексти кнопок «Поділитися» (src/components/ShareLinks.astro): шапка кейса, далі — шапка статті блогу.
 */
import type { Locale } from './ui';

export interface ShareText {
  label: string;
  linkedin: string;
  facebook: string;
  copy: string;
  copied: string;
}

export const shareText: Record<Locale, ShareText> = {
  uk: {
    label: 'Поділитися',
    linkedin: 'Поділитися в LinkedIn',
    facebook: 'Поділитися у Facebook',
    copy: 'Скопіювати посилання',
    copied: 'Посилання скопійовано',
  },
  fr: {
    label: 'Partager',
    linkedin: 'Partager sur LinkedIn',
    facebook: 'Partager sur Facebook',
    copy: 'Copier le lien',
    copied: 'Lien copié',
  },
  en: {
    label: 'Share',
    linkedin: 'Share on LinkedIn',
    facebook: 'Share on Facebook',
    copy: 'Copy link',
    copied: 'Link copied',
  },
};
