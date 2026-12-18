/** Тексти розділу кейса (CaseSection, блок Markdoc «Chapter»; макет «Кейс … · Editorial», 14.12.2026) */

/** Блок «Мітка + великий заголовок» з вступом: H3 і (необов'язково) абзац Body XL */
export interface CaseSectionText {
  label: string;
  title: string;
  lead?: string;
  text?: string;
}
