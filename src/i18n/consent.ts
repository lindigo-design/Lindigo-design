import type { Locale } from './ui';

/** Банер згоди на cookies Google Analytics і посилання «Налаштування cookies» у футері */
export const consentText: Record<Locale, { title: string; text: string; more: string; deny: string; accept: string; manage: string }> = {
  fr: {
    title: 'Cookies de mesure d’audience',
    text: 'Avec votre accord, nous utilisons Google Analytics pour savoir comment le site est consulté et l’améliorer. Ces cookies ne sont déposés que si vous les acceptez. Vous pouvez changer d’avis à tout moment via «\u00a0Gestion des cookies\u00a0» en bas de page.',
    more: 'Politique de confidentialité',
    deny: 'Refuser',
    accept: 'Accepter',
    manage: 'Gestion des cookies',
  },
  en: {
    title: 'Analytics cookies',
    text: 'With your consent, we use Google Analytics to understand how the website is used and improve it. These cookies are only set if you accept them. You can change your mind at any time via “Cookie settings” at the bottom of the page.',
    more: 'Privacy policy',
    deny: 'Decline',
    accept: 'Accept',
    manage: 'Cookie settings',
  },
  uk: {
    title: 'Cookies для статистики',
    text: 'З вашої згоди ми використовуємо Google Analytics, щоб розуміти, як відвідувачі користуються сайтом, і покращувати його. Ці cookies встановлюються, лише якщо ви погодитеся. Змінити рішення можна будь-коли через «Налаштування cookies» внизу сторінки.',
    more: 'Політика конфіденційності',
    deny: 'Відмовитися',
    accept: 'Прийняти',
    manage: 'Налаштування cookies',
  },
};
