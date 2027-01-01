@AGENTS.md

# Lindigo Design — сайт-портфоліо студії

## Стек

- Astro 7, статична збірка. Команди: `npm run dev`, `npm run build`, `npm run preview`, `npm run check`.
- Стилі — звичайний CSS: компоненти `.astro` з власними стилями і CSS-змінні в `src/styles/global.css`. Tailwind і `@theme` у проєкті немає.
- Шрифти з `@fontsource-variable`: Unbounded (заголовки), Mulish (текст і підписи).
- Блоки головної — `src/components/*.astro`, тексти трьома мовами — `src/i18n/ui.ts`, картинки — `src/assets/`.
- План сайту, тексти й рішення власниці: [docs/plan.md](docs/plan.md). Мобільний дизайн: [docs/figma-mobile-brief.md](docs/figma-mobile-brief.md).

## CMS (Keystatic)

- Адмінка для кейсів і статей: `/keystatic`. Вона є в `npm run dev` (http://127.0.0.1:4321/keystatic) і на копії сайту на Vercel. У статичні збірки для Hostinger і GitHub Pages не потрапляє: `astro.config.mjs` вмикає `@astrojs/react` і `@keystatic/astro` лише в `astro dev` або на Vercel.
- Два режими зберігання (`storage` у `keystatic.config.ts`, вибір — змінна `PUBLIC_KEYSTATIC_GITHUB`):
  - **локальний** — за замовчуванням у `npm run dev`: зміни записуються у файли проєкту, далі звичайний коміт;
  - **GitHub** — на Vercel (змінну ставить сам `astro.config.mjs`, коли Vercel збирає з `VERCEL=1`) і локально через `npm run dev:github` (`scripts/dev-github.mjs`). Вхід через GitHub App; кожне збереження — коміт **одразу в `main`** репозиторію `lindigo-design/Lindigo-design`, без гілок (рішення власниці). Після нього GitHub Actions публікує сайт, як після мерджа.
- **Копія з адмінкою на Vercel** (https://lindigo-design.vercel.app/keystatic): адаптер `@astrojs/vercel`, на сервері працюють лише `/keystatic` і `/api/keystatic`. Сторінок сайту там немає (рішення власниці 19.12.2026): інтеграція `vercel-admin-only` в `astro.config.mjs` після збірки лишає тільки `_astro/`, головна переводить на `/keystatic`, `robots.txt` забороняє індексацію. Результат збережень дивимося на тестовій копії Hostinger. На копії `noindex`, без Google Analytics (`PUBLIC_ADMIN_COPY`), форми пропонують надіслати лист зі своєї пошти (PHP там немає). `site` — адреса проєкту на Vercel (`VERCEL_PROJECT_PRODUCTION_URL`).
- Змінні GitHub-режиму: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Keystatic записує їх у `.env`, коли власниця створює GitHub App з екрана налаштування (`npm run dev:github`); ті самі значення — у Environment Variables проєкту на Vercel. Без них збірка проходить, адмінка просить налаштування. `.env` не читати й не комітити.
- Dev-сервер слухає `127.0.0.1:4321` (`server` в `astro.config.mjs`): туди GitHub повертає після входу.
- Конфіг: [keystatic.config.ts](keystatic.config.ts) у корені. Інтерфейс адмінки англійською.
- Кейси — три колекції з однаковими полями, по одній на мову: «Work · FR», «Work · EN», «Work · UK». Файли: `src/content/work/{fr,en,uk}/<slug>.mdoc` (поля у frontmatter, текст кейсу `content` — у тілі). Slug однаковий у всіх мовах. Для Astro це одна колекція `work` ([src/content.config.ts](src/content.config.ts), id — `<мова>/<slug>`).
- Картинки кейсів (обкладинка, картинка для шерингу, «Наступний проєкт», картинки блоків): `src/assets/work/<slug>/`, Astro сам їх стискає. Теку з slug Keystatic додає сам, у шлях конфігу `{slug}` не пишемо. Картинки спільні для трьох мов: якщо замінити чи видалити картинку в одній мові, Keystatic прибере старий файл, і збірка інших мов упаде з поясненням ([src/data/work-images.ts](src/data/work-images.ts)).
- Чернетки (`draft`) на сайт не потрапляють, у `npm run dev` їх видно. За прямою адресою чернетка — 404, без заглушки «скоро», навіть якщо на цю адресу веде картка (`src/data/stubs.ts`).
- Поле «Order»: у двох опублікованих кейсів однієї мови номер не може збігатися — збірка зупиняється з поясненням (`src/data/work-entries.ts`).
- **Каталог «Роботи»**: зверстані картки (`src/data/works.ts`) лишаються як є. Опубліковані кейси з Keystatic, яких там немає, самі з'являються в модулі «Нові проєкти» (`WorksCatalog.astro`) за полем «Order», картка — `src/components/case/CaseCard.astro` (обкладинка, назва, рік, напрями, опис). Фільтри — з полів «Work type» та «Industry» (ключі — `src/data/work-taxonomy.ts`). Кейс, який треба показати в модулі свого напряму (як POLYVA в «Брендингу»), додаємо в `works.ts` вручну, з копією обкладинки в `src/assets/works/covers/`; тоді з «Нових проєктів» він зникає сам. Виняток — вільне місце ліворуч від POLYVA в «Брендингу» (`slot` у `works.ts`, рішення власниці 31.12.2026): перший за «Order» опублікований кейс з «Work type» Branding, якого немає в `works.ts`, стає туди сам, обкладинка обрізається під вузьку картку (435 × 496); поки такого кейса немає, місце порожнє.
- **«Оновлення портфоліо»** на сторінці «Роботи» між каталогом і блогом (`WorksUpdates.astro`): три найновіші опубліковані кейси з Keystatic (більший «Order» першим), з'являються самі. Картка — як на UI/UX: фото, номер, назва, сфера й тип (з полів «Industry» і «Work type»; порожні — рядка немає), «Summary».
- **Картка «Остання робота» в першому екрані** (головна `Hero.astro`, «Послуги» `ServicesHero.astro`, «Роботи» `WorksHero.astro`, «Сайти», «Магазини», «Брендинг» у `ServicePage.astro`, UI/UX у `UiuxPage.astro`): опубліковані кейси з Keystatic додаються самі (`src/data/latest-works.ts`), новіші (більший «Order») першими, далі робота з макета; не більше п'яти. Головна, «Послуги» й «Роботи» — кейси всіх напрямів, послуги — свого «Work type» (UI/UX — `apps`). «Фото й контент» і «Студія» — без змін. Усі слайди картки лежать в одній клітинці (`WorkCard.astro`), тому обкладинка не зсувається, коли змінюється довжина назви.
- **Превʼю кейсів і статей з адмінки** (і чернеток): кнопка превʼю в Keystatic (`previewUrl` у `workCollection` і `blogCollection`) → `/preview/start/<slug>?kind=work|blog&lang=<мова>&branch=…` вмикає режим превʼю (httpOnly cookie `lindigo-preview`) і відкриває кейс `/preview/<slug>?lang=…` або статтю `/preview/blog/<slug>?lang=…` — ті самі шаблони `CasePage` і `ArticlePage` з плашкою «Вийти з превʼю» (`src/components/PreviewBar.astro`, тексти — `src/i18n/preview.ts`) і noindex; `/preview/exit` вимикає режим і повертає в адмінку до цього запису. Без режиму превʼю — 404. Мова в параметрі, бо адреси з `/fr/` Astro відкидає.
  - Файл читається там, куди його зберегла адмінка, тож зміни видно до деплою ([src/data/preview.ts](src/data/preview.ts)): у GitHub-режимі — з GitHub API з токеном власниці з cookie `keystatic-gh-access-token` (ставить Keystatic після входу; окремого токена немає; потрібне право запису в репозиторій), у локальному — з диска. Блоки Markdoc для превʼю перелічені там само — новий блок додати й туди.
  - Маршрути (`src/preview/`) додає інтеграція `draft-preview` в `astro.config.mjs` лише там, де є адмінка (`npm run dev`, Vercel); у статичних збірках їх немає.
  - Картинки, яких ще немає в збірці Vercel, на копії з адмінкою беруться з `raw.githubusercontent.com` (`src/data/asset-images.ts`, компонент `AssetImage.astro`). Поля — одна схема для збірки й превʼю: `src/data/work-schema.ts`, `src/data/blog-schema.ts`.
- Адмінка — окрема сторінка Keystatic без layout сайту (без шапки, футера й фону). Middleware Title Case (`src/middleware.ts`) адреси `/keystatic` і `/api/keystatic` пропускає.

### Сторінка кейсу

- Шаблон один для всіх кейсів: [src/components/case/CasePage.astro](src/components/case/CasePage.astro). Сторінки: `src/pages/realisations/[slug].astro` і так само в `en/`, `uk/`. Адреса — `/realisations/<slug>/`. Заглушки (`src/data/stubs.ts`) пропускають кейси, опубліковані цією мовою.
- Картинки й відео захищені від «Зберегти як…» **на всіх сторінках** (рішення власниці 21.12.2026 для кейсів, 23.12.2026 — на весь сайт): без меню правого кліку, перетягування й меню довгого натискання на телефоні (`src/scripts/protect-media.ts`, підключає `Base.astro`; стилі — розділ «Захист картинок» у `global.css`), разом з полотнами рідини (canvas). Кнопку Pinterest «Зберегти» вимикає `<meta name="pinterest" content="nopin">` у `Base.astro`. Картинки-посилання (картки робіт, наступний проєкт, «Інші роботи») — без змін. Картинки кейса на сайті — не ширші за 2000 px (`widths` у `CaseSlides.astro` і `blocks/CaseImage.astro`). Від скріншота не захищає.
- Зразок — кейс Fleurs de Matisa (Figma «Кейс Fleurs de Matisa · Editorial»). Стара сторінка до переносу — у `_old_work/` (не збирається, тільки для порівняння).
- Шапка — `CaseHero.astro`: хлібні крихти, теги праворуч, заголовок у два рядки (розмір під довжину рахує `src/data/title-fit.ts`), необов'язковий підзаголовок «Subtitle» (менший рядок акцентом у стилі H2, як на головній; напр. Ceramic Studio у POLYVA), рукописний підпис, короткий опис, факти (клієнт, послуги, рік, формат, сайт — посилання з поля «Website»). Під нею обкладинка або, якщо заповнене поле «Cover video», відео замість неї (заставка — обкладинка; `CaseVideo.astro` з `cover`). Унизу — `CaseNext.astro` («Наступний проєкт», вручну), `CaseMore.astro` («Інші роботи»: до трьох інших опублікованих кейсів за «Order», сам) і `CaseForm.astro`. Спільні тексти шаблону трьома мовами — `src/i18n/case.ts`; заголовок форми й підказку поля можна замінити для кейса («Form heading», «Form message hint»).
- Блоки тексту кейсу — компоненти Markdoc: вставляються в Keystatic через «+». Теги — у [markdoc.config.mjs](markdoc.config.mjs) і `keystatic.config.ts` (`caseBlocks`), компоненти й стилі — `src/components/case/blocks/` і компоненти, на які вони спираються:
  - **Chapter** (`chapter`) — розділ: мітка, великий заголовок, вступ, абзац; усередину — інші блоки й текст. Стилі — `CaseSection.astro`.
  - **Statement** (`statement`) — «Про проєкт» / «Підсумок»: мітка, заголовок, абзац, примітка. Стилі — `CaseAbout.astro` Текст можна розбити на абзаци порожнім рядком. Поля «Link text» і «Link address» — посилання під абзацом (напр. на сайт клієнта).
  - **Slides** (`slides`) — картинки 1352 × 760 одна під одною, з підписом або без. Галочка «Keep proportions» (`keepRatio`) — картинки цілі, своєї висоти, без обрізання (так у Frelia). Стилі — `CaseSlides.astro`.
  - **Image** (`picture`) — одна картинка на ширину сітки або на весь екран; «Keep proportions» — ціла, своєї висоти (в обох ширинах); той самий компонент — обкладинка. Стилі — `blocks/CaseImage.astro`.
  - **Points** (`points`) — пункти в колонках (п'ять або шість в один ряд), без номерів (рішення власниці 21.12.2026): назва H4, текст Unbounded Body M. Якщо всі назви — одна-дві літери (літери логотипа POLYVA), вони великі, H1 акцентом. Стилі — `blocks/Points.astro`.
    Галочка «Numbers» (`numbered`) — великі номери 01, 02… за макетом DataTixx: виняток із рішення «без номерів», лише там, де вони є в макеті.
  - **Rows** (`rows`) — напрями роботи рядками: картинка 776 × 520 і текст (номер, назва, задача, рішення, теги, посилання, примітка), через рядок міняються місцями. Стилі — `blocks/Rows.astro`. Уперше — DataTixx.
  - **Image + notes** (`notes`) — картинка ліворуч, короткі пояснення з назвами праворуч; назви — цитати, без Title Case. Стилі — `blocks/Notes.astro`. Уперше — DataTixx.
  - **Gallery** (`gallery`) — картинки й відео з підписами, по дві (wide) або три (tall) в ряд. Стилі — `blocks/Gallery.astro`. Уперше — DataTixx.
  - **Video** (`video`) — коротка анімація MP4 без звуку розміром зі слайд, грає сама по колу; заставка (poster) — картинка; з вимкненою анімацією в системі відео стоїть, з кнопками плеєра. Файли — у `src/assets/work/<slug>/` (адреси — `src/data/work-videos.ts`). Стилі — `blocks/CaseVideo.astro`. GIF на сайт не кладемо: перекодувати в MP4 (H.264, 1920 px, до ~3 МБ).
  - **Problem / Solution** (`problem`) — дві половини розміром зі слайд: ліворуч текст проблеми поверх фото-фону, праворуч рішення з пронумерованими пунктами на кольорі бренду кейса (поле «Panel colour», hex). Тексти — у файлі кейса, тож кожна мова має свій переклад. На планшеті й телефоні половини одна під одною. Стилі — `blocks/ProblemSolution.astro`. Уперше — POLYVA · e-commerce.
  - **Split** (`split`) — дві половини розміром зі слайд: ліворуч картинка з підписом угорі й текстом унизу (частину тексту можна виділити кольором бренду), праворуч відео по колу з підписом. Тексти перекладаються. Стилі — `blocks/Split.astro`. Уперше — екран favicon у POLYVA · e-commerce.
  - У **Video** галочка «Keep proportions» (`keepRatio`) — відео не 16:9 показується цілим, без обрізання.
  - **Text slide** (`textslide`) — слайд, на картинці якого лишили порожнє місце, а текст стоїть поверх неї живим текстом сайту, з перекладом у кожній мові. Де стоїть текст — поле «Text position»; можна додати рядки «назва — опис» і примітку в протилежному куті. На планшеті й телефоні текст над картинкою, порожній край картинки обрізаний. Стилі — `blocks/TextSlide.astro`. Уперше — Marishami.
  - **Scene** (`scene`) — темний слайд своєї висоти (не обрізається під 1352 × 760): на картинці лишене місце, поверх неї живий текст, пункти й картки з іконками, з перекладом у кожній мові. Розкладка — поле «Layout»; на планшеті й телефоні текст над окремою картинкою «Image for phones». Кольори — токени `--scene-*`, однакові в обох темах; іконки — `src/assets/icons/scene/`. Стилі — `blocks/Scene.astro`. Уперше — Hear AI.
  - **Formula** (`formula`) — з чого складається знак: картки зі знаками «+» і «=» перед останньою, під кожною пояснення. Стилі — `blocks/Formula.astro`. Уперше — Marishami.
  - Звичайний текст між блоками (абзаци, заголовки H2–H4, списки) — стилі в `CasePage.astro` (`.kbody`), як тексти розділів.
- **Hear AI замість сайту Luigi Contessi** (рішення власниці 01.01.2027): сайт Luigi ще в роботі, тож його не показуємо на головній, в «Роботах», «Послугах», «Сайтах» і в «Наступному проєкті» DataTixx. В «Інтернет-магазинах» на «Послугах» — POLYVA. Фотозйомка для Luigi на сторінці «Фото й контент» лишилася.
- **Кейс Atlasona — окремий шаблон** (рішення власниці 29.12.2026, за кейсом на Behance, Figma «Atlasona», сторінка behance): `src/components/case/atlasona/` (`AtlasonaCase.astro` і секції). `CasePage.astro` для slug `atlasona` показує його замість тексту з Keystatic; шапка, обкладинка, «Інші роботи», форма, картка, SEO, Order — як у всіх кейсів, з Keystatic. Тексти трьома мовами — `src/i18n/atlasona.ts` (лише в коді; розмітка кольорів `[[v:…]]` — `rich.ts`). Кейс лежить на звичайному фоні сайту, кожен слайд — темна картка «нічна слива»; кольори продукту — токени `--atl-*` у `global.css`, однакові в обох темах. Шрифт заголовків — Special Gothic Expanded One (`--font-atlasona`, пакет `@fontsource/special-gothic-expanded-one`), для uk — Unbounded (кирилиці в ньому немає). Інтерфейс на екранах — англійською.
- **Кейс GreenThumbHub — окремий шаблон** (рішення власниці 29.12.2026, за кейсом на Behance, Figma «GTH — Design System», сторінка Behance, фрейм «Behance case Final»): `src/components/case/greenthumbhub/` (`GreenThumbHubCase.astro` і слайди), підключено в `CasePage.astro` так само, як Atlasona. Тексти трьома мовами — `src/i18n/greenthumbhub/*.ts` (лише в коді; розмітка кольорів `[[l:…]]` тощо — `rich.ts`). Фон фрейму Behance не беремо: кожен слайд — заокруглений контейнер на звичайному фоні сайту; кольори кейса — токени `--gth-*` у `global.css`, однакові в обох темах. Шрифти описів — сайту (Unbounded, Mulish); шрифти кейса (Alice, Onest) — лише на слайді «Типографіка» і всередині картинок екранів. Картка «Add to zone» на слайді каталогу — жива HTML-копія екрана з анімацією з Figma (`CatalogZoneCard.astro`, цикл 8,5 с, грає лише на екрані; з «зменшити рух» стоїть з відкритим списком). Слайд «Thank you for watching» не перенесено (далі — «Інші роботи» й форма). У `npm run dev` параметр `?only=Numbers,Problem` показує лише вибрані слайди.
- **Новий блок для кейсів додаємо лише тоді, коли жоден з наявних не підходить.** Новий блок — компонент у `src/components/case/blocks/`, тег у `markdoc.config.mjs` і блок у `caseBlocks` з назвою й підказками англійською, а ще — у списку блоків превʼю в `src/data/preview.ts`.

### Блог

- У меню адмінки дві групи: «Portfolio» (кейси) і «Blog» (статті). Статті — три колекції «Articles · FR», «Articles · EN», «Articles · UK». Конфіг колекцій і блоків — [keystatic/blog.ts](keystatic/blog.ts).
- Файли: `src/content/blog/{fr,en,uk}/<slug>.mdoc`, slug однаковий у всіх мовах. Для Astro це одна колекція `blog` (`src/content.config.ts`). Картинки — `src/assets/blog/<slug>/`, спільні для трьох мов.
- Адреса — `/blog/<slug>/` (і так само в `en/`, `uk/`). Сторінки: `src/pages/blog/[slug].astro`. Шаблон: [src/components/blog/ArticlePage.astro](src/components/blog/ArticlePage.astro). Шапка за Figma «Стаття · Editorial»: хлібні крихти, «Поділитися», заголовок, обкладинка, факти. Тексти шаблону — `src/i18n/article.ts`.
- Список статей, картки й «Читайте також» беруться з колекції (`src/data/blog-entries.ts`): нові зверху за датою публікації. Час читання рахується сам (200 слів на хвилину, з округленням угору).
- Стаття без тексту (порожнє тіло) показується карткою, а веде на заглушку. Коли текст з'являється, сторінка збирається сама.
- Чернетки (`draft`) на сайт не потрапляють, у `npm run dev` їх видно. Превʼю з адмінки — див. розділ CMS вище.
- Блоки статті — компоненти Markdoc (теги в `markdoc.config.mjs`, `articleBlocks` у `keystatic/blog.ts`, компоненти — `src/components/blog/article/`, стилі — `src/styles/article.css`): Step, Narrow, Columns / Column, Lead, Example, Note, Checklist, Photo, Compare, Quote, CTA. Звичайний текст між ними (абзаци, H2–H3, списки, цитати, таблиці) має стилі статті. Новий блок статті додати ще й у список блоків превʼю в `src/data/preview.ts`.
- Стара сторінка статті до переносу — у `_old_blog/` (не збирається, тільки для порівняння).

## Мови (i18n)

- Французька — основна мова, за замовчуванням, без префікса в адресі (`/`).
- Англійська — `/en/`, українська — `/uk/`.
- Налаштовано в `astro.config.mjs`: `defaultLocale: 'fr'`, `prefixDefaultLocale: false`.
- Шляхи до сторінок будуються тільки через `localePath()` з `src/i18n/ui.ts`: вона додає префікс мови і враховує `import.meta.env.BASE_URL`.

## Публікація і адреси

- **Кінцевий хостинг — Hostinger** (рішення власниці): там працює PHP, тож форми надсилають листи самі, без сторонніх сервісів. Кінцева адреса — https://lindigo-design.com. Зараз там заглушка на WordPress; основний домен перемкнемо на новий сайт, коли він буде готовий.
- Форми «Контакти» і калькулятора надсилають заявки PHP-скриптами з `public/api/` (`contact-request.php`, `calc-request.php`) через `mail()` хостингу: на contact@lindigo-design.com, від noreply@lindigo-design.com. Там, де PHP не працює (GitHub Pages), форма пропонує надіслати лист зі своєї пошти.
- Збірки керуються змінними в `astro.config.mjs`:
  - **кінцевий сайт** — без змінних: `site: https://lindigo-design.com`, без `base`, без noindex;
  - **тестова копія на Hostinger** — `npm run build:hostinger` (`scripts/build-hostinger.mjs` ставить `PUBLIC_HOSTINGER_PREVIEW=true`): https://preview.lindigo-design.com, тека `/public_html/preview`, без `base`. Після мерджа в `main` GitHub сам збирає її і вивантажує по FTP (`.github/workflows/hostinger.yml`, секрети `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`; FTP-акаунт відкривається всередині `public_html`, тому в workflow тека — `preview/`; вивантаження — до 10 хв на спробу, дві спроби, застарілий запуск скасовується новішим комітом у `main`); вручну — вміст `dist/` у ту саму теку;
  - **тимчасова копія на GitHub Pages** — `PUBLIC_PREVIEW=true`, її збирає workflow (`.github/workflows/deploy.yml`) після пушу в `main` або ручного запуску: https://lindigo-design.github.io/Lindigo-design/ (`site: https://lindigo-design.github.io`, `base: /Lindigo-design`).
- **Google Analytics 4** (`G-X3QT4QV8X2`, `src/data/analytics.ts`) — тільки після згоди відвідувача: банер і вікно налаштувань `src/components/CookieConsent.astro` за макетом Figma «Cookies · банер і налаштування (CNIL)» (вимоги CNIL: «Відхилити» й «Прийняти» однакові, вибір пам'ятаємо 6 місяців, cookies _ga — до 13 місяців), змінити рішення — «Налаштування cookies» у футері. Працює на кінцевому сайті й тестовій копії Hostinger, на GitHub Pages і в `npm run dev` вимкнено. Зміни в аналітиці — оновити й Політику конфіденційності (`src/i18n/legal.ts`).
- **Сторінки помилок 404, 500, 503** — один компонент `src/components/ErrorPage.astro` (тексти — `src/i18n/errors.ts`), сторінки `src/pages/{404,500,503}.astro` і так само в `en/`, `uk/`. На Hostinger їх віддає `public/.htaccess` (`ErrorDocument`; сервер віддає французьку, а на `/en/…` і `/uk/…` вона сама підвантажує потрібну мову). Там же закоментований «режим оновлення»: усі адреси віддають 503.
- **Шеринг (Open Graph)**: `Base.astro` ставить `og:title`, `og:description`, `og:url`, `og:image` і `twitter:card` на кожній сторінці. Сторінки без власної картинки беруть спільну `src/assets/og/share.jpg` (1200 × 630, JPG); кейс — «Sharing image» або обкладинку з Keystatic.
- У тестових копіях (GitHub Pages, Hostinger) і на копії з адмінкою на Vercel `src/layouts/Base.astro` додає `<meta name="robots" content="noindex, nofollow">`.
- Налаштування `site`, `base`, збірок і workflow не змінювати без дозволу.

## Робота з Git

Єдина основна гілка — `main`. Напряму в неї не працюємо: пуш у `main` одразу публікує сайт.

- Кожне завдання — в окремій гілці від свіжого `main` (`feature/<назва>` або `fix/<назва>`).
- Коміти в цій гілці можна робити самостійно. Повідомлення комітів — українською, як в історії проєкту.
- Коли завдання готове: пуш гілки і PR у `main`. Перед пушем показати, що саме піде в PR.
- Merge PR робить тільки власниця вручну. Самостійно не мерджити PR і не пушити в `main`: пуш у `main` запускає GitHub Actions і публікує сайт.
- Виняток — збереження з Keystatic у GitHub-режимі: це коміти власниці прямо в `main`, свідомо (рішення власниці). Тому перед роботою — `git pull`/`git fetch`: у `main` можуть бути нові коміти з адмінки.
- Ніколи не робити force push.
- `gh` на комп'ютері не встановлено: PR створювати через GitHub MCP.

## Токени

Усі токени — CSS-змінні в `src/styles/global.css`: `:root` — темна тема, `:root[data-theme='light']` — світла. Повний перелік зі значеннями й ролями — у скілі `lindigo-tokens` (`.claude/skills/lindigo-tokens/SKILL.md`).

Джерело правди — файл Figma «Lindigo design new site», сторінка Design System (палітра Primitives, ролі Color · Dark і Color · Light, текстові стилі Display, Heading, Body, UI, Script для Desktop, Tablet і Mobile). Якщо код і Figma розходяться — спитати, не виправляти самостійно.

### Кольори

- **Палітра** (не міняється з темою): `--milk-50/100/200`, `--burgundy-100/500/600/700/900/950`, `--graphite-500/700/900/950`, `--plum-800`. Колір помилки — `--red-300` (темна тема) і `--red-700` (світла): у Figma його ще немає.
- **Ролі** міняються з темою: `--bg-page`, `--bg-surface`, `--bg-overlay`, `--text-primary`, `--text-heading`, `--text-secondary`, `--text-tertiary`, `--text-accent`, `--text-on-action`, `--border-subtle`, `--border-strong`, `--border-focus`, `--action-primary` (`-hover`, `-pressed`, `-gradient`), `--action-secondary-bg`, `--action-secondary-border`, `--action-secondary-hover`, `--icon-primary`, `--danger`.
- Старі ролі (`--bg`, `--fg`, `--text-muted`, `--accent-text`, `--card-bg`, `--rule`…) — лише посилання на нові для ще не перенесених блоків. У нових блоках їх не беремо.
- У компонентах беремо ролі; палітру напряму — тільки якщо колір однаковий в обох темах. Кожен колір перевіряти в обох темах; контраст тексту не нижче 4,5.

### Типографіка

- Шрифти: Unbounded (`--font-display`) — Display, Heading, кнопки й навігація; Mulish (`--font-body`) — текст, мітки й підписи; Rockidate (`--font-script`) — рукописні акценти, тільки латиницею.
- Шрифти першого екрана (Unbounded і Mulish, кирилиця для `uk`, латиниця для `fr`/`en`) попередньо завантажуються (`preload` у `src/layouts/Base.astro`), а запасні шрифти `Unbounded Fallback` і `Mulish Fallback` у `global.css` підігнані під їхні розміри — щоб заголовок не зсувався, коли приходить шрифт (CLS). Новий шрифт — так само.
- Стилі тексту — токени `--text-<стиль>` з частинами `--line-height`, `--font-weight`, `--letter-spacing` і готові класи `.type-<стиль>`. На планшеті (до 1100 px) і телефоні (до 640 px) ті самі змінні мають менші значення.
- Нова система: `display-xl`, `display-l`, `h1`–`h5`, `script-xl`, `script-m`, `body-xl`, `body-l`, `body-m`, `body-s`, `button-l`, `button-m`, `nav`, `label`, `caption`.
- Старі стилі, поки є в неперенесених блоках: `display`, `body-lead`, `title-16`, `label-m`, `label-s`, `h1-mobile`, `h2-mobile`, `h4-mobile`, `title-18`.
- Розмір шрифту в rem (1rem = 16px, у коментарі — px), інтервал між рядками у відсотках. Виняток: `body` має `line-height: 1.6` без одиниць.

### Відступи

- Шкала `--space-*` за змінними Figma `Space/*`: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 120, 128, 160.
- Бічні поля блоків — тільки `padding-inline: var(--gutter)`. На телефоні (до 640 px) `--gutter` = 20 (`--space-20`).
- Блок зверху й знизу: 120 на десктопі, 56 на телефоні (до 640 px). Без винятків, крім одного: у блоку «Заклик до дії» (`Cta.astro`) згори 56 (рішення власниці, 24.11.2026).

### Радіуси

- `--radius-4`, `--radius-8`, `--radius-12`, `--radius-16`, `--radius-full` (999) — шкала нової системи (xs, sm, md, lg, full).
- Кнопки й поля форми — `--radius-12` (рішення власниці, 13.12.2026); `.ring-hover`, теги й перемикачі — `--radius-full`.

### Пропорції

- `aspect-ratio` тільки через `--aspect-*`, назва за роллю картинки: `--aspect-work-card`, `--aspect-about-photo`, `--aspect-principles-photo`, `--aspect-review-photo`, `--aspect-photo-wide`, `--aspect-case-slide`, `--aspect-case-wide`, `--aspect-case-next` та ін. (повний перелік — у `global.css`).

## Рух і анімації

- Правила руху — у скілі `lindigo-motion` (`.claude/skills/lindigo-motion/SKILL.md`): де живе код, поява при прокрутці через атрибути `data-split` / `data-reveal-*`, мікровзаємодії в CSS компонента, перехід між сторінками через CSS View Transitions, «зменшити рух», тривалості. Перелік наявних анімацій — [docs/animations.md](docs/animations.md).
- Бібліотек анімації (GSAP тощо) і Tailwind немає: CSS і маленькі скрипти з `src/scripts/`.
- Після переходу на іншу сторінку й повернення «Назад» усі блоки мають бути видно: анімація не може лишати їх прозорими.
- **«Зменшити рух»** (`prefers-reduced-motion: reduce`, рішення власниці 23.12.2026): частині людей рух на екрані шкодить, тож для них сайт не рухається — жодних зсувів (`translate`), масштабування (`scale`), обрізки, що відкриває (`clip-path`), біжучих стрічок, каруселей, що гортаються самі, наближення фото при наведенні. **Лишаємо** плавне проявлення (лише `opacity`, ті самі моменти й тривалості, що без «зменшити рух»), зміну кольору й перехід між сторінками (crossfade). Скрипти появи працюють і з «зменшити рух»; рух прибирають стилі (розділ «Зменшити рух» у `global.css` і блоки `@media (prefers-reduced-motion: reduce)` у компонентах). Нова анімація — одразу з такою версією.

## Компоненти

Спільні компоненти: `Button`, `Field`, `WorkCard`, `SliderNav`, `Header`, `Menu`, `Footer`, `ThemeSwitch`, `LangSwitch`, `Logo`. Новий блок збираємо з них і з токенів (скіл `build-screen`).

### Компоненти зі станами (обов'язкова вимога)

Мінімум три компоненти з чотирьох, кнопка обов'язкова.

- **Кнопка** (`src/components/Button.astro`) і **поле форми** (`src/components/Field.astro`) мають стилі hover, focus (видимий, не прибраний контур) і disabled.
- Вимкнена кнопка зроблена через `aria-disabled` з поясненням через `aria-describedby` (не через атрибут `disabled`).
- Поле форми має ще стан помилки: колір danger (`--danger`), текст помилки під полем.
- **Картка** і **навігація** мають hover і focus: те, що видно при наведенні, видно й при фокусі з клавіатури.
- Контур фокусу (`:focus-visible` у `src/styles/global.css`) ніде не прибирати.

### Перегляд компонентів

**Storybook** (`@storybook/html-vite`, HTML-компоненти) — демонстрація токенів і компонентів дизайн-системи.

- Робота над історіями з живим оновленням: `npm run storybook` → http://localhost:6006.
- `npm run dev` і `npm run build` спершу збирають його в `public/storybook` (тека в `.gitignore`), тож він відкривається як окрема сторінка сайту `/storybook/index.html` — і локально, і на опублікованому сайті (з `noindex`). Окремо зібрати: `npm run build-storybook`.
- У меню сайту — п'ятий пункт «05 Storybook» (`src/components/Menu.astro`). Через нього пункти меню на телефоні стиснуто до 48 px заввишки без проміжків, щоб меню вміщалося на 390 × 667.
- На тестовій копії Hostinger (`npm run build:hostinger`) Storybook немає: пункт меню прихований, тека `storybook` у збірку не потрапляє.
- Налаштування — `.storybook/`, історії — `stories/`. Розмітка в історіях — звичайний HTML, стилі беруться з тих самих файлів `.astro` (`stories/lib/astro.js`), токени — прямо з `global.css` (`stories/lib/tokens.js`).
- Тимчасово: потім приберемо. Для цього видалити пункт меню (і повернути на телефоні проміжок `--space-4` між пунктами й `padding: var(--space-8) 0`), теки `.storybook/`, `stories/`, скрипти `storybook` і `build-storybook`, повернути `"dev": "astro dev"` і `"build": "astro build"`, видалити `public/storybook/` і видалити пакети `storybook` та `@storybook/*`.
- Новий компонент зі станами додаємо в Storybook і на службову сторінку станів.

Службова сторінка станів (тільки в `npm run dev`, у збірку не потрапляє): http://localhost:4321/design-system/states/ (`src/pages/design-system/[page].astro`).

## Правила

- Готовий дизайн і готові тексти не змінюй без мого запиту. Якщо щось незрозуміло, спершу запитай.
- Не чіпай логотип.
- Заголовки h1–h3, текст кнопок (`.btn`) і біжучі стрічки (атрибут `data-title-case` на списку) — Title Case у всіх трьох мовах (рішення власниці, 24.11.2026): кожне значуще слово з великої, короткі службові слова з малої («Discuter de Votre Projet», «Quand Avez-Vous Besoin d’un Design UI/UX ?», «Сайти під Ключ»). Робить це одна функція `src/i18n/title-case.ts` через `src/middleware.ts` для всіх сторінок; тексти в `src/i18n/` пишемо звичайними реченнями. Списки службових слів — у `title-case.ts`. Якщо скрипт сам змінює текст заголовка в браузері, обгортати в `titleCase()` (як у `calculator-client.ts`). Звичайні посилання, підписи й абзаци — як речення.
- На телефоні (до 640 px) хлібні крихти не показуємо: `display: none` у мобільних стилях блоку (рішення власниці, 24.11.2026). На планшеті й комп'ютері вони лишаються.
- **Тільки токени.** Кольори, розміри тексту, відступи, радіуси й пропорції беруться тільки зі змінних системи. Числа й кольори напряму (`24px`, `#fff`, `rgba(…)`, `aspect-ratio: 4 / 3`) у стилях компонентів не вписуємо.
  - Відступи — тільки зі шкали `--space-*`. Значення поза шкалою не використовуємо; нові змінні додаємо тільки з дозволу.
  - Дозволені винятки: `0`, `50%` для кіл, `1px` для ліній і закруглених кінців, `inherit`, пропорція логотипа.
  - Старі компоненти ще мають відступи й розміри тексту, вписані числами. Їх переводимо на змінні окремим завданням, так щоб вигляд не змінився.
- Розміри шрифтів тільки цілі числа (у px, з яких рахується rem).
- У текстах не повинно бути рядків з одним словом. Для цього використовуй нерозривні пробіли. Дотримуйся французької типографіки.
- Не пиши обіцянок щодо термінів і регулярності («щотижня», «щоп'ятниці»).
