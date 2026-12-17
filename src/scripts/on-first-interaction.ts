/**
 * Викликає cb один раз — після першої дії людини: рух мишки, натискання, дотик, колесо або клавіша.
 * Так важкі ефекти (рідина WebGL) не вантажаться й не працюють, поки людина просто дивиться на сторінку:
 * перший показ швидший, а слабкий телефон не гріється (і Lighthouse не рахує їх у Total Blocking Time).
 */
const EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown'] as const;

export function onFirstInteraction(cb: () => void) {
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    for (const e of EVENTS) window.removeEventListener(e, run);
    cb();
  };
  for (const e of EVENTS) window.addEventListener(e, run, { passive: true });
}
