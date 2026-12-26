export const locales = ['tr', 'en', 'fr', 'fa'] as const
export const defaultLocale = 'tr'
/** Each language written in itself, for the language menu. */
export const localeNames: Record<(typeof locales)[number], string> = { tr: 'Türkçe', en: 'English', fr: 'Français', fa: 'فارسی' }
/** The admin panel is Turkish and English only. */
export const adminLocale = (value: string | undefined) => (value === 'en' ? 'en' : defaultLocale)
export const dirOf = (locale: string) => (locale === 'fa' ? 'rtl' : 'ltr')
