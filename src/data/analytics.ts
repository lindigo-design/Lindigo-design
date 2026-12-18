/**
 * Google Analytics 4. Скрипт Google вантажиться тільки після згоди відвідувача (банер CookieConsent).
 * Працює на кінцевому сайті й на тестовій копії Hostinger (щоб перевірити в GA «У реальному часі»);
 * на GitHub Pages, копії з адмінкою на Vercel і в npm run dev — вимкнено.
 */
export const GA_ID = 'G-X3QT4QV8X2';

export const analyticsEnabled =
  import.meta.env.PROD && import.meta.env.PUBLIC_PREVIEW !== 'true' && import.meta.env.PUBLIC_ADMIN_COPY !== 'true';

/** Скільки пам'ятаємо вибір відвідувача (рекомендація CNIL — близько 6 місяців) */
export const CONSENT_DAYS = 182;

/** Строк дії cookies _ga (CNIL — не більше 13 місяців) */
export const GA_COOKIE_SECONDS = 13 * 30 * 24 * 60 * 60;
