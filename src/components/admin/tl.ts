// Turkish lira text <-> kuruş. Accepts "289,90", "289.90", "1.234,50", "₺ 1234" and "1234,5".

/** Returns kuruş, or null when the text isn't a price. */
export function parseTL(text: string): number | null {
  let s = text.replace(/[₺\s]/g, '').replace(/tl$/i, '')
  if (!s) return null
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.') // Turkish: dot = thousands, comma = decimals
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '') // "1.234" is a thousand, not 1,234
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null
  return Math.round(Number(s) * 100)
}

/** Kuruş to the editable text, e.g. 28990 -> "289,90". */
export const toTL = (kurus: number | null | undefined) =>
  kurus == null ? '' : `${Math.floor(kurus / 100)},${String(kurus % 100).padStart(2, '0')}`
