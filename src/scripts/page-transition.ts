/**
 * Перехід між сторінками без перетікання, якщо посилання — у меню чи шапці (рішення власниці 23.12.2026).
 * Перетікання (crossfade, стилі — «Перехід між сторінками» у global.css) там дає ефект блимання:
 * відкрите меню зникає разом зі старою сторінкою. Тому нова сторінка стоїть одразу.
 *
 * Запам'ятовуємо, звідки останнє натискання на посилання (Enter з клавіатури — теж click),
 * і в pageswap — останню мить старої сторінки — скасовуємо перехід. Будь-яке інше натискання
 * скидає позначку, тож «Назад» у браузері після закритого меню перетікає як звичайно.
 */
const fromMenuSelector = '[data-menu], [data-header]';
let fromMenu = false;

document.addEventListener(
  'click',
  (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    fromMenu = !!link?.closest(fromMenuSelector);
  },
  true,
);

// сторінка повернулась з кешу «Назад/Вперед» — позначка від старого натискання вже не діє
window.addEventListener('pageshow', () => {
  fromMenu = false;
});

window.addEventListener('pageswap', (e) => {
  const event = e as Event & { viewTransition?: { skipTransition(): void } | null };
  if (fromMenu && event.viewTransition) event.viewTransition.skipTransition();
});
