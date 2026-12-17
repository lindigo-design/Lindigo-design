import type { Locale } from './ui';

/**
 * Сторінки помилок 404, 500 і 503 (Figma «Lindigo design new site»: «404 · варіант B · квіти в нулі»,
 * «500 · збій на сервері», «503 · сайт на оновленні», 17.12.2026; українські тексти з макета).
 * {email} у тексті — посилання на пошту студії.
 */
export type ErrorCode = '404' | '500' | '503';

type ErrorText = {
  /** Назва вкладки */
  docTitle: string;
  description: string;
  /** Підзаголовок під цифрами (h1) */
  title: string;
  text: string;
};

export const errorText: Record<Locale, Record<ErrorCode, ErrorText> & { home: string; write: string; reload: string }> = {
  fr: {
    '404': {
      docTitle: 'Page introuvable',
      description: 'Cette page n’existe pas ou a été déplacée.',
      title: 'Page égarée.',
      text: 'Le lien est peut-être obsolète, ou la page a déménagé. Reprenons le bon chemin : commencez par l’accueil ou découvrez nos réalisations.',
    },
    '500': {
      docTitle: 'Erreur du serveur',
      description: 'Le serveur ne répond pas pour le moment.',
      title: 'Le serveur fait une pause.',
      text: 'Essayez d’actualiser la page dans une minute. Si vous envoyiez un formulaire, écrivez-nous pour être sûr que votre demande nous parvienne : {email}',
    },
    '503': {
      docTitle: 'Site en maintenance',
      description: 'Le site est en cours de mise à jour.',
      title: 'Site en maintenance.',
      text: 'Nous mettons le site à jour pour le rendre encore plus agréable. Revenez un peu plus tard ou écrivez-nous à {email}.',
    },
    home: 'Retour à l’accueil',
    write: 'Nous écrire',
    reload: 'Actualiser la page',
  },
  en: {
    '404': {
      docTitle: 'Page not found',
      description: 'This page does not exist or has been moved.',
      title: 'This page got lost.',
      text: 'The link may be out of date, or the page has moved. Let’s get you back on track: start from the home page or have a look at our work.',
    },
    '500': {
      docTitle: 'Server error',
      description: 'The server is not responding right now.',
      title: 'The server took a break.',
      text: 'Try refreshing the page in a minute. If you were sending a form, write to us so your request is sure to reach us: {email}',
    },
    '503': {
      docTitle: 'Website being updated',
      description: 'The website is being updated.',
      title: 'Website being updated.',
      text: 'We’re updating the website to make it even easier to use. Check back a little later or write to us at {email}.',
    },
    home: 'Back to home',
    write: 'Write to us',
    reload: 'Refresh the page',
  },
  uk: {
    '404': {
      docTitle: 'Сторінку не знайдено',
      description: 'Такої сторінки немає або її перенесено.',
      title: 'Сторінка загубилась.',
      text: 'Посилання могло застаріти, або сторінка переїхала. Повернемо вас на правильний шлях: почніть з головної або подивіться наші роботи.',
    },
    '500': {
      docTitle: 'Збій на сервері',
      description: 'Сервер зараз не відповідає.',
      title: 'Сервер узяв паузу.',
      text: 'Спробуйте оновити сторінку за хвилину. Якщо ви надсилали форму, напишіть нам, щоб запит точно дійшов: {email}',
    },
    '503': {
      docTitle: 'Сайт на оновленні',
      description: 'Сайт зараз оновлюється.',
      title: 'Сайт на оновленні.',
      text: 'Ми оновлюємо сайт, щоб він став ще зручнішим. Зазирніть трохи пізніше або напишіть нам на {email}.',
    },
    home: 'На головну',
    write: 'Написати нам',
    reload: 'Оновити сторінку',
  },
};
