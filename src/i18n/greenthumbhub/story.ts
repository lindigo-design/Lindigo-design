/**
 * Тексти перших слайдів кейса GreenThumbHub (/realisations/greenthumbhub/) трьома мовами:
 * About, Garden (фото й іконка застосунку), Numbers (desk research), Problem, Solution — компоненти src/components/case/greenthumbhub/.
 * Англійська — з кейса на Behance (Figma «GTH — Design System», сторінка Behance), французька й українська — переклад.
 * Інтерфейс на екранах лишається англійським (він у картинках). Імена персон (Viktor, Sophie, Lucas, Margaret) не перекладаємо.
 *
 * Розмітка в рядках (перетворює rich() у src/components/case/greenthumbhub/rich.ts):
 *   [[l:текст]] — Leaf Green, [[m:текст]] — Deep Moss жирніший, [[g:текст]] — сірий, [[y:текст]] — лаймовий, [[w:текст]] — білий.
 * Нерозривні пробіли ставить rich() сам. {photo} в about.lead — місце фото-«пігулки».
 */
import type { Locale } from '../ui';

/** Персони в чипах статистики: ключ — колір чипа, ім'я — як є, all — «усі» (перекладається) */
export type PersonaKey = 'viktor' | 'sophie' | 'lucas' | 'margaret' | 'all';
type Stat = { value: string; text: string; who: PersonaKey[] };
type Card = { title: string; note: string; need: string };

export interface GthStoryText {
  about: { lead: string; signature: string; altPhoto: string };
  garden: { pill: string; altPhoto: string; altPhone: string; altIcon: string };
  numbers: {
    label: string;
    title: string;
    intro: string;
    who: { title: string; stats: Stat[]; match: Stat };
    tech: { title: string; stats: Stat[] };
    means: { title: string; items: string[] };
    sources: string;
    all: string;
  };
  problem: {
    label: string;
    altPhoto: string;
    head: { title: string; sub: string; questions: [string, string, string]; tip: [string, string] };
    gardeners: { title: string; text: string; beginner: Card; expert: Card; both: string };
    challenge: { label: string; altPhoto: string };
  };
  solution: {
    label: string;
    altPhone: string;
    title: string;
    features: { title: string; chip: string }[];
    devices: { lead: string; items: [string, string, string] };
    altAlert: string;
  };
}

const en: GthStoryText = {
  about: {
    lead: '{photo} is a [[m:gardening companion]] that turns the weather in your city into a [[m:care plan for every plant]] — [[l:so watering, frost and harvest stop being guesswork.]]',
    signature: 'Designed for gardens of every size — from a balcony to an orchard.',
    altPhoto: 'Apple blossom in warm spring light',
  },
  garden: {
    pill: 'One place for every plant you grow',
    altPhoto: 'A lavender border at sunset with the GreenThumbHub app icon',
    altPhone: 'The GreenThumbHub app icon on a phone home screen',
    altIcon: 'GreenThumbHub app icon',
  },
  numbers: {
    label: 'Desk research',
    title: 'What the [[l:numbers say]]',
    intro: 'Who will use the service — and do our four personas match real gardeners?',
    who: {
      title: 'Who gardens',
      stats: [
        { value: '35–44', text: 'The most common age of gardeners.', who: ['viktor'] },
        { value: '66.7%', text: 'of millennials spent more time in the garden in 2025. Gen Z: 63.8%.', who: ['sophie', 'lucas'] },
        { value: '63.9%', text: 'of millennials plan to spend more on their garden in 2026.', who: ['sophie'] },
        { value: '51.4%', text: 'of people 55+ love gardening — 10 points more than other ages (UK).', who: ['margaret'] },
        { value: '59%', text: 'of people who started gardening in 2025 are women.', who: ['all'] },
        { value: '34M', text: 'UK adults garden, but less than ¼ call themselves gardeners. Main reason: so the plot doesn’t look neglected.', who: ['sophie'] },
        { value: 'Balconies', text: 'Young gardeners often live in cities and grow in containers on balconies and roofs.', who: ['lucas'] },
      ],
      match: {
        value: '4 of 4',
        text: 'personas match the data. Viktor is the core, Sophie and Lucas grow fastest, Margaret is the most engaged.',
        who: ['viktor', 'sophie', 'lucas', 'margaret'],
      },
    },
    tech: {
      title: 'How they use technology',
      stats: [
        { value: '1 in 5', text: 'gardeners use apps for advice. The market is still open.', who: ['all'] },
        { value: '72.8%', text: 'open a garden app to identify a plant. Next: care tips, 58.2%.', who: ['lucas', 'sophie'] },
        { value: '~45%', text: 'of app users care about weather and disease detection.', who: ['viktor'] },
        { value: '39%', text: 'get garden tips on YouTube — 20 points more than on Facebook.', who: ['all'] },
      ],
    },
    means: {
      title: 'What it means for GreenThumbHub',
      items: [
        'Plant ID by photo moved into the MVP through a ready API — it is the #1 reason to install an app.',
        'Weather alerts stay in the MVP — the data backs them.',
        'Many people don’t call themselves gardeners, so the texts are simple, with no jargon.',
        'YouTube is the main channel to reach people.',
      ],
    },
    sources:
      'Sources: Axiom Gardening Outlook Study 2025 and 2026; National Gardening Survey 2026 (NGA); RHS State of Gardening Report 2025; HTA / Hillarys Garden Industry Statistics; Simple Spring — Tech Trends: App Usage Among Gardeners; Today’s Homeowner; Garden Pals. Most data is from the US and the UK — a guide for the international market.',
    all: 'All',
  },
  problem: {
    label: 'The root of the problem',
    altPhoto: 'Hands in gardening gloves planting hostas with bare roots in dark soil',
    head: {
      title: 'Gardens grow. [[g:Memory doesn’t.]]',
      sub: 'Care lives in the gardener’s head',
      questions: ['When should I water?', 'Is frost coming tonight?', 'What is this spot on the leaf?'],
      tip: ['“Water twice a week”', '— same for every city'],
    },
    gardeners: {
      title: 'One app. [[g:Very different gardeners.]]',
      text: 'One product for very different gardeners.',
      beginner: { title: 'Beginner', note: '3 pots on a windowsill', need: 'Simple steps' },
      expert: { title: 'Expert', note: 'An orchard, 12 trees', need: 'Precise timing' },
      both: 'One app — both feel it was made for them',
    },
    challenge: { label: 'Challenge', altPhoto: 'A raised bed covered with fleece on a frosty morning' },
  },
  solution: {
    label: 'Solution',
    altPhone: 'The GreenThumbHub Plant ID start screen on a phone',
    title: 'Your weather. Your plants. [[g:One plan.]]',
    features: [
      { title: 'Care calendar', chip: 'Frost tonight · −2°' },
      { title: 'Garden zones', chip: 'Vegetable bed · 2 free' },
      { title: 'Plant ID', chip: 'Most likely · 64%' },
      { title: 'Forum', chip: 'New answer' },
    ],
    devices: { lead: 'One structure for', items: ['Web', 'Mobile', 'Tablet'] },
    altAlert: 'A frost alert card in the app: “Cover the tomatoes before 8 pm”, with Done and Remind me at 7 pm buttons',
  },
};

const fr: GthStoryText = {
  about: {
    lead: '{photo} est un [[m:compagnon de jardinage]] qui transforme la météo de votre ville en [[m:plan d’entretien pour chaque plante]] — [[l:l’arrosage, le gel et la récolte ne sont plus des devinettes.]]',
    signature: 'Pensé pour les jardins de toutes les tailles, du balcon au verger.',
    altPhoto: 'Fleurs de pommier dans la lumière chaude du printemps',
  },
  garden: {
    pill: 'Un seul endroit pour toutes vos plantes',
    altPhoto: 'Une bordure de lavande au coucher du soleil avec l’icône de l’application GreenThumbHub',
    altPhone: 'L’icône de l’application GreenThumbHub sur l’écran d’accueil d’un téléphone',
    altIcon: 'Icône de l’application GreenThumbHub',
  },
  numbers: {
    label: 'Recherche documentaire',
    title: 'Ce que disent [[l:les chiffres]]',
    intro: 'Qui utilisera le service, et nos quatre personas correspondent-ils aux vrais jardiniers ?',
    who: {
      title: 'Qui jardine',
      stats: [
        { value: '35–44', text: 'L’âge le plus courant chez les jardiniers.', who: ['viktor'] },
        { value: '66,7 %', text: 'des millennials ont passé plus de temps au jardin en 2025. Génération Z : 63,8 %.', who: ['sophie', 'lucas'] },
        { value: '63,9 %', text: 'des millennials prévoient de dépenser plus pour leur jardin en 2026.', who: ['sophie'] },
        { value: '51,4 %', text: 'des plus de 55 ans adorent jardiner, 10 points de plus que les autres âges (Royaume-Uni).', who: ['margaret'] },
        { value: '59 %', text: 'des personnes qui se sont mises au jardinage en 2025 sont des femmes.', who: ['all'] },
        { value: '34 M', text: 'de Britanniques jardinent, mais moins d’un quart se disent jardiniers. Raison principale : que le terrain n’ait pas l’air laissé à l’abandon.', who: ['sophie'] },
        { value: 'Balcons', text: 'Les jeunes jardiniers vivent souvent en ville et cultivent en pots sur les balcons et les toits.', who: ['lucas'] },
      ],
      match: {
        value: '4 sur 4',
        text: 'personas correspondent aux données. Viktor est le cœur de cible, Sophie et Lucas progressent le plus vite, Margaret est la plus engagée.',
        who: ['viktor', 'sophie', 'lucas', 'margaret'],
      },
    },
    tech: {
      title: 'Leur usage de la technologie',
      stats: [
        { value: '1 sur 5', text: 'jardiniers utilise une application pour des conseils. Le marché reste ouvert.', who: ['all'] },
        { value: '72,8 %', text: 'ouvrent une application de jardinage pour identifier une plante. Ensuite : les conseils d’entretien, 58,2 %.', who: ['lucas', 'sophie'] },
        { value: '~45 %', text: 'des utilisateurs d’applications s’intéressent à la météo et à la détection des maladies.', who: ['viktor'] },
        { value: '39 %', text: 'trouvent leurs conseils de jardinage sur YouTube, 20 points de plus que sur Facebook.', who: ['all'] },
      ],
    },
    means: {
      title: 'Ce que cela change pour GreenThumbHub',
      items: [
        'L’identification des plantes par photo entre dans le MVP grâce à une API existante : c’est la première raison d’installer une application.',
        'Les alertes météo restent dans le MVP : les données le justifient.',
        'Beaucoup ne se disent pas jardiniers : les textes sont donc simples, sans jargon.',
        'YouTube est le principal canal pour toucher le public.',
      ],
    },
    sources:
      'Sources : Axiom Gardening Outlook Study 2025 et 2026 ; National Gardening Survey 2026 (NGA) ; RHS State of Gardening Report 2025 ; HTA / Hillarys Garden Industry Statistics ; Simple Spring — Tech Trends: App Usage Among Gardeners ; Today’s Homeowner ; Garden Pals. La plupart des données viennent des États-Unis et du Royaume-Uni : un repère pour le marché international.',
    all: 'Tous',
  },
  problem: {
    label: 'La racine du problème',
    altPhoto: 'Des mains gantées plantent des hostas aux racines nues dans une terre sombre',
    head: {
      title: 'Le jardin grandit. [[g:La mémoire, non.]]',
      sub: 'L’entretien vit dans la tête du jardinier',
      questions: ['Quand dois-je arroser ?', 'Va-t-il geler cette nuit ?', 'Quelle est cette tache sur la feuille ?'],
      tip: ['« Arrosez deux fois par semaine »', '— pareil pour toutes les villes'],
    },
    gardeners: {
      title: 'Une application. [[g:Des jardiniers très différents.]]',
      text: 'Un seul produit pour des jardiniers très différents.',
      beginner: { title: 'Débutant', note: '3 pots sur un rebord de fenêtre', need: 'Des étapes simples' },
      expert: { title: 'Expert', note: 'Un verger, 12 arbres', need: 'Des dates précises' },
      both: 'Une seule application, et chacun a l’impression qu’elle est faite pour lui',
    },
    challenge: { label: 'Défi', altPhoto: 'Un potager surélevé couvert d’un voile d’hivernage par un matin de gel' },
  },
  solution: {
    label: 'Solution',
    altPhone: 'L’écran d’accueil Plant ID de GreenThumbHub sur un téléphone',
    title: 'Votre météo. Vos plantes. [[g:Un seul plan.]]',
    features: [
      { title: 'Calendrier d’entretien', chip: 'Gel cette nuit · −2°' },
      { title: 'Zones du jardin', chip: 'Potager · 2 places libres' },
      { title: 'Identification', chip: 'Le plus probable · 64 %' },
      { title: 'Forum', chip: 'Nouvelle réponse' },
    ],
    devices: { lead: 'Une seule structure pour', items: ['Web', 'Mobile', 'Tablette'] },
    altAlert: 'Une carte d’alerte gel dans l’application : « Cover the tomatoes before 8 pm », avec les boutons Done et Remind me at 7 pm',
  },
};

const uk: GthStoryText = {
  about: {
    lead: '{photo} — це [[m:помічник садівника]], який перетворює погоду у вашому місті на [[m:план догляду за кожною рослиною]], [[l:щоб полив, заморозки й урожай перестали бути здогадками.]]',
    signature: 'Для садів будь-якого розміру — від балкона до фруктового саду.',
    altPhoto: 'Цвіт яблуні в теплому весняному світлі',
  },
  garden: {
    pill: 'Одне місце для всіх ваших рослин',
    altPhoto: 'Лавандовий бордюр на заході сонця з іконкою застосунку GreenThumbHub',
    altPhone: 'Іконка застосунку GreenThumbHub на головному екрані телефона',
    altIcon: 'Іконка застосунку GreenThumbHub',
  },
  numbers: {
    label: 'Кабінетне дослідження',
    title: 'Що кажуть [[l:цифри]]',
    intro: 'Хто користуватиметься сервісом — і чи збігаються наші чотири персони зі справжніми садівниками?',
    who: {
      title: 'Хто садівничає',
      stats: [
        { value: '35–44', text: 'Найпоширеніший вік садівників.', who: ['viktor'] },
        { value: '66,7 %', text: 'міленіалів у 2025 році проводили в саду більше часу. Покоління Z — 63,8 %.', who: ['sophie', 'lucas'] },
        { value: '63,9 %', text: 'міленіалів планують у 2026 році витрачати на сад більше.', who: ['sophie'] },
        { value: '51,4 %', text: 'людей 55+ люблять садівництво — на 10 пунктів більше, ніж інші вікові групи (Велика Британія).', who: ['margaret'] },
        { value: '59 %', text: 'тих, хто почав садівничати у 2025 році, — жінки.', who: ['all'] },
        { value: '34 млн', text: 'британців доглядають сад, але менше ¼ називають себе садівниками. Головна причина — щоб ділянка не виглядала занедбаною.', who: ['sophie'] },
        { value: 'Балкони', text: 'Молоді садівники часто живуть у містах і вирощують рослини в контейнерах на балконах і дахах.', who: ['lucas'] },
      ],
      match: {
        value: '4 з 4',
        text: 'персон збігаються з даними. Віктор — основна аудиторія, Софі й Лукас ростуть найшвидше, Маргарет — найзалученіша.',
        who: ['viktor', 'sophie', 'lucas', 'margaret'],
      },
    },
    tech: {
      title: 'Як вони користуються технологіями',
      stats: [
        { value: '1 з 5', text: 'садівників шукає поради в застосунках. Ринок ще вільний.', who: ['all'] },
        { value: '72,8 %', text: 'відкривають садовий застосунок, щоб визначити рослину. Далі — поради з догляду, 58,2 %.', who: ['lucas', 'sophie'] },
        { value: '~45 %', text: 'користувачів застосунків цікавлять погода й виявлення хвороб.', who: ['viktor'] },
        { value: '39 %', text: 'дізнаються про сад на YouTube — на 20 пунктів більше, ніж у Facebook.', who: ['all'] },
      ],
    },
    means: {
      title: 'Що це означає для GreenThumbHub',
      items: [
        'Визначення рослини за фото перейшло в MVP через готовий API — це причина № 1 встановити застосунок.',
        'Погодні сповіщення лишаються в MVP — дані це підтверджують.',
        'Багато хто не називає себе садівником, тому тексти прості, без професійного жаргону.',
        'YouTube — головний канал, щоб дістатися до людей.',
      ],
    },
    sources:
      'Джерела: Axiom Gardening Outlook Study 2025 і 2026; National Gardening Survey 2026 (NGA); RHS State of Gardening Report 2025; HTA / Hillarys Garden Industry Statistics; Simple Spring — Tech Trends: App Usage Among Gardeners; Today’s Homeowner; Garden Pals. Більшість даних — зі США й Великої Британії: орієнтир для міжнародного ринку.',
    all: 'Усі',
  },
  problem: {
    label: 'Корінь проблеми',
    altPhoto: 'Руки в садових рукавичках висаджують хости з оголеним корінням у темну землю',
    head: {
      title: 'Сад росте. [[g:Пам’ять — ні.]]',
      sub: 'Увесь догляд — у голові садівника',
      questions: ['Коли поливати?', 'Чи будуть уночі заморозки?', 'Що це за пляма на листку?'],
      tip: ['«Поливайте двічі на тиждень»', '— однаково для всіх міст'],
    },
    gardeners: {
      title: 'Один застосунок. [[g:Дуже різні садівники.]]',
      text: 'Один продукт для дуже різних садівників.',
      beginner: { title: 'Новачок', note: '3 вазони на підвіконні', need: 'Прості кроки' },
      expert: { title: 'Експерт', note: 'Фруктовий сад, 12 дерев', need: 'Точні терміни' },
      both: 'Один застосунок — і обоє відчувають, що він зроблений для них',
    },
    challenge: { label: 'Виклик', altPhoto: 'Висока грядка, накрита агроволокном, морозного ранку' },
  },
  solution: {
    label: 'Рішення',
    altPhone: 'Стартовий екран Plant ID у GreenThumbHub на телефоні',
    title: 'Ваша погода. Ваші рослини. [[g:Один план.]]',
    features: [
      { title: 'Календар догляду', chip: 'Уночі мороз · −2°' },
      { title: 'Зони саду', chip: 'Грядка · 2 місця вільні' },
      { title: 'Визначення рослин', chip: 'Найімовірніше · 64 %' },
      { title: 'Форум', chip: 'Нова відповідь' },
    ],
    devices: { lead: 'Одна структура для', items: ['Вебу', 'Телефона', 'Планшета'] },
    altAlert: 'Картка сповіщення про мороз у застосунку: «Cover the tomatoes before 8 pm» з кнопками Done і Remind me at 7 pm',
  },
};

export const gthStory: Record<Locale, GthStoryText> = { en, fr, uk };
