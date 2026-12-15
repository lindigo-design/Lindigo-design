/**
 * Рукописне підкреслення посилань [data-draw-line] (розмітка й стилі — DrawLine.astro).
 * Наведення й фокус з клавіатури — лінія малюється; вихід — стирається до кінця (якщо ще малюється — спершу домальовується).
 * Кожне наступне наведення на будь-якому такому посиланні — наступна з чотирьох ліній; перша — випадкова.
 */
const links = document.querySelectorAll<HTMLElement>('[data-draw-line]');
const count = 4;
let next = Math.floor(Math.random() * count);
const dur = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500);

links.forEach((link) => {
  // поточна сторінка: лінія стоїть постійно (стилі в DrawLine.astro)
  if (link.getAttribute('aria-current') === 'page') return;
  let state: 'idle' | 'drawing' | 'drawn' | 'erasing' = 'idle';
  let leaveAfterDraw = false;
  let timer = 0;

  const draw = () => {
    leaveAfterDraw = false;
    if (state === 'drawing' || state === 'drawn') return;
    window.clearTimeout(timer);
    link.classList.remove('is-erasing');
    link.dataset.line = String(next);
    next = (next + 1) % count;
    void link.offsetWidth; // нова лінія стартує схованою
    link.classList.add('is-drawn');
    state = 'drawing';
    timer = window.setTimeout(() => {
      state = 'drawn';
      if (leaveAfterDraw) erase();
    }, dur());
  };

  const erase = () => {
    if (state === 'drawing') {
      leaveAfterDraw = true;
      return;
    }
    if (state !== 'drawn') return;
    link.classList.remove('is-drawn');
    link.classList.add('is-erasing');
    state = 'erasing';
    timer = window.setTimeout(() => {
      link.classList.remove('is-erasing');
      state = 'idle';
    }, dur());
  };

  link.addEventListener('mouseenter', draw);
  link.addEventListener('mouseleave', () => {
    if (!link.matches(':focus-visible')) erase();
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) draw();
  });
  link.addEventListener('blur', () => {
    if (!link.matches(':hover')) erase();
  });
});
