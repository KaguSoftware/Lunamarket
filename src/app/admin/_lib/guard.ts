import 'server-only'
import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { cache } from 'react'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'

export type AdminState = 'ok' | 'signed-out' | 'forbidden'

// The proxy only checks that someone is signed in; this is the real check (profiles.role = 'admin').
export const getAdminState = cache(async (): Promise<AdminState> => {
  await connection() // the admin is always rendered per request
  // shortcut: with no Supabase keys the admin is open on mock data for UI review; it locks once keys are set.
  if (!hasSupabase) return 'ok'
  const sb = await createServerSupabase()
  const { data } = await sb.auth.getClaims()
  const uid = data?.claims?.sub
  if (!uid) return 'signed-out'
  const { data: profile } = await sb.from('profiles').select('role').eq('id', uid).maybeSingle()
  return profile?.role === 'admin' ? 'ok' : 'forbidden'
})

/** Pages: send anyone who isn't an admin to the sign-in page (which explains "no access" to signed-in non-admins). */
export async function requireAdmin() {
  if ((await getAdminState()) !== 'ok') redirect('/giris')
}

/** Server Actions: every action calls this first. */
export async function assertAdmin() {
  if ((await getAdminState()) !== 'ok') throw new Error('forbidden')
}

// Every cached read is tagged, so expiring the tags refreshes the pages that used them; updateTag also re-renders the
// current screen and drops the browser's route cache. No revalidatePath('/'): it threw away every prerendered page.
/** After a write. */
export function refreshShop(...tags: ('products' | 'categories' | 'brands' | 'settings' | 'orders')[]) {
  tags.forEach((t) => updateTag(t))
}

export type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string }
