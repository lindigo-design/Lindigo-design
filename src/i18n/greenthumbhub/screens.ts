/**
 * Тексти слайдів кейса GreenThumbHub: Wireframes, Onboarding (два слайди), Phones, Dashboard
 * (src/components/case/greenthumbhub/{Wireframes,Onboarding,Phones,Dashboard}.astro).
 * Англійська — з кейса на Behance (Figma «GTH — Design System», сторінка Behance), французька й українська — переклад.
 * Інтерфейс на екранах лишається англійським (він у картинках), тому назви кнопок з екранів (Done, Remind me) не перекладаємо.
 *
 * Розмітка кольорів — rich() з src/components/case/greenthumbhub/rich.ts:
 *   [[y:…]] — лаймовий акцент (на світлому фото слайдів Wireframes і Onboarding — лаймова «маркерна» підкладка з текстом Deep Moss).
 */
import type { Locale } from '../ui';

export interface GthScreensText {
  wireframes: { tag: string; lead: string; altRow1: string; altRow2: string };
  onboarding: { tag: string; lead: string; altDevices: string; altSteps: string };
  phones: { alt: string };
  dashboard: {
    tag: string;
    title: [string, string];
    eyebrow: string;
    subtitle: string;
    text: string;
    items: { title: string; text: string }[];
    alt: string;
  };
}

const en: GthScreensText = {
  wireframes: {
    tag: 'Wireframes',
    lead: 'Desktop and mobile wireframes share one logic — [[y:plan, check, act, share.]] The layout changes with the screen, the path doesn’t.',
    altRow1:
      'Wireframes: a plant card on desktop, the plant ID start screen on a phone, the catalog page, the camera on a phone and the family garden plan',
    altRow2: 'Wireframes: the garden makeover form, vacation mode on a phone and the community page with a question and an answer',
  },
  onboarding: {
    tag: 'Onboarding',
    lead: '[[y:Sign in from any screen.]] Start on a laptop, finish on a phone — your garden is already there.',
    altDevices:
      'Onboarding on a laptop — the “Where is your garden?” step — and three phones with the splash screen, log in and account creation',
    altSteps: 'Three onboarding steps on phones and the last step on a laptop: garden type, goals and gardening experience',
  },
  phones: {
    alt: 'GreenThumbHub mobile screens laid out at an angle: the plant ID camera, the basil card, weather and tasks, balcony settings and vacation mode',
  },
  dashboard: {
    tag: 'Key screens',
    title: ['Care that [[y:follows the weather]]', 'Frost and rain catch gardeners off guard.'],
    eyebrow: 'Today · Dashboard',
    subtitle: 'One screen that tells Viktor what to do today — and why.',
    text: 'The weather comes first. Frost tonight? The urgent task goes on top. Rain tomorrow? Watering moves by itself. Tasks, the week and the garden — all on one screen.',
    items: [
      { title: 'Frost alert on top', text: 'The most urgent task gets the biggest card. One tap: Done or Remind me.' },
      { title: 'Tasks that move with the rain', text: 'No watering on Thursday — it rains. The task moves to Friday by itself.' },
      { title: 'Weather + streak', text: '5-day forecast and a weekly streak keep Viktor coming back.' },
    ],
    alt: 'The Today dashboard on a laptop: a frost alert to cover the tomatoes, today’s tasks, watering moved because of rain and a five-day forecast',
  },
};

const fr: GthScreensText = {
  wireframes: {
    tag: 'Wireframes',
    lead: 'Les wireframes ordinateur et mobile suivent une même logique : [[y:planifier, vérifier, agir, partager.]] La mise en page change avec l’écran, le parcours reste le même.',
    altRow1:
      'Wireframes : la fiche d’une plante sur ordinateur, l’écran d’identification sur mobile, la page du catalogue, l’appareil photo sur mobile et le plan d’un jardin familial',
    altRow2: 'Wireframes : le formulaire de réaménagement du jardin, le mode vacances sur mobile et la page de la communauté avec une question et une réponse',
  },
  onboarding: {
    tag: 'Onboarding',
    lead: '[[y:Connectez-vous depuis n’importe quel écran.]] Commencez sur l’ordinateur, terminez sur le téléphone : votre jardin vous y attend déjà.',
    altDevices:
      'L’onboarding sur ordinateur, étape « Où se trouve votre jardin ? », et trois téléphones avec l’écran d’accueil, la connexion et la création de compte',
    altSteps: 'Trois étapes de l’onboarding sur mobile et la dernière sur ordinateur : type de jardin, objectifs et expérience du jardinage',
  },
  phones: {
    alt: 'Écrans mobiles de GreenThumbHub disposés en biais : l’appareil photo d’identification, la fiche du basilic, la météo et les tâches, les réglages du balcon et le mode vacances',
  },
  dashboard: {
    tag: 'Écrans clés',
    title: ['Un entretien qui [[y:suit la météo]]', 'Le gel et la pluie prennent les jardiniers au dépourvu.'],
    eyebrow: 'Aujourd’hui · Tableau de bord',
    subtitle: 'Un seul écran qui dit à Viktor quoi faire aujourd’hui, et pourquoi.',
    text: 'La météo passe en premier. Du gel cette nuit ? La tâche urgente remonte en haut. De la pluie demain ? L’arrosage se décale tout seul. Les tâches, la semaine et le jardin : tout tient sur un seul écran.',
    items: [
      { title: 'L’alerte gel en haut', text: 'La tâche la plus urgente a la plus grande carte. Un seul geste : Done ou Remind me.' },
      { title: 'Des tâches qui suivent la pluie', text: 'Pas d’arrosage jeudi : il pleut. La tâche passe d’elle-même à vendredi.' },
      { title: 'Météo + série', text: 'Les prévisions sur 5 jours et une série hebdomadaire donnent à Viktor l’envie de revenir.' },
    ],
    alt: 'Le tableau de bord Today sur ordinateur : une alerte gel pour couvrir les tomates, les tâches du jour, un arrosage décalé à cause de la pluie et la météo sur cinq jours',
  },
};

const uk: GthScreensText = {
  wireframes: {
    tag: 'Вайрфрейми',
    lead: 'Вайрфрейми для комп’ютера й телефона мають одну логіку — [[y:спланувати, перевірити, зробити, поділитися.]] Макет змінюється разом з екраном, шлях — ні.',
    altRow1:
      'Вайрфрейми: картка рослини на комп’ютері, стартовий екран розпізнавання на телефоні, сторінка каталогу, камера на телефоні й план сімейного саду',
    altRow2: 'Вайрфрейми: форма редизайну саду, режим відпустки на телефоні й сторінка спільноти з питанням і відповіддю',
  },
  onboarding: {
    tag: 'Онбординг',
    lead: '[[y:Увійти можна з будь-якого екрана.]] Почніть на ноутбуці, завершіть на телефоні — ваш сад уже там.',
    altDevices: 'Онбординг на ноутбуці — крок «Where is your garden?» — і три телефони із заставкою, входом і створенням акаунта',
    altSteps: 'Три кроки онбордингу на телефонах і останній крок на ноутбуці: тип саду, цілі й досвід садівника',
  },
  phones: {
    alt: 'Мобільні екрани GreenThumbHub, розкладені під кутом: камера розпізнавання рослин, картка базиліку, погода й завдання, налаштування балкона й режим відпустки',
  },
  dashboard: {
    tag: 'Ключові екрани',
    title: ['Догляд, що [[y:зважає на погоду]]', 'Заморозки й дощ заскочують садівників зненацька.'],
    eyebrow: 'Сьогодні · Дашборд',
    subtitle: 'Один екран, що підказує Віктору, що робити сьогодні — і чому.',
    text: 'Спершу — погода. Уночі заморозок? Термінове завдання стає першим. Завтра дощ? Полив переноситься сам. Завдання, тиждень і сад — на одному екрані.',
    items: [
      { title: 'Попередження про заморозок — угорі', text: 'Найтерміновіше завдання отримує найбільшу картку. Один дотик: Done або Remind me.' },
      { title: 'Завдання, що зсуваються з дощем', text: 'У четвер поливати не треба — буде дощ. Завдання саме переходить на п’ятницю.' },
      { title: 'Погода + серія', text: 'Прогноз на 5 днів і тижнева серія спонукають Віктора повертатися.' },
    ],
    alt: 'Дашборд Today на ноутбуці: попередження про заморозок, щоб накрити помідори, завдання на сьогодні, полив, перенесений через дощ, і прогноз на п’ять днів',
  },
};

export const gthScreensText: Record<Locale, GthScreensText> = { en, fr, uk };
