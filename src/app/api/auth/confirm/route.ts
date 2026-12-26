import type { EmailOtpType } from '@supabase/supabase-js'
import { NextResponse, type NextRequest } from 'next/server'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import { safePath } from '@/components/account/shared'
import { defaultLocale, locales } from '@/i18n/config'

// Email links land here (signup confirmation, password recovery). Supports both Supabase flows:
// ?code= (PKCE, default templates) and ?token_hash=&type= (custom templates). Lives under /api so the
// locale proxy skips it; `next` already carries the locale prefix (e.g. /en/sifre-yenile).
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const next = safePath(searchParams.get('next'))
  const locale = locales.find((l) => l !== defaultLocale && new RegExp(`^/${l}(?=/|$|\\?)`).test(next))
  const prefix = locale ? `/${locale}` : ''
  const fail = NextResponse.redirect(new URL(`${prefix}/giris?error=link`, origin))
  if (!hasSupabase) return fail
  const sb = await createServerSupabase()
  const code = searchParams.get('code')
  const tokenHash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType | null
  const { error } = code
    ? await sb.auth.exchangeCodeForSession(code)
    : tokenHash && type
      ? await sb.auth.verifyOtp({ type, token_hash: tokenHash })
      : { error: new Error('missing params') }
  return error ? fail : NextResponse.redirect(new URL(next, origin))
}
