'use server'

import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import type { ZodType } from 'zod'
import { redirect } from '@/i18n/navigation'
import { defaultLocale, locales } from '@/i18n/config'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'
import { siteOrigin } from './auth'
import { forgotSchema, fromForm, loginSchema, registerSchema, resetSchema, safeNext, type FormState } from './shared'

type T = Awaited<ReturnType<typeof getTranslations>>

async function setup(fd: FormData) {
  const raw = fromForm(fd)
  const locale = hasLocale(locales, raw.locale) ? raw.locale : defaultLocale
  return { raw, locale, t: await getTranslations({ locale, namespace: 'account' }) }
}

// Parses with zod; on failure returns the per-field translated errors (zod messages are keys under account.errors).
function check<S>(schema: ZodType<S>, raw: Record<string, string>, t: T, keep: string[]) {
  const r = schema.safeParse(raw)
  if (r.success) return { data: r.data }
  const errors: Record<string, string> = {}
  for (const i of r.error.issues) errors[String(i.path[0] ?? '_')] ??= t(`errors.${i.message}`)
  return { fail: { errors, values: Object.fromEntries(keep.map((k) => [k, raw[k] ?? ''])) } satisfies FormState }
}

// Maps a Supabase auth error to a friendly translated message.
function authError(e: { code?: string; status?: number }, t: T) {
  if (e.code === 'invalid_credentials') return t('errors.wrongCredentials')
  if (e.code === 'email_not_confirmed') return t('errors.emailNotConfirmed')
  if (e.status === 429 || e.code?.startsWith('over_')) return t('errors.rateLimited')
  if (e.code === 'weak_password') return t('errors.weakPassword')
  if (e.code === 'same_password') return t('errors.weakPassword')
  return t('errors.generic')
}


export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const { raw, locale, t } = await setup(fd)
  const v = check(loginSchema, raw, t, ['email'])
  if (v.fail) return v.fail
  if (!hasSupabase) return { notice: true, message: t('mockNotice'), values: { email: v.data.email } }
  const { error } = await (await createServerSupabase()).auth.signInWithPassword(v.data)
  if (error) return { message: authError(error, t), values: { email: v.data.email } }
  redirect({ href: safeNext(raw.next), locale })
  return {}
}

export async function signUp(_: FormState, fd: FormData): Promise<FormState> {
  const { raw, locale, t } = await setup(fd)
  const v = check(registerSchema, raw, t, ['fullName', 'email'])
  if (v.fail) return v.fail
  const values = { fullName: v.data.fullName, email: v.data.email }
  if (!hasSupabase) return { notice: true, message: t('mockNotice'), values }
  const prefix = locale === defaultLocale ? '' : `/${locale}`
  const { data, error } = await (await createServerSupabase()).auth.signUp({
    email: v.data.email,
    password: v.data.password,
    options: {
      data: { full_name: v.data.fullName }, // read by the handle_new_user trigger
      emailRedirectTo: `${await siteOrigin()}/api/auth/confirm?next=${encodeURIComponent(`${prefix}${safeNext(raw.next)}`)}`,
    },
  })
  if (error) return { message: authError(error, t), values }
  // Email confirmation off: already signed in. On: same success text for new and existing emails (no account enumeration).
  if (data.session) redirect({ href: safeNext(raw.next), locale })
  return { ok: true, message: t('auth.register.success') }
}

export async function requestPasswordReset(_: FormState, fd: FormData): Promise<FormState> {
  const { raw, locale, t } = await setup(fd)
  const v = check(forgotSchema, raw, t, ['email'])
  if (v.fail) return v.fail
  if (!hasSupabase) return { notice: true, message: t('mockNotice'), values: { email: v.data.email } }
  const prefix = locale === defaultLocale ? '' : `/${locale}`
  const { error } = await (await createServerSupabase()).auth.resetPasswordForEmail(v.data.email, {
    redirectTo: `${await siteOrigin()}/api/auth/confirm?next=${encodeURIComponent(`${prefix}/sifre-yenile`)}`,
  })
  if (error) return { message: authError(error, t), values: { email: v.data.email } }
  return { ok: true, message: t('auth.forgot.success') }
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  const { raw, locale, t } = await setup(fd)
  const v = check(resetSchema, raw, t, [])
  if (v.fail) return v.fail
  if (!hasSupabase) return { notice: true, message: t('mockNotice') }
  const sb = await createServerSupabase()
  const { data } = await sb.auth.getUser()
  if (!data.user) return { message: t('errors.linkExpired') }
  const { error } = await sb.auth.updateUser({ password: v.data.password })
  if (error) return { message: authError(error, t) }
  redirect({ href: '/hesap', locale })
  return {}
}

export async function signOut(fd: FormData) {
  const { locale } = await setup(fd)
  if (hasSupabase) await (await createServerSupabase()).auth.signOut()
  redirect({ href: '/', locale })
}
