/**
 * Захист картинок і відео на всіх сторінках (рішення власниці 21.12.2026 для кейсів, 23.12.2026 — на весь сайт):
 * без меню правого кліку («Зберегти зображення як…») і без перетягування. Полотна рідини (canvas) — теж:
 * на них намальована картинка першого екрана й футера. Меню довгого натискання на телефоні прибирають стилі
 * в global.css (-webkit-touch-callout). Кнопку Pinterest «Зберегти» вимикає meta pinterest nopin у Base.astro.
 * Картинки-посилання (картки робіт, «Наступний проєкт») не чіпаємо: правий клік лишає «Відкрити в новій вкладці».
 * Від скріншота не захищає, лише ускладнює. Підключає Base.astro.
 */
const isProtected = (target: EventTarget | null) =>
  target instanceof Element && target.matches('img, video, canvas') && !target.closest('a');

for (const type of ['contextmenu', 'dragstart'] as const) {
  document.addEventListener(type, (e) => {
    if (isProtected(e.target)) e.preventDefault();
  });
}
