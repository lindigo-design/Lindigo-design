/**
 * Спільні тексти шаблону сторінки кейса (src/components/case/CasePage.astro) — однакові для всіх кейсів.
 * Тексти самого кейса — у Keystatic (src/content/work/<мова>/<slug>.mdoc).
 * Взято з кейса Fleurs de Matisa (FR і EN — чернетка перекладу Claude, 14.12.2026, TODO: вичитати).
 * Нерозривні пробіли (N): перед « : ; ? ! » у французькій, після коротких слів.
 */
import type { Locale } from './ui';

const N = ' ';

export interface CasePageText {
  /** Хлібні крихти: перший пункт і підпис для читачів екрана */
  crumbsRoot: string;
  crumbsLabel: string;
  /** Підписи фактів унизу першого екрана; client — якщо в кейсі не вказано свій («Крамниця», «Салон») */
  facts: { client: string; role: string; year: string; format: string };
  next: { label: string; all: string; link: string };
  form: { label: string; title: string; text: string; other: string; message: string; submit: string; note: string };
}

export const casePageText: Record<Locale, CasePageText> = {
  uk: {
    crumbsRoot: 'Роботи',
    crumbsLabel: 'Ви тут',
    facts: { client: 'Клієнт', role: 'Напрями', year: 'Рік', format: 'Формат' },
    next: { label: 'Наступний проєкт', all: 'Усі роботи', link: 'Дивитися кейс' },
    form: {
      label: 'Написати нам',
      title: 'Відкриваєте справу або оновлюєте бренд?',
      text: 'Напишіть кілька речень про ваш проєкт. Відповімо протягом двох робочих днів.',
      other: 'Інші способи зв’язку',
      message: 'Розкажіть про вашу справу, клієнтів і що хочете змінити',
      submit: 'Надіслати запит',
      note: 'Кожен запит ми читаємо особисто і відповідаємо протягом двох робочих днів.',
    },
  },
  fr: {
    crumbsRoot: 'Réalisations',
    crumbsLabel: 'Vous êtes ici',
    facts: { client: 'Client', role: 'Prestations', year: 'Année', format: 'Format' },
    next: { label: 'Projet suivant', all: 'Toutes les réalisations', link: 'Voir le projet' },
    form: {
      label: 'Nous écrire',
      title: `Vous lancez votre activité ou renouvelez votre${N}marque${N}?`,
      text: `Écrivez-nous quelques phrases sur votre projet. Nous répondons sous deux jours${N}ouvrés.`,
      other: 'Autres moyens de contact',
      message: 'Parlez-nous de votre activité, de vos clients et de ce que vous voulez changer',
      submit: 'Envoyer la demande',
      note: `Nous lisons chaque demande personnellement et répondons sous deux jours${N}ouvrés.`,
    },
  },
  en: {
    crumbsRoot: 'Work',
    crumbsLabel: 'You are here',
    facts: { client: 'Client', role: 'Services', year: 'Year', format: 'Format' },
    next: { label: 'Next project', all: 'All work', link: 'View case' },
    form: {
      label: 'Write to us',
      title: 'Starting a business or refreshing your brand?',
      text: `Write a few sentences about your project. We reply within two working${N}days.`,
      other: 'Other ways to reach us',
      message: 'Tell us about your business, your clients and what you want to change',
      submit: 'Send request',
      note: `We read every request personally and reply within two working${N}days.`,
    },
  },
};
