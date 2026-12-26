// Money is stored as integer kuruş (1 TL = 100 kuruş): formatTRY(123450, 'tr') → "₺1.234,50", 'en' → "₺1,234.50".
// 'fa' gives Persian digits, as its text and catalogue use: "‎₺۱٬۲۳۴٫۵۰". Intl puts a left-to-right mark in front,
// so the sign and the amount keep their order inside right-to-left text.
export const formatTRY = (kurus: number, locale: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol' }).format(kurus / 100)
