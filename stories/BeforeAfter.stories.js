import { useStyles } from './lib/astro.js';
import before from '../src/assets/blog/preparer-refonte-site/before.jpg';
import after from '../src/assets/blog/preparer-refonte-site/after.jpg';
import arrow from '../src/assets/icons/arrow-right.svg?raw';

/**
 * Слайдер «до / після» — `src/components/BeforeAfter.astro` (стаття блогу, крок 01).
 *
 * Під капотом — прозорий `<input type="range">` на всю картинку: тягнути мишею чи пальцем,
 * або Tab на повзунок і стрілки ← → (Home / End). Стани кола: наведення й перетягування — трохи більше,
 * фокус з клавіатури — видимий контур навколо кола.
 */
export default {
  title: 'Компоненти/До і після',
  tags: ['autodocs'],
  argTypes: {
    position: { control: { type: 'range', min: 0, max: 100 }, description: 'Початкове положення повзунка, %' },
    label: { control: 'text', description: 'Підпис повзунка для читача екрана' },
  },
  args: { position: 50, label: 'Порівняння сайту до і після редизайну' },
  render: ({ position, label }) => {
    useStyles('BeforeAfter');
    const root = document.createElement('div');
    root.style.maxWidth = '960px';
    root.innerHTML = `
      <div class="ba" style="--ba-pos: ${position}%" data-before-after>
        <img class="ba__img" src="${before}" alt="Сайт до редизайну" />
        <div class="ba__after"><img class="ba__img" src="${after}" alt="Сайт після редизайну" /></div>
        <span class="ba__handle" aria-hidden="true">
          <span class="ba__knob">
            <span class="ba__arrow ba__arrow--back">${arrow}</span>
            <span class="ba__arrow">${arrow}</span>
          </span>
        </span>
        <input class="ba__range" type="range" min="0" max="100" step="1" value="${position}" aria-label="${label}" />
      </div>`;
    const ba = root.querySelector('.ba');
    const range = root.querySelector('.ba__range');
    range.addEventListener('input', () => ba.style.setProperty('--ba-pos', `${range.value}%`));
    return root;
  },
};

export const Default = { name: 'Посередині' };
export const Start = { name: 'Майже все «до»', args: { position: 80 } };
