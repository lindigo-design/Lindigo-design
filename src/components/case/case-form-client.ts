/**
 * Коротка форма внизу кейса: перевірка полів і відправка на public/api/contact-request.php (як форма «Контактів»).
 * На прев'ю GitHub Pages PHP не працює — тоді під кнопкою з'являється посилання на лист із заповненим текстом.
 */
import { titleCase, type TitleLocale } from '../../i18n/title-case';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface Texts {
  sending: string;
  errName: string;
  errEmail: string;
  errConsent: string;
  failed: string;
  subject: string;
  thanksTitle: string;
  thanksText: string;
  labels: { company: string; site: string };
}

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

export function initCaseForm(root: HTMLElement) {
  const t = JSON.parse(root.querySelector('[data-case-form-texts]')!.textContent || '{}') as Texts;
  const locale = root.dataset.locale || 'fr';
  const email = root.dataset.email || '';
  const form = root.querySelector<HTMLFormElement>('[data-form]')!;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const submitLabel = submitBtn.querySelector<HTMLElement>('.btn__label')!;
  const failed = root.querySelector<HTMLElement>('[data-failed]')!;
  const thanks = root.querySelector<HTMLElement>('[data-thanks]')!;
  const thanksTitle = root.querySelector<HTMLElement>('[data-thanks-title]')!;
  const thanksText = root.querySelector<HTMLElement>('[data-thanks-text]')!;

  /* ---------- Помилки полів: aria-invalid + текст під полем через aria-describedby ---------- */
  function setError(input: HTMLInputElement, message: string) {
    const wrap = input.closest<HTMLElement>('.field, .checkbox')!;
    const err = wrap.querySelector<HTMLElement>('[data-field-error]');
    wrap.classList.toggle('field--error', !!message);
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    if (!err) return;
    err.textContent = message;
    err.hidden = !message;
    const ids = new Set((input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
    if (message) ids.add(err.id);
    else ids.delete(err.id);
    if (ids.size) input.setAttribute('aria-describedby', [...ids].join(' '));
    else input.removeAttribute('aria-describedby');
  }

  const nameOk = () => !!field('name').value.trim();
  const emailOk = () => EMAIL_RE.test(field('email').value.trim());
  const consentOk = () => field('consent').checked;

  field('name').addEventListener('input', () => nameOk() && setError(field('name'), ''));
  field('email').addEventListener('input', () => emailOk() && setError(field('email'), ''));
  field('consent').addEventListener('change', () => consentOk() && setError(field('consent'), ''));

  function validate(): boolean {
    setError(field('name'), nameOk() ? '' : t.errName);
    setError(field('email'), emailOk() ? '' : t.errEmail);
    setError(field('consent'), consentOk() ? '' : t.errConsent);
    const firstBad = !nameOk() ? field('name') : !emailOk() ? field('email') : !consentOk() ? field('consent') : null;
    firstBad?.focus();
    return !firstBad;
  }

  /* ---------- Текст листа ---------- */
  const subject = () => fill(t.subject, { name: field('name').value.trim() });
  function summary(): string {
    const v = (n: string) => field(n).value.trim();
    return [
      `${v('name')} <${v('email')}>`,
      v('company') && `${t.labels.company}: ${v('company')}`,
      v('site') && `${t.labels.site}: ${v('site')}`,
      '',
      v('message'),
    ]
      .filter((l, i) => l !== '' || i === 3)
      .join('\n')
      .trim();
  }

  function showFailed(show: boolean) {
    failed.hidden = !show;
    if (!show) {
      failed.replaceChildren();
      return;
    }
    const [before, after] = t.failed.split('{email}');
    const link = document.createElement('a');
    link.href = `mailto:${email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(summary())}`;
    link.textContent = email;
    failed.replaceChildren(before ?? '', link, after ?? '');
  }

  /* ---------- Відправка ---------- */
  let sending = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    showFailed(false);
    if (!validate()) return;

    // посилання на сайт без https:// доповнюємо самі
    const site = field('site');
    const url = site.value.trim();
    if (url && !/^https?:\/\//i.test(url)) site.value = `https://${url}`;

    const data = new FormData(form);
    data.set('name', field('name').value.trim());
    data.set('email', field('email').value.trim());
    data.set('summary', summary());
    data.set('subject', subject());
    data.set('locale', locale);
    data.set('page', location.href);

    sending = true;
    const label = submitLabel.textContent;
    submitLabel.textContent = t.sending;
    submitBtn.setAttribute('aria-disabled', 'true');
    let ok = false;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 30000);
      const res = await fetch(root.dataset.endpoint || '', { method: 'POST', body: data, signal: ctrl.signal, headers: { Accept: 'application/json' } });
      clearTimeout(timer);
      const json = res.ok ? ((await res.json().catch(() => null)) as { ok?: boolean } | null) : null;
      ok = !!json?.ok;
    } catch {
      ok = false;
    }
    sending = false;
    submitLabel.textContent = label;
    submitBtn.removeAttribute('aria-disabled');

    if (!ok) {
      showFailed(true);
      return;
    }

    // подяка на місці форми
    const vars = { name: field('name').value.trim(), email: field('email').value.trim() };
    thanksTitle.textContent = titleCase(fill(t.thanksTitle, vars), locale as TitleLocale);
    thanksText.textContent = fill(t.thanksText, vars);
    form.hidden = true;
    thanks.hidden = false;
    thanksTitle.focus();
  });
}
