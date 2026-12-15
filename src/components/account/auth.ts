import 'server-only'
import { cache } from 'react'
import { headers } from 'next/headers'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import { MOCK_USER_ID } from '@/lib/data/mock'
import { redirect } from '@/i18n/navigation'

export type SessionUser = { id: string; email: string; mock: boolean }

/** The signed-in user, verified with Supabase (getUser, not the unverified cookie). Mock mode returns the sample user. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  // shortcut: without Supabase keys /hesap shows the sample user so the UI can be reviewed
  if (!hasSupabase) return { id: MOCK_USER_ID, email: 'ayse@example.com', mock: true }
  const { data } = await (await createServerSupabase()).auth.getUser()
  return data.user ? { id: data.user.id, email: data.user.email ?? '', mock: false } : null
})

/** Server-side guard for /hesap pages. `next` is the path (without locale) to come back to after sign-in. */
export async function requireUser(locale: string, next: string): Promise<SessionUser> {
  const user = await getSessionUser()
  if (!user) redirect({ href: `/giris?next=${encodeURIComponent(next)}`, locale })
  return user!
}

/** Public origin for email links, from the request (works on localhost and on Vercel). */
export async function siteOrigin() {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000'
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https')
  return `${proto}://${host}`
}
