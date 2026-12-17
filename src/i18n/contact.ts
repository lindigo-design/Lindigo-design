/**
 * Тексти сторінки «Контакти» (/contact/). Figma «UI дизайн»: «Контакти — UI (темна)» 450:5297, «(світла)» 453:6272.
 * UK — з макета. FR і EN — переклад (Claude, 26.11.2026, з дозволу Яни), на вичитку.
 *
 * Плейсхолдери: {name}, {email}, {size}.
 * Нерозривні пробіли (N): перед « : ; ? ! » і всередині « » у французькій, між числом і словом.
 * Вузький нерозривний пробіл (T) — між тисячами в сумах (як у калькуляторі).
 */
import type { Locale } from './ui';

const N = ' ';
const T = ' ';

/** Контакти студії, однакові для всіх мов */
export const contactInfo = {
  email: 'contact@lindigo-design.com',
  /** Telegram: нік без @. Поки порожній — рядка «Месенджер» на сторінці немає */
  telegram: '',
  /** PHP-скрипт форми (працює на Hostinger; на прев'ю GitHub Pages — запасний варіант із листом) */
  endpoint: 'api/contact-request.php',
  /** Найбільший файл у вкладенні, МБ */
  maxFileMb: 10,
  /** Найбільша довжина повідомлення, символів (так само обрізає public/api/contact-request.php) */
  messageMax: 1500,
  /** Найменша довжина повідомлення, символів: поле обов'язкове (рішення власниці, 17.12.2026; так само перевіряє contact-request.php) */
  messageMin: 20,
  /** Запис на дзвінок: сторінка бронювання Google Календаря (рішення власниці 17.12.2026), відкривається в новій вкладці.
   *  Заповнена — на неї ведуть «Записатися на дзвінок» у шапці, меню, футері, «Як ми працюємо», «Заклику до дії», калькуляторі, на сторінці «Контакти» і в подяці після форми.
   *  Порожня — ці посилання ведуть на сторінку «Контакти», а кнопки в подяці й рядка «Дзвінок» на «Контактах» немає */
  callUrl: 'https://calendar.app.google/347LkF5MZyhjrKGr5',
  fileAccept: '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png',
};

export interface ContactText {
  meta: { title: string; description: string };
  hero: {
    crumbs: [string, string];
    crumbsLabel: string;
    /** Заголовок у два рядки: перший — зліва, другий — праворуч (новий макет 14.12.2026) */
    title: [string, string];
    /** Праворуч над заголовком */
    response: string;
    lead: string;
    /** Рядок під описом: питання і посилання на калькулятор */
    calc: { question: string; link: string };
    /** Головна кнопка першого екрана: веде до форми (Figma «Hero · оновлено · Контакти», 14.12.2026) */
    tell: string;
  };
  form: {
    eyebrow: string;
    title: string;
    lead: string;
    interest: { title: string; hint: string; options: { value: string; label: string }[] };
    name: string;
    email: string;
    company: string;
    site: string;
    budget: { title: string; hint: string; options: { value: string; label: string }[] };
    message: string;
    messagePlaceholder: string;
    /** Під полем повідомлення: межа довжини (поруч лічильник «0 / 1500») */
    messageHint: string;
    /** Дія в картці файлу («+ Додати файл»), далі — file: що можна додати і обмеження (новий макет 14.12.2026) */
    fileAction: string;
    file: string;
    fileChosen: string;
    fileRemove: string;
    consent: string;
    privacy: string;
    submit: string;
    sending: string;
    note: string;
    errName: string;
    errEmail: string;
    errConsent: string;
    errFileSize: string;
    errFileType: string;
    /** Повідомлення довше за contactInfo.messageMax */
    errMessageLong: string;
    /** Повідомлення порожнє або коротше за contactInfo.messageMin */
    errMessageShort: string;
    /** Над заголовком збою (Label) і кнопка «Спробувати ще раз» — новий макет «Стани форми» 14.12.2026 */
    failedEyebrow: string;
    retry: string;
    failedTitle: string;
    /** {email} — посилання на лист із заповненим текстом */
    failed: string;
    subject: string;
  };
  /** eyebrow — над заголовком (Label акцентом); call — кнопка, показується, коли заповнено contactInfo.callUrl */
  thanks: { eyebrow: string; title: string; text: string; call: string; works: string };
  aside: {
    title: string;
    email: string;
    copy: string;
    copied: string;
    messenger: string;
    /** Рядок «Дзвінок» (запис через календар; є, коли заповнено contactInfo.callUrl) */
    call: string;
    social: string;
    where: string;
    place: string;
    world: string;
    languages: string;
    languagesList: string;
    newTab: string;
  };
  next: { eyebrow: string; title: string; lead: string; items: { title: string; text: string }[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  /** «Заклик до дії» внизу сторінки (Figma 67:38305, 14.12.2026): message — кнопка калькулятора, call — кнопка робіт */
  cta: { title: string; text: string[]; message: string; call: string };
}

const uk: ContactText = {
  meta: {
    title: 'Контакти – Lindigo Design Studio',
    description: 'Розкажіть про проєкт у формі. Ми прочитаємо особисто і відповімо протягом двох робочих днів.',
  },
  hero: {
    crumbs: ['Головна', 'Контакти'],
    crumbsLabel: 'Хлібні крихти',
    title: ['Обговоримо', 'ваш проєкт'],
    response: 'Відповідь – 2 робочі дні',
    lead: 'Розкажіть про проєкт у формі нижче. Ми прочитаємо особисто і відповімо протягом двох робочих днів.',
    calc: { question: 'Хочете спершу дізнатися ціну?', link: 'Калькулятор вартості' },
    tell: 'Розповісти про проєкт',
  },
  form: {
    eyebrow: 'Написати нам',
    title: 'Розкажіть про проєкт',
    lead: 'Обов’язкові ім’я, email і кілька слів про проєкт. Решта допоможе нам підготуватися до розмови.',
    interest: {
      title: 'Мене цікавить',
      hint: 'Можна обрати кілька.',
      options: [
        { value: 'uiux', label: 'UI/UX і прототипи' },
        { value: 'site', label: 'Сайт' },
        { value: 'shop', label: 'Інтернет-магазин' },
        { value: 'branding', label: 'Брендинг і логотип' },
        { value: 'photo', label: 'Фото й контент' },
        { value: 'unsure', label: 'Ще не знаю' },
      ],
    },
    name: 'Ім’я',
    email: 'Email',
    company: 'Компанія',
    site: 'Посилання на ваш сайт',
    budget: {
      title: 'Орієнтовний бюджет',
      hint: `Необов’язково. Якщо не знаєте, оберіть «Ще не${N}знаю».`,
      options: [
        { value: 'lt2000', label: `До 2${T}000${N}€` },
        { value: '2000-5000', label: `2${T}000–5${T}000${N}€` },
        { value: '5000-10000', label: `5${T}000–10${T}000${N}€` },
        { value: 'gt10000', label: `Понад 10${T}000${N}€` },
        { value: 'unsure', label: 'Ще не знаю' },
      ],
    },
    message: 'Повідомлення',
    messagePlaceholder: 'Розкажіть про проєкт: що ви робите, для кого, що вже є і що хочете змінити',
    messageHint: `До 1500${N}символів.`,
    fileAction: '+ Додати файл',
    file: `Бриф, презентація або приклади, які вам подобаються. PDF, JPG, PNG, до 10${N}МБ.`,
    fileChosen: 'Файл: {name} ({size})',
    fileRemove: 'Прибрати файл',
    consent: 'Я погоджуюсь, що студія збереже мої дані, щоб відповісти на запит.',
    privacy: 'Політика конфіденційності',
    submit: 'Надіслати запит',
    sending: 'Надсилаємо…',
    note: 'Кожен запит ми читаємо особисто і відповідаємо протягом двох робочих днів.',
    errName: 'Напишіть, як до вас звертатися.',
    errEmail: 'Перевірте email: схоже, в ньому помилка.',
    errConsent: 'Поставте позначку, щоб ми могли зберегти ваші дані й відповісти.',
    errFileSize: `Файл більший за 10${N}МБ. Оберіть менший або додайте посилання в повідомлення.`,
    errFileType: 'Підходять лише PDF, JPG і PNG.',
    errMessageLong: `Перевищено допустиму кількість символів. Скоротіть, будь ласка, текст до 1500${N}символів.`,
    errMessageShort: `Напишіть кілька слів про проєкт (щонайменше 20${N}символів).`,
    failedEyebrow: 'Запит не надіслався',
    retry: 'Спробувати ще раз',
    failedTitle: 'Не вдалося надіслати запит',
    failed: 'Ваші відповіді збереглися. Спробуйте ще раз або напишіть нам на {email}.',
    subject: 'Запит із сайту: {name}',
  },
  thanks: {
    eyebrow: 'Запит надіслано',
    call: 'Записатися на дзвінок, не чекаючи',
    title: 'Дякуємо, {name}! Запит у нас.',
    text: 'Ми прочитаємо його і відповімо протягом двох робочих днів на {email}. Якщо лист не прийде, перевірте папку «Спам».',
    works: 'Подивитися наші роботи',
  },
  aside: {
    title: 'Інші способи',
    email: 'Email',
    copy: 'Скопіювати',
    copied: 'Скопійовано',
    messenger: 'Месенджер',
    call: 'Дзвінок',
    social: 'Соцмережі',
    where: 'Де ми',
    place: 'Нормандія, Франція',
    world: 'Працюємо з клієнтами з усього світу',
    languages: 'Мови',
    languagesList: 'Français · English · Українська',
    newTab: 'відкриється в новій вкладці',
  },
  next: {
    eyebrow: 'Що далі',
    title: 'Що буде після запиту',
    lead: 'Три кроки. Ви ні до чого не зобов’язані, доки не погодите пропозицію.',
    items: [
      { title: 'Відповідь', text: 'Протягом двох робочих днів. Пише людина, а не робот.' },
      { title: 'Дзвінок 30 хвилин', text: 'Безкоштовно. Розпитуємо про задачу, ваших клієнтів і бажані строки.' },
      { title: 'Пропозиція', text: 'Що зробимо, скільки це коштує і скільки часу займе. Рішення за вами.' },
    ],
  },
  cta: {
    title: 'Не знаєте, з чого почати?',
    text: ['Дайте відповідь на кілька питань у калькуляторі, і ви побачите орієнтовну вартість і з чого вона складається. Без реєстрації та зобов’язань.'],
    message: 'Калькулятор вартості',
    call: 'Дивитися роботи',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Часті питання',
    items: [
      { q: 'Що підготувати до дзвінка?', a: 'Нічого складного. Розкажіть, чим займаєтесь і що хочете отримати. Якщо є сайт, приклади або бриф – надішліть посилання.' },
      { q: 'Перший дзвінок платний?', a: 'Ні, він безкоштовний. 30 хвилин, щоб зрозуміти задачу і чи підходимо ми одне одному.' },
      { q: 'Я не знаю свій бюджет. Це проблема?', a: `Ні. Оберіть «Ще не${N}знаю». На дзвінку розкажемо, від чого залежить ціна, і запропонуємо кілька варіантів обсягу.` },
      { q: 'Якими мовами ви працюєте? З якими країнами?', a: 'Французькою, англійською та українською. Працюємо з клієнтами з будь-якої країни: зустрічі онлайн, документи французькою або англійською.' },
      { q: 'Ви підписуєте NDA?', a: 'Так. Якщо проєкт конфіденційний, підпишемо угоду про нерозголошення ще до того, як ви розкажете деталі.' },
    ],
  },
};

const fr: ContactText = {
  meta: {
    title: 'Contact – Lindigo Design Studio',
    description: `Parlez-nous de votre projet dans le formulaire. Nous le lisons personnellement et répondons sous deux jours${N}ouvrés.`,
  },
  hero: {
    crumbs: ['Accueil', 'Contact'],
    crumbsLabel: 'Fil d’Ariane',
    title: [`Parlons${N}de`, 'votre projet'],
    response: `Réponse sous 2${N}jours ouvrés`, // TODO: перевірити
    lead: `Parlez-nous de votre projet dans le formulaire ci-dessous. Nous le lirons personnellement et vous répondrons sous deux jours${N}ouvrés.`,
    calc: { question: `Vous voulez d’abord connaître le prix${N}?`, link: 'Calculateur de prix' }, // TODO: перевірити
    tell: 'Présenter votre projet', // TODO relecture FR
  },
  form: {
    eyebrow: 'Nous écrire',
    title: 'Parlez-nous de votre projet', // TODO: перевірити (новий макет 14.12.2026)
    lead: 'Le nom, l’e-mail et quelques mots sur votre projet sont obligatoires. Le reste nous aide à préparer notre échange.',
    interest: {
      title: 'Ce qui m’intéresse',
      hint: 'Plusieurs choix possibles.',
      options: [
        { value: 'uiux', label: 'UI/UX et prototypes' },
        { value: 'site', label: 'Site web' },
        { value: 'shop', label: 'Boutique en ligne' },
        { value: 'branding', label: 'Branding et logo' },
        { value: 'photo', label: 'Photo et contenu' },
        { value: 'unsure', label: 'Je ne sais pas encore' },
      ],
    },
    name: 'Nom',
    email: 'E-mail',
    company: 'Entreprise',
    site: 'Lien vers votre site',
    budget: {
      title: 'Budget approximatif',
      hint: `Facultatif. Si vous ne savez pas, choisissez «${N}Je ne sais pas encore${N}».`,
      options: [
        { value: 'lt2000', label: `Moins de 2${T}000${N}€` },
        { value: '2000-5000', label: `2${T}000–5${T}000${N}€` },
        { value: '5000-10000', label: `5${T}000–10${T}000${N}€` },
        { value: 'gt10000', label: `Plus de 10${T}000${N}€` },
        { value: 'unsure', label: 'Je ne sais pas encore' },
      ],
    },
    message: 'Message',
    messagePlaceholder: `Parlez-nous de votre projet${N}: ce que vous faites, pour qui, ce qui existe déjà et ce que vous voulez changer`,
    messageHint: `1${N}500${N}caractères maximum.`, // TODO: перевірити
    fileAction: '+ Ajouter un fichier',
    file: `Brief, présentation ou exemples qui vous plaisent. PDF, JPG, PNG, 10${N}Mo maximum.`,
    fileChosen: `Fichier${N}: {name} ({size})`,
    fileRemove: 'Retirer le fichier',
    consent: 'J’accepte que le studio conserve mes données pour répondre à ma demande.',
    privacy: 'Politique de confidentialité',
    submit: 'Envoyer la demande',
    sending: 'Envoi…',
    note: `Nous lisons chaque demande personnellement et répondons sous deux jours${N}ouvrés.`,
    errName: 'Indiquez votre nom.',
    errEmail: `Vérifiez l’e-mail${N}: il semble contenir une erreur.`,
    errConsent: 'Cochez la case pour que nous puissions conserver vos données et vous répondre.',
    errFileSize: `Le fichier dépasse 10${N}Mo. Choisissez-en un plus léger ou ajoutez un lien dans le message.`,
    errFileType: 'Seuls les fichiers PDF, JPG et PNG sont acceptés.',
    errMessageLong: `Le nombre de caractères autorisé est dépassé. Merci de raccourcir le texte à 1${N}500${N}caractères.`, // TODO: перевірити
    errMessageShort: `Écrivez quelques mots sur votre projet (20${N}caractères minimum).`,
    failedEyebrow: 'Demande non envoyée', // TODO: перевірити
    retry: 'Réessayer',
    failedTitle: 'La demande n’a pas pu être envoyée',
    failed: 'Vos réponses sont conservées. Réessayez ou écrivez-nous à {email}.',
    subject: `Demande depuis le site${N}: {name}`,
  },
  thanks: {
    eyebrow: 'Demande envoyée', // TODO: перевірити
    call: 'Réserver un appel sans attendre', // TODO: перевірити
    title: `Merci, {name}${N}! Nous avons bien reçu votre demande.`,
    text: `Nous la lirons et vous répondrons sous deux jours ouvrés à {email}. Si vous ne recevez rien, vérifiez vos courriers indésirables.`,
    works: 'Voir nos réalisations',
  },
  aside: {
    title: 'Autres moyens',
    email: 'E-mail',
    copy: 'Copier',
    copied: 'Copié',
    messenger: 'Messagerie',
    call: 'Appel',
    social: 'Réseaux',
    where: 'Où nous trouver',
    place: 'Normandie, France',
    world: 'Nous travaillons avec des clients du monde entier',
    languages: 'Langues',
    languagesList: 'Français · English · Українська',
    newTab: 's’ouvre dans un nouvel onglet',
  },
  next: {
    eyebrow: 'Et ensuite',
    title: 'Ce qui se passe après votre demande',
    lead: 'Trois étapes. Vous ne vous engagez à rien tant que vous n’avez pas accepté la proposition.',
    items: [
      { title: 'Réponse', text: 'Sous deux jours ouvrés. C’est une personne qui vous écrit, pas un robot.' },
      { title: 'Appel de 30 minutes', text: 'Gratuit. Nous parlons de votre projet, de vos clients et des délais souhaités.' },
      { title: 'Proposition', text: 'Ce que nous ferons, combien cela coûte et combien de temps cela prendra. La décision vous appartient.' },
    ],
  },
  // TODO: перевірити тексти «Заклику до дії» (новий макет 14.12.2026)
  cta: {
    title: `Vous ne savez pas par où commencer${N}?`,
    text: ['Répondez à quelques questions dans le calculateur et découvrez un prix indicatif et ce qui le compose. Sans inscription ni engagement.'],
    message: 'Calculateur de prix',
    call: 'Voir les réalisations',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions fréquentes',
    items: [
      { q: `Que dois-je préparer pour l’appel${N}?`, a: 'Rien de compliqué. Dites-nous ce que vous faites et ce que vous souhaitez obtenir. Si vous avez un site, des exemples ou un brief, envoyez-nous le lien.' },
      { q: `Le premier appel est-il payant${N}?`, a: 'Non, il est gratuit. 30 minutes pour comprendre votre besoin et voir si nous sommes faits pour travailler ensemble.' },
      { q: `Je ne connais pas mon budget. Est-ce un problème${N}?`, a: `Non. Choisissez «${N}Je ne sais pas encore${N}». Pendant l’appel, nous vous expliquerons de quoi dépend le prix et vous proposerons plusieurs options.` },
      { q: `Dans quelles langues travaillez-vous${N}? Avec quels pays${N}?`, a: `En français, en anglais et en ukrainien. Nous travaillons avec des clients de tous les pays${N}: réunions en ligne, documents en français ou en anglais.` },
      { q: `Signez-vous un accord de confidentialité (NDA)${N}?`, a: 'Oui. Si le projet est confidentiel, nous signons un accord de confidentialité avant que vous nous donniez les détails.' },
    ],
  },
};

const en: ContactText = {
  meta: {
    title: 'Contact – Lindigo Design Studio',
    description: 'Tell us about your project in the form. We read every request personally and reply within two business days.',
  },
  hero: {
    crumbs: ['Home', 'Contact'],
    crumbsLabel: 'Breadcrumbs',
    title: ['Let’s talk about', 'your project'],
    response: 'Reply within 2 business days', // TODO: перевірити
    lead: 'Tell us about your project in the form below. We’ll read it personally and reply within two business days.',
    calc: { question: 'Want to know the price first?', link: 'Pricing calculator' }, // TODO: перевірити
    tell: 'Tell us about your project', // TODO proofread EN
  },
  form: {
    eyebrow: 'Write to us',
    title: 'Tell us about your project', // TODO: перевірити (новий макет 14.12.2026)
    lead: 'Your name, email and a few words about your project are required. The rest helps us prepare for the conversation.',
    interest: {
      title: 'I’m interested in',
      hint: 'You can choose several.',
      options: [
        { value: 'uiux', label: 'UI/UX and prototypes' },
        { value: 'site', label: 'Website' },
        { value: 'shop', label: 'Online store' },
        { value: 'branding', label: 'Branding and logo' },
        { value: 'photo', label: 'Photo and content' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
    },
    name: 'Name',
    email: 'Email',
    company: 'Company',
    site: 'Link to your website',
    budget: {
      title: 'Approximate budget',
      hint: 'Optional. If you don’t know, choose “Not sure yet”.',
      options: [
        { value: 'lt2000', label: 'Under €2,000' },
        { value: '2000-5000', label: '€2,000–5,000' },
        { value: '5000-10000', label: '€5,000–10,000' },
        { value: 'gt10000', label: 'Over €10,000' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
    },
    message: 'Message',
    messagePlaceholder: 'Tell us about your project: what you do, who it’s for, what already exists and what you want to change',
    messageHint: `Up to 1,500${N}characters.`, // TODO: перевірити
    fileAction: '+ Add a file',
    file: `A brief, a presentation or examples you like. PDF, JPG, PNG, up to 10${N}MB.`,
    fileChosen: 'File: {name} ({size})',
    fileRemove: 'Remove file',
    consent: 'I agree that the studio may store my data to reply to my request.',
    privacy: 'Privacy policy',
    submit: 'Send request',
    sending: 'Sending…',
    note: 'We read every request personally and reply within two business days.',
    errName: 'Tell us what to call you.',
    errEmail: 'Check your email: it looks like there’s a mistake.',
    errConsent: 'Tick the box so we can store your data and reply.',
    errFileSize: `The file is larger than 10${N}MB. Choose a smaller one or add a link in the message.`,
    errFileType: 'Only PDF, JPG and PNG files are accepted.',
    errMessageLong: `The character limit has been exceeded. Please shorten the text to 1,500${N}characters.`, // TODO: перевірити
    errMessageShort: `Write a few words about your project (at least 20${N}characters).`,
    failedEyebrow: 'Request not sent', // TODO: перевірити
    retry: 'Try again',
    failedTitle: 'We couldn’t send your request',
    failed: 'Your answers are saved. Try again or write to us at {email}.',
    subject: 'Website request: {name}',
  },
  thanks: {
    eyebrow: 'Request sent', // TODO: перевірити
    call: 'Book a call without waiting', // TODO: перевірити
    title: 'Thank you, {name}! We’ve got your request.',
    text: 'We’ll read it and reply within two business days to {email}. If our email doesn’t arrive, check your spam folder.',
    works: 'See our work',
  },
  aside: {
    title: 'Other ways',
    email: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    messenger: 'Messenger',
    call: 'Call',
    social: 'Social',
    where: 'Where we are',
    place: 'Normandy, France',
    world: 'We work with clients worldwide',
    languages: 'Languages',
    languagesList: 'Français · English · Українська',
    newTab: 'opens in a new tab',
  },
  next: {
    eyebrow: 'What’s next',
    title: 'What happens after your request',
    lead: 'Three steps. You’re not committed to anything until you approve the proposal.',
    items: [
      { title: 'Reply', text: 'Within two business days. A person writes to you, not a bot.' },
      { title: '30-minute call', text: 'Free. We ask about your task, your clients and your preferred timeline.' },
      { title: 'Proposal', text: 'What we’ll do, what it costs and how long it takes. The decision is yours.' },
    ],
  },
  // TODO: перевірити тексти «Заклику до дії» (новий макет 14.12.2026)
  cta: {
    title: 'Not sure where to start?',
    text: ['Answer a few questions in the calculator and see an estimated price and what it’s made of. No sign-up, no commitment.'],
    message: 'Pricing calculator',
    call: 'See our work',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      { q: 'What should I prepare for the call?', a: 'Nothing complicated. Tell us what you do and what you want to achieve. If you have a website, examples or a brief, send us the link.' },
      { q: 'Is the first call paid?', a: 'No, it’s free. 30 minutes to understand the task and whether we’re a good fit.' },
      { q: 'I don’t know my budget. Is that a problem?', a: 'No. Choose “Not sure yet”. On the call we’ll explain what the price depends on and suggest a few scope options.' },
      { q: 'Which languages do you work in? Which countries?', a: 'French, English and Ukrainian. We work with clients from any country: meetings online, documents in French or English.' },
      { q: 'Do you sign an NDA?', a: 'Yes. If the project is confidential, we’ll sign a non-disclosure agreement before you share the details.' },
    ],
  },
};

export const contactText: Record<Locale, ContactText> = { fr, en, uk };
