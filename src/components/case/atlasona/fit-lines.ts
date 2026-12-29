/**
 * Рядки заголовків кейса Atlasona (.atl-title .atl-line) на вузьких екранах: якщо довге слово широким шрифтом
 * не вміщається в картку («PREMIÈRES SUGGESTIONS»), зменшуємо кегль лише цього рядка, щоб він став урівень із краєм.
 * Решта рядків і заголовки, що вміщаються, — без змін. Перераховуємо, коли прийшов шрифт і коли змінюється ширина.
 */
const lines = document.querySelectorAll<HTMLElement>('.atl-title .atl-line');

/** Скільки місця є в рядку і скільки займає текст (від лівого краю вмісту до найправішої літери). */
function measure(line: HTMLElement): { avail: number; used: number } {
  const range = document.createRange();
  range.selectNodeContents(line);
  const right = range.getBoundingClientRect().right;
  const box = line.getBoundingClientRect();
  const cs = getComputedStyle(line);
  const left = box.left + (parseFloat(cs.paddingLeft) || 0);
  return { avail: box.right - (parseFloat(cs.paddingRight) || 0) - left, used: right - left };
}

function fit() {
  for (const line of lines) {
    line.style.fontSize = '';
    for (let n = 0; n < 4; n++) {
      const { avail, used } = measure(line);
      if (used <= avail + 0.5) break;
      const size = parseFloat(getComputedStyle(line).fontSize);
      line.style.fontSize = `${Math.floor(size * (avail / used) * 10) / 10}px`;
    }
  }
}

if (lines.length) {
  fit();
  document.fonts?.ready.then(fit);
  let w = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === w) return;
    w = innerWidth;
    fit();
  });
}
