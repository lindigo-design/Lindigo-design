/** Стабільний id розділу кейса з його тексту (для aria-labelledby): однаковий текст — однаковий id */
export function blockId(prefix: string, text: string) {
  let h = 5381;
  for (const ch of text) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0;
  return `${prefix}-${h.toString(36)}`;
}
