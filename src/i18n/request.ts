import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { cookies } from 'next/headers'
import { locale as rootLocale } from 'next/root-params'
import { defaultLocale, locales } from './config'

const namespaces = ['common', 'shop', 'account', 'checkout', 'admin', 'bb', 'wheel'] as const

// Shop routes get the locale from the [locale] root param. Admin routes have no root param
// (and Server Actions / Route Handlers can't read it), so they fall back to the admin_locale cookie.
async function resolveLocale(): Promise<string> {
  let segment: string | undefined
  try {
    segment = await rootLocale()
  } catch {}
  if (segment !== undefined) return segment
  return (await cookies()).get('admin_locale')?.value ?? defaultLocale
}

export default getRequestConfig(async ({ locale: requested }) => {
  const candidate = requested ?? (await resolveLocale())
  const locale = hasLocale(locales, candidate) ? candidate : defaultLocale
  const files = await Promise.all(
    namespaces.map((ns) => import(`../../messages/${locale}/${ns}.json`).then((m) => m.default)),
  )
  return {
    locale,
    timeZone: 'Europe/Istanbul',
    messages: Object.fromEntries(namespaces.map((ns, i) => [ns, files[i]])),
  }
})
