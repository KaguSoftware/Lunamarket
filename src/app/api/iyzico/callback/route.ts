import { hasLocale } from 'next-intl'
import { revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { resultPath } from '@/app/[locale]/(shop)/odeme/data'
import { defaultLocale, locales } from '@/i18n/config'
import { hasIyzico } from '@/lib/iyzico'
import { reconcileByToken } from '@/lib/payments/reconcile'
import { hasSupabase } from '@/lib/supabase/env'

// iyzico posts the buyer's browser here (form-encoded `token`) after the payment page.
// Only the token is trusted from this request; the outcome is fetched from iyzico server-to-server.
export async function POST(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get('locale')
  const locale = hasLocale(locales, requested) ? requested : defaultLocale // our redirect keeps the visitor's language
  const site = process.env.NEXT_PUBLIC_SITE_URL || request.nextUrl.origin
  // 303 turns iyzico's cross-site POST into a GET, on which the Lax order cookie set at checkout is sent again.
  const go = (number = '') => NextResponse.redirect(new URL(resultPath(locale, number), site), 303)

  const token = await request.formData().then((f) => f.get('token'), () => null)
  if (typeof token !== 'string' || !/^[\w-]{1,200}$/.test(token) || !hasSupabase || !hasIyzico) return go()

  try {
    const r = await reconcileByToken(token, locale)
    if (r?.paidNow) revalidateTag('products', { expire: 0 }) // stock changed; Route Handlers can't use updateTag
    return go(r?.number)
  } catch (e) {
    console.error('[iyzico] callback error', e)
    return go()
  }
}
