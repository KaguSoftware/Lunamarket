import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { dirOf, locales } from '@/i18n/config'
import { TranslateGuard } from '@/components/translate-guard'
import { fontClassName } from '@/styles/fonts'
import '../globals.css'

const omit = (o: Record<string, unknown>, ...keys: string[]) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)))

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!hasLocale(locales, locale)) notFound()
  // Ship only what client components read: admin strings and the long legal/FAQ copy stay on the server.
  const m = await getMessages()
  const messages = { ...omit(m, 'admin'), shop: omit(m.shop as Record<string, unknown>, 'legal', 'faq') }
  return (
    <html lang={locale} dir={dirOf(locale)} className={fontClassName}>
      <head>
        <TranslateGuard />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
