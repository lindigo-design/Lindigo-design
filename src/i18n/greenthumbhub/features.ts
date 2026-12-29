/**
 * Тексти слайдів кейса GreenThumbHub з ноутбуком і карткою (каталог, AI-діагностика, форум, AI-редизайн, планувальник)
 * і фінального слайда «Підсумок» — компоненти src/components/case/greenthumbhub/{CatalogZone,Diagnosis,Forum,Redesign,Planner,Conclusion}.astro.
 * Англійська — з кейса на Behance (Figma «GTH — Design System», сторінка Behance), французька й українська — переклад.
 * Інтерфейс на екранах лишається англійським (він у картинках).
 *
 * Розмітка в рядках (rich() у src/components/case/greenthumbhub/rich.ts): [[l:текст]] — Leaf Green.
 * {logo} у тексті підсумку — напис GreenThumbHub (SVG). Нерозривні пробіли ставить rich() сам.
 */
import type { Locale } from '../ui';

export interface FeatureText {
  eyebrow: string;
  /** Заголовок; кілька рядків — кілька елементів (кожен з нового рядка на комп'ютері) */
  title: string[];
  text: string;
  altLaptop: string;
  altCard: string;
}

export interface FeaturesText {
  catalog: FeatureText;
  diagnosis: FeatureText;
  forum: FeatureText;
  redesign: FeatureText;
  planner: FeatureText;
  conclusion: {
    tagline: string;
    title: string;
    lead: string;
    text: string;
    altPhones: string;
    altTablet: string;
  };
}

const en: FeaturesText = {
  catalog: {
    eyebrow: 'Catalog · add to zone',
    title: ['Every plant shows where it will grow best.'],
    text: 'The catalog knows Viktor’s city and his garden zones. Open “Add to zone” — the best place is already picked, and every zone says why it fits or doesn’t.',
    altLaptop: 'A laptop on a white plinth with the GreenThumbHub catalog “Plants that love your climate” and plant cards',
    altCard: 'Cherry tomato card with the “Add to zone” menu open: the vegetable bed is the best fit, the berry patch is not',
  },
  diagnosis: {
    eyebrow: 'My garden · AI diagnosis',
    title: ['Spots on the leaves?', 'A photo shows what it is.'],
    text: 'A pest or a disease is hard to name for a beginner. Viktor takes a photo — AI lists the most likely causes, with pictures to compare. Still not sure? Experienced gardeners on the forum help.',
    altLaptop: 'A laptop with the passport of the apple tree “Golden”: a diary entry about yellow spots and the AI photo diagnosis',
    altCard: 'AI photo diagnosis card: apple scab is the most likely cause, with photos to compare and what to do next',
  },
  forum: {
    eyebrow: 'Forum · ask a gardener',
    title: ['When a photo isn’t enough, a gardener answers.'],
    text: 'Experienced gardeners see questions from their own topics first, with photos from the garden. One reply — and the asker gets a notification. Thank-yous show how many people their advice helped.',
    altLaptop: 'A laptop with the GreenThumbHub forum: questions from Margaret’s topics and an open question about rose leaves',
    altCard: 'Sophie’s question “Why do rose leaves turn yellow after rain?” with two photos and a reply field',
  },
  redesign: {
    eyebrow: 'My garden · AI redesign',
    title: ['See your garden before you spend a euro.'],
    text: 'Upload a photo of the plot and get four options — from a quick $ refresh to a $$$$ makeover. Each one uses only plants that grow in your city and shows the cost and care time. Beginners get a simple plan; experienced gardeners get a full redesign.',
    altLaptop: 'A laptop with the AI redesign screen: the garden before and after, what is included and the €9 price',
    altCard: 'AI redesign steps: garden photos, what matters to you, and four example options from $ to $$$$',
  },
  planner: {
    eyebrow: 'My garden · from picture to plan',
    title: ['A nice picture is not a garden. A plan is.'],
    text: 'Pick a design — get every plant counted and priced, partner shops nearby, and the work split by month: what to plant now, what can wait.',
    altLaptop: 'A laptop with the family garden plan: the chosen design, a shopping list, the planting planner and a shop nearby',
    altCard: 'Planting planner in three stages: prepare and plant shrubs, plant perennials, kids’ corner — with prices',
  },
  conclusion: {
    tagline: 'Gardening for anyone, anywhere',
    title: 'Conclusion',
    lead: 'Gardening should not depend on how much you know, how old you are or where you live.',
    text: '{logo} turns local weather into daily tasks — the same clear help for a first balcony and an old orchard. [[l:New features]] plug in as modules. Every block — [[l:zones, widgets, the forum, AI tools]] — is a separate module, so new features plug in without rebuilding the screens.',
    altPhones: 'Two phones with GreenThumbHub: “What plant is this?” and “Let’s save the basil”',
    altTablet: 'A tablet and a phone with the GreenThumbHub basil page',
  },
};

const fr: FeaturesText = {
  catalog: {
    eyebrow: 'Catalogue · ajouter à une zone',
    title: ['Chaque plante montre où elle poussera le mieux.'],
    text: 'Le catalogue connaît la ville de Viktor et les zones de son jardin. Il ouvre « Add to zone » : le meilleur endroit est déjà choisi, et chaque zone explique pourquoi elle convient ou non.',
    altLaptop: 'Un ordinateur portable sur un socle blanc, ouvert sur le catalogue GreenThumbHub « Plants that love your climate » et ses fiches de plantes',
    altCard: 'Fiche de la tomate cerise avec le menu « Add to zone » ouvert : le potager convient le mieux, le carré de fruits rouges non',
  },
  diagnosis: {
    eyebrow: 'Mon jardin · diagnostic par IA',
    title: ['Des taches sur les feuilles ?', 'Une photo dit ce que c’est.'],
    text: 'Pour un débutant, difficile de reconnaître un ravageur ou une maladie. Viktor prend une photo : l’IA liste les causes les plus probables, avec des images pour comparer. Toujours un doute ? Les jardiniers expérimentés du forum l’aident.',
    altLaptop: 'Un ordinateur portable ouvert sur la fiche du pommier « Golden » : une note sur des taches jaunes et le diagnostic photo par IA',
    altCard: 'Carte du diagnostic photo par IA : la tavelure est la cause la plus probable, avec des photos à comparer et les gestes à faire',
  },
  forum: {
    eyebrow: 'Forum · demander à un jardinier',
    title: ['Quand une photo ne suffit pas, un jardinier répond.'],
    text: 'Les jardiniers expérimentés voient d’abord les questions de leurs sujets, avec des photos du jardin. Une réponse, et l’auteur de la question reçoit une notification. Les remerciements montrent à combien de personnes leurs conseils ont servi.',
    altLaptop: 'Un ordinateur portable ouvert sur le forum GreenThumbHub : les questions des sujets de Margaret et une question sur des feuilles de rosier',
    altCard: 'La question de Sophie « Why do rose leaves turn yellow after rain? » avec deux photos et un champ de réponse',
  },
  redesign: {
    eyebrow: 'Mon jardin · réaménagement par IA',
    title: ['Voyez votre jardin avant de dépenser le moindre euro.'],
    text: 'Envoyez une photo du terrain et recevez quatre options, du petit rafraîchissement $ à la transformation complète $$$$. Chacune n’utilise que des plantes qui poussent dans votre ville et indique le coût et le temps d’entretien. Les débutants reçoivent un plan simple, les jardiniers expérimentés un réaménagement complet.',
    altLaptop: 'Un ordinateur portable ouvert sur l’écran du réaménagement par IA : le jardin avant et après, ce qui est inclus et le prix de 9 €',
    altCard: 'Les étapes du réaménagement par IA : photos du jardin, vos priorités et quatre exemples d’options de $ à $$$$',
  },
  planner: {
    eyebrow: 'Mon jardin · de l’image au plan',
    title: ['Une belle image n’est pas un jardin. Un plan, si.'],
    text: 'Choisissez un projet : chaque plante est comptée et chiffrée, les jardineries partenaires proches sont indiquées, et le travail est réparti par mois, entre ce qu’il faut planter maintenant et ce qui peut attendre.',
    altLaptop: 'Un ordinateur portable ouvert sur le plan du jardin familial : le projet choisi, la liste d’achats, le planning de plantation et une jardinerie proche',
    altCard: 'Le planning de plantation en trois étapes : préparer et planter les arbustes, planter les vivaces, le coin des enfants, avec les prix',
  },
  conclusion: {
    tagline: 'Le jardinage pour tous, partout',
    title: 'Conclusion',
    lead: 'Jardiner ne devrait dépendre ni de ce que l’on sait, ni de son âge, ni de l’endroit où l’on vit.',
    text: '{logo} transforme la météo locale en tâches du jour : la même aide claire pour un premier balcon que pour un vieux verger. [[l:Les nouvelles fonctions]] s’ajoutent comme des modules. Chaque bloc — [[l:zones, widgets, forum, outils d’IA]] — est un module à part : on ajoute des fonctions sans refaire les écrans.',
    altPhones: 'Deux téléphones avec GreenThumbHub : « What plant is this? » et « Let’s save the basil »',
    altTablet: 'Une tablette et un téléphone ouverts sur la fiche du basilic dans GreenThumbHub',
  },
};

const uk: FeaturesText = {
  catalog: {
    eyebrow: 'Каталог · додати в зону',
    title: ['Кожна рослина показує, де їй буде найкраще.'],
    text: 'Каталог знає місто Віктора і зони його саду. Він відкриває «Add to zone» — найкраще місце вже вибране, а кожна зона пояснює, чому вона підходить чи ні.',
    altLaptop: 'Ноутбук на білому постаменті з каталогом GreenThumbHub «Plants that love your climate» і картками рослин',
    altCard: 'Картка черрі з відкритим меню «Add to zone»: найкраще підходить грядка, ягідник — ні',
  },
  diagnosis: {
    eyebrow: 'Мій сад · AI-діагностика',
    title: ['Плями на листі?', 'Фото покаже, що це.'],
    text: 'Новачкові важко розпізнати шкідника чи хворобу. Віктор фотографує лист — AI перелічує найімовірніші причини з фото для порівняння. Досі не певні? На форумі допоможуть досвідчені садівники.',
    altLaptop: 'Ноутбук з паспортом яблуні «Golden»: запис у щоденнику про жовті плями й AI-діагностика за фото',
    altCard: 'Картка AI-діагностики за фото: найімовірніше — парша, з фото для порівняння і порадою, що робити',
  },
  forum: {
    eyebrow: 'Форум · запитати садівника',
    title: ['Коли фото не досить, відповідає садівник.'],
    text: 'Досвідчені садівники першими бачать питання зі своїх тем, з фото із саду. Одна відповідь — і автор питання отримує сповіщення. Подяки показують, скільком людям допомогли їхні поради.',
    altLaptop: 'Ноутбук з форумом GreenThumbHub: питання з тем Маргарет і відкрите питання про листя троянди',
    altCard: 'Питання Софі «Why do rose leaves turn yellow after rain?» з двома фото й полем для відповіді',
  },
  redesign: {
    eyebrow: 'Мій сад · AI-редизайн',
    title: ['Побачте свій сад, перш ніж витратити хоч євро.'],
    text: 'Завантажте фото ділянки й отримайте чотири варіанти — від швидкого оновлення за $ до повної переробки за $$$$. Кожен — лише з рослин, що ростуть у вашому місті, з вартістю й часом на догляд. Новачки отримують простий план, досвідчені садівники — повний редизайн.',
    altLaptop: 'Ноутбук з екраном AI-редизайну: сад до й після, що входить і ціна 9 €',
    altCard: 'Кроки AI-редизайну: фото саду, що для вас важливо, і чотири приклади варіантів від $ до $$$$',
  },
  planner: {
    eyebrow: 'Мій сад · від картинки до плану',
    title: ['Гарна картинка — ще не сад. Сад — це план.'],
    text: 'Оберіть дизайн — і отримайте кожну рослину з кількістю й ціною, партнерські магазини поруч і роботу, розписану за місяцями: що садити зараз, а що може зачекати.',
    altLaptop: 'Ноутбук з планом сімейного саду: обраний дизайн, список покупок, планувальник посадок і магазин поруч',
    altCard: 'Планувальник посадок у три етапи: підготувати й посадити кущі, посадити багаторічники, дитячий куточок — з цінами',
  },
  conclusion: {
    tagline: 'Садівництво для кожного й будь-де',
    title: 'Підсумок',
    lead: 'Садівництво не має залежати від того, скільки ви знаєте, скільки вам років чи де ви живете.',
    text: '{logo} перетворює місцеву погоду на щоденні завдання — та сама зрозуміла допомога і для першого балкона, і для старого саду. [[l:Нові функції]] додаються як модулі. Кожен блок — [[l:зони, віджети, форум, AI-інструменти]] — окремий модуль, тож нові функції з’являються без переробки екранів.',
    altPhones: 'Два телефони з GreenThumbHub: «What plant is this?» і «Let’s save the basil»',
    altTablet: 'Планшет і телефон зі сторінкою базиліку в GreenThumbHub',
  },
};

export const featuresText: Record<Locale, FeaturesText> = { en, fr, uk };
