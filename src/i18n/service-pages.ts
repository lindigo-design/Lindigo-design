import type { Locale } from './ui';

/**
 * Тексти сторінок послуг «Сайти під ключ», «Інтернет-магазини», «Брендинг і логотипи», «Фото й контент»
 * (Figma «Lindigo design new site», 14.12.2026: 80:40928, 80:42640, 80:43738, 80:44836).
 * Українські — з макета. Французькі й англійські — ЧЕРНЕТКА перекладу, на вичитку (TODO relecture FR / proofread EN).
 * У макеті є відповідь лише на перше питання FAQ; відповіді 2–7 — ЧЕРНЕТКА, на перевірку власниці (усі мови).
 * Спільні підписи (кнопки, «Що це», «Результат», «від … HT», заклик до дії) — з ui[locale].uiux.
 */

const NBSP = ' ';
const eur = (n: string) => `${n.replace(' ', NBSP)}${NBSP}€`;

export type ServicePageKey = 'sites' | 'shops' | 'branding' | 'photo';

export interface ServicePageText {
  meta: { title: string };
  hero: { crumb: string; titleMain: string; titleSub: string; counter: string; lead: string; tags: string[] };
  audience: { title: string; lead: string; items: { title: string; text: string }[] };
  projects: {
    title: string;
    lead: string;
    clientGroup: string;
    ownGroup: string;
    feature: { what: string; did: string; industry: string };
    cards: { title?: string; meta: string; text: string }[];
  };
  stages: { title: string; steps: { title: string; text: string; result: string }[] };
  pricing: {
    lead: string;
    plans: { title: string; for: string; price: string; items: string[]; action: string }[];
    note: string;
    banner: { title: string; text: string; action: string };
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: string[];
}

export const servicePagesText: Record<ServicePageKey, Record<Locale, ServicePageText>> = {
  // ---------------------------------------------------------------- Сайти під ключ
  sites: {
    uk: {
      meta: { title: 'Сайти під ключ: лендинги, візитівки, корпоративні сайти – Lindigo Design Studio' },
      hero: {
        crumb: 'Сайти під ключ',
        titleMain: 'Сайти',
        titleSub: 'під ключ',
        counter: 'Корпоративні сайти · Лендинги · Портфоліо',
        lead: 'Робимо сайт від структури до запуску: дизайн, тексти, розробка й домен. Ви отримуєте готовий сайт, який легко оновлювати самим.',
        tags: ['Лендинги', 'Сайти-візитівки', 'Корпоративні сайти', 'Тексти', 'Розробка'],
      },
      audience: {
        title: 'Коли потрібен сайт',
        lead: 'Не потрібно знати, як влаштовані сайти. Достатньо розповісти про свій бізнес і клієнтів.',
        items: [
          { title: 'Сайту ще немає', text: 'Клієнти шукають вас в інтернеті, але знаходять лише соцмережі? Зробимо сайт, де все про вас зібрано в одному місці.' },
          { title: 'Сайт застарів', text: 'Сайт виглядає старим, незручний з телефону або його важко оновлювати? Зробимо новий на основі того, що вже працює.' },
          { title: 'Новий продукт чи послуга', text: 'Запускаєте щось нове? Зробимо лендинг, який коротко пояснить, що це і як замовити.' },
        ],
      },
      projects: {
        title: 'Зрозуміло з першого екрана.',
        lead: 'Сайти, де людина швидко розуміє, що ви пропонуєте, і легко робить наступний крок.',
        clientGroup: 'Клієнтські проєкти',
        ownGroup: 'Інші проєкти',
        feature: {
          what: 'Платформа datixxia: за даними публічних тендерів рахує прибуток будь-якої галузі в будь-якому регіоні.',
          did: 'UX-дослідження, дизайн вебсервісу (NDA), сайт, брендинг',
          industry: 'Фінанси й аналітика',
        },
        cards: [
          { meta: 'Lifestyle · Сайт', text: 'Особистий сайт про автомобілі, годинники, яхти й подорожі.' },
          { meta: 'Авто й off-road · Інтернет-магазин', text: 'Магазин запчастин і спорядження для позашляховиків.' },
        ],
      },
      stages: {
        title: 'Від брифу до запуску',
        steps: [
          { title: 'Знайомство', text: 'Розпитуємо про бізнес, клієнтів і цілі сайту. Дивимося конкурентів і приклади, які вам подобаються.', result: 'Бриф і план сайту.' },
          { title: 'Структура', text: 'Визначаємо сторінки й порядок блоків. Продумуємо, куди людина натисне, щоб зв’язатися з вами.', result: 'Карта сторінок і схеми блоків.' },
          { title: 'Тексти', text: 'Пишемо прості тексти про ваші послуги або редагуємо ваші.', result: 'Тексти для всіх сторінок.' },
          { title: 'Дизайн', text: 'Оформлюємо сторінки у стилі вашого бренду для комп’ютера й телефона.', result: 'Макети всіх сторінок у Figma.' },
          { title: 'Розробка', text: 'Верстаємо сайт, підключаємо форми, аналітику й домен. Перевіряємо на різних пристроях.', result: 'Робочий сайт на тестовій адресі.' },
          { title: 'Запуск', text: 'Публікуємо сайт і показуємо, як самим змінювати тексти й фото.', result: 'Сайт онлайн і коротка інструкція.' },
        ],
      },
      pricing: {
        lead: 'Вартість залежить від кількості сторінок, мов і того, хто пише тексти. Нижче показано, що входить у стартову ціну кожної послуги.',
        plans: [
          {
            title: 'Лендинг',
            for: 'Одна сторінка, щоб розповісти про послугу, подію чи новий продукт.',
            price: eur('1 900'),
            items: ['Одна сторінка з 6–8 блоками', 'Дизайн для комп’ютера й телефона', 'Форма заявки', 'Розробка й підключення домену', 'Базове налаштування для пошуку в Google', '3 раунди правок'],
            action: 'Обговорити лендинг',
          },
          {
            title: 'Сайт-візитівка',
            for: 'Для невеликого бізнесу: послуги, роботи, про вас і контакти.',
            price: eur('3 800'),
            items: ['До 5 сторінок', 'Дизайн для комп’ютера й телефона', 'Форма заявки й карта', 'Розробка, домен і аналітика', 'Інструкція, як оновлювати сайт самим', '3 раунди правок на кожному етапі'],
            action: 'Обговорити сайт-візитівку',
          },
          {
            title: 'Корпоративний сайт',
            for: 'Для компаній з кількома напрямами, командою й новинами.',
            price: eur('6 350'),
            items: ['До 10 сторінок', 'Структура й сценарії для різних клієнтів', 'Дизайн для комп’ютера й телефона', 'Блог або розділ новин', 'Розробка, домен і аналітика', '3 раунди правок на кожному етапі'],
            action: 'Обговорити сайт',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Додаткові сторінки, мови й тексти оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Потрібен інтернет-магазин?',
          text: 'Для продажу товарів онлайн у нас є окрема послуга: каталог, кошик, оплата й доставка.',
          action: 'Інтернет-магазини',
        },
      },
      faq: {
        title: 'Питання про сайти',
        items: [
          { q: 'Чи зможу я сам змінювати сайт?', a: 'Так. Після запуску показуємо, як змінювати тексти, фото й додавати сторінки. Програмувати для цього не потрібно.' },
          { q: 'На якій платформі ви робите сайти?', a: 'Обираємо платформу під завдання: щоб сайт швидко працював і вам було зручно його оновлювати. Що саме підійде, пояснюємо після знайомства з проєктом.' },
          { q: 'Що потрібно для початку роботи?', a: 'Розкажіть про свій бізнес, клієнтів і те, що має робити сайт. Якщо є логотип, фото, тексти чи приклади сайтів, які вам подобаються, надішліть їх. Якщо немає – почнемо з розмови.' },
          { q: 'Чи можна замовити лише дизайн?', a: 'Так. Можемо зробити макети сайту у Figma, а розробку ви доручите своїй команді. Обсяг і вартість узгоджуємо окремо.' },
          { q: 'Хто пише тексти для сайту?', a: 'Можемо написати тексти самі за матеріалами й розмовою з вами або відредагувати ваші. Що саме входить у ціну, вказано в картці кожної послуги.' },
          { q: 'Скільки часу займає створення сайту?', a: 'Це залежить від кількості сторінок, мов і того, хто готує тексти. Після брифу ми визначаємо етапи й узгоджуємо терміни.' },
          { q: 'Чи допомагаєте з доменом і хостингом?', a: 'Так. Допомагаємо обрати й підключити домен і хостинг, а також налаштувати пошту на вашому домені.' },
        ],
      },
      cta: ['Маєте ідею сайту чи старий сайт, який час оновити?', 'Розкажіть про нього, і ми підкажемо, з чого почати.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Sites web clés en main\u00A0: landing pages, sites vitrines, sites d’entreprise – Lindigo Design Studio' },
      hero: {
        crumb: 'Sites web clés en main',
        titleMain: 'Sites web',
        titleSub: 'clés en main',
        counter: 'Sites vitrines · Landing pages · Portfolios', // TODO relecture FR
        lead: 'Nous créons votre site de la structure à la mise en ligne\u00A0: design, textes, développement et nom de domaine. Vous recevez un site prêt à l’emploi, facile à mettre à jour vous-même.',
        tags: ['Landing pages', 'Sites vitrines', 'Sites d’entreprise', 'Rédaction', 'Développement'],
      },
      audience: {
        title: `Quand avez-⁠vous besoin d’un site`,
        lead: 'Inutile de savoir comment fonctionne un site. Il suffit de nous parler de votre activité et de vos clients.',
        items: [
          { title: 'Vous n’avez pas encore de site', text: `Vos clients vous cherchent en ligne mais ne trouvent que vos réseaux sociaux${NBSP}? Nous créons un site qui rassemble tout sur vous au même endroit.` },
          { title: 'Votre site a vieilli', text: `Votre site paraît daté, s’affiche mal sur mobile ou est difficile à mettre à jour${NBSP}? Nous en créons un nouveau en gardant ce qui fonctionne déjà.` },
          { title: 'Un nouveau produit ou service', text: `Vous lancez quelque chose de nouveau${NBSP}? Nous créons une landing page qui explique en quelques mots de quoi il s’agit et comment commander.` },
        ],
      },
      projects: {
        title: 'Clair dès le premier écran.',
        lead: 'Des sites où l’on comprend vite ce que vous proposez et où il est facile de passer à l’étape suivante.',
        clientGroup: 'Projets clients',
        ownGroup: 'Autres projets',
        feature: {
          what: 'La plateforme Datixxia utilise les données des appels d’offres publics pour calculer la rentabilité de n’importe quel secteur d’activité, dans n’importe quelle région.',
          did: 'Recherche UX, design d’application web (NDA), site web, identité de marque',
          industry: 'Finance et analyse',
        },
        cards: [
          { meta: 'Lifestyle · Site web', text: 'Un site personnel consacré aux voitures, aux montres, aux yachts et aux voyages.' },
          { meta: 'Auto et tout-terrain · Boutique en ligne', text: 'Une boutique de pièces et d’équipements pour véhicules tout-terrain.' },
        ],
      },
      stages: {
        title: 'Du brief à la mise en ligne',
        steps: [
          { title: 'Découverte', text: 'Nous vous interrogeons sur votre activité, vos clients et les objectifs du site. Nous étudions vos concurrents et les exemples que vous aimez.', result: 'Brief et plan du site.' },
          { title: 'Structure', text: 'Nous définissons les pages et l’ordre des blocs. Nous pensons au parcours qui mène le visiteur à vous contacter.', result: 'Arborescence et schémas des blocs.' },
          { title: 'Textes', text: 'Nous rédigeons des textes simples sur vos services ou retravaillons les vôtres.', result: 'Les textes de toutes les pages.' },
          { title: 'Design', text: 'Nous habillons les pages aux couleurs de votre marque, pour ordinateur et mobile.', result: 'Maquettes de toutes les pages dans Figma.' },
          { title: 'Développement', text: 'Nous intégrons le site, connectons les formulaires, les statistiques et le nom de domaine. Nous testons sur différents appareils.', result: 'Site fonctionnel sur une adresse de test.' },
          { title: 'Mise en ligne', text: 'Nous publions le site et vous montrons comment modifier vous-même les textes et les photos.', result: 'Site en ligne et petit guide d’utilisation.' },
        ],
      },
      pricing: {
        lead: 'Le tarif dépend du nombre de pages, de langues et de qui rédige les textes. Voici ce qui est inclus dans le prix de départ de chaque prestation.',
        plans: [
          {
            title: 'Landing page',
            for: 'Une seule page pour présenter un service, un événement ou un nouveau produit.',
            price: eur('1 900'),
            items: [`Une page de 6 à 8${NBSP}blocs`, 'Design pour ordinateur et mobile', 'Formulaire de contact', 'Développement et connexion du nom de domaine', 'Référencement de base sur Google', `3${NBSP}séries de modifications`],
            action: 'Discuter d’une landing page',
          },
          {
            title: 'Site vitrine',
            for: 'Pour les petites entreprises\u00A0: services, réalisations, présentation et contacts.',
            price: eur('3 800'),
            items: [`Jusqu’à 5${NBSP}pages`, 'Design pour ordinateur et mobile', 'Formulaire de contact et carte', 'Développement, nom de domaine et statistiques', 'Guide pour mettre à jour le site vous-même', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’un site vitrine',
          },
          {
            title: 'Site d’entreprise',
            for: 'Pour les entreprises avec plusieurs activités, une équipe et des actualités.',
            price: eur('6 350'),
            items: [`Jusqu’à 10${NBSP}pages`, 'Structure et parcours pour différents clients', 'Design pour ordinateur et mobile', 'Blog ou rubrique actualités', 'Développement, nom de domaine et statistiques', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’un site',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les pages, langues et textes supplémentaires font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: `Besoin d’une boutique en ligne${NBSP}?`,
          text: 'Pour vendre vos produits en ligne, nous proposons une prestation distincte\u00A0: catalogue, panier, paiement et livraison.',
          action: 'Boutiques en ligne',
        },
      },
      faq: {
        title: 'Questions sur les sites web',
        items: [
          { q: `Pourrai-je modifier le site moi-même${NBSP}?`, a: 'Oui. Après la mise en ligne, nous vous montrons comment modifier les textes et les photos et ajouter des pages. Aucune compétence en programmation n’est nécessaire.' },
          { q: `Sur quelle plateforme créez-vous les sites${NBSP}?`, a: 'Nous choisissons la plateforme selon le projet\u00A0: un site rapide et facile à mettre à jour pour vous. Nous vous expliquons notre choix après avoir découvert votre projet.' },
          { q: `De quoi avez-vous besoin pour commencer${NBSP}?`, a: 'Parlez-nous de votre activité, de vos clients et de ce que le site doit accomplir. Si vous avez un logo, des photos, des textes ou des exemples de sites que vous aimez, envoyez-les-nous. Sinon, nous commencerons par en discuter.' },
          { q: `Peut-on commander uniquement le design${NBSP}?`, a: 'Oui. Nous pouvons réaliser les maquettes du site dans Figma, et votre équipe se charge du développement. Le périmètre et le prix sont convenus séparément.' },
          { q: `Qui rédige les textes du site${NBSP}?`, a: 'Nous pouvons rédiger les textes à partir de vos documents et d’un échange avec vous, ou retravailler les vôtres. Ce qui est inclus dans le prix est indiqué dans la carte de chaque prestation.' },
          { q: `Combien de temps faut-il pour créer un site${NBSP}?`, a: 'Cela dépend du nombre de pages, de langues et de qui prépare les textes. Après le brief, nous définissons les étapes et convenons des délais.' },
          { q: `Aidez-vous pour le nom de domaine et l’hébergement${NBSP}?`, a: 'Oui. Nous vous aidons à choisir et à connecter le nom de domaine et l’hébergement, ainsi qu’à configurer une adresse e-mail à votre nom de domaine.' },
        ],
      },
      cta: [`Vous avez une idée de site ou un site existant à moderniser${NBSP}?`, 'Parlez-nous-en, et nous vous aiderons à déterminer par où commencer.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Turnkey Websites: Landing Pages, Business and Corporate Sites – Lindigo Design Studio' },
      hero: {
        crumb: 'Turnkey websites',
        titleMain: 'Websites',
        titleSub: 'turnkey',
        counter: 'Corporate websites · Landing pages · Portfolios', // TODO proofread EN
        lead: 'We build your website from structure to launch: design, copy, development and domain. You get a finished site that’s easy to update yourself.',
        tags: ['Landing pages', 'Business websites', 'Corporate websites', 'Copywriting', 'Development'],
      },
      audience: {
        title: 'When you need a website',
        lead: 'You don’t need to know how websites work. Just tell us about your business and your clients.',
        items: [
          { title: 'No website yet', text: 'Clients look for you online but only find your social media? We’ll build a site that brings everything about you together in one place.' },
          { title: 'Your site is outdated', text: 'Your site looks dated, is awkward on a phone or hard to update? We’ll build a new one based on what already works.' },
          { title: 'A new product or service', text: 'Launching something new? We’ll make a landing page that briefly explains what it is and how to order.' },
        ],
      },
      projects: {
        title: 'Clear from the first screen.',
        lead: 'Websites where people quickly understand what you offer and easily take the next step.',
        clientGroup: 'Client projects',
        ownGroup: 'Other projects',
        feature: {
          what: 'The Datixxia platform uses public tender data to calculate the profitability of any industry in any region.',
          did: 'UX research, web app design (NDA), website, branding',
          industry: 'Finance & Analytics',
        },
        cards: [
          { meta: 'Lifestyle · Website', text: 'A personal website about cars, watches, yachts and travel.' },
          { meta: 'Auto & off-road · Online shop', text: 'A shop for off-road vehicle parts and gear.' },
        ],
      },
      stages: {
        title: 'From brief to launch',
        steps: [
          { title: 'Discovery', text: 'We ask about your business, clients and goals for the site. We look at competitors and examples you like.', result: 'Brief and site plan.' },
          { title: 'Structure', text: 'We define the pages and the order of sections. We plan where people will click to get in touch with you.', result: 'Sitemap and section wireframes.' },
          { title: 'Copy', text: 'We write clear copy about your services or edit yours.', result: 'Copy for every page.' },
          { title: 'Design', text: 'We design the pages in your brand style for desktop and mobile.', result: 'Mockups of every page in Figma.' },
          { title: 'Development', text: 'We build the site and connect forms, analytics and the domain. We test it on different devices.', result: 'A working site on a test address.' },
          { title: 'Launch', text: 'We publish the site and show you how to change text and photos yourself.', result: 'The site online and a short guide.' },
        ],
      },
      pricing: {
        lead: 'The price depends on the number of pages and languages, and on who writes the copy. Below is what’s included in the starting price of each service.',
        plans: [
          {
            title: 'Landing page',
            for: 'One page to present a service, an event or a new product.',
            price: eur('1 900'),
            items: ['One page with 6–8 sections', 'Design for desktop and mobile', 'Contact form', 'Development and domain setup', 'Basic setup for Google search', '3 rounds of revisions'],
            action: 'Discuss a Landing Page',
          },
          {
            title: 'Business website',
            for: 'For small businesses: services, work, about you and contacts.',
            price: eur('3 800'),
            items: ['Up to 5 pages', 'Design for desktop and mobile', 'Contact form and map', 'Development, domain and analytics', 'A guide to updating the site yourself', '3 rounds of revisions at each stage'],
            action: 'Discuss a Business Website',
          },
          {
            title: 'Corporate website',
            for: 'For companies with several lines of business, a team and news.',
            price: eur('6 350'),
            items: ['Up to 10 pages', 'Structure and user flows for different clients', 'Design for desktop and mobile', 'Blog or news section', 'Development, domain and analytics', '3 rounds of revisions at each stage'],
            action: 'Discuss a Website',
          },
        ],
        note: 'The starting price covers the work listed on each card. Extra pages, languages and copy are quoted separately and agreed before work begins.',
        banner: {
          title: 'Need an online shop?',
          text: 'For selling products online we have a separate service: catalogue, cart, payment and delivery.',
          action: 'Online shops',
        },
      },
      faq: {
        title: 'Questions about websites',
        items: [
          { q: 'Can I update the site myself?', a: 'Yes. After launch we show you how to change text and photos and add pages. No coding needed.' },
          { q: 'Which platform do you build websites on?', a: 'We choose the platform for the job: a fast site that’s easy for you to update. We explain what will work best once we know your project.' },
          { q: 'What do you need to get started?', a: 'Tell us about your business, your clients and what the site should do. If you have a logo, photos, copy or examples of sites you like, send them over. If not, we’ll start with a conversation.' },
          { q: 'Can I order the design only?', a: 'Yes. We can design the site in Figma and your team can handle development. Scope and price are agreed separately.' },
          { q: 'Who writes the copy?', a: 'We can write it based on your materials and a conversation with you, or edit yours. What’s included in the price is listed on each service card.' },
          { q: 'How long does it take to build a website?', a: 'It depends on the number of pages and languages, and on who prepares the copy. After the brief we define the stages and agree on the timeline.' },
          { q: 'Do you help with the domain and hosting?', a: 'Yes. We help you choose and connect a domain and hosting, and set up email on your domain.' },
        ],
      },
      cta: ['Have an idea for a website, or an old one that needs a refresh?', 'Tell us about it and we’ll help you decide where to start.'],
    },
  },

  // ---------------------------------------------------------------- Інтернет-магазини
  shops: {
    uk: {
      meta: { title: 'Інтернет-магазини на Shopify і власному коді – Lindigo Design Studio' },
      hero: {
        crumb: 'Інтернет-магазини',
        titleMain: 'Інтернет-',
        titleSub: 'магазини',
        counter: 'Онлайн-магазини · Каталоги товарів · Редизайн',
        lead: 'Робимо магазини, де покупець легко знаходить товар, кладе його в кошик і оплачує без зайвих кроків. Працюємо з Shopify або власним кодом.',
        tags: ['Каталог', 'Кошик', 'Оплата', 'Доставка', 'Shopify'],
      },
      audience: {
        title: 'Коли потрібен магазин',
        lead: 'Не потрібно знати, як працюють онлайн-магазини. Достатньо розповісти, що й кому ви продаєте.',
        items: [
          { title: 'Продаєте лише офлайн', text: 'Товар є, а онлайн-продажів немає? Зробимо магазин, де клієнти можуть замовити будь-коли.' },
          { title: 'Магазин незручний', text: 'Покупці кидають кошик або не знаходять товар? Перевіримо, де вони зупиняються, і спростимо шлях до оплати.' },
          { title: 'Продаєте через соцмережі', text: 'Замовлення в особистих повідомленнях забирають багато часу? Зберемо каталог, кошик і оплату в одному місці.' },
        ],
      },
      projects: {
        title: 'Від каталогу до оплати.',
        lead: 'Магазини, де покупець швидко знаходить товар і без зайвих кроків оформлює замовлення.',
        clientGroup: 'Клієнтські проєкти',
        ownGroup: 'Інші проєкти',
        feature: {
          what: 'Магазин шин, запчастин і спорядження для позашляховиків, мотоциклів і 4×4.',
          did: 'Дизайн інтернет-магазину: каталог, підбір за авто, кошик',
          industry: 'Авто й off-road',
        },
        cards: [
          { meta: 'E-commerce · Застосунок', text: 'Маркетплейс вражень з AI-компаньйоном Atlas.' },
          { meta: 'Освіта й культура · Застосунок', text: 'Купити, читати й слухати книги в одному застосунку.' },
        ],
      },
      stages: {
        title: 'Від каталогу до першого замовлення',
        steps: [
          { title: 'Знайомство', text: 'Розпитуємо про товари, покупців і доставку. Дивимося, як продають конкуренти.', result: 'План магазину.' },
          { title: 'Каталог', text: 'Продумуємо категорії, фільтри й картку товару, щоб покупець швидко знайшов потрібне.', result: 'Структура каталогу й схеми сторінок.' },
          { title: 'Кошик і оплата', text: 'Спрощуємо оформлення замовлення: менше полів, зрозуміла доставка й оплата.', result: 'Сценарій покупки від кошика до оплати.' },
          { title: 'Дизайн', text: 'Оформлюємо магазин у стилі вашого бренду для комп’ютера й телефона.', result: 'Макети ключових сторінок у Figma.' },
          { title: 'Розробка', text: 'Налаштовуємо магазин, підключаємо оплату й доставку, додаємо товари.', result: 'Робочий магазин на тестовій адресі.' },
          { title: 'Запуск', text: 'Публікуємо магазин і показуємо, як додавати товари й обробляти замовлення.', result: 'Магазин онлайн і коротка інструкція.' },
        ],
      },
      pricing: {
        lead: 'Вартість залежить від платформи, кількості товарів і мов. Нижче показано, що входить у стартову ціну кожної послуги.',
        plans: [
          {
            title: 'Магазин на Shopify',
            for: 'Щоб швидко почати продавати онлайн на перевіреній платформі.',
            price: eur('5 100'),
            items: ['До 50 товарів', 'Каталог, фільтри й картка товару', 'Кошик, оплата й доставка', 'Дизайн для комп’ютера й телефона', 'Інструкція, як додавати товари', '3 раунди правок'],
            action: 'Обговорити Shopify',
          },
          {
            title: 'Магазин на власному коді',
            for: 'Для особливих вимог: нестандартний каталог, інтеграції, власна логіка.',
            price: eur('8 900'),
            items: ['Каталог і фільтри під ваші товари', 'Кошик, оплата й доставка', 'Особистий кабінет покупця', 'Дизайн для комп’ютера й телефона', 'Розробка й підключення домену', '3 раунди правок на кожному етапі'],
            action: 'Обговорити магазин',
          },
          {
            title: 'Фото товарів',
            for: 'Додаткова послуга: однакові світлини для всього каталогу.',
            price: eur('650'),
            items: ['Зйомка пів дня', 'Товари на однаковому фоні', 'Обробка й кадрування для сайту', 'Розміри для каталогу й соцмереж', 'Відбір найкращих кадрів', 'Файли для сайту й друку'],
            action: 'Обговорити зйомку',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Більше товарів, мови й перенесення зі старого магазину оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Потрібен звичайний сайт?',
          text: 'Якщо продавати онлайн не плануєте, у нас є окрема послуга: лендинг, сайт-візитівка чи корпоративний сайт.',
          action: 'Сайти під ключ',
        },
      },
      faq: {
        title: 'Питання про магазини',
        items: [
          { q: 'Shopify чи власний код: що обрати?', a: 'Shopify підходить більшості магазинів: його швидше запустити й легко оновлювати самим. Власний код потрібен, якщо у вас особливий каталог або складні інтеграції.' },
          { q: 'Чи можна перенести товари зі старого магазину?', a: 'Так. Переносимо товари, категорії й фото зі старого магазину або таблиці. Обсяг перенесення оцінюємо окремо до початку роботи.' },
          { q: 'Хто додає товари в магазин?', a: 'Перші товари додаємо ми, а далі показуємо, як робити це самим. Якщо товарів багато, можемо завантажити їх з таблиці.' },
          { q: 'Які способи оплати можна підключити?', a: 'Банківські картки, Apple Pay і Google Pay, PayPal та інші сервіси, які підтримує обрана платформа. Підбираємо їх під вашу країну й покупців.' },
          { q: 'Чи можна продавати в інші країни?', a: 'Так. Налаштовуємо кілька мов, валют і правила доставки для різних країн. Додаткові мови оцінюємо окремо.' },
          { q: 'Скільки часу займає створення магазину?', a: 'Це залежить від платформи, кількості товарів і потрібних інтеграцій. Після брифу ми визначаємо етапи й узгоджуємо терміни.' },
          { q: 'Чи допомагаєте після запуску?', a: 'Так. Відповідаємо на питання, допомагаємо з новими розділами й змінами. Обсяг підтримки узгоджуємо окремо.' },
        ],
      },
      cta: ['Продаєте товари або тільки плануєте?', 'Розкажіть про них, і ми підкажемо, з чого почати.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Boutiques en ligne sur Shopify ou sur mesure – Lindigo Design Studio' },
      hero: {
        crumb: 'Boutiques en ligne',
        titleMain: 'Boutiques',
        titleSub: 'en ligne',
        counter: 'Boutiques en ligne · Catalogues produits · Refonte', // TODO relecture FR
        lead: 'Nous créons des boutiques où l’acheteur trouve facilement un produit, l’ajoute au panier et paie sans étapes inutiles. Nous travaillons avec Shopify ou en code sur mesure.',
        tags: ['Catalogue', 'Panier', 'Paiement', 'Livraison', 'Shopify'],
      },
      audience: {
        title: `Quand avez-⁠vous besoin d’une boutique`,
        lead: 'Inutile de savoir comment fonctionne une boutique en ligne. Il suffit de nous dire ce que vous vendez et à qui.',
        items: [
          { title: 'Vous vendez seulement en magasin', text: `Vous avez des produits, mais aucune vente en ligne${NBSP}? Nous créons une boutique où vos clients peuvent commander à tout moment.` },
          { title: 'Votre boutique est peu pratique', text: `Vos acheteurs abandonnent leur panier ou ne trouvent pas les produits${NBSP}? Nous repérons où ils s’arrêtent et simplifions le chemin jusqu’au paiement.` },
          { title: 'Vous vendez sur les réseaux sociaux', text: `Les commandes en messages privés vous prennent trop de temps${NBSP}? Nous réunissons catalogue, panier et paiement au même endroit.` },
        ],
      },
      projects: {
        title: 'Du catalogue au paiement.',
        lead: 'Des boutiques où l’acheteur trouve vite un produit et passe commande sans étapes inutiles.',
        clientGroup: 'Projets clients',
        ownGroup: 'Autres projets',
        feature: {
          what: 'Une boutique de pneus, de pièces et d’équipements pour tout-terrain, motos et 4×4.',
          did: 'Design de la boutique en ligne\u00A0: catalogue, recherche par véhicule, panier',
          industry: 'Auto et tout-terrain',
        },
        cards: [
          { meta: 'E-commerce · Application mobile', text: 'Une marketplace d’expériences avec Atlas, un compagnon IA.' },
          { meta: 'Éducation et culture · Application mobile', text: 'Acheter, lire et écouter des livres dans une seule application.' },
        ],
      },
      stages: {
        title: 'Du catalogue à la première commande',
        steps: [
          { title: 'Découverte', text: 'Nous vous interrogeons sur vos produits, vos acheteurs et la livraison. Nous regardons comment vendent vos concurrents.', result: 'Plan de la boutique.' },
          { title: 'Catalogue', text: 'Nous concevons les catégories, les filtres et la fiche produit pour que l’acheteur trouve vite ce qu’il cherche.', result: 'Structure du catalogue et schémas des pages.' },
          { title: 'Panier et paiement', text: 'Nous simplifions la commande\u00A0: moins de champs, une livraison et un paiement clairs.', result: 'Parcours d’achat du panier au paiement.' },
          { title: 'Design', text: 'Nous habillons la boutique aux couleurs de votre marque, pour ordinateur et mobile.', result: 'Maquettes des pages clés dans Figma.' },
          { title: 'Développement', text: 'Nous configurons la boutique, connectons le paiement et la livraison, ajoutons les produits.', result: 'Boutique fonctionnelle sur une adresse de test.' },
          { title: 'Mise en ligne', text: 'Nous publions la boutique et vous montrons comment ajouter des produits et traiter les commandes.', result: 'Boutique en ligne et petit guide d’utilisation.' },
        ],
      },
      pricing: {
        lead: 'Le tarif dépend de la plateforme, du nombre de produits et de langues. Voici ce qui est inclus dans le prix de départ de chaque prestation.',
        plans: [
          {
            title: 'Boutique Shopify',
            for: 'Pour commencer rapidement à vendre en ligne sur une plateforme éprouvée.',
            price: eur('5 100'),
            items: [`Jusqu’à 50${NBSP}produits`, 'Catalogue, filtres et fiche produit', 'Panier, paiement et livraison', 'Design pour ordinateur et mobile', 'Guide pour ajouter des produits', `3${NBSP}séries de modifications`],
            action: 'Discuter d’une boutique Shopify',
          },
          {
            title: 'Boutique sur mesure',
            for: 'Pour des besoins particuliers\u00A0: catalogue atypique, intégrations, logique spécifique.',
            price: eur('8 900'),
            items: ['Catalogue et filtres adaptés à vos produits', 'Panier, paiement et livraison', 'Espace client', 'Design pour ordinateur et mobile', 'Développement et connexion du nom de domaine', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’une boutique',
          },
          {
            title: 'Photos produits',
            for: 'Prestation complémentaire\u00A0: des photos homogènes pour tout le catalogue.',
            price: eur('650'),
            items: ['Une demi-journée de prise de vue', 'Produits sur un fond identique', 'Retouche et recadrage pour le site', 'Formats pour le catalogue et les réseaux sociaux', 'Sélection des meilleures images', 'Fichiers pour le web et l’impression'],
            action: 'Discuter d’une séance photo',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les produits supplémentaires, les langues et la reprise d’une ancienne boutique font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: `Besoin d’un site classique${NBSP}?`,
          text: 'Si vous ne prévoyez pas de vendre en ligne, nous proposons une prestation distincte\u00A0: landing page, site vitrine ou site d’entreprise.',
          action: 'Sites web clés en main',
        },
      },
      faq: {
        title: 'Questions sur les boutiques',
        items: [
          { q: `Shopify ou code sur mesure\u00A0: que choisir${NBSP}?`, a: 'Shopify convient à la plupart des boutiques\u00A0: il se lance plus vite et se met facilement à jour soi-même. Le code sur mesure est utile si votre catalogue est particulier ou si vous avez des intégrations complexes.' },
          { q: `Peut-on reprendre les produits d’une ancienne boutique${NBSP}?`, a: 'Oui. Nous reprenons les produits, les catégories et les photos depuis votre ancienne boutique ou un tableur. Le volume est estimé séparément avant le début des travaux.' },
          { q: `Qui ajoute les produits à la boutique${NBSP}?`, a: 'Nous ajoutons les premiers produits, puis nous vous montrons comment le faire vous-même. Si vous en avez beaucoup, nous pouvons les importer depuis un tableur.' },
          { q: `Quels moyens de paiement peut-on proposer${NBSP}?`, a: 'Cartes bancaires, Apple Pay et Google Pay, PayPal et d’autres services pris en charge par la plateforme choisie. Nous les sélectionnons selon votre pays et vos clients.' },
          { q: `Peut-on vendre à l’étranger${NBSP}?`, a: 'Oui. Nous configurons plusieurs langues, devises et règles de livraison selon les pays. Les langues supplémentaires font l’objet d’un devis distinct.' },
          { q: `Combien de temps faut-il pour créer une boutique${NBSP}?`, a: 'Cela dépend de la plateforme, du nombre de produits et des intégrations nécessaires. Après le brief, nous définissons les étapes et convenons des délais.' },
          { q: `Nous accompagnez-vous après la mise en ligne${NBSP}?`, a: 'Oui. Nous répondons à vos questions et vous aidons pour les nouvelles rubriques et les modifications. Le périmètre de l’accompagnement est convenu séparément.' },
        ],
      },
      cta: [`Vous vendez des produits ou vous prévoyez de le faire${NBSP}?`, 'Parlez-nous-en, et nous vous aiderons à déterminer par où commencer.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Online Shops on Shopify or Custom Code – Lindigo Design Studio' },
      hero: {
        crumb: 'Online shops',
        titleMain: 'Online',
        titleSub: 'shops',
        counter: 'Online stores · Product catalogs · Redesign', // TODO proofread EN
        lead: 'We build shops where buyers easily find a product, add it to the cart and pay without extra steps. We work with Shopify or custom code.',
        tags: ['Catalogue', 'Cart', 'Payment', 'Delivery', 'Shopify'],
      },
      audience: {
        title: 'When you need a shop',
        lead: 'You don’t need to know how online shops work. Just tell us what you sell and to whom.',
        items: [
          { title: 'You only sell offline', text: 'You have products but no online sales? We’ll build a shop where clients can order any time.' },
          { title: 'Your shop is awkward', text: 'Buyers abandon the cart or can’t find products? We’ll find where they get stuck and simplify the path to payment.' },
          { title: 'You sell through social media', text: 'Orders in direct messages take up too much time? We’ll bring the catalogue, cart and payment together in one place.' },
        ],
      },
      projects: {
        title: 'From catalogue to checkout.',
        lead: 'Shops where buyers quickly find a product and place an order without extra steps.',
        clientGroup: 'Client projects',
        ownGroup: 'Other projects',
        feature: {
          what: 'A shop for tyres, parts and gear for off-road vehicles, motorbikes and 4×4s.',
          did: 'Online shop design: catalogue, search by vehicle, cart',
          industry: 'Auto & off-road',
        },
        cards: [
          { meta: 'E-commerce · Mobile app', text: 'An experience marketplace with Atlas, an AI companion.' },
          { meta: 'Education & culture · Mobile app', text: 'Buy, read and listen to books in one app.' },
        ],
      },
      stages: {
        title: 'From catalogue to first order',
        steps: [
          { title: 'Discovery', text: 'We ask about your products, buyers and delivery. We look at how competitors sell.', result: 'Shop plan.' },
          { title: 'Catalogue', text: 'We plan categories, filters and the product page so buyers quickly find what they need.', result: 'Catalogue structure and page wireframes.' },
          { title: 'Cart and payment', text: 'We simplify checkout: fewer fields, clear delivery and payment.', result: 'Purchase flow from cart to payment.' },
          { title: 'Design', text: 'We design the shop in your brand style for desktop and mobile.', result: 'Mockups of key pages in Figma.' },
          { title: 'Development', text: 'We set up the shop, connect payment and delivery and add the products.', result: 'A working shop on a test address.' },
          { title: 'Launch', text: 'We publish the shop and show you how to add products and handle orders.', result: 'The shop online and a short guide.' },
        ],
      },
      pricing: {
        lead: 'The price depends on the platform and the number of products and languages. Below is what’s included in the starting price of each service.',
        plans: [
          {
            title: 'Shopify store',
            for: 'To start selling online quickly on a proven platform.',
            price: eur('5 100'),
            items: ['Up to 50 products', 'Catalogue, filters and product page', 'Cart, payment and delivery', 'Design for desktop and mobile', 'A guide to adding products', '3 rounds of revisions'],
            action: 'Discuss a Shopify Store',
          },
          {
            title: 'Custom-built shop',
            for: 'For special requirements: an unusual catalogue, integrations, custom logic.',
            price: eur('8 900'),
            items: ['Catalogue and filters built around your products', 'Cart, payment and delivery', 'Customer account', 'Design for desktop and mobile', 'Development and domain setup', '3 rounds of revisions at each stage'],
            action: 'Discuss a Shop',
          },
          {
            title: 'Product photos',
            for: 'An add-on service: consistent photos for the whole catalogue.',
            price: eur('650'),
            items: ['Half-day shoot', 'Products on the same background', 'Retouching and cropping for the site', 'Sizes for the catalogue and social media', 'Selection of the best shots', 'Files for web and print'],
            action: 'Discuss a Shoot',
          },
        ],
        note: 'The starting price covers the work listed on each card. Extra products, languages and migration from an old shop are quoted separately and agreed before work begins.',
        banner: {
          title: 'Need a regular website?',
          text: 'If you don’t plan to sell online, we have a separate service: a landing page, business website or corporate website.',
          action: 'Turnkey websites',
        },
      },
      faq: {
        title: 'Questions about online shops',
        items: [
          { q: 'Shopify or custom code: which to choose?', a: 'Shopify suits most shops: it’s quicker to launch and easy to update yourself. Custom code is needed if you have a special catalogue or complex integrations.' },
          { q: 'Can you move products from my old shop?', a: 'Yes. We move products, categories and photos from your old shop or a spreadsheet. The scope of the migration is estimated separately before work begins.' },
          { q: 'Who adds products to the shop?', a: 'We add the first products, then show you how to do it yourself. If you have many products, we can import them from a spreadsheet.' },
          { q: 'Which payment methods can be connected?', a: 'Bank cards, Apple Pay and Google Pay, PayPal and other services supported by the chosen platform. We pick them to suit your country and buyers.' },
          { q: 'Can I sell to other countries?', a: 'Yes. We set up several languages, currencies and delivery rules for different countries. Extra languages are quoted separately.' },
          { q: 'How long does it take to build a shop?', a: 'It depends on the platform, the number of products and the integrations needed. After the brief we define the stages and agree on the timeline.' },
          { q: 'Do you help after launch?', a: 'Yes. We answer questions and help with new sections and changes. The scope of support is agreed separately.' },
        ],
      },
      cta: ['Selling products, or just planning to?', 'Tell us about them and we’ll help you decide where to start.'],
    },
  },

  // ---------------------------------------------------------------- Брендинг і логотипи
  branding: {
    uk: {
      meta: { title: 'Брендинг і логотипи: логобук, фірмовий стиль, брендбук – Lindigo Design Studio' },
      hero: {
        crumb: 'Брендинг і логотипи',
        titleMain: 'Брендинг',
        titleSub: 'і логотипи',
        counter: 'Логотип · Стиль · Логобук',
        lead: 'Створюємо логотип і правила, як ним користуватися. Ваш бренд виглядає однаково на вивісці, упаковці, сайті та в соцмережах.',
        tags: ['Логотипи', 'Логобуки', 'Фірмовий стиль', 'Брендбуки', 'Пакування'],
      },
      audience: {
        title: 'Коли потрібен брендинг',
        lead: 'Не потрібно знати, що таке айдентика. Достатньо розповісти про свій бізнес і людей, для яких він працює.',
        items: [
          { title: 'Новий бізнес', text: 'Відкриваєте крамницю, кафе чи студію? Створимо логотип і стиль, щоб вас запам’ятали з першої зустрічі.' },
          { title: 'Ребрендинг', text: 'Логотип застарів або не схожий на те, ким ви стали? Оновимо його, зберігши те, що клієнти вже знають.' },
          { title: 'Логотип є, правил немає', text: 'Кожен підрядник використовує логотип по-своєму? Зберемо логобук з правилами, кольорами й шрифтами.' },
        ],
      },
      projects: {
        title: 'Від логотипа до логобука.',
        lead: 'Логотипи й айдентика, які однаково впевнено виглядають на будь-якому носії.',
        clientGroup: 'Клієнтські проєкти',
        ownGroup: 'Інші проєкти',
        feature: {
          what: 'Платформа datixxia: за даними публічних тендерів рахує прибуток будь-якої галузі в будь-якому регіоні.',
          did: 'Логотип, фірмовий стиль, презентації й друковані матеріали',
          industry: 'Фінанси й аналітика',
        },
        cards: [
          { meta: 'Квіти й подарунки · Логобук', text: 'Айдентика для квіткової крамниці: логотип, кольори, пакування й листівки до букетів.' },
          { meta: 'Ресторани й кафе · Логотип', text: 'Логотип і пакування для кав’ярні та обсмаження кави.' },
        ],
      },
      stages: {
        title: 'Від ідеї до логобука',
        steps: [
          { title: 'Знайомство', text: 'Розпитуємо про бізнес, клієнтів і характер бренду. Дивимося конкурентів.', result: 'Бриф і короткий аналіз ринку.' },
          { title: 'Мудборд', text: 'Збираємо настрій бренду: кольори, шрифти, образи. Разом обираємо напрям.', result: 'Мудборд і погоджений напрям.' },
          { title: 'Логотип', text: 'Малюємо кілька варіантів логотипа й доводимо до ладу обраний.', result: 'Логотип у кількох версіях.' },
          { title: 'Кольори й шрифти', text: 'Підбираємо палітру й шрифти, які пасують до логотипа й добре читаються.', result: 'Палітра та пара шрифтів.' },
          { title: 'Носії', text: 'Показуємо стиль на візитках, упаковці, сайті й у соцмережах.', result: 'Макети носіїв.' },
          { title: 'Логобук', text: 'Збираємо правила: відступи, мінімальний розмір, кольори й те, чого робити не можна.', result: 'Логобук і файли логотипа для друку й екрана.' },
        ],
      },
      pricing: {
        lead: 'Вартість залежить від того, чи є у вас уже логотип, і на скількох носіях потрібно показати стиль. Нижче показано, що входить у стартову ціну кожної послуги.',
        plans: [
          {
            title: 'Логотип з логобуком',
            for: 'Для нового бізнесу, якому потрібен впізнаваний знак.',
            price: eur('1 600'),
            items: ['Аналіз конкурентів', 'Мудборд і погоджений напрям', 'Логотип у кількох версіях', 'Кольори логотипа', 'Логобук з правилами використання', '3 раунди правок'],
            action: 'Обговорити логотип',
          },
          {
            title: 'Логотип і фірмовий стиль',
            for: 'Щоб бренд виглядав однаково на всіх носіях.',
            price: eur('2 550'),
            items: ['Усе з пакета «Логотип з логобуком»', 'Палітра та пара шрифтів', 'Графічний елемент або патерн', 'Макети візитки й соцмереж', 'Файли для друку й екрана', '3 раунди правок на кожному етапі'],
            action: 'Обговорити стиль',
          },
          {
            title: 'Повний брендинг',
            for: 'Для компаній, яким потрібні чіткі правила для команди й підрядників.',
            price: eur('4 450'),
            items: ['Усе з пакета «Логотип і фірмовий стиль»', 'Брендбук з правилами для всіх носіїв', 'Тон спілкування бренду', 'Шаблони презентації та соцмереж', 'Макети друкованих матеріалів', '3 раунди правок на кожному етапі'],
            action: 'Обговорити брендинг',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Додаткові носії оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Логотип уже є?',
          text: `Зберемо логобук для готового логотипа від ${eur('800')} або брендбук для готового стилю від ${eur('1 750')}.`,
          action: 'Обговорити логобук',
        },
      },
      faq: {
        title: 'Питання про брендинг',
        items: [
          { q: 'Чим логобук відрізняється від брендбука?', a: 'Логобук – це правила для логотипа: версії, відступи, кольори. Брендбук – правила для всього бренду: шрифти, графіка, носії, тон спілкування.' },
          { q: 'Скільки варіантів логотипа я побачу?', a: 'Спершу показуємо кілька напрямів, а потім доводимо до ладу той, що ви оберете. Кількість варіантів і раундів правок указана в картці кожної послуги.' },
          { q: 'Кому належать права на логотип?', a: 'Після оплати права на використання логотипа й фірмового стилю переходять до вас. Умови передачі прав фіксуємо в договорі.' },
          { q: 'Чи можна оновити старий логотип, а не робити новий?', a: 'Так. Якщо клієнти вже впізнають ваш знак, зберігаємо головне й оновлюємо форму, кольори чи шрифт.' },
          { q: 'У яких форматах я отримаю файли?', a: 'Векторні файли для друку (SVG, PDF, EPS) і растрові для екрана (PNG), у кольоровій, чорній і білій версіях.' },
          { q: 'Скільки часу займає брендинг?', a: 'Це залежить від пакета й кількості носіїв. Після брифу ми визначаємо етапи й узгоджуємо терміни.' },
          { q: 'Чи робите сайт для нового бренду?', a: 'Так. Після брендингу можемо зробити сайт або інтернет-магазин у тому самому стилі. Це окремі послуги з власною ціною.' },
        ],
      },
      cta: ['Відкриваєте бізнес чи хочете оновити бренд?', 'Розкажіть про нього, і ми підкажемо, з чого почати.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Identité de marque et logos\u00A0: logobook, charte graphique, brandbook – Lindigo Design Studio' },
      hero: {
        crumb: 'Identité de marque et logos',
        titleMain: 'Branding',
        titleSub: 'et logos',
        counter: 'Logo · Identité · Logobook', // TODO relecture FR
        lead: 'Nous créons votre logo et les règles pour l’utiliser. Votre marque garde la même allure sur l’enseigne, l’emballage, le site et les réseaux sociaux.',
        tags: ['Logos', 'Logobooks', 'Identité visuelle', 'Brandbooks', 'Packaging'],
      },
      audience: {
        title: `Quand avez-⁠vous besoin d’une identité`,
        lead: 'Inutile de savoir ce qu’est une identité visuelle. Il suffit de nous parler de votre activité et des personnes pour qui elle existe.',
        items: [
          { title: 'Une nouvelle activité', text: `Vous ouvrez une boutique, un café ou un studio${NBSP}? Nous créons un logo et un style pour qu’on se souvienne de vous dès la première rencontre.` },
          { title: 'Un changement d’image', text: `Votre logo a vieilli ou ne vous ressemble plus${NBSP}? Nous le modernisons en gardant ce que vos clients connaissent déjà.` },
          { title: 'Un logo, mais pas de règles', text: `Chaque prestataire utilise votre logo à sa façon${NBSP}? Nous réalisons un logobook avec les règles, les couleurs et les typographies.` },
        ],
      },
      projects: {
        title: 'Du logo au logobook.',
        lead: 'Des logos et des identités qui gardent la même assurance sur tous les supports.',
        clientGroup: 'Projets clients',
        ownGroup: 'Autres projets',
        feature: {
          what: 'La plateforme Datixxia utilise les données des appels d’offres publics pour calculer la rentabilité de n’importe quel secteur d’activité, dans n’importe quelle région.',
          did: 'Logo, identité visuelle, présentations et supports imprimés',
          industry: 'Finance et analyse',
        },
        cards: [
          { meta: 'Fleurs et cadeaux · Logobook', text: 'L’identité d’une boutique de fleurs\u00A0: logo, couleurs, emballages et cartes pour les bouquets.' },
          { meta: 'Restaurants et cafés · Logo', text: 'Logo et emballages pour un café et une torréfaction.' },
        ],
      },
      stages: {
        title: 'De l’idée au logobook',
        steps: [
          { title: 'Découverte', text: 'Nous vous interrogeons sur votre activité, vos clients et le caractère de votre marque. Nous étudions vos concurrents.', result: 'Brief et courte analyse du marché.' },
          { title: 'Moodboard', text: 'Nous rassemblons l’ambiance de la marque\u00A0: couleurs, typographies, images. Nous choisissons ensemble une direction.', result: 'Moodboard et direction validée.' },
          { title: 'Logo', text: 'Nous dessinons plusieurs pistes de logo et finalisons celle que vous choisissez.', result: 'Logo en plusieurs versions.' },
          { title: 'Couleurs et typographies', text: 'Nous choisissons une palette et des typographies qui s’accordent au logo et se lisent bien.', result: 'Palette et paire de typographies.' },
          { title: 'Supports', text: 'Nous montrons le style sur les cartes de visite, l’emballage, le site et les réseaux sociaux.', result: 'Maquettes des supports.' },
          { title: 'Logobook', text: 'Nous rassemblons les règles\u00A0: marges, taille minimale, couleurs et ce qu’il ne faut pas faire.', result: 'Logobook et fichiers du logo pour l’impression et l’écran.' },
        ],
      },
      pricing: {
        lead: 'Le tarif dépend de l’existence d’un logo et du nombre de supports sur lesquels montrer le style. Voici ce qui est inclus dans le prix de départ de chaque prestation.',
        plans: [
          {
            title: 'Logo et logobook',
            for: 'Pour une nouvelle activité qui a besoin d’un signe reconnaissable.',
            price: eur('1 600'),
            items: ['Analyse des concurrents', 'Moodboard et direction validée', 'Logo en plusieurs versions', 'Couleurs du logo', 'Logobook avec les règles d’utilisation', `3${NBSP}séries de modifications`],
            action: 'Discuter d’un logo',
          },
          {
            title: 'Logo et identité visuelle',
            for: 'Pour que la marque garde la même allure sur tous les supports.',
            price: eur('2 550'),
            items: [`Tout le contenu de l’offre «${NBSP}Logo et logobook${NBSP}»`, 'Palette et paire de typographies', 'Élément graphique ou motif', 'Maquettes de carte de visite et de réseaux sociaux', 'Fichiers pour l’impression et l’écran', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’une identité',
          },
          {
            title: 'Branding complet',
            for: 'Pour les entreprises qui ont besoin de règles claires pour leur équipe et leurs prestataires.',
            price: eur('4 450'),
            items: [`Tout le contenu de l’offre «${NBSP}Logo et identité visuelle${NBSP}»`, 'Brandbook avec les règles pour tous les supports', 'Ton de communication de la marque', 'Modèles de présentation et de réseaux sociaux', 'Maquettes des supports imprimés', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’un branding',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les supports supplémentaires font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: `Vous avez déjà un logo${NBSP}?`,
          text: `Nous réalisons un logobook pour un logo existant à partir de ${eur('800')} ou un brandbook pour une identité existante à partir de ${eur('1 750')}.`,
          action: 'Discuter d’un logobook',
        },
      },
      faq: {
        title: 'Questions sur le branding',
        items: [
          { q: `Quelle différence entre un logobook et un brandbook${NBSP}?`, a: 'Le logobook rassemble les règles du logo\u00A0: versions, marges, couleurs. Le brandbook couvre toute la marque\u00A0: typographies, graphisme, supports, ton de communication.' },
          { q: `Combien de propositions de logo verrai-je${NBSP}?`, a: 'Nous présentons d’abord plusieurs pistes, puis finalisons celle que vous choisissez. Le nombre de propositions et de séries de modifications est indiqué dans la carte de chaque prestation.' },
          { q: `À qui appartiennent les droits sur le logo${NBSP}?`, a: 'Après paiement, les droits d’utilisation du logo et de l’identité visuelle vous sont cédés. Les conditions de cession sont précisées dans le contrat.' },
          { q: `Peut-on moderniser un ancien logo plutôt que d’en créer un nouveau${NBSP}?`, a: 'Oui. Si vos clients reconnaissent déjà votre signe, nous gardons l’essentiel et modernisons la forme, les couleurs ou la typographie.' },
          { q: `Sous quels formats recevrai-je les fichiers${NBSP}?`, a: 'Des fichiers vectoriels pour l’impression (SVG, PDF, EPS) et des fichiers pour l’écran (PNG), en versions couleur, noire et blanche.' },
          { q: `Combien de temps prend un projet de branding${NBSP}?`, a: 'Cela dépend de l’offre et du nombre de supports. Après le brief, nous définissons les étapes et convenons des délais.' },
          { q: `Créez-vous aussi le site de la nouvelle marque${NBSP}?`, a: 'Oui. Après le branding, nous pouvons créer un site ou une boutique en ligne dans le même style. Ce sont des prestations distinctes, avec leur propre tarif.' },
        ],
      },
      cta: [`Vous lancez une activité ou souhaitez moderniser votre marque${NBSP}?`, 'Parlez-nous-en, et nous vous aiderons à déterminer par où commencer.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Branding and Logos: Logobook, Visual Identity, Brandbook – Lindigo Design Studio' },
      hero: {
        crumb: 'Branding and logos',
        titleMain: 'Branding',
        titleSub: 'and logos',
        counter: 'Logo · Identity · Logobook', // TODO proofread EN
        lead: 'We create your logo and the rules for using it. Your brand looks the same on the sign, the packaging, the website and social media.',
        tags: ['Logos', 'Logobooks', 'Visual identity', 'Brandbooks', 'Packaging'],
      },
      audience: {
        title: 'When you need branding',
        lead: 'You don’t need to know what a visual identity is. Just tell us about your business and the people it serves.',
        items: [
          { title: 'A new business', text: 'Opening a shop, café or studio? We’ll create a logo and style so people remember you from the first meeting.' },
          { title: 'Rebranding', text: 'Your logo looks dated or no longer reflects who you are? We’ll update it and keep what clients already know.' },
          { title: 'A logo, but no rules', text: 'Every contractor uses your logo their own way? We’ll put together a logobook with rules, colours and fonts.' },
        ],
      },
      projects: {
        title: 'From logo to logobook.',
        lead: 'Logos and identities that look equally confident on any medium.',
        clientGroup: 'Client projects',
        ownGroup: 'Other projects',
        feature: {
          what: 'The Datixxia platform uses public tender data to calculate the profitability of any industry in any region.',
          did: 'Logo, visual identity, presentations and print materials',
          industry: 'Finance & Analytics',
        },
        cards: [
          { meta: 'Flowers & gifts · Logobook', text: 'Identity for a flower shop: logo, colours, packaging and bouquet cards.' },
          { meta: 'Restaurants & cafés · Logo', text: 'Logo and packaging for a café and coffee roastery.' },
        ],
      },
      stages: {
        title: 'From idea to logobook',
        steps: [
          { title: 'Discovery', text: 'We ask about your business, clients and the brand’s character. We look at competitors.', result: 'Brief and a short market review.' },
          { title: 'Moodboard', text: 'We gather the brand’s mood: colours, fonts, imagery. Together we choose a direction.', result: 'Moodboard and an agreed direction.' },
          { title: 'Logo', text: 'We sketch several logo options and refine the one you choose.', result: 'The logo in several versions.' },
          { title: 'Colours and fonts', text: 'We choose a palette and fonts that suit the logo and read well.', result: 'Palette and a font pairing.' },
          { title: 'Brand applications', text: 'We show the style on business cards, packaging, the website and social media.', result: 'Mockups of brand applications.' },
          { title: 'Logobook', text: 'We put together the rules: clear space, minimum size, colours and what not to do.', result: 'Logobook and logo files for print and screen.' },
        ],
      },
      pricing: {
        lead: 'The price depends on whether you already have a logo and on how many applications the style needs to cover. Below is what’s included in the starting price of each service.',
        plans: [
          {
            title: 'Logo with logobook',
            for: 'For a new business that needs a recognisable mark.',
            price: eur('1 600'),
            items: ['Competitor review', 'Moodboard and an agreed direction', 'The logo in several versions', 'Logo colours', 'Logobook with usage rules', '3 rounds of revisions'],
            action: 'Discuss a Logo',
          },
          {
            title: 'Logo and visual identity',
            for: 'So the brand looks the same across every medium.',
            price: eur('2 550'),
            items: ['Everything in “Logo with logobook”', 'Palette and a font pairing', 'A graphic element or pattern', 'Business card and social media mockups', 'Files for print and screen', '3 rounds of revisions at each stage'],
            action: 'Discuss an Identity',
          },
          {
            title: 'Full branding',
            for: 'For companies that need clear rules for their team and contractors.',
            price: eur('4 450'),
            items: ['Everything in “Logo and visual identity”', 'Brandbook with rules for every medium', 'Brand tone of voice', 'Presentation and social media templates', 'Print material mockups', '3 rounds of revisions at each stage'],
            action: 'Discuss Branding',
          },
        ],
        note: 'The starting price covers the work listed on each card. Additional applications are quoted separately and agreed before work begins.',
        banner: {
          title: 'Already have a logo?',
          text: `We’ll create a logobook for an existing logo from ${eur('800')} or a brandbook for an existing identity from ${eur('1 750')}.`,
          action: 'Discuss a Logobook',
        },
      },
      faq: {
        title: 'Questions about branding',
        items: [
          { q: 'How is a logobook different from a brandbook?', a: 'A logobook sets the rules for the logo: versions, clear space, colours. A brandbook covers the whole brand: fonts, graphics, applications, tone of voice.' },
          { q: 'How many logo options will I see?', a: 'We first present several directions, then refine the one you choose. The number of options and revision rounds is listed on each service card.' },
          { q: 'Who owns the rights to the logo?', a: 'After payment, the rights to use the logo and visual identity pass to you. The terms of the transfer are set out in the contract.' },
          { q: 'Can you update my old logo instead of making a new one?', a: 'Yes. If clients already recognise your mark, we keep the essentials and update the shape, colours or typeface.' },
          { q: 'Which file formats will I get?', a: 'Vector files for print (SVG, PDF, EPS) and files for screen (PNG), in colour, black and white versions.' },
          { q: 'How long does branding take?', a: 'It depends on the package and the number of applications. After the brief we define the stages and agree on the timeline.' },
          { q: 'Do you build websites for new brands?', a: 'Yes. After branding we can build a website or online shop in the same style. These are separate services with their own price.' },
        ],
      },
      cta: ['Starting a business or want to refresh your brand?', 'Tell us about it and we’ll help you decide where to start.'],
    },
  },

  // ---------------------------------------------------------------- Фото й контент
  photo: {
    uk: {
      meta: { title: 'Фото й контент для сайтів, магазинів і соцмереж – Lindigo Design Studio' },
      hero: {
        crumb: 'Фото й контент',
        titleMain: 'Фото',
        titleSub: 'й контент',
        counter: 'Фото · Відео · AI-контент',
        lead: 'Знімаємо товари, людей і простір для вашого сайту й соцмереж. Плануємо кожну зйомку під конкретне завдання.',
        tags: ['Товари', 'Портрети', 'Lifestyle', 'Соцмережі', 'Події'],
      },
      audience: {
        title: 'Коли потрібні фото',
        lead: 'Не потрібно мати готову ідею зйомки. Достатньо розповісти, де ви будете використовувати фото.',
        items: [
          { title: 'Сайт або магазин', text: 'Фото з телефона виглядають випадково? Знімемо товари, команду й простір в одному стилі.' },
          { title: 'Соцмережі', text: 'Немає часу шукати, що публікувати? Знімемо серію фото, з якої можна зібрати багато публікацій.' },
          { title: 'Запуск продукту', text: 'Запускаєте новий товар чи послугу? Знімемо матеріали для сайту, реклами й презентації.' },
        ],
      },
      projects: {
        title: 'Фото, які працюють на бренд.',
        lead: 'Портрети, товари й lifestyle-зйомки для сайтів, магазинів і соцмереж.',
        clientGroup: 'Клієнтські зйомки',
        ownGroup: 'Інші зйомки',
        feature: {
          what: 'Контент для особистого бренду: автомобілі, стиль, подорожі.',
          did: 'Зйомка, обробка, фото для сайту й соцмереж',
          industry: 'Lifestyle',
        },
        cards: [
          { title: 'Квіткова крамниця', meta: 'Квіти й подарунки · Контент', text: 'Букети й робота флористів для соцмереж крамниці.' },
          { title: 'Тиждень моди', meta: 'Fashion · Репортаж', text: 'Зйомки гостей і образів під час Fashion Week.' },
          { title: 'Декор подій', meta: 'Події · Декор', text: 'Зйомка декору для організаторів свят і весіль.' },
        ],
      },
      stages: {
        title: 'Від ідеї до готових фото',
        steps: [
          { title: 'Завдання', text: 'З’ясовуємо, де будуть фото: сайт, магазин, соцмережі чи реклама.', result: 'Список кадрів і формати.' },
          { title: 'Мудборд', text: 'Збираємо приклади світла, кольорів і настрою. Узгоджуємо стиль.', result: 'Мудборд зйомки.' },
          { title: 'Підготовка', text: 'Обираємо локацію, реквізит, образи й план дня.', result: 'План зйомки.' },
          { title: 'Зйомка', text: 'Знімаємо за планом і пробуємо кілька варіантів кожного кадру.', result: 'Відзняті кадри для відбору.' },
          { title: 'Відбір', text: 'Показуємо найкращі кадри, ви обираєте ті, що підходять.', result: 'Погоджений список фото.' },
          { title: 'Обробка й передача', text: 'Обробляємо фото в одному стилі й готуємо розміри для сайту й соцмереж.', result: 'Готові файли в хмарі.' },
        ],
      },
      pricing: {
        lead: 'Вартість залежить від тривалості зйомки й кількості фото. Нижче показано, що входить у стартову ціну кожної послуги.',
        plans: [
          {
            title: 'Зйомка пів дня',
            for: 'Для товарів, портретів команди або невеликої серії для сайту.',
            price: eur('650'),
            items: ['До 4 годин зйомки', 'Список кадрів і план', 'Одна локація', 'Відбір найкращих фото', 'Обробка в одному стилі', 'Файли для сайту й соцмереж'],
            action: 'Обговорити зйомку',
          },
          {
            title: 'Зйомка повного дня',
            for: 'Для каталогу, кількох локацій або великої серії.',
            price: eur('1 250'),
            items: ['До 8 годин зйомки', 'Мудборд і план дня', 'Кілька локацій або образів', 'Відбір найкращих фото', 'Обробка в одному стилі', 'Файли для сайту, друку й соцмереж'],
            action: 'Обговорити день зйомки',
          },
          {
            title: 'Контент для соцмереж',
            for: 'Серія фото, з якої можна зібрати багато публікацій.',
            price: eur('950'),
            items: ['План контенту під ваші цілі', 'Фото для стрічки й Stories', 'Обкладинки для Stories', 'Обробка в одному стилі', 'Формати для Instagram і Facebook', 'Файли, готові до публікації'],
            action: 'Обговорити контент',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Короткі відео, розширену ретуш і кілька днів зйомки оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Потрібен сайт для фотографа?',
          text: 'Зробимо сайт-портфоліо, де ваші роботи виглядають як у журналі.',
          action: 'Сайти під ключ',
        },
      },
      faq: {
        title: 'Питання про зйомку',
        items: [
          { q: 'Чи потрібна студія для зйомки?', a: 'Ні. Знімаємо там, де це найкраще для вашого бренду: у вашому просторі, на вулиці чи в орендованій студії. Оренду узгоджуємо окремо.' },
          { q: 'Скільки фото я отримаю?', a: 'Кількість залежить від тривалості зйомки й списку кадрів. Орієнтовний обсяг узгоджуємо до зйомки, а після відбору ви отримуєте всі погоджені фото в обробці.' },
          { q: 'Чи знімаєте ви відео?', a: 'Так, короткі відео для сайту й соцмереж можемо зняти разом з фото. Їх оцінюємо окремо.' },
          { q: 'Чи можна зняти товари без моделей?', a: 'Так. Знімаємо товари на однаковому фоні для каталогу або в інтер’єрі, щоб показати, як ними користуються.' },
          { q: 'Де ви проводите зйомки?', a: 'У вашому просторі, на вулиці або в орендованій студії. Локацію обираємо разом на етапі підготовки.' },
          { q: 'Коли я отримаю готові фото?', a: 'Це залежить від кількості кадрів і обсягу обробки. Терміни узгоджуємо до зйомки.' },
          { q: 'Чи можна використовувати фото в рекламі?', a: 'Так. Умови використання, зокрема в рекламі, фіксуємо в договорі до початку роботи.' },
        ],
      },
      cta: ['Потрібні фото для сайту, магазину чи соцмереж?', 'Розкажіть, що знімаємо, і ми підкажемо, з чого почати.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Photo et contenu pour sites, boutiques et réseaux sociaux – Lindigo Design Studio' },
      hero: {
        crumb: 'Photo et contenu',
        titleMain: 'Photo',
        titleSub: 'et contenu',
        counter: 'Photo · Vidéo · Contenu IA', // TODO relecture FR
        lead: 'Nous photographions vos produits, vos équipes et vos lieux pour votre site et vos réseaux sociaux. Chaque séance est préparée pour un objectif précis.',
        tags: ['Produits', 'Portraits', 'Lifestyle', 'Réseaux sociaux', 'Événements'],
      },
      audience: {
        title: `Quand avez-⁠vous besoin de photos`,
        lead: 'Inutile d’avoir déjà une idée de séance. Il suffit de nous dire où vous utiliserez les photos.',
        items: [
          { title: 'Un site ou une boutique', text: `Vos photos prises au téléphone semblent improvisées${NBSP}? Nous photographions vos produits, votre équipe et vos lieux dans un même style.` },
          { title: 'Les réseaux sociaux', text: `Pas le temps de chercher quoi publier${NBSP}? Nous réalisons une série de photos qui alimente de nombreuses publications.` },
          { title: 'Un lancement', text: `Vous lancez un nouveau produit ou service${NBSP}? Nous créons des visuels pour le site, la publicité et les présentations.` },
        ],
      },
      projects: {
        title: 'Des photos au service de la marque.',
        lead: 'Portraits, produits et séances lifestyle pour sites, boutiques et réseaux sociaux.',
        clientGroup: 'Séances clients',
        ownGroup: 'Autres séances',
        feature: {
          what: 'Du contenu pour une marque personnelle\u00A0: voitures, style, voyages.',
          did: 'Prise de vue, retouche, photos pour le site et les réseaux sociaux',
          industry: 'Lifestyle',
        },
        cards: [
          { title: 'Boutique de fleurs', meta: 'Fleurs et cadeaux · Contenu', text: 'Les bouquets et le travail des fleuristes pour les réseaux sociaux de la boutique.' },
          { title: 'Fashion Week', meta: 'Mode · Reportage', text: 'Les invités et leurs tenues pendant la Fashion Week.' },
          { title: 'Décoration d’événements', meta: 'Événements · Décoration', text: 'La décoration photographiée pour des organisateurs de fêtes et de mariages.' },
        ],
      },
      stages: {
        title: 'De l’idée aux photos finales',
        steps: [
          { title: 'Objectif', text: 'Nous définissons où seront utilisées les photos\u00A0: site, boutique, réseaux sociaux ou publicité.', result: 'Liste des plans et formats.' },
          { title: 'Moodboard', text: 'Nous rassemblons des exemples de lumière, de couleurs et d’ambiance. Nous validons le style.', result: 'Moodboard de la séance.' },
          { title: 'Préparation', text: 'Nous choisissons le lieu, les accessoires, les tenues et le déroulé de la journée.', result: 'Plan de la séance.' },
          { title: 'Prise de vue', text: 'Nous suivons le plan et essayons plusieurs variantes de chaque image.', result: 'Images à sélectionner.' },
          { title: 'Sélection', text: 'Nous vous montrons les meilleures images, vous choisissez celles qui vous conviennent.', result: 'Liste de photos validée.' },
          { title: 'Retouche et livraison', text: 'Nous retouchons les photos dans un même style et préparons les formats pour le site et les réseaux sociaux.', result: 'Fichiers finaux dans le cloud.' },
        ],
      },
      pricing: {
        lead: 'Le tarif dépend de la durée de la séance et du nombre de photos. Voici ce qui est inclus dans le prix de départ de chaque prestation.',
        plans: [
          {
            title: 'Demi-journée',
            for: 'Pour des produits, des portraits d’équipe ou une petite série pour le site.',
            price: eur('650'),
            items: [`Jusqu’à 4${NBSP}heures de prise de vue`, 'Liste des plans et déroulé', 'Un seul lieu', 'Sélection des meilleures photos', 'Retouche dans un même style', 'Fichiers pour le site et les réseaux sociaux'],
            action: 'Discuter d’une séance',
          },
          {
            title: 'Journée complète',
            for: 'Pour un catalogue, plusieurs lieux ou une grande série.',
            price: eur('1 250'),
            items: [`Jusqu’à 8${NBSP}heures de prise de vue`, 'Moodboard et déroulé de la journée', 'Plusieurs lieux ou tenues', 'Sélection des meilleures photos', 'Retouche dans un même style', 'Fichiers pour le site, l’impression et les réseaux sociaux'],
            action: 'Discuter d’une journée',
          },
          {
            title: 'Contenu pour les réseaux',
            for: 'Une série de photos qui alimente de nombreuses publications.',
            price: eur('950'),
            items: ['Plan de contenu selon vos objectifs', 'Photos pour le fil et les Stories', 'Couvertures pour les Stories', 'Retouche dans un même style', 'Formats pour Instagram et Facebook', 'Fichiers prêts à publier'],
            action: 'Discuter du contenu',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les courtes vidéos, la retouche avancée et les séances sur plusieurs jours font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: `Photographe et besoin d’un site${NBSP}?`,
          text: 'Nous créons un site portfolio où vos images s’affichent comme dans un magazine.',
          action: 'Sites web clés en main',
        },
      },
      faq: {
        title: 'Questions sur les séances photo',
        items: [
          { q: `Faut-il un studio pour la séance${NBSP}?`, a: 'Non. Nous photographions là où c’est le mieux pour votre marque\u00A0: dans vos locaux, en extérieur ou dans un studio loué. La location est convenue séparément.' },
          { q: `Combien de photos vais-je recevoir${NBSP}?`, a: 'Cela dépend de la durée de la séance et de la liste des plans. Nous convenons du volume avant la séance, et après la sélection vous recevez toutes les photos validées, retouchées.' },
          { q: `Réalisez-vous aussi des vidéos${NBSP}?`, a: 'Oui, nous pouvons tourner de courtes vidéos pour le site et les réseaux sociaux en même temps que les photos. Elles font l’objet d’un devis distinct.' },
          { q: `Peut-on photographier des produits sans mannequin${NBSP}?`, a: 'Oui. Nous photographions les produits sur un fond identique pour le catalogue, ou en situation pour montrer leur usage.' },
          { q: `Où se déroulent les séances${NBSP}?`, a: 'Dans vos locaux, en extérieur ou dans un studio loué. Nous choisissons le lieu ensemble pendant la préparation.' },
          { q: `Quand vais-je recevoir les photos${NBSP}?`, a: 'Cela dépend du nombre d’images et de l’ampleur de la retouche. Les délais sont convenus avant la séance.' },
          { q: `Peut-on utiliser les photos en publicité${NBSP}?`, a: 'Oui. Les conditions d’utilisation, y compris publicitaire, sont précisées dans le contrat avant le début des travaux.' },
        ],
      },
      cta: [`Besoin de photos pour votre site, votre boutique ou vos réseaux sociaux${NBSP}?`, 'Dites-nous ce que nous photographions, et nous vous aiderons à déterminer par où commencer.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Photo and Content for Websites, Shops and Social Media – Lindigo Design Studio' },
      hero: {
        crumb: 'Photo and content',
        titleMain: 'Photo',
        titleSub: 'and content',
        counter: 'Photo · Video · AI content', // TODO proofread EN
        lead: 'We photograph products, people and spaces for your website and social media. Every shoot is planned around a specific goal.',
        tags: ['Products', 'Portraits', 'Lifestyle', 'Social media', 'Events'],
      },
      audience: {
        title: 'When you need photos',
        lead: 'You don’t need a ready idea for the shoot. Just tell us where you’ll use the photos.',
        items: [
          { title: 'A website or shop', text: 'Phone photos look random? We’ll shoot your products, team and space in one style.' },
          { title: 'Social media', text: 'No time to figure out what to post? We’ll shoot a series you can turn into many posts.' },
          { title: 'A product launch', text: 'Launching a new product or service? We’ll shoot visuals for the website, ads and presentations.' },
        ],
      },
      projects: {
        title: 'Photos that work for your brand.',
        lead: 'Portraits, products and lifestyle shoots for websites, shops and social media.',
        clientGroup: 'Client shoots',
        ownGroup: 'Other shoots',
        feature: {
          what: 'Content for a personal brand: cars, style, travel.',
          did: 'Shoot, retouching, photos for the website and social media',
          industry: 'Lifestyle',
        },
        cards: [
          { title: 'Flower shop', meta: 'Flowers & gifts · Content', text: 'Bouquets and florists at work for the shop’s social media.' },
          { title: 'Fashion Week', meta: 'Fashion · Reportage', text: 'Guests and their looks during Fashion Week.' },
          { title: 'Event decor', meta: 'Events · Decor', text: 'Decor shoots for party and wedding organisers.' },
        ],
      },
      stages: {
        title: 'From idea to finished photos',
        steps: [
          { title: 'Goal', text: 'We find out where the photos will go: website, shop, social media or ads.', result: 'Shot list and formats.' },
          { title: 'Moodboard', text: 'We gather examples of light, colour and mood. We agree on the style.', result: 'Shoot moodboard.' },
          { title: 'Preparation', text: 'We choose the location, props, looks and the plan for the day.', result: 'Shoot plan.' },
          { title: 'Shoot', text: 'We follow the plan and try several variations of each shot.', result: 'Shots ready for selection.' },
          { title: 'Selection', text: 'We show you the best shots and you pick the ones that work.', result: 'An agreed list of photos.' },
          { title: 'Retouching and delivery', text: 'We retouch the photos in one style and prepare sizes for the website and social media.', result: 'Final files in the cloud.' },
        ],
      },
      pricing: {
        lead: 'The price depends on the length of the shoot and the number of photos. Below is what’s included in the starting price of each service.',
        plans: [
          {
            title: 'Half-day shoot',
            for: 'For products, team portraits or a small series for the website.',
            price: eur('650'),
            items: ['Up to 4 hours of shooting', 'Shot list and plan', 'One location', 'Selection of the best photos', 'Retouching in one style', 'Files for the website and social media'],
            action: 'Discuss a Shoot',
          },
          {
            title: 'Full-day shoot',
            for: 'For a catalogue, several locations or a large series.',
            price: eur('1 250'),
            items: ['Up to 8 hours of shooting', 'Moodboard and plan for the day', 'Several locations or looks', 'Selection of the best photos', 'Retouching in one style', 'Files for the website, print and social media'],
            action: 'Discuss a Full Day',
          },
          {
            title: 'Social media content',
            for: 'A series of photos you can turn into many posts.',
            price: eur('950'),
            items: ['Content plan for your goals', 'Photos for the feed and Stories', 'Stories covers', 'Retouching in one style', 'Formats for Instagram and Facebook', 'Files ready to post'],
            action: 'Discuss Content',
          },
        ],
        note: 'The starting price covers the work listed on each card. Short videos, advanced retouching and multi-day shoots are quoted separately and agreed before work begins.',
        banner: {
          title: 'A photographer in need of a website?',
          text: 'We’ll build a portfolio site where your work looks like it belongs in a magazine.',
          action: 'Turnkey websites',
        },
      },
      faq: {
        title: 'Questions about shoots',
        items: [
          { q: 'Do I need a studio for the shoot?', a: 'No. We shoot wherever works best for your brand: in your space, outdoors or in a rented studio. Studio rental is agreed separately.' },
          { q: 'How many photos will I get?', a: 'It depends on the length of the shoot and the shot list. We agree on the volume before the shoot, and after selection you get all approved photos retouched.' },
          { q: 'Do you shoot video?', a: 'Yes, we can shoot short videos for the website and social media alongside the photos. They are quoted separately.' },
          { q: 'Can you shoot products without models?', a: 'Yes. We shoot products on the same background for a catalogue, or in a setting that shows how they’re used.' },
          { q: 'Where do you shoot?', a: 'In your space, outdoors or in a rented studio. We choose the location together during preparation.' },
          { q: 'When will I get the finished photos?', a: 'It depends on the number of shots and the amount of retouching. We agree on the timeline before the shoot.' },
          { q: 'Can I use the photos in advertising?', a: 'Yes. The terms of use, including advertising, are set out in the contract before work begins.' },
        ],
      },
      cta: ['Need photos for your website, shop or social media?', 'Tell us what we’re shooting and we’ll help you decide where to start.'],
    },
  },
};
