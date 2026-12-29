/**
 * Тексти слайдів кейса GreenThumbHub: «Шлях користувача», «Чотири шляхи», каталог на ноутбуці, кольори, типографіка, іконки
 * (src/components/case/greenthumbhub/{UserPath,Flows,CatalogShot,Colors,Type,Icons}.astro).
 * Англійська — з кейса на Behance (Figma «GTH — Design System», сторінка Behance), французька й українська — переклад.
 * Назви кольорів (Fresh Lime…), шрифтів і їхніх накреслень — назви дизайн-системи продукту, однакові в усіх мовах.
 *
 * Розмітка в рядках (rich() у src/components/case/greenthumbhub/rich.ts):
 *   [[l:…]] — Leaf Green, [[y:…]] — Fresh Lime, [[m:…]] — Deep Moss жирніший, [[w:…]] — білий.
 */
import type { Locale } from '../ui';

export type FlowTone = 'lime' | 'sun' | 'water' | 'lavender';
export type FlowIcon = 'home' | 'garden' | 'photo' | 'community';

export interface FlowPath {
  name: string;
  meta: string;
  hub: string;
  icon: FlowIcon;
  tone: FlowTone;
  steps: [string, string, string, string];
  outcome: string;
}

export interface GthSystemText {
  userPath: { tag: string; title: [string, string]; alt: string };
  flows: {
    card: { title: string; text: string };
    altDevices: string;
    tag: string;
    title: string;
    text: string;
    paths: FlowPath[];
    othersLabel: string;
    /** Інші екрани — ряди по два, як «хмара» праворуч від карти */
    others: [string, string][];
  };
  catalogAlt: string;
  colors: { tag: string; lead: string; alt: string };
  type: {
    tag: string;
    lead: string;
    headings: string;
    interface: string;
    usedFor: string;
    headingsUse: [string, string, string];
    interfaceUse: [string, string, string, string];
    scaleHeadings: [string, string, string, string];
    scaleInterface: [string, string, string, string];
  };
  icons: { tag: string; lead: string; label: string };
}

const en: GthSystemText = {
  userPath: {
    tag: 'The user’s path',
    title: ['Come with one question,', '[[l:stay for the whole season]]'],
    alt: 'A laptop with the GreenThumbHub landing page “Your garden companion — grow” between mossy stones',
  },
  flows: {
    card: {
      title: '[[l:Different gardens, different problems —]] one way to get there.',
      text: 'A beginner, a family and an expert each come with their own question. GreenThumbHub turns it into one plan for their garden.',
    },
    altDevices: 'Two GreenThumbHub dashboards: “Good morning, Margaret” on a large screen and “Good evening, Viktor” on a laptop',
    tag: 'Key screens',
    title: 'Four gardeners, [[y:four ways in]]',
    text: 'Each persona starts somewhere else — an alert, a video, a photo, an invite. Every path ends with their job done.',
    paths: [
      {
        name: 'Viktor',
        meta: '42 · amateur',
        hub: 'Dashboard',
        icon: 'home',
        tone: 'lime',
        steps: ['Frost alert · cover tomatoes', 'Mark task done', 'Diary entry with a photo', 'AI diagnosis or ask the forum'],
        outcome: 'Plant saved',
      },
      {
        name: 'Sophie',
        meta: '34 · beginner',
        hub: 'Easy catalog',
        icon: 'garden',
        tone: 'sun',
        steps: ['Sign in with Google', 'Filter: easy + my climate', 'AI redesign · from $ to $$$$', 'Care calendar builds itself'],
        outcome: 'First tasks this week',
      },
      {
        name: 'Lucas',
        meta: '24 · balcony',
        hub: 'Identify by photo',
        icon: 'photo',
        tone: 'water',
        steps: ['3 free tries, no sign-up', 'Sign in with Apple', 'Balcony zone · 4 m²', 'Vacation mode · a friend waters'],
        outcome: 'Plants alive, harvest shared',
      },
      {
        name: 'Margaret',
        meta: '64 · expert',
        hub: 'Forum · my topics',
        icon: 'community',
        tone: 'lavender',
        steps: ['Founder invite by email', 'Large-type landing', 'Answers a beginner', '“Your advice helped 23”'],
        outcome: 'Her experience is needed',
      },
    ],
    othersLabel: 'Other screens',
    others: [
      ['Weather alerts', 'Frost warning'],
      ['Care calendar', 'Remind me at 7 pm'],
      ['Identify a plant', 'Planting planner'],
      ['Shopping list', 'Export list to phone'],
      ['Partner shops nearby', 'Compare prices'],
      ['Add a new zone', 'Balcony size'],
      ['Diary entry', 'Harvest log'],
      ['Ask on the forum', 'Thank a gardener'],
      ['AI garden redesign', 'Pet-safe plants'],
      ['Watering moved to Friday', 'Notifications'],
      ['Vacation mode', 'Plant passport'],
      ['Seasonal tips', 'Profile & settings'],
    ],
  },
  catalogAlt: 'A laptop with the GreenThumbHub “Cherry tomato” page on mossy stones with small white flowers',
  colors: {
    tag: 'Color systems',
    lead: 'Every color comes from the garden. [[w:Leaf green and fresh lime]] mean growth and action. [[w:Soft linen]] keeps screens calm. [[w:Lavender, rain blue and sun orange]] warn about frost, water and harvest.',
    alt: 'Green leaves with raindrops',
  },
  type: {
    tag: 'Typography',
    lead: '[[w:Alice]] gives headlines the calm of a garden journal. [[w:Onest]] keeps buttons, labels and small text clear. [[w:Both include Cyrillic]] — so the product is ready for more languages.',
    headings: 'Headings · serif',
    interface: 'Interface · sans-serif',
    usedFor: 'Used for',
    headingsUse: ['page titles', 'plant names', 'weather numbers'],
    interfaceUse: ['buttons', 'labels', 'body text', 'dates & chips'],
    scaleHeadings: ['57px · Display', '36px · Display S', '28px · Headline', '24px · Headline S'],
    scaleInterface: ['22px · Title', '16px · Body', '14px · Label', '12px · Small'],
  },
  icons: {
    tag: 'Iconography',
    lead: '[[m:Rounded outline icons]] keep the interface soft and friendly. [[m:Weather and garden icons]] speak the language of the season. [[m:Dark circles]] mark what is active — so you always know where you are.',
    label: 'GreenThumbHub icons: weather, watering, garden, calendar, community, notifications, photo, actions',
  },
};

const fr: GthSystemText = {
  userPath: {
    tag: 'Le parcours utilisateur',
    title: ['On vient avec une question,', '[[l:on reste toute la saison]]'],
    alt: 'Un ordinateur portable ouvert sur la page d’accueil GreenThumbHub « Your garden companion — grow », entre des pierres moussues',
  },
  flows: {
    card: {
      title: '[[l:Des jardins différents, des problèmes différents —]] un seul chemin pour y arriver.',
      text: 'Une débutante, une famille et une experte arrivent chacune avec leur propre question. GreenThumbHub la transforme en un seul plan pour leur jardin.',
    },
    altDevices: 'Deux tableaux de bord GreenThumbHub : « Good morning, Margaret » sur un grand écran et « Good evening, Viktor » sur un ordinateur portable',
    tag: 'Écrans clés',
    title: 'Quatre jardiniers, [[y:quatre portes d’entrée]]',
    text: 'Chaque persona commence ailleurs : une alerte, une vidéo, une photo, une invitation. Chaque parcours se termine par une tâche accomplie.',
    paths: [
      {
        name: 'Viktor',
        meta: '42 ans · amateur',
        hub: 'Tableau de bord',
        icon: 'home',
        tone: 'lime',
        steps: ['Alerte gel · couvrir les tomates', 'Tâche marquée comme faite', 'Note au journal avec photo', 'Diagnostic IA ou question au forum'],
        outcome: 'Plante sauvée',
      },
      {
        name: 'Sophie',
        meta: '34 ans · débutante',
        hub: 'Catalogue facile',
        icon: 'garden',
        tone: 'sun',
        steps: ['Connexion avec Google', 'Filtre : facile + mon climat', 'Redesign IA · de $ à $$$$', 'Le calendrier d’entretien se crée seul'],
        outcome: 'Premières tâches cette semaine',
      },
      {
        name: 'Lucas',
        meta: '24 ans · balcon',
        hub: 'Identifier par photo',
        icon: 'photo',
        tone: 'water',
        steps: ['3 essais gratuits, sans inscription', 'Connexion avec Apple', 'Zone balcon · 4 m²', 'Mode vacances · un ami arrose'],
        outcome: 'Plantes en vie, récolte partagée',
      },
      {
        name: 'Margaret',
        meta: '64 ans · experte',
        hub: 'Forum · mes sujets',
        icon: 'community',
        tone: 'lavender',
        steps: ['Invitation de fondatrice par e-mail', 'Accueil en grands caractères', 'Répond à une débutante', '« Vos conseils ont aidé 23 personnes »'],
        outcome: 'Son expérience compte',
      },
    ],
    othersLabel: 'Autres écrans',
    others: [
      ['Alertes météo', 'Alerte gel'],
      ['Calendrier d’entretien', 'Rappel à 19 h'],
      ['Identifier une plante', 'Planning de plantation'],
      ['Liste de courses', 'Liste sur le téléphone'],
      ['Jardineries partenaires', 'Comparer les prix'],
      ['Ajouter une zone', 'Taille du balcon'],
      ['Note au journal', 'Journal des récoltes'],
      ['Demander au forum', 'Remercier un jardinier'],
      ['Redesign IA du jardin', 'Plantes sans danger'],
      ['Arrosage reporté à vendredi', 'Notifications'],
      ['Mode vacances', 'Passeport de la plante'],
      ['Conseils de saison', 'Profil et réglages'],
    ],
  },
  catalogAlt: 'Un ordinateur portable ouvert sur la page « Cherry tomato » de GreenThumbHub, posé sur des pierres moussues parmi de petites fleurs blanches',
  colors: {
    tag: 'Système de couleurs',
    lead: 'Chaque couleur vient du jardin. [[w:Le vert feuille et le citron vert]] évoquent la croissance et l’action. [[w:Le lin doux]] apaise les écrans. [[w:La lavande, le bleu pluie et l’orange soleil]] préviennent du gel, de l’arrosage et de la récolte.',
    alt: 'Feuilles vertes couvertes de gouttes de pluie',
  },
  type: {
    tag: 'Typographie',
    lead: '[[w:Alice]] donne aux titres le calme d’un carnet de jardin. [[w:Onest]] garde les boutons, les libellés et les petits textes bien lisibles. [[w:Les deux incluent le cyrillique]] : le produit est prêt pour d’autres langues.',
    headings: 'Titres · serif',
    interface: 'Interface · sans serif',
    usedFor: 'Pour',
    headingsUse: ['titres de page', 'noms de plantes', 'chiffres météo'],
    interfaceUse: ['boutons', 'libellés', 'texte courant', 'dates et chips'],
    scaleHeadings: ['57px · Display', '36px · Display S', '28px · Headline', '24px · Headline S'],
    scaleInterface: ['22px · Title', '16px · Body', '14px · Label', '12px · Small'],
  },
  icons: {
    tag: 'Iconographie',
    lead: '[[m:Les icônes au contour arrondi]] gardent l’interface douce et accueillante. [[m:Les icônes de météo et de jardin]] parlent la langue de la saison. [[m:Les cercles foncés]] signalent ce qui est actif : on sait toujours où l’on est.',
    label: 'Icônes GreenThumbHub : météo, arrosage, jardin, calendrier, communauté, notifications, photo, actions',
  },
};

const uk: GthSystemText = {
  userPath: {
    tag: 'Шлях користувача',
    title: ['Приходять з одним питанням,', '[[l:лишаються на весь сезон]]'],
    alt: 'Ноутбук із головною сторінкою GreenThumbHub «Your garden companion — grow» між каменями, порослими мохом',
  },
  flows: {
    card: {
      title: '[[l:Різні сади, різні проблеми —]] один шлях до мети.',
      text: 'Новачка, родина й експертка приходять кожна зі своїм питанням. GreenThumbHub перетворює його на один план для їхнього саду.',
    },
    altDevices: 'Два дашборди GreenThumbHub: «Good morning, Margaret» на великому екрані й «Good evening, Viktor» на ноутбуці',
    tag: 'Ключові екрани',
    title: 'Четверо садівників, [[y:чотири входи]]',
    text: 'Кожна персона починає з різного: сповіщення, відео, фото, запрошення. Кожен шлях закінчується виконаною справою.',
    paths: [
      {
        name: 'Viktor',
        meta: '42 · аматор',
        hub: 'Дашборд',
        icon: 'home',
        tone: 'lime',
        steps: ['Заморозок · накрити помідори', 'Позначити завдання виконаним', 'Запис у щоденнику з фото', 'AI-діагностика або питання на форумі'],
        outcome: 'Рослину врятовано',
      },
      {
        name: 'Sophie',
        meta: '34 · новачка',
        hub: 'Простий каталог',
        icon: 'garden',
        tone: 'sun',
        steps: ['Вхід через Google', 'Фільтр: просто + мій клімат', 'AI-редизайн · від $ до $$$$', 'Календар догляду складається сам'],
        outcome: 'Перші завдання цього тижня',
      },
      {
        name: 'Lucas',
        meta: '24 · балкон',
        hub: 'Розпізнати за фото',
        icon: 'photo',
        tone: 'water',
        steps: ['3 спроби без реєстрації', 'Вхід через Apple', 'Зона «балкон» · 4 м²', 'Режим відпустки · поливає друг'],
        outcome: 'Рослини живі, урожаєм поділився',
      },
      {
        name: 'Margaret',
        meta: '64 · експертка',
        hub: 'Форум · мої теми',
        icon: 'community',
        tone: 'lavender',
        steps: ['Запрошення засновниці поштою', 'Лендинг з великим шрифтом', 'Відповідає новачкові', '«Ваша порада допомогла 23»'],
        outcome: 'Її досвід потрібен',
      },
    ],
    othersLabel: 'Інші екрани',
    others: [
      ['Погодні сповіщення', 'Попередження про заморозок'],
      ['Календар догляду', 'Нагадати о 19:00'],
      ['Розпізнати рослину', 'Планувальник посадок'],
      ['Список покупок', 'Список на телефон'],
      ['Магазини-партнери поруч', 'Порівняти ціни'],
      ['Додати зону', 'Розмір балкона'],
      ['Запис у щоденнику', 'Журнал урожаю'],
      ['Запитати на форумі', 'Подякувати садівникові'],
      ['AI-редизайн саду', 'Безпечні для тварин рослини'],
      ['Полив перенесено на п’ятницю', 'Сповіщення'],
      ['Режим відпустки', 'Паспорт рослини'],
      ['Сезонні поради', 'Профіль і налаштування'],
    ],
  },
  catalogAlt: 'Ноутбук зі сторінкою «Cherry tomato» в GreenThumbHub на порослих мохом каменях серед дрібних білих квітів',
  colors: {
    tag: 'Система кольорів',
    lead: 'Кожен колір — із саду. [[w:Зелений листок і свіжий лайм]] означають ріст і дію. [[w:М’який льон]] заспокоює екрани. [[w:Лаванда, дощова блакить і сонячний помаранч]] попереджають про заморозки, полив і врожай.',
    alt: 'Зелене листя з краплями дощу',
  },
  type: {
    tag: 'Типографіка',
    lead: '[[w:Alice]] дає заголовкам спокій садового щоденника. [[w:Onest]] робить кнопки, підписи й дрібний текст чіткими. [[w:Обидва мають кирилицю]] — продукт готовий до інших мов.',
    headings: 'Заголовки · serif',
    interface: 'Інтерфейс · sans-serif',
    usedFor: 'Для',
    headingsUse: ['заголовків сторінок', 'назв рослин', 'чисел погоди'],
    interfaceUse: ['кнопок', 'підписів', 'основного тексту', 'дат і чипів'],
    scaleHeadings: ['57px · Display', '36px · Display S', '28px · Headline', '24px · Headline S'],
    scaleInterface: ['22px · Title', '16px · Body', '14px · Label', '12px · Small'],
  },
  icons: {
    tag: 'Іконографіка',
    lead: '[[m:Заокруглені контурні іконки]] роблять інтерфейс м’яким і дружнім. [[m:Іконки погоди й саду]] говорять мовою сезону. [[m:Темні кола]] позначають активне — тож завжди зрозуміло, де ви.',
    label: 'Іконки GreenThumbHub: погода, полив, сад, календар, спільнота, сповіщення, фото, дії',
  },
};

export const gthSystemText: Record<Locale, GthSystemText> = { fr, en, uk };
