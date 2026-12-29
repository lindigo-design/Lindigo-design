/**
 * Тексти кейса Atlasona (src/i18n/atlasona.ts) → HTML для set:html.
 * [[v:…]] volt, [[i:…]] violet, [[p:…]] pink, [[e:…]] electric, [[c:…]] coral, [[w:…]] білий жирніший.
 * Ще ставить нерозривні пробіли: французька типографіка (перед ; ! ? : », після «, перед %),
 * перед тире (і перед дефісом-тире « - »), після однолітерних слів в українській і перед останнім словом (щоб воно не лишалося саме в рядку).
 */
import type { Locale } from '../../../i18n/ui';

const NBSP = '\u00A0';
const NNBSP = '\u202F';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function typo(text: string, locale: Locale, { last = true } = {}): string {
  let s = text;
  if (locale === 'fr') {
    s = s
      .replace(/ ([;!?»])/g, `${NNBSP}$1`)
      .replace(/ :/g, `${NBSP}:`)
      .replace(/« /g, `«${NBSP}`);
  }
  if (locale === 'uk') s = s.replace(/(^|[\s(«])([ізвуайоІЗВУАЙО]) /g, `$1$2${NBSP}`);
  s = s.replace(/(\d) %/g, `$1${NNBSP}%`).replace(/ —/g, `${NBSP}—`).replace(/ - /g, `${NBSP}- `).replace(/ -$/g, `${NBSP}-`);
  if (last) s = s.replace(/ (\S+)$/, `${NBSP}$1`);
  return s;
}

/** Рядок з розміткою → HTML. Плейсхолдери {name} замінює на готовий HTML з slots */
export function rich(text: string, locale: Locale, slots: Record<string, string> = {}, opts?: { last?: boolean }): string {
  return typo(escape(text), locale, opts)
    .replace(/\[\[([vipecw]):([\s\S]+?)\]\]/g, '<span class="atl-c-$1">$2</span>')
    .replace(/\{(\w+)\}/g, (m, name: string) => slots[name] ?? m);
}

/** Заголовок у два рядки: кожен рядок — окремий блок (для зсуву другого рядка в стилях). */
export function lines(parts: readonly string[], locale: Locale): string {
  return parts.map((p) => `<span class="atl-line">${rich(p, locale)}</span>`).join(' ');
}
