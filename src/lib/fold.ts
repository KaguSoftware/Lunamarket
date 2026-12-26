/** Persian and Arabic digits as Latin ones, for numbers typed on a Persian keyboard. */
export const latinDigits = (text: string) => text.replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) & 0xf))

/** A bare number as the page shows it: Persian digits on Persian pages (messages and prices do the same through Intl). */
export const localDigits = (n: number, locale: string) => (locale === 'fa' ? new Intl.NumberFormat('fa', { useGrouping: false }).format(n) : String(n))

/**
 * Case- and accent-insensitive match key: "Çiçek", "CICEK" and "çiçek" all fold to "cicek" (İ/ı/I/i are one letter),
 * French accents drop, and the Arabic forms of Persian ی and ک, both digit sets and the half-space stop mattering.
 */
export function fold(text: string) {
  return latinDigits(text)
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u200c]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
}
