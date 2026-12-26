import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { cookies } from 'next/headers'
import { locale as rootLocale } from 'next/root-params'
import { adminLocale, defaultLocale, locales } from './config'

const namespaces = ['common', 'shop', 'account', 'checkout', 'admin', 'bb', 'wheel'] as const

// Persian pages use Persian digits throughout (as the translated text and the catalogue do), but a plain {count}
// prints Latin ones, so numeric arguments are formatted here. Order numbers, phones and e-mails are other arguments.
// A signed number ("−۱۵٪", "+۳") is isolated left to right, or the sign would move to the other side.
const persianDigits = <T>(messages: T): T =>
  JSON.parse(
    JSON.stringify(messages)
      .replace(/\{(count|percent|current|total|index)\}/g, '{$1, number}')
      .replace(/\{year\}/g, '{year, number, ::group-off}')
      .replace(/[−+]\{(count|percent), number\}٪?/g, '\u2066$&\u2069'),
  )

// Shop routes get the locale from the [locale] root param. Admin routes have no root param
// (and Server Actions / Route Handlers can't read it), so they fall back to the admin_locale cookie.
async function resolveLocale(): Promise<string> {
  let segment: string | undefined
  try {
    segment = await rootLocale()
  } catch {}
  if (segment !== undefined) return segment
  return adminLocale((await cookies()).get('admin_locale')?.value)
}

export default getRequestConfig(async ({ locale: requested }) => {
  const candidate = requested ?? (await resolveLocale())
  const locale = hasLocale(locales, candidate) ? candidate : defaultLocale
  // The admin is Turkish/English only, so French and Persian have no admin.json.
  const used = locale === 'fr' || locale === 'fa' ? namespaces.filter((ns) => ns !== 'admin') : namespaces
  const files = await Promise.all(
    used.map((ns) => import(`../../messages/${locale}/${ns}.json`).then((m) => m.default)),
  )
  const messages = Object.fromEntries(used.map((ns, i) => [ns, files[i]]))
  return { locale, timeZone: 'Europe/Istanbul', messages: locale === 'fa' ? persianDigits(messages) : messages }
})
