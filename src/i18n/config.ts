// Add 'fa' here (plus messages/fa/*) to ship Farsi; dirOf already handles it.
export const locales = ['tr', 'en'] as const
export const defaultLocale = 'tr'
export const dirOf = (locale: string) => (locale === 'fa' ? 'rtl' : 'ltr')
