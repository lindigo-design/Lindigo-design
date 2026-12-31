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
  facts: { client: string; services: string; year: string; format: string; site: string };
  /** Блок «Інші роботи»: інші опубліковані кейси з Keystatic за полем «Order» (CaseMore.astro) */
  more: { label: string; title: string };
  next: { label: string; all: string; link: string };
  form: { label: string; title: string; text: string; other: string; message: string; submit: string; note: string };
}

export const casePageText: Record<Locale, CasePageText> = {
  uk: {
    crumbsRoot: 'Роботи',
    crumbsLabel: 'Ви тут',
    facts: { client: 'Клієнт', services: 'Послуги', year: 'Рік', format: 'Формат', site: 'Сайт' },
    more: { label: 'Портфоліо', title: 'Інші роботи' },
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
    facts: { client: 'Client', services: 'Prestations', year: 'Année', format: 'Format', site: 'Site' },
    more: { label: 'Portfolio', title: 'Autres réalisations' },
    next: { label: 'Projet suivant', all: 'Toutes les réalisations', link: 'Découvrir le projet' },
    form: {
      label: 'Contactez-nous',
      title: `Vous lancez votre activité ou renouvelez votre${N}marque${N}?`,
      text: `Parlez-nous de votre projet en quelques phrases. Nous vous répondrons sous deux jours${N}ouvrés.`,
      other: 'Autres moyens de nous contacter',
      message: 'Parlez-nous de votre activité, de vos clients et de ce que vous souhaitez changer',
      submit: 'Envoyer ma demande',
      note: `Nous lisons personnellement chaque demande et répondons sous deux jours${N}ouvrés.`,
    },
  },
  en: {
    crumbsRoot: 'Work',
    crumbsLabel: 'You are here',
    facts: { client: 'Client', services: 'Services', year: 'Year', format: 'Format', site: 'Website' },
    more: { label: 'Portfolio', title: 'Other work' },
    next: { label: 'Next project', all: 'All work', link: 'View case study' },
    form: {
      label: 'Get in touch',
      title: 'Starting a business or refreshing your brand?',
      text: `Tell us a little about your project. We’ll reply within two working${N}days.`,
      other: 'Other ways to get in touch',
      message: 'Tell us about your business, your customers and what you would like to change',
      submit: 'Send enquiry',
      note: `We read every enquiry personally and reply within two working${N}days.`,
    },
  },
};
