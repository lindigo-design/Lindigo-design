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
    /** Посилання під проєктами («Показати більше проєктів», «Усі роботи») */
    more: string;
    feature: { what: string; did: string; industry: string };
    cards: { title?: string; meta: string; text: string }[];
  };
  stages: { title: string; steps: { title: string; text: string; result?: string }[] };
  pricing: {
    lead: string;
    plans: { title: string; for: string; price: string; items: string[]; action: string }[];
    note: string;
    banner: { title: string; text: string; action: string };
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: string[];
}

/** Спільні підписи нових сторінок послуг (Figma 15.12.2026; fr/en — з перекладів власниці) */
export interface ServiceCommon {
  heroPrimary: string;
  heroSecondary: string;
  audienceEyebrow: string;
  projectsEyebrow: string;
  viewCase: string;
  stagesEyebrow: string;
  pricingEyebrow: string;
  banner: { title: string; text: string; action: string };
  ask: { title: string; text: string; link: string };
  ctaPrimary: string;
  ctaSecondary: string;
}

export const serviceCommon: Record<Locale, ServiceCommon> = {
  uk: {
    heroPrimary: 'Обговорити проєкт',
    heroSecondary: 'Дивитися роботи',
    audienceEyebrow: 'Для бізнесу',
    projectsEyebrow: 'Вибрані роботи',
    viewCase: 'Дивитися проєкт',
    stagesEyebrow: 'Як ми працюємо',
    pricingEyebrow: 'Бюджет',
    banner: { title: 'Потрібен інший обсяг робіт?', text: 'Розрахуємо вартість відповідно до вашого завдання.', action: 'Отримати розрахунок' },
    ask: { title: 'Маєте додаткові запитання?', text: 'Напишіть нам – обговоримо деталі вашого проєкту.', link: 'Поставити запитання' },
    ctaPrimary: 'Обговорити проєкт',
    ctaSecondary: 'Написати нам',
  },
  fr: {
    heroPrimary: 'Parlons de votre projet',
    heroSecondary: 'Voir nos réalisations',
    audienceEyebrow: 'Pour votre entreprise',
    projectsEyebrow: 'Réalisations choisies',
    viewCase: 'Voir le projet',
    stagesEyebrow: 'Notre méthode',
    pricingEyebrow: 'Budget',
    banner: { title: `Vous souhaitez une prestation sur mesure${NBSP}?`, text: 'Nous établissons un devis adapté à vos besoins.', action: 'Demander un devis' },
    ask: { title: `Vous avez d’autres questions${NBSP}?`, text: 'Échangeons sur votre projet.', link: 'Poser une question' },
    ctaPrimary: 'Parlons de votre projet',
    ctaSecondary: 'Écrivez-nous',
  },
  en: {
    heroPrimary: 'Discuss your project',
    heroSecondary: 'View our work',
    audienceEyebrow: 'For your business',
    projectsEyebrow: 'Selected work',
    viewCase: 'View project',
    stagesEyebrow: 'How we work',
    pricingEyebrow: 'Budget',
    banner: { title: 'Looking for a different scope?', text: 'We will prepare a quote tailored to your brief.', action: 'Get a quote' },
    ask: { title: 'Have more questions?', text: 'Contact us to discuss your project.', link: 'Ask a question' },
    ctaPrimary: 'Discuss your project',
    ctaSecondary: 'Contact us',
  },
};

export const servicePagesText: Record<ServicePageKey, Record<Locale, ServicePageText>> = {
  // ---------------------------------------------------------------- Сайти під ключ
  sites: {
    uk: {
      meta: { title: 'Сайти під ключ: лендинги, візитівки, корпоративні сайти – Lindigo Design Studio' },
      hero: {
        crumb: 'Сайти під ключ',
        titleMain: 'Сайти',
        titleSub: 'під ключ',
        counter: 'Структура · Дизайн · Розробка',
        lead: 'Створюємо сайти, які допомагають клієнтам зрозуміти вашу пропозицію, знайти потрібну інформацію та зв’язатися з вами. Від планування до запуску.',
        tags: ['Лендинги', 'Сайти-візитівки', 'Корпоративні сайти', 'Тексти', 'Розробка'],
      },
      audience: {
        title: 'Коли потрібен сайт',
        lead: 'Сайт має відповідати тому, як розвивається ваш бізнес і як клієнти шукають ваші послуги.',
        items: [
          { title: 'Запуск першого сайту', text: 'Потрібне власне онлайн-представництво, де можна розповісти про бізнес і приймати заявки.' },
          { title: 'Оновлення сайту', text: 'Бізнес розвивається, і сайт потребує оновлення структури, дизайну або технологій.' },
          { title: 'Новий продукт чи послуга', text: 'Потрібна окрема сторінка або сайт для презентації пропозиції новій аудиторії.' },
        ],
      },
      projects: {
        title: 'Зрозуміло з першого екрана',
        lead: 'Продумуємо структуру й подачу інформації відповідно до завдань кожного бізнесу.',
        clientGroup: '',
        ownGroup: 'Інші проєкти',
        more: 'Показати більше проєктів',
        feature: {
          what: 'Корпоративний сайт аналітичного продукту для роботи з тендерними даними.',
          did: 'UX-дослідження, дизайн вебсервісу (NDA), сайт, брендинг',
          industry: 'Фінанси й аналітика',
        },
        cards: [
          { meta: 'Lifestyle · Сайт', text: 'Персональний сайт з e-commerce, що об’єднує особистий бренд, партнерства, промокоди та магазин.' },
          { meta: 'Авто й off-road · Інтернет-магазин', text: 'Вебпроєкт для бізнесу у сфері позашляхової техніки.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Знайомство і планування', text: 'Обговорюємо бізнес, аудиторію та цілі сайту. Визначаємо обсяг робіт, функції, бюджет і строки.' },
          { title: 'Структура і контент', text: 'Плануємо сторінки, навігацію та шлях відвідувача до цільової дії. Опрацьовуємо тексти й візуальні матеріали в межах погодженого обсягу.' },
          { title: 'Дизайн і розробка', text: 'Презентуємо візуальну концепцію, створюємо адаптивні макети та після їх затвердження реалізуємо сайт.' },
          { title: 'Перевірка і запуск', text: 'Тестуємо сторінки, форми та мобільну версію. Налаштовуємо погоджені SEO-параметри й аналітику, запускаємо сайт і передаємо доступи.' },
        ],
      },
      pricing: {
        lead: 'Нижче – орієнтири для планування бюджету. Остаточну вартість визначаємо після обговорення завдання та обсягу робіт.',
        plans: [
          {
            title: 'Лендинг',
            for: 'Одна сторінка, щоб розповісти про послугу, подію чи новий продукт.',
            price: eur('1 500'),
            items: ['Одна сторінка з 6–8 блоками', 'Дизайн для комп’ютера й телефона', 'Форма заявки', 'Розробка й підключення домену', 'Базове налаштування для пошуку в Google', '3 раунди правок'],
            action: 'Обговорити лендинг',
          },
          {
            title: 'Сайт-візитівка',
            for: 'Для невеликого бізнесу: послуги, роботи, про вас і контакти.',
            price: eur('3 800'),
            items: ['До 5 сторінок', 'Дизайн для комп’ютера й телефона', 'Форма заявки й карта', 'Розробка, домен і аналітика', 'Інструкція, як оновлювати сайт самим', '3 раунди правок на кожному етапі: структура, дизайн, розробка'],
            action: 'Обговорити сайт-візитівку',
          },
          {
            title: 'Корпоративний сайт',
            for: 'Для компаній з кількома напрямами, командою й новинами.',
            price: eur('6 350'),
            items: ['До 10 сторінок', 'Структура й сценарії для різних клієнтів', 'Дизайн для комп’ютера й телефона', 'Блог або розділ новин', 'Розробка, домен і аналітика', '3 раунди правок на кожному етапі: структура, дизайн, розробка'],
            action: 'Обговорити сайт',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Додаткові сторінки, мови й тексти оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Потрібен інший обсяг робіт?',
          text: 'Розрахуємо вартість відповідно до вашого завдання.',
          action: 'Отримати розрахунок',
        },
      },
      faq: {
        title: 'Питання про сайти',
        items: [
          { q: 'Чи зможу я самостійно оновлювати сайт?', a: 'Так, якщо обрана реалізація передбачає систему керування контентом. Покажемо, як нею користуватися.' },
          { q: 'На якій платформі ви робите сайти?', a: 'Обираємо платформу під завдання: щоб сайт швидко працював і вам було зручно його оновлювати. Що саме підійде, пояснюємо після знайомства з проєктом.' },
          { q: 'Що потрібно від мене на початку роботи?', a: 'Розкажіть про свій бізнес, клієнтів і те, що має робити сайт. Якщо є логотип, фото, тексти чи приклади сайтів, які вам подобаються, надішліть їх. Якщо немає – почнемо з розмови.' },
          { q: 'Чи можна замовити лише дизайн?', a: 'Так. Можемо зробити макети сайту у Figma, а розробку ви доручите своїй команді. Обсяг і вартість узгоджуємо окремо.' },
          { q: 'Хто пише тексти для сайту?', a: 'Можемо написати тексти самі за матеріалами й розмовою з вами або відредагувати ваші. Що саме входить у ціну, вказано в картці кожної послуги.' },
          { q: 'Скільки часу займає створення сайту?', a: 'Це залежить від кількості сторінок, мов і того, хто готує тексти. Після брифу ми визначаємо етапи й узгоджуємо терміни.' },
          { q: 'Чи допомагаєте з доменом і хостингом?', a: 'Так. Допомагаємо обрати й підключити домен і хостинг, а також налаштувати пошту на вашому домені.' },
        ],
      },
      cta: ['Розкажіть про ваш бізнес і завдання, які має виконувати новий сайт.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Sites web clés en main\u00A0: landing pages, sites vitrines, sites d’entreprise – Lindigo Design Studio' },
      hero: {
        crumb: 'Sites web clés en main',
        titleMain: 'Sites web',
        titleSub: 'clés en main',
        counter: 'Structure · Design · Développement',
        lead: 'Nous créons des sites web qui aident vos clients à comprendre votre offre, trouver les informations utiles et vous contacter. De la conception à la mise en ligne.',
        tags: ['Landing pages', 'Sites vitrines', 'Sites d’entreprise', 'Rédaction', 'Développement'],
      },
      audience: {
        title: 'Quand créer un site web',
        lead: 'Votre site accompagne l’évolution de votre entreprise et les habitudes de recherche de vos clients.',
        items: [
          { title: 'Premier site web', text: 'Créez votre présence en ligne pour présenter votre activité et recevoir des demandes.' },
          { title: 'Refonte de site', text: 'Faites évoluer la structure, le design ou la technologie de votre site avec votre entreprise.' },
          { title: 'Nouveau produit ou service', text: 'Présentez votre offre à un nouveau public grâce à une page ou un site dédié.' },
        ],
      },
      projects: {
        title: 'Clair dès le premier écran',
        lead: 'Nous organisons la structure et la présentation des informations selon les objectifs de chaque entreprise.',
        clientGroup: '',
        ownGroup: 'Autres projets',
        more: 'Toutes les réalisations',
        feature: {
          what: 'Site institutionnel d’un produit d’analyse des données d’appels d’offres.',
          did: 'Recherche UX, design d’application web (NDA), site web, identité de marque',
          industry: 'Finance et analyse',
        },
        cards: [
          { meta: 'Lifestyle · Site web', text: 'Site personnel avec e-commerce réunissant marque personnelle, partenariats, codes promotionnels et boutique.' },
          { meta: 'Auto et tout-terrain · Boutique en ligne', text: 'Projet web pour une entreprise spécialisée dans les équipements tout-terrain.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Découverte et planification', text: 'Nous échangeons sur votre activité, votre public et vos objectifs, puis définissons le périmètre, les fonctionnalités, le budget et les délais.' },
          { title: 'Structure et contenu', text: 'Nous organisons les pages, la navigation et le parcours vers l’action souhaitée. Nous travaillons les textes et les visuels selon le périmètre convenu.' },
          { title: 'Design et développement', text: 'Nous présentons le concept visuel, créons les maquettes adaptatives et développons le site après validation.' },
          { title: 'Vérification et mise en ligne', text: 'Nous testons les pages, formulaires et affichages mobiles, configurons les paramètres SEO et de suivi convenus, mettons le site en ligne et transmettons les accès.' },
        ],
      },
      pricing: {
        lead: 'Ces tarifs de départ vous aident à prévoir votre budget. Le prix définitif est établi après échange sur vos besoins et le périmètre du projet.',
        plans: [
          {
            title: 'Landing page',
            for: 'Une page unique pour présenter un service, un événement ou un nouveau produit.',
            price: eur('1 500'),
            items: ['Une page de 6 à 8 sections', 'Design pour ordinateur et mobile', 'Formulaire de contact', 'Développement et connexion du nom de domaine', 'Configuration de base du référencement sur Google', '3 séries de modifications'],
            action: 'Discuter de votre landing page',
          },
          {
            title: 'Site vitrine',
            for: 'Pour les petites entreprises : services, réalisations, présentation et coordonnées.',
            price: eur('3 800'),
            items: ['Jusqu’à 5 pages', 'Design pour ordinateur et mobile', 'Formulaire de contact et carte de localisation', 'Développement, connexion du nom de domaine et suivi statistique', 'Guide pour mettre à jour votre site en toute autonomie', '3 séries de modifications à chaque étape : structure, design et développement'],
            action: 'Discuter de votre site vitrine',
          },
          {
            title: 'Site corporate',
            for: 'Pour les entreprises qui regroupent plusieurs activités, une équipe et des actualités.',
            price: eur('6 350'),
            items: ['Jusqu’à 10 pages', 'Structure du site et parcours adaptés aux différents profils de clients', 'Design pour ordinateur et mobile', 'Blog ou rubrique d’actualités', 'Développement, connexion du nom de domaine et suivi statistique', '3 séries de modifications à chaque étape : structure, design et développement'],
            action: 'Discuter de votre site',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les pages, langues et textes supplémentaires font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: 'Vous souhaitez une prestation sur mesure\u00A0?',
          text: 'Nous établissons un devis adapté à vos besoins.',
          action: 'Demander un devis',
        },
      },
      faq: {
        title: 'Questions sur les sites web',
        items: [
          { q: 'Puis-je modifier mon site moi-même\u00A0?', a: 'Oui, lorsque la solution choisie intègre un système de gestion de contenu. Nous vous montrons comment l’utiliser.' },
          { q: 'Sur quelles plateformes créez-vous les sites\u00A0?', a: 'Nous choisissons la technologie selon les fonctionnalités, le budget et les besoins d’évolution.' },
          { q: 'Que dois-je préparer pour commencer\u00A0?', a: 'Des informations sur votre activité, vos services, votre public et vos supports de marque existants.' },
          { q: 'Puis-je commander uniquement le design\u00A0?', a: 'Oui. Nous pouvons préparer les maquettes et les ressources pour votre équipe de développement.' },
          { q: 'Qui rédige les textes du site\u00A0?', a: 'Nous pouvons retravailler vos contenus ou rédiger les textes si le devis le prévoit.' },
          { q: 'Combien de temps faut-il pour créer un site\u00A0?', a: 'Les délais dépendent du nombre de pages, des fonctionnalités et de la disponibilité des contenus.' },
          { q: 'Pouvez-vous aider pour le domaine et l’hébergement\u00A0?', a: 'Oui, nous vous accompagnons dans leur choix et leur configuration selon le périmètre convenu.' },
        ],
      },
      cta: ['Parlez-nous de votre activité et des objectifs de votre futur site.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Turnkey Websites: Landing Pages, Business and Corporate Sites – Lindigo Design Studio' },
      hero: {
        crumb: 'Turnkey websites',
        titleMain: 'Websites',
        titleSub: 'turnkey',
        counter: 'Structure · Design · Development',
        lead: 'We build websites that help customers understand your offer, find information and get in touch. From planning to launch.',
        tags: ['Landing pages', 'Business websites', 'Corporate websites', 'Copywriting', 'Development'],
      },
      audience: {
        title: 'When you need a website',
        lead: 'Your website should reflect your business growth and how customers search for your services.',
        items: [
          { title: 'Launching your first website', text: 'Build an online presence to introduce your business and receive enquiries.' },
          { title: 'Website redesign', text: 'As your business grows, update your website structure, design or technology.' },
          { title: 'New product or service', text: 'Create a dedicated page or website to introduce your offer to a new audience.' },
        ],
      },
      projects: {
        title: 'Clear from the first screen',
        lead: 'We plan the structure and presentation of information around each business’s objectives.',
        clientGroup: '',
        ownGroup: 'Other projects',
        more: 'All projects',
        feature: {
          what: 'Corporate website for a tender data analytics product.',
          did: 'UX research, web app design (NDA), website, branding',
          industry: 'Finance & Analytics',
        },
        cards: [
          { meta: 'Lifestyle · Website', text: 'Personal website with e-commerce, bringing together a personal brand, partnerships, promotional codes and a shop.' },
          { meta: 'Auto & off-road · Online shop', text: 'Website project for an off-road equipment business.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Discovery & planning', text: 'We discuss your business, audience and website goals, then define scope, features, budget and timing.' },
          { title: 'Structure & content', text: 'We plan pages, navigation and the visitor journey towards the desired action. We develop copy and visuals within the agreed scope.' },
          { title: 'Design & development', text: 'We present the visual concept, create responsive designs and build the website after approval.' },
          { title: 'Testing & launch', text: 'We test pages, forms and mobile layouts, configure agreed SEO and analytics settings, launch the site and hand over access.' },
        ],
      },
      pricing: {
        lead: 'Use these starting prices to plan your budget. We confirm the final price after discussing your brief and scope.',
        plans: [
          {
            title: 'Landing page',
            for: 'A single page to introduce a service, event or new product.',
            price: eur('1 500'),
            items: ['One page with 6–8 sections', 'Desktop and mobile design', 'Enquiry form', 'Development and domain connection', 'Basic SEO setup for Google', '3 rounds of revisions'],
            action: 'Discuss your landing page',
          },
          {
            title: 'Small business website',
            for: 'For small businesses: services, portfolio, about you and contact details.',
            price: eur('3 800'),
            items: ['Up to 5 pages', 'Desktop and mobile design', 'Enquiry form and map', 'Development, domain connection and analytics', 'Guide to updating your website independently', '3 rounds of revisions at each stage: structure, design and development'],
            action: 'Discuss your small business website',
          },
          {
            title: 'Corporate website',
            for: 'For companies with several business areas, a team and news to share.',
            price: eur('6 350'),
            items: ['Up to 10 pages', 'Website structure and user journeys for different customer groups', 'Desktop and mobile design', 'Blog or news section', 'Development, domain connection and analytics', '3 rounds of revisions at each stage: structure, design and development'],
            action: 'Discuss your website',
          },
        ],
        note: 'The starting price covers the work listed on each card. Extra pages, languages and copy are quoted separately and agreed before work begins.',
        banner: {
          title: 'Looking for a different scope?',
          text: 'We will prepare a quote tailored to your brief.',
          action: 'Get a quote',
        },
      },
      faq: {
        title: 'Website questions',
        items: [
          { q: 'Can I update the website myself?', a: 'Yes, when the chosen solution includes a content management system. We show you how to use it.' },
          { q: 'Which platforms do you use?', a: 'We select technology based on features, budget and future development needs.' },
          { q: 'What do you need from me to get started?', a: 'Information about your business, services, audience and existing brand assets.' },
          { q: 'Can I order design only?', a: 'Yes. We can prepare designs and assets for your development team.' },
          { q: 'Who writes the website copy?', a: 'We can refine your materials or write copy when included in the proposal.' },
          { q: 'How long does website creation take?', a: 'Timing depends on the number of pages, features and content readiness.' },
          { q: 'Can you help with domain and hosting?', a: 'Yes, we help select and configure them within the agreed scope.' },
        ],
      },
      cta: ['Tell us about your business and what your new website should achieve.'],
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
        counter: 'Каталог · Кошик · Оплата',
        lead: 'Створюємо інтернет-магазини, у яких покупцеві легко знайти товар, оцінити пропозицію та оформити замовлення, а вам – керувати продажами.',
        tags: ['Каталог', 'Кошик', 'Оплата', 'Доставка', 'Shopify'],
      },
      audience: {
        title: 'Коли потрібен інтернет-магазин',
        lead: 'Структура магазину враховує ваш асортимент і звички покупців, допомагаючи їм легко знаходити й замовляти товари.',
        items: [
          { title: 'Починаєте онлайн-продажі', text: 'Потрібен власний канал продажів із каталогом, оплатою та зрозумілими умовами доставки.' },
          { title: 'Покращення магазину', text: 'Потрібно спростити навігацію в каталозі та шлях покупця до оформлення замовлення.' },
          { title: 'Продаєте через соцмережі', text: 'Хочете зменшити кількість ручних операцій і дати клієнтам можливість замовляти самостійно.' },
        ],
      },
      projects: {
        title: 'Від каталогу до покупки',
        lead: 'Проєктуємо шлях покупця з урахуванням асортименту та особливостей продажів.',
        clientGroup: '',
        ownGroup: 'Інші проєкти',
        more: 'Показати більше проєктів',
        feature: {
          what: 'Інтерфейс магазину товарів для позашляхової техніки.',
          did: 'Дизайн інтернет-магазину: каталог, підбір за авто, кошик',
          industry: 'Авто й off-road',
        },
        cards: [
          { meta: 'E-commerce · Застосунок', text: 'Маркетплейс вражень з AI-компаньйоном Atlas.' },
          { meta: 'Освіта й культура · Застосунок', text: 'Концепція цифрового продукту для читачів.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Знайомство і вимоги', text: 'Вивчаємо асортимент, покупців і процес продажів. Узгоджуємо платформу, функції, бюджет та строки.' },
          { title: 'Каталог і сценарії покупки', text: 'Плануємо категорії, фільтри, картки товарів, кошик, оплату та доставку. Визначаємо необхідні інтеграції.' },
          { title: 'Дизайн і розробка', text: 'Створюємо адаптивні макети, узгоджуємо їх і реалізуємо магазин на обраній платформі. Підключаємо погоджені функції.' },
          { title: 'Тестування і запуск', text: 'Перевіряємо оформлення замовлення, оплату, доставку та мобільну версію. Запускаємо магазин і показуємо, як керувати товарами та замовленнями.' },
        ],
      },
      pricing: {
        lead: 'Нижче – орієнтири для планування бюджету. Остаточну вартість визначаємо після обговорення завдання та обсягу робіт.',
        plans: [
          {
            title: 'Shopify Старт',
            for: 'Щоб швидко почати продавати онлайн на перевіреній платформі.',
            price: eur('2 900'),
            items: ['Готова тема Shopify, налаштована під ваш бренд', 'До 30 товарів', 'Каталог, кошик, оплата й доставка', 'Магазин зручний на комп’ютері й телефоні', 'Інструкція, як додавати товари', '2 раунди правок'],
            action: 'Обговорити Shopify Старт',
          },
          {
            title: 'Shopify з індивідуальним дизайном',
            for: 'Коли магазин має виглядати так само впізнавано, як ваш бренд.',
            price: eur('5 100'),
            items: ['Індивідуальний дизайн головної, каталогу й картки товару', 'До 50 товарів', 'Каталог, фільтри й картка товару', 'Кошик, оплата й доставка', 'Дизайн для комп’ютера й телефона', 'Інструкція, як додавати товари', '3 раунди правок на кожному етапі'],
            action: 'Обговорити магазин на Shopify',
          },
          {
            title: 'Магазин на власному коді',
            for: 'Для особливих вимог: нестандартний каталог, інтеграції, власна логіка. Дизайн робить Lindigo, розробку – розробник-партнер. Ви працюєте з однією командою і маєте один контакт.',
            price: eur('14 900'),
            items: ['Аналіз задач магазину й сценаріїв покупців', 'Індивідуальний дизайн для комп’ютера й телефона', 'Каталог і фільтри під ваші товари', 'Кошик, оплата й доставка', 'Особистий кабінет покупця', 'Розробка, тестування й підключення домену', '3 раунди правок на кожному етапі'],
            action: 'Обговорити магазин',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Більше товарів, мови й перенесення зі старого магазину оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Потрібен інший обсяг робіт?',
          text: 'Розрахуємо вартість відповідно до вашого завдання.',
          action: 'Отримати розрахунок',
        },
      },
      faq: {
        title: 'Питання про магазини',
        items: [
          { q: 'Shopify чи власний код: що обрати?', a: 'Залежить від асортименту, функцій, бюджету та витрат на підтримку. Також працюємо з WordPress/WooCommerce.' },
          { q: 'Чи можна перенести товари з іншого магазину?', a: 'Так. Переносимо товари, категорії й фото зі старого магазину або таблиці. Обсяг перенесення оцінюємо окремо до початку роботи.' },
          { q: 'Хто додає товари до магазину?', a: 'Перші товари додаємо ми, а далі показуємо, як робити це самим. Якщо товарів багато, можемо завантажити їх з таблиці.' },
          { q: 'Які способи оплати можна підключити?', a: 'Банківські картки, Apple Pay і Google Pay, PayPal та інші сервіси, які підтримує обрана платформа. Підбираємо їх під вашу країну й покупців.' },
          { q: 'Чи можна продавати в інших країнах?', a: 'Так. Налаштовуємо кілька мов, валют і правила доставки для різних країн. Додаткові мови оцінюємо окремо.' },
          { q: 'Скільки часу займає створення магазину?', a: 'Це залежить від платформи, кількості товарів і потрібних інтеграцій. Після брифу ми визначаємо етапи й узгоджуємо терміни.' },
          { q: 'Чи допомагаєте після запуску?', a: 'Так. Відповідаємо на питання, допомагаємо з новими розділами й змінами. Обсяг підтримки узгоджуємо окремо.' },
        ],
      },
      cta: ['Розкажіть про ваш асортимент і те, як ви плануєте продавати онлайн.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Boutiques en ligne sur Shopify ou sur mesure – Lindigo Design Studio' },
      hero: {
        crumb: 'Boutiques en ligne',
        titleMain: 'Boutiques',
        titleSub: 'en ligne',
        counter: 'Catalogue · Panier · Paiement',
        lead: 'Nous créons des boutiques en ligne où vos clients trouvent facilement leurs produits, découvrent votre offre et passent commande, tandis que vous gérez vos ventes.',
        tags: ['Catalogue', 'Panier', 'Paiement', 'Livraison', 'Shopify'],
      },
      audience: {
        title: 'Quand créer une boutique en ligne',
        lead: 'La structure de votre boutique tient compte de votre catalogue et des habitudes d’achat pour faciliter la recherche et la commande.',
        items: [
          { title: 'Lancement des ventes en ligne', text: 'Créez votre propre canal de vente avec catalogue, paiement et conditions de livraison claires.' },
          { title: 'Optimisation de la boutique', text: 'Simplifiez la navigation dans le catalogue et le parcours jusqu’à la commande.' },
          { title: 'Vente via les réseaux sociaux', text: 'Réduisez les opérations manuelles et permettez à vos clients de commander en autonomie.' },
        ],
      },
      projects: {
        title: 'Du catalogue à l’achat',
        lead: 'Nous concevons le parcours d’achat selon votre assortiment et votre modèle de vente.',
        clientGroup: '',
        ownGroup: 'Autres projets',
        more: 'Toutes les réalisations',
        feature: {
          what: 'Interface de boutique pour équipements tout-terrain.',
          did: 'Design de la boutique en ligne\u00A0: catalogue, recherche par véhicule, panier',
          industry: 'Auto et tout-terrain',
        },
        cards: [
          { meta: 'E-commerce · Application mobile', text: 'Une marketplace d’expériences avec Atlas, un compagnon IA.' },
          { meta: 'Éducation et culture · Application mobile', text: 'Concept de produit numérique pour les lecteurs.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Découverte et besoins', text: 'Nous étudions vos produits, vos clients et votre processus de vente, puis définissons la plateforme, les fonctionnalités, le budget et les délais.' },
          { title: 'Catalogue et parcours d’achat', text: 'Nous organisons les catégories, filtres, fiches produits, panier, paiement et livraison, puis identifions les intégrations nécessaires.' },
          { title: 'Design et développement', text: 'Nous créons les maquettes adaptatives, les validons ensemble et développons la boutique sur la plateforme choisie avec les fonctionnalités convenues.' },
          { title: 'Tests et mise en ligne', text: 'Nous testons la commande, le paiement, la livraison et l’affichage mobile, lançons la boutique et vous montrons comment gérer produits et commandes.' },
        ],
      },
      pricing: {
        lead: 'Ces tarifs de départ vous aident à prévoir votre budget. Le prix définitif est établi après échange sur vos besoins et le périmètre du projet.',
        plans: [
          {
            title: 'Shopify Starter',
            for: 'Pour commencer rapidement à vendre en ligne sur une plateforme éprouvée.',
            price: eur('2 900'),
            items: ['Thème Shopify existant, personnalisé aux couleurs de votre marque', 'Jusqu’à 30 produits', 'Catalogue, panier, paiement et livraison', 'Boutique adaptée à la navigation sur ordinateur et mobile', 'Guide pour ajouter vos produits', '2 séries de modifications'],
            action: 'Discuter de Shopify Starter',
          },
          {
            title: 'Boutique Shopify au design sur mesure',
            for: 'Pour une boutique en ligne aussi reconnaissable que votre marque.',
            price: eur('5 100'),
            items: ['Design sur mesure de la page d’accueil, du catalogue et de la fiche produit', 'Jusqu’à 50 produits', 'Catalogue, filtres et fiche produit', 'Panier, paiement et livraison', 'Design pour ordinateur et mobile', 'Guide pour ajouter vos produits', '3 séries de modifications à chaque étape'],
            action: 'Discuter de votre boutique Shopify',
          },
          {
            title: 'Boutique e-commerce développée sur mesure',
            for: 'Pour des besoins spécifiques : catalogue personnalisé, intégrations et logique métier sur mesure. Lindigo réalise le design et notre développeur partenaire assure le développement. Vous travaillez avec une seule équipe et disposez d’un interlocuteur unique.',
            price: eur('14 900'),
            items: ['Analyse des besoins de la boutique et des parcours d’achat', 'Design sur mesure pour ordinateur et mobile', 'Catalogue et filtres adaptés à vos produits', 'Panier, paiement et livraison', 'Espace client', 'Développement, tests et connexion du nom de domaine', '3 séries de modifications à chaque étape'],
            action: 'Discuter de votre boutique',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les produits supplémentaires, les langues et la reprise d’une ancienne boutique font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: 'Vous souhaitez une prestation sur mesure\u00A0?',
          text: 'Nous établissons un devis adapté à vos besoins.',
          action: 'Demander un devis',
        },
      },
      faq: {
        title: 'Questions sur les boutiques en ligne',
        items: [
          { q: 'Shopify ou développement sur mesure\u00A0: que choisir\u00A0?', a: 'Le choix dépend du catalogue, des fonctionnalités, du budget et des coûts de maintenance. Nous travaillons aussi avec WordPress/WooCommerce.' },
          { q: 'Pouvez-vous transférer les produits d’une autre boutique\u00A0?', a: 'Oui, lorsque les données peuvent être exportées. La migration fait l’objet d’une estimation distincte.' },
          { q: 'Qui ajoute les produits à la boutique\u00A0?', a: 'Le contenu initial est défini dans le devis. Après le lancement, vous pouvez gérer le catalogue en autonomie.' },
          { q: 'Quels moyens de paiement pouvez-vous intégrer\u00A0?', a: 'Nous sélectionnons les services de paiement disponibles selon le pays, la plateforme et les besoins de votre activité.' },
          { q: 'Puis-je vendre à l’international\u00A0?', a: 'Oui, en prévoyant les langues, devises, modalités de livraison et exigences fiscales adaptées.' },
          { q: 'Combien de temps faut-il pour créer une boutique\u00A0?', a: 'Les délais dépendent du catalogue, des intégrations et de la disponibilité des contenus.' },
          { q: 'Proposez-vous un accompagnement après le lancement\u00A0?', a: 'Nous définissons la période de garantie et les modalités de suivi avant le début des travaux.' },
        ],
      },
      cta: ['Parlez-nous de votre assortiment et de votre projet de vente en ligne.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Online Shops on Shopify or Custom Code – Lindigo Design Studio' },
      hero: {
        crumb: 'Online shops',
        titleMain: 'Online',
        titleSub: 'shops',
        counter: 'Catalogue · Cart · Checkout',
        lead: 'We create online stores where customers can easily find products, explore your offer and place orders, while you manage sales.',
        tags: ['Catalogue', 'Cart', 'Payment', 'Delivery', 'Shopify'],
      },
      audience: {
        title: 'When you need an online store',
        lead: 'Your store structure reflects your product range and shopping habits, helping customers find and order products easily.',
        items: [
          { title: 'Starting online sales', text: 'Create your own sales channel with a catalogue, payment and clear delivery terms.' },
          { title: 'Store improvement', text: 'Simplify catalogue navigation and the journey to checkout.' },
          { title: 'Selling through social media', text: 'Reduce manual tasks and let customers place orders independently.' },
        ],
      },
      projects: {
        title: 'From catalogue to purchase',
        lead: 'We design the shopping journey around your product range and sales model.',
        clientGroup: '',
        ownGroup: 'Other projects',
        more: 'All projects',
        feature: {
          what: 'Online store interface for off-road equipment.',
          did: 'Online shop design: catalogue, search by vehicle, cart',
          industry: 'Auto & off-road',
        },
        cards: [
          { meta: 'E-commerce · Mobile app', text: 'An experience marketplace with Atlas, an AI companion.' },
          { meta: 'Education & culture · Mobile app', text: 'Digital product concept for readers.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Discovery & requirements', text: 'We study your products, customers and sales process, then agree on platform, features, budget and timing.' },
          { title: 'Catalogue & shopping journeys', text: 'We plan categories, filters, product pages, cart, payment and delivery, and identify required integrations.' },
          { title: 'Design & development', text: 'We create responsive designs, obtain approval and build the store on the chosen platform with agreed features.' },
          { title: 'Testing & launch', text: 'We test checkout, payment, delivery and mobile layouts, launch the store and show you how to manage products and orders.' },
        ],
      },
      pricing: {
        lead: 'Use these starting prices to plan your budget. We confirm the final price after discussing your brief and scope.',
        plans: [
          {
            title: 'Shopify Starter',
            for: 'Start selling online quickly with a proven platform.',
            price: eur('2 900'),
            items: ['An existing Shopify theme customised for your brand', 'Up to 30 products', 'Catalogue, shopping cart, payments and delivery', 'A store designed for desktop and mobile use', 'Guide to adding products', '2 rounds of revisions'],
            action: 'Discuss Shopify Starter',
          },
          {
            title: 'Custom-designed Shopify store',
            for: 'When your online store needs to be as distinctive as your brand.',
            price: eur('5 100'),
            items: ['Custom design for the homepage, catalogue and product page', 'Up to 50 products', 'Catalogue, filters and product page', 'Shopping cart, payments and delivery', 'Desktop and mobile design', 'Guide to adding products', '3 rounds of revisions at each stage'],
            action: 'Discuss your Shopify store',
          },
          {
            title: 'Custom-built online store',
            for: 'For specific requirements: bespoke catalogues, integrations and custom business logic. Lindigo handles the design, and our development partner handles the build. You work with one team and have a single point of contact.',
            price: eur('14 900'),
            items: ['Analysis of store requirements and customer journeys', 'Custom desktop and mobile design', 'Catalogue and filters tailored to your products', 'Shopping cart, payments and delivery', 'Customer account area', 'Development, testing and domain connection', '3 rounds of revisions at each stage'],
            action: 'Discuss your online store',
          },
        ],
        note: 'The starting price covers the work listed on each card. Extra products, languages and migration from an old shop are quoted separately and agreed before work begins.',
        banner: {
          title: 'Looking for a different scope?',
          text: 'We will prepare a quote tailored to your brief.',
          action: 'Get a quote',
        },
      },
      faq: {
        title: 'E-commerce questions',
        items: [
          { q: 'Shopify or custom code: which should I choose?', a: 'It depends on your range, features, budget and maintenance costs. We also work with WordPress/WooCommerce.' },
          { q: 'Can you migrate products from another store?', a: 'Yes, when data export is available. We assess migration separately.' },
          { q: 'Who adds products to the store?', a: 'We agree on initial content in the proposal. After launch, you can manage the catalogue yourself.' },
          { q: 'Which payment methods can you integrate?', a: 'We select available payment services according to country, platform and business needs.' },
          { q: 'Can I sell internationally?', a: 'Yes, with appropriate language versions, currencies, delivery and tax requirements.' },
          { q: 'How long does it take to build a store?', a: 'Timing depends on the catalogue, integrations and content readiness.' },
          { q: 'Do you provide support after launch?', a: 'We define the warranty period and ongoing support terms before work begins.' },
        ],
      },
      cta: ['Tell us about your product range and how you plan to sell online.'],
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
        lead: 'Створюємо логотипи та фірмовий стиль, які відображають характер вашого бізнесу й допомагають клієнтам упізнавати бренд у різних точках контакту.',
        tags: ['Логотипи', 'Логобуки', 'Фірмовий стиль', 'Брендбуки', 'Пакування'],
      },
      audience: {
        title: 'Коли потрібен брендинг',
        lead: 'Брендинг допомагає сформувати образ нового бізнесу або адаптувати наявний стиль до нового етапу розвитку.',
        items: [
          { title: 'Новий бізнес', text: 'Потрібна візуальна ідентичність, з якою можна впевнено представити компанію на ринку.' },
          { title: 'Ребрендинг', text: 'Бізнес розвивається, і його візуальний образ потребує оновлення відповідно до нового позиціонування.' },
          { title: 'Розвиток фірмового стилю', text: 'Потрібні спільні правила оформлення сайту, упаковки, документів і соцмереж.' },
        ],
      },
      projects: {
        title: 'Від логотипа до цілісної айдентики',
        lead: 'Різні за характером бренди потребують різних візуальних рішень.',
        clientGroup: '',
        ownGroup: 'Інші проєкти',
        more: 'Усі роботи',
        feature: {
          what: 'Айдентика аналітичного продукту та оформлення корпоративних матеріалів.',
          did: 'Логотип, фірмовий стиль, презентації й друковані матеріали',
          industry: 'Фінанси й аналітика',
        },
        cards: [
          { meta: 'Квіти й подарунки · Логобук', text: 'Візуальна ідентичність квіткового магазину, натхненна характером його асортименту.' },
          { meta: 'Салон краси · Логотип', text: 'Логотип і фірмовий стиль для салону краси в Каннах.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Знайомство і стратегія', text: 'Обговорюємо позиціонування, аудиторію та завдання бренду. Визначаємо обсяг робіт, бюджет і строки. Після узгодження умов починаємо дослідження.' },
          { title: 'Візуальна концепція', text: 'Формуємо мудборд, досліджуємо графічні напрями й презентуємо ескізи логотипа. Разом обираємо концепцію для розвитку.' },
          { title: 'Айдентика і носії', text: 'Доопрацьовуємо логотип, підбираємо кольори, шрифти та графіку. Перевіряємо, як стиль працює на погоджених носіях.' },
          { title: 'Передача матеріалів', text: 'Готуємо фінальні файли та правила використання айдентики відповідно до пакета. Пояснюємо, як застосовувати стиль у друці й цифровому середовищі.' },
        ],
      },
      pricing: {
        lead: 'Нижче – орієнтири для планування бюджету. Остаточну вартість визначаємо після обговорення завдання та обсягу робіт.',
        plans: [
          {
            title: 'Логотип',
            for: 'Для нового бізнесу, якому потрібен впізнаваний знак.',
            price: eur('1 100'),
            items: ['Аналіз конкурентів', 'Мудборд і погоджений напрям', 'Логотип у кількох версіях', 'Кольори логотипа', 'Логобук з правилами використання', '3 раунди правок'],
            action: 'Обговорити логотип',
          },
          {
            title: 'Візуальна айдентика',
            for: 'Щоб бренд виглядав однаково на сайті, візитці й у соцмережах.',
            price: eur('2 550'),
            items: ['Усе з пакета «Логотип»', 'Палітра та пара шрифтів', 'Графічний елемент або патерн', 'Макети візитки й соцмереж', 'Файли для друку й екрана', '3 раунди правок на кожному етапі'],
            action: 'Обговорити айдентику',
          },
          {
            title: 'Повний брендинг',
            for: 'Для компаній, яким потрібні чіткі правила для команди й підрядників.',
            price: eur('4 450'),
            items: ['Усе з пакета «Візуальна айдентика»', 'Брендбук з правилами для всіх носіїв', 'Тон спілкування бренду', 'Шаблони презентації та соцмереж', 'Макети друкованих матеріалів', '3 раунди правок на кожному етапі'],
            action: 'Обговорити брендинг',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Додаткові носії оцінюємо окремо й узгоджуємо до початку роботи.',
        banner: {
          title: 'Потрібен інший обсяг робіт?',
          text: 'Розрахуємо вартість відповідно до вашого завдання.',
          action: 'Отримати розрахунок',
        },
      },
      faq: {
        title: 'Питання про брендинг',
        items: [
          { q: 'Чим логобук відрізняється від брендбука?', a: 'Логобук пояснює, як використовувати логотип. Брендбук охоплює ширшу систему: кольори, типографіку, графіку та правила оформлення носіїв.' },
          { q: 'Скільки варіантів логотипа я побачу?', a: 'Спершу показуємо кілька напрямів, а потім доводимо до ладу той, що ви оберете. Кількість варіантів і раундів правок указана в картці кожної послуги.' },
          { q: 'Коли можна починати роботу?', a: 'Після погодження обсягу робіт, умов і передоплати. Дату початку узгоджуємо під час першої розмови.' },
          { q: 'Чи можна оновити наявний логотип?', a: 'Так. Якщо клієнти вже впізнають ваш знак, зберігаємо головне й оновлюємо форму, кольори чи шрифт.' },
          { q: 'У яких форматах я отримаю файли?', a: 'Векторні файли для друку (SVG, PDF, EPS) і растрові для екрана (PNG), у кольоровій, чорній і білій версіях.' },
          { q: 'Скільки часу займає брендинг?', a: 'Це залежить від пакета й кількості носіїв. Після брифу ми визначаємо етапи й узгоджуємо терміни.' },
          { q: 'Чи робите ви сайт після брендингу?', a: 'Так. Після брендингу можемо зробити сайт або інтернет-магазин у тому самому стилі. Це окремі послуги з власною ціною.' },
        ],
      },
      cta: ['Розкажіть, яким ви бачите свій бренд і що хочете змінити в його візуальному образі.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Identité de marque et logos\u00A0: logobook, charte graphique, brandbook – Lindigo Design Studio' },
      hero: {
        crumb: 'Identité de marque et logos',
        titleMain: 'Branding',
        titleSub: 'et logos',
        counter: 'Logo · Identité · Guide du logo',
        lead: 'Nous créons des logos et des identités visuelles qui reflètent votre entreprise et permettent à vos clients de reconnaître votre marque sur tous vos supports.',
        tags: ['Logos', 'Logobooks', 'Identité visuelle', 'Brandbooks', 'Packaging'],
      },
      audience: {
        title: 'Quand repenser votre identité',
        lead: 'Le branding permet de construire l’image d’une nouvelle entreprise ou d’adapter son identité à une nouvelle étape de développement.',
        items: [
          { title: 'Nouvelle entreprise', text: 'Construisez une identité visuelle pour présenter votre entreprise avec assurance.' },
          { title: 'Refonte de marque', text: 'Faites évoluer votre identité visuelle au rythme de votre entreprise et de son positionnement.' },
          { title: 'Développement de l’identité visuelle', text: 'Harmonisez votre site, vos emballages, vos documents et vos réseaux sociaux.' },
        ],
      },
      projects: {
        title: 'Du logo à une identité cohérente',
        lead: 'Chaque personnalité de marque appelle des solutions visuelles adaptées.',
        clientGroup: '',
        ownGroup: 'Autres projets',
        more: 'Toutes les réalisations',
        feature: {
          what: 'Identité visuelle d’un produit d’analyse et supports institutionnels.',
          did: 'Logo, identité visuelle, présentations et supports imprimés',
          industry: 'Finance et analyse',
        },
        cards: [
          { meta: 'Fleurs et cadeaux · Logobook', text: 'Identité visuelle d’un fleuriste, inspirée de son univers floral.' },
          { meta: 'Salon de beauté · Logo', text: 'Logo et identité visuelle pour un salon de beauté à Cannes.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Découverte et stratégie', text: 'Nous échangeons sur le positionnement, le public et les objectifs, définissons le périmètre, le budget et les délais, puis lançons la recherche.' },
          { title: 'Concept visuel', text: 'Nous créons un moodboard, explorons des pistes graphiques et présentons des esquisses de logo. Ensemble, nous choisissons le concept à développer.' },
          { title: 'Identité et supports', text: 'Nous affinons le logo, choisissons les couleurs, la typographie et les éléments graphiques, puis vérifions leur application sur les supports convenus.' },
          { title: 'Livraison', text: 'Nous préparons les fichiers finaux et les règles d’utilisation selon l’offre choisie, puis expliquons leur application sur les supports imprimés et numériques.' },
        ],
      },
      pricing: {
        lead: 'Ces tarifs de départ vous aident à prévoir votre budget. Le prix définitif est établi après échange sur vos besoins et le périmètre du projet.',
        plans: [
          {
            title: 'Création de logo',
            for: 'Pour une nouvelle entreprise qui souhaite disposer d’un signe distinctif et reconnaissable.',
            price: eur('1 100'),
            items: ['Analyse de la concurrence', 'Planche d’inspiration et direction créative validée', 'Logo en plusieurs versions', 'Couleurs du logo', 'Guide d’utilisation du logo', '3 séries de modifications'],
            action: 'Discuter de votre logo',
          },
          {
            title: 'Identité visuelle',
            for: 'Pour assurer une image de marque cohérente sur votre site, vos cartes de visite et vos réseaux sociaux.',
            price: eur('2 550'),
            items: ['Tous les éléments de l’offre « Création de logo »', 'Palette de couleurs et association de deux typographies', 'Élément graphique ou motif', 'Maquettes de carte de visite et de visuels pour les réseaux sociaux', 'Fichiers pour l’impression et les supports numériques', '3 séries de modifications à chaque étape'],
            action: 'Discuter de votre identité visuelle',
          },
          {
            title: 'Branding complet',
            for: 'Pour les entreprises qui souhaitent disposer de règles claires à destination de leurs équipes et prestataires.',
            price: eur('4 450'),
            items: ['Tous les éléments de l’offre « Identité visuelle »', 'Charte de marque avec les règles d’utilisation sur tous les supports', 'Ton de communication de la marque', 'Modèles de présentation et de publications pour les réseaux sociaux', 'Maquettes de supports imprimés', '3 séries de modifications à chaque étape'],
            action: 'Discuter de votre branding',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les supports supplémentaires font l’objet d’un devis distinct, validé avant le début des travaux.',
        banner: {
          title: 'Vous souhaitez une prestation sur mesure\u00A0?',
          text: 'Nous établissons un devis adapté à vos besoins.',
          action: 'Demander un devis',
        },
      },
      faq: {
        title: 'Questions sur le branding',
        items: [
          { q: 'Quelle différence entre un guide du logo et une charte graphique\u00A0?', a: 'Le guide du logo précise son utilisation. La charte graphique couvre un système plus large\u00A0: couleurs, typographie, graphisme et règles d’application.' },
          { q: 'Combien de propositions de logo vais-je recevoir\u00A0?', a: 'Le nombre de concepts est précisé dans le devis avant le début du projet.' },
          { q: 'Quand pouvons-nous commencer\u00A0?', a: 'Après validation du brief, des délais et des modalités de paiement.' },
          { q: 'Pouvez-vous moderniser un logo existant\u00A0?', a: 'Oui. Nous identifions les éléments à conserver pour préserver la reconnaissance de la marque.' },
          { q: 'Quels formats de fichiers vais-je recevoir\u00A0?', a: 'Nous préparons les formats vectoriels et matriciels adaptés aux usages imprimés et numériques convenus.' },
          { q: 'Combien de temps prend un projet de branding\u00A0?', a: 'Les délais dépendent du nombre de supports et du niveau de développement de l’identité. Ils sont précisés dans le devis.' },
          { q: 'Pouvez-vous créer un site après le branding\u00A0?', a: 'Oui. Nous pouvons créer votre site dans la continuité de la nouvelle identité visuelle.' },
        ],
      },
      cta: ['Décrivez-nous votre vision de la marque et les évolutions souhaitées pour son image.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Branding and Logos: Logobook, Visual Identity, Brandbook – Lindigo Design Studio' },
      hero: {
        crumb: 'Branding and logos',
        titleMain: 'Branding',
        titleSub: 'and logos',
        counter: 'Logo · Identity · Logo guidelines',
        lead: 'We create logos and visual identities that reflect your business and help customers recognise your brand across touchpoints.',
        tags: ['Logos', 'Logobooks', 'Visual identity', 'Brandbooks', 'Packaging'],
      },
      audience: {
        title: 'When you need branding',
        lead: 'Branding helps establish the image of a new business or adapt an existing identity to its next stage of growth.',
        items: [
          { title: 'New business', text: 'Build a visual identity to introduce your company to the market with confidence.' },
          { title: 'Rebranding', text: 'Update your visual identity as your business evolves and its positioning changes.' },
          { title: 'Visual identity development', text: 'Establish consistent design guidelines for your website, packaging, documents and social media.' },
        ],
      },
      projects: {
        title: 'From logo to cohesive identity',
        lead: 'Brands with different personalities call for different visual solutions.',
        clientGroup: '',
        ownGroup: 'Other projects',
        more: 'All projects',
        feature: {
          what: 'Visual identity for an analytics product and corporate materials.',
          did: 'Logo, visual identity, presentations and print materials',
          industry: 'Finance & Analytics',
        },
        cards: [
          { meta: 'Flowers & gifts · Logobook', text: 'Visual identity for a flower shop, inspired by its floral range.' },
          { meta: 'Beauty salon · Logo', text: 'A logo and visual identity for a beauty salon in Cannes.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Discovery & strategy', text: 'We discuss positioning, audience and brand objectives, agree on scope, budget and timing, then begin research.' },
          { title: 'Visual concept', text: 'We build a moodboard, explore graphic directions and present logo sketches. Together we choose a concept to develop.' },
          { title: 'Identity & applications', text: 'We refine the logo, select colours, typography and graphics, and check how the identity works across agreed applications.' },
          { title: 'Handover', text: 'We prepare final files and identity guidelines according to your package and explain how to use them in print and digital media.' },
        ],
      },
      pricing: {
        lead: 'Use these starting prices to plan your budget. We confirm the final price after discussing your brief and scope.',
        plans: [
          {
            title: 'Logo design',
            for: 'For a new business that needs a recognisable brand mark.',
            price: eur('1 100'),
            items: ['Competitor analysis', 'Moodboard and agreed creative direction', 'Logo in several versions', 'Logo colours', 'Logo usage guidelines', '3 rounds of revisions'],
            action: 'Discuss your logo',
          },
          {
            title: 'Visual identity',
            for: 'Give your brand a consistent look across your website, business cards and social media.',
            price: eur('2 550'),
            items: ['Everything in the Logo design package', 'Colour palette and typeface pairing', 'Graphic element or pattern', 'Business card and social media layouts', 'Print and digital files', '3 rounds of revisions at each stage'],
            action: 'Discuss your visual identity',
          },
          {
            title: 'Full branding',
            for: 'For companies that need clear guidelines for their teams and external partners.',
            price: eur('4 450'),
            items: ['Everything in the Visual identity package', 'Brand guidelines covering all applications', 'Brand tone of voice', 'Presentation and social media templates', 'Print material layouts', '3 rounds of revisions at each stage'],
            action: 'Discuss your branding',
          },
        ],
        note: 'The starting price covers the work listed on each card. Additional applications are quoted separately and agreed before work begins.',
        banner: {
          title: 'Looking for a different scope?',
          text: 'We will prepare a quote tailored to your brief.',
          action: 'Get a quote',
        },
      },
      faq: {
        title: 'Branding questions',
        items: [
          { q: 'How do logo guidelines differ from brand guidelines?', a: 'Logo guidelines explain logo usage. Brand guidelines cover a broader system: colours, typography, graphics and application rules.' },
          { q: 'How many logo concepts will I see?', a: 'We specify the number of concepts in the proposal before work begins.' },
          { q: 'When can we start?', a: 'Once the brief, timeline and payment terms are agreed.' },
          { q: 'Can you update an existing logo?', a: 'Yes. We identify which elements to retain to preserve brand recognition.' },
          { q: 'Which file formats will I receive?', a: 'We prepare vector and raster formats for the agreed print and digital uses.' },
          { q: 'How long does branding take?', a: 'Timing depends on the number of applications and depth of identity development. We confirm it in the proposal.' },
          { q: 'Can you create a website after branding?', a: 'Yes. We can develop your website using the new visual identity.' },
        ],
      },
      cta: ['Tell us how you envision your brand and what you would like to change about its visual image.'],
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
        lead: 'Створюємо фото й відео для сайтів, каталогів, рекламних кампаній та соцмереж. Плануємо візуальний контент відповідно до характеру бренду й завдань комунікації.',
        tags: ['Товари', 'Портрети', 'Lifestyle', 'Соцмережі', 'Події'],
      },
      audience: {
        title: 'Коли потрібні фото',
        lead: 'Візуальний контент допомагає показати продукт, познайомити з командою та передати атмосферу бренду.',
        items: [
          { title: 'Сайт або магазин', text: 'Потрібні фотографії, які допомагають розглянути товар або зрозуміти вашу послугу.' },
          { title: 'Соцмережі', text: 'Потрібна серія матеріалів у єдиному стилі для регулярної комунікації з аудиторією.' },
          { title: 'Запуск продукту', text: 'Потрібен контент для презентації новинки, рекламної кампанії або каталогу.' },
        ],
      },
      projects: {
        title: 'Фотографії з характером',
        lead: 'Підбираємо візуальну мову зйомки під продукт, аудиторію та майбутні формати публікації.',
        clientGroup: 'Клієнтські зйомки',
        ownGroup: 'Інші зйомки',
        more: 'Усі роботи',
        feature: {
          what: 'Іміджева зйомка для особистого бренду.',
          did: 'Зйомка, обробка, фото для сайту й соцмереж',
          industry: 'Lifestyle',
        },
        cards: [
          { title: 'Квіткова композиція', meta: 'Квіти й подарунки · Контент', text: 'Предметна фотографія з акцентом на фактуру, колір і композицію.' },
          { title: 'Чоловіча мода', meta: 'Fashion · Репортаж', text: 'Fashion-зйомка з акцентом на образ і деталі.' },
          { title: 'Подія', meta: 'Події · Декор', text: 'Репортажні та постановочні кадри.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Завдання і формат', text: 'Обговорюємо, де використовуватиметься контент, які кадри потрібні та яке враження вони мають створювати. Узгоджуємо бюджет і строки.' },
          { title: 'Концепція і підготовка', text: 'Готуємо мудборд, план кадрів, підбираємо локацію, світло та реквізит. Узгоджуємо організаційні деталі.' },
          { title: 'Зйомка і відбір', text: 'Працюємо за погодженою концепцією, залишаючи простір для вдалих творчих рішень. Відбираємо матеріали для фінальної обробки.' },
          { title: 'Обробка і передача', text: 'Виконуємо кольорокорекцію, ретуш або монтаж відповідно до замовлення. Передаємо готові матеріали у форматах для погоджених каналів.' },
        ],
      },
      pricing: {
        lead: 'Нижче – орієнтири для планування бюджету. Остаточну вартість визначаємо після обговорення завдання та обсягу робіт.',
        plans: [
          {
            title: 'Зйомка на пів дня',
            for: 'Для товарів, портретів команди або невеликої серії для сайту.',
            price: eur('650'),
            items: ['До 4 годин зйомки', 'Список кадрів і план зйомки', 'Від 50 оброблених фото', 'Обробка в одному стилі', 'Файли для сайту й соцмереж'],
            action: 'Обговорити зйомку',
          },
          {
            title: 'Зйомка на день',
            for: 'Для каталогу, кількох локацій або великої серії.',
            price: eur('1 250'),
            items: ['До 8 годин зйомки', 'Мудборд і план дня', 'До 3 локацій або кілька образів', 'Від 100 оброблених фото', 'Обробка в одному стилі', 'Файли для сайту, друку й соцмереж'],
            action: 'Обговорити день зйомки',
          },
          {
            title: 'Предметна зйомка',
            for: 'Ваш товар у студії та в різних сценах – для сайту, магазину й соцмереж.',
            price: eur('750'),
            items: ['Зйомка до 15 товарів у студії', 'Каталожні фото на однаковому фоні: від 3 ракурсів на товар', '10 AI-сцен з вашим справжнім товаром: інтер’єр, природа, сезонні образи', 'Обробка в одному стилі', 'Формати для сайту, маркетплейсів і соцмереж'],
            action: 'Обговорити предметну зйомку',
          },
        ],
        note: 'Стартова ціна охоплює роботи, перелічені в картці. Короткі відео, розширену ретуш і кілька днів зйомки оцінюємо окремо й узгоджуємо до початку роботи. Зйомки в Нормандії – без доплати за дорогу. В інших регіонах вартість дороги узгоджуємо окремо.',
        banner: {
          title: 'Потрібен інший обсяг робіт?',
          text: 'Розрахуємо вартість відповідно до вашого завдання.',
          action: 'Отримати розрахунок',
        },
      },
      faq: {
        title: 'Питання про зйомку',
        items: [
          { q: 'Чи потрібна студія для зйомки?', a: 'Формат зйомки визначає концепція: обираємо студію, локацію клієнта або інший відповідний простір.' },
          { q: 'Скільки фото я отримаю?', a: 'Кількість залежить від тривалості зйомки й списку кадрів. Орієнтовний обсяг узгоджуємо до зйомки, а після відбору ви отримуєте всі погоджені фото в обробці.' },
          { q: 'Чи знімаєте ви відео?', a: 'Так, короткі відео для сайту й соцмереж можемо зняти разом з фото. Їх оцінюємо окремо.' },
          { q: 'Чи проводите ви предметну зйомку?', a: 'Так. Знімаємо товари на однаковому фоні для каталогу або в інтер’єрі, щоб показати, як ними користуються.' },
          { q: 'Де ви проводите зйомки?', a: 'У вашому просторі, на вулиці або в орендованій студії. Локацію обираємо разом на етапі підготовки.' },
          { q: 'Коли я отримаю готові фото?', a: 'Це залежить від кількості кадрів і обсягу обробки. Терміни узгоджуємо до зйомки.' },
          { q: 'Чи можна використовувати фото в рекламі?', a: 'Так. Умови використання, зокрема в рекламі, фіксуємо в договорі до початку роботи.' },
        ],
      },
      cta: ['Розкажіть, що потрібно показати, для кого створюється контент і де ви плануєте його використовувати.'],
    },
    // TODO relecture FR
    fr: {
      meta: { title: 'Photo et contenu pour sites, boutiques et réseaux sociaux – Lindigo Design Studio' },
      hero: {
        crumb: 'Photo et contenu',
        titleMain: 'Photo',
        titleSub: 'et contenu',
        counter: 'Photo · Vidéo · Contenu IA',
        lead: 'Nous créons des photos et vidéos pour les sites web, catalogues, campagnes publicitaires et réseaux sociaux. Nous concevons les contenus selon le caractère de votre marque et vos objectifs de communication.',
        tags: ['Produits', 'Portraits', 'Lifestyle', 'Réseaux sociaux', 'Événements'],
      },
      audience: {
        title: 'Quand prévoir une séance photo',
        lead: 'Les contenus visuels mettent en valeur vos produits, présentent votre équipe et transmettent l’univers de votre marque.',
        items: [
          { title: 'Site web ou boutique', text: 'Des photographies permettent à vos clients de découvrir vos produits et de comprendre vos services.' },
          { title: 'Réseaux sociaux', text: 'Créez une série de visuels cohérents pour communiquer régulièrement avec votre public.' },
          { title: 'Lancement de produit', text: 'Préparez les contenus pour une nouveauté, une campagne publicitaire ou un catalogue.' },
        ],
      },
      projects: {
        title: 'Des photos de caractère',
        lead: 'Nous adaptons le langage visuel de chaque séance au produit, au public et aux formats de diffusion.',
        clientGroup: 'Séances clients',
        ownGroup: 'Autres séances',
        more: 'Toutes les réalisations',
        feature: {
          what: 'Séance photo d’image pour une marque personnelle.',
          did: 'Prise de vue, retouche, photos pour le site et les réseaux sociaux',
          industry: 'Lifestyle',
        },
        cards: [
          { title: 'Composition florale', meta: 'Fleurs et cadeaux · Contenu', text: 'Photographie de nature morte axée sur la texture, la couleur et la composition.' },
          { title: 'Mode masculine', meta: 'Mode · Reportage', text: 'Photographie de mode mettant en valeur les tenues et les détails.' },
          { title: 'Événement', meta: 'Événements · Décoration', text: 'Photographies de reportage et portraits posés.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Brief et format', text: 'Nous échangeons sur les usages, les images souhaitées et l’impression à transmettre. Nous définissons le budget et les délais.' },
          { title: 'Concept et préparation', text: 'Nous préparons le moodboard et la liste des prises de vue, choisissons le lieu, la lumière et les accessoires, puis organisons la séance.' },
          { title: 'Prise de vue et sélection', text: 'Nous suivons le concept validé tout en laissant place aux opportunités créatives, puis sélectionnons les images à traiter.' },
          { title: 'Postproduction et livraison', text: 'Nous réalisons la correction colorimétrique, la retouche ou le montage selon la commande, puis livrons les fichiers adaptés aux canaux convenus.' },
        ],
      },
      pricing: {
        lead: 'Ces tarifs de départ vous aident à prévoir votre budget. Le prix définitif est établi après échange sur vos besoins et le périmètre du projet.',
        plans: [
          {
            title: 'Shooting demi-journée',
            for: 'Pour des produits, des portraits d’équipe ou une petite série de photos pour votre site.',
            price: eur('650'),
            items: ['Jusqu’à 4 heures de prise de vue', 'Liste des prises de vue et plan du shooting', 'Au moins 50 photos traitées', 'Traitement dans un style homogène', 'Fichiers pour le web et les réseaux sociaux'],
            action: 'Discuter de votre shooting',
          },
          {
            title: 'Shooting journée complète',
            for: 'Pour un catalogue, plusieurs lieux de prise de vue ou une série de photos plus importante.',
            price: eur('1 250'),
            items: ['Jusqu’à 8 heures de prise de vue', 'Planche d’inspiration et planning de la journée', 'Jusqu’à 3 lieux de prise de vue ou plusieurs looks', 'Au moins 100 photos traitées', 'Traitement dans un style homogène', 'Fichiers pour le web, l’impression et les réseaux sociaux'],
            action: 'Discuter de votre journée de shooting',
          },
          {
            title: 'Photographie créative de produits',
            for: 'Vos produits photographiés en studio et présentés dans différentes mises en scène, pour votre site, votre boutique et vos réseaux sociaux.',
            price: eur('750'),
            items: ['Prise de vue en studio de 15 produits maximum', 'Photos de catalogue sur un fond uniforme : au moins 3 angles par produit', '10 mises en scène générées par IA intégrant votre produit réel : intérieurs, nature et ambiances saisonnières', 'Traitement dans un style homogène', 'Formats adaptés au web, aux marketplaces et aux réseaux sociaux'],
            action: 'Discuter de votre shooting créatif de produits',
          },
        ],
        note: 'Le prix de départ couvre les prestations indiquées dans chaque carte. Les courtes vidéos, la retouche avancée et les séances sur plusieurs jours font l’objet d’un devis distinct, validé avant le début des travaux. Les déplacements en Normandie sont inclus. Pour les autres régions, les frais de déplacement sont convenus séparément.',
        banner: {
          title: 'Vous souhaitez une prestation sur mesure\u00A0?',
          text: 'Nous établissons un devis adapté à vos besoins.',
          action: 'Demander un devis',
        },
      },
      faq: {
        title: 'Questions sur les prises de vue',
        items: [
          { q: 'Faut-il prévoir un studio\u00A0?', a: 'Le concept détermine le format\u00A0: studio, locaux du client ou autre lieu adapté.' },
          { q: 'Combien de photos vais-je recevoir\u00A0?', a: 'Le nombre d’images finales est défini avant la séance selon le format et le travail de postproduction.' },
          { q: 'Réalisez-vous des vidéos\u00A0?', a: 'Oui. Nous définissons le format, la durée et le montage selon le brief.' },
          { q: 'Réalisez-vous des photos de produits\u00A0?', a: 'Oui. Nous pouvons organiser des prises de vue de produits ou des compositions avec accessoires.' },
          { q: 'Où réalisez-vous les prises de vue\u00A0?', a: 'Nous sommes basés en France. Le lieu et les modalités de déplacement sont définis au cas par cas.' },
          { q: 'Quand vais-je recevoir mes photos\u00A0?', a: 'Le délai de livraison dépend du nombre d’images et de la complexité du traitement. Il est fixé avant la séance.' },
          { q: 'Puis-je utiliser les photos en publicité\u00A0?', a: 'Oui, dans le cadre des droits d’utilisation convenus. Les canaux, le territoire et la durée sont définis avant la séance.' },
        ],
      },
      cta: ['Indiquez-nous ce que vous souhaitez présenter, à quel public et sur quels supports.'],
    },
    // TODO proofread EN
    en: {
      meta: { title: 'Photo and Content for Websites, Shops and Social Media – Lindigo Design Studio' },
      hero: {
        crumb: 'Photo and content',
        titleMain: 'Photo',
        titleSub: 'and content',
        counter: 'Photo · Video · AI content',
        lead: 'We create photography and video for websites, catalogues, advertising campaigns and social media. We plan visual content around your brand’s character and communication goals.',
        tags: ['Products', 'Portraits', 'Lifestyle', 'Social media', 'Events'],
      },
      audience: {
        title: 'When you need photography',
        lead: 'Visual content helps showcase your product, introduce your team and convey your brand atmosphere.',
        items: [
          { title: 'Website or online store', text: 'Photography helps customers explore products and understand your services.' },
          { title: 'Social media', text: 'Create a consistent series of visuals for regular communication with your audience.' },
          { title: 'Product launch', text: 'Prepare content for a new product, advertising campaign or catalogue.' },
        ],
      },
      projects: {
        title: 'Photography with character',
        lead: 'We tailor the visual language of each shoot to the product, audience and publication formats.',
        clientGroup: 'Client shoots',
        ownGroup: 'Other shoots',
        more: 'All projects',
        feature: {
          what: 'Brand photography for a personal brand.',
          did: 'Shoot, retouching, photos for the website and social media',
          industry: 'Lifestyle',
        },
        cards: [
          { title: 'Floral composition', meta: 'Flowers & gifts · Content', text: 'Still-life photography focusing on texture, colour and composition.' },
          { title: 'Menswear', meta: 'Fashion · Reportage', text: 'Fashion photography focusing on styling and details.' },
          { title: 'Event', meta: 'Events · Decor', text: 'Documentary and posed photography.' },
        ],
      },
      stages: {
        title: '',
        steps: [
          { title: 'Brief & format', text: 'We discuss where content will be used, which shots are needed and the impression they should create. We agree on budget and timing.' },
          { title: 'Concept & preparation', text: 'We prepare a moodboard and shot list, select location, lighting and props, and agree on logistics.' },
          { title: 'Shoot & selection', text: 'We follow the agreed concept while leaving room for creative opportunities, then select material for final editing.' },
          { title: 'Editing & delivery', text: 'We carry out colour correction, retouching or video editing as ordered and deliver files in formats suited to the agreed channels.' },
        ],
      },
      pricing: {
        lead: 'Use these starting prices to plan your budget. We confirm the final price after discussing your brief and scope.',
        plans: [
          {
            title: 'Half-day photoshoot',
            for: 'For products, team portraits or a small series of website images.',
            price: eur('650'),
            items: ['Up to 4 hours of photography', 'Shot list and shoot plan', 'At least 50 edited photographs', 'Consistent editing style', 'Files for websites and social media'],
            action: 'Discuss your photoshoot',
          },
          {
            title: 'Full-day photoshoot',
            for: 'For catalogues, multiple locations or a larger series of images.',
            price: eur('1 250'),
            items: ['Up to 8 hours of photography', 'Moodboard and schedule for the day', 'Up to 3 locations or several looks', 'At least 100 edited photographs', 'Consistent editing style', 'Files for websites, print and social media'],
            action: 'Discuss your full-day photoshoot',
          },
          {
            title: 'Creative product photography',
            for: 'Your products photographed in the studio and presented in different settings for your website, online store and social media.',
            price: eur('750'),
            items: ['Studio photography of up to 15 products', 'Catalogue photographs on a consistent background: at least 3 angles per product', '10 AI-generated scenes featuring your actual product: interiors, natural settings and seasonal looks', 'Consistent editing style', 'Formats for websites, marketplaces and social media'],
            action: 'Discuss your creative product shoot',
          },
        ],
        note: 'The starting price covers the work listed on each card. Short videos, advanced retouching and multi-day shoots are quoted separately and agreed before work begins. Travel within Normandy is included. Travel costs for other regions are agreed separately.',
        banner: {
          title: 'Looking for a different scope?',
          text: 'We will prepare a quote tailored to your brief.',
          action: 'Get a quote',
        },
      },
      faq: {
        title: 'Photography questions',
        items: [
          { q: 'Do we need a studio?', a: 'The concept determines the format: a studio, your premises or another suitable location.' },
          { q: 'How many photos will I receive?', a: 'We agree on the number of finished images before the shoot based on format and editing scope.' },
          { q: 'Do you shoot video?', a: 'Yes. We agree on format, duration and editing according to the brief.' },
          { q: 'Do you offer product photography?', a: 'Yes. We can organise product photography or styled compositions with props.' },
          { q: 'Where do you shoot?', a: 'We are based in France. Location and travel arrangements are agreed individually.' },
          { q: 'When will I receive my photos?', a: 'Delivery timing depends on image quantity and editing complexity and is agreed before the shoot.' },
          { q: 'Can I use the photos in advertising?', a: 'Yes, within the agreed usage rights. Channels, territory and duration are defined before the shoot.' },
        ],
      },
      cta: ['Tell us what you want to showcase, who the content is for and where you plan to use it.'],
    },
  },
};
