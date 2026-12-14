/**
 * Фільтри каталогу «Роботи» (WorksCatalog.astro).
 * Стан: вибрані типи й сфери. Усередині меню — «або», між меню — «і»; порожньо — показано все.
 * У меню вибір чернетковий: «Показати N» застосовує, закриття без нього повертає застосований вибір.
 * Стан пишеться в адресу (?type=sites,shops&sphere=health); посилання з data-filter-link застосовують фільтр без перезавантаження.
 */
type MenuId = 'type' | 'sphere';
interface Texts {
  show: string;
  result: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
  locale: string;
}

const MENUS: MenuId[] = ['type', 'sphere'];

export function initWorksCatalog() {
  const root = document.querySelector<HTMLElement>('[data-works-catalog]');
  if (!root) return;
  const texts = JSON.parse(root.dataset.texts || '{}') as Texts;
  const plural = new Intl.PluralRules(texts.locale);

  const cards = [...root.querySelectorAll<HTMLElement>('[data-card]')];
  const modules = [...root.querySelectorAll<HTMLElement>('[data-module]')];
  const result = root.querySelector<HTMLElement>('[data-result]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');

  /** Застосований вибір */
  const applied: Record<MenuId, Set<string>> = { type: new Set(), sphere: new Set() };

  const menu = (id: MenuId) => root.querySelector<HTMLElement>(`[data-menu="${id}"]`)!;
  const boxes = (id: MenuId) => [...menu(id).querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const checked = (id: MenuId) => new Set(boxes(id).filter((b) => b.checked).map((b) => b.value));

  const matches = (card: HTMLElement, sel: Record<MenuId, Set<string>>) => {
    const types = (card.dataset.types || '').split(' ');
    const okType = sel.type.size === 0 || types.some((t) => sel.type.has(t));
    const okSphere = sel.sphere.size === 0 || sel.sphere.has(card.dataset.sphere || '');
    return okType && okSphere;
  };
  const countFor = (sel: Record<MenuId, Set<string>>) => cards.filter((c) => matches(c, sel)).length;
  const resultText = (n: number) => (texts.result[plural.select(n)] ?? texts.result.other).replace('{n}', String(n));

  /** Чернетка меню id разом із застосованим вибором іншого меню */
  const draft = (id: MenuId) => ({ ...applied, [id]: checked(id) }) as Record<MenuId, Set<string>>;

  function updateApply(id: MenuId) {
    const label = menu(id).querySelector<HTMLElement>('.wc__apply .btn__label');
    if (label) label.textContent = texts.show.replace('{n}', String(countFor(draft(id))));
  }

  function syncBoxes(id: MenuId) {
    boxes(id).forEach((b) => (b.checked = applied[id].has(b.value)));
  }

  function render() {
    let shown = 0;
    for (const c of cards) {
      const ok = matches(c, applied);
      c.hidden = !ok;
      if (ok) shown++;
    }
    for (const m of modules) m.hidden = !m.querySelector('[data-card]:not([hidden])');
    if (result) result.textContent = resultText(shown);
    if (empty) empty.hidden = shown > 0;

    for (const id of MENUS) {
      const n = applied[id].size;
      const badge = menu(id).querySelector<HTMLElement>('[data-badge]');
      const toggle = menu(id).querySelector<HTMLElement>('[data-toggle]');
      if (badge) {
        badge.hidden = n === 0;
        badge.textContent = String(n);
      }
      toggle?.classList.toggle('is-active', n > 0);
    }
  }

  function writeUrl() {
    const url = new URL(location.href);
    for (const id of MENUS) {
      if (applied[id].size) url.searchParams.set(id, [...applied[id]].join(','));
      else url.searchParams.delete(id);
    }
    url.search = url.search.replace(/%2C/gi, ',');
    history.replaceState(history.state, '', url);
  }

  function readUrl(url: URL) {
    for (const id of MENUS) {
      const allowed = new Set(boxes(id).filter((b) => !b.disabled).map((b) => b.value));
      const values = (url.searchParams.get(id) || '').split(',').filter((v) => allowed.has(v));
      applied[id] = new Set(values);
      syncBoxes(id);
    }
  }

  // ---------- Відкриття й закриття меню ----------
  let open: MenuId | null = null;

  function close(restoreFocus = false) {
    if (!open) return;
    const id = open;
    const m = menu(id);
    m.querySelector<HTMLElement>('[data-panel]')!.hidden = true;
    const toggle = m.querySelector<HTMLElement>('[data-toggle]')!;
    toggle.setAttribute('aria-expanded', 'false');
    syncBoxes(id); // без «Показати» вибір не змінюється
    open = null;
    if (restoreFocus) toggle.focus();
  }

  function show(id: MenuId) {
    if (open === id) return;
    close();
    const m = menu(id);
    syncBoxes(id);
    updateApply(id);
    m.querySelector<HTMLElement>('[data-panel]')!.hidden = false;
    m.querySelector<HTMLElement>('[data-toggle]')!.setAttribute('aria-expanded', 'true');
    open = id;
    m.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
  }

  for (const id of MENUS) {
    const m = menu(id);
    m.querySelector('[data-toggle]')!.addEventListener('click', () => (open === id ? close() : show(id)));
    m.addEventListener('change', () => updateApply(id));
    m.querySelector('[data-reset]')!.addEventListener('click', () => {
      boxes(id).forEach((b) => (b.checked = false));
      updateApply(id);
    });
    m.querySelector('.wc__apply')!.addEventListener('click', () => {
      applied[id] = checked(id);
      close(true);
      render();
      writeUrl();
    });
  }

  root.querySelector('[data-open-first]')?.addEventListener('click', () => (open === 'type' ? close() : show('type')));

  document.addEventListener('click', (e) => {
    if (open && !menu(open).contains(e.target as Node) && !(e.target as Element).closest?.('[data-open-first]')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) close(true);
  });

  // ---------- Посилання «Усі бренди», «Усі сайти»… і «Показати всі роботи» ----------
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-filter-link]');
    if (!link) return;
    e.preventDefault();
    close();
    applied.type = new Set((link.dataset.filterLink || '').split(',').filter(Boolean));
    applied.sphere = new Set();
    MENUS.forEach(syncBoxes);
    render();
    writeUrl();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  readUrl(new URL(location.href));
  render();
}
