'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { mockSettings } from '@/lib/data/mock'
import { phoneOk } from '@/lib/contact'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { SiteSettings } from '@/lib/types'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'
import { localized } from '../../_lib/settings-schema'
import { keepTranslations } from '../../_lib/translations'

const kurus = z.int().min(0).max(100_000_000)
const settingsSchema = z.object({
  bb_enabled: z.boolean(),
  bb_discount_percent: z.int().min(0).max(100),
  bb_text: localized(200),
  contact_phone: z.string().trim().max(40).refine(phoneOk),
  contact_email: z.union([z.literal(''), z.email().max(254)]),
  shipping_flat_kurus: kurus,
  free_shipping_over_kurus: kurus,
  bb_popup_seconds: z.int().min(10).max(600),
  bank_info: z.string().trim().max(500),
}) satisfies z.ZodType<Omit<SiteSettings, 'wheel_enabled' | 'wheel_slices'>, unknown> // the wheel has its own screen; extra keys are dropped

export async function saveSettings(input: z.input<typeof settingsSchema>): Promise<ActionResult> {
  await assertAdmin()
  const parsed = settingsSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'invalid' }
  // French and Persian are not edited here: keep them only while the Turkish text is unchanged.
  if (!hasSupabase) store.saveSettings({ ...parsed.data, bb_text: keepTranslations(parsed.data.bb_text, mockSettings.bb_text) })
  else {
    const sb = await createServerSupabase()
    const { data: stored, error: readError } = await sb.from('site_settings').select('bb_text').eq('id', 1).maybeSingle()
    if (readError) return { ok: false, error: 'db' }
    const row = { ...parsed.data, bb_text: keepTranslations(parsed.data.bb_text, stored?.bb_text ?? parsed.data.bb_text) }
    const { error } = await sb.from('site_settings').update(row).eq('id', 1)
    if (error) return { ok: false, error: 'db' }
  }
  refreshShop('settings')
  return { ok: true, data: undefined }
}

export async function setAdminLocale(locale: string): Promise<ActionResult> {
  await assertAdmin()
  const parsed = z.enum(['tr', 'en']).safeParse(locale)
  if (!parsed.success) return { ok: false, error: 'invalid' }
  ;(await cookies()).set('admin_locale', parsed.data, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', httpOnly: true })
  revalidatePath('/admin', 'layout') // the whole panel, sidebar included, re-renders in the new language
  return { ok: true, data: undefined }
}
