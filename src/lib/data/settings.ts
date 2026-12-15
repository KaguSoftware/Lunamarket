import 'server-only'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { SiteSettings } from '@/lib/types'
import { mockSettings } from './mock'

export async function getSettings(): Promise<SiteSettings> {
  if (!hasSupabase) return mockSettings
  const { data, error } = await (await createServerSupabase()).from('site_settings').select('*').eq('id', 1).maybeSingle()
  if (error) throw error
  return (data as SiteSettings | null) ?? mockSettings // row is created by the migration; fallback is just a safety net
}
