'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import * as store from '@/lib/data/admin-mock-store'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import type { SiteSettings } from '@/lib/types'
import { assertAdmin, refreshShop, type ActionResult } from '../../_lib/guard'

const kurus = z.int().min(0).max(100_000_000)
const optional = (max: number) => z.string().trim().max(max).optional().transform((v) => v || undefined)
const localized = (max: number) => z.object({ tr: z.string().trim().max(max), en: optional(max), fr: optional(max), fa: optional(max) })
const settingsSchema = z.object({
  bb_enabled: z.boolean(),
  bb_discount_percent: z.int().min(0).max(100),
  bb_text: localized(200),
  contact_phone: z.string().trim().max(40),
  contact_email: z.union([z.literal(''), z.email().max(254)]),
  shipping_flat_kurus: kurus,
  free_shipping_over_kurus: kurus,
  bb_popup_seconds: z.int().min(10).max(600),
  bank_info: z.string().trim().max(500),
  wheel_enabled: z.boolean(),
  wheel_slices: z.array(z.object({ label: localized(40).refine((l) => l.tr.length > 0), chance: z.enum(['low', 'normal', 'high']) })).min(3).max(10),
}) satisfies z.ZodType<SiteSettings, unknown>

export async function saveSettings(input: z.input<typeof settingsSchema>): Promise<ActionResult> {
  await assertAdmin()
  const parsed = settingsSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'invalid' }
  if (!hasSupabase) store.saveSettings(parsed.data)
  else {
    const { error } = await (await createServerSupabase()).from('site_settings').update(parsed.data).eq('id', 1)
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
