import { createServerClient } from '@supabase/ssr'
import createIntlMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'
import { hasSupabase, supabaseAnonKey, supabaseUrl } from './lib/supabase/env'

const handleI18n = createIntlMiddleware(routing)

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  // Runs first: it rewrites the request cookies, so every response built below forwards fresh tokens.
  const session = hasSupabase ? await refreshSession(request) : null

  let response: NextResponse
  const host = request.headers.get('host') ?? ''
  // admin.<domain> in production; ADMIN_HOST covers hosts that can't have an admin. subdomain (e.g. lunamarket-admin.vercel.app).
  if (host.startsWith('admin.') || host === process.env.ADMIN_HOST) {
    // shortcut: without Supabase keys the admin is open so its UI can be built on mock data; it locks as soon as keys are set.
    // The proxy only checks sign-in; profiles.role = 'admin' is checked on the server by the admin routes.
    if (session && !session.signedIn && pathname !== '/giris') {
      response = NextResponse.redirect(new URL('/giris', request.url))
    } else {
      const target = new URL(`/admin${pathname === '/' ? '' : pathname}${search}`, request.url)
      response = NextResponse.rewrite(target, { request: { headers: request.headers } })
    }
  } else if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    // No shop route matches /tr/admin/*, so Next serves global-not-found with a 404 status.
    response = NextResponse.rewrite(new URL(`/${routing.defaultLocale}${pathname}`, request.url))
  } else {
    response = handleI18n(request)
  }

  session?.apply(response)
  return response
}

// Standard @supabase/ssr refresh. Cookies stay host-only (no domain option), so shop and admin sessions are separate.
async function refreshSession(request: NextRequest) {
  const pending: ((response: NextResponse) => void)[] = []
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookies, headers) {
        cookies.forEach(({ name, value }) => request.cookies.set(name, value))
        pending.push((response) => {
          cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value))
        })
      },
    },
  })
  const { data } = await supabase.auth.getClaims()
  return {
    signedIn: Boolean(data?.claims),
    apply: (response: NextResponse) => pending.forEach((fn) => fn(response)),
  }
}

export const config = {
  // Skip API routes, Next internals, Vercel internals and any path with a file extension (images, icons, fonts).
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
}
