'use server'

import type { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'
import { wheelSchema } from '../../_lib/settings-schema'

// Writes only the two wheel fields, so it never touches the rest of the settings.
export async function saveWheel(input: z.input<typeof wheelSchema>): Promise<ActionResult> {
  await assertAdmin()
  const parsed = wheelSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'invalid' }
  if (!hasSupabase) store.saveSettings(parsed.data)
  else {
    const { error } = await (await createServerSupabase()).from('site_settings').update(parsed.data).eq('id', 1)
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('settings')
  return { ok: true, data: undefined }
}
