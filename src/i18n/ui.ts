export const locales = ['fr', 'en', 'uk'] as const;
export type Locale = (typeof locales)[number];
/** Підпис мови в перемикачах: українська — UA (код країни, рішення власниці 15.12.2026), решта — код мови */
export const langCode = (l: Locale) => (l === 'uk' ? 'UA' : l.toUpperCase());
export const defaultLocale: Locale = 'fr';

/**
 * Адреса сторінки для мови: французька — без префікса, інші — /en/, /uk/.
 * Спереду додається base сайту (import.meta.env.BASE_URL): на тимчасовій копії GitHub Pages це
 * /Lindigo-design, на справжньому домені base порожній — адреси не змінюються.
 */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const local = locale === defaultLocale ? clean : `/${locale}${clean}`;
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');
  return `${base}${local}`;
}

const NBSP = ' ';

/** Назви мов завжди їхньою мовою, не перекладаються */
export const languageNames: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  uk: 'Українська',
};

/**
 * Тексти першого екрана.
 * FR і UK — з макетів Figma (рішення Яни, 12.11.2026).
 * EN — чернетка перекладу, потребує вичитки.
 * Нерозривні пробіли (NBSP): перед « : » у французькій і між двома останніми словами абзацу.
 */
export const ui = {
  fr: {
    // ЧЕРНЕТКА перекладу — на вичитку
    cta: { title: 'Parlez-nous de votre projet', text: 'Le premier appel est gratuit. Nous commencerons par des questions sur votre activité.', message: 'Discuter de votre projet' },
    footerNav: { site: 'Site', calculator: 'Calculateur', social: 'Réseaux', contact: 'Nous joindre', email: 'E-mail', messenger: 'Messagerie', legal: 'Mentions légales', privacy: 'Confidentialité', region: 'Normandie · France', services: 'Sites · Interfaces · Marques', photo: 'Photo et contenu' }, // region/services/photo — Figma 13.12.2026, ЧЕРНЕТКА
    heroCalc: 'Calculer le coût', // кнопка «Розрахувати вартість» у перших екранах (Figma 14.12.2026); TODO relecture FR
    // Заглушка сторінок, яких ще немає. ЧЕРНЕТКА — на вичитку
    stub: { text: 'Cette page est en cours de création.' },
    // Сторінка послуги «UI/UX дизайн і прототипування» (Figma «UI дизайн», 231:3260 / 243:866). Переклад від Яни, 23.11.2026
    uiux: {
      meta: {
        title: 'Design UI/UX d’applications et de plateformes web – Lindigo Design Studio',
      },
      hero: {
        crumbs: ['Services', 'Design UI/UX'],
        crumbsLabel: 'Fil d’Ariane',
        title: `Design UI/UX d’applications et de plateformes${NBSP}web`,
        // Перший екран у новому дизайні (Figma 14.12.2026): два рядки й лічильник. TODO relecture FR
        titleMain: 'Design UI/UX',
        titleSub: 'et prototypage',
        counter: 'Recherche UX · Design UI · Prototypage',
        lead: 'Nous concevons des interfaces pour les services web, plateformes SaaS et applications mobiles. Nous associons les besoins des utilisateurs aux objectifs de votre entreprise pour créer des produits numériques clairs et faciles à utiliser.',
        tags: ['Recherche UX', 'Design UI', 'Prototypage', 'Applications web', 'Applications mobiles'],
        // Біжучі рядки під першим екраном (Figma «02б Дві стрічки»): перший — послуги (tags), другий — сфери
        tagsLabel: 'Ce que nous faisons',
        industries: ['Santé et bien-être', 'Maison et nature', 'Start-up', 'Finance et analyse', 'Éducation et culture', 'E-commerce'],
        industriesLabel: 'Domaines',
        primary: 'Discuter de votre projet', // ще й на «Калькуляторі»; на UI/UX — serviceCommon
        secondary: 'Voir nos réalisations',
        cardLabel: 'Projet en UI/UX',
      },
      audience: {
        eyebrow: 'Pour votre entreprise',
        title: 'Quand faire appel au design UI/UX',
        lead: 'Du lancement d’un produit à son évolution, nous traduisons les besoins métier et utilisateurs en interfaces bien pensées.',
        items: [
          { title: 'Nouveau produit', text: 'Nous transformons votre idée en prototype interactif, prêt à être testé, présenté aux investisseurs et transmis aux développeurs.' },
          { title: 'Évolution du produit', text: 'Nous analysons l’interface existante, améliorons les parcours utilisateurs et intégrons de nouvelles fonctionnalités.' },
          { title: 'Systèmes complexes', text: 'Nous concevons des interfaces claires pour les SaaS, CRM, plateformes d’analyse et services traitant de grands volumes de données.' },
        ],
      },
      projects: {
        eyebrow: 'Réalisations choisies',
        // великий заголовок блоку (Figma 12:4039: «Проєкти»)
        heading: 'Projets',
        title: ['Des enjeux complexes.', 'Des solutions claires.'],
        lead: 'Nous transformons les processus complexes en interfaces intuitives et les idées d’entreprise en produits agréables à utiliser.',
        // назва групи фільтрів для читачів екрана — з назви шару Figma «Фільтр за сферою». ЧЕРНЕТКА
        filterLabel: 'Filtrer par secteur',
        all: 'Tous',
        categories: { finance: 'Finance et analyse', education: 'Éducation et culture', ecommerce: 'E-commerce et marketplaces', health: 'Santé et bien-être', home: 'Maison et nature' },
        platforms: { app: 'Application mobile', web: 'Application web' },
        clientGroup: 'Projets clients',
        ownGroup: 'Nos projets et concepts',
        whatLabel: 'Présentation',
        didLabel: 'Notre travail',
        industryLabel: 'Secteur',
        viewCase: 'Voir l’étude de cas',
        more: 'Plus de projets',
        texts: {
          datatixx: {
            what: 'Plateforme d’analyse des marchés à partir des données d’appels d’offres publics.',
            did: 'Recherche UX, design du service web, site et branding',
          },
          'frelia-ux-ui-design': 'Passeport numérique pour animaux de compagnie\u00A0: vaccins, documents et informations vétérinaires.',
          solvia: 'Plateforme de santé mentale.',
          atlasona: 'Marketplace d’expériences avec Atlas, un compagnon IA.',
          'stary-lev': 'Concept d’application pour acheter, lire et écouter des livres.',
          greenthumbhub: 'Service web pour les jardiniers.',
          smart: 'Espace étudiant et registre enseignant pour une école informatique.',
        },
      },
      stages: {
        eyebrow: 'Notre méthode',
        heading: 'Étapes',
        title: '',
        resultLabel: 'Résultat',
        steps: [
          { title: 'Recherche', text: 'Nous étudions le produit, les besoins métier, la concurrence et les attentes des utilisateurs. Nous définissons les objectifs, les fonctionnalités et le périmètre.', result: 'Besoins définis et orientation de conception.' },
          { title: 'UX et structure', text: 'Nous travaillons l’architecture de l’information, la navigation et les parcours utilisateurs, puis créons les wireframes des écrans clés.', result: 'Parcours utilisateurs et wireframes.' },
          { title: 'UI et prototypage', text: 'Nous définissons le style visuel, détaillons les interfaces et créons un prototype interactif. Nous travaillons les composants et leurs différents états.', result: 'Design UI et prototype interactif.' },
          { title: 'Vérification et livraison', text: 'Nous vérifions les parcours utilisateurs, affinons les détails et préparons les maquettes, composants et documents pour l’équipe de développement.', result: 'Design prêt pour le développement.' },
        ],
      },
      pricing: {
        eyebrow: 'Budget',
        // TODO: вичитати (Figma 12:4300: «Скільки коштує»)
        title: 'Combien ça coûte\u00A0?',
        lead: 'Le coût du design UI/UX dépend des fonctionnalités, du nombre d’écrans, de la profondeur des recherches et de la complexité des parcours. Ces tarifs de départ vous aident à prévoir votre budget.',
        includedLabel: `Inclus dans le prix de départ${NBSP}:`,
        from: 'À partir de',
        // без «HT» біля цін: клієнт сприймав би це як «плюс 20 %» (прайс 17.12.2026); ПДВ не нараховується
        tax: '',
        plans: [
          {
            title: 'Prototype d’un parcours clé',
            for: 'Pour valider une idée avant le développement ou la présenter à des investisseurs.',
            price: `3${NBSP}200${NBSP}€`,
            items: ['Un parcours utilisateur principal, par exemple l’inscription ou la commande', `Jusqu’à 10${NBSP}écrans`, 'Analyse succincte du public cible et des concurrents', 'Wireframes et design visuel adapté à votre marque', 'Prototype interactif dans Figma, à explorer et à tester', `3${NBSP}séries de modifications`],
            action: 'Discuter d’un prototype',
          },
          {
            title: 'Design d’une application mobile',
            for: 'Pour les produits destinés à être utilisés sur smartphone.',
            price: `8${NBSP}500${NBSP}€`,
            items: ['Principaux parcours utilisateurs et navigation de l’application', `Jusqu’à 20${NBSP}écrans pour une seule plateforme – iOS ou Android`, `Bibliothèque de composants${NBSP}: boutons, formulaires, cartes et leurs états`, 'Prototype interactif consultable sur smartphone', 'Fichiers de design pour les développeurs', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’une application mobile',
          },
          {
            title: 'Design d’une application web',
            for: 'Pour les plateformes en ligne, les espaces personnels et les outils internes des entreprises.',
            price: `11${NBSP}000${NBSP}€`,
            items: ['Entretiens avec les utilisateurs ou analyse des données existantes', 'Structure des écrans et principaux parcours utilisateurs', `Jusqu’à 25${NBSP}écrans pour ordinateur et versions mobiles des écrans clés`, `Bibliothèque de composants${NBSP}: boutons, formulaires, tableaux et leurs états`, 'Prototype interactif et fichiers de design pour les développeurs', `3${NBSP}séries de modifications à chaque étape`],
            action: 'Discuter d’une application web',
          },
        ],
        notes: [
          'Le prix de départ couvre les prestations indiquées dans chaque carte. Les écrans supplémentaires et les modifications hors du périmètre convenu font l’objet d’un devis distinct, validé avant le début des travaux concernés.',
          // TODO: вичитати (новий текст з Figma 12:4300)
          `Vous ne savez pas quelle formule vous convient${NBSP}? Parlez-nous de votre projet. Après un court échange, nous définirons le périmètre nécessaire et préparerons une proposition.`,
        ],
        // Нові підсумки під картками (Figma 15.12.2026): жирний початок і текст
        highlights: [
          { strong: 'Devis personnalisé.', text: 'Nous établissons le prix définitif après échange sur les fonctionnalités et les besoins du produit.' },
          { strong: 'Paiement échelonné.', text: 'Nous répartissons le budget selon les étapes du projet.' },
          { strong: 'Périmètre adaptable.', text: 'Nous définissons les tâches selon vos priorités et vos projets d’évolution.' },
        ],
        // «Сайти під ключ» під цінами (Figma 12:4300; раніше банер у «Коли потрібен», рішення Яни 24.11.2026)
        banner: {
          title: 'Vous envisagez une refonte de produit\u00A0?',
          text: 'Commençons par un audit UX pour identifier les pistes d’amélioration de l’interface.',
          action: 'Parlons de votre audit UX',
        },
        // банер калькулятора → /calculator/?service=uiux (тексти Яни, 24.11.2026); у новому макеті його немає, не показується
        calcBanner: {
          title: `Vous ne savez pas quelle formule choisir${NBSP}?`,
          text: 'Répondez à quelques questions et voyez tout de suite le budget estimé de votre projet.',
          action: 'Estimer le coût',
        },
        small: 'Les prix sont définitifs : TVA non applicable, art. 293 B du CGI.',
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'Questions sur l’UI/UX', // TODO: вичитати (Figma 12:4406: «Питання про UI/UX»)
        ask: { title: 'Vous avez d’autres questions\u00A0?', text: 'Parlez-nous de votre produit. Nous vous aidons à définir le périmètre, les modalités de collaboration et les prochaines étapes.', link: 'Poser une question' },
        items: [
          { q: 'Quelle différence entre le design UI et UX\u00A0?', a: 'L’UX définit la manière dont une personne interagit avec un produit\u00A0: trouver des informations, utiliser des fonctionnalités et accomplir des tâches. L’UI concerne l’aspect visuel de l’interface\u00A0: typographie, couleurs, composants et leurs états. Ensemble, ils construisent une expérience utilisateur cohérente.' },
          { q: 'Que dois-je préparer avant de commencer\u00A0?', a: 'Une description du produit, ses fonctionnalités principales, des informations sur le public et les objectifs métier. Les recherches, données analytiques et documents techniques existants facilitent la prise en main du projet. Nous définissons ensemble les autres besoins.' },
          { q: 'Puis-je commander uniquement une recherche UX\u00A0?', a: 'Oui. La recherche UX et l’audit sont proposés séparément. Vous recevez les conclusions et recommandations pour faire évoluer votre produit.' },
          { q: 'Pouvez-vous revoir le design d’un produit existant\u00A0?', a: 'Oui. Nous analysons l’interface, les parcours et les fonctionnalités, identifions les améliorations prioritaires et élaborons un plan de refonte.' },
          { q: 'Que comprend la livraison finale du design\u00A0?', a: 'Vous recevez les maquettes Figma validées, un prototype interactif, les composants et les spécifications pour les développeurs selon le périmètre du projet.' },
          { q: 'Combien de temps prend le design UI/UX\u00A0?', a: 'Les délais dépendent de l’ampleur du produit, du nombre de parcours et de la profondeur des recherches. Nous établissons un calendrier prévisionnel après le premier échange et le précisons dans le devis.' },
          { q: 'Accompagnez-vous le projet pendant le développement\u00A0?', a: 'Nous pouvons collaborer avec vos développeurs, expliquer les choix de design, préciser les états des composants et vérifier la conformité de l’intégration aux maquettes. Les modalités sont définies au début du projet.' },
        ],
      },
      cta: {
        title: 'Parlez-nous de votre projet',
        text: ['Partagez votre idée de nouveau produit ou vos projets d’évolution. Ensemble, définissons comment le design peut vous aider à atteindre vos objectifs.'],
        call: 'Écrivez-nous',
        message: 'Parlons de votre projet',
      },
    },
    // ЧЕРНЕТКА перекладу — на вичитку (відповіді 2–8 з рішень у плані)
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions fréquentes',
      // Figma «Lindigo design new site», 13.12.2026 — ЧЕРНЕТКА, на вичитку
      ask: {
        title: `Vous n’avez pas trouvé votre réponse${NBSP}?`,
        text: 'Écrivez-nous ou réservez un appel gratuit. Nous répondrons personnellement à votre question.',
        link: 'Poser une question',
      },
      items: [
        { q: `Combien coûte un projet${NBSP}?`, a: `Le prix dépend du type de projet, de sa complexité et du volume de travail. Nous donnons le prix définitif après le brief${NBSP}: il dépend des besoins de votre projet.`, link: { lead: 'Pour une première estimation, utilisez', text: `notre${NBSP}calculateur`, path: '/calculator/' } },
        { q: `Comment se passe le paiement${NBSP}?`, a: `En plusieurs fois. Pour un site${NBSP}: 30${NBSP}% au démarrage, 50${NBSP}% après validation du design et 20${NBSP}% à la livraison. Pour un logo${NBSP}: 70${NBSP}% au démarrage et 30${NBSP}% à la livraison.` },
        { q: `Combien de corrections sont incluses${NBSP}?`, a: 'Trois séries de corrections à chaque étape. Si vous changez entièrement de concept, il s’agit d’un nouveau travail, facturé séparément.' },
        { q: `Peut-on s’arrêter après l’analyse${NBSP}?`, a: `Oui. Après l’étape stratégie et structure, vous pouvez vous arrêter. Vous ne payez alors que l’acompte de 30${NBSP}% et repartez avec les résultats de l’analyse${NBSP}: l’arborescence et les maquettes en noir et blanc.` },
        { q: `Quand le site sera-t-il prêt${NBSP}?`, a: `Le délai est inscrit dans la proposition pour votre projet. Il court à partir du jour où vous nous transmettez tous les éléments${NBSP}: textes, photos et accès.` },
        { q: `Que se passe-t-il après le lancement${NBSP}?`, a: `Pendant un mois après le lancement, nous corrigeons gratuitement nos erreurs. Ensuite, au choix${NBSP}: une maintenance payante ou 5 heures de formation gratuite pour gérer votre site.` },
        { q: `De quoi avez-vous besoin pour commencer${NBSP}?`, a: `Pour le premier appel${NBSP}: nous présenter votre activité et ce qui existe déjà. Pour le travail sur le site${NBSP}: vos textes, photos et accès.` },
        { q: `Sous quel délai répondez-vous${NBSP}?`, a: 'Sous deux jours ouvrés.' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    about: {
      eyebrow: 'Le studio',
      leadMuted: 'Un beau design attire l’attention.',
      lead: 'Un design réfléchi fait la différence.',
      intro: 'Lindigo Design est un studio de design basé en France, aux racines ukrainiennes. Notre travail réunit stratégie, technologie et esthétique. Nous accompagnons des PME et des startups du monde entier, en français, en anglais et en ukrainien.',
      text: [
        `Nous menons votre projet de l’idée à la réalisation${NBSP}: de l’identité visuelle et des sites web aux produits numériques, à la photographie et à la création de contenu. Inutile de chercher séparément un designer, un développeur et un photographe${NBSP}: nous réunissons ces compétences pour créer un ensemble cohérent.`,
        'Nous aimons aller au-delà du brief pour mieux comprendre votre projet. C’est ainsi que naissent des solutions adaptées à vos besoins.',
      ],
      more: 'Le studio',
    },
    // ЧЕРНЕТКА перекладу назв (Figma, варіант 2) — на вичитку; текст відгуку — справжній (від власниці, 23.12.2026)
    reviews: {
      eyebrow: 'Avis',
      title: 'Ce que disent nos clients',
      view: 'Voir le projet',
      prev: 'Avis précédent',
      next: 'Avis suivant',
      // ЧЕРНЕТКА: пояснення до вимкнених стрілок (озвучує читач екрана), на вичитку
      navDisabled: 'Pour l’instant, il n’y a qu’un seul avis.',
      items: [
        {
          slug: 'datatixx',
          // абзаци розділені порожнім рядком
          quote: `Depuis la création de ma première entreprise en 1987, j’ai employé de nombreux développeurs et designers talentueux, mais aucun ne possédait la remarquable polyvalence de Yana${NBSP}Levchenko.

Ses créations, de notre logo et de notre site web à une plateforme sophistiquée d’intelligence économique, se distinguent par leur caractère innovant, leur intuitivité et leur qualité esthétique. Elles ont conféré à nos produits une identité distinctive et mémorable. Je la recommande sans la moindre réserve.`,
          author: 'Malcolm Duff',
          meta: `Président-fondateur de DataTixx${NBSP}SAS`,
        },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    photos: {
      eyebrow: 'Photo et contenu',
      title: 'Histoires visuelles',
      more: 'Voir les photos',
      strip: 'Exemples de photos',
      // Figma «Lindigo design new site», 13.12.2026. ЧЕРНЕТКА перекладу, на вичитку
      count: `06${NBSP}photos`,
      kinds: [
        { title: 'Shootings pour le site', note: 'contenu des pages' },
        { title: 'Contenu pour les réseaux sociaux', note: 'Instagram, publications' },
        { title: 'Lancement de produit', note: 'photo et vidéo' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    process: {
      eyebrow: 'Quatre étapes, de l’appel au lancement',
      title: 'Notre méthode',
      count: `04${NBSP}étapes`, // ЧЕРНЕТКА, на вичитку
      steps: [
        { title: 'Premier échange & Brief', text: `Lors d’un appel gratuit, nous parlons de votre activité, de vos objectifs et de vos attentes. Nous préparons une proposition avec le périmètre, le coût et les délais. Une fois les conditions validées et l’acompte versé, nous commençons.` },
        { title: 'Recherche & Stratégie', text: `Nous étudions votre activité, votre public et vos concurrents. Nous définissons la direction du projet${NBSP}: structure du site, caractère de la marque, logique de l’application ou concept du shooting. Nous rassemblons les éléments nécessaires.` },
        { title: 'Design & Concept', text: `Nous présentons les premières pistes de design. Vous choisissez une direction, nous affinons les détails et intégrons vos retours. Une fois le résultat validé, nous passons à la réalisation et à l’étape de paiement suivante.` },
        { title: 'Réalisation & Livraison', text: `Nous donnons vie au concept validé et vérifions sa qualité et sa conformité à ce que nous avons convenu. Après le paiement final, nous mettons le site en ligne ou vous remettons les fichiers finalisés avec les instructions nécessaires pour la suite.` },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    works: {
      eyebrow: 'Réalisations',
      title: 'Projets choisis',
      all: 'Toutes les réalisations',
      view: 'Voir le projet',
      taskLabel: 'Le besoin du client',
      foundLabel: 'Ce que nous avons identifié avant de concevoir le design',
      prev: 'Projet précédent',
      next: 'Projet suivant',
      // ЧЕРНЕТКА: пояснення до вимкнених стрілок (озвучує читач екрана), на вичитку
      navDisabled: 'Pour l’instant, il n’y a qu’un seul projet.',
      // Figma «Lindigo design new site», 13.12.2026: усі чотири напрями на вкладках, порожні — «незабаром». ЧЕРНЕТКА, на вичитку
      directions: { site: 'Site web', shop: 'Boutique en ligne', branding: 'Identité de marque', app: 'Application' },
      soon: 'bientôt',
      caseLabel: 'Projet',
      items: [
        {
          slug: 'datatixx',
          // Напрям: site | shop | branding | app. На головній — найновіша робота кожного напряму (перша в списку)
          direction: 'site',
          name: 'DataTixx',
          tags: ['Identité de marque', 'Site web', 'Design de service web'],
          task: 'Expliquer sur le site ce que fait datixxia, la plateforme de DataTixx. Le service utilise les données des appels d’offres publics pour estimer les bénéfices de n’importe quel secteur d’activité, dans n’importe quelle région.',
          found: 'Qui visite le site et ce que chaque public doit comprendre en premier. Une entreprise veut savoir où le marché se développe. Une banque ou un assureur cherche à évaluer la fiabilité d’un secteur. Une chambre de commerce veut connaître la situation des entreprises de sa région.',
          // Для майбутньої сторінки кейсу (на головній не показується)
          pageNote: 'Nous avons également conçu l’application web de la plateforme. Les écrans ne peuvent pas être présentés, car le produit est soumis à un accord de confidentialité (NDA).',
        },
      ],
    },
    // Блок «04б Філософія» (Figma «Lindigo design new site», 13.12.2026). ЧЕРНЕТКА перекладу, на вичитку.
    // Рядки маніфесту — як у макеті (на комп'ютері кожен з нового рядка, на планшеті й телефоні текст тече суцільно).
    // *слово* — акцентний колір, {meaning} / {human} — декоративні рукописні слова (латиною, однакові для всіх мов),
    // «|» — місце фото: рядок ділиться навпіл і обтікає його з боків (три рядки поспіль — фото заввишки з них)
    // Біжуча стрічка зі сферами між «Філософією» і «Як ми працюємо» (Figma «04в Стрічки»)
    spheres: {
      label: 'Domaines',
      items: ['Santé et bien-être', 'Maison et nature', 'Start-up', 'Finance et analyse', 'Éducation et culture', 'E-commerce'],
    },
    philosophy: {
      label: 'Notre philosophie',
      studio: 'Lindigo Design Studio',
      caption: 'Form · Sense · Human',
      lines: ['Avant de donner', '{meaning} *forme* à une', 'idée, il|faut en', 'saisir|le *sens*.', 'Avant de|créer', 'un design, savoir', 'pour qui. {human}'],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    principles: {
      // Figma «Lindigo design new site», 13.12.2026; нові фрази — ЧЕРНЕТКА перекладу, на вичитку
      eyebrow: 'Ce qui compte pour nous',
      title: 'Principes',
      count: `04${NBSP}principes`,
      lead: 'Le design donne forme à vos idées',
      leadMuted: `et les met au service de vos objectifs. Un bon design rend les choses complexes plus simples à comprendre et les interactions plus${NBSP}naturelles.`,
      concepts: ['Le complexe rendu clair', 'Des interactions naturelles', 'Une expérience cohérente'],
      outro: 'Ces quatre principes guident les décisions que nous prenons dans chaque projet.',
      items: [
        { title: 'Chaque élément a sa raison d’être', text: `Chaque bouton, image et bloc a un rôle précis${NBSP}: aider les visiteurs à comprendre votre activité et à passer à l’étape suivante.` },
        { title: 'Votre public avant tout', text: 'Nous choisissons les typographies, les couleurs et les mises en page en fonction des personnes que vous souhaitez toucher.' },
        { title: 'Collaboration créative', text: 'Vous connaissez votre entreprise mieux que personne. Nous savons comment traduire cette connaissance en design. C’est en réunissant nos compétences que nous obtenons les meilleurs résultats.' },
        { title: 'Conçu pour évoluer', text: 'Nous créons un ensemble de couleurs, de typographies et d’éléments réutilisables. Lorsque vous avez besoin d’une nouvelle page ou d’un nouveau produit, vous pouvez l’ajouter facilement tout en conservant une identité visuelle cohérente.' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    directions: {
      eyebrow: 'Ce que nous faisons',
      title: 'Nos expertises',
      // ЧЕРНЕТКА — на вичитку
      count: `05${NBSP}expertises`,
      more: 'En savoir plus',
      items: [
        {
          title: 'UI/UX et prototypes',
          tags: ['UX', 'UI', 'Prototype'],
          text: 'Une application ou un service web dans lequel les utilisateurs naviguent facilement, sans se perdre. Nous testons les parcours sur un prototype interactif avant de passer au développement.',
        },
        {
          title: 'Sites web clés en main',
          tags: ['Design', 'Développement', 'Lancement'],
          text: 'Un site web qui présente clairement votre activité et permet aux visiteurs de vous contacter ou de réserver facilement vos services. Nous prenons en charge le projet, de la structure à la mise en ligne sur votre domaine. Vous pouvez ensuite modifier vos textes et vos photos en toute autonomie.',
        },
        {
          title: 'Boutiques en ligne',
          tags: ['Shopify', 'Code sur mesure'],
          text: 'Une boutique en ligne où vos clients trouvent rapidement le produit recherché et passent commande en quelques étapes. De votre côté, la gestion des produits et des commandes reste simple.',
        },
        {
          title: 'Identité visuelle et logos',
          tags: ['Logo', 'Identité', 'Charte graphique'],
          text: 'Un logo et une identité visuelle qui reflètent la personnalité de votre marque et la rendent plus facilement reconnaissable. Un style cohérent sur votre site web, vos emballages, vos réseaux sociaux et vos supports imprimés.',
        },
        {
          title: 'Photo et contenu',
          tags: ['Fashion', 'Contenu pour les réseaux sociaux'],
          text: `Des photos, des vidéos et des publications pour les réseaux sociaux conçues pour un objectif précis${NBSP}: lancer un produit, enrichir votre site web ou développer votre présence sur Instagram. Nous planifions chaque séance en fonction de l’utilisation prévue des contenus.`,
        },
      ],
    },
    menu: {
      label: 'Menu',
      close: 'Fermer le menu',
      nav: ['Réalisations', 'Services', 'Studio', 'Blog', 'Contact'],
      servicesAll: 'Tous les services',
      contactTitle: 'Nous joindre',
      call: 'Réserver un appel',
      message: 'Envoyer un message',
      socialTitle: 'Réseaux',
      // TODO relecture FR
      place: 'France · Nous travaillons avec des clients du monde entier',
    },
    theme: {
      label: 'Thème sombre',
    },
    footer: {
      rights: 'Tous droits réservés',
    },
    meta: {
      title: 'Lindigo Design Studio – d’abord la stratégie, ensuite le design',
      description:
        'Nous concevons des services web, des sites et des marques pour les startups et les PME. Chaque choix dans la maquette a une raison.',
    },
    header: {
      bookCall: 'Réserver un appel',
      menu: 'Ouvrir le menu',
      langButton: `Langue${NBSP}: français. Changer de langue`,
      languages: 'Langue du site',
      home: 'Lindigo Design Studio, accueil',
    },
    hero: {
      // Перший екран (Figma «Lindigo design new site», 13.12.2026): два рядки великим шрифтом і підзаголовок
      title: ['D’abord', 'la stratégie.'],
      tagline: `Ensuite un design qui${NBSP}fonctionne.`,
      // ЧЕРНЕТКА перекладу нових підписів — на вичитку
      studio: 'Studio de design',
      place: 'Normandie · France',
      services: 'Sites · Interfaces · Marques',
      // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
      lead: `Votre entreprise a son histoire et ses objectifs. Nous les étudions et créons des sites, des interfaces et des marques qui répondent à vos${NBSP}enjeux.`,
      leadWidth: '680px',
      primary: 'Discuter de votre projet',
      secondary: 'Voir nos réalisations',
      latest: 'Dernière réalisation',
      openCase: 'Voir le projet',
    },
  },
  en: {
    // ЧЕРНЕТКА перекладу — на вичитку
    cta: { title: 'Tell us about your project', text: 'The first call is free. We’ll start with questions about your business.', message: 'Discuss your project' },
    footerNav: { site: 'Site', calculator: 'Calculator', social: 'Social', contact: 'Get in touch', email: 'Email', messenger: 'Messenger', legal: 'Legal notice', privacy: 'Privacy', region: 'Normandy · France', services: 'Websites · Interfaces · Brands', photo: 'Photo & content' }, // region/services/photo — Figma 13.12.2026, ЧЕРНЕТКА
    heroCalc: 'Estimate the cost', // TODO proofread EN
    // Заглушка сторінок, яких ще немає. ЧЕРНЕТКА — на вичитку
    stub: { text: 'This page is under construction.' },
    // Сторінка послуги «UI/UX дизайн і прототипування». Переклад від Яни, 23.11.2026
    uiux: {
      meta: {
        title: 'UI/UX Design for Apps and Web Platforms – Lindigo Design Studio',
      },
      hero: {
        crumbs: ['Services', 'UI/UX design'],
        crumbsLabel: 'Breadcrumbs',
        title: `UI/UX Design for${NBSP}Apps and Web${NBSP}Platforms`,
        // TODO proofread EN
        titleMain: 'UI/UX design',
        titleSub: 'and prototyping',
        counter: 'UX research · UI design · Prototyping',
        lead: 'We design interfaces for web services, SaaS platforms and mobile apps. We bring user needs and business goals together to create clear, easy-to-use digital products.',
        tags: ['UX Research', 'UI Design', 'Prototyping', 'Web Applications', 'Mobile Apps'],
        tagsLabel: 'What we do',
        industries: ['Health & Wellbeing', 'Home & Nature', 'Startups', 'Finance & Analytics', 'Education & Culture', 'E-commerce'],
        industriesLabel: 'Industries',
        primary: 'Discuss your project',
        secondary: 'View our work',
        cardLabel: 'UI/UX case',
      },
      audience: {
        eyebrow: 'For your business',
        title: 'When you need UI/UX design',
        lead: 'From launching a new product to developing an existing one, we translate business requirements and user needs into thoughtfully designed interfaces.',
        items: [
          { title: 'New product', text: 'We turn your idea into an interactive prototype ready for testing, investor presentations and development.' },
          { title: 'Product development', text: 'We analyse the existing interface, improve user journeys and integrate new features.' },
          { title: 'Complex systems', text: 'We design clear interfaces for SaaS, CRM, analytics platforms and data-intensive services.' },
        ],
      },
      projects: {
        eyebrow: 'Selected work',
        heading: 'Projects',
        title: ['Complex challenges.', 'Clear solutions.'],
        lead: 'We turn complex processes into easy-to-use interfaces and business ideas into products people enjoy using.',
        // назва групи фільтрів для читачів екрана — з назви шару Figma «Фільтр за сферою». ЧЕРНЕТКА
        filterLabel: 'Filter by industry',
        all: 'All',
        categories: { finance: 'Finance & Analytics', education: 'Education & culture', ecommerce: 'E-commerce & Marketplaces', health: 'Health & Wellbeing', home: 'Home & Nature' },
        platforms: { app: 'Mobile app', web: 'Web Application' },
        clientGroup: 'Client projects',
        ownGroup: 'Our projects & concepts',
        whatLabel: 'What it is',
        didLabel: 'What we did',
        industryLabel: 'Industry',
        viewCase: 'View case study',
        more: 'More projects',
        texts: {
          datatixx: {
            what: 'Analytics platform for market assessment using public procurement data.',
            did: 'UX research, web service design, website and branding',
          },
          'frelia-ux-ui-design': 'Digital pet passport: vaccinations, documents and veterinary information.',
          solvia: 'Mental health platform.',
          atlasona: 'Experiences marketplace with Atlas, an AI companion.',
          'stary-lev': 'App concept for buying, reading and listening to books.',
          greenthumbhub: 'Web service for gardeners.',
          smart: 'Student portal and teacher’s register for an IT school.',
        },
      },
      stages: {
        eyebrow: 'How we work',
        heading: 'Process',
        title: '',
        resultLabel: 'Outcome',
        steps: [
          { title: 'Research', text: 'We study the product, business requirements, competitors and user needs. We define goals, features and scope.', result: 'Requirements and design direction.' },
          { title: 'UX & structure', text: 'We develop information architecture, navigation and user journeys, and create wireframes for key screens.', result: 'User flows and wireframes.' },
          { title: 'UI & prototyping', text: 'We establish the visual style, refine interfaces and create an interactive prototype. We develop components and their states.', result: 'UI design and interactive prototype.' },
          { title: 'Review & handover', text: 'We review user journeys, refine details and prepare designs, components and documentation for the development team.', result: 'Development-ready design.' },
        ],
      },
      pricing: {
        eyebrow: 'Budget',
        title: 'How much does it cost?',
        lead: 'UI/UX design costs depend on product features, screen count, research depth and user journey complexity. These starting prices help you plan your budget.',
        includedLabel: 'Included in the starting price:',
        from: 'From',
        tax: '',
        plans: [
          {
            title: 'Key User Flow Prototype',
            for: 'To validate an idea before development or present it to investors.',
            price: '€3,200',
            items: ['One core user flow, such as registration or checkout', 'Up to 10 screens', 'Brief analysis of the target audience and competitors', 'Wireframes and visual design aligned with your brand', 'An interactive prototype in Figma you can explore and test', '3 rounds of revisions'],
            action: 'Discuss a Prototype',
          },
          {
            title: 'Mobile App Design',
            for: 'For products designed to be used on smartphones.',
            price: '€8,500',
            items: ['Core user flows and app navigation', 'Up to 20 screens for one platform – iOS or Android', 'Component library: buttons, forms, cards and their states', 'Interactive prototype for viewing on a smartphone', 'Design files for developer handoff', '3 rounds of revisions at each stage'],
            action: 'Discuss a Mobile App',
          },
          {
            title: 'Web Application Design',
            for: 'For online platforms, user dashboards and internal company systems.',
            price: '€11,000',
            items: ['User interviews or analysis of existing data', 'Screen structure and key user flows', 'Up to 25 desktop screens and mobile versions of key screens', 'Component library: buttons, forms, tables and their states', 'Interactive prototype and design files for developers', '3 rounds of revisions at each stage'],
            action: 'Discuss a Web Application',
          },
        ],
        notes: [
          'The starting price covers the work listed in each card. Additional screens and changes outside the agreed scope are priced separately and approved before the work begins.',
          'Not sure which option is right for you? Tell us about your project. After a short call, we’ll define the scope of work and prepare a proposal.', // TODO: вичитати
        ],
        // Нові підсумки під картками (Figma 15.12.2026): жирний початок і текст
        highlights: [
          { strong: 'Custom quote.', text: 'We confirm the final price after discussing product features and requirements.' },
          { strong: 'Staged payments.', text: 'We divide the budget according to project milestones.' },
          { strong: 'Flexible scope.', text: 'We define tasks around your priorities and product development plans.' },
        ],
        banner: {
          title: 'Planning a product redesign?',
          text: 'Start with a UX audit to identify opportunities for interface improvement.',
          action: 'Discuss a UX audit',
        },
        // ЧЕРНЕТКА перекладу — на вичитку; не показується (у новому макеті немає)
        calcBanner: {
          title: 'Not sure which package to choose?',
          text: 'Answer a few questions and see the estimated budget for your project right away.',
          action: 'Estimate the cost',
        },
        small: 'Prices are final: VAT is not charged. TVA non applicable, art. 293 B du CGI.',
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'Questions About UI/UX', // TODO: вичитати
        ask: { title: 'Have more questions?', text: 'Tell us about your product. We will help define the scope, collaboration format and next steps.', link: 'Ask a question' },
        items: [
          { q: 'What is the difference between UI and UX design?', a: 'UX determines how people interact with a product: finding information, using features and completing tasks. UI covers the visual interface: typography, colours, components and their states. Together they create a cohesive user experience.' },
          { q: 'What should I prepare before we start?', a: 'A product description, key features, audience information and business goals. Existing research, analytics and technical documentation help us understand the project faster. We develop the remaining requirements together.' },
          { q: 'Can I order UX research separately?', a: 'Yes. UX research and audits are available separately. You receive findings and recommendations for product development.' },
          { q: 'Can you redesign an existing product?', a: 'Yes. We analyse the current interface, user journeys and features, identify priority improvements and develop a redesign plan.' },
          { q: 'What is included in the final design handover?', a: 'You receive approved Figma designs, an interactive prototype, components and developer specifications according to the project scope.' },
          { q: 'How long does UI/UX design take?', a: 'Timing depends on product scale, number of journeys and research depth. We prepare an estimated schedule after the initial discussion and confirm it in the proposal.' },
          { q: 'Do you provide support during development?', a: 'We can work with your developers, explain design decisions, clarify component states and check implementation against the designs. We define the support format at the start.' },
        ],
      },
      cta: {
        title: 'Tell Us About Your Project',
        text: ['Share your new product idea or plans to develop an existing one. Together we will determine how design can help achieve your goals.'],
        call: 'Contact us',
        message: 'Discuss your project',
      },
    },
    // ЧЕРНЕТКА перекладу — на вичитку (відповіді 2–8 з рішень у плані)
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      // Figma «Lindigo design new site», 13.12.2026 — ЧЕРНЕТКА, на вичитку
      ask: {
        title: 'Didn’t find your answer?',
        text: 'Write to us or book a free call. We’ll answer your question personally.',
        link: 'Ask a question',
      },
      items: [
        { q: 'How much does a project cost?', a: 'The price depends on the type of project, its complexity and the amount of work. We give the final price after the brief: it depends on what your project needs.', link: { lead: 'For a first estimate, use', text: `our${NBSP}calculator`, path: '/calculator/' } },
        { q: 'How does payment work?', a: `In instalments. For a website: 30${NBSP}% upfront, 50${NBSP}% after the design is approved and 20${NBSP}% on delivery. For a logo: 70${NBSP}% upfront and 30${NBSP}% on delivery.` },
        { q: 'How many revisions are included?', a: 'Three rounds of revisions at each stage. If you change the concept entirely, that’s new work and is billed separately.' },
        { q: 'Can I stop after the analysis?', a: `Yes. After the strategy and structure stage you can stop. You then pay only the 30${NBSP}% deposit and keep the results of the analysis: the sitemap and black-and-white wireframes.` },
        { q: 'When will the website be ready?', a: 'The timeline is set in the proposal for your project. It starts from the day you send us all the materials: texts, photos and access details.' },
        { q: 'What happens after launch?', a: 'For one month after launch we fix our own errors free of charge. After that, your choice: paid website support or 5 hours of free training on how to manage it.' },
        { q: 'What do you need from me to get started?', a: 'For the first call: tell us about your business and show what you already have. For the website work: texts, photos and access details.' },
        { q: 'How quickly do you reply?', a: 'Within two business days.' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    about: {
      eyebrow: 'About the studio',
      leadMuted: 'Beautiful design gets attention.',
      lead: 'Thoughtful design makes a difference.',
      intro: 'Lindigo Design is a French design studio with Ukrainian roots. Our work brings together strategy, technology and aesthetics. We work with small and medium-sized businesses and startups worldwide, in French, English and Ukrainian.',
      text: [
        'We take your project from idea to launch: from brand identity and websites to digital products, photography and content. No need to find a designer, developer and photographer separately – we bring everything together so it all works as one.',
        'We like to understand more than what’s written in the brief. That’s where thoughtful solutions begin.',
      ],
      more: 'About the studio',
    },
    // ЧЕРНЕТКА перекладу назв (Figma, варіант 2) — на вичитку; текст відгуку — справжній (від власниці, 23.12.2026)
    reviews: {
      eyebrow: 'Testimonials',
      title: 'What clients say',
      view: 'View case',
      prev: 'Previous testimonial',
      next: 'Next testimonial',
      navDisabled: 'There is only one testimonial for now.',
      items: [
        {
          slug: 'datatixx',
          // абзаци розділені порожнім рядком
          quote: `Since founding my first company in 1987, I have employed numerous talented developers and designers, but none with the remarkable versatility of Yana${NBSP}Levchenko.

Her designs, from our logo and website to a sophisticated business intelligence platform, have been innovative, intuitive and visually compelling. They have given our products a distinctive and memorable identity. I recommend her without reservation.`,
          author: 'Malcolm Duff',
          meta: `Founder & CEO, DataTixx${NBSP}SAS`,
        },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    photos: {
      eyebrow: 'Photo & content',
      title: 'Visual stories',
      more: 'See photos',
      strip: 'Photo examples',
      // Figma «Lindigo design new site», 13.12.2026. ЧЕРНЕТКА перекладу, на вичитку
      count: `06${NBSP}photos`,
      kinds: [
        { title: 'Website shoots', note: 'page content' },
        { title: 'Social media content', note: 'Instagram, posts' },
        { title: 'Product launch', note: 'photo and video' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    process: {
      eyebrow: 'Four steps from the first call to launch',
      title: 'How we work',
      count: `04${NBSP}steps`, // ЧЕРНЕТКА, на вичитку
      steps: [
        { title: 'Introduction & Brief', text: 'On a free call, we discuss your business, goals and expectations. We prepare a proposal with the scope, cost and timeline. Once the terms are agreed and the deposit is paid, we get started.' },
        { title: 'Research & Strategy', text: 'We study your business, audience and competitors. We define the direction of the project: the website structure, the brand character, the app logic or the photo shoot concept. We gather the materials we need.' },
        { title: 'Design & Concept', text: 'We present the first design solutions. You choose a direction, and we refine the details and make revisions. Once the result is approved, we move on to development and the next payment.' },
        { title: 'Development & Handover', text: 'We bring the approved concept to life and check its quality and that everything matches what we agreed. After the final payment, we launch the website or hand over the finished files with the instructions you need going forward.' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    works: {
      eyebrow: 'Work',
      title: 'Selected work',
      all: 'All work',
      view: 'View project',
      taskLabel: 'Client’s challenge',
      foundLabel: 'What we learned before designing',
      prev: 'Previous case',
      next: 'Next case',
      navDisabled: 'There is only one project for now.',
      // Figma «Lindigo design new site», 13.12.2026: усі чотири напрями на вкладках, порожні — «незабаром». ЧЕРНЕТКА, на вичитку
      directions: { site: 'Website', shop: 'Online store', branding: 'Branding', app: 'App' },
      soon: 'coming soon',
      caseLabel: 'Case',
      items: [
        {
          slug: 'datatixx',
          // Напрям: site | shop | branding | app. На головній — найновіша робота кожного напряму (перша в списку)
          direction: 'site',
          name: 'DataTixx',
          tags: ['Branding', 'Website', 'Web service design'],
          task: 'Explain what datixxia, the DataTixx platform, does through its website. The service uses public tender data to estimate profits for any industry in any region.',
          found: 'Who visits the website and what each audience needs to understand first. A company wants to know where the market is growing. A bank or insurer wants to assess how reliable an industry is. A chamber of commerce wants to understand how businesses in its region are performing.',
          // Для майбутньої сторінки кейсу (на головній не показується)
          pageNote: 'We also designed the platform’s web application. The screens cannot be shown because the product is under NDA.',
        },
      ],
    },
    // Блок «04б Філософія» (Figma «Lindigo design new site», 13.12.2026). ЧЕРНЕТКА перекладу, на вичитку
    // Біжуча стрічка зі сферами між «Філософією» і «Як ми працюємо» (Figma «04в Стрічки»)
    spheres: {
      label: 'Industries',
      items: ['Health & Wellbeing', 'Home & Nature', 'Startups', 'Finance & Analytics', 'Education & Culture', 'E-commerce'],
    },
    philosophy: {
      label: 'Our philosophy',
      studio: 'Lindigo Design Studio',
      caption: 'Form · Sense · Human',
      lines: ['Before giving', '{meaning} an idea *form*,', 'grasp its|*sense*.', 'Before|designing,', 'know|who', 'it’s for. {human}'],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    principles: {
      // Figma «Lindigo design new site», 13.12.2026; нові фрази — ЧЕРНЕТКА перекладу, на вичитку
      eyebrow: 'What matters to us',
      title: 'Principles',
      count: `04${NBSP}principles`,
      lead: 'Design gives shape to your ideas',
      leadMuted: `and helps you turn them into results that matter. Good design makes complex things easier to understand and interactions feel${NBSP}natural.`,
      concepts: ['Complex made clear', 'Natural interactions', 'A consistent experience'],
      outro: 'These four principles guide the decisions we make in every project.',
      items: [
        { title: 'Every element has a job', text: 'Every button, image and block has a clear role: to help visitors understand you and take the next step.' },
        { title: 'Your audience first', text: 'We choose fonts, colours and layouts for the people you want to reach.' },
        { title: 'Creative collaboration', text: 'You know your business best. We know how to turn that knowledge into design. The strongest result comes when both work together.' },
        { title: 'Built to grow', text: 'We create a set of colours, fonts and ready-made elements. When you need a new page or product, it’s easy to add it in the same style.' },
      ],
    },
    // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
    directions: {
      eyebrow: 'What we do',
      title: 'Expertise',
      // ЧЕРНЕТКА — на вичитку
      count: `05${NBSP}areas`,
      more: 'Learn more',
      items: [
        {
          title: 'UI/UX & prototypes',
          tags: ['UX', 'UI', 'Prototype'],
          text: 'An app or web service where users can find their way without confusion. We test the logic on a clickable prototype before anything gets built.',
        },
        {
          title: 'Turnkey websites',
          tags: ['Design', 'Development', 'Launch'],
          text: 'A website that clearly explains what you do and makes it easy for visitors to contact you or book your services. We take it from structure to launch on your domain, and you can update texts and photos yourself.',
        },
        {
          title: 'Online stores',
          tags: ['Shopify', 'Custom code'],
          text: 'A store where customers quickly find the right product and check out in a few steps. On your side, managing products and orders stays simple.',
        },
        {
          title: 'Branding & logos',
          tags: ['Logo', 'Visual identity', 'Brand book'],
          text: 'A logo and visual identity that reflect your brand’s character and help people recognize it. One consistent style across your website, packaging, social media and print.',
        },
        {
          title: 'Photo & content',
          tags: ['Fashion', 'Social media content'],
          text: 'Photos, videos and social media posts made for a specific goal: launching a product, filling your website or growing your Instagram. We plan each shoot around what you need it for.',
        },
      ],
    },
    menu: {
      label: 'Menu',
      close: 'Close menu',
      nav: ['Work', 'Services', 'Studio', 'Blog', 'Contact'],
      servicesAll: 'All services',
      contactTitle: 'Get in touch',
      call: 'Book a call',
      message: 'Send a message',
      socialTitle: 'Social',
      // TODO proofread EN
      place: 'France · Working with clients worldwide',
    },
    theme: {
      label: 'Dark theme',
    },
    footer: {
      rights: 'All rights reserved',
    },
    meta: {
      title: 'Lindigo Design Studio – strategy first, then design',
      description:
        'We design web services, websites and brands for startups and small and medium-sized businesses. Every choice in the mockup has a reason.',
    },
    header: {
      bookCall: 'Book a call',
      menu: 'Open menu',
      langButton: 'Language: English. Change language',
      languages: 'Site language',
      home: 'Lindigo Design Studio, home',
    },
    hero: {
      title: ['Strategy', 'comes first.'],
      tagline: `Then a design that${NBSP}works.`,
      // ЧЕРНЕТКА перекладу нових підписів — на вичитку
      studio: 'Design studio',
      place: 'Normandy · France',
      services: 'Websites · Interfaces · Brands',
      // ЧЕРНЕТКА перекладу з української (Figma, варіант 2) — на вичитку
      lead: `Your business has its own story and goals. We study them and create websites, interfaces and brands that fit your${NBSP}needs.`,
      leadWidth: '665px',
      primary: 'Discuss your project',
      secondary: 'View our work',
      latest: 'Latest project',
      openCase: 'View project',
    },
  },
  uk: {
    cta: { title: 'Розкажіть про свій проєкт', text: 'Перший дзвінок безкоштовний. Почнемо з питань про ваш бізнес.', message: 'Обговорити проєкт' },
    footerNav: { site: 'Сайт', calculator: 'Калькулятор', social: 'Соцмережі', contact: 'Зв’язок', email: 'Email', messenger: 'Месенджер', legal: 'Mentions légales', privacy: 'Confidentialité', region: 'Нормандія · Франція', services: 'Сайти · Інтерфейси · Бренди', photo: 'Фото й контент' },
    heroCalc: 'Розрахувати вартість', // кнопка в перших екранах «Послуги» й «Роботи» (Figma 14.12.2026)
    // Заглушка сторінок, яких ще немає. ЧЕРНЕТКА — на вичитку
    stub: { text: 'Ця сторінка ще в роботі.' },
    // Сторінка послуги «UI/UX дизайн і прототипування» — тексти з макета Figma
    uiux: {
      meta: {
        title: 'UI/UX дизайн застосунків і вебплатформ – Lindigo Design Studio',
      },
      hero: {
        crumbs: ['Послуги', 'UI/UX дизайн'],
        crumbsLabel: 'Хлібні крихти',
        title: `UI/UX дизайн застосунків і${NBSP}вебплатформ`,
        titleMain: 'UI/UX дизайн',
        titleSub: 'і прототипування',
        counter: 'UX-дослідження · UI-дизайн · Прототипування',
        lead: 'Проєктуємо інтерфейси вебсервісів, SaaS-платформ і мобільних застосунків. Поєднуємо потреби користувачів із цілями бізнесу, створюючи зрозумілі та зручні цифрові продукти.',
        tags: ['UX-дослідження', 'UI-дизайн', 'Прототипування', 'Вебсервіси', 'Застосунки'],
        tagsLabel: 'Що робимо',
        industries: ['Здоров’я й добробут', 'Дім і природа', 'Стартапи', 'Фінанси й аналітика', 'Освіта й культура', 'E-commerce'],
        industriesLabel: 'Сфери',
        primary: 'Обговорити проєкт',
        secondary: 'Дивитися роботи',
        cardLabel: 'Проєкт з UI/UX',
      },
      audience: {
        eyebrow: 'Для вашого бізнесу',
        title: 'Коли потрібен UI/UX',
        lead: 'Від запуску нового продукту до розвитку наявного – допомагаємо перетворити бізнес-вимоги та потреби користувачів на продумані інтерфейси.',
        items: [
          { title: 'Новий продукт', text: 'Перетворюємо ідею на інтерактивний прототип, який можна протестувати, презентувати інвесторам і передати в розробку.' },
          { title: 'Розвиток продукту', text: 'Аналізуємо наявний інтерфейс, покращуємо користувацькі сценарії та інтегруємо нові функції.' },
          { title: 'Складні системи', text: 'Проєктуємо зрозумілі інтерфейси для SaaS, CRM, аналітичних платформ і сервісів із великим обсягом даних.' },
        ],
      },
      projects: {
        eyebrow: 'Вибрані роботи',
        heading: 'Проєкти',
        title: ['Складні завдання.', 'Зрозумілі рішення.'],
        lead: 'Перетворюємо складні процеси на зручні інтерфейси, а бізнес-ідеї – на продукти, якими приємно користуватися.',
        filterLabel: 'Фільтр за сферою',
        all: 'Усі',
        categories: { finance: 'Фінанси й аналітика', education: 'Освіта й культура', ecommerce: 'E-commerce і маркетплейси', health: 'Здоров’я й добробут', home: 'Дім і природа' },
        platforms: { app: 'Застосунок', web: 'Вебсервіс' },
        clientGroup: 'Клієнтські проєкти',
        ownGroup: 'Власні проєкти та концепти',
        whatLabel: 'Що це',
        didLabel: 'Що зробили',
        industryLabel: 'Сфера',
        viewCase: 'Дивитися кейс',
        more: 'Більше проєктів',
        texts: {
          datatixx: {
            what: 'Аналітична платформа для оцінювання ринків на основі даних публічних тендерів.',
            did: 'UX-дослідження, дизайн вебсервісу, сайт і брендинг',
          },
          'frelia-ux-ui-design': 'Цифровий паспорт домашньої тварини: щеплення, документи та ветеринарна інформація.',
          solvia: 'Платформа для ментального здоров’я.',
          atlasona: 'Маркетплейс вражень з AI-компаньйоном Atlas.',
          'stary-lev': 'Концепт застосунку для купівлі, читання та прослуховування книг.',
          greenthumbhub: 'Вебсервіс для садівників.',
          smart: 'Кабінет студента та журнал викладача для IT-школи.',
        },
      },
      stages: {
        eyebrow: 'Як ми працюємо',
        heading: 'Етапи',
        title: '',
        resultLabel: 'Результат',
        steps: [
          { title: 'Дослідження', text: 'Вивчаємо продукт, бізнес-вимоги, конкурентів і потреби користувачів. Визначаємо цілі, функціональність та обсяг проєкту.', result: 'Вимоги та напрям проєктування.' },
          { title: 'UX і структура', text: 'Опрацьовуємо архітектуру інформації, навігацію та користувацькі сценарії. Створюємо схематичні макети ключових екранів.', result: 'User Flow та Wireframes.' },
          { title: 'UI і прототипування', text: 'Формуємо візуальний стиль, деталізуємо інтерфейси та створюємо інтерактивний прототип. Опрацьовуємо компоненти й стани елементів.', result: 'UI-дизайн та інтерактивний прототип.' },
          { title: 'Перевірка і передача', text: 'Перевіряємо користувацькі сценарії, уточнюємо деталі та готуємо макети, компоненти й документацію для команди розробників.', result: 'Дизайн, підготовлений до розробки.' },
        ],
      },
      pricing: {
        eyebrow: 'Бюджет',
        title: 'Скільки коштує',
        lead: 'Вартість UI/UX дизайну залежить від функціональності продукту, кількості екранів, глибини досліджень та складності користувацьких сценаріїв. Нижче – орієнтири для планування бюджету.',
        includedLabel: 'Що входить у стартову ціну',
        from: 'від',
        // без «HT» біля цін: клієнт сприймав би це як «плюс 20 %» (прайс 17.12.2026); ПДВ не нараховується
        tax: '',
        plans: [
          {
            title: 'Прототип ключового сценарію',
            for: 'Щоб перевірити ідею до початку розробки або представити її інвесторам.',
            price: `3${NBSP}200${NBSP}€`,
            items: ['Один основний сценарій – наприклад, реєстрація або оформлення замовлення', `До 10${NBSP}екранів`, 'Короткий аналіз цільової аудиторії та конкурентів', 'Схеми екранів і візуальний дизайн у стилі вашого бренду', 'Інтерактивний прототип у Figma, який можна переглянути та протестувати', `3${NBSP}раунди правок`],
            action: 'Обговорити прототип',
          },
          {
            title: 'Дизайн мобільного застосунку',
            for: 'Для продуктів, якими користуватимуться зі смартфона.',
            price: `8${NBSP}500${NBSP}€`,
            items: ['Основні сценарії та навігація застосунку', `До 20${NBSP}екранів для однієї платформи – iOS або Android`, 'Бібліотека компонентів: кнопки, форми, картки та їхні стани', 'Інтерактивний прототип для перегляду на смартфоні', 'Дизайн-файли для передачі розробникам', `3${NBSP}раунди правок на кожному етапі`],
            action: 'Обговорити застосунок',
          },
          {
            title: 'Дизайн вебсервісу',
            for: 'Для онлайн-платформ, особистих кабінетів і внутрішніх систем компаній.',
            price: `11${NBSP}000${NBSP}€`,
            items: ['Інтерв’ю з користувачами або аналіз наявних даних', 'Структура екранів і основні сценарії користування', `До 25${NBSP}екранів для комп’ютера та мобільна версія ключових екранів`, 'Бібліотека компонентів: кнопки, форми, таблиці та їхні стани', 'Інтерактивний прототип і дизайн-файли для розробників', `3${NBSP}раунди правок на кожному етапі`],
            action: 'Обговорити вебсервіс',
          },
        ],
        notes: [
          'Стартова ціна охоплює роботи, перелічені в картці. Додаткові екрани та зміни поза погодженим обсягом оцінюємо окремо й узгоджуємо до початку роботи.',
          'Не впевнені, який формат вам підходить? Розкажіть про свій проєкт. Після короткої розмови ми визначимо необхідний обсяг робіт і підготуємо пропозицію.',
        ],
        // Нові підсумки під картками (Figma 15.12.2026): жирний початок і текст
        highlights: [
          { strong: 'Індивідуальний розрахунок.', text: 'Остаточну вартість визначаємо після обговорення функціональності та вимог до продукту.' },
          { strong: 'Поетапна оплата.', text: 'Розподіляємо бюджет відповідно до етапів реалізації проєкту.' },
          { strong: 'Гнучкий обсяг робіт.', text: 'Формуємо перелік завдань з урахуванням ваших пріоритетів і планів розвитку продукту.' },
        ],
        banner: {
          title: 'Плануєте оновлення наявного продукту?',
          text: 'Почнімо з UX-аудиту, щоб визначити можливості для покращення інтерфейсу.',
          action: 'Обговорити UX-аудит',
        },
        // не показується (у новому макеті немає)
        calcBanner: {
          title: 'Не знаєте, який пакет обрати?',
          text: 'Дайте відповідь на кілька питань і одразу побачите орієнтовний бюджет свого проєкту.',
          action: 'Оцінити вартість',
        },
        small: 'Ціни фінальні: ПДВ не нараховується. TVA non applicable, art. 293 B du CGI.',
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'Питання про UI/UX',
        ask: { title: 'Маєте додаткові запитання?', text: 'Розкажіть про ваш продукт. Допоможемо визначити обсяг робіт, формат співпраці та наступні кроки.', link: 'Поставити запитання' },
        items: [
          { q: 'Чим UI-дизайн відрізняється від UX?', a: 'UX визначає, як людина взаємодіє з продуктом: знаходить інформацію, користується функціями та виконує завдання. UI відповідає за візуальну складову інтерфейсу: типографіку, кольори, компоненти та їхні стани. Разом вони формують цілісний користувацький досвід.' },
          { q: 'Що потрібно підготувати перед початком роботи?', a: 'Опис продукту, основні функції, інформацію про аудиторію та цілі бізнесу. Наявні дослідження, аналітика й технічна документація допоможуть швидше зануритися в проєкт. Решту вимог визначимо разом.' },
          { q: 'Чи можна замовити лише UX-дослідження?', a: 'Так. UX-дослідження та аудит доступні як окремі послуги. Ви отримаєте висновки й рекомендації для розвитку продукту.' },
          { q: 'Чи можна оновити дизайн наявного продукту?', a: 'Так. Аналізуємо інтерфейс, користувацькі сценарії та функції, визначаємо пріоритетні покращення й складаємо план редизайну.' },
          { q: 'Що входить у фінальну передачу дизайну?', a: 'Погоджені макети у Figma, інтерактивний прототип, компоненти та специфікації для розробників – відповідно до обсягу проєкту.' },
          { q: 'Скільки часу займає UI/UX дизайн?', a: 'Строки залежать від масштабу продукту, кількості сценаріїв і глибини досліджень. Орієнтовний графік готуємо після першого обговорення й фіксуємо в пропозиції.' },
          { q: 'Чи супроводжуєте ви проєкт під час розробки?', a: 'Можемо працювати з вашими розробниками: пояснювати дизайн-рішення, уточнювати стани компонентів і перевіряти відповідність реалізації макетам. Формат супроводу визначаємо на початку проєкту.' },
        ],
      },
      cta: {
        title: 'Розкажіть про свій проєкт',
        text: ['Поділіться ідеєю нового продукту або планами розвитку наявного. Разом визначимо, як дизайн допоможе реалізувати ваші завдання.'],
        call: 'Написати нам',
        message: 'Обговорити проєкт',
      },
    },
    // Відповідь 1 — з макета (без цін «від [XX €]»: їх ще не визначено). Відповіді 2–8 — ЧЕРНЕТКА з рішень у плані (розділи 11, 13)
    faq: {
      eyebrow: 'FAQ',
      title: 'Часті питання',
      // Figma «Lindigo design new site», 13.12.2026
      ask: {
        title: 'Не знайшли відповідь?',
        text: 'Напишіть нам або запишіться на безкоштовний дзвінок. Відповімо на ваше питання особисто.',
        link: 'Поставити питання',
      },
      items: [
        { q: 'Скільки коштує проєкт?', a: 'Вартість залежить від типу проєкту, його складності й обсягу роботи. Остаточну вартість називаємо після брифінгу: вона залежить від потреб вашого проєкту.', link: { lead: 'Для першої оцінки скористайтеся', text: `нашим${NBSP}калькулятором`, path: '/calculator/' } },
        { q: 'Як проходить оплата?', a: `Частинами. Для сайту: 30${NBSP}% на старті, 50${NBSP}% після погодження дизайну і 20${NBSP}% під час здачі. Для логотипа: 70${NBSP}% на старті і 30${NBSP}% під час здачі.` },
        { q: 'Скільки правок входить у вартість?', a: 'Три кола правок на кожному етапі. Якщо ви повністю міняєте концепцію, це вже нова робота, і вона оплачується окремо.' },
        { q: 'Чи можна зупинитися після аналізу?', a: `Так. Після етапу стратегії й структури ви можете зупинитись. Тоді ви платите лише передоплату 30${NBSP}% і забираєте результати аналізу: карту сайту й чорно-білі макети.` },
        { q: 'Коли сайт буде готовий?', a: 'Строк записуємо в пропозиції для вашого проєкту. Він рахується від дня, коли ви передали всі матеріали: тексти, фото й доступи.' },
        { q: 'Що буде після запуску?', a: 'Місяць після запуску безкоштовно виправляємо свої помилки. Далі на вибір: платна підтримка сайту або 5 годин безкоштовного навчання, як із ним працювати.' },
        { q: 'Що потрібно від мене для початку роботи?', a: 'Для першого дзвінка – розповісти про бізнес і показати, що вже є. Для роботи над сайтом – тексти, фото й доступи.' },
        { q: 'Як швидко ви відповідаєте?', a: 'Протягом двох робочих днів.' },
      ],
    },
    about: {
      eyebrow: 'Про студію',
      leadMuted: 'Красивий дизайн привертає увагу.',
      lead: 'Продуманий – має значення.',
      intro: 'Lindigo Design – французька дизайн-студія з українським корінням. У нашій роботі поєднуються стратегія, технології та естетика. Працюємо з малим і середнім бізнесом та стартапами по всьому світу французькою, англійською та українською.',
      text: [
        'Ведемо проєкт від ідеї до реалізації: від айдентики та сайтів до цифрових продуктів, фотографії й контенту. Вам не потрібно окремо шукати дизайнера, розробника та фотографа – ми об’єднуємо ці напрями, щоб усе працювало як єдине ціле.',
        'Ми любимо розуміти більше, ніж написано в брифі. Саме з цього народжуються рішення, які працюють.',
      ],
      more: 'Про студію',
    },
    reviews: {
      eyebrow: 'Відгуки',
      title: 'Що кажуть клієнти',
      view: 'Дивитися кейс',
      prev: 'Попередній відгук',
      next: 'Наступний відгук',
      navDisabled: 'Поки що тут один відгук.',
      // У макеті лічильник «01 / 03», але заповнений лише один відгук
      items: [
        {
          slug: 'datatixx',
          // ЧЕРНЕТКА перекладу з англійської й французької (власниця дала EN і FR), на вичитку.
          // Абзаци розділені порожнім рядком
          quote: `Відтоді як 1987${NBSP}року я заснував свою першу компанію, я працював з багатьма талановитими розробниками й дизайнерами, але жоден з${NBSP}них не мав такої дивовижної універсальності, як Яна${NBSP}Левченко.

Її дизайн, від нашого логотипа й сайту до складної платформи бізнес-аналітики, інноваційний, зрозумілий і візуально виразний. Він дав нашим продуктам самобутній образ, який запам’ятовується. Я рекомендую її без жодних застережень.`,
          author: 'Malcolm Duff',
          meta: `Засновник і генеральний директор DataTixx${NBSP}SAS`,
        },
      ],
    },
    photos: {
      eyebrow: 'Фото й контент',
      title: 'Візуальні історії',
      more: 'Дивитися фото',
      strip: 'Приклади фото',
      // Figma «Lindigo design new site», 13.12.2026
      count: `06${NBSP}кадрів`,
      kinds: [
        { title: 'Зйомки для сайту', note: 'наповнення сторінок' },
        { title: 'Контент для соцмереж', note: 'Instagram, публікації' },
        { title: 'Запуск продукту', note: 'фото й відео' },
      ],
    },
    process: {
      eyebrow: 'Чотири кроки від дзвінка до запуску',
      title: 'Як ми працюємо',
      count: `04${NBSP}кроків`,
      steps: [
        { title: 'Знайомство і брифінг', text: 'На безкоштовному дзвінку обговорюємо ваш бізнес, завдання та очікування. Готуємо пропозицію з обсягом робіт, вартістю та строками. Після узгодження умов і внесення передоплати розпочинаємо роботу.' },
        { title: 'Дослідження і стратегія', text: 'Вивчаємо ваш бізнес, аудиторію та конкурентів. Визначаємо напрям проєкту: структуру сайту, характер бренду, логіку застосунку або концепцію зйомки. Збираємо необхідні матеріали.' },
        { title: 'Дизайн і концепція', text: 'Презентуємо перші дизайнерські рішення. Ви обираєте напрям, а ми опрацьовуємо деталі та вносимо правки. Після затвердження результату переходимо до реалізації та наступного етапу оплати.' },
        { title: 'Реалізація і передача', text: 'Втілюємо затверджену концепцію, перевіряємо якість та відповідність домовленостям. Після фінальної оплати запускаємо сайт або передаємо готові матеріали й необхідні інструкції для подальшої роботи.' },
      ],
    },
    works: {
      eyebrow: 'Роботи',
      title: 'Вибрані роботи',
      all: 'Усі роботи',
      view: 'Дивитися кейс',
      taskLabel: 'Задача клієнта',
      foundLabel: 'Що з’ясували до дизайну',
      prev: 'Попередній кейс',
      next: 'Наступний кейс',
      navDisabled: 'Поки що тут одна робота.',
      // Figma «Lindigo design new site», 13.12.2026: усі чотири напрями на вкладках, порожні — «незабаром»
      directions: { site: 'Сайт', shop: 'Інтернет-магазин', branding: 'Брендинг', app: 'Застосунок' },
      soon: 'незабаром',
      caseLabel: 'Кейс',
      // Кейси Luigi Contessi, «Логотипи» й Frelia є в макеті лише назвами на вкладках — чекаємо на зміст
      items: [
        {
          slug: 'datatixx',
          // Напрям: site | shop | branding | app. На головній — найновіша робота кожного напряму (перша в списку)
          direction: 'site',
          name: 'DataTixx',
          tags: ['Брендинг', 'Сайт', 'Дизайн вебсервісу'],
          task: 'Пояснити на сайті, що робить datixxia. Сервіс бере дані публічних тендерів і за ними рахує прибуток будь-якої галузі в будь-якому регіоні.',
          found: 'Хто приходить на сайт і що кожен має зрозуміти першим. Компанія хоче знати, де ринок росте. Банк чи страхова – наскільки надійна галузь. Торгова палата – як почуваються бізнеси її регіону.',
          // Для майбутньої сторінки кейсу (на головній не показується)
          pageNote: 'Також ми спроєктували вебсервіс платформи. Екрани не показуємо: продукт під NDA.',
        },
      ],
    },
    // Блок «04б Філософія» (Figma «Lindigo design new site», 13.12.2026)
    // Біжуча стрічка зі сферами між «Філософією» і «Як ми працюємо» (Figma «04в Стрічки»)
    spheres: {
      label: 'Сфери',
      items: ['Здоров’я й добробут', 'Дім і природа', 'Стартапи', 'Фінанси й аналітика', 'Освіта й культура', 'E-commerce'],
    },
    philosophy: {
      label: 'Наша філософія',
      studio: 'Lindigo Design Studio',
      caption: 'Form · Sense · Human',
      lines: ['Перш ніж надати ідеї', '{meaning} *форму*, потрібно', 'зрозуміти|її *сенс*.', 'Перш ніж|створити', 'дизайн –|зрозуміти,', 'для кого він. {human}'],
    },
    principles: {
      // Figma «Lindigo design new site», 13.12.2026
      eyebrow: 'Що для нас важливо',
      title: 'Принципи',
      count: `04${NBSP}принципи`,
      lead: 'Дизайн надає форму вашим ідеям і',
      leadMuted: `спрямовує їх на досягнення ваших цілей. Хороший дизайн робить складне зрозумілим, а взаємодію –${NBSP}природною.`,
      concepts: ['Складне – зрозуміле', 'Природна взаємодія', 'Цілісне враження'],
      outro: 'Ці чотири принципи визначають рішення, які ми приймаємо в кожному проєкті.',
      items: [
        { title: 'Кожен елемент має своє призначення', text: 'Кожна кнопка, зображення та блок мають чітку роль: допомогти відвідувачам зрозуміти вашу діяльність і зробити наступний крок.' },
        { title: 'Ваша аудиторія – на першому місці', text: 'Ми обираємо шрифти, кольори та композицію з урахуванням людей, до яких ви хочете звернутися.' },
        { title: 'Творча співпраця', text: 'Ви знаєте свій бізнес краще за всіх. Ми знаємо, як втілити ці знання в дизайні. Найкращий результат народжується тоді, коли ми працюємо разом.' },
        { title: 'Створено для розвитку', text: 'Ми створюємо систему кольорів, шрифтів і готових до використання елементів. Коли вам знадобиться нова сторінка або продукт, їх буде легко додати, зберігаючи єдиний візуальний стиль.' },
      ],
    },
    directions: {
      eyebrow: 'Що ми робимо',
      title: 'Напрями',
      count: `05${NBSP}напрямів`,
      more: 'Детальніше',
      items: [
        {
          title: 'UI/UX та прототипи',
          tags: ['UX', 'UI', 'Прототип'],
          text: 'Застосунок або вебсервіс, у якому користувачі легко орієнтуються та знаходять потрібну інформацію без зайвих труднощів. Ми перевіряємо логіку взаємодії на інтерактивному прототипі ще до початку розробки.',
        },
        {
          title: 'Сайти під ключ',
          tags: ['Дизайн', 'Розробка', 'Запуск'],
          text: 'Сайт, який зрозуміло представляє ваш бізнес і дозволяє відвідувачам легко зв’язатися з вами або забронювати послугу. Ми супроводжуємо проєкт від створення структури до запуску на вашому домені, а тексти й фотографії ви зможете оновлювати самостійно.',
        },
        {
          title: 'Інтернет-магазини',
          tags: ['Shopify', 'Власний код'],
          text: 'Інтернет-магазин, у якому покупці швидко знаходять потрібний товар і оформлюють замовлення за кілька кроків. А для вас керування товарами та замовленнями залишається простим.',
        },
        {
          title: 'Брендинг і логотипи',
          tags: ['Логотип', 'Стиль', 'Брендбук'],
          text: 'Логотип і фірмовий стиль, які відображають характер вашого бренду та допомагають зробити його впізнаваним. Єдина візуальна стилістика для сайту, пакування, соціальних мереж і друкованих матеріалів.',
        },
        {
          title: 'Фото та контент',
          tags: ['Fashion', 'Контент для соцмереж'],
          text: 'Фотографії, відео й публікації для соціальних мереж, створені під конкретну мету: запуск продукту, наповнення сайту або розвиток Instagram. Ми плануємо кожну зйомку з урахуванням того, як і для чого ви використовуватимете матеріали.',
        },
      ],
    },
    menu: {
      label: 'Меню',
      close: 'Закрити меню',
      nav: ['Роботи', 'Послуги', 'Студія', 'Блог', 'Контакт'],
      servicesAll: 'Усі послуги',
      contactTitle: 'Зв’язок',
      call: 'Записатися на дзвінок',
      message: 'Надіслати повідомлення',
      socialTitle: 'Соцмережі',
      place: 'Франція · Працюємо з клієнтами з усього світу',
    },
    theme: {
      label: 'Темна тема',
    },
    footer: {
      rights: 'Усі права захищені',
    },
    meta: {
      title: 'Lindigo Design Studio – спочатку стратегія, потім дизайн',
      description:
        'Проєктуємо вебсервіси, сайти й бренди для стартапів, малого й середнього бізнесу. Кожне рішення в макеті має причину.',
    },
    header: {
      bookCall: 'Записатися на дзвінок',
      menu: 'Відкрити меню',
      langButton: 'Мова: українська. Змінити мову',
      languages: 'Мова сайту',
      home: 'Lindigo Design Studio, головна',
    },
    hero: {
      title: ['Спочатку', 'стратегія.'],
      tagline: `Потім дизайн, який${NBSP}працює.`,
      studio: 'Студія дизайну',
      place: 'Нормандія · Франція',
      services: 'Сайти · Інтерфейси · Бренди',
      lead: `Ваш бізнес має власну історію та цілі. Ми вивчаємо їх та створюємо сайти, інтерфейси та бренди, які відповідають вашим${NBSP}задачам.`,
      leadWidth: '665px',
      primary: 'Обговорити проєкт',
      secondary: 'Дивитися роботи',
      latest: 'Остання робота',
      openCase: 'Відкрити кейс',
    },
  },
} satisfies Record<Locale, unknown>;

export type UI = (typeof ui)[Locale];

/** Адреси пунктів меню: однакові для всіх мов, лише з мовним префіксом */
export const menuPaths = ['/realisations/', '/services/', '/studio/', '/blog/', '/contact/'] as const;

/**
 * Сторінки напрямів (Figma «Варіант 2», блок «Напрями»). Сайти й магазини ведуть на одну сторінку (план, розділ 3).
 * Адреси попередні: сторінок послуг ще немає.
 */
export const directionPaths = ['/services/ui-ux/', '/services/sites/', '/services/shops/', '/services/branding/', '/services/photo/'] as const;

/** Нерозривний пробіл між двома останніми словами: на рядку не лишається одне слово */
export const keepLastWords = (text: string) => text.replace(/ (\S+)$/, '\u00A0$1');

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yana-levchenko-ua/' },
  { name: 'Behance', href: 'https://www.behance.net/lindigo-design' },
  { name: 'Instagram', href: 'https://www.instagram.com/lindigo_webstudio' },
] as const;
