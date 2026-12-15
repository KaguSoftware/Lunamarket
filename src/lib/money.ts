// Money is stored as integer kuruş (1 TL = 100 kuruş): formatTRY(123450, 'tr') → "₺1.234,50", 'en' → "₺1,234.50".
export const formatTRY = (kurus: number, locale: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol' }).format(kurus / 100)
