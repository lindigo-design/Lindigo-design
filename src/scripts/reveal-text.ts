/*
 * Проявлення тексту під час гортання (рішення Яни 23.11.2026, зразок — aldena.framer.media).
 * Слова [data-reveal-text] .reveal-word спершу сірі (--text-supplement) і по черзі набувають основного кольору:
 * починає, коли верх абзацу на 85 % висоти екрана, закінчує, коли його низ на 50 %.
 * Блок може закінчити раніше: data-reveal-end="0.7" — низ абзацу на 70 % висоти екрана (коротша проявка).
 * Гортання назад знову робить слова сірими. Без JS текст одразу звичайний. З «зменшити рух» працює так само:
 * це лише зміна кольору, без руху (рішення власниці 23.12.2026).
 */
const START = 0.85;
const END = 0.5;

{
  document.querySelectorAll<HTMLElement>('[data-reveal-text]').forEach((el) => {
    const words = Array.from(el.querySelectorAll<HTMLElement>('.reveal-word'));
    if (!words.length) return;
    el.classList.add('is-ready');
    const end = Number(el.dataset.revealEnd) || END;
    let lit = -1;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * START;
      const total = start - vh * end + r.height;
      const p = Math.min(1, Math.max(0, (start - r.top) / total));
      const n = Math.round(p * words.length);
      if (n === lit) return;
      lit = n;
      words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
  });
}
