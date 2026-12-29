/**
 * Тексти кейса GreenThumbHub (src/i18n/greenthumbhub/*.ts) → HTML для set:html.
 * Розмітка кольорів у рядках:
 *   [[l:…]] — Leaf Green (на світлих слайдах), [[y:…]] — Fresh Lime (на темних),
 *   [[m:…]] — Deep Moss, жирніший (виділення в сірому абзаці), [[g:…]] — сірий (другорядний),
 *   [[w:…]] — білий (на темних слайдах).
 * Нерозривні пробіли (французька типографіка, однолітерні слова в uk, перед тире, перед останнім словом) — typo() з кейса Atlasona.
 */
import type { Locale } from '../../../i18n/ui';
import { typo } from '../atlasona/rich';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Рядок з розміткою → HTML. Плейсхолдери {name} замінює на готовий HTML з slots */
export function rich(text: string, locale: Locale, slots: Record<string, string> = {}, opts?: { last?: boolean }): string {
  return typo(escape(text), locale, opts)
    .replace(/\[\[([lymgw]):([\s\S]+?)\]\]/g, '<span class="gth-c-$1">$2</span>')
    .replace(/\{(\w+)\}/g, (m, name: string) => slots[name] ?? m);
}

/** Без нерозривного пробілу перед останнім словом — для коротких підписів, чипів, цифр */
export const plain = (text: string, locale: Locale) => rich(text, locale, {}, { last: false });
