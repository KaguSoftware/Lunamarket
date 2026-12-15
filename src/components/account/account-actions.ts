'use server'

import { revalidatePath } from 'next/cache'
import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { z } from 'zod'
import { defaultLocale, locales } from '@/i18n/config'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import { getSessionUser } from './auth'
import { addressSchema, fromForm, profileSchema, type FormState } from './shared'

// The user id always comes from the verified session, never from the form. profiles.role is never written
// (and RLS only grants update on full_name/phone anyway).
async function setup(fd: FormData) {
  const raw = fromForm(fd)
  const locale = hasLocale(locales, raw.locale) ? raw.locale : defaultLocale
  const t = await getTranslations({ locale, namespace: 'account' })
  return { raw, t, user: await getSessionUser() }
}

function fail(e: z.ZodError, raw: Record<string, string>, t: Awaited<ReturnType<typeof setup>>['t']): FormState {
  const errors: Record<string, string> = {}
  for (const i of e.issues) errors[String(i.path[0] ?? '_')] ??= t(`errors.${i.message}`)
  return { errors, values: raw }
}

export async function updateProfile(_: FormState, fd: FormData): Promise<FormState> {
  const { raw, t, user } = await setup(fd)
  if (!user) return { message: t('errors.notSignedIn') }
  const v = profileSchema.safeParse(raw)
  if (!v.success) return fail(v.error, raw, t)
  if (!hasSupabase) return { notice: true, message: t('mockNotice'), values: raw }
  const { error } = await (await createServerSupabase())
    .from('profiles').update({ full_name: v.data.fullName, phone: v.data.phone || null }).eq('id', user.id)
  if (error) return { message: t('errors.generic'), values: raw }
  revalidatePath('/[locale]/hesap/bilgilerim', 'page')
  return { ok: true, message: t('profile.saved'), values: raw }
}

export async function saveAddress(_: FormState, fd: FormData): Promise<FormState> {
  const { raw, t, user } = await setup(fd)
  if (!user) return { message: t('errors.notSignedIn') }
  const v = addressSchema.safeParse(raw)
  if (!v.success) return fail(v.error, raw, t)
  if (!hasSupabase) return { notice: true, message: t('mockNotice'), values: raw }
  const sb = await createServerSupabase()
  const d = v.data
  const row = {
    label: d.label || null, full_name: d.fullName, phone: d.phone, city: d.city, district: d.district,
    line: d.line, postal_code: d.postalCode || null,
  }
  if (d.id) {
    const { error } = await sb.from('addresses').update(row).eq('id', d.id).eq('user_id', user.id)
    if (error) return { message: t('errors.generic'), values: raw }
  } else {
    const { count } = await sb.from('addresses').select('id', { count: 'exact', head: true }).eq('user_id', user.id)
    const { error } = await sb.from('addresses').insert({ ...row, user_id: user.id, is_default: !count }) // the first address becomes the default
    if (error) return { message: t('errors.generic'), values: raw }
  }
  revalidatePath('/[locale]/hesap/adresler', 'page')
  return { ok: true, message: t('addresses.saved') }
}

const idOf = (fd: FormData) => z.uuid().safeParse(fd.get('id'))

export async function deleteAddress(fd: FormData): Promise<FormState> {
  const { t, user } = await setup(fd)
  const id = idOf(fd)
  if (!user || !id.success) return { message: t('errors.notSignedIn') }
  if (!hasSupabase) return { notice: true, message: t('mockNotice') }
  const sb = await createServerSupabase()
  const { error } = await sb.from('addresses').delete().eq('id', id.data).eq('user_id', user.id)
  if (error) return { message: t('errors.generic') }
  // If the default was deleted, promote another so the user keeps a default.
  const { data: left } = await sb.from('addresses').select('id, is_default').eq('user_id', user.id).order('id')
  if (left?.length && !left.some((a) => a.is_default)) await sb.from('addresses').update({ is_default: true }).eq('id', left[0].id).eq('user_id', user.id)
  revalidatePath('/[locale]/hesap/adresler', 'page')
  return { ok: true, message: t('addresses.deleted') }
}

export async function setDefaultAddress(fd: FormData): Promise<FormState> {
  const { t, user } = await setup(fd)
  const id = idOf(fd)
  if (!user || !id.success) return { message: t('errors.notSignedIn') }
  if (!hasSupabase) return { notice: true, message: t('mockNotice') }
  const sb = await createServerSupabase()
  // Unset first: a partial unique index (one default per user) would reject two at once.
  await sb.from('addresses').update({ is_default: false }).eq('user_id', user.id).eq('is_default', true)
  const { error } = await sb.from('addresses').update({ is_default: true }).eq('id', id.data).eq('user_id', user.id)
  if (error) return { message: t('errors.generic') }
  revalidatePath('/[locale]/hesap/adresler', 'page')
  return { ok: true }
}
