import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import { dirOf, locales } from '@/i18n/config'
import { fontClassName } from '@/styles/fonts'
import '../globals.css'

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!hasLocale(locales, locale)) notFound()
  return (
    <html lang={locale} dir={dirOf(locale)} className={fontClassName}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
