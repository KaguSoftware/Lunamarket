'use server'

import { redirect } from 'next/navigation'
import { z } from 'zod'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'

export type SignInState = { error?: 'fill' | 'wrong' | 'failed' } | undefined

const schema = z.object({ email: z.email().max(254), password: z.string().min(1).max(200) })

export async function signIn(_prev: SignInState, form: FormData): Promise<SignInState> {
  if (!hasSupabase) redirect('/')
  const parsed = schema.safeParse({ email: String(form.get('email') ?? '').trim(), password: form.get('password') })
  if (!parsed.success) return { error: 'fill' }
  const { error } = await (await createServerSupabase()).auth.signInWithPassword(parsed.data)
  if (error) return { error: error.status === 400 ? 'wrong' : 'failed' }
  // The panel layout checks the admin role; a non-admin lands back on /giris and sees "no access".
  redirect('/')
}

export async function signOut() {
  if (hasSupabase) await (await createServerSupabase()).auth.signOut()
  redirect('/giris')
}
