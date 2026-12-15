import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { supabaseUrl } from './env'

// Bypasses RLS: only for payment callbacks and admin actions that already checked the caller's role.
export function createServiceSupabase() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !key) throw new Error('Supabase service role is not configured')
  return createClient(supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } })
}
