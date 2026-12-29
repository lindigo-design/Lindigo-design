/**
 * Тексти слайдів кейса GreenThumbHub «Процес», «Персони», «Розпізнавання рослини» й «Дослідження сезону»
 * (src/components/case/greenthumbhub/Process.astro, Personas.astro, PlantId.astro, Season.astro) трьома мовами.
 * Англійська — з кейса на Behance (Figma «GTH — Design System», сторінка Behance), французька й українська — переклад.
 * Інтерфейс на екранах лишається англійським (він у картинках).
 *
 * Розмітка кольорів у рядках — rich() з src/components/case/greenthumbhub/rich.ts:
 *   [[l:…]] Leaf Green, [[y:…]] Fresh Lime, [[m:…]] Deep Moss жирніший, [[g:…]] сірий, [[w:…]] білий.
 * Нерозривні пробіли (французька типографіка, останнє слово, перед тире) rich() ставить сам.
 */
import type { Locale } from '../ui';

type Persona = { name: string; meta: string; quote: string; pains: [string, string, string]; alt: string };

export interface GthResearchText {
  process: {
    tag: string;
    lead: string;
    /** Підпис області з таймлайном для читачів екрана */
    label: string;
    week: string;
    stages: [string, string, string, string, string];
    bars: {
      discover: string;
      define: string;
      back: string;
      design: string;
      fixes: string;
      prototype: string;
      test: string;
    };
    legend: [string, string, string];
  };
  personas: {
    tag: string;
    pill: string;
    title: string;
    viktor: { name: string; meta: [string, string]; alt: string };
    garden: { title: string; zones: { name: string; count: number }[] };
    notes: { back: string; title: string; date: string; items: string[] };
    goal: { title: string; items: [string, string, string] };
    frustrations: { title: string; items: [string, string, string, string] };
    motivation: { title: string; quote: string; wishesLabel: string; wishes: [string, string, string]; signature: string };
    others: [Persona, Persona, Persona];
  };
  plantId: { altCamera: string; altPhone: string };
  season: {
    tag: string;
    pill: string;
    title: [string, string];
    text: string;
    numbers: { value: string; text: string }[];
    curve: {
      title: string;
      legend: [string, string];
      /** Опис графіка для читачів екрана */
      label: string;
      points: [string, string, string, string, string];
      stages: [string, string, string, string, string];
      note: string;
    };
    quit: { title: string; legend: [string, string]; pairs: { risk: string; fix: string }[] };
  };
}

const en: GthResearchText = {
  process: {
    tag: 'Process',
    lead: 'Not a straight line. Stages overlap, and testing sent me back to earlier work.',
    label: 'Project timeline: five stages over seven weeks',
    week: 'Week',
    stages: ['01 · Discover', '02 · Define', '03 · Design', '04 · Prototype', '05 · Test'],
    bars: {
      discover: 'competitors · personas · pains',
      define: 'flows · structure · wireframes',
      back: 'back to wireframes',
      design: 'Material 3 · UI · mobile & tablet',
      fixes: 'UI fixes after tests',
      prototype: 'flows · responsive rules · handoff',
      test: 'Test',
    },
    legend: ['Planned work', 'Back to an earlier stage', 'Testing and fixes'],
  },
  personas: {
    tag: 'User personas',
    pill: '4 people · 4 paths',
    title: 'Understanding the people [[l:behind every garden]]',
    viktor: {
      name: 'Viktor',
      meta: ['42 Yrs · Lyon · garden owner ·', '4 zones, 34 plants'],
      alt: 'Viktor, a smiling man in a green sweater, in his autumn garden',
    },
    garden: {
      title: 'His garden today',
      zones: [
        { name: 'Vegetable bed', count: 12 },
        { name: 'Greenhouse', count: 8 },
        { name: 'Berry patch', count: 6 },
        { name: 'Orchard', count: 8 },
      ],
    },
    notes: {
      back: '‹ Notes',
      title: 'Garden — Tuesday',
      date: 'Apr 14 · 7:42',
      items: ['cover tomatoes?? frost tonight?', 'water cucumbers (or did I yesterday?)', 'apple tree — spots on leaves. google it', 'buy fleece!!'],
    },
    goal: {
      title: 'Goal',
      items: ['Know what to do in the garden today', 'Keep everything about his plants in one place', 'Get advice for his own climate'],
    },
    frustrations: {
      title: 'Frustrations',
      items: [
        'Forgets to water and feed',
        'Online advice doesn’t fit his climate',
        'Notes scattered: notebook, phone, Excel',
        'Leaf spots — no quick way to know why.',
      ],
    },
    motivation: {
      title: 'Motivation',
      quote: '“I don’t need more plant facts. I need to know what my 34 plants need this week — and no app connects that to my weather.”',
      wishesLabel: 'He wishes for',
      wishes: ['a service that remembers for him', 'each season better than the last', 'showing off his harvest'],
      signature: 'Designed around local weather',
    },
    others: [
      {
        name: 'Sophie',
        meta: 'Family · new house · first garden',
        quote: '“We bought a house with a garden — and have no idea where to start, or what it will cost.”',
        pains: ['Which plants will survive?', 'Afraid of wasting money', 'Little free time'],
        alt: 'Sophie in front of her new house',
      },
      {
        name: 'Margaret',
        meta: 'Experienced gardener · large text',
        quote: '“I’d love to help other gardeners — if the screen were easier to read.”',
        pains: ['Small text is hard to read', 'Too many notifications', 'Her experience has nowhere to go'],
        alt: 'Margaret kneeling among the flowers in her garden',
      },
      {
        name: 'Lucas',
        meta: 'Berlin · glazed balcony · travels a lot',
        quote: '“My balcony is tiny. I just want my basil to survive a hot week — and my holidays.”',
        pains: ['Doesn’t know plant names', 'Forgets to water in the heat', 'Nobody waters while he’s away'],
        alt: 'Lucas on his balcony full of potted plants',
      },
    ],
  },
  plantId: {
    altCamera: 'Hands hold a phone over a potted basil: the GreenThumbHub camera frames a leaf and says it is in focus',
    altPhone: 'A phone with the GreenThumbHub result: basil, 94% match, similar plants and care tips',
  },
  season: {
    tag: 'Research',
    pill: '4 CJMs · 1 season',
    title: ['We followed a whole season', 'to find where it hurts'],
    text: 'Four personas, a season-long journey map for each, key user flows — and three rounds of hallway testing to check the fixes.',
    numbers: [
      { value: '4', text: 'personas — from a windowsill to an orchard' },
      { value: '5', text: 'stages in every CJM, from search to harvest' },
      { value: '4', text: 'user flows for the key scenarios' },
      { value: '3', text: 'rounds of hallway testing with 6 people' },
    ],
    curve: {
      title: 'Viktor’s season · emotional curve',
      legend: ['feels good', 'drop-off risk'],
      label: 'Viktor’s mood over the season: hesitant while looking for a tool, tired while setting up the garden, in control during daily care, anxious with a sick plant, proud at the end of the season',
      points: ['Hesitant', 'Tired', 'In control', 'Anxious', 'Proud'],
      stages: ['Looking for a tool', 'Setting up the garden', 'Daily care', 'A sick plant', 'End of season'],
      note: 'Two dips shaped the product: setting up 30+ plants one by one, and a sick plant with no fast answer.',
    },
    quit: {
      title: 'Where Viktor would quit — and how we’ll fix it',
      legend: ['Risk', 'How we’ll fix it'],
      pairs: [
        { risk: 'No difference in the first minute', fix: 'Landing with a real garden' },
        { risk: 'Tired of adding plants one by one', fix: 'Bulk add + zone templates' },
        { risk: 'Wrong tips break trust', fix: 'Watering moves when it rains' },
        { risk: 'Slow answer — off to Facebook', fix: 'Free AI check + forum question' },
        { risk: 'Nothing to do in winter', fix: 'Season archive + winter plan' },
      ],
    },
  },
};

const fr: GthResearchText = {
  process: {
    tag: 'Processus',
    lead: 'Pas une ligne droite. Les étapes se chevauchent, et les tests m’ont renvoyée à un travail antérieur.',
    label: 'Calendrier du projet : cinq étapes sur sept semaines',
    week: 'Semaine',
    stages: ['01 · Découvrir', '02 · Définir', '03 · Concevoir', '04 · Prototyper', '05 · Tester'],
    bars: {
      discover: 'concurrents · personas · irritants',
      define: 'parcours · structure · wireframes',
      back: 'retour aux wireframes',
      design: 'Material 3 · UI · mobile et tablette',
      fixes: 'corrections UI après les tests',
      prototype: 'parcours · règles responsive · handoff',
      test: 'Test',
    },
    legend: ['Travail prévu', 'Retour à une étape précédente', 'Tests et corrections'],
  },
  personas: {
    tag: 'Personas',
    pill: '4 personnes · 4 parcours',
    title: 'Comprendre les personnes [[l:derrière chaque jardin]]',
    viktor: {
      name: 'Viktor',
      meta: ['42 ans · Lyon · propriétaire d’un jardin ·', '4 zones, 34 plantes'],
      alt: 'Viktor, un homme souriant en pull vert, dans son jardin en automne',
    },
    garden: {
      title: 'Son jardin aujourd’hui',
      zones: [
        { name: 'Potager', count: 12 },
        { name: 'Serre', count: 8 },
        { name: 'Petits fruits', count: 6 },
        { name: 'Verger', count: 8 },
      ],
    },
    notes: {
      back: '‹ Notes',
      title: 'Jardin — mardi',
      date: '14 avr. · 7:42',
      items: [
        'couvrir les tomates ?? gel ce soir ?',
        'arroser les concombres (ou je l’ai fait hier ?)',
        'pommier — taches sur les feuilles. chercher sur Google',
        'acheter du voile d’hivernage !!',
      ],
    },
    goal: {
      title: 'Objectif',
      items: ['Savoir quoi faire au jardin aujourd’hui', 'Garder tout ce qui concerne ses plantes au même endroit', 'Recevoir des conseils adaptés à son climat'],
    },
    frustrations: {
      title: 'Frustrations',
      items: [
        'Oublie d’arroser et de fertiliser',
        'Les conseils en ligne ne correspondent pas à son climat',
        'Notes éparpillées : carnet, téléphone, Excel',
        'Des taches sur les feuilles, sans moyen rapide de savoir pourquoi.',
      ],
    },
    motivation: {
      title: 'Motivation',
      quote: '« Je n’ai pas besoin de plus d’informations sur les plantes. J’ai besoin de savoir ce dont mes 34 plantes ont besoin cette semaine — et aucune appli ne relie ça à ma météo. »',
      wishesLabel: 'Il aimerait',
      wishes: ['un service qui se souvient à sa place', 'chaque saison meilleure que la précédente', 'montrer fièrement sa récolte'],
      signature: 'Pensé autour de la météo locale',
    },
    others: [
      {
        name: 'Sophie',
        meta: 'Famille · nouvelle maison · premier jardin',
        quote: '« Nous avons acheté une maison avec jardin, et nous ne savons ni par où commencer ni combien cela va coûter. »',
        pains: ['Quelles plantes vont survivre ?', 'Peur de gaspiller de l’argent', 'Peu de temps libre'],
        alt: 'Sophie devant sa nouvelle maison',
      },
      {
        name: 'Margaret',
        meta: 'Jardinière expérimentée · grands caractères',
        quote: '« J’aimerais aider d’autres jardiniers, si seulement l’écran était plus facile à lire. »',
        pains: ['Le petit texte est difficile à lire', 'Trop de notifications', 'Son expérience ne profite à personne'],
        alt: 'Margaret agenouillée parmi les fleurs de son jardin',
      },
      {
        name: 'Lucas',
        meta: 'Berlin · balcon vitré · voyage beaucoup',
        quote: '« Mon balcon est minuscule. Je veux juste que mon basilic survive à une semaine de chaleur — et à mes vacances. »',
        pains: ['Ne connaît pas le nom des plantes', 'Oublie d’arroser quand il fait chaud', 'Personne n’arrose pendant son absence'],
        alt: 'Lucas sur son balcon rempli de plantes en pot',
      },
    ],
  },
  plantId: {
    altCamera: 'Des mains tiennent un téléphone au-dessus d’un basilic en pot : l’appareil photo de GreenThumbHub cadre une feuille et indique que la mise au point est faite',
    altPhone: 'Un téléphone avec le résultat de GreenThumbHub : basilic, correspondance à 94 %, plantes similaires et conseils d’entretien',
  },
  season: {
    tag: 'Recherche',
    pill: '4 CJM · 1 saison',
    title: ['Nous avons suivi toute une saison', 'pour trouver où ça coince'],
    text: 'Quatre personas, une carte du parcours sur toute la saison pour chacune, les parcours utilisateur clés — et trois séries de tests de couloir pour vérifier les corrections.',
    numbers: [
      { value: '4', text: 'personas, du rebord de fenêtre au verger' },
      { value: '5', text: 'étapes dans chaque CJM, de la recherche à la récolte' },
      { value: '4', text: 'parcours utilisateur pour les scénarios clés' },
      { value: '3', text: 'séries de tests de couloir avec 6 personnes' },
    ],
    curve: {
      title: 'La saison de Viktor · courbe émotionnelle',
      legend: ['se sent bien', 'risque d’abandon'],
      label: 'L’humeur de Viktor au fil de la saison : hésitant en cherchant un outil, fatigué en installant son jardin, aux commandes pendant les soins quotidiens, inquiet face à une plante malade, fier en fin de saison',
      points: ['Hésitant', 'Fatigué', 'Aux commandes', 'Inquiet', 'Fier'],
      stages: ['Cherche un outil', 'Installe son jardin', 'Soins quotidiens', 'Une plante malade', 'Fin de saison'],
      note: 'Deux creux ont façonné le produit : ajouter plus de 30 plantes une par une, et une plante malade sans réponse rapide.',
    },
    quit: {
      title: 'Où Viktor abandonnerait — et comment nous y remédions',
      legend: ['Risque', 'Notre solution'],
      pairs: [
        { risk: 'Aucune différence dès la première minute', fix: 'Une page d’accueil avec un vrai jardin' },
        { risk: 'Lassé d’ajouter les plantes une par une', fix: 'Ajout groupé + modèles de zones' },
        { risk: 'De mauvais conseils brisent la confiance', fix: 'L’arrosage se décale quand il pleut' },
        { risk: 'Réponse trop lente : direction Facebook', fix: 'Diagnostic IA gratuit + question au forum' },
        { risk: 'Rien à faire en hiver', fix: 'Archive de la saison + plan d’hiver' },
      ],
    },
  },
};

const uk: GthResearchText = {
  process: {
    tag: 'Процес',
    lead: 'Не пряма лінія. Етапи накладаються, а тестування повертало мене до попередньої роботи.',
    label: 'Таймлайн проєкту: п’ять етапів за сім тижнів',
    week: 'Тиждень',
    stages: ['01 · Дослідження', '02 · Визначення', '03 · Дизайн', '04 · Прототип', '05 · Тести'],
    bars: {
      discover: 'конкуренти · персони · болі',
      define: 'флоу · структура · вайрфрейми',
      back: 'назад до вайрфреймів',
      design: 'Material 3 · UI · телефон і планшет',
      fixes: 'правки UI після тестів',
      prototype: 'флоу · адаптивні правила · передача',
      test: 'Тест',
    },
    legend: ['Запланована робота', 'Повернення до попереднього етапу', 'Тести й правки'],
  },
  personas: {
    tag: 'Персони',
    pill: '4 людини · 4 шляхи',
    title: 'Зрозуміти людей, [[l:які стоять за кожним садом]]',
    viktor: {
      name: 'Віктор',
      meta: ['42 роки · Ліон · власник саду ·', '4 зони, 34 рослини'],
      alt: 'Віктор, усміхнений чоловік у зеленому светрі, в осінньому саду',
    },
    garden: {
      title: 'Його сад сьогодні',
      zones: [
        { name: 'Грядки', count: 12 },
        { name: 'Теплиця', count: 8 },
        { name: 'Ягідник', count: 6 },
        { name: 'Фруктовий сад', count: 8 },
      ],
    },
    notes: {
      back: '‹ Нотатки',
      title: 'Сад — вівторок',
      date: '14 квіт. · 7:42',
      items: ['накрити помідори?? уночі заморозок?', 'полити огірки (чи я вчора вже поливав?)', 'яблуня — плями на листі. загуглити', 'купити агроволокно!!'],
    },
    goal: {
      title: 'Мета',
      items: ['Знати, що робити в саду сьогодні', 'Тримати все про свої рослини в одному місці', 'Отримувати поради для свого клімату'],
    },
    frustrations: {
      title: 'Що заважає',
      items: [
        'Забуває поливати й підживлювати',
        'Поради з інтернету не підходять для його клімату',
        'Нотатки всюди: блокнот, телефон, Excel',
        'Плями на листі — і немає як швидко дізнатися чому.',
      ],
    },
    motivation: {
      title: 'Мотивація',
      quote: '«Мені не потрібно більше фактів про рослини. Мені треба знати, чого потребують мої 34 рослини цього тижня, — і жоден застосунок не пов’язує це з моєю погодою».',
      wishesLabel: 'Він хоче',
      wishes: ['сервіс, який пам’ятає за нього', 'щоб кожен сезон був кращим за попередній', 'хвалитися врожаєм'],
      signature: 'Створено з огляду на місцеву погоду',
    },
    others: [
      {
        name: 'Софі',
        meta: 'Родина · новий дім · перший сад',
        quote: '«Ми купили будинок із садом — і гадки не маємо, з чого почати і скільки це коштуватиме».',
        pains: ['Які рослини виживуть?', 'Боїться змарнувати гроші', 'Мало вільного часу'],
        alt: 'Софі перед своїм новим будинком',
      },
      {
        name: 'Маргарет',
        meta: 'Досвідчена садівниця · великий шрифт',
        quote: '«Я б залюбки допомагала іншим садівникам, якби з екрана було легше читати».',
        pains: ['Дрібний текст важко читати', 'Забагато сповіщень', 'Її досвід нікому передати'],
        alt: 'Маргарет серед квітів у своєму саду',
      },
      {
        name: 'Лукас',
        meta: 'Берлін · засклений балкон · багато подорожує',
        quote: '«Мій балкон крихітний. Я просто хочу, щоб мій базилік пережив спекотний тиждень — і мою відпустку».',
        pains: ['Не знає назв рослин', 'Забуває поливати в спеку', 'Нікому поливати, коли його немає'],
        alt: 'Лукас на балконі, заставленому рослинами в горщиках',
      },
    ],
  },
  plantId: {
    altCamera: 'Руки тримають телефон над базиліком у горщику: камера GreenThumbHub наводиться на листок і показує, що фокус є',
    altPhone: 'Телефон із результатом GreenThumbHub: базилік, збіг 94 %, схожі рослини й поради з догляду',
  },
  season: {
    tag: 'Дослідження',
    pill: '4 CJM · 1 сезон',
    title: ['Ми простежили цілий сезон,', 'щоб знайти, де болить'],
    text: 'Чотири персони, карта шляху на весь сезон для кожної, ключові сценарії користувача — і три раунди коридорного тестування, щоб перевірити виправлення.',
    numbers: [
      { value: '4', text: 'персони — від підвіконня до фруктового саду' },
      { value: '5', text: 'етапів у кожній CJM — від пошуку до врожаю' },
      { value: '4', text: 'сценарії користувача для ключових задач' },
      { value: '3', text: 'раунди коридорного тестування із 6 людьми' },
    ],
    curve: {
      title: 'Сезон Віктора · емоційна крива',
      legend: ['усе добре', 'ризик піти'],
      label: 'Настрій Віктора протягом сезону: вагається, коли шукає інструмент, втомлюється, коли налаштовує сад, усе під контролем у щоденному догляді, тривожиться, коли рослина хворіє, пишається наприкінці сезону',
      points: ['Вагається', 'Втомився', 'Усе під контролем', 'Тривожиться', 'Пишається'],
      stages: ['Шукає інструмент', 'Налаштовує сад', 'Щоденний догляд', 'Рослина захворіла', 'Кінець сезону'],
      note: 'Продукт сформували два провали: додавати 30+ рослин по одній і хвора рослина без швидкої відповіді.',
    },
    quit: {
      title: 'Де Віктор кинув би — і як ми це виправимо',
      legend: ['Ризик', 'Як виправимо'],
      pairs: [
        { risk: 'Жодної різниці в першу хвилину', fix: 'Лендинг зі справжнім садом' },
        { risk: 'Набридло додавати рослини по одній', fix: 'Масове додавання + шаблони зон' },
        { risk: 'Хибні поради руйнують довіру', fix: 'Полив переноситься, коли йде дощ' },
        { risk: 'Повільна відповідь — і він іде у Facebook', fix: 'Безплатна AI-перевірка + питання на форумі' },
        { risk: 'Узимку нічого робити', fix: 'Архів сезону + зимовий план' },
      ],
    },
  },
};

export const gthResearch: Record<Locale, GthResearchText> = { en, fr, uk };
