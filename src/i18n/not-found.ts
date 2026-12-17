import type { Locale } from './ui';

/** Сторінка 404 (Figma «404 · варіант B · квіти в нулі», 17.12.2026; українські тексти з макета) */
export const notFoundText: Record<Locale, { docTitle: string; description: string; title: string; text: string; home: string }> = {
  fr: {
    docTitle: 'Page introuvable',
    description: 'Cette page n’existe pas ou a été déplacée.',
    title: 'Page égarée.',
    text: 'Le lien est peut-être obsolète, ou la page a déménagé. Reprenons le bon chemin : commencez par l’accueil ou découvrez nos réalisations.',
    home: 'Retour à l’accueil',
  },
  en: {
    docTitle: 'Page not found',
    description: 'This page does not exist or has been moved.',
    title: 'This page got lost.',
    text: 'The link may be out of date, or the page has moved. Let’s get you back on track: start from the home page or have a look at our work.',
    home: 'Back to home',
  },
  uk: {
    docTitle: 'Сторінку не знайдено',
    description: 'Такої сторінки немає або її перенесено.',
    title: 'Сторінка загубилась.',
    text: 'Посилання могло застаріти, або сторінка переїхала. Повернемо вас на правильний шлях: почніть з головної або подивіться наші роботи.',
    home: 'На головну',
  },
};
