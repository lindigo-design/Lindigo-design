/**
 * Поява тексту й фото, коли блок заходить на екран (як на bbf.com/projects/montebello). Стилі — у global.css.
 *
 * [data-split] — текст ділимо на слова (span.split-word з номером --i): слова по черзі
 *   піднімаються на --space-8 і проявляються. Ділимо тут, у браузері, вже після Title Case;
 *   тільки за звичайними пробілами — нерозривні лишаються всередині слова, переноси не змінюються.
 * [data-split="lines"] — те саме, але по рядках (як SplitText lines): рядки рахуємо в момент запуску
 *   за положенням слів, кожне слово отримує номер свого рядка --line, а елемент — кількість рядків --split-lines.
 *   Так рядки правильні на будь-якій ширині екрана, навіть коли текст тече суцільно.
 * [data-reveal-clip] — фото відкривається знизу вгору (clip-path) і проявляється.
 * [data-reveal-block] — блок цілим піднімається й проявляється (абзаци, списки, посилання).
 * [data-reveal-in] — тільки ставимо клас is-in; що саме з'являється, описано в стилях компонента (напр. низ першого екрана).
 *
 * [data-reveal-queue] — на контейнері: його [data-split] і [data-reveal-block] з'являються по черзі, згори вниз.
 *   Наступний починається, коли в попередньому пішло останнє слово (блок цілим — через 0,3 с), а не разом із ним.
 *
 * Текст першого екрана ([data-intro], див. global.css) запускаємо одразу після завантаження, затримку задають стилі.
 *
 * Запуск один раз, коли верх елемента дійшов до 90 % висоти екрана (або елемент уже вище екрана —
 * сторінку перескочили). Без JS усе видно одразу. З «зменшити рух» запускаємо так само, але стилі
 * лишають тільки проявлення — без підйому, обрізки й масштабу (розділ «Зменшити рух» у global.css).
 */
const targets = document.querySelectorAll<HTMLElement>('[data-split], [data-reveal-clip], [data-reveal-in], [data-reveal-block]');

function split(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  let i = 0;
  for (const node of nodes) {
    const parts = (node.textContent ?? '').split(/([ \t\n\r]+)/);
    if (!parts.some((p) => p && !/^[ \t\n\r]+$/.test(p))) continue;
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^[ \t\n\r]+$/.test(part)) {
        frag.append(part);
        continue;
      }
      const word = document.createElement('span');
      word.className = 'split-word';
      word.style.setProperty('--i', String(i++));
      word.textContent = part;
      frag.append(word);
    }
    node.replaceWith(frag);
  }
  el.classList.add('is-split');
}

// Номер рядка для кожного слова: нове слово починає рядок, якщо його середина нижча
// за середину першого слова поточного рядка більше ніж на пів висоти того слова
function markLines(el: HTMLElement) {
  let line = -1;
  let lineMid = -Infinity;
  el.querySelectorAll<HTMLElement>('.split-word').forEach((word) => {
    const r = word.getBoundingClientRect();
    const mid = r.top + r.height / 2;
    if (Math.abs(mid - lineMid) > r.height / 2) {
      line += 1;
      lineMid = mid;
    }
    word.style.setProperty('--line', String(line));
  });
  el.style.setProperty('--split-lines', String(line + 1));
}

// Черга в [data-reveal-queue]: коли (мс від відкриття сторінки) звільниться місце для наступного тексту
const queues = new WeakMap<Element, number>();
const WORD_STEP = 20; // як --split-stagger у global.css
const BLOCK_STEP = 300;

function enqueue(el: HTMLElement) {
  const queue = el.closest('[data-reveal-queue]');
  if (!queue) return;
  const now = performance.now();
  const start = Math.max(now, queues.get(queue) ?? 0);
  const delay = `${Math.round(start - now)}ms`;
  if (el.hasAttribute('data-split')) {
    el.style.setProperty('--split-delay', delay);
    queues.set(queue, start + el.querySelectorAll('.split-word').length * WORD_STEP);
  } else {
    el.style.setProperty('--reveal-delay', delay);
    queues.set(queue, start + BLOCK_STEP);
  }
}

if (targets.length) {
  targets.forEach((el) => {
    if (el.hasAttribute('data-split')) split(el);
  });
  // Через кадр: браузер має спершу намалювати щойно поділені слова схованими,
  // інакше перехід не запускається і текст з'являється одразу, раніше за назву
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      targets.forEach((el) => {
        if (el.hasAttribute('data-intro')) el.classList.add('is-in');
      }),
    ),
  );
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          const el = entry.target as HTMLElement;
          if (el.dataset.split === 'lines') markLines(el);
          // те, що вже вище екрана, показуємо без черги
          if (entry.boundingClientRect.bottom > 0) enqueue(el);
          el.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  targets.forEach((el) => {
    if (!el.hasAttribute('data-intro')) io.observe(el);
  });
}
