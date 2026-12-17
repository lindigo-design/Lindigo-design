import { useStyles } from './lib/astro.js';
import prevDark from '../src/assets/works/prev-dark.svg';
import prevLight from '../src/assets/works/prev-light.svg';
import nextDark from '../src/assets/works/next-dark.svg';
import nextLight from '../src/assets/works/next-light.svg';
import iconDark from '../src/assets/logo/dark-icon.svg';
import designDark from '../src/assets/logo/dark-design.svg';
import lindigoDark from '../src/assets/logo/dark-lindigo.svg';
import iconLight from '../src/assets/logo/light-icon.svg';
import designLight from '../src/assets/logo/light-design.svg';
import lindigoLight from '../src/assets/logo/light-lindigo.svg';
import arrowCorner from '../src/assets/menu/arrow-corner.svg';

/**
 * Навігація: стрілки слайдера (`src/components/SliderNav.astro`), логотип-посилання на головну
 * (`src/components/Logo.astro`, шапка, меню, футер), пункти меню бургера з підменю «Послуги»
 * (`src/components/Menu.astro`), перемикач теми (`src/components/ThemeSwitch.astro`) і мови в меню
 * (`src/components/LangSwitch.astro`).
 *
 * Стани: наведення і фокус з клавіатури однакові — градієнтне кільце на стрілках, перелив фірмовим
 * градієнтом на логотипі, акцентний колір і стрілка в пунктах меню. Один слайд — стрілки вимкнені через
 * `aria-disabled`, причину озвучує прихований текст.
 */
export default {
  title: 'Компоненти/Навігація',
  tags: ['autodocs'],
};

const pad = (n) => String(n).padStart(2, '0');

function sliderNavHtml({ total, id }) {
  const off = total < 2;
  const state = off ? `aria-disabled="true" aria-describedby="${id}-note"` : '';
  return `<div class="slider-nav">
    <button class="slider-nav__btn ring-hover" type="button" aria-label="Попередня робота" ${state}>
      <img src="${prevDark}" width="48" height="48" alt="" data-theme-only="dark" />
      <img src="${prevLight}" width="48" height="48" alt="" data-theme-only="light" />
    </button>
    <p class="slider-nav__count"><span data-current>01</span> / <span>${pad(total)}</span></p>
    <button class="slider-nav__btn ring-hover" type="button" aria-label="Наступна робота" ${state}>
      <img src="${nextDark}" width="48" height="48" alt="" data-theme-only="dark" />
      <img src="${nextLight}" width="48" height="48" alt="" data-theme-only="light" />
    </button>
    ${off ? `<p class="visually-hidden" id="${id}-note">Поки що тут одна робота.</p>` : ''}
  </div>`;
}

/** Лічильник гортається стрілками, як у «Вибраних роботах» */
function wireSlider(root, total) {
  const current = root.querySelector('[data-current]');
  let i = 0;
  const [prev, next] = root.querySelectorAll('.slider-nav__btn');
  const go = (d) => {
    if (prev.getAttribute('aria-disabled') === 'true') return;
    i = (i + d + total) % total;
    current.textContent = pad(i + 1);
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
}

export const SliderNav = {
  name: 'Стрілки слайдера',
  argTypes: { total: { control: { type: 'number', min: 1, max: 9 }, description: 'Скільки слайдів; 1 — стрілки вимкнені' } },
  args: { total: 4 },
  render: ({ total }) => {
    useStyles('SliderNav');
    const root = document.createElement('div');
    root.innerHTML = sliderNavHtml({ total, id: 'nav' });
    wireSlider(root, total);
    return root;
  },
};

export const SliderNavDisabled = {
  ...SliderNav,
  name: 'Стрілки слайдера, вимкнені',
  args: { total: 1 },
};

export const LogoLink = {
  name: 'Логотип — посилання на головну',
  argTypes: { width: { control: { type: 'range', min: 120, max: 320, step: 1 }, description: 'Ширина, px (шапка 151, футер 300)' } },
  args: { width: 161 },
  render: ({ width }) => {
    useStyles('Logo');
    const sets = [
      ['dark', iconDark, designDark, lindigoDark],
      ['light', iconLight, designLight, lindigoLight],
    ]
      .map(
        ([theme, icon, design, lindigo]) => `<span class="logo__set" data-theme-only="${theme}">
          <img class="logo__icon" src="${icon}" alt="" />
          <img class="logo__design" src="${design}" alt="" />
          <img class="logo__lindigo" src="${lindigo}" alt="" />
        </span>`,
      )
      .join('');
    const root = document.createElement('div');
    root.innerHTML = `<a href="#" aria-label="Lindigo Design — на головну" style="display: inline-block">
      <span class="logo" aria-hidden="true" style="--logo-w: ${width}px">${sets}<span class="logo__fill"></span></span>
    </a>`;
    // Маска за формою логотипа. Адреси в лапках: Vite вбудовує малі SVG як data URI з лапками всередині
    const fill = root.querySelector('.logo__fill');
    fill.style.setProperty('--mask-icon', `url("${iconDark}")`);
    fill.style.setProperty('--mask-design', `url("${designDark}")`);
    fill.style.setProperty('--mask-lindigo', `url("${lindigoDark}")`);
    root.querySelector('a').addEventListener('click', (e) => e.preventDefault());
    return root;
  },
};

/* ---------- Меню бургера ---------- */

const menuItems = ['Роботи', 'Послуги', 'Студія', 'Блог', 'Контакт'];
const services = ['UI/UX та прототипи', 'Сайти під ключ', 'Інтернет-магазини', 'Брендинг і логотипи', 'Фото та контент'];

/** Обгортка меню без кола й фону-фото: лише пункти, на місці, а не на весь екран */
function menuShell(inner) {
  const root = document.createElement('div');
  root.className = 'menu is-open';
  root.style.cssText = `position: relative; inset: auto; z-index: auto; clip-path: none; visibility: visible;
    overflow: visible; background: var(--bg-page); padding: var(--space-24) var(--gutter); --arrow-corner: url("${arrowCorner}")`;
  root.innerHTML = inner;
  root.addEventListener('click', (e) => e.target.closest('a') && e.preventDefault());
  return root;
}

/** Невидимі зони натискання (::before мов, ::after перемикача) — пунктиром, щоб їх було видно */
function hitAreaStyle(on) {
  let style = document.getElementById('sb-hit-area');
  if (!style) {
    style = document.createElement('style');
    style.id = 'sb-hit-area';
    document.head.append(style);
  }
  style.textContent = on
    ? `.sb-hit .langs a::before, .sb-hit .theme-switch::after, .sb-hit .menu__toggle { outline: 1px dashed var(--text-accent); }`
    : '';
}

export const MenuItems = {
  name: 'Меню: пункти й підменю «Послуги»',
  parameters: {
    docs: {
      description: {
        story:
          'Необрані пункти приглушені, поточний — акцент і стрілка кутом униз праворуч; наведення й фокус — акцент і стрілка кутом праворуч. ' +
          'Біля «Послуг» замість стрілки «+»: розгортає п’ять послуг, «−» згортає (aria-expanded); слово веде на /services/. ' +
          'Зона натискання «+» не менша за 44 × 44. На телефоні (до 599 px) — рядки 64 px з лініями, стрілка лише в поточного пункту.',
      },
    },
  },
  argTypes: {
    current: {
      control: { type: 'select' },
      options: ['Студія', 'Послуги', 'UI/UX та прототипи', 'немає'],
      description: 'Поточна сторінка; на сторінці послуги список розгорнутий одразу',
    },
    expanded: { control: 'boolean', description: 'Список послуг розгорнутий («−»)' },
    hitArea: { control: 'boolean', description: 'Показати зону натискання «+» пунктиром' },
  },
  args: { current: 'Студія', expanded: false, hitArea: false },
  render: ({ current, expanded, hitArea }) => {
    useStyles('Menu');
    hitAreaStyle(hitArea);
    const cur = (label) => (label === current ? ' aria-current="page"' : '');
    const open = expanded || services.includes(current);
    const items = menuItems
      .map((label, i) => {
        const num = `<span class="menu__num">${pad(i + 1)}</span><span class="menu__word">${label}</span>`;
        if (label !== 'Послуги') {
          return `<li style="--i: ${i}"><a href="#"${cur(label)}>${num}<span class="menu__go" aria-hidden="true"></span></a></li>`;
        }
        const subs = services.map((s) => `<li><a href="#"${cur(s)}>${s}</a></li>`).join('');
        return `<li style="--i: ${i}" class="menu__item--sub${open ? ' is-expanded' : ''}" data-menu-sub>
          <div class="menu__row">
            <a href="#"${cur(label)}>${num}</a>
            <button class="menu__toggle" type="button" aria-expanded="${open}" aria-controls="sb-menu-services" aria-label="Список послуг" data-menu-toggle>
              <span class="menu__plus" aria-hidden="true"></span>
            </button>
          </div>
          <div class="menu__sub" id="sb-menu-services"><ul>${subs}</ul></div>
        </li>`;
      })
      .join('');
    const root = menuShell(`<nav class="menu__nav sb-hit" aria-label="Меню"><ul>${items}</ul></nav>`);
    const btn = root.querySelector('[data-menu-toggle]');
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(next));
      btn.closest('[data-menu-sub]').classList.toggle('is-expanded', next);
    });
    return root;
  },
};

export const MenuServicesOpen = {
  ...MenuItems,
  name: 'Меню: сторінка послуги, список розгорнутий',
  args: { current: 'UI/UX та прототипи', expanded: true, hitArea: false },
};

export const MenuSettings = {
  name: 'Меню на телефоні: мови й перемикач теми',
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: {
    docs: {
      description: {
        story:
          'Нижній рядок меню на телефоні (до 599 px; на ширшому екрані стилі рядка не діють — оберіть мобільний розмір на панелі). ' +
          'Коди мов FR, EN, UA мають невидиму зону натискання 44 × 44, перемикач теми — 74 × 46 (капсула 64 × 32); вигляд і відстані ті самі. ' +
          'Перемикач міняє тему всієї сторінки, як на сайті.',
      },
    },
  },
  argTypes: { hitArea: { control: 'boolean', description: 'Показати зони натискання пунктиром' } },
  args: { hitArea: true },
  render: ({ hitArea }) => {
    useStyles('Menu', 'LangSwitch', 'ThemeSwitch');
    hitAreaStyle(hitArea);
    const light = document.documentElement.dataset.theme === 'light';
    const root = menuShell(`<div class="menu__settings menu__settings--bottom sb-hit">
      <nav class="langs" aria-label="Мова">
        <a href="#" lang="fr">FR</a><a href="#" lang="en">EN</a><a href="#" lang="uk" aria-current="page">UA</a>
      </nav>
      <button class="theme-switch" type="button" role="switch" aria-checked="${!light}" aria-label="Темна тема">
        <span class="theme-switch__knob">
          <svg class="theme-switch__moon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg>
          <svg class="theme-switch__sun" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"></circle><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>
        </span>
      </button>
    </div>`);
    const sw = root.querySelector('.theme-switch');
    sw.addEventListener('click', () => {
      const toLight = document.documentElement.dataset.theme !== 'light';
      if (toLight) document.documentElement.dataset.theme = 'light';
      else delete document.documentElement.dataset.theme;
      sw.setAttribute('aria-checked', String(!toLight));
    });
    return root;
  },
};
