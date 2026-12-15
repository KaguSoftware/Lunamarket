import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { hasSupabase } from '@/lib/supabase/env'
import { createPublicSupabase } from '@/lib/supabase/public'
import type { SiteSettings } from '@/lib/types'
import { mockSettings } from './mock'

// Cached; admin saves updateTag('settings') via refreshShop(). 'hours' is only the fallback lifetime.
export async function getSettings(): Promise<SiteSettings> {
  'use cache'
  cacheTag('settings')
  cacheLife('hours')
  if (!hasSupabase) return mockSettings
  const { data, error } = await createPublicSupabase().from('site_settings').select('*').eq('id', 1).maybeSingle()
  if (error) throw error
  return (data as SiteSettings | null) ?? mockSettings // row is created by the migration; fallback is just a safety net
}
