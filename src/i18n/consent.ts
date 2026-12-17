import type { Locale } from './ui';

/**
 * Банер згоди на cookies, вікно «Налаштування cookies» і кнопка у футері.
 * Figma «Lindigo design new site» → «Cookies · банер і налаштування (CNIL)», 17.12.2026 (українські тексти з макета).
 */
export const consentText: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    text: string;
    more: string;
    configure: string;
    deny: string;
    accept: string;
    settingsTitle: string;
    settingsIntro: string;
    necessary: string;
    necessaryTag: string;
    necessaryText: string;
    analytics: string;
    analyticsTag: string;
    analyticsText: string;
    denyAll: string;
    acceptAll: string;
    save: string;
    manage: string;
  }
> = {
  fr: {
    eyebrow: 'Cookies',
    title: 'Aidez-nous à améliorer le site',
    text: 'Nous aimerions savoir quelles pages vous sont utiles. Pour cela, nous utilisons Google Analytics, qui dépose des cookies. C’est vous qui choisissez de l’autoriser ou non. Vous pouvez modifier votre choix à tout moment en bas du site.',
    more: 'Politique de confidentialité',
    configure: 'Personnaliser',
    deny: 'Refuser',
    accept: 'Accepter',
    settingsTitle: 'Paramètres des cookies',
    settingsIntro: 'Choisissez les cookies que vous autorisez. Votre choix s’applique à toutes les pages du site.',
    necessary: 'Nécessaires',
    necessaryTag: 'Toujours actifs',
    necessaryText: 'Ils mémorisent la langue, le thème et votre choix concernant les cookies. Ils sont indispensables au bon fonctionnement du site.',
    analytics: 'Mesure d’audience',
    analyticsTag: 'Google Analytics',
    analyticsText: 'Ils indiquent les pages les plus consultées et d’où viennent les visiteurs. Cela nous aide à savoir quoi améliorer.',
    denyAll: 'Tout refuser',
    acceptAll: 'Tout accepter',
    save: 'Enregistrer mon choix',
    manage: 'Gestion des cookies',
  },
  en: {
    eyebrow: 'Cookies',
    title: 'Help us improve the website',
    text: 'We’d like to see which pages you find useful. For this we use Google Analytics, which sets cookies. You choose whether to allow it or not. You can change your choice at any time at the bottom of the website.',
    more: 'Privacy policy',
    configure: 'Customise',
    deny: 'Decline',
    accept: 'Accept',
    settingsTitle: 'Cookie settings',
    settingsIntro: 'Choose which cookies to allow. Your choice applies to every page of the website.',
    necessary: 'Necessary',
    necessaryTag: 'Always on',
    necessaryText: 'They remember your language, theme and cookie choice. The website needs them to work properly.',
    analytics: 'Analytics',
    analyticsTag: 'Google Analytics',
    analyticsText: 'They show which pages are viewed most and where visitors come from. This tells us what to improve.',
    denyAll: 'Decline all',
    acceptAll: 'Accept all',
    save: 'Save my choice',
    manage: 'Cookie settings',
  },
  uk: {
    eyebrow: 'Cookies',
    title: 'Допоможіть зробити сайт кращим',
    text: 'Ми хочемо бачити, які сторінки вам корисні. Для цього працює Google Analytics, вона зберігає cookies. Ви обираєте, дозволити це чи ні. Змінити вибір можна будь-коли внизу сайту.',
    more: 'Політика конфіденційності',
    configure: 'Налаштувати',
    deny: 'Відхилити',
    accept: 'Прийняти',
    settingsTitle: 'Налаштування cookies',
    settingsIntro: 'Оберіть, які cookies дозволити. Вибір діє на всіх сторінках сайту.',
    necessary: 'Необхідні',
    necessaryTag: 'Завжди увімкнені',
    necessaryText: 'Запам’ятовують мову, тему і ваш вибір щодо cookies. Потрібні, щоб сайт працював правильно.',
    analytics: 'Аналітика',
    analyticsTag: 'Google Analytics',
    analyticsText: 'Показують, які сторінки відкривають найчастіше і звідки приходять відвідувачі. Так ми розуміємо, що покращити.',
    denyAll: 'Відхилити все',
    acceptAll: 'Прийняти все',
    save: 'Зберегти вибір',
    manage: 'Налаштування cookies',
  },
};
