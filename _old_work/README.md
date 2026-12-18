# Стара сторінка кейсу Fleurs de Matisa

Сторінка до переносу в Keystatic (18.12.2026), тільки для порівняння. Не збирається і в перевірку типів не входить (`tsconfig.json`, `exclude`).

- `pages/…/fleurs-de-matisa.astro` — сторінки трьома мовами;
- `components/case/FleursDeMatisaPage.astro` — сторінка кейсу;
- `components/case/CaseHero.astro` — перший екран до зміни (лічильник «Кейс 02 / 04» замість тегів);
- `i18n/cases/fleurs-de-matisa.ts` — тексти.

Картинки переїхали в `src/assets/work/fleurs-de-matisa/`, тож шляхи імпортів тут уже не працюють. Нова сторінка — `src/content/work/<мова>/fleurs-de-matisa.mdoc` і шаблон `src/components/case/CasePage.astro`.
